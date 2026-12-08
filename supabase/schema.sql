-- =====================================================================
-- SofLuv · база Supabase. Вставить ЦЕЛИКОМ в Supabase → SQL Editor → New query → Run.
-- Можно запускать повторно: всё создаётся «если нет».
--
-- Принципы безопасности:
-- 1) Row Level Security на каждой таблице: человек видит только себя и свою пару.
-- 2) Всё личное (имена, карточки, записки, голосовые, фото, локация, мечты) приходит сюда
--    уже зашифрованным на телефоне (AES-GCM, ключ из «секрета пары»). Сервер хранит шифротекст.
-- 3) Важные изменения (забота, огонёк, искорки, покупки) делает только сервер через функции
--    security definer — с телефона нельзя «накрутить» себе огонёк или искорки.
-- =====================================================================

create extension if not exists pgcrypto;

-- ---------- таблицы ----------
create table if not exists public.profiles (
  id uuid primary key references auth.users on delete cascade,
  gender text check (gender in ('m','f')),
  name_box jsonb,                     -- зашифрованное имя
  card jsonb,                         -- зашифрованная карточка «о себе»
  answers jsonb not null default '{}',-- ответы теста (стихия/зверь/характер — не личное)
  sky jsonb not null default '{"pal":"auto","wx":"auto"}',
  geo jsonb,                          -- зашифрованная локация {lat,lng,acc,place,paused}
  geo_at timestamptz,
  push_prefs jsonb not null default '{"need":1,"fire":1,"partner":1,"notes":1,"ritual":1}',
  tz text not null default 'Asia/Almaty',
  created_at timestamptz not null default now()
);

create table if not exists public.couples (
  id uuid primary key default gen_random_uuid(),
  code text unique not null check (code ~ '^[A-Z0-9]{8}$'),
  a uuid not null references public.profiles(id) on delete cascade,
  b uuid references public.profiles(id) on delete set null,
  since date,
  tz text not null default 'Asia/Almaty',
  pet jsonb not null default '{}',                 -- {name, born, el, elP, anim}
  look jsonb not null default '{}',                -- внешность: цвет, глаза, эффект, аксессуары
  life jsonb not null default '{"food":0.75,"clean":1,"love":0.6,"energy":0.9}',
  life_at timestamptz not null default now(),
  sleeping boolean not null default false,
  room smallint not null default 0,                -- у кого сейчас малыш: 0 — у a, 1 — у b
  wardrobe jsonb not null default '{"own":{},"log":[]}',
  streak jsonb not null default '{"n":0,"last":null,"lost":null,"restored_at":null}',
  xp int not null default 0,
  sparks jsonb not null default '{}',              -- {"<user id>": число}
  egg jsonb not null default '{"day":null,"a":0,"b":0,"hatched":false}',
  created_at timestamptz not null default now()
);
create index if not exists couples_a on public.couples(a);
-- новые поля (безопасно при повторном запуске)
alter table public.profiles add column if not exists wx jsonb;          -- погода у человека: {t, temp, code, at} — без координат
alter table public.couples  add column if not exists meet date;         -- дата следующей встречи
create index if not exists couples_b on public.couples(b);

create table if not exists public.events (
  id bigint generated always as identity primary key,
  couple uuid not null references public.couples(id) on delete cascade,
  who uuid not null references public.profiles(id) on delete cascade,
  kind text not null check (kind in ('feed','wash','pet','hug','tickle','sleep','wake','note','voice','photo','gift','miss','dream','egg','visit','answer')),
  at timestamptz not null default now()
);
create index if not exists events_couple_at on public.events(couple, at desc);

-- записки, голосовые, фото, ответы на вопрос дня — всё зашифровано (box), файлы — в Storage
create table if not exists public.notes (
  id uuid primary key default gen_random_uuid(),
  couple uuid not null references public.couples(id) on delete cascade,
  who uuid not null references public.profiles(id) on delete cascade,
  kind text not null check (kind in ('text','voice','photo','answer')),
  box jsonb not null,
  media text,                                      -- путь в bucket media (зашифрованный файл)
  seen_at timestamptz,
  at timestamptz not null default now()
);
create index if not exists notes_couple_at on public.notes(couple, at desc);

create table if not exists public.dreams (
  id uuid primary key default gen_random_uuid(),
  couple uuid not null references public.couples(id) on delete cascade,
  box jsonb not null,                              -- зашифрованный текст (и превью фото)
  done boolean not null default false,
  done_at timestamptz,
  created_at timestamptz not null default now()
);

create table if not exists public.push_subs (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  endpoint text unique not null,
  p256dh text not null,
  auth text not null,
  created_at timestamptz not null default now()
);
create table if not exists public.push_log (
  id bigint generated always as identity primary key,
  user_id uuid not null references public.profiles(id) on delete cascade,
  kind text not null,
  at timestamptz not null default now()
);
create index if not exists push_log_user_at on public.push_log(user_id, at desc);

create table if not exists public.join_attempts (
  id bigint generated always as identity primary key,
  user_id uuid not null,
  at timestamptz not null default now()
);

-- ---------- доступ ----------
alter table public.profiles      enable row level security;
alter table public.couples       enable row level security;
alter table public.events        enable row level security;
alter table public.notes         enable row level security;
alter table public.dreams        enable row level security;
alter table public.push_subs     enable row level security;
alter table public.push_log      enable row level security;
alter table public.join_attempts enable row level security;

create or replace function public.my_couple() returns uuid
language sql stable security definer set search_path = public as $$
  select id from couples where a = auth.uid() or b = auth.uid() order by created_at desc limit 1
$$;
create or replace function public.my_partner() returns uuid
language sql stable security definer set search_path = public as $$
  select case when a = auth.uid() then b else a end from couples where id = my_couple()
$$;

drop policy if exists p_profiles_sel on public.profiles;
create policy p_profiles_sel on public.profiles for select using (id = auth.uid() or id = my_partner());
drop policy if exists p_profiles_ins on public.profiles;
create policy p_profiles_ins on public.profiles for insert with check (id = auth.uid());
drop policy if exists p_profiles_upd on public.profiles;
create policy p_profiles_upd on public.profiles for update using (id = auth.uid()) with check (id = auth.uid());

-- пару читают оба; менять напрямую нельзя — только через функции ниже
drop policy if exists p_couples_sel on public.couples;
create policy p_couples_sel on public.couples for select using (a = auth.uid() or b = auth.uid());

drop policy if exists p_events_sel on public.events;
create policy p_events_sel on public.events for select using (couple = my_couple());

drop policy if exists p_notes_sel on public.notes;
create policy p_notes_sel on public.notes for select using (couple = my_couple());
drop policy if exists p_notes_ins on public.notes;
create policy p_notes_ins on public.notes for insert with check (couple = my_couple() and who = auth.uid());
drop policy if exists p_notes_upd on public.notes;
create policy p_notes_upd on public.notes for update using (couple = my_couple() and who <> auth.uid()) with check (couple = my_couple());
drop policy if exists p_notes_del on public.notes;
create policy p_notes_del on public.notes for delete using (couple = my_couple() and who = auth.uid());

drop policy if exists p_dreams_all on public.dreams;
create policy p_dreams_all on public.dreams for all using (couple = my_couple()) with check (couple = my_couple());

drop policy if exists p_push_own on public.push_subs;
create policy p_push_own on public.push_subs for all using (user_id = auth.uid()) with check (user_id = auth.uid());
-- push_log и join_attempts: доступ только у сервера (политик нет = с телефона закрыто)

-- ---------- пара ----------
create or replace function public.create_couple(p_code text) returns uuid
language plpgsql security definer set search_path = public as $$
declare cid uuid;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  if my_couple() is not null then return my_couple(); end if;
  insert into profiles(id) values (auth.uid()) on conflict do nothing;
  insert into couples(code, a) values (upper(p_code), auth.uid()) returning id into cid;
  return cid;
end $$;

create or replace function public.join_couple(p_code text) returns uuid
language plpgsql security definer set search_path = public as $$
declare cid uuid; tries int;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  select count(*) into tries from join_attempts where user_id = auth.uid() and at > now() - interval '1 hour';
  if tries >= 10 then raise exception 'too many attempts'; end if;
  insert into join_attempts(user_id) values (auth.uid());
  insert into profiles(id) values (auth.uid()) on conflict do nothing;
  -- уже в полной паре — во вторую не пускаем
  if exists (select 1 from couples where (a = auth.uid() or b = auth.uid()) and b is not null and code <> upper(p_code)) then
    raise exception 'already paired';
  end if;
  -- был один (свой малыш без пары) и пришёл по приглашению — своя пустая пара удаляется, малыш становится общим
  if exists (select 1 from couples where code = upper(p_code) and b is null and a <> auth.uid()) then
    delete from couples where a = auth.uid() and b is null and code <> upper(p_code);
  end if;
  update couples set b = auth.uid() where code = upper(p_code) and b is null and a <> auth.uid() returning id into cid;
  if cid is null then
    select id into cid from couples where code = upper(p_code) and (a = auth.uid() or b = auth.uid());
  end if;
  return cid;  -- null = код неверный или пара уже полная
end $$;

-- ---------- жизнь малыша: всё считает сервер ----------
create or replace function public._decay(c couples) returns jsonb
language plpgsql immutable as $$
declare h float := greatest(0, extract(epoch from (now() - c.life_at)) / 3600.0);
        k float := case when c.sleeping then 0.5 else 1 end;
        l jsonb := c.life;
begin
  return jsonb_build_object(
    'food',   greatest(0, (l->>'food')::float  - h * k / 9.0),
    'clean',  greatest(0, (l->>'clean')::float - h * k / 30.0),
    'love',   greatest(0, (l->>'love')::float  - h * k / 14.0),
    'energy', case when c.sleeping then least(1, (l->>'energy')::float + h / 6.0)
                   else greatest(0, (l->>'energy')::float - h / 16.0) end);
end $$;

create or replace function public.care(p_kind text) returns public.couples
language plpgsql security definer set search_path = public as $$
declare c couples; l jsonb; me uuid := auth.uid(); today date; done_today int; caps jsonb; cap int; gain int; xp_gain int;
        n int; last date; sp int;
begin
  if me is null then raise exception 'not signed in'; end if;
  select * into c from couples where id = my_couple() for update;
  if c.id is null then raise exception 'no couple'; end if;
  l := _decay(c);
  today := (now() at time zone c.tz)::date;
  case p_kind
    when 'feed'   then if (l->>'food')::float > 0.9 then raise exception 'full'; end if;
                       l := jsonb_set(l, '{food}', to_jsonb(least(1, (l->>'food')::float + 0.45)));
    when 'wash'   then l := jsonb_set(l, '{clean}', to_jsonb(1));
    when 'pet'    then l := jsonb_set(l, '{love}', to_jsonb(least(1, (l->>'love')::float + 0.035)));
    when 'tickle' then l := jsonb_set(l, '{love}', to_jsonb(least(1, (l->>'love')::float + 0.04)));
    when 'hug'    then l := jsonb_set(l, '{love}', to_jsonb(least(1, (l->>'love')::float + 0.15)));
    when 'miss'   then l := jsonb_set(l, '{love}', to_jsonb(least(1, (l->>'love')::float + 0.05)));
    when 'sleep'  then c.sleeping := true;
    when 'wake'   then c.sleeping := false;
    when 'visit'  then c.room := 1 - c.room;
    when 'note','voice','photo','dream','answer','gift','egg' then null;
    else raise exception 'unknown kind %', p_kind;
  end case;
  -- искорки и опыт с дневным лимитом на каждое действие
  caps := '{"feed":[2,2,6],"wash":[2,2,6],"pet":[1,3,2],"tickle":[1,2,2],"hug":[1,3,2],"miss":[1,2,2],"sleep":[1,1,3],"wake":[1,1,2],
            "note":[2,3,6],"voice":[2,3,6],"photo":[2,3,6],"answer":[2,1,6],"dream":[3,3,10],"gift":[0,5,8],"visit":[0,3,1],"egg":[0,1,0]}';
  select count(*) into done_today from events e
    where e.couple = c.id and e.who = me and e.kind = p_kind and (e.at at time zone c.tz)::date = today;
  cap := (caps->p_kind->>1)::int; gain := (caps->p_kind->>0)::int; xp_gain := (caps->p_kind->>2)::int;
  insert into events(couple, who, kind) values (c.id, me, p_kind);
  if done_today < cap then
    sp := coalesce((c.sparks->>me::text)::int, 3) + gain;
    c.sparks := jsonb_set(c.sparks, array[me::text], to_jsonb(sp));
    c.xp := c.xp + xp_gain;
  end if;
  -- огонёк: день засчитан, когда в нём есть забота от обоих
  if p_kind in ('feed','wash','pet','tickle','hug','miss','sleep','wake','note','voice','photo','answer')
     and (select count(distinct who) from events e where e.couple = c.id and (e.at at time zone c.tz)::date = today
          and e.kind in ('feed','wash','pet','tickle','hug','miss','sleep','wake','note','voice','photo','answer')) = 2 then
    last := (c.streak->>'last')::date;
    if last is distinct from today then
      n := case when last = today - 1 then coalesce((c.streak->>'n')::int, 0) + 1 else 1 end;
      c.streak := jsonb_set(jsonb_set(c.streak, '{n}', to_jsonb(n)), '{last}', to_jsonb(today::text));
      -- бонус за серию обоим
      c.sparks := (select jsonb_object_agg(key, to_jsonb(value::text::int + least(5, n))) from jsonb_each(c.sparks));
    end if;
  end if;
  update couples set life = l, life_at = now(), sleeping = c.sleeping, room = c.room, sparks = c.sparks, xp = c.xp, streak = c.streak
    where id = c.id returning * into c;
  return c;
end $$;

-- огонёк погас? проверка при каждом входе. Вернуть можно в течение суток, раз в 30 дней.
create or replace function public.streak_check() returns public.couples
language plpgsql security definer set search_path = public as $$
declare c couples; today date; last date;
begin
  select * into c from couples where id = my_couple() for update;
  if c.id is null then return null; end if;
  today := (now() at time zone c.tz)::date; last := (c.streak->>'last')::date;
  if coalesce((c.streak->>'n')::int,0) > 0 and last < today - 1 then
    c.streak := jsonb_build_object('n', 0, 'last', null, 'lost', jsonb_build_object('n', (c.streak->>'n')::int, 'at', now()), 'restored_at', c.streak->'restored_at');
    update couples set streak = c.streak where id = c.id returning * into c;
  end if;
  return c;
end $$;

create or replace function public.streak_restore() returns public.couples
language plpgsql security definer set search_path = public as $$
declare c couples; lost jsonb; today date;
begin
  select * into c from couples where id = my_couple() for update;
  lost := c.streak->'lost';
  if lost is null or (lost->>'at')::timestamptz < now() - interval '24 hours' then raise exception 'too late'; end if;
  if (c.streak->>'restored_at') is not null and (c.streak->>'restored_at')::timestamptz > now() - interval '30 days' then raise exception 'once per 30 days'; end if;
  today := (now() at time zone c.tz)::date;
  c.streak := jsonb_build_object('n', (lost->>'n')::int, 'last', (today - 1)::text, 'lost', null, 'restored_at', now());
  update couples set streak = c.streak where id = c.id returning * into c;
  return c;
end $$;

-- покупка вещи в общий гардероб: списываются искорки покупателя, вещь подписана «от кого»
create or replace function public.buy(p_cat text, p_key text, p_price int) returns public.couples
language plpgsql security definer set search_path = public as $$
declare c couples; me uuid := auth.uid(); sp int;
begin
  select * into c from couples where id = my_couple() for update;
  if c.id is null then raise exception 'no couple'; end if;
  if p_price < 0 or p_price > 500 then raise exception 'bad price'; end if;
  if c.wardrobe->'own' ? (p_cat||':'||p_key) then return c; end if;
  sp := coalesce((c.sparks->>me::text)::int, 3);
  if sp < p_price then raise exception 'not enough sparks'; end if;
  c.sparks := jsonb_set(c.sparks, array[me::text], to_jsonb(sp - p_price));
  c.wardrobe := jsonb_set(c.wardrobe, array['own', p_cat||':'||p_key], to_jsonb(me::text));
  c.wardrobe := jsonb_set(c.wardrobe, '{log}', (jsonb_build_array(jsonb_build_object('c',p_cat,'k',p_key,'who',me,'ts',now())) || coalesce(c.wardrobe->'log','[]'::jsonb)));
  insert into events(couple, who, kind) values (c.id, me, 'gift');
  update couples set sparks = c.sparks, wardrobe = c.wardrobe where id = c.id returning * into c;
  return c;
end $$;

-- внешность и имя малыша, яйцо (оба греют в один день)
create or replace function public.set_pet(p_pet jsonb, p_look jsonb) returns public.couples
language plpgsql security definer set search_path = public as $$
declare c couples;
begin
  -- имя меняется только через name_pet: здесь его поля не трогаем
  update couples set pet = pet || coalesce(p_pet - 'name' - 'prop' - 'vote' - 'final' - 'by', '{}'::jsonb), look = coalesce(p_look, look)
    where id = my_couple() returning * into c;
  return c;
end $$;

create or replace function public.warm_egg(p_amount real) returns public.couples
language plpgsql security definer set search_path = public as $$
declare c couples; side text;
begin
  select * into c from couples where id = my_couple() for update;
  if c.id is null then raise exception 'no couple'; end if;
  side := case when c.a = auth.uid() then 'a' else 'b' end;
  -- тепло копится и ждёт: вылупится, когда погреют оба (не обязательно в один день)
  c.egg := jsonb_set(coalesce(c.egg, '{}'::jsonb), array[side], to_jsonb(least(1, greatest(coalesce((c.egg->>side)::real, 0), p_amount))));
  if c.b is not null and coalesce((c.egg->>'a')::real, 0) >= 1 and coalesce((c.egg->>'b')::real, 0) >= 1 then c.egg := jsonb_set(c.egg, '{hatched}', 'true'); end if;
  update couples set egg = c.egg where id = c.id returning * into c;
  return c;
end $$;

-- разорвать пару: малыш, записки, события и мечты пары удаляются у обоих. Каждый начнёт заново: тест, яйцо, имя.
create or replace function public.leave_couple() returns void
language plpgsql security definer set search_path = public as $$
declare cid uuid;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  cid := my_couple();
  if cid is null then return; end if;
  delete from couples where id = cid;   -- записки, события, мечты удаляются каскадом
end $$;

create or replace function public.set_meet(p_date date) returns public.couples
language plpgsql security definer set search_path = public as $$
declare c couples;
begin
  update couples set meet = p_date where id = my_couple() returning * into c;
  return c;
end $$;

-- имя малыша: каждый предлагает своё; совпало — готово; разное — оба выбирают из двух; снова разное — решает малыш
create or replace function public.name_pet(p_kind text, p_name text) returns public.couples
language plpgsql security definer set search_path = public as $$
declare c couples; me text := auth.uid()::text; ot text; pt jsonb; pm text; po text; vo text;
begin
  if auth.uid() is null then raise exception 'not signed in'; end if;
  p_name := btrim(coalesce(p_name, ''));
  if char_length(p_name) < 1 or char_length(p_name) > 14 then raise exception 'bad name'; end if;
  select * into c from couples where id = my_couple() for update;
  if c.id is null then raise exception 'no couple'; end if;
  ot := case when c.a::text = me then c.b::text else c.a::text end;
  pt := c.pet;
  if p_kind = 'prop' then
    if coalesce((pt->>'final')::boolean, false) then pt := pt - 'vote' - 'by' || '{"final":false}'; pt := jsonb_set(pt, '{prop}', '{}'); end if;
    pt := jsonb_set(pt, '{prop}', coalesce(pt->'prop', '{}') || jsonb_build_object(me, p_name));
    pt := pt - 'vote';
    if pt->>'name' is null then pt := jsonb_set(pt, '{name}', to_jsonb(p_name)); end if;
    po := pt->'prop'->>ot;
    if po is not null and lower(po) = lower(p_name) then
      pt := pt || jsonb_build_object('name', po, 'final', true);
    end if;
  elsif p_kind = 'vote' then
    pm := pt->'prop'->>me; po := pt->'prop'->>ot;
    if pm is null or po is null then raise exception 'nothing to vote'; end if;
    if p_name not in (pm, po) then raise exception 'bad vote'; end if;
    pt := jsonb_set(pt, '{vote}', coalesce(pt->'vote', '{}') || jsonb_build_object(me, p_name));
    vo := pt->'vote'->>ot;
    if p_name = po then                                 -- согласился с половинкой
      pt := pt || jsonb_build_object('name', p_name, 'final', true);
    elsif vo is not null then                           -- оба стоят на своём — малыш выбирает сам
      pt := pt || jsonb_build_object('name', case when ('x' || substr(md5(c.id::text || pm || po), 1, 1))::bit(4)::int % 2 = 0 then least(pm, po) else greatest(pm, po) end, 'final', true, 'by', 'pet');
    end if;
  else raise exception 'bad kind';
  end if;
  update couples set pet = pt where id = c.id returning * into c;
  return c;
end $$;

create or replace function public.set_since(p_date date) returns public.couples
language plpgsql security definer set search_path = public as $$
declare c couples;
begin
  update couples set since = p_date where id = my_couple() returning * into c;
  return c;
end $$;

-- ---------- файлы: приватный bucket, папка = id пары, внутри только шифротекст ----------
insert into storage.buckets (id, name, public, file_size_limit)
values ('media', 'media', false, 10485760) on conflict (id) do nothing;
drop policy if exists p_media_sel on storage.objects;
create policy p_media_sel on storage.objects for select to authenticated
  using (bucket_id = 'media' and (storage.foldername(name))[1] = my_couple()::text);
drop policy if exists p_media_ins on storage.objects;
create policy p_media_ins on storage.objects for insert to authenticated
  with check (bucket_id = 'media' and (storage.foldername(name))[1] = my_couple()::text);
drop policy if exists p_media_del on storage.objects;
create policy p_media_del on storage.objects for delete to authenticated
  using (bucket_id = 'media' and (storage.foldername(name))[1] = my_couple()::text and owner = auth.uid());

-- ---------- realtime: второй телефон мгновенно видит изменения ----------
do $$ begin
  begin alter publication supabase_realtime add table public.couples; exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.events;  exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.notes;   exception when duplicate_object then null; end;
  begin alter publication supabase_realtime add table public.profiles; exception when duplicate_object then null; end;
end $$;

-- права на функции: только вошедшим
revoke all on function public.care(text), public.buy(text,text,int), public.create_couple(text), public.join_couple(text),
  public.streak_check(), public.streak_restore(), public.set_pet(jsonb,jsonb), public.warm_egg(real), public.set_meet(date), public.name_pet(text,text), public.set_since(date), public.leave_couple() from public, anon;
grant execute on function public.care(text), public.buy(text,text,int), public.create_couple(text), public.join_couple(text),
  public.streak_check(), public.streak_restore(), public.set_pet(jsonb,jsonb), public.warm_egg(real), public.set_meet(date), public.name_pet(text,text), public.set_since(date), public.leave_couple() to authenticated;

-- ---------- права на таблицы: явно, не полагаясь на настройки проекта ----------
-- Гостю (anon) — ничего. Вошедшим — только то, что дальше режут правила RLS выше.
revoke all on public.profiles, public.couples, public.events, public.notes, public.dreams, public.push_subs, public.push_log, public.join_attempts from anon;
revoke all on public.push_log, public.join_attempts from authenticated;
grant select, insert, update on public.profiles to authenticated;
grant select on public.couples, public.events to authenticated;
grant select, insert, update, delete on public.notes, public.dreams, public.push_subs to authenticated;
grant usage, select on all sequences in schema public to authenticated;
