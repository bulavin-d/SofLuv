/* =====================================================================
   SofLuv · облако (Supabase). Если config.js пустой — приложение работает в демо-режиме на одном телефоне.
   Здесь: вход по коду из почты, создание/вход в пару по ссылке с секретом, синхронизация малыша,
   realtime (второй телефон видит всё сразу), шифрованные карточки/записки/медиа/локация, web push.
   Сервер — единственный, кто меняет жизнь малыша, огонёк и искорки (функции care/buy в schema.sql).
   ===================================================================== */
const CLOUD=(()=>{
const CFG=window.SOFLUV_CONFIG||{};
const on=!!(CFG.url&&CFG.anonKey&&window.supabase&&window.supabase.createClient);
let sb=null,me=null,cp=null,ch=null,partner=null;     // cp — строка пары
if(on)sb=window.supabase.createClient(CFG.url,CFG.anonKey,{auth:{persistSession:true,autoRefreshToken:true,storageKey:'sofluv-auth',detectSessionInUrl:true}});
const ready=()=>on&&!!me&&!!cp;
const side=()=>cp&&me?(cp.a===me.id?0:1):0;                 // я — a (0) или b (1)
const pid=()=>cp?(side()===0?cp.b:cp.a):null;                 // id партнёра
const todayISO=()=>{const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
let todayWho={me:false,her:false};
/* ---------- вход ---------- */
async function session(){if(!on)return null;const {data}=await sb.auth.getSession();me=data.session?data.session.user:null;return me}
async function sendCode(email){email=(email||'').trim().toLowerCase();const {error}=await sb.auth.signInWithOtp({email,options:{shouldCreateUser:true,emailRedirectTo:location.origin+location.pathname}});if(error)throw error;return true}
async function verify(email,code){email=(email||'').trim().toLowerCase();code=(code||'').replace(/\D/g,'');
 // новому человеку Supabase шлёт письмо «подтверждение», вернувшемуся — «вход»; пробуем оба вида кода
 let r=await sb.auth.verifyOtp({email,token:code,type:'email'});if(r.error&&!/rate|many/i.test(r.error.message))r=await sb.auth.verifyOtp({email,token:code,type:'signup'});
 const {data,error}=r;if(error)throw error;me=data.user;
 await sb.from('profiles').upsert({id:me.id},{onConflict:'id',ignoreDuplicates:true});return me}
/* половинка ушла: её данные стираем с телефона */
function partnerLeft(row){S.pair.pid=null;S.pair.ans=null;S.pair.pname='';S.pair.pg='';partner=null;if(window.US)US.setCard('her',{});
 save();if(OB.stage==='home')toast('Половинка вышла из пары. Малыш остался с тобой')}
/* разорвать пару самому: малыш остаётся у половинки, ты начинаешь с нового яйца */
function resetLocal(){S.pair={code:'',linked:false,since:''};S.pet={name:'',born:0};S.egg={day:'',me:0,her:0};S.ans={};S.ldr={mood:{},q2:{},meet:'',peace:{}};S.cycHer=null;S.feedL=[];S.qDay='';
 S.look={head:'none',neck:'none',esh:'shine',mat:'fog',col:'auto',blush:1};S.wd={own:{},log:[]};if(S.mech)S.mech.cloud=null;if(window.US)US.reset();save()}
function hardReload(){try{location.replace(location.pathname+location.search)}catch(e){location.reload()}}
/* свои файлы в хранилище удаляем сами (SQL их не трогает) — чтобы не копились */
async function purgeMyMedia(){try{if(!cp)return;const {data}=await sb.storage.from('media').list(cp.id,{limit:1000});if(data&&data.length)await sb.storage.from('media').remove(data.map(f=>cp.id+'/'+f.name))}catch(e){}}
async function leaveCouple(){await purgeMyMedia();const {error}=await sb.rpc('leave_couple');if(error)throw error;await SEC.forget();cp=null;if(ch){sb.removeChannel(ch);ch=null}resetLocal();try{sessionStorage.setItem('sofluv-msg','Пара разорвана. Начнём заново')}catch(e){}hardReload()}
/* половинка разорвала пару — малыш исчез у обоих, начинаем с нуля */
let goneBusy=0;async function coupleGone(){if(goneBusy)return;goneBusy=1;if(ch){sb.removeChannel(ch);ch=null}cp=null;await SEC.forget();const nm=S.pair.pname;resetLocal();
 try{sessionStorage.setItem('sofluv-msg',(nm||'Половинка')+' разорвал'+(S.me.g==='f'?'':'а')+' пару. Начнём заново')}catch(e){}hardReload()}
async function signOut(){try{await sb.auth.signOut()}catch(e){}await SEC.forget();me=null;cp=null}
/* ---------- пара ---------- */
function inviteLink(code){return location.origin+location.pathname+'#j='+code}
function parseInvite(s){s=(s||'').trim();const m=s.match(/#?j=([A-Z0-9]{8})(?:\.([A-Z0-9]{32}))?/i)||s.toUpperCase().replace(/[\s·•-]/g,'').match(/^([A-Z0-9]{8})([A-Z0-9]{32})?$/);return m?{code:m[1].toUpperCase(),secret:m[2]?m[2].toUpperCase():''}:null}
async function createPair(){const code=SEC.code(8);
 const {error}=await sb.rpc('create_couple',{p_code:code});if(error)throw error;await loadCouple();return{code,link:inviteLink(code)}}
async function joinPair(inv){const {data:cid,error}=await sb.rpc('join_couple',{p_code:inv.code});if(error)throw error;if(!cid)throw new Error('Код не подошёл или пара уже полная');
 if(inv.secret)await SEC.setup(inv.secret,cid).catch(()=>{});await loadCouple();return cid}
async function loadCouple(){const {data,error}=await sb.from('couples').select('*').or(`a.eq.${me.id},b.eq.${me.id}`).order('created_at',{ascending:false}).limit(1);
 if(error)throw error;cp=data&&data[0]||null;if(!cp&&S.pair&&S.pair.pid){S.pair.pid=null;await SEC.forget();resetLocal()}if(cp){await SEC.load();
  apply(cp);await loadPartner();await loadToday();subscribe();checkBan();if(window.GEO)GEO.flush()}return cp}
/* ---------- применяем строку пары к локальному состоянию ---------- */
function apply(row){if(!row)return;cp=row;
 const lifeT=Date.parse(row.life_at);S.life=Object.assign({},row.life,{t:lifeT});if(window.LIFE){Object.assign(LIFE.L,S.life);LIFE.tick()}
 S.sleep=row.sleeping;if(OB.stage==='home'){if(row.sleeping&&M.mode==='idle')M.mode='sleep';if(!row.sleeping&&M.mode==='sleep')wake()}
 const myRoom=row.room===side()?0:1;if(OB.stage==='home'&&M.room!==myRoom&&!M.act&&M.mode==='idle'){goVisit()}else if(OB.stage!=='home')M.room=myRoom;
 S.mech=S.mech||{};S.mech.cloud={streak:row.streak,sp:(row.sparks||{})[me.id]??3,spHer:pid()?((row.sparks||{})[pid()]??3):null,xp:row.xp};
 const own={};Object.entries((row.wardrobe||{}).own||{}).forEach(([k,v])=>own[k]=v===me.id?'me':'her');
 S.wd={own,log:((row.wardrobe||{}).log||[]).map(l=>({c:l.c,k:l.k,n:(LK0(l.c)||{})[l.k]?LK0(l.c)[l.k].n:l.k,who:l.who===me.id?'me':'her',ts:Date.parse(l.ts)}))};
 if(row.pet){const pp=row.pet,mid=me.id,oid=pid(),g=(o,k)=>k?(o||{})[k]:undefined;const prevHer=S.pet&&S.pet.prop&&S.pet.prop.her;
  S.pet=Object.assign({},S.pet,{name:pp.name||'',born:pp.born||S.pet.born||0,final:!!pp.final,by:pp.by||null,prop:{me:g(pp.prop,mid),her:g(pp.prop,oid)},vote:{me:g(pp.vote,mid),her:g(pp.vote,oid)}});
  const nh=S.pet.prop.her;if(nh&&nh!==prevHer&&!S.pet.final&&OB.stage==='home'&&window.NAME){toast(`${S.pair.pname||'Половинка'} предлагает имя «${nh}»`,'#B89BFF');setTimeout(()=>{if(NAME.state()==='choose'&&!(window.TOUR&&TOUR.active()))NAME.openChoose()},1500)}
  if(window.NAME)setTimeout(()=>NAME.finalized(),0)}
 if(row.look&&row.look.mat&&!lookPend){Object.assign(S.look,row.look);S.look.head='none';S.look.neck='none'}
 if(row.since)S.pair.since=row.since;S.pair.linked=!!row.b;S.pair.code=row.code;
 if(row.b)S.pair.pid=row.a===me.id?row.b:row.a;else if(S.pair.pid)partnerLeft(row);
 save();if(typeof updHud==='function'&&OB.stage==='home')updHud();if(window.TAB==='us'&&window.US)US.render()}
async function loadPartner(){const id=pid();if(!id){partner=null;return}
 const {data}=await sb.from('profiles').select('*').eq('id',id).single();partner=data||null;
 if(partner){S.pair.pg=partner.gender;if(partner.answers&&partner.answers.el){const was=S.pair.ans&&S.pair.ans.el;S.pair.ans=partner.answers;if(!was&&OB.stage==='home'&&S.pet.name)toast(`${S.pet.name} взял частичку от ${S.pair.pname||'половинки'}`,css(LK.b))}
  const card=await SEC.dec(partner.card);if(card&&window.US)US.setCard('her',card);
  const nm=await SEC.dec(partner.name_box);if(nm&&nm.n)S.pair.pname=nm.n;
  if(window.GEO)GEO.partner(await SEC.dec(partner.geo),partner.geo_at);
  if(partner.sky)S.sky[1]=Object.assign({pal:'auto',wx:'auto'},partner.sky);
  if(partner.wx){const old=WXR[1].t;WXR[1].t=partner.wx.t;WXR[1].temp=partner.wx.temp;if(old!==undefined&&old!==partner.wx.t&&[1,2,7].includes(partner.wx.t)&&OB.stage==='home'){const nm=S.pair.pname||(S.me.g==='f'?'Он':'Она');toast(`${nm} сейчас ${{1:'под снегом',2:'под дождём',7:'в грозу'}[partner.wx.t]} ${Math.round(partner.wx.temp)}°`,'#8FB8FF')}}
  swName()}}
/* имя партнёра — в IndexedDB для service worker: пуш покажет «Алина сейчас под снегом», хотя сервер имени не знает */
function swName(){try{const r=indexedDB.open('sofluv-sw',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>{const t=r.result.transaction('k','readwrite');t.objectStore('k').put(S.pair.pname||'', 'pname')}}catch(e){}}
async function loadToday(){const since=new Date();since.setHours(0,0,0,0);
 const {data}=await sb.from('events').select('who,kind,at').eq('couple',cp.id).gte('at',since.toISOString());
 todayWho={me:(data||[]).some(e=>e.who===me.id&&e.kind!=='gift'),her:(data||[]).some(e=>e.who!==me.id&&e.kind!=='gift')}}
/* ---------- забота: всё через сервер ---------- */
const KIND={feed:'feed',wash:'wash',hug:'hug',pet:'pet',tickle:'tickle',sleep:'sleep',wake:'wake',note:'note',voice:'voice',photo:'photo',dream:'dream',miss:'miss',visit:'visit',answer:'answer'};
let petT=0;
async function care(k){if(!ready()||!KIND[k])return;if(k==='pet'){if(Date.now()-petT<20000)return;petT=Date.now()}
 const {data,error}=await sb.rpc('care',{p_kind:KIND[k]});if(error){if(!/full/.test(error.message))reportErr('care:'+k,error);return}
 todayWho.me=true;apply(data)}
async function buy(c,k,p){const {data,error}=await sb.rpc('buy',{p_cat:c,p_key:k,p_price:p});if(error){toast(/enough/.test(error.message)?'Не хватает ✦':'Не получилось');return false}apply(data);return true}
async function namePet(kind,n){if(!ready())return;const {data,error}=await sb.rpc('name_pet',{p_kind:kind,p_name:n});if(error){toast('Не получилось сохранить имя');return}apply(data)}
async function setSince(d){if(!ready())return;const {data}=await sb.rpc('set_since',{p_date:d||null});if(data)apply(data)}
/* приглашение по ссылке ждёт входа: сохраняем и убираем из адреса (секрет не должен висеть в истории) */
const INV='sofluv-inv';
try{const m=location.hash.match(/#j=[A-Z0-9]{8}(?:\.[A-Z0-9]{32})?/i);if(m){localStorage.setItem(INV,m[0]);history.replaceState(null,'',location.pathname+location.search)}}catch(e){}
const pendingInvite=()=>{try{return parseInvite(localStorage.getItem(INV)||'')}catch(e){return null}};
const clearInvite=()=>{try{localStorage.removeItem(INV)}catch(e){}};
async function ensureCouple(){if(!me)return null;await loadCouple();const inv=pendingInvite();
 if(inv&&(!cp||!cp.b)&&(!cp||cp.code!==inv.code)){clearInvite();try{await joinPair(inv);S.egg={day:'',me:0,her:0};save();if(OB.stage!=='boot'&&OB.stage!=='hello'&&OB.stage!=='code')toast('Пара соединена')}catch(e){toast(/already/.test(e.message)?'Ты уже в паре':/attempts/.test(e.message)?'Слишком много попыток — подожди час':'Приглашение не подошло')}}
 else if(inv){clearInvite();if(cp&&cp.code===inv.code&&inv.secret){try{await SEC.setup(inv.secret,cp.id);await SEC.load()}catch(e){}}}  // своя ссылка на новом телефоне — возвращает ключ
 if(!cp)await createPair();return cp}
/* ---------- мечты: общие, текст и фото зашифрованы ---------- */
async function listDreams(){if(!ready())return null;const {data,error}=await sb.from('dreams').select('*').eq('couple',cp.id).order('created_at',{ascending:false});if(error)return null;
 const out=[];for(const r of data||[]){const b=await SEC.dec(r.box);if(b)out.push({id:r.id,t:b.t||'',photo:b.photo||null,done:r.done,date:r.done_at?Date.parse(r.done_at):0})}return out}
async function addDream(t){if(!ready())return null;const {data}=await sb.from('dreams').insert({couple:cp.id,box:await SEC.enc({t})}).select('id').single();return data&&data.id}
async function updDream(d){if(!ready())return;await sb.from('dreams').update({done:!!d.done,done_at:d.done?new Date(d.date||Date.now()).toISOString():null,box:await SEC.enc({t:d.t,photo:d.photo||null})}).eq('id',d.id)}
async function delDream(id){if(!ready())return;await sb.from('dreams').delete().eq('id',id)}
/* новый телефон: войти по почте можно, а ключа нет — вводим секрет пары (или открываем свежую ссылку от половинки) */
async function enterSecret(s){if(!cp)return false;const inv=parseInvite(s);const sec=inv?inv.secret:(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');if(sec.length!==32)return false;
 if(inv&&inv.code!==cp.code)return false;await SEC.setup(sec,cp.id);await SEC.load();await loadPartner();return true}
async function setPet(pet,look){if(!ready())return;const {data}=await sb.rpc('set_pet',{p_pet:pet||null,p_look:look||null});if(data)apply(data)}
/* гардероб и небо — общие: меняешь у себя, у половинки меняется через секунду */
let lookT=0,lookPend=false;function lookChanged(){if(!ready())return;clearTimeout(lookT);lookPend=true;
 lookT=setTimeout(async()=>{try{await Promise.all([setPet(null,S.look),saveProfile({sky:S.sky[0]})])}catch(e){reportErr('look',e)}lookPend=false},500)}
async function warmEgg(v){if(!ready())return null;const {data}=await sb.rpc('warm_egg',{p_amount:v});if(data)apply(data);return data&&data.egg}
async function streakCheck(){if(!ready())return;const {data}=await sb.rpc('streak_check');if(data)apply(data)}
async function streakRestore(){const {data,error}=await sb.rpc('streak_restore');if(error){toast(/30/.test(error.message)?'Возвращать можно раз в 30 дней':'Поздно — прошло больше суток');return false}apply(data);return true}
/* ---------- профиль: всё личное шифруется ---------- */
async function saveProfile(extra){if(!ready())return;const row=Object.assign({id:me.id},extra||{});const {error}=await sb.from('profiles').upsert(row);if(error){reportErr('profile',error);throw error}}
async function saveCard(card){if(!ready())return;await saveProfile({card:await SEC.enc(card)})}
async function saveName(n){if(!ready())return;await saveProfile({name_box:await SEC.enc({n})})}
async function saveBasics(){if(!ready())return;let tz='Asia/Almaty';try{tz=Intl.DateTimeFormat().resolvedOptions().timeZone||tz}catch(e){}await saveProfile({gender:S.me.g,tz,answers:{el:S.ans.el,elP:S.ans.elP,anim:S.ans.anim,temp:S.ans.temp,face:S.ans.face},sky:S.sky[0]})}
let wxLast='';async function saveWx(w){if(!ready())return;const k=w.t+'|'+Math.round(w.temp);if(k===wxLast)return;wxLast=k;await saveProfile({wx:{t:w.t,temp:Math.round(w.temp*10)/10,code:w.code,at:new Date().toISOString()}})}
async function setMeet(d){if(!ready())return;const {data}=await sb.rpc('set_meet',{p_date:d||null});if(data)apply(data)}
/* ---------- записки, голосовые, фото ---------- */
async function sendNote(kind,payload,bytes){if(!ready())return null;if(S.banned)throw new Error('Аккаунт заблокирован модерацией');let media=null;
 if(bytes){media=`${cp.id}/${crypto.randomUUID()}.raw`;const type=(payload&&payload.mime)||'application/octet-stream';
  const {error}=await sb.storage.from('media').upload(media,new Blob([bytes],{type}),{contentType:type,upsert:false});if(error)throw error}
 const {data,error}=await sb.from('notes').insert({couple:cp.id,who:me.id,kind,box:await SEC.enc(payload),media}).select().single();if(error)throw error;
 care(kind==='text'?'note':kind);return data}
async function openNote(n){const body=await SEC.dec(n.box);let blob=null;
 if(n.media){const {data,error}=await sb.storage.from('media').download(n.media);if(error)throw new Error('Файл не найден — возможно, его удалили');
  const type=(body&&body.mime)||'application/octet-stream';
  if(n.media.endsWith('.raw'))blob=new Blob([await data.arrayBuffer()],{type});else blob=new Blob([await SEC.decBytes(await data.arrayBuffer())],{type})}
 if(n.who!==me.id&&!n.seen_at)sb.from('notes').update({seen_at:new Date().toISOString()}).eq('id',n.id).then(()=>{});
 return{body,blob}}
async function listNotes(limit){if(!ready())return[];const {data}=await sb.from('notes').select('*').eq('couple',cp.id).order('at',{ascending:false}).limit(limit||30);return data||[]}
async function saveGeo(box){if(!ready())return;await saveProfile({geo:await SEC.enc(box),geo_at:new Date().toISOString()})}
/* ---------- realtime ---------- */
function subscribe(){if(ch)sb.removeChannel(ch);
 ch=sb.channel('c-'+cp.id)
  .on('postgres_changes',{event:'UPDATE',schema:'public',table:'couples',filter:`id=eq.${cp.id}`},p=>apply(p.new))
  .on('postgres_changes',{event:'*',schema:'public',table:'dreams',filter:`couple=eq.${cp.id}`},()=>{if(window.US)US.syncDreams(true)})
  .on('postgres_changes',{event:'DELETE',schema:'public',table:'couples'},p=>{if(cp&&p.old&&p.old.id===cp.id)coupleGone()})
  .on('postgres_changes',{event:'INSERT',schema:'public',table:'events',filter:`couple=eq.${cp.id}`},p=>{const e=p.new;if(e.who===me.id)return;todayWho.her=true;if(window.LIFE)LIFE.partnerDid(e.kind)})
  .on('postgres_changes',{event:'INSERT',schema:'public',table:'notes',filter:`couple=eq.${cp.id}`},async p=>{if(p.new.who===me.id||!window.LIFE)return;if(p.new.kind==='answer'){const b=await SEC.dec(p.new.box);if(window.LDR&&LDR.incoming(b)){LIFE.incomingLdr(b);if(window.TAB==='us')US.render();return}}LIFE.incoming(p.new)})
  .on('postgres_changes',{event:'UPDATE',schema:'public',table:'profiles',filter:`id=eq.${pid()}`},()=>loadPartner())
  .subscribe()}
/* ---------- web push ---------- */
const u8=b=>{const p='='.repeat((4-b.length%4)%4);const s=atob((b+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(s,c=>c.charCodeAt(0))};
async function enablePush(){if(!ready()||!CFG.vapidPublicKey)throw new Error('Пуши не настроены (нет VAPID-ключа в config.js)');
 if(!('serviceWorker' in navigator)||!('PushManager' in window))throw new Error(/iPhone|iPad/.test(navigator.userAgent)?'На iPhone пуши работают только из приложения на экране «Домой»: Поделиться → На экран «Домой»':'Браузер не поддерживает пуши');
 const perm=await Notification.requestPermission();if(perm!=='granted')throw new Error('Уведомления запрещены в настройках');
 const reg=await navigator.serviceWorker.ready;const sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(CFG.vapidPublicKey)});
 const j=sub.toJSON();await sb.from('push_subs').upsert({user_id:me.id,endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth},{onConflict:'endpoint'});return true}
/* уведомления уже разрешены — тихо проверяем подписку при каждом запуске (без вопросов человеку).
   Чинит тех, кто разрешил раньше, чем на сервере появился ключ пушей, и протухшие подписки */
async function syncPush(){try{if(!ready()||!CFG.vapidPublicKey||!('Notification' in window)||Notification.permission!=='granted'||!('serviceWorker' in navigator)||!('PushManager' in window))return;
 const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();
 if(!sub)sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8(CFG.vapidPublicKey)});
 const j=sub.toJSON();const {error}=await sb.from('push_subs').upsert({user_id:me.id,endpoint:j.endpoint,p256dh:j.keys.p256dh,auth:j.keys.auth},{onConflict:'endpoint'});if(error)reportErr('push-sync',error)}catch(e){reportErr('push-sync',e)}}
/* фото профиля: 512 px в хранилище пары, в карточке — только путь и маленькое превью */
async function uploadAva(blob,old){if(!ready())return null;const path=`${cp.id}/ava-${me.id}-${Date.now()}.jpg`;
 const {error}=await sb.storage.from('media').upload(path,blob,{contentType:'image/jpeg',upsert:false});if(error)throw error;
 if(old&&old.includes('/ava-'+me.id))sb.storage.from('media').remove([old]).then(()=>{},()=>{});return path}
async function fileBlob(path){const {data,error}=await sb.storage.from('media').download(path);if(error)throw error;return data}
async function savePushPrefs(){if(ready())await saveProfile({push_prefs:S.push})}
/* ---------- журнал ошибок: пишем на сервер коротко, без личного — чтобы чинить по логам, а не по скринам ---------- */
let errN=0,errLast='';function reportErr(where,e){const msg=String(e&&(e.message||e.msg)||e).slice(0,300);console.warn(where,msg);if(!on||!me||errN>20||msg===errLast)return;errN++;errLast=msg;
 sb.from('client_errors').insert({user_id:me.id,where_:String(where).slice(0,40),msg,ua:navigator.userAgent.slice(0,160),v:'v12'}).then(()=>{},()=>{})}
window.addEventListener('error',e=>reportErr('js',e.error||e.message));window.addEventListener('unhandledrejection',e=>reportErr('promise',e.reason));
async function maybeEscrow(){}  // с v14 данные открыты для модерации правилами доступа — копия ключа не нужна
async function checkBan(){try{const {data}=await sb.from('bans').select('user_id').eq('user_id',me.id).maybeSingle();S.banned=!!data}catch(e){}return S.banned}
/* ---------- удалить аккаунт и всё о себе ---------- */
async function deleteMe(){await purgeMyMedia();const {error}=await sb.rpc('delete_me');if(error)throw error;await SEC.forget();try{await sb.auth.signOut()}catch(e){}}
/* ---------- старт ---------- */
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&cp&&me)sb.from('couples').select('id').eq('id',cp.id).then(({data})=>{if(data&&!data.length)coupleGone()})});
async function boot(){if(!on)return false;await session();if(!me)return false;await SEC.load();try{await ensureCouple();if(S.me&&S.me.name)saveName(S.me.name).catch(()=>{});await streakCheck();await syncLdr();saveBasics();if(window.CYC)CYC.share();syncPush()}catch(e){console.warn(e)}return true}
/* записки-ответы за последние 2 суток → настроение, вопрос дня, мир */
async function syncLdr(){if(!ready()||!window.LDR)return;const {data}=await sb.from('notes').select('*').eq('couple',cp.id).eq('kind','answer').neq('who',me.id).gte('at',new Date(Date.now()-40*864e5).toISOString()).order('at').limit(300);for(const n of data||[])LDR.incoming(await SEC.dec(n.box))}
return{uploadAva,fileBlob,maybeEscrow,checkBan,reportErr,deleteMe,saveProfile,on,boot,ready,session,sendCode,verify,signOut,createPair,joinPair,ensureCouple,leaveCouple,listDreams,addDream,updDream,delDream,enterSecret,needKey:()=>false,namePet,setSince,pendingInvite,parseInvite,inviteLink,loadCouple,care,buy,setPet,lookChanged,warmEgg,streakRestore,
 saveCard,saveName,saveBasics,saveWx,setMeet,syncLdr,sendNote,openNote,listNotes,saveGeo,enablePush,savePushPrefs,today:()=>todayWho,side,me:()=>me,couple:()=>cp,partner:()=>partner};})();
window.CLOUD=CLOUD;
