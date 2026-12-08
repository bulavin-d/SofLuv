/* =====================================================================
   SofLuv · вкладка «Мы» — плитки (bento). Мало текста: всё главное видно на плитке,
   подробности открываются в шите. Ввод текста — только в шитах и в чате, поэтому
   клавиатура не пропадает, когда что-то обновилось.
   ===================================================================== */
const US=(()=>{
const UK='sofluv4-us';
var D2;try{D2=JSON.parse(localStorage.getItem(UK))}catch(e){}
if(!D2)D2={dreams:(window.SOFLUV_CONFIG&&SOFLUV_CONFIG.url)?[]:[{id:1,t:'Встретить рассвет на крыше',done:false},{id:2,t:'Поехать на Иссык-Куль вдвоём',done:false},{id:3,t:'Приготовить вместе что-то сложное',done:true,date:Date.now()-20*864e5}],cards:{me:{},her:{}}};
const sv=()=>{try{localStorage.setItem(UK,JSON.stringify(D2))}catch(e){}};
/* карточка «о себе»: [ключ, подпись, пример, раздел, широкое, вопрос малыша, для кого: a — все, m — он, f — она] */
const F=[
 ['bday','День рождения','12 марта','base',0,'когда у тебя день рождения?','a'],['city','Город','Алматы','base',0,'в каком ты сейчас городе?','a'],['love','Язык любви','','base',1,'как ты чувствуешь любовь сильнее всего?','a'],
 ['helps','Мне помогает','обнять и просто выслушать','hard',1,'что тебе помогает, когда тебе плохо?','a'],['avoid','Лучше не делать','не давать советов, пока не спрошу','hard',1,'чего лучше не делать, когда ты расстроен(а)?','a'],['calm','Меня успокаивает','прогулка, тёплый душ','hard',1,'что тебя успокаивает?','a'],
 ['food','Любимая еда','том ям','taste',0,'что ты любишь есть больше всего?','a'],['sweet','Сладкое','макарон','taste',0,'без какого сладкого не можешь?','a'],['drink','Кофе / напиток','флэт уайт на овсяном','taste',0,'какой твой кофе или напиток?','a'],
 ['flowers','Цветы','пионы','taste',0,'какие цветы тебе нравятся?','f'],['perfume','Парфюм','Molecule 01','taste',0,'какой у тебя любимый аромат?','f'],
 ['car','Машина мечты','Porsche 911','taste',0,'какая у тебя машина мечты?','m'],['team','Спорт / команда','Реал Мадрид','taste',0,'за кого болеешь или каким спортом живёшь?','m'],
 ['game','Игра','CS2, Sims, Stardew','taste',0,'во что любишь играть?','a'],['brand','Любимый бренд','Nike, COS','taste',0,'какой бренд одежды любишь?','a'],['music','Музыка','Земфира','taste',0,'что сейчас слушаешь?','a'],['movie','Фильм / сериал','Интерстеллар','taste',0,'какой фильм или сериал пересматриваешь?','a'],['color','Цвет','лавандовый','taste',0,'какой твой цвет?','a'],
 ['wish','Хочу в подарок','плёночный фотик','wish',1,'что бы ты хотел(а) в подарок?','a'],['trip','Куда хочу поехать','Япония весной','wish',1,'куда мечтаешь поехать вдвоём?','a'],
 ['ring','Кольцо','17','size',0,'какой у тебя размер кольца?','f'],['shoes','Обувь','38','size',0,'какой размер обуви?','a'],['clothes','Одежда','S / 44','size',0,'какой размер одежды?','a'],
 ['dislike','Не люблю / аллергия','орехи, громкие места','no',1,'что ты не любишь или на что аллергия?','a']];
const FG=[['base','Главное'],['hard','Когда мне плохо'],['taste','Вкусы'],['wish','Мечтаю'],['size','Размеры'],['no','Не люблю']];
const LOVE=['Слова','Время вместе','Подарки','Помощь','Прикосновения'];
const FI={bday:'cake',city:'building-2',love:'hand-heart',helps:'life-buoy',avoid:'ban',calm:'leaf',food:'utensils',sweet:'candy',drink:'coffee',flowers:'flower-2',perfume:'spray-can',
 car:'car',team:'trophy',game:'gamepad-2',brand:'tag',music:'music',movie:'clapperboard',color:'palette',wish:'gift',trip:'plane',ring:'gem',shoes:'footprints',clothes:'shirt',dislike:'ban'};
const GI={base:'star',hard:'life-buoy',taste:'heart',wish:'gift',size:'ruler',no:'ban'};
const QUICK={f:['flowers','ring','clothes','shoes','perfume','sweet','drink','wish','color','food'],m:['clothes','shoes','wish','brand','car','team','game','drink','sweet','food']};
const gOf=w=>w==='me'?(S.me.g||'m'):(S.pair.pg||(S.me.g==='f'?'m':'f'));
const fieldsFor=w=>{const gg=gOf(w);return F.filter(f=>f[6]==='a'||f[6]===gg)};
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const g=()=>S.me.g==='f';const P=()=>g()?'он':'она',Pg=()=>g()?'его':'её',Pd=()=>g()?'ему':'ей',Pn=()=>g()?'Он':'Она';
const pn=()=>S.pair.pname||Pn();const pet=()=>S.pet.name||'Малыш';
function anniv(){const s=S.pair.since?new Date(S.pair.since):new Date(Date.now()-214*864e5);const now=new Date();let a=new Date(now.getFullYear(),s.getMonth(),s.getDate());if(a<now)a.setFullYear(a.getFullYear()+1);return{days:Math.ceil((a-now)/864e5),date:a}}
const fmt=d=>d.toLocaleDateString('ru-RU',{day:'numeric',month:'long'});
function when(ts){const d=new Date(ts),n=new Date();const hm=d.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});if(d.toDateString()===n.toDateString())return hm;if(d.toDateString()===new Date(Date.now()-864e5).toDateString())return 'вчера '+hm;return fmt(d)}
function plural(n,a,b,c){n=Math.abs(n)%100;const n1=n%10;if(n>10&&n<20)return c;if(n1>1&&n1<5)return b;if(n1===1)return a;return c}
const hx=c=>'#'+c.map(v=>Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0')).join('');
/* аватар: своё фото из карточки (зашифровано) или цвет стихии */
const avOf=w=>{const c=D2.cards[w]||{};if(c.ava)return`url(${c.ava}) center/cover`;if(w==='pair'){const k=CR();return`linear-gradient(135deg,${hx(k.a)},${hx(k.b)})`}
 const el=EL[w==='me'?S.ans.el:((S.pair.ans&&S.pair.ans.el)||S.ans.elP)]||EL.water;return`linear-gradient(135deg,${el.a},${el.b})`};
const av=(w,c)=>`<i class="av ${c||''}" style="background:${avOf(w)}"></i>`;
const SK=(n,h)=>Array.from({length:n},()=>`<div class="sk" style="height:${h}px"></div>`).join('');
if(!S.push)S.push={need:1,fire:1,partner:1,notes:1,ritual:1};
let CERR='',CTRY=0,pendR=0;
function go(){render();const u=$('#us');if(u)u.scrollTop=0}

/* ---------- экран ---------- */
function render(){const u=$('#us');if(!u)return;
 const ae=document.activeElement;if(ae&&u.contains(ae)&&/INPUT|TEXTAREA/.test(ae.tagName)){if(!pendR){pendR=1;ae.addEventListener('blur',()=>{pendR=0;setTimeout(render,50)},{once:true})}return}
 const linked=!!S.pair.linked;const fi=MECH.streakInfo();let body='';
 if(CLOUD.on&&!CLOUD.ready()){
  if(CERR)body=`<div class="ucard emp"><div class="h3">Сервер не создал пару</div><div class="c">${esc(CERR)}</div><button class="btn dark" id="uRetry">Повторить</button></div>`;
  else{body=`<div class="skc">${SK(1,128)}<div class="bg2">${SK(4,150)}</div></div>`;if(CLOUD.me()&&!CTRY){CTRY=1;CLOUD.ensureCouple().then(()=>{CTRY=0;render()}).catch(e=>{CTRY=0;CERR=String(e&&e.message||e);render()})}}}
 else body=linked?pairView(fi):emptyView();
 u.style.setProperty('--acc',hx(CR().b));
 u.innerHTML=`<div class="uw"><div class="uhd"><div class="h1">Мы</div>${linked?`<button class="fireS ${fi.done?'on':''}" id="uFireS">${ic('flame')}${fi.n}</button>`:''}</div>${body}
</div>`;
 typo(u);bind();if(linked)syncDreams()}

/* плитка: id, иконка, подпись, крупно, мелко, класс, фон */
const T=(id,icon,lbl,big,small,cls,bg)=>`<button class="tl ${cls||'c-gray'}" id="${id}">${bg||''}<span class="ti">${ic(icon)}</span><span class="ta">${ic('arrow-up-right')}</span>
 <span class="tb">${big!=null&&big!==''?`<b class="tn">${big}</b>`:''}<span class="tlb">${lbl}</span>${small?`<small>${small}</small>`:''}</span></button>`;
const blobs=(a,b,c)=>`<span class="tbg"><i style="background:${a}"></i><i style="background:${b}"></i>${c?`<i style="background:${c}"></i>`:''}</span>`;

/* ---------- половинки ещё нет ---------- */
function emptyView(){const pw=Pg();
 return`<div class="ucard emp">
  <div class="duo2"><i style="background:${avOf('pair')}"></i><i class="ghost">${ic('plus')}</i></div>
  <div class="h3">Позови ${pw}</div>
  <div class="c">${esc(pet())} станет общим. Здесь появятся ваш чат, ${pw} настроение, карта и всё, что ${P()} любит.</div>
  <button class="btn dark" id="uInv">${ic('user-plus')}Позвать ${pw}</button>
  <button class="btn ghost" id="uJoin">У меня есть приглашение</button></div>
 <div class="bento">${T('tMe','user-round','Обо мне','',filledTxt('me'),'',`<span class="tav">${av('me')}</span>`)}
  ${g()?cycTile():''}${T('tDates','calendar-days','Вместе',daysTogether(),plural(daysTogether(),'день','дня','дней'))}${T('tSet','settings','Настройки','','уведомления, аккаунт','wide set')}</div>`}
const filledTxt=w=>{const FS=fieldsFor(w);const c=D2.cards[w];const n=FS.filter(f=>c[f[0]]).length;return n?`заполнено ${n} из ${FS.length}`:'пусто'};

/* ---------- пара ---------- */
function pairView(fi){const mt=LDR.moodToday(),q2=LDR.q2Today(),md=LDR.meetDays(),hn=LDR.herNow();const ns=NAME.state();
 const mo=k=>LDR.MOODS.find(m=>m[0]===k);const myM=mt.me&&mo(mt.me);
 const ph=window.__photos||[];const lastPh=ph[0];const msgs=window.__feed||[];const last=msgs.find(m=>m.kind!=='photo')||msgs[0];const un=unreadN();
 const geo=GEO.view();const hc=CYC.her();const hcard=D2.cards.her;const FS=fieldsFor('her');const hf=FS.filter(f=>hcard[f[0]]).length;
 const lastTxt=last?(last.kind==='voice'?'Голосовое':last.kind==='photo'?'Фото':esc((last.body&&last.body.t)||'')):'Напиши первым';
 const q2s=q2.me&&q2.her?'оба ответили':q2.me?`ждём ${esc(pn())}`:q2.her?`${esc(pn())} ответил${g()?'':'а'} · ${ic('lock','xs')}`:'ответь первым';
 const dreams=D2.dreams,done=dreams.filter(d=>d.done).length;const fight=LDR.fighting();const pz=S.ldr.peace||{};
 return`${statusTile()}
 <div class="acts2">
  <button id="uMiss">${ic('heart')}<span>Скучаю</span></button><button id="uNoteB">${ic('message-circle')}<span>Записка</span></button>
  <button id="uMic">${ic('mic')}<span>Голос</span></button><button id="uPh">${ic('camera')}<span>Фото</span></button></div>
 ${ns==='choose'||ns==='voted'?`<button class="ucard nmC" id="uName"><i class="li">${ic('sparkles')}</i><div><div class="kk">имя малыша</div><div class="t">${esc(S.pet.prop.me)} или ${esc(S.pet.prop.her)}?</div></div><span class="arr2">${ns==='voted'?'ждём':'выбрать'}</span></button>`:''}
 ${fi.lost?`<button class="ucard lostC" id="uRestore">${ic('rotate-ccw','sm')}<span>Огонёк погас на ${fi.lost}. Вернуть</span></button>`:''}
 <div class="bento">
  <button class="tl wide chatT c-blue" id="tChat"><span class="ti">${ic('message-circle')}</span>${un?`<b class="badge">${un}</b>`:`<span class="ta">${ic('arrow-up-right')}</span>`}
   <span class="tb"><span class="tlb">Чат</span><span class="cprev">${last?`<em>${last.who==='me'?'ты':esc(pn())}:</em> `:''}${lastTxt}</span>${last?`<small>${when(last.ts)}</small>`:''}</span></button>
  ${herTile()}
  ${T('tFire','flame','Огонёк',fi.n,`<span class="who2"><i class="${fi.me?'ok':''}">${av('me')}${fi.me?`<b>${ic('check','xs')}</b>`:''}</i><i class="${fi.her?'ok':''}">${av('her')}${fi.her?`<b>${ic('check','xs')}</b>`:''}</i><em>${fi.me&&fi.her?'засчитан':fi.me?'ждём':'твой ход'}</em></span>`,'c-orange'+(fi.risk?' risk':''))}
  ${T('tQ2','circle-help','Вопрос дня','',`<span class="qtx">${esc(LDR.q2Text())}</span><span class="qst ${q2.her&&!q2.me?'hot':''}">${q2s}</span>`,'q2 c-violet')}
  ${T('tMeet','calendar-heart','Встреча',md!=null?(md===0?'сегодня':md):'',md!=null?(md===0?'вы увидитесь':plural(md,'день','дня','дней')):'поставь дату','c-pink')}
  ${T('tMap','map-pin',`Где ${P()}`,geo.pState==='on'||geo.pState==='old'?(geo.dist||''):'',locLine(geo),'map c-blue'+(geo.state==='denied'||geo.state==='off'?' hot':''))}
  ${T('tMood','smile','Как ты',myM?esc(myM[1].replace('{a}',g()?'а':'')):'',myM?'сегодня':'отметь одним касанием','mood c-yellow'+(myM?' set':''),myM?`<span class="mtint" style="background:${myM[2]}"></span>`:'')}
  ${g()?cycTile():hc?T('tCyc','droplet','Её цикл',CYC.PH[hc.ph].n,hc.full?`день ${hc.day}`:'сегодня','c-rose cycn'):''}
  ${T('tMom','images','Моменты',ph.length||'',ph.length?'фото':'ваши фото','mom c-green'+(lastPh?' ph':''),lastPh&&lastPh.body&&lastPh.body.thumb?`<span class="tphoto" style="background-image:url(${lastPh.body.thumb})"></span>`:'')}
  ${T('tDreams','star','Мечты',dreams.length?`${done}<s>/${dreams.length}</s>`:'',dreams.length?'сбылось':'что сделать вместе','c-green')}
  ${T('tPeace','heart-handshake','Мир',fight?(pz.her&&!pz.me?'1/2':'ждём'):'',fight?(pz.her&&!pz.me?`${esc(pn())} хочет мириться`:'нажми'):'если поссорились',fight?'hot c-pink':'c-pink')}
  ${T('tDates','calendar-days','Вместе',daysTogether(),plural(daysTogether(),'день','дня','дней'),'c-gray')}
  ${T('tMe','user-round','Обо мне','',filledTxt('me'),'c-gray',`<span class="tav">${av('me')}</span>`)}
  ${T('tSet','settings','Настройки','','уведомления, пара, аккаунт','wide set c-gray')}
 </div>`}
function cycTile(){const i=CYC.info();if(!i)return T('tCyc','droplet','Цикл','','отметь месячные','c-rose');const p=CYC.PH[i.ph];
 return T('tCyc','droplet','Цикл',i.late?`+${i.late}`:`${i.day}`,i.late?'задержка, дн.':i.ph==='period'?p.n.toLowerCase():`до месячных ${i.inDays} дн.`,'c-rose cycn',`<span class="cdot" style="background:${p.c}"></span>`)}
/* шпаргалка — одна из главных вещей: широкая плитка, самое нужное видно сразу */
function herTile(){const c=D2.cards.her;const FS=fieldsFor('her');const gg=gOf('her');const qk=(QUICK[gg]||QUICK.f).filter(k=>c[k]&&FS.some(f=>f[0]===k)).slice(0,6);
 return`<button class="tl wide herT c-violet" id="tHer">${av('her','lg')}<span class="hx"><span class="tlb">${g()?'Его шпаргалка':'Её шпаргалка'}</span>
  ${qk.length?`<span class="hchips">${qk.map(k=>`<span>${ic(FI[k],'xs')}${esc(String(c[k]).slice(0,22))}</span>`).join('')}</span>`:`<small>${esc(pn())} ещё не заполнил${g()?'':'а'} — ${esc(pet())} сам спросит</small>`}</span><span class="ta">${ic('arrow-up-right')}</span></button>`}
/* статус половинки: один блок — кто, как, что сделать */
function statusTile(){const mt=LDR.moodToday(),hn=LDR.herNow(),hc=CYC.her(),q2=LDR.q2Today(),md=LDR.meetDays();const mo=mt.her&&LDR.MOODS.find(m=>m[0]===mt.her);
 const line=[mo?`<span><i class="dot" style="background:${mo[2]}"></i>${esc(mo[1].replace('{a}',g()?'':'а').toLowerCase())}</span>`:'',hc?`<span><i class="dot" style="background:${CYC.PH[hc.ph].c}"></i>${esc(CYC.PH[hc.ph].n.toLowerCase())}</span>`:'',hn.time&&hn.tzDiff?`<span>${ic('clock','xs')}${hn.time}</span>`:'',hn.wx?`<span>${esc(hn.wx)}</span>`:''].filter(Boolean).join('');
 const tip=tipNow();
 return`<button class="ucard stT" id="uSt">${av('her','lg')}<div class="sx"><div class="nn">${esc(pn())}</div><div class="ns">${line||`<span class="mu">${g()?'ещё не отметил':'ещё не отметила'}, как ${Pd()} сегодня</span>`}</div></div><span class="ta">${ic('chevron-right')}</span>
  ${tip?`<div class="tip2">${ic(tip[0],'sm')}<span>${esc(tip[1])}</span></div>`:''}</button>`}
/* одна главная подсказка: что сделать прямо сейчас (понятно любому) */
function tipNow(){const mt=LDR.moodToday(),hc=CYC.her(),q2=LDR.q2Today(),md=LDR.meetDays();
 if(mt.her&&['sad','anx','tired'].includes(mt.her))return['lightbulb',LDR.fill(LDR.CARE[mt.her])];
 if(hc&&(hc.ph==='period'||hc.ph==='pms'))return['lightbulb',CYC.PH[hc.ph].tip];
 if(q2.her&&!q2.me)return['circle-help',`${pn()} ответил${g()?'':'а'} на вопрос дня — ответь, чтобы увидеть`];
 if(md===0)return['calendar-heart','Сегодня встреча'];if(md===1)return['calendar-heart','Завтра встреча'];
 if(mt.her)return['lightbulb',LDR.fill(LDR.CARE[mt.her])];return null}
function keyCard(){return`<div class="ucard emp" style="text-align:left;align-items:stretch"><div class="h3">Новый телефон?</div><div class="c" style="margin:6px 0 12px">Чат и фото зашифрованы ключом пары. Попроси ${Pg()}: «Мы» → Настройки → Приглашение → отправить ссылку. Открой её здесь — ключ вернётся. Или вставь секрет пары.</div>
 <button class="btn dark" id="kOpen">Вставить ссылку или секрет</button></div><div class="ugap"></div>`}

/* ---------- кнопки ---------- */
function bind(){const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
 on('#uRetry',()=>{CERR='';render()});
 on('#kOpen',()=>{sheet(`<div class="kk">ключ пары</div><div class="h2">Открыть записки</div><label class="field"><input id="kI" autocomplete="off" autocapitalize="characters" placeholder="Ссылка или секрет"></label><button class="btn dark" id="kGo">Открыть</button>`);
  $('#kGo').onclick=async()=>{if(await CLOUD.enterSecret($('#kI').value)){toast('Ключ на месте');closeSheet();render()}else toast('Не подошло: проверь секрет или ссылку')}});
 on('#uInv',openInvite);on('#uJoin',openJoin);on('#uFireS',openCare);
 on('#uSt',openHerNow);on('#tChat',()=>openChat());on('#tMap',openMap);on('#tMood',openMood);on('#tQ2',openQ2);on('#tMeet',openMeet);on('#tFire',openCare);
 on('#tCyc',openCycle);on('#tHer',openHer);on('#tMom',openMoments);on('#tDreams',openDreams);on('#tDates',openDates);on('#tPeace',openPeace);on('#tMe',openMe);on('#tSet',openSettings);
 on('#uName',()=>NAME.openChoose());on('#uRestore',()=>{if(MECH.restore())render()});
 on('#uNoteB',()=>openChat(null,true));
 on('#uMiss',()=>{MECH.on('miss');tab('home');setTimeout(()=>{if(M.room===0&&M.mode==='idle')goVisit();toast(`${pet()} полетел сказать, что ты скучаешь`,'#FF8AB8')},350)});
 on('#uPh',()=>pickPhoto());
 const mic=$('#uMic');if(mic)holdRec(mic,()=>{tab('home');setTimeout(()=>{if(M.room===0&&M.mode==='idle')goVisit()},400)});
 if(S.pair.linked)refreshFeed()}

/* ---------- запись голоса: держи — говори — отпусти. Увёл палец — отмена ---------- */
function holdRec(btn,after,cond){let t0=0,armed=false;const lb=btn.querySelector('span');const lb0=lb?lb.textContent:'';
 const set=(on)=>{btn.classList.toggle('rec',on);if(lb)lb.textContent=on?'Говори…':lb0};
 btn.oncontextmenu=e=>e.preventDefault();
 btn.onpointerdown=async e=>{if(cond&&!cond())return;e.preventDefault();try{btn.setPointerCapture(e.pointerId)}catch(_){}t0=Date.now();armed=true;MEDIA.unlock();
  try{await MEDIA.recStart();if(!armed){MEDIA.recCancel();return}set(true);if(navigator.vibrate)navigator.vibrate(15)}catch(err){armed=false;set(false);toast(/denied|NotAllowed/i.test(String(err&&err.name))?'Нет доступа к микрофону — разреши в настройках':(err.message||'Микрофон недоступен'))}};
 const end=async(cancel)=>{if(!armed)return;armed=false;set(false);let r=null;
  if(!MEDIA.recording()){r=MEDIA.recStop.last;MEDIA.recStop.last=null;if(!r){MEDIA.recCancel();if(Date.now()-t0<500)toast('Удерживай, пока говоришь');return}}
  else if(cancel){MEDIA.recCancel();toast('Отменено');return}
  else r=await MEDIA.recStop();if(!r||r.dur<.7){toast('Удерживай, пока говоришь');return}
  try{await sendRetry('voice',{mime:r.mime,dur:r.dur},r.blob);toast(`${pet()} понёс голосовое`,'#B89BFF');refreshFeed(true);after&&after()}catch(err){toast('Не отправилось — проверь интернет');CLOUD.reportErr('voice',err)}};
 btn.onpointerup=()=>end(false);btn.onpointercancel=()=>end(true);
 btn.onpointerleave=e=>{if(armed&&e.pointerType!=='mouse'){const r=btn.getBoundingClientRect();if(e.clientY<r.top-60)end(true)}}}
/* отправка с повтором: сеть на телефоне рвётся — пробуем 3 раза с паузой */
async function sendRetry(kind,payload,blob){let err;for(let i=0;i<3;i++){try{return await MEDIA.send(kind,payload,blob)}catch(e){err=e;await new Promise(r=>setTimeout(r,800*(i+1)*(i+1)))}}throw err}
function pickPhoto(){let inp=$('#upMom');inp.onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;
 try{toast('Отправляем фото…');const p=await MEDIA.photo(f);await sendRetry('photo',{mime:p.mime,w:p.w,h:p.h,thumb:p.thumb},p.blob);toast(`${pet()} понёс фото`,'#B89BFF');refreshFeed(true);if(chatOpen())chatLoad()}
 catch(err){toast(err&&err.message&&/МБ|формат/.test(err.message)?err.message:'Не получилось отправить фото');CLOUD.reportErr('photo',err)}};inp.click()}

/* ---------- лента для плиток и чата ---------- */
let feedT=0;async function refreshFeed(force){if(!force&&Date.now()-feedT<8000)return;feedT=Date.now();let items=[];try{items=await MEDIA.list()}catch(e){return}
 const a=JSON.stringify(items.map(i=>i.id+(i.row&&i.row.seen_at||''))),b=JSON.stringify((window.__feed||[]).map(i=>i.id+(i.row&&i.row.seen_at||'')));
 window.__feed=items;window.__photos=items.filter(i=>i.kind==='photo');if(a!==b&&window.TAB==='us')render()}
const unreadN=()=>(window.__feed||[]).filter(i=>i.who!=='me'&&i.row&&!i.row.seen_at&&i.kind!=='answer').length;
function unread(){refreshFeed(true)}

/* ---------- чат: записки, голосовые, фото ---------- */
let chatEl=null;
function chatOpen(){return !!(chatEl&&chatEl.classList.contains('on'))}
function openChat(focusId,typing){if(!chatEl){chatEl=document.createElement('div');chatEl.id='chat';document.body.appendChild(chatEl)}
 chatEl.innerHTML=`<div class="chd"><button class="chx" id="chX">${ic('chevron-left')}</button><button class="avv" id="chAv">${av('her')}</button><div class="chn"><b>${esc(pn())}</b><small>${esc(pet())} носит ваши сообщения</small></div></div>
  <div class="chl" id="chL"><div class="chsk">${SK(3,44)}</div></div>
  <div class="chi"><button class="chb" id="chPh">${ic('image-plus')}</button><div class="chf"><textarea id="chT" rows="1" maxlength="500" placeholder="Сообщение"></textarea></div><button class="chb go mic" id="chGo">${ic('mic')}</button></div>`;
 chatEl.classList.add('on');document.body.classList.add('chon');
 $('#chX').onclick=closeChat;$('#chAv').onclick=()=>viewAva('her');$('#chPh').onclick=pickPhoto;
 const ta=$('#chT'),go=$('#chGo');const sync=()=>{const has=!!ta.value.trim();go.classList.toggle('mic',!has);go.innerHTML=ic(has?'arrow-up':'mic');ta.style.height='auto';ta.style.height=Math.min(120,ta.scrollHeight)+'px'};
 ta.oninput=sync;ta.onkeydown=e=>{if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();sendTxt()}};
 const sendTxt=async()=>{const v=ta.value.trim();if(!v)return;ta.value='';sync();const tmp={id:'t'+Date.now(),kind:'text',who:'me',ts:Date.now(),body:{t:v},pend:1};addMsg(tmp,true);
  try{await sendRetry('text',{t:v});tmp.el&&tmp.el.classList.remove('pend');refreshFeed(true)}catch(e){tmp.el&&tmp.el.classList.add('fail');toast('Не отправилось — проверь интернет')}};
 // кнопка: есть текст — отправить; нет — держи и говори
 holdRec(go,()=>chatLoad(),()=>!ta.value.trim());
 go.onclick=()=>{if(ta.value.trim())sendTxt()};
 chatLoad(focusId);if(typing)setTimeout(()=>ta.focus(),320)}
function closeChat(){if(!chatEl)return;chatEl.classList.remove('on');document.body.classList.remove('chon');MEDIA.stop();const a=document.activeElement;a&&a.blur&&a.blur();refreshFeed(true)}
async function chatLoad(focusId){await refreshFeed(true);const L=$('#chL');if(!L)return;const items=(window.__feed||[]).filter(i=>i.kind!=='answer').slice().reverse();
 if(!items.length){L.innerHTML=`<div class="chemp">${av('pair','xl')}<div class="h3">Здесь будут ваши записки, голосовые и фото</div><div class="c">${esc(pet())} отнесёт ${Pd()} всё, что напишешь</div></div>`;return}
 L.innerHTML='';let day='';items.forEach(it=>{const d=new Date(it.ts).toDateString();if(d!==day){day=d;const x=document.createElement('div');x.className='chday';x.textContent=when(it.ts).replace(/ \d\d:\d\d$/,'').replace(/^\d\d:\d\d$/,'сегодня');L.appendChild(x)}addMsg(it,false)});
 L.scrollTop=L.scrollHeight;
 // прочитано
 items.filter(i=>i.who!=='me'&&i.row&&!i.row.seen_at&&i.kind==='text').forEach(i=>CLOUD.openNote(i.row).catch(()=>{}))}
function addMsg(it,scroll){const L=$('#chL');if(!L)return;const ce=L.querySelector('.chemp,.chsk');if(ce)ce.remove();const el=document.createElement('div');it.el=el;
 el.className=`msg ${it.who==='me'?'me':'her'} ${it.kind} ${it.pend?'pend':''}`;const tm=`<small>${new Date(it.ts).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})}</small>`;
 if(it.kind==='voice'){const dur=(it.body&&it.body.dur)||0;el.innerHTML=`<button class="vp">${ic('play')}</button><span class="wv">${Array.from({length:22},(_,k)=>`<i style="height:${6+Math.round(Math.abs(Math.sin((it.id+'').length*k*.7+k))*14)}px"></i>`).join('')}</span><span class="vd">${Math.round(dur)}″</span>${tm}`;
  const b=el.querySelector('.vp'),bars=[...el.querySelectorAll('.wv i')];
  b.onclick=()=>MEDIA.play(it,{load:()=>{el.classList.add('ld')},start:()=>{el.classList.remove('ld');el.classList.add('pl');b.innerHTML=ic('pause')},
   prog:(k,t)=>{bars.forEach((x,j)=>x.classList.toggle('on',j/bars.length<k));el.querySelector('.vd').textContent=Math.round(t)+'″'},
   end:()=>{el.classList.remove('pl','ld');b.innerHTML=ic('play');bars.forEach(x=>x.classList.remove('on'));el.querySelector('.vd').textContent=Math.round(dur)+'″'}})}
 else if(it.kind==='photo'){const th=it.body&&it.body.thumb||'';const r=it.body&&it.body.w&&it.body.h?it.body.h/it.body.w:1;
  el.innerHTML=`<button class="ph" style="aspect-ratio:${1/Math.min(1.4,Math.max(.7,r))}"><span class="pb" style="background-image:url(${th})"></span><img alt="">${tm}</button>`;
  el.querySelector('.ph').onclick=()=>MEDIA.view(it);lazyPhoto(it,el.querySelector('img'))}
 else el.innerHTML=`<span class="tx">${esc(it.body&&(it.body.t||it.body.a)||'')}</span>${tm}`;
 L.appendChild(el);if(scroll)L.scrollTop=L.scrollHeight}
/* фото в чате: расшифровываем только те, что видно */
const phCache=new Map();let io=null;
function lazyPhoto(it,img){const show=u=>{img.src=u;img.onload=()=>img.classList.add('in')};if(phCache.has(it.id))return show(phCache.get(it.id));
 if(!io)io=new IntersectionObserver(es=>es.forEach(async e=>{if(!e.isIntersecting)return;io.unobserve(e.target);const x=e.target.__it;try{const b=await MEDIA.blobOf(x);if(b){const u=URL.createObjectURL(b);phCache.set(x.id,u);e.target.src=u;e.target.onload=()=>e.target.classList.add('in')}}catch(_){}}),{rootMargin:'200px'});
 img.__it=it;io.observe(img)}
function chatAdd(row){if(!chatOpen())return false;SEC.dec(row.box).then(body=>{const it={id:row.id,kind:row.kind,row,ts:Date.parse(row.at),who:'her',body};if(row.kind==='answer')return;addMsg(it,true);if(row.kind==='text')CLOUD.openNote(row).catch(()=>{})});return true}

/* ---------- шиты ---------- */
function sheet(html){const s=$('#uSheet');s.querySelector('.pn').innerHTML=`<div class="grab"></div><button class="shx" aria-label="Закрыть">${ic('x')}</button>`+html;typo(s);s.classList.add('on');s.querySelector('.sc').onclick=closeSheet;s.querySelector('.shx').onclick=closeSheet;s.querySelector('.pn').scrollTop=0;
 s.querySelectorAll('[data-ava]').forEach(b=>b.onclick=()=>viewAva(b.dataset.ava))}
function closeSheet(){$('#uSheet').classList.remove('on');const a=document.activeElement;a&&a.blur&&a.blur();if(window.TAB==='us')setTimeout(render,250)}
const H=(k,t,sub)=>`<div class="kk">${k}</div><div class="h2">${t}</div>${sub?`<div class="sub">${sub}</div>`:''}`;

/* она сейчас: настроение, цикл, время, погода, подсказка */
function openHerNow(){const mt=LDR.moodToday(),hn=LDR.herNow(),hc=CYC.her(),geo=GEO.view();const mo=mt.her&&LDR.MOODS.find(m=>m[0]===mt.her);
 const rows=[mo?['smile','Настроение',mo[1].replace('{a}',g()?'':'а')]:null,hc?['droplet','Цикл',CYC.PH[hc.ph].n+(hc.full?` · день ${hc.day}`:'')]:null,hn.time?['clock',`Время у ${Pg()}`,hn.time]:null,hn.wx?['cloud-sun','Погода',hn.wx]:null,geo.dist?['navigation','Между вами',geo.dist]:null].filter(Boolean);
 const tips=[mt.her?LDR.fill(LDR.CARE[mt.her]):'',hc?CYC.PH[hc.ph].him:''].filter(Boolean);
 sheet(`<div class="hn"><button class="avv" data-ava="her">${av('her','xl')}</button><div class="h2">${esc(pn())}</div></div>
  <div class="kv">${rows.length?rows.map(([i,k,v])=>`<div><span>${ic(i,'sm')}${k}</span><b>${esc(v)}</b></div>`).join(''):`<div class="c">${Pn()} ещё ничего не отметил${g()?'':'а'} сегодня</div>`}</div>
  ${tips.map(t=>`<div class="tip2 big">${ic('lightbulb','sm')}<span>${esc(t)}</span></div>`).join('')}
  <div class="row2"><button class="btn soft" id="hnHer">${ic('sparkles','sm')}Шпаргалка</button><button class="btn soft" id="hnMap">${ic('map-pin','sm')}Карта</button></div>`);
 $('#hnHer').onclick=openHer;$('#hnMap').onclick=openMap}

/* настроение: малыш + ползунок + чёрная кнопка */
function openMood(){const mt=LDR.moodToday();const MS=LDR.MOODS;let i=Math.max(0,MS.findIndex(m=>m[0]===mt.me));if(!mt.me)i=1;
 sheet(`${H('как ты',`Как ты сегодня?`)}
  <div class="mface" id="mF"><span class="ey"><i></i><i></i></span><svg viewBox="0 0 60 30" class="mo"><path id="mP" d=""/></svg></div>
  <div class="mlbl" id="mL"></div>
  <input type="range" class="mrange" id="mR" min="0" max="${MS.length-1}" step="1" value="${i}">
  <div class="mticks">${MS.map(m=>`<i style="background:${m[2]}"></i>`).join('')}</div>
  <button class="btn dark pill" id="mOk">Готово</button>`);
 const R=$('#mR'),F2=$('#mF'),Lb=$('#mL'),Pp=$('#mP');const curve=[14,8,0,-8,-6];
 const upd=()=>{const m=MS[+R.value];F2.style.setProperty('--c',m[2]);Lb.textContent=m[1].replace('{a}',g()?'а':'');const c=curve[+R.value];Pp.setAttribute('d',`M14 14 Q30 ${14+c} 46 14`);F2.classList.toggle('anx',m[0]==='anx');R.style.setProperty('--c',m[2])};
 R.oninput=()=>{upd();if(navigator.vibrate)navigator.vibrate(5)};upd();
 $('#mOk').onclick=()=>{LDR.setMood(MS[+R.value][0]);closeSheet();toast('Отмечено');if(window.KIN)KIN.refresh()}}

/* вопрос дня */
function openQ2(){const q2=LDR.q2Today();const nm=esc(pn());
 const row=(w,name,body,cls)=>`<div class="ar ${cls||''}">${av(w)}<div><small>${name}</small>${body}</div></div>`;
 const her=q2.her?(q2.me?row('her',nm,`<p>${esc(q2.her)}</p>`):row('her',nm,`<span class="bars"><i></i><i></i></span>`,'sealed')):row('her',nm,`<p class="mu">ещё не ответил${g()?'':'а'}</p>`,'wait');
 sheet(`${H('вопрос дня',esc(LDR.q2Text()))}
  ${q2.me?row('me','ты',`<p>${esc(q2.me)}</p>`,'mine')+her:her.replace(/<div class="fine3">.*?<\/div>/,'')+`<label class="field area"><textarea id="q2I" maxlength="300" rows="3" placeholder="Твой ответ"></textarea></label><button class="btn dark" id="q2Ok">Ответить${q2.her?' и открыть':''}</button>`}`);
 const ok=$('#q2Ok');if(ok)ok.onclick=()=>{const v=$('#q2I').value.trim();if(!v){toast('Напиши пару слов');return}LDR.answerQ2(v);openQ2()}}

/* встреча */
function openMeet(){const m=S.ldr.meet||(CLOUD.couple()&&CLOUD.couple().meet)||'';
 sheet(`${H('встреча','Когда увидитесь?')}
  <label class="field"><span class="lbl">Дата</span><input id="meetD" type="date" value="${esc(m)}"></label><button class="btn dark" id="meetOk">Сохранить</button>${m?'<button class="btn ghost" id="meetDel">Убрать дату</button>':''}`);
 $('#meetOk').onclick=()=>{LDR.setMeet($('#meetD').value);closeSheet()};const dl=$('#meetDel');if(dl)dl.onclick=()=>{LDR.setMeet('');closeSheet()}}

/* искорки: сколько есть, за что дают, на что тратить */
function openCare(){const fi=MECH.streakInfo();const sp=MECH.info().spT;const c=S.mech&&S.mech.cloud;const her=c&&c.spHer!=null?c.spHer:null;
 const E=[['utensils','+2','Покормить или помыть'],['message-circle','+2','Записка, голос, фото'],['circle-help','+2','Ответ на вопрос дня'],['hand-heart','+1','Обнять, погладить'],['moon','+1','Уложить, разбудить'],['star','+3','Сбылась мечта']];
 sheet(`${H('искорки','Искорки ✦','Копятся за заботу о малыше, тратятся на вещи для него')}
  <div class="wal3"><div class="w-me">${av('me')}<small>у тебя</small><b>${sp}</b></div>${her!=null?`<div>${av('her')}<small>у ${esc(S.pair.pname?pnGen(S.pair.pname):Pg())}</small><b>${her}</b></div>`:''}</div>
  <div class="kk sec2">за что дают</div>
  <div class="earn">${E.map(([i,n,t])=>`<div><span>${ic(i,'sm')}</span><b>${n}</b><small>${t}</small></div>`).join('')}</div>
  <div class="frow">${ic('flame','sm')}<div><b>Огонёк ${fi.n}</b><small>День засчитан, когда позаботились оба. За серию — бонус до +5 ✦</small></div></div>
  <button class="btn dark" id="crGo">${ic('shirt')}Потратить в гардеробе</button>`);
 $('#crGo').onclick=()=>{closeSheet();tab('look')}}

/* цикл как во Flo: кольцо, одна кнопка, календарь, подсказка на сегодня */
let calM=null;
function openCycle(){const mine=g();const data=mine?null:CYC.herData();const i=mine?CYC.info():CYC.her();
 if(!mine&&!data){const h=CYC.her();sheet(`<div class="kk">цикл ${esc(pn())}</div>${h?`<div class="cyc1" style="--c:${CYC.PH[h.ph].c}"><span class="cdot2"></span><div><div class="h2">${esc(CYC.PH[h.ph].n)}</div><div class="c">сегодня</div></div></div><div class="ctip">${ic('lightbulb','sm')}<span>${esc(CYC.PH[h.ph].him)}</span></div>`:`<div class="h2">Пока скрыт</div><div class="sub">${esc(pn())} решает, что ты видишь</div>`}`);return}
 const now=new Date();if(!calM)calM=[now.getFullYear(),now.getMonth()];const p=i&&CYC.PH[i.ph];
 const mN=new Date(calM[0],calM[1],1).toLocaleDateString('ru-RU',{month:'long'})+(calM[0]!==now.getFullYear()?' '+calM[0]:'');
 const ctr=i?(i.late?`<small>задержка</small><b>${i.late}</b><em style="color:${p.c}">${i.late===1?'день':plural(i.late,'день','дня','дней')}</em>`
   :`<small>день цикла</small><b>${i.day}</b><em style="color:${p.c}">${esc(p.n)}</em>`):`<small>${mine?'отметь':'нет'}</small><b>—</b><em>${mine?'первый день месячных':'данных'}</em>`;
 const next=i?(i.late?'Отметь, когда начнутся':i.ph==='period'?`Месячные · ещё ~${Math.max(1,i.per-i.day+1)} ${plural(Math.max(1,i.per-i.day+1),'день','дня','дней')}`:`Месячные через ${i.inDays} ${plural(i.inDays,'день','дня','дней')} · ${CYC.fmt(i.next)}`):(mine?'Нажми кнопку или дату в календаре':'');
 sheet(`<div class="kk">${mine?'твой цикл':'цикл '+esc(pn())}</div>
  <div class="cring">${i?CYC.ring(i):'<svg viewBox="0 0 240 240" class="cyr2"><circle cx="120" cy="120" r="100" fill="none" stroke="#ECE9F2" stroke-width="18"/></svg>'}<div class="cc">${ctr}</div></div>
  <div class="cnext">${esc(next)}</div>
  ${mine?(i&&i.ph==='period'&&!i.late?`<button class="btn soft pill" id="cyEnd">Месячные закончились</button>`:`<button class="btn dark pill" id="cyNow">${ic('droplet','sm')}Начались сегодня</button>`):''}
  ${i&&!mine?`<div class="ctip" style="--c:${p.c}">${ic('lightbulb','sm')}<span>${esc(p.him)}</span></div>`:''}
  <div class="ccal"><div class="calh"><button id="cPrev">${ic('chevron-left')}</button><b>${mN}</b><button id="cNext">${ic('chevron-right')}</button></div>
   ${CYC.month(calM[0],calM[1],data,mine)}
   <div class="legend"><span><i class="per"></i>месячные</span><span><i class="pred"></i>прогноз</span><span><i class="fert"></i>фертильно</span><span><i class="ovu"></i>овуляция</span></div></div>
`);
 const nav=(d)=>{calM=d;const y=$('#uSheet .pn').scrollTop;openCycle();$('#uSheet .pn').scrollTop=y};
 $('#cPrev').onclick=()=>nav(calM[1]?[calM[0],calM[1]-1]:[calM[0]-1,11]);$('#cNext').onclick=()=>nav(calM[1]<11?[calM[0],calM[1]+1]:[calM[0]+1,0]);
 if(!mine)return;
 $$('#uSheet .cd').forEach(b=>b.onclick=()=>{if(CYC.toggleDay(b.dataset.d)){if(navigator.vibrate)navigator.vibrate(8);nav(calM)}else toast('Будущие дни отмечать нельзя')});
 const cn=$('#cyNow');if(cn)cn.onclick=()=>{CYC.started();if(navigator.vibrate)navigator.vibrate([10,30,10]);toast('Отмечено. Береги себя','#FF8AB8');nav(calM)};
 const ce=$('#cyEnd');if(ce)ce.onclick=()=>{CYC.ended();nav(calM)};
}

/* её шпаргалка: на бегу — у цветочного, в ювелирном */
function openHer(){const c=D2.cards.her;const FS=fieldsFor('her');const gg=gOf('her');
 const qk=(QUICK[gg]||QUICK.f).filter(k=>c[k]&&FS.some(f=>f[0]===k));const rest=FS.filter(f=>!qk.includes(f[0])&&c[f[0]]);const miss=FS.filter(f=>!c[f[0]]);
 sheet(`<div class="hn"><button class="avv" data-ava="her">${av('her','xl')}</button><div class="h2">${esc(pn())}</div><div class="c">${g()?'его':'её'} шпаргалка · ${FS.length-miss.length} из ${FS.length}</div></div>
  ${qk.length?`<div class="qg">${qk.map(k=>{const f=F.find(x=>x[0]===k);return`<button class="qt" data-v="${esc(c[k])}"><span class="ql">${ic(FI[k],'sm')}${f[1]}</span><b>${esc(c[k])}</b></button>`}).join('')}</div>`:''}
  ${FG.map(([gk,gn])=>{const rows=rest.filter(f=>f[3]===gk);if(!rows.length)return'';return`<div class="kk sec2">${gk==='hard'?(g()?'когда ему плохо':'когда ей плохо'):gn.toLowerCase()}</div><div class="kv">${rows.map(f=>`<div><span>${ic(FI[f[0]],'sm')}${f[1]}</span><b>${esc(c[f[0]])}</b></div>`).join('')}</div>`}).join('')}
  <div class="kk sec2">идея</div><div class="chips">${['Свидание','Подарок без повода','Вечер дома'].map(x=>`<button>${x}</button>`).join('')}</div><div class="ans" id="uAns"></div>`);
 $$('#uSheet .qt').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.v);toast('Скопировано')}catch(e){}b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),500)});
 $$('#uSheet .chips button').forEach(b=>b.onclick=()=>{$('#uAns').innerHTML=ideas(b.textContent).map((it,i)=>`<div class="idea" style="animation-delay:${i*.12}s">${it.t}${it.src?`<br><span class="src">${it.src}</span>`:''}</div>`).join('')})}

/* обо мне: аватар + разделы */
function openMe(){const c=D2.cards.me;const FS=fieldsFor('me');
 sheet(`<div class="hn"><button class="avup" id="avUp">${av('me','xl')}<span>${ic('camera','sm')}</span></button><div class="h2">${esc(S.me.name||'Я')}</div><div class="c">${S.pair.linked?`это видит ${esc(pn())}`:'увидит половинка'}</div></div>
  <div class="lst">${FG.map(([gk,gn])=>{const rows=FS.filter(f=>f[3]===gk);const n=rows.filter(f=>c[f[0]]).length;return`<button data-g="${gk}"><i>${ic(GI[gk],'sm')}</i><span>${gn}</span><em>${n?`${n}/${rows.length}`:'пусто'}</em>${ic('chevron-right','sm')}</button>`}).join('')}</div>`);
 $$('#uSheet .lst button').forEach(b=>b.onclick=()=>openCard('me',b.dataset.g));
 $('#avUp').onclick=()=>{const inp=$('#upAva');inp.onchange=async()=>{const f=inp.files[0];inp.value='';if(!f)return;
  let img;try{img=await loadImg(f)}catch(e){toast('Это фото не открывается — попробуй другое');CLOUD.reportErr('ava',e);return}
  cropAva(img,async out=>{c.ava=out.thumb;sv();openMe();toast('Сохраняем фото…');
   try{const path=await CLOUD.uploadAva(out.blob,c.avaFile);if(path)c.avaFile=path;else c.avaBig=out.big;sv();await CLOUD.saveCard(c);toast('Фото обновлено')}
   catch(e){toast('Фото не сохранилось — проверь интернет');CLOUD.reportErr('ava-save',e)}})};inp.click()}
 if(c.ava){const v=document.createElement('button');v.className='btn ghost';v.textContent='Посмотреть фото';v.onclick=()=>viewAva('me');$('#uSheet .hn').appendChild(v)}}
/* фото → картинка (HEIC с iPhone тоже), не больше 2048 px */
async function loadImg(f){let bmp;try{bmp=await createImageBitmap(f)}catch(e){bmp=await new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>rej(new Error('img'));im.src=URL.createObjectURL(f)})}
 const k=Math.min(1,2048/Math.max(bmp.width,bmp.height));const cv=document.createElement('canvas');cv.width=Math.round(bmp.width*k);cv.height=Math.round(bmp.height*k);cv.getContext('2d').drawImage(bmp,0,0,cv.width,cv.height);return cv}
/* кадрирование: круг, палец двигает, щипок и ползунок — масштаб. Выход: 512 px + превью 256 px */
function cropAva(cv,done){const W=cv.width,H=cv.height;
 sheet(`<div class="kk">фото профиля</div><div class="crop" id="cr"><img id="crI" alt="" draggable="false"><i class="crm"></i></div>
  <input type="range" class="crz" id="crZ" min="1" max="4" step="0.01" value="1">
  <div class="row2"><button class="btn ghost" id="crNo">Отмена</button><button class="btn dark" id="crOk">Готово</button></div>`);
 const box=$('#cr'),im=$('#crI'),z=$('#crZ');im.src=cv.toDataURL('image/jpeg',.9);
 const B=()=>box.clientWidth;let k=1,tx=0,ty=0;
 const base=()=>B()/Math.min(W,H);
 const clamp=()=>{const sw=W*base()*k,sh=H*base()*k,b=B();tx=Math.max(-(sw-b)/2,Math.min((sw-b)/2,tx));ty=Math.max(-(sh-b)/2,Math.min((sh-b)/2,ty))};
 const draw=()=>{clamp();im.style.width=W*base()*k+'px';im.style.transform=`translate(calc(-50% + ${tx}px),calc(-50% + ${ty}px))`;z.value=k};
 const P=new Map();let st=null;
 box.onpointerdown=e=>{box.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY});const ps=[...P.values()];st={k,tx,ty,x:ps[0].x,y:ps[0].y,d:ps.length>1?Math.hypot(ps[0].x-ps[1].x,ps[0].y-ps[1].y):0}};
 box.onpointermove=e=>{if(!P.has(e.pointerId)||!st)return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});const ps=[...P.values()];
  if(ps.length>1&&st.d){k=Math.max(1,Math.min(4,st.k*Math.hypot(ps[0].x-ps[1].x,ps[0].y-ps[1].y)/st.d))}else{tx=st.tx+ps[0].x-st.x;ty=st.ty+ps[0].y-st.y}draw()};
 const up=e=>{P.delete(e.pointerId);const ps=[...P.values()];st=ps.length?{k,tx,ty,x:ps[0].x,y:ps[0].y,d:0}:null};box.onpointerup=up;box.onpointercancel=up;
 z.oninput=()=>{k=+z.value;draw()};requestAnimationFrame(draw);
 $('#crNo').onclick=openMe;
 $('#crOk').onclick=async()=>{const b=B(),S=512/b,sw=W*base()*k,sh=H*base()*k;const o=document.createElement('canvas');o.width=o.height=512;const g2=o.getContext('2d');
  g2.drawImage(cv,(b/2+tx-sw/2)*S,(b/2+ty-sh/2)*S,sw*S,sh*S);
  const t=document.createElement('canvas');t.width=t.height=256;t.getContext('2d').drawImage(o,0,0,256,256);
  const blob=await new Promise(r=>o.toBlob(r,'image/jpeg',.86));done({blob,big:o.toDataURL('image/jpeg',.8),thumb:t.toDataURL('image/jpeg',.82)})}}
/* посмотреть фото профиля крупно */
function viewAva(w){const c=D2.cards[w]||{};if(!c.ava){if(w==='her')toast(`${pn()} ещё не поставил${g()?'':'а'} фото`);return}
 MEDIA.showImage(c.avaFile?CLOUD.fileBlob(c.avaFile):(c.avaBig||c.ava),c.ava)}
async function square(f,n){let img;try{img=await createImageBitmap(f)}catch(e){img=await new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>rej(new Error('img'));im.src=URL.createObjectURL(f)})}
 const w=img.width,h=img.height;const k=document.createElement('canvas');k.width=k.height=n;const s=n/Math.min(w,h);
 k.getContext('2d').drawImage(img,(n-w*s)/2,(n-h*s)/2,w*s,h*s);return k.toDataURL('image/jpeg',.8)}
function openCard(w,grp){const c=D2.cards[w];const rows=fieldsFor(w).filter(f=>!grp||f[3]===grp);const gname=(FG.find(x=>x[0]===grp)||[0,''])[1];
 sheet(`${H('о себе',gname)}
  <div class="ff">${rows.map(f=>f[0]==='love'?`<div class="w2"><div class="lbl2">${f[1]}</div><div class="lv">${LOVE.map(x=>`<button data-l="${x}" class="${(c.love||'').split(', ').includes(x)?'on':''}">${x}</button>`).join('')}</div></div>`
   :`<label class="field ${f[4]?'w2':''}"><span class="lbl">${f[1]}</span><input data-k="${f[0]}" value="${esc(c[f[0]])}" maxlength="80" placeholder="${f[2]}"></label>`).join('')}</div>
  <button class="btn dark" id="uCardOk">Сохранить</button>`);
 $$('#uSheet .lv button').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
 $('#uCardOk').onclick=()=>{$$('#uSheet input[data-k]').forEach(i=>c[i.dataset.k]=i.value.trim());if($('#uSheet .lv'))c.love=$$('#uSheet .lv button.on').map(b=>b.dataset.l).join(', ');
  sv();CLOUD.saveCard(c);MECH.on('answer');openMe()}}

/* моменты: галерея ваших фото */
function openMoments(){const ph=window.__photos||[];
 sheet(`${H('моменты','Ваши фото')}
  <div class="gal">${ph.map((p,k)=>`<button data-i="${k}"><span style="background-image:url(${p.body&&p.body.thumb||''})"></span><img alt=""><small>${p.who==='me'?'ты':esc(pn())}</small></button>`).join('')||`<div class="c" style="grid-column:1/-1;padding:20px 0;text-align:center">Фото пока нет</div>`}</div>
  <button class="btn dark" id="momAdd">${ic('image-plus')}Отправить фото</button>`);
 $$('#uSheet .gal button').forEach(b=>{const it=ph[+b.dataset.i];b.onclick=()=>MEDIA.view(it);lazyPhoto(it,b.querySelector('img'))});$('#momAdd').onclick=pickPhoto}

/* мечты */
function openDreams(){
 sheet(`${H('мечты','Что сделать вместе')}
  <div class="inp"><input id="drI" maxlength="60" placeholder="Например: рассвет на крыше"><button class="arr" id="drGo">${ic('plus')}</button></div>
  <div id="drL">${D2.dreams.map(d=>`<div class="dr ${d.done?'done':''}" data-id="${d.id}"><button class="ck">${ic('check')}</button><div class="tx">${esc(d.t)}${d.done?`<small>сбылось ${fmt(new Date(d.date||Date.now()))}</small>`:''}</div><button class="x">${ic('x','sm')}</button></div>`).join('')||'<div class="c" style="padding:14px 0">Пока пусто — добавьте первую</div>'}</div>`);
 const add=async()=>{const v=$('#drI').value.trim();if(!v)return;const d={id:Date.now(),t:v,done:false};D2.dreams.unshift(d);sv();openDreams();setTimeout(()=>$('#drI')&&$('#drI').focus(),50);if(CLOUD.ready()){const id=await CLOUD.addDream(v);if(id){d.id=id;sv()}}};
 $('#drGo').onclick=add;$('#drI').onkeydown=e=>{if(e.key==='Enter')add()};
 $$('#drL .dr').forEach(r=>{const d=D2.dreams.find(x=>String(x.id)===r.dataset.id);if(!d)return;
  r.querySelector('.ck').onclick=()=>{d.done=!d.done;d.date=Date.now();sv();CLOUD.updDream(d);if(d.done){MECH.on('dream');toast('Сбылось','#FFB547')}openDreams()};
  r.querySelector('.x').onclick=()=>{D2.dreams=D2.dreams.filter(x=>x!==d);sv();CLOUD.delDream(d.id);openDreams()}})}
let dsT=0;function syncDreams(force){if(!CLOUD.ready()||(!force&&Date.now()-dsT<15000))return;dsT=Date.now();
 CLOUD.listDreams().then(l=>{if(!l)return;if(JSON.stringify(l)===JSON.stringify(D2.dreams))return;D2.dreams=l;sv();if(window.TAB==='us')render()})}

/* даты */
function openDates(){const dn=daysTogether(),A=anniv(),X=MECH.info(),hb=D2.cards.her.bday;
 sheet(`${H('даты',`${dn} ${plural(dn,'день','дня','дней')} вместе`)}
  <label class="field"><span class="lbl">Вместе с</span><input type="date" id="uSince" value="${esc(S.pair.since||'')}"></label>
  <div class="kv"><div><span>${ic('calendar-heart','sm')}Годовщина</span><b>через ${A.days} ${plural(A.days,'день','дня','дней')}</b></div>
  ${S.pair.linked?`<div><span>${ic('cake','sm')}День рождения ${esc(S.pair.pname?pnGen(S.pair.pname):Pg())}</span><b>${esc(hb||'—')}</b></div>`:''}
  <div><span>${ic('sparkles','sm')}${esc(pet())} растёт</span><b>${X.name} · ${Math.round(X.k*100)}%</b></div></div>`);
 const si=$('#uSince');si.onchange=()=>{S.pair.since=si.value;save();CLOUD.setSince(si.value)}}

/* мир: одна кнопка. Нажали оба — малыш обнимает */
function openPeace(){const p=S.ldr.peace||{};const fight=LDR.fighting();const mine=fight&&p.me&&!p.her,hers=fight&&p.her&&!p.me;const done=p.done&&Date.now()-p.done<864e5;
 sheet(`<div class="pz">${av('pair','xl')}</div>${H('мир',done?'Мир. Вы молодцы':hers?`${esc(pn())} хочет мириться`:mine?'Ты сделал'+(g()?'а':'')+' шаг':'Поссорились?',
  done?`${esc(pet())} обнял вас обоих`:hers?'Нажми — и всё, мир':mine?`${esc(pn())} увидит. Когда нажмёт, ${esc(pet())} обнимет вас`:`Нажми — ${esc(pn())} увидит, что ты хочешь мириться. Когда нажмёте оба, ${esc(pet())} вас обнимет`)}
  ${done||mine?'':`<button class="btn dark pill" id="pzOk">${hers?'Мир':'Хочу мириться'}</button>`}
`);
 const b=$('#pzOk');if(b)b.onclick=()=>{LDR.peace();if(navigator.vibrate)navigator.vibrate([20,40,20]);openPeace()}}

/* ---------- локация: понятные состояния ---------- */
const MYLOC={off:['Выключена','Половинка не видит, где ты'],search:['Ищем тебя…','Обычно до 20 секунд'],denied:['Нет доступа','Запрещено в настройках телефона'],weak:['Не находит место','Выйди ближе к окну или включи Wi‑Fi'],on:['Работает','']};
function herLoc(v){const n=esc(pn());return v.pState==='on'?`обновлено ${v.pAgo}`:v.pState==='old'?`давно: ${v.pAgo}`:v.pState==='denied'?`у ${g()?'него':'неё'} запрещено в телефоне`:v.pState==='off'?'выключил'+(g()?'':'а'):'ещё не включал'+(g()?'':'а')}
function locLine(v){if(v.state==='denied')return'у тебя нет доступа — нажми';if(v.state==='off')return'включи, чтобы видеть';if(v.pState==='on')return'обновлено '+v.pAgo;return`${esc(pn())}: ${herLoc(v)}`}
function locOpen(){return !!document.querySelector('#uSheet.on #locS')}
/* моя локация: что сейчас и что нажать */
function openLoc(){const st=GEO.state();const v=GEO.view();const [t1,t2]=MYLOC[st];const ios=PERM.isIOS,app=PERM.standalone();
 const steps=ios?`<ol class="steps"><li>Открой <strong>Настройки</strong> iPhone</li><li><strong>Конфиденциальность и безопасность</strong> → <strong>Службы геолокации</strong> — включи сверху</li><li>Ниже найди <strong>${app?'Сайты Safari':'Сайты Safari'}</strong> → выбери <strong>«При использовании»</strong></li><li>Вернись сюда и нажми «Проверить»</li></ol>`
  :`<ol class="steps"><li>Нажми на замок слева от адреса сайта</li><li><strong>Разрешения</strong> → <strong>Местоположение</strong> → <strong>Разрешить</strong></li><li>Вернись сюда и нажми «Проверить»</li></ol>`;
 sheet(`<div class="kk">твоя локация</div><div id="locS" class="locst ${st}"><span class="ld"></span><div><div class="h2">${t1}</div><div class="c">${st==='on'?'обновлено '+v.meAgo+' · видно '+(g()?'ему':'ей'):t2}</div></div></div>
  ${st==='denied'?steps:''}
  ${st==='off'?`<button class="btn dark" id="lcOn">${ic('map-pin','sm')}Включить</button>`:st==='denied'?`<button class="btn dark" id="lcRe">Проверить</button>`:st==='weak'?`<button class="btn dark" id="lcRe">Попробовать ещё раз</button>`:''}
  ${LDR.locAsked()&&st!=='on'?`<div class="tip2 big">${ic('map-pin','sm')}<span>${esc(pn())} просит включить локацию</span></div>`:''}
  <div class="fine3">Место обновляется, пока приложение открыто</div>
  ${st!=='off'?'<button class="btn ghost" id="lcOff">Выключить</button>':''}`);
 const on=$('#lcOn'),re=$('#lcRe'),off=$('#lcOff');
 if(on)on.onclick=()=>{GEO.request();openLoc()};if(re)re.onclick=()=>{GEO.request();openLoc()};if(off)off.onclick=async()=>{await GEO.setMode('off');openLoc()};
 if(st==='search'){clearTimeout(openLoc.t);openLoc.t=setTimeout(()=>{if(locOpen()&&GEO.state()==='search')openLoc()},21000)}}
/* попросить половинку */
function askLoc(){if(LDR.askLoc())toast(`Попросили ${S.pair.pname?pnDat(S.pair.pname):Pd()} включить локацию`);else toast('Уже попросили — ждём')}
const pnDat=n=>{n=String(n).trim();if(/[ая]$/i.test(n))return n.slice(0,-1)+(/я$/i.test(n)?'е':'е');if(/[бвгдзклмнпрстфхжшчщц]$/i.test(n))return n+'у';if(/й$/i.test(n))return n.slice(0,-1)+'ю';return n};
/* карта: точное место обоих. Открыта — сама обновляется, когда приходит место */
function openMap(keep){if(keep!==true)MAPV=null;const v=GEO.view();const st=v.state;
 const has=v.me||v.herP;
 sheet(`<div class="kk">карта</div><div class="mapw" id="mapW">${has?'':`<div class="c mapmsg">${st==='off'?'Включи локацию, чтобы видеть вас на карте':st==='denied'?'Нет доступа к месту — нажми «Включить» ниже':st==='weak'?'Не получается найти место':'Ищем…'}</div>`}</div>
  <div class="kv">${v.dist?`<div><span>${ic('navigation','sm')}Между вами</span><b>${v.dist}</b></div>`:''}
   <div><span>${av('her')}${esc(pn())}</span><b>${herLoc(v)}</b></div>
   <button class="kvb" id="mMe"><span>${av('me')}Ты</span><b class="${st==='on'?'':'warn'}">${st==='on'?'обновлено '+v.meAgo:MYLOC[st][0]}</b>${ic('chevron-right','sm')}</button></div>
  ${v.pState!=='on'?`<button class="btn soft" id="mAsk">${ic('map-pin','sm')}Попросить ${S.pair.pname?esc(pnDat(S.pair.pname)):Pd()} включить</button>`:''}
  ${st==='off'||st==='denied'||st==='weak'?`<button class="btn dark" id="mOn">${st==='off'?'Включить мою локацию':'Разобраться с доступом'}</button>`:''}`);
 $('#mMe').onclick=openLoc;const ak=$('#mAsk');if(ak)ak.onclick=askLoc;const mo=$('#mOn');if(mo)mo.onclick=()=>{if(st==='off'){GEO.request();openMap(true)}else openLoc()};
 if(has)drawMap($('#mapW'),v)}
function mapOpen(){return !!document.querySelector('#uSheet.on #mapW')}
/* карта: двигается пальцем, щипок и двойной тап — приблизить, кнопки «к ней», «ко мне», +/− */
let MAPV=null;   // {cx,cy,z} — центр в долях мира и масштаб; живёт, пока открыт шит
const MX=lng=>(lng+180)/360,MY=lat=>{const s=Math.sin(lat*Math.PI/180);return .5-Math.log((1+s)/(1-s))/(4*Math.PI)};
function drawMap(box,v){const pts=[v.meP&&{p:v.meP,w:'me'},v.herP&&{p:v.herP,w:'her'}].filter(Boolean);
 if(!pts.length){box.innerHTML=`<div class="c mapmsg">Ищем вас на карте…</div>`;return}
 const W=box.clientWidth||340,Hh=box.clientHeight||300;
 if(!MAPV){const xs=pts.map(o=>MX(o.p.lng)),ys=pts.map(o=>MY(o.p.lat));let z=14;
  if(pts.length>1){const dx=Math.max(...xs)-Math.min(...xs),dy=Math.max(...ys)-Math.min(...ys);z=Math.floor(Math.log2(Math.min((W-90)/(256*Math.max(dx,1e-9)),(Hh-90)/(256*Math.max(dy,1e-9)))))}
  MAPV={cx:(Math.min(...xs)+Math.max(...xs))/2,cy:(Math.min(...ys)+Math.max(...ys))/2,z:Math.max(1,Math.min(17,z))}}
 box.innerHTML=`<div class="mt"></div><div class="mctl"><button data-z="1">${ic('plus')}</button><button data-z="-1">${ic('minus')}</button></div>
  <div class="mgo">${v.herP?`<button data-go="her">${av('her')}<span>${esc(pn())}</span></button>`:''}${v.meP?`<button data-go="me">${av('me')}<span>Я</span></button>`:''}</div><span class="attr">© OpenStreetMap</span>`;
 const L=box.querySelector('.mt');
 const paint=()=>{const {z}=MAPV;const hd=(window.devicePixelRatio||1)>=1.5&&z<19;const tz=hd?z+1:z,T=hd?128:256;   // чёткость на ретине
  const N=Math.pow(2,tz),x0=MAPV.cx*N*T-W/2,y0=MAPV.cy*N*T-Hh/2;let h='';
  for(let tx=Math.floor(x0/T);tx<=Math.floor((x0+W)/T);tx++)for(let ty=Math.floor(y0/T);ty<=Math.floor((y0+Hh)/T);ty++){if(ty<0||ty>=N)continue;const wx=((tx%N)+N)%N;
   h+=`<img src="https://tile.openstreetmap.org/${tz}/${wx}/${ty}.png" style="left:${tx*T-x0}px;top:${ty*T-y0}px;width:${T}px;height:${T}px" alt="" draggable="false">`}
  h+=pts.map(o=>`<span class="pin ${o.w}" style="left:${MX(o.p.lng)*N*T-x0}px;top:${MY(o.p.lat)*N*T-y0}px">${av(o.w)}<em>${o.w==='me'?'Я':esc(pn())}</em></span>`).join('');L.innerHTML=h;L.style.transform='';L.querySelectorAll('img').forEach(i=>i.onerror=()=>{i.style.visibility='hidden'})};
 const zoomAt=(dz,fx,fy)=>{const nz=Math.max(1,Math.min(18,MAPV.z+dz));if(nz===MAPV.z)return;const N=Math.pow(2,MAPV.z)*256;
  // точка под пальцем остаётся на месте
  const wx=MAPV.cx+(fx-W/2)/N,wy=MAPV.cy+(fy-Hh/2)/N;const k=Math.pow(2,nz-MAPV.z);MAPV.cx=wx-(wx-MAPV.cx)/k;MAPV.cy=wy-(wy-MAPV.cy)/k;MAPV.z=nz;paint()};
 paint();
 box.querySelectorAll('[data-z]').forEach(b=>b.onclick=e=>{e.stopPropagation();zoomAt(+b.dataset.z,W/2,Hh/2)});
 box.querySelectorAll('[data-go]').forEach(b=>b.onclick=e=>{e.stopPropagation();const o=pts.find(q=>q.w===b.dataset.go);MAPV.cx=MX(o.p.lng);MAPV.cy=MY(o.p.lat);MAPV.z=Math.max(MAPV.z,15);paint()});
 // жесты: один палец — двигать, два — щипок
 const P=new Map();let start=null,lastTap=0;
 box.onpointerdown=e=>{if(e.target.closest('button'))return;box.setPointerCapture(e.pointerId);P.set(e.pointerId,{x:e.clientX,y:e.clientY});
  const r=box.getBoundingClientRect();
  if(P.size===1){const now=Date.now();if(now-lastTap<300){zoomAt(1,e.clientX-r.left,e.clientY-r.top);lastTap=0;return}lastTap=now}
  const ps=[...P.values()];start={cx:MAPV.cx,cy:MAPV.cy,x:ps.reduce((a,p)=>a+p.x,0)/ps.length,y:ps.reduce((a,p)=>a+p.y,0)/ps.length,d:ps.length>1?Math.hypot(ps[0].x-ps[1].x,ps[0].y-ps[1].y):0,scale:1}};
 box.onpointermove=e=>{if(!P.has(e.pointerId)||!start)return;P.set(e.pointerId,{x:e.clientX,y:e.clientY});const ps=[...P.values()];
  const mx=ps.reduce((a,p)=>a+p.x,0)/ps.length,my=ps.reduce((a,p)=>a+p.y,0)/ps.length;const N=Math.pow(2,MAPV.z)*256;
  if(ps.length>1&&start.d){const sc=Math.hypot(ps[0].x-ps[1].x,ps[0].y-ps[1].y)/start.d;start.scale=sc;L.style.transform=`scale(${sc})`;L.style.transformOrigin=`${W/2}px ${Hh/2}px`;return}
  MAPV.cx=start.cx-(mx-start.x)/N;MAPV.cy=Math.max(0,Math.min(1,start.cy-(my-start.y)/N));L.style.transform=`translate(${mx-start.x}px,${my-start.y}px)`};
 const up=e=>{if(!P.has(e.pointerId))return;P.delete(e.pointerId);if(!start)return;
  if(start.scale!==1&&start.d){const dz=Math.round(Math.log2(start.scale));start=null;L.style.transform='';if(dz)zoomAt(dz,W/2,Hh/2);else paint();return}
  if(!P.size){start=null;paint()}};
 box.onpointerup=up;box.onpointercancel=up;
 box.onwheel=e=>{e.preventDefault();const r=box.getBoundingClientRect();zoomAt(e.deltaY<0?1:-1,e.clientX-r.left,e.clientY-r.top)}}

/* настройки */
function openSettings(){const linked=S.pair.linked;
 sheet(`${H('настройки','Настройки')}
  <div class="kk sec2">уведомления от малыша</div>
  ${[['need','Голодный или испачкался'],['fire','Огонёк под угрозой'],['partner',`${Pn()} позаботил${g()?'ся':'ась'}`],['notes','Сообщения'],['ritual','Доброе утро и ночи']].map(([k,n])=>`<button class="tg ${S.push[k]?'on':''}" data-k="${k}"><span>${n}</span><i></i></button>`).join('')}
  ${g()?`<div class="kk sec2">цикл · что видит ${P()}</div>
  <div class="segx" id="shSeg">${[['full','Всё'],['phase','Только фазу'],['none','Ничего']].map(([k,n])=>`<button data-s="${k}" class="${CYC.C.share===k?'on':''}">${n}</button>`).join('')}</div>
  ${!(CYC.info()&&CYC.info().auto)?`<div class="row2"><label class="field"><span class="lbl">Цикл, дней</span><input id="cyL" inputmode="numeric" value="${CYC.C.len}"></label><label class="field"><span class="lbl">Месячные, дней</span><input id="cyP" inputmode="numeric" value="${CYC.C.per}"></label></div>`:''}`:''}
  <div class="lst">
   <button id="sLoc"><i>${ic('map-pin','sm')}</i><span>Локация</span><em class="${GEO.state()==='on'?'':'warn'}">${MYLOC[GEO.state()][0]}</em>${ic('chevron-right','sm')}</button>
   ${CLOUD.on?`<button id="sPush"><i>${ic('bell','sm')}</i><span>Включить уведомления</span>${ic('chevron-right','sm')}</button><button id="sTest"><i>${ic('bell','sm')}</i><span>Проверить уведомление</span>${ic('chevron-right','sm')}</button>`:''}
   <a class="lnk" href="legal.html" target="_blank"><i>${ic('file-text','sm')}</i><span>Правила и конфиденциальность</span>${ic('chevron-right','sm')}</a>
   <button id="sTour"><i>${ic('circle-help','sm')}</i><span>Показать обучение</span>${ic('chevron-right','sm')}</button>
   ${linked?`<button id="sInv"><i>${ic('qr-code','sm')}</i><span>Код пары</span>${ic('chevron-right','sm')}</button>`:''}
   ${S.pet.final?`<button id="sRen"><i>${ic('pencil','sm')}</i><span>Переименовать малыша</span>${ic('chevron-right','sm')}</button>`:''}
   ${linked?`<button id="sLeave" class="red"><i>${ic('x','sm')}</i><span>Разорвать пару</span></button>`:''}
   ${CLOUD.on?`<button id="sOut"><i>${ic('log-out','sm')}</i><span>Выйти</span></button><button id="sDel" class="red"><i>${ic('trash-2','sm')}</i><span>Удалить аккаунт и все данные</span></button>`:`<button id="sReset" class="red"><i>${ic('trash-2','sm')}</i><span>Начать заново · демо</span></button>`}
  </div>`);
 $$('#uSheet .tg').forEach(b=>b.onclick=()=>{S.push[b.dataset.k]=S.push[b.dataset.k]?0:1;save();b.classList.toggle('on');CLOUD.savePushPrefs()});
 $$('#shSeg button').forEach(b=>b.onclick=()=>{CYC.setCfg({share:b.dataset.s});$$('#shSeg button').forEach(x=>x.classList.toggle('on',x===b))});
 {const cl=$('#cyL'),cp=$('#cyP');if(cl){const sv2=()=>CYC.setCfg({len:Math.min(45,Math.max(20,+cl.value||28)),per:Math.min(10,Math.max(2,+cp.value||5))});cl.onchange=sv2;cp.onchange=sv2}}
 const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
 on('#sLoc',openLoc);on('#sPush',()=>PERM.askPush(true));on('#sTest',()=>PERM.testPush());on('#sTour',()=>{closeSheet();tab('home');setTimeout(()=>TOUR.start(true),400)});
 on('#sInv',openInvite);on('#sRen',()=>{sheet(`${H('имя малыша','Новое имя',linked?`${esc(pn())} увидит и предложит своё или согласится`:'')}<label class="field"><input id="rnI" maxlength="14" placeholder="${esc(S.pet.name||'')}"></label><button class="btn dark" id="rnOk">Предложить</button>`);
  $('#rnOk').onclick=()=>{const v=$('#rnI').value.trim();if(!v)return;NAME.propose(v);closeSheet()}});
 const confirm2=(id,title,sub,btn,fn)=>on(id,()=>{sheet(`${H('осторожно',title,sub)}<button class="btn dark" id="cfOk" style="background:#D9344F">${btn}</button><button class="btn ghost" id="cfNo">Отмена</button>`);
  $('#cfNo').onclick=closeSheet;$('#cfOk').onclick=async()=>{const b=$('#cfOk');b.disabled=true;b.textContent='Секунду…';try{await fn()}catch(e){b.disabled=false;b.textContent=btn;toast('Не получилось: '+String(e&&e.message||e).slice(0,80))}}});
 confirm2('#sLeave','Разорвать пару?',`${esc(pet())} исчезнет у вас обоих вместе с чатом, фото и мечтами. Каждый начнёт заново. Отменить нельзя.`,'Разорвать',async()=>{
  if(CLOUD.on){D2.dreams=[];D2.cards.her={};sv();await CLOUD.leaveCouple()}else{S.pair={code:S.pair.code,linked:false,since:''};S.pet={name:'',born:0};S.egg={me:0,her:0};S.ans={};D2.dreams=[];D2.cards.her={};sv();save();location.reload()}});
 confirm2('#sOut','Выйти?','Войти снова можно по почте. Ключ пары останется у половинки — попросишь ссылку.','Выйти',async()=>{await CLOUD.signOut();hardReset()});
 confirm2('#sDel','Удалить аккаунт?','Сотрём тебя, пару, чат, фото, мечты и карточки — у обоих. Отменить нельзя.','Удалить навсегда',async()=>{await CLOUD.deleteMe();hardReset()});
 confirm2('#sReset','Начать заново?','Демо-данные на этом телефоне сотрутся.','Стереть',async()=>hardReset())}

/* ---------- пригласить / войти по приглашению ---------- */
async function openInvite(){const pw=Pg();
 if(!CLOUD.on){sheet(`${H('пара',S.pair.linked?'Вы соединены':'Позови '+pw)}
  <div class="code"><div><div class="k">Твой код</div><div class="v">${S.pair.code}</div></div><button class="cp" id="uCp">${ic('share-2','sm')}</button></div>
  ${S.pair.linked?'':`<button class="btn dark" id="uDemoL">Соединить с демо-половинкой</button>`}`);
  $('#uCp').onclick=()=>shareText(`Давай растить малыша вместе в SofLuv. Мой код: ${S.pair.code}`);const dl=$('#uDemoL');if(dl)dl.onclick=()=>{closeSheet();demoLink()};return}
 sheet(`${H('пара',S.pair.linked?'Код пары':'Позови '+pw,S.pair.linked?'':`Отправь ссылку или покажи QR`)}
  <div class="qr" id="qr2">${SK(1,180)}</div>
  <button class="code" id="invCode"><div><div class="k">Код · скопировать</div><div class="v" id="invCv">…</div></div>${ic('copy','sm')}</button>
  <button class="btn dark" id="invSh">${ic('share-2')}Отправить ссылку</button>`);
 let cp=CLOUD.couple();if(!cp){try{await CLOUD.ensureCouple();cp=CLOUD.couple()}catch(e){$('#qr2').innerHTML=`<div class="c">Не получилось: ${esc(String(e&&e.message||e))}</div>`;return}}
 if(!cp){$('#qr2').innerHTML=`<div class="c">Пара не найдена. Закрой и открой приложение</div>`;return}
 const link=CLOUD.inviteLink(cp.code);
 try{const q=qrcode(0,'M');q.addData(link);q.make();$('#qr2').innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){$('#qr2').innerHTML=''}
 $('#invCv').textContent=cp.code.slice(0,4)+'-'+cp.code.slice(4);
 $('#invCode').onclick=async()=>{try{await navigator.clipboard.writeText(cp.code);toast('Код скопирован')}catch(e){}};
 $('#invSh').onclick=()=>shareText(`Давай растить малыша вместе в SofLuv: ${link}`,link)}
function openJoin(){if(!CLOUD.on)return openInvite();
 sheet(`${H('пара','Приглашение',`Код из 8 знаков или ссылка от половинки. Малыш станет общим — тем, что у ${g()?'него':'неё'}`)}
  <label class="field"><input id="jI" autocapitalize="characters" autocomplete="off" placeholder="ABCD-2345 или ссылка"></label><button class="btn dark" id="jGo">Соединить</button>`);
 $('#jGo').onclick=async()=>{const inv=CLOUD.parseInvite($('#jI').value);if(!inv){toast('Нужен код из 8 знаков, например ABCD-2345');return}const b=$('#jGo');b.disabled=true;b.textContent='Соединяем…';
  try{localStorage.setItem('sofluv-inv','#j='+inv.code+(inv.secret?'.'+inv.secret:''))}catch(e){}await CLOUD.ensureCouple();closeSheet();
  if(S.pair.linked){M.v0-=.6;impulse3(.5,.8);const st=nextStage();if(st!=='home'){tab('home');setStage(st)}else render()}else{b.disabled=false;b.textContent='Соединить'}}}
async function shareText(t,l){try{if(navigator.share)await navigator.share({text:t});else{await navigator.clipboard.writeText(l||t);toast('Скопировано')}}catch(e){}}
/* демо-половинка: чтобы было видно, как всё работает вдвоём */
function demoLink(){const f=S.me.g!=='f';const r=a=>a[Math.floor(Math.random()*a.length)];const els=['water','fire','air','earth'];
 S.pair.linked=true;S.pair.pg=f?'f':'m';S.pair.pname=S.pair.pname||(f?'Алина':'Даниил');S.pair.partner='LUV·DEMO';
 S.pair.ans={el:r(els.filter(x=>x!==S.ans.el)),anim:r(['cat','dog','bird','otter']),temp:r(['calm','lively']),elP:Math.random()<.6?S.ans.el:r(els),face:r([0,1,2])};
 const card=f?{bday:'14 апреля',city:'Москва',love:'Время вместе, Прикосновения',helps:'обнять и просто послушать',avoid:'не спорить, пока я злюсь',calm:'ванна и сериал',food:'том ям',sweet:'фисташковый макарон',drink:'раф на кокосовом',flowers:'пионы, не красные розы',perfume:'Molecule 01',game:'Sims 4',brand:'COS, Zara',music:'Земфира',movie:'Гордость и предубеждение',color:'лавандовый',wish:'плёночный фотик',trip:'Япония весной',ring:'16,5',shoes:'37',clothes:'S / 42',dislike:'орехи, громкие места'}
  :{bday:'2 ноября',city:'Алматы',love:'Слова, Время вместе',helps:'побыть одному, потом обнять',avoid:'не допрашивать',calm:'спортзал, музыка',food:'бургеры',sweet:'чизкейк',drink:'американо',car:'Porsche 911',team:'Реал Мадрид',game:'CS2',brand:'Nike, Stone Island',music:'Скриптонит',movie:'Интерстеллар',color:'чёрный',wish:'наушники AirPods Max',trip:'Токио',shoes:'43',clothes:'L / 50',dislike:'лук, опоздания'};
 setCard('her',card);save();M.v0-=.6;impulse3(.5,.8);
 LDR.incoming({type:'mood',v:r(['tired','great','sad','ok'])});LDR.incoming({type:'q2',a:f?'Проснуться у тебя и никуда не спешить':'Завтрак в постель и долгая прогулка',qid:0});
 if(f)CYC.incoming({type:'cycle',share:'phase',ph:r(['period','pms','foll']),d:CYC.tISO()});
 toast(`${pet()} взял частичку от ${S.pair.pname}`,css(LK.b));if(S.pet.prop&&S.pet.prop.me&&!S.pet.final)NAME.demoHer();render()}
function openSecret(){SEC.secret().then(s=>{sheet(`${H('безопасность','Секрет пары','Нужен, чтобы открыть чат на новом телефоне. Никому не показывай')}
 <div class="secret" id="secV">${s?'•••• •••• •••• •••• •••• •••• •••• ••••':'нет на этом телефоне'}</div>${s?'<button class="btn soft" id="secShow">Показать</button>':''}`);
 const sh=$('#secShow');if(sh)sh.onclick=()=>{$('#secV').textContent=SEC.fmtSecret(s);sh.remove()}})}

/* идеи из карточки */
function ideas(q){const h=D2.cards.her;const ep=S.ans.elP;const lq=q.toLowerCase();const r=[];
 const place={water:'набережную или крытый бассейн на закате',fire:'ужин при свечах на террасе',air:'смотровую площадку, где весь город',earth:'ботанический сад или тропу в горах'}[ep]||'новое место, где вы ещё не были';
 if(lq.includes('подар')){if(h.wish)r.push({t:`<b>${esc(h.wish)}</b> — ${P()} сам${g()?'':'а'} хотел${g()?'':'а'} это. Подари в обычный вторник`,src:'из шпаргалки'});
  if(h.flowers)r.push({t:`Букет: <b>${esc(h.flowers)}</b> — с запиской от малыша`,src:'из шпаргалки'});if(h.ring)r.push({t:`Тонкое кольцо, размер <b>${esc(h.ring)}</b>`,src:'из шпаргалки'})}
 else if(lq.includes('дом')){r.push({t:`Вечер со свечами, пледом и ${h.movie?`<b>${esc(h.movie)}</b>`:'фильмом'}`});if(h.food)r.push({t:`Приготовить вместе <b>${esc(h.food)}</b>`,src:'из шпаргалки'})}
 else{r.push({t:`Сходить на ${place}`,src:'по стихии'});if(h.food)r.push({t:`Закончить вечер там, где готовят <b>${esc(h.food)}</b>`,src:'из шпаргалки'})}
 if(h.dislike)r.push({t:`Помни: не любит <b>${esc(h.dislike)}</b>`,src:'важно'});
 const dr=D2.dreams.find(d=>!d.done);if(dr)r.push({t:`Или исполнить мечту: <b>${esc(dr.t)}</b>`,src:'из ваших мечт'});return r.slice(0,4)}

function reset(){D2={dreams:[],cards:{me:{},her:{}}};try{localStorage.removeItem(UK)}catch(e){}}
function setCard(w,c){const old=JSON.stringify(D2.cards[w]);D2.cards[w]=Object.assign({},c);sv();if(old!==JSON.stringify(D2.cards[w])&&window.TAB==='us')render()}
function answer(k,v){D2.cards.me[k]=v;sv();CLOUD.saveCard(D2.cards.me)}
return{render,reset,sheet,close:closeSheet,go,cards:()=>D2.cards,setCard,answer,fields:()=>fieldsFor('me'),demoLink,openInvite,openJoin,openMood,syncDreams,
 openLoc,locOpen,mapOpen,pickPhoto,openHer,openHerNow,openQ2,openPeace,openChat,openCare,openMap,unread,chatOpen,chatAdd,refreshFeed};})();
window.US=US;
