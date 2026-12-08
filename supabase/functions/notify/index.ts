// =====================================================================
// SofLuv · Edge Function «notify» — пуши от малыша.
// Вызывается двумя способами (оба с заголовком x-sofluv-secret):
//   1) Database Webhook на INSERT в events и notes → мгновенный пуш партнёру
//      («Она покормила меня — твоя очередь», «Записка от неё»).
//   2) Cron раз в 15 минут → потребности, огонёк, ритуалы.
// Правила: не больше 3 пушей в день на человека (кроме событий партнёра и огонька в 23:00),
// тихие часы 23:00–08:00, потребность — не чаще раза в 4 часа.
// Тексты пушей не содержат личного: записки зашифрованы, сервер не знает, что в них.
// =====================================================================
import webpush from "npm:web-push@3.6.7";
import { createClient } from "npm:@supabase/supabase-js@2";

const sb = createClient(Deno.env.get("SUPABASE_URL")!, Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!, { auth: { persistSession: false } });
webpush.setVapidDetails("mailto:" + (Deno.env.get("VAPID_EMAIL") ?? "me@example.com"), Deno.env.get("VAPID_PUBLIC_KEY")!, Deno.env.get("VAPID_PRIVATE_KEY")!);

type Couple = { id: string; a: string; b: string | null; tz: string; pet: { name?: string }; life: Record<string, number>; life_at: string; sleeping: boolean; streak: { n?: number; last?: string | null } };

const localParts = (tz: string) => {
  const f = new Intl.DateTimeFormat("en-CA", { timeZone: tz, year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit", hour12: false });
  const p = Object.fromEntries(f.formatToParts(new Date()).map((x) => [x.type, x.value]));
  return { date: `${p.year}-${p.month}-${p.day}`, hour: +p.hour % 24, minute: +p.minute };
};
const decay = (c: Couple) => {
  const h = Math.max(0, (Date.now() - Date.parse(c.life_at)) / 36e5), k = c.sleeping ? 0.5 : 1, l = c.life;
  return { food: Math.max(0, l.food - (h * k) / 9), clean: Math.max(0, l.clean - (h * k) / 30), love: Math.max(0, l.love - (h * k) / 14) };
};

// {p} в тексте телефон заменит на имя партнёра (имя зашифровано, сервер его не знает); pf — запасное «Она/Он»
async function send(userId: string, kind: string, title: string, body: string, opts: { force?: boolean; pf?: string } = {}) {
  const { data: prof } = await sb.from("profiles").select("push_prefs,tz").eq("id", userId).single();
  const prefs = prof?.push_prefs ?? {};
  const group = kind.startsWith("need") ? "need" : kind.startsWith("fire") ? "fire" : kind.startsWith("partner") || kind.startsWith("wx") || kind.startsWith("wake") ? "partner" : kind.startsWith("note") ? "notes" : "ritual";
  if (prefs[group] === 0) return;
  if (!opts.force) {
    const since = new Date(Date.now() - 24 * 36e5).toISOString();
    const { count } = await sb.from("push_log").select("*", { count: "exact", head: true }).eq("user_id", userId).gte("at", since).not("kind", "like", "partner%").not("kind", "like", "note%");
    if ((count ?? 0) >= 3) return;
  }
  const { data: subs } = await sb.from("push_subs").select("*").eq("user_id", userId);
  for (const s of subs ?? []) {
    try {
      await webpush.sendNotification({ endpoint: s.endpoint, keys: { p256dh: s.p256dh, auth: s.auth } }, JSON.stringify({ title, body, tag: kind, pf: opts.pf }), { TTL: 3600 });
    } catch (e) {
      const code = (e as { statusCode?: number }).statusCode;
      if (code === 404 || code === 410) await sb.from("push_subs").delete().eq("id", s.id); // подписка умерла
    }
  }
  await sb.from("push_log").insert({ user_id: userId, kind });
}
const sentRecently = async (userId: string, kind: string, hours: number) => {
  const { count } = await sb.from("push_log").select("*", { count: "exact", head: true }).eq("user_id", userId).like("kind", kind + "%").gte("at", new Date(Date.now() - hours * 36e5).toISOString());
  return (count ?? 0) > 0;
};
const gender = async (id: string) => (await sb.from("profiles").select("gender").eq("id", id).single()).data?.gender as string | undefined;

const DID: Record<string, string> = { feed: "покормил{a} меня", wash: "помыл{a} меня", hug: "обнял{a} меня", tickle: "щекотал{a} меня", sleep: "уложил{a} меня спать", wake: "разбудил{a} меня", miss: "передаёт, что скучает", dream: "отметил{a} мечту", gift: "подарил{a} мне вещь" };

Deno.serve(async (req) => {
  if (req.headers.get("x-sofluv-secret") !== Deno.env.get("NOTIFY_SECRET")) return new Response("forbidden", { status: 401 });
  const payload = await req.json().catch(() => ({}));

  // ---------- 1) событие от партнёра ----------
  if (payload?.type === "INSERT" && (payload.table === "events" || payload.table === "notes")) {
    const r = payload.record;
    const { data: c } = await sb.from("couples").select("*").eq("id", r.couple).single();
    if (!c || !c.b) return new Response("ok");
    const to = r.who === c.a ? c.b : c.a;
    const g = await gender(r.who);
    const nm = g === "f" ? "Она" : "Он", a = g === "f" ? "а" : "";
    const pet = c.pet?.name || "Малыш";
    if (payload.table === "notes") {
      const w = g === "f" ? "неё" : "него";
      // ответы (настроение, вопрос дня, мир) зашифрованы — сервер не знает, какой именно, поэтому текст общий и тёплый
      const t = r.kind === "voice" ? `Голосовое от ${w} — я принёс` : r.kind === "photo" ? `Фото от ${w} — посмотришь?` : r.kind === "answer" ? `{p} поделил${a}ся кое-чем в «Мы»` : `Записка от ${w} — открой`;
      if (r.kind === "answer" && (await sentRecently(to, "note-answer", 3))) return new Response("ok");
      await send(to, "note-" + r.kind, pet, t, { force: true, pf: nm });
    } else {
      // «Она проснулась»: первое действие партнёра после 5 утра по её времени
      const { data: pp } = await sb.from("profiles").select("tz").eq("id", r.who).single();
      const lp = localParts(pp?.tz || c.tz || "Asia/Almaty");
      if (lp.hour >= 5 && lp.hour < 12) {
        const { count } = await sb.from("events").select("*", { count: "exact", head: true }).eq("couple", c.id).eq("who", r.who).gte("at", new Date(Date.now() - (lp.hour - 4) * 36e5).toISOString());
        if ((count ?? 0) <= 1 && !(await sentRecently(to, "wake", 10))) { await send(to, "wake", pet, `{p} проснул${g === "f" ? "ась" : "ся"} — скажи «доброе утро»`, { force: true, pf: nm }); return new Response("ok"); }
      }
      if (DID[r.kind] && !(await sentRecently(to, "partner-" + r.kind, 2))) await send(to, "partner-" + r.kind, pet, `{p} ${DID[r.kind].replace("{a}", a)}`, { force: true, pf: nm });
    }
    return new Response("ok");
  }

  // ---------- 2) крон: потребности, огонёк, ритуалы ----------
  const { data: couples } = await sb.from("couples").select("*").not("b", "is", null);
  for (const c of (couples ?? []) as Couple[]) {
    const { date, hour, minute } = localParts(c.tz || "Asia/Almaty");
    const quiet = hour >= 23 || hour < 8;
    const pet = c.pet?.name || "Малыш";
    const l = decay(c);
    const yest = new Date(Date.parse(date) - 864e5).toISOString().slice(0, 10);
    const n = c.streak?.n ?? 0, done = c.streak?.last === date, alive = done || c.streak?.last === yest;
    const { data: todayEv } = await sb.from("events").select("who").eq("couple", c.id).gte("at", new Date(Date.now() - 24 * 36e5).toISOString());
    for (const uid of [c.a, c.b!]) {
      const other = uid === c.a ? c.b! : c.a;
      const mine = (todayEv ?? []).some((e) => e.who === uid), theirs = (todayEv ?? []).some((e) => e.who === other);
      const og = await gender(other); const on = og === "f" ? "Она" : "Он", oa = og === "f" ? "ась" : "ся";
      // огонёк: в 20:00 и 23:00
      if ((hour === 20 || hour === 23) && minute < 15 && alive && !done && n > 0 && !mine && !(await sentRecently(uid, "fire", 2))) {
        await send(uid, "fire", pet, theirs ? `${n} под угрозой! ${on} уже позаботил${oa} — твоя очередь` : `Огонёк ${n} гаснет — зайдите оба до полуночи`, { force: hour === 23 });
        continue;
      }
      if (quiet) continue;
      // потребности — не чаще раза в 4 часа
      if (!c.sleeping && !(await sentRecently(uid, "need", 4))) {
        if (l.food < 0.3) { await send(uid, "need-food", pet, "Я проголодался. Покормишь?"); continue; }
        if (l.clean < 0.3) { await send(uid, "need-wash", pet, "Я весь испачкался… помоешь меня?"); continue; }
        if (l.love < 0.25) { await send(uid, "need-love", pet, "Скучаю. Погладь меня"); continue; }
      }
      // погода у партнёра: «Алина сейчас под снегом −2°. У тебя — дождь». Раз в день на тип погоды
      const { data: wxs } = await sb.from("profiles").select("id,wx").in("id", [uid, other]);
      const mw = wxs?.find((x) => x.id === uid)?.wx, ow = wxs?.find((x) => x.id === other)?.wx;
      const NOTE: Record<number, string> = { 1: "под снегом", 2: "под дождём", 7: "в грозу", 6: "в тумане" };
      const NAME: Record<number, string> = { 0: "ясно", 1: "снег", 2: "дождь", 5: "облачно", 6: "туман", 7: "гроза", 8: "солнце" };
      if (ow && NOTE[ow.t] && Date.now() - Date.parse(ow.at) < 3 * 36e5 && (!mw || mw.t !== ow.t) && !(await sentRecently(uid, "wx-" + ow.t, 20))) {
        const temp = ow.temp != null ? ` ${ow.temp > 0 ? "+" : ""}${Math.round(ow.temp)}°` : "";
        await send(uid, "wx-" + ow.t, pet, `{p} сейчас ${NOTE[ow.t]}${temp}.${mw ? ` У тебя — ${NAME[mw.t] ?? "другая погода"}` : ""}`, { pf: on });
        continue;
      }
      // встреча: за 7, 3, 1 день и в день встречи — в 10 утра
      const meet = (c as unknown as { meet?: string }).meet;
      if (meet && hour === 10 && minute < 15) {
        const left = Math.round((Date.parse(meet) - Date.parse(date)) / 864e5);
        const txt: Record<number, string> = { 7: "Неделя до встречи. Я уже считаю", 3: "Три дня до встречи!", 1: "Завтра вы увидитесь", 0: "Сегодня встреча. Обнимите друг друга за меня" };
        if (txt[left] && !(await sentRecently(uid, "meet-" + left, 20))) { await send(uid, "meet-" + left, pet, txt[left], { force: true }); continue; }
      }
      // месяцы вместе: в тот же день месяца, в 12:00
      const since = (c as unknown as { since?: string }).since;
      if (since && hour === 12 && minute < 15 && since.slice(8, 10) === date.slice(8, 10) && since.slice(0, 7) !== date.slice(0, 7) && !(await sentRecently(uid, "month", 20))) {
        const months = (+date.slice(0, 4) - +since.slice(0, 4)) * 12 + (+date.slice(5, 7) - +since.slice(5, 7));
        await send(uid, "month", pet, months % 12 === 0 ? `${months / 12} ${months / 12 === 1 ? "год" : "года"} вместе. С годовщиной` : `Сегодня ${months} мес. вместе. Я горжусь вами`, { force: true });
        continue;
      }
      // ритуалы
      if (hour === 9 && minute < 15 && !(await sentRecently(uid, "ritual-morning", 12))) await send(uid, "ritual-morning", pet, `Доброе утро! ${on} уже проснул${oa}?`);
      if (hour === 22 && minute >= 30 && minute < 45 && !c.sleeping && !(await sentRecently(uid, "ritual-night", 12))) await send(uid, "ritual-night", pet, "Спокойной ночи. Уложишь меня?");
    }
  }
  return new Response("ok");
});
