/* =====================================================================
   SofLuv · вкладка «Мы»
   ===================================================================== */
const US=(()=>{
const UK='sofluv4-us';
var D2;try{D2=JSON.parse(localStorage.getItem(UK))}catch(e){}
if(!D2)D2={dreams:[{id:1,t:'Встретить рассвет на крыше',done:false},{id:2,t:'Поехать на Иссык-Куль вдвоём',done:false},{id:3,t:'Приготовить вместе что-то сложное',done:true,date:Date.now()-20*864e5},{id:4,t:'Завести настоящего кота',done:false}],
 cards:{me:{},her:{}},seen:false};
const sv=()=>{try{localStorage.setItem(UK,JSON.stringify(D2))}catch(e){}};
const I={arr:'<svg viewBox="0 0 24 24"><path d="M7 17L17 7M9 7h8v8"/></svg>',plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>',ck:'<svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
 cam:'<svg viewBox="0 0 24 24"><path d="M4 8.5h3l1.6-2.5h6.8L17 8.5h3v10H4z"/><circle cx="12" cy="13" r="3.2"/></svg>',x:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18"/></svg>',
 send:'<svg viewBox="0 0 24 24"><path d="M12 19V5M6 11l6-6 6 6"/></svg>',mic:'<svg viewBox="0 0 24 24"><rect x="9" y="3.5" width="6" height="11" rx="3"/><path d="M5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21"/></svg>',play:'<svg viewBox="0 0 24 24" style="width:14px;height:14px;vertical-align:-2px"><path d="M8 5.5v13l10-6.5z" fill="currentColor"/></svg>',gift:'<svg viewBox="0 0 24 24"><rect x="4" y="9" width="16" height="11" rx="2.5"/><path d="M12 9v11M4 13h16M12 9c-1.5-3-5-3.5-5-1.2C7 9 12 9 12 9zm0 0c1.5-3 5-3.5 5-1.2C17 9 12 9 12 9z"/></svg>'};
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
const gOf=w=>w==='me'?(S.me.g||'m'):(S.pair.pg||(S.me.g==='f'?'m':'f'));
const fieldsFor=w=>{const gg=gOf(w);return F.filter(f=>f[6]==='a'||f[6]===gg)};
let OPEN={base:1};
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const g=()=>S.me.g==='f';const P=()=>g()?'он':'она',Pg=()=>g()?'его':'её',Pd=()=>g()?'ему':'ей',Pn=()=>g()?'Он':'Она';
function anniv(){const s=S.pair.since?new Date(S.pair.since):new Date(Date.now()-214*864e5);const now=new Date();let a=new Date(now.getFullYear(),s.getMonth(),s.getDate());if(a<now)a.setFullYear(a.getFullYear()+1);
 const prev=new Date(a);prev.setFullYear(a.getFullYear()-1);return{days:Math.ceil((a-now)/864e5),k:(now-prev)/(a-prev),date:a,years:a.getFullYear()-s.getFullYear()}}
const fmt=d=>d.toLocaleDateString('ru-RU',{day:'numeric',month:'long'});
function when(ts){const d=new Date(ts),n=new Date();const hm=d.toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'});if(d.toDateString()===n.toDateString())return 'сегодня '+hm;if(d.toDateString()===new Date(Date.now()-864e5).toDateString())return 'вчера '+hm;return fmt(d)}
function plural(n,a,b,c){n=Math.abs(n)%100;const n1=n%10;if(n>10&&n<20)return c;if(n1>1&&n1<5)return b;if(n1===1)return a;return c}

let VIEW='pair',CERR='',CTRY=0;
let OPN={feed:1,'g:hard':1};           // что раскрыто
function go(v){VIEW=v;render();const u=$('#us');if(u)u.scrollTop=0}
if(!S.push)S.push={need:1,fire:1,partner:1,notes:1,ritual:1};
const FI={bday:'cake',city:'building-2',love:'hand-heart',helps:'life-buoy',avoid:'ban',calm:'leaf',food:'utensils',sweet:'candy',drink:'coffee',flowers:'flower-2',perfume:'spray-can',
 car:'car',team:'trophy',game:'gamepad-2',brand:'tag',music:'music',movie:'clapperboard',color:'palette',wish:'gift',trip:'plane',ring:'gem',shoes:'footprints',clothes:'shirt',dislike:'ban'};
const GI={base:'star',hard:'life-buoy',taste:'heart',wish:'gift',size:'ruler',no:'ban'};
/* что чаще всего нужно «на бегу» — у цветочного, в ювелирном, в магазине */
const QUICK={f:['flowers','ring','clothes','shoes','perfume','sweet','drink','wish','color','food'],m:['clothes','shoes','wish','brand','car','team','game','drink','sweet','food']};
const hx=c=>'#'+c.map(v=>Math.round(Math.max(0,Math.min(1,v))*255).toString(16).padStart(2,'0')).join('');
const avOf=w=>{if(w==='pair'){const c=CR();return`linear-gradient(135deg,${hx(c.a)},${hx(c.b)})`}const el=EL[w==='me'?S.ans.el:((S.pair.ans&&S.pair.ans.el)||S.ans.elP)]||EL.water;return`linear-gradient(135deg,${el.a},${el.b})`};
const row=(k,icon,title,right,body,o)=>{o=o||{};const op=!!OPN[k];return`<div class="lr ${body?'ex':''} ${op?'op':''}" data-k="${k}"${o.id?` id="${o.id}"`:''}>
 <button class="lh"><i class="li">${ic(icon)}</i><span class="lt">${title}</span><span class="lv">${right||''}</span>${body?`<i class="lc">${ic('chevron-down')}</i>`:`<i class="lc">${ic('chevron-right')}</i>`}</button>
 ${body?`<div class="lb"><div class="lbi">${body}</div></div>`:''}</div>`};
const SK=(n,h)=>Array.from({length:n},()=>`<div class="sk" style="height:${h}px"></div>`).join('');

function render(){
 const linked=!!S.pair.linked;const pn=S.pair.pname||Pn();const pet=S.pet.name||'Малыш';const fi=MECH.streakInfo();
 if(!linked&&VIEW==='her')VIEW='pair';
 const segs=linked?[['pair','Мы'],['her',pn],['me','Я']]:[['pair','Мы'],['me','Я']];
 let body='';
 if(CLOUD.on&&!CLOUD.ready()){
  if(CERR)body=`<div class="ucard emp"><div class="h3">Сервер не создал пару</div><div class="c">${esc(CERR)}</div><button class="btn dark" id="uRetry">Повторить</button></div>`;
  else{body=`<div class="skc">${SK(1,128)}${SK(1,64)}${SK(3,52)}</div>`;if(CLOUD.me()&&!CTRY){CTRY=1;CLOUD.ensureCouple().then(()=>{CTRY=0;render()}).catch(e=>{CTRY=0;CERR=String(e&&e.message||e);render()})}}}
 else if(VIEW==='pair')body=linked?pairView(pn,pet,fi):emptyView(pn,pet);
 else body=VIEW==='me'?meView(pn,pet):herView(pn,pet);
 $('#us').style.setProperty('--acc',hx(CR().b));
 $('#us').innerHTML=`<div class="uw">
  <div class="uhd"><div class="h1">Мы</div>${linked?`<button class="fireS ${fi.done?'on':''}" id="uFireS">${ic('flame')}${fi.n}</button>`:''}</div>
  ${segs.length>1?`<div class="useg n${segs.length}">${segs.map(([k,n])=>`<button data-v="${k}" class="${VIEW===k?'on':''}">${esc(n)}</button>`).join('')}</div>`:''}
  ${body}
  <div class="foot">${ic('lock','sm')} видите только вы двое</div></div>`;
 typo($('#us'));bind();}

/* ---------- пусто: половинки ещё нет ---------- */
function emptyView(pn,pet){const pw=g()?'его':'её';
 return`<div class="ucard emp">
  <div class="duo2"><i style="background:${avOf('pair')}"></i><i class="ghost">${ic('plus')}</i></div>
  <div class="h3">Здесь пока пусто</div>
  <div class="c">Позови ${pw} — ${esc(pet)} станет общим. Здесь появятся записки, ${pw} настроение и всё, что ${P()} любит.</div>
  <button class="btn dark" id="uInv">${ic('user-plus')}Позвать ${pw}</button>
  <button class="btn ghost" id="uJoin">У меня есть приглашение</button>
 </div>
 <div class="ugap"></div>
 <div class="lg2">${datesRow()}${setRow()}</div>`}

/* ---------- мы: самое нужное сверху, остальное раскрывается ---------- */
function pairView(pn,pet,fi){const hn=LDR.herNow(),mt=LDR.moodToday(),q2=LDR.q2Today(),md=LDR.meetDays();const mo=k=>LDR.MOODS.find(m=>m[0]===k);
 const sx=S.me.g==='f'?'а':'';const hc=CYC.her();const ns=NAME.state();
 const chips=[hn.time&&hn.tzDiff?[ 'clock',hn.time]:null,hn.wx?['cloud-sun',hn.wx]:null,hn.dist?['navigation',hn.dist]:null].filter(Boolean);
 const care=[mt.her?LDR.fill(LDR.CARE[mt.her]):'',hc?CYC.PH[hc.ph].him:''].filter(Boolean);
 const items=(window.__feed||[]);const nNew=items.filter(i=>i.who!=='me'&&Date.now()-i.ts<864e5).length;
 const done=D2.dreams.filter(d=>d.done).length;
 return`
 <div class="ucard nowC2 ${OPN.now?'op':''}" id="uNow">
  <div class="nh"><i class="av" style="background:${avOf('her')}"></i><div class="nhx"><div class="nn">${esc(pn)}</div>
   <div class="ns">${mt.her?`<span><i class="dot" style="background:${mo(mt.her)[2]}"></i>${esc(mo(mt.her)[1].replace('{a}',g()?'':'а').toLowerCase())}</span>`:''}${hc?`<span><i class="dot" style="background:${CYC.PH[hc.ph].c}"></i>${esc(CYC.PH[hc.ph].n.toLowerCase())}</span>`:''}${!mt.her&&!hc?`<span class="mu">настроение не отмечено</span>`:''}</div></div>
   ${care.length?`<i class="lc">${ic('chevron-down')}</i>`:''}</div>
  ${chips.length?`<div class="chs">${chips.map(([i,t])=>`<span>${ic(i,'sm')}${esc(t)}</span>`).join('')}</div>`:''}
  ${care.length?`<div class="lb"><div class="lbi">${care.map(t=>`<div class="tip">${ic('lightbulb','sm')}<span>${esc(t)}</span></div>`).join('')}</div></div>`:''}
 </div>
 ${ns==='choose'||ns==='voted'?`<div class="ugap"></div><button class="ucard nmC" id="uName"><i class="li">${ic('sparkles')}</i><div><div class="kk">имя малыша</div><div class="t">${esc(S.pet.prop.me)} или ${esc(S.pet.prop.her)}?</div></div><span class="arr2">${ns==='voted'?'ждём':'выбрать'}</span></button>`:''}
 <div class="ugap"></div>
 <div class="acts">
  <button id="uMiss">${ic('heart')}<span>Скучаю</span></button>
  <button id="uNoteB">${ic('message-circle')}<span>Записка</span></button>
  <button id="uMic">${ic('mic')}<span>Голос</span></button>
  <button id="uPh">${ic('camera')}<span>Фото</span></button>
 </div>
 <div class="ugap"></div>
 <div class="ucard moodC2"><div class="kk">как ты</div>
  <div class="mrow2">${LDR.MOODS.map(([k,n,c])=>`<button data-m="${k}" class="${mt.me===k?'on':''}" style="--c:${c}"><i></i>${n.replace('{a}',S.me.g==='f'?'а':'')}</button>`).join('')}</div></div>
 <div class="ugap"></div>
 <div class="ucard q2C"><div class="kk">вопрос дня</div><div class="qq">${esc(LDR.q2Text())}</div>
  ${q2.me?`<div class="qa me"><small>ты</small>${esc(q2.me)}</div>`:`<div class="inp"><input id="uQ2" maxlength="160" placeholder="Твой ответ"><button class="arr" id="uQ2Go">${ic('arrow-up')}</button></div>`}
  ${q2.me||q2.her?`<div class="qa her ${q2.her&&!q2.me?'locked':''}"><small>${esc(pn)}</small>${q2.her?(q2.me?esc(q2.her):'ответит — увидишь после своего'):'ещё думает'}</div>`:''}</div>
 <div class="ugap"></div>
 <div class="urow">
  <button class="ucard sq2 fireC2 ${fi.done?'ok':fi.risk?'risk':''}" id="uFire"><div class="kk">${ic('flame','sm')} огонёк</div><div class="n">${fi.n}</div>
   <div class="tw"><span class="${fi.me?'ok':''}">${fi.me?ic('check','sm'):''}ты</span><span class="${fi.her?'ok':''}">${fi.her?ic('check','sm'):''}${esc(pn)}</span></div></button>
  <button class="ucard sq2 meetC2" id="uMeet"><div class="kk">${ic('calendar-heart','sm')} встреча</div>${md!=null?`<div class="n">${md===0?'сегодня':md}</div><div class="s">${md===0?'вы увидитесь':plural(md,'день','дня','дней')}</div>`:`<div class="n sm">когда?</div><div class="s">поставь дату</div>`}</button>
 </div>
 ${fi.lost?`<div class="ugap"></div><button class="ucard lostC" id="uRestore">${ic('rotate-ccw','sm')}<span>Огонёк погас на ${fi.lost}. Вернуть</span></button>`:''}
 <div class="ugap"></div>
 <button class="ucard locC2" id="uLoc">${locCard()}</button>
 <div class="ugap"></div>
 <div class="lg2">
  ${row('feed','sticky-note','Лента',nNew?`<b class="badge">${nNew}</b>`:'',`<div id="uFeedT">${SK(2,46)}</div><div class="mgrid" id="uMom">${SK(3,0)}</div>`)}
  ${row('dreams','star','Мечты',`${done} из ${D2.dreams.length}`,`<div id="uDreams">
    <div class="addr"><label class="field"><input id="uAddI" maxlength="60" placeholder="Что хотите сделать вместе?"></label><button class="arr" id="uAddGo">${ic('plus')}</button></div>
    ${D2.dreams.map(d=>`<div class="dr ${d.done?'done':''}" data-id="${d.id}"><button class="ck">${ic('check')}</button><div class="tx">${esc(d.t)}${d.done?`<small>сбылось ${fmt(new Date(d.date||Date.now()))}</small>`:''}</div>
     <button class="ph" style="${d.photo?`background-image:url(${d.photo})`:''}">${d.photo?'':ic('camera','sm')}</button><button class="x">${ic('x','sm')}</button></div>`).join('')}</div>`)}
  ${datesRow()}
  ${row('peace','heart-handshake',LDR.fighting()?'Мир':'Если поссорились',LDR.fighting()?(S.ldr.peace.me&&!S.ldr.peace.her?'ждём':'нажми'):'',null,{id:'uPeace'})}
  ${row('year','book-heart','Итоги года','',null,{id:'uYear'})}
  ${setRow()}
 </div>`}
function datesRow(){const dn=daysTogether();const A=anniv();const X=MECH.info();const pet=S.pet.name||'Малыш';const hb=D2.cards.her.bday;
 return row('dates','calendar','Даты',`${dn} ${plural(dn,'день','дня','дней')}`,`
  <div class="dt"><span>Вместе с</span><input type="date" id="uSince" value="${esc(S.pair.since||'')}"></div>
  <div class="dt"><span>Годовщина</span><b>через ${A.days} ${plural(A.days,'день','дня','дней')}</b></div>
  ${S.pair.linked?`<div class="dt"><span>${S.pair.pname?'День рождения '+esc(S.pair.pname):Pg()+' день рождения'}</span><b class="${hb?'':'em'}">${esc(hb||'—')}</b></div>`:''}
  <div class="dt"><span>${esc(pet)} растёт</span><b>${X.name} · ${Math.round(X.k*100)}%</b></div>`)}
function setRow(){return row('set','settings','Настройки','',`
  ${[['need','Голодный или испачкался'],['fire','Огонёк под угрозой'],['partner',`${Pn()} позаботил${g()?'ся':'ась'}`],['notes','Записки'],['ritual','Доброе утро и ночи']].map(([k,n])=>`<button class="tg ${S.push[k]?'on':''}" data-k="${k}"><span>${n}</span><i></i></button>`).join('')}
  <div class="c" style="margin:4px 0 6px">Пишет малыш. Не больше 3 в день, ночью молчит.</div>
  ${CLOUD.on?`<button class="dt lnkrow" id="uPush"><span>Включить уведомления</span>${ic('chevron-right','sm')}</button><button class="dt lnkrow" id="uTestPush"><span>Проверить уведомление</span>${ic('chevron-right','sm')}</button>`:''}
  <button class="dt lnkrow" id="uTour"><span>Показать обучение</span>${ic('chevron-right','sm')}</button>
  ${S.pair.linked?`<button class="dt lnkrow" id="uInv2"><span>Приглашение и код пары</span>${ic('chevron-right','sm')}</button>`:''}
  ${S.pair.linked?`<button class="dt lnkrow" id="uLeave"><span>Разорвать пару</span>${ic('x','sm')}</button>`:''}
  ${S.pet.final?`<button class="dt lnkrow" id="uRename"><span>Переименовать малыша</span>${ic('chevron-right','sm')}</button>`:''}
  ${CLOUD.on?`<button class="dt lnkrow" id="uSecret"><span>Секрет пары</span>${ic('chevron-right','sm')}</button><button class="dt lnkrow" id="uOut"><span>Выйти</span>${ic('log-out','sm')}</button>`:`<button class="dt lnkrow" id="uReset"><span>Начать заново · демо</span>${ic('trash-2','sm')}</button>`}`)}

/* ---------- она/он: шпаргалка — открыл на ходу и увидел ---------- */
function herView(pn,pet){const c=D2.cards.her;const FS=fieldsFor('her');const filled=FS.filter(f=>c[f[0]]).length;const gg=gOf('her');
 if(CLOUD.on&&!CLOUD.partner())return`<div class="skc">${SK(1,96)}${SK(4,72)}</div>`;
 const qk=(QUICK[gg]||QUICK.f).filter(k=>c[k]&&FS.some(f=>f[0]===k));const rest=FS.filter(f=>!qk.includes(f[0]));const miss=FS.filter(f=>!c[f[0]]);
 const hc=CYC.her();
 return`<div class="ucard who"><i class="av" style="background:${avOf('her')}"></i><div><div class="nn">${esc(pn)}</div><div class="c">${filled?`заполнил${g()?'':'а'} ${filled} из ${FS.length}`:`ещё ничего не заполнил${g()?'':'а'}`}</div></div></div>
 ${hc?`<div class="ugap"></div>${herCycle()}`:''}
 ${qk.length?`<div class="kk sec2">${ic('sparkles','sm')} на бегу · нажми, чтобы скопировать</div><div class="qg">${qk.map(k=>{const f=F.find(x=>x[0]===k);return`<button class="qt" data-v="${esc(c[k])}"><span class="ql">${ic(FI[k],'sm')}${f[1]}</span><b>${esc(c[k])}</b></button>`}).join('')}</div>`:''}
 <div class="ugap"></div>
 <div class="lg2">${FG.map(([gk,gn])=>{const rows=rest.filter(f=>f[3]===gk&&c[f[0]]);if(!rows.length)return'';
   return row('h:'+gk,GI[gk],gk==='hard'?(g()?'Когда ему плохо':'Когда ей плохо'):gn,`${rows.length}`,rows.map(f=>`<div class="dt"><span>${ic(FI[f[0]],'sm')}${f[1]}</span><b>${esc(c[f[0]])}</b></div>`).join(''))}).join('')}
  ${row('ideas','lightbulb','Идея свидания или подарка','',`<div class="ai2"><div class="inp"><input id="uAsk" placeholder="Например: сюрприз на выходные"><button class="arr" id="uAskGo">${ic('arrow-up')}</button></div>
   <div class="chips"><button>Свидание</button><button>Подарок без повода</button><button>Вечер дома</button></div><div class="ans" id="uAns"></div></div>`)}
 </div>
 ${miss.length?`<div class="c miss2">${filled?'Ещё не знаем':'Пока пусто'}: ${miss.slice(0,4).map(f=>f[1].toLowerCase()).join(', ')}${miss.length>4?'…':''}. ${esc(pet)} сам спросит у ${g()?'него':'неё'}.</div>`:''}`}

/* ---------- я: заполняю о себе, видит половинка ---------- */
function meView(pn,pet){const c=D2.cards.me;const FS=fieldsFor('me');const filled=FS.filter(f=>c[f[0]]).length;
 return`<div class="ucard who"><i class="av" style="background:${avOf('me')}"></i><div><div class="nn">${esc(S.me.name||'Я')}</div><div class="c">${S.pair.linked?`это видит ${esc(pn)}`:'увидит половинка'} · ${filled} из ${FS.length}</div></div></div>
 <div class="pbar2"><i style="width:${Math.round(filled/FS.length*100)}%"></i></div>
 ${S.me.g==='f'?cycleCard():''}
 <div class="ugap"></div>
 <div class="lg2">${FG.map(([gk,gn])=>{const rows=FS.filter(f=>f[3]===gk);if(!rows.length)return'';const n=rows.filter(f=>c[f[0]]).length;
  return row('g:'+gk,GI[gk],gn,n?`${n}/${rows.length}`:'пусто',rows.map(f=>`<button class="dt ed" data-g="${gk}"><span>${ic(FI[f[0]],'sm')}${f[1]}</span><b class="${c[f[0]]?'':'em'}">${esc(c[f[0]]||'добавить')}</b></button>`).join(''))}).join('')}</div>`}

function bind(){
 $$('.useg button').forEach(b=>b.onclick=()=>go(b.dataset.v));
 {const rt=$('#uRetry');if(rt)rt.onclick=()=>{CERR='';render()}}
 $$('.lr .lh').forEach(b=>b.onclick=()=>{const r=b.parentElement;const k=r.dataset.k;if(!r.classList.contains('ex'))return;OPN[k]=!OPN[k];r.classList.toggle('op',!!OPN[k])});
 const on=(id,f)=>{const e=$(id);if(e)e.onclick=f};
 on('#uFireS',()=>{const f=$('#uFire');if(f)f.scrollIntoView({behavior:'smooth',block:'center'})});
 on('#uInv',openInvite);on('#uInv2',openInvite);on('#uJoin',openJoin);
 const si=$('#uSince');if(si)si.onchange=()=>{S.pair.since=si.value;save();CLOUD.setSince(si.value);render()};
 on('#uTour',()=>{tab('home');setTimeout(()=>TOUR.start(true),400)});
 on('#uRename',()=>{sheet(`<div class="kk">имя малыша</div><div class="h2" style="margin-top:6px">Новое имя</div><div class="sub" style="margin-top:8px">${S.pair.linked?`${esc(S.pair.pname||Pn())} увидит и предложит своё или согласится.`:''}</div>
  <label class="field" style="margin-top:14px"><input id="rnI" maxlength="14" placeholder="${esc(S.pet.name||'')}"></label><button class="btn dark" id="rnOk" style="margin-top:12px">Предложить</button>`);
  $('#rnOk').onclick=()=>{const v=$('#rnI').value.trim();if(!v)return;NAME.propose(v);closeSheet();render()}});
 on('#uName',()=>NAME.openChoose());
 on('#uLeave',()=>{const pn=esc(S.pair.pname||Pn());sheet(`<div class="kk">пара</div><div class="h2" style="margin-top:6px">Разорвать пару?</div>
  <div class="sub" style="margin-top:8px">${esc(S.pet.name||'Малыш')} исчезнет у вас обоих, вместе с записками, фото и мечтами. Каждый начнёт заново: тест, яйцо, имя — и сможет позвать кого угодно. Отменить нельзя.</div>
  <button class="btn dark" id="lvOk" style="margin-top:16px;background:#D9344F">Разорвать</button><button class="btn ghost" id="lvNo">Отмена</button>`);
  $('#lvNo').onclick=closeSheet;$('#lvOk').onclick=async()=>{const b=$('#lvOk');b.disabled=true;b.textContent='Разрываем…';
   try{if(CLOUD.on)await CLOUD.leaveCouple();else{S.pair={code:S.pair.code,linked:false,since:S.pair.since};S.pet={name:'',born:0};S.egg={me:0,her:0};S.ans={};save()}
    D2.dreams=[];D2.cards.her={};sv();closeSheet();tab('home');setStage(nextStage())}catch(e){b.disabled=false;b.textContent='Разорвать';toast('Не получилось: '+String(e&&e.message||e).slice(0,80))}}});
 const pu=$('#uPush');if(pu)pu.onclick=()=>PERM.askPush(true);on('#uTestPush',()=>PERM.testPush());
 on('#uSecret',openSecret);
 const ou=$('#uOut');if(ou)ou.onclick=e=>{const b=e.currentTarget;if(!b.dataset.arm){b.dataset.arm=1;b.querySelector('span').textContent='Точно выйти? Нажми ещё раз';return}CLOUD.signOut().then(()=>hardReset())};
 const rs=$('#uReset');if(rs)rs.onclick=e=>{const b=e.currentTarget;const sp=b.querySelector('span');if(!b.dataset.arm){b.dataset.arm=1;sp.textContent='Точно стереть всё? Нажми ещё раз';b.classList.add('warn');setTimeout(()=>{if(b.isConnected){delete b.dataset.arm;sp.textContent='Начать заново · демо';b.classList.remove('warn')}},3000);return}hardReset()};
 $$('.tg').forEach(b=>b.onclick=()=>{S.push[b.dataset.k]=S.push[b.dataset.k]?0:1;save();b.classList.toggle('on');CLOUD.savePushPrefs()});
 if(VIEW==='pair'&&S.pair.linked){
  on('#uNow',e=>{if(e.target.closest('.lb'))return;const n=$('#uNow');if(!n.querySelector('.lb'))return;OPN.now=!OPN.now;n.classList.toggle('op',!!OPN.now)});
  $$('#uDreams .dr').forEach(r=>{const id=+r.dataset.id;const d=D2.dreams.find(x=>x.id===id);
   r.querySelector('.ck').onclick=()=>{d.done=!d.done;d.date=Date.now();sv();r.classList.toggle('done',d.done);if(d.done){M.v0-=.3;M.exprT=1;setTimeout(()=>M.exprT=0,900);MECH.on('dream')}setTimeout(render,650)};
   r.querySelector('.ph').onclick=()=>{phFor=d;$('#upPh').click()};
   r.querySelector('.x').onclick=()=>{r.style.opacity=0;setTimeout(()=>{D2.dreams=D2.dreams.filter(x=>x!==d);sv();render()},350)};});
  const add=()=>{const v=$('#uAddI').value.trim();if(!v)return;D2.dreams.unshift({id:Date.now(),t:v,done:false});sv();render()};
  on('#uAddGo',add);$('#uAddI').onkeydown=e=>{if(e.key==='Enter')add()};
  $$('.mrow2 button').forEach(b=>b.onclick=()=>{LDR.setMood(b.dataset.m);render()});
  const q2b=$('#uQ2Go');if(q2b){const gq=()=>{const v=$('#uQ2').value.trim();if(!v)return;LDR.answerQ2(v);render()};q2b.onclick=gq;$('#uQ2').onkeydown=e=>{if(e.key==='Enter')gq()}}
  on('#uMeet',()=>{sheet(`<div class="kk">встреча</div><div class="h2" style="margin-top:6px">Когда увидитесь?</div><div class="sub" style="margin-top:8px">Видно вам обоим. Малыш напомнит накануне.</div>
   <label class="field" style="margin-top:14px"><span class="lbl">Дата</span><input id="meetD" type="date" value="${esc(S.ldr.meet||'')}"></label><button class="btn dark" id="meetOk" style="margin-top:12px">Сохранить</button>${S.ldr.meet?'<button class="btn ghost" id="meetDel">Убрать дату</button>':''}`);
   $('#meetOk').onclick=()=>{LDR.setMeet($('#meetD').value);closeSheet();render()};const dl=$('#meetDel');if(dl)dl.onclick=()=>{LDR.setMeet('');closeSheet();render()}});
  on('#uFire',openCare);
  on('#uPeace',openPeace);on('#uYear',openStory);
  on('#uNoteB',openNote);
  on('#uMiss',()=>{MECH.on('hug');tab('home');setTimeout(()=>{if(M.room===0&&M.mode==='idle')goVisit();toast(`${S.pet.name||'Малыш'} полетел с поцелуем`,'#FF8AB8')},350)});
  on('#uLoc',()=>{if(GEO.G.mode==='off'&&!S.permGeo2){S.permGeo2=1;PERM.askGeo(true)}else openLoc()});
  on('#uPh',()=>{phFor=null;$('#upMom').click()});
  const mic=$('#uMic');let recT=0;
  const recOn=async e=>{e.preventDefault();recT=Date.now();try{await MEDIA.recStart();mic.classList.add('rec');mic.querySelector('span').textContent='Говори…'}catch(err){toast(err.message||'Нет доступа к микрофону')}};
  const recOff=async()=>{if(!MEDIA.recording()){if(recT&&Date.now()-recT<400)toast('Удерживай, пока говоришь');recT=0;return}mic.classList.remove('rec');mic.querySelector('span').textContent='Голос';const r=await MEDIA.recStop();if(!r||r.dur<.7){toast('Удерживай, пока говоришь');return}
   try{await MEDIA.send('voice',{mime:r.mime,dur:r.dur},r.blob);toast(`${S.pet.name||'Малыш'} понёс голосовое`,'#B89BFF');tab('home');setTimeout(()=>{if(M.room===0&&M.mode==='idle')goVisit()},400)}catch(err){toast('Не отправилось')}};
  mic.onpointerdown=recOn;mic.onpointerup=recOff;mic.onpointerleave=recOff;mic.oncontextmenu=e=>e.preventDefault();
  on('#uRestore',()=>{if(MECH.restore())render()});
  renderFeed();
 }
 if(VIEW==='her'){
  $$('.qt').forEach(b=>b.onclick=async()=>{try{await navigator.clipboard.writeText(b.dataset.v);toast('Скопировано')}catch(e){}b.classList.add('hit');setTimeout(()=>b.classList.remove('hit'),500)});
  const ag=$('#uAskGo');if(ag){ag.onclick=()=>ask($('#uAsk').value);$('#uAsk').onkeydown=e=>{if(e.key==='Enter')ask(e.target.value)};$$('.ai2 .chips button').forEach(b=>b.onclick=()=>ask(b.textContent))}
 }
 if(VIEW==='me'){$$('.dt.ed').forEach(b=>b.onclick=()=>openCard('me',b.dataset.g));on('#uCyc',openCycle)}
}
/* ---------- настроение одним нажатием (с главного) ---------- */
function openMood(){const mt=LDR.moodToday();sheet(`<div class="kk">настроение</div><div class="h2" style="margin-top:6px">Как ты сегодня?</div><div class="sub" style="margin-top:8px">${esc(S.pair.pname||Pn())} увидит и поймёт, как быть рядом.</div>
 <div class="mrow2 wrap" style="margin-top:14px">${LDR.MOODS.map(([k,n,c])=>`<button data-m="${k}" class="${mt.me===k?'on':''}" style="--c:${c}"><i></i>${n.replace('{a}',S.me.g==='f'?'а':'')}</button>`).join('')}</div>`);
 $$('#uSheet .mrow2 button').forEach(b=>b.onclick=()=>{LDR.setMood(b.dataset.m);closeSheet();toast('Отметил'+(S.me.g==='f'?'а':''));KIN.refresh();if(window.TAB==='us')render()})}
/* ---------- записка ---------- */
function openNote(){sheet(`<div class="kk">записка</div><div class="h2" style="margin-top:6px">${esc(S.pet.name||'Малыш')} отнесёт ${Pd()}</div>
 <div class="inp" style="margin-top:14px"><input id="nI" maxlength="120" placeholder="Скучаю. Позвони, как проснёшься"><button class="arr" id="nGo">${ic('arrow-up')}</button></div>
 <div class="tpl">${['Скучаю','Думаю о тебе','Ты самая лучшая','Позвони, как сможешь'].map(t=>`<button>${t}</button>`).join('')}</div>`);
 const go2=v=>{v=(v||'').trim();if(!v)return;MECH.note(v);closeSheet();toast(`${S.pet.name||'Малыш'} понёс записку`,'#B89BFF');render()};
 $('#nGo').onclick=()=>go2($('#nI').value);$('#nI').onkeydown=e=>{if(e.key==='Enter')go2(e.target.value)};
 $$('#uSheet .tpl button').forEach(b=>b.onclick=()=>go2(b.textContent));setTimeout(()=>$('#nI').focus(),300)}
/* ---------- пригласить / войти по приглашению ---------- */
async function openInvite(){const pw=g()?'его':'её';
 if(!CLOUD.on){sheet(`<div class="kk">пара</div><div class="h2" style="margin-top:6px">${S.pair.linked?'Вы соединены':'Позови '+pw}</div>
  <div class="code" style="margin:16px 0 12px"><div><div class="k">Твой код</div><div class="v">${S.pair.code}</div></div><button class="cp" id="uCp">${ic('share-2','sm')}</button></div>
  ${S.pair.linked?'':`<button class="btn dark" id="uDemoL">Соединить с демо-половинкой</button><div class="c" style="margin-top:8px;text-align:center">Демо: сервер не подключён, половинка изображается на этом телефоне.</div>`}`);
  $('#uCp').onclick=()=>shareText(`Давай растить малыша вместе в SofLuv. Мой код: ${S.pair.code}`);const dl=$('#uDemoL');if(dl)dl.onclick=()=>{closeSheet();demoLink()};return}
 sheet(`<div class="kk">пара</div><div class="h2" style="margin-top:6px">${S.pair.linked?'Приглашение':'Позови '+pw}</div>
  <div class="sub" style="margin-top:8px">${S.pair.linked?'Нужно, если ' +P()+' войдёт с нового телефона.':`${P()==='она'?'Пусть откроет':'Пусть откроет'} ссылку или наведёт камеру на код — и малыш станет общим.`}</div>
  <div class="qr" id="qr2">${SK(1,180)}</div>
  <button class="code" id="invCode" style="width:100%;margin-bottom:10px;text-align:left"><div><div class="k">Код приглашения · нажми, чтобы скопировать</div><div class="v" id="invCv">…</div></div>${ic('copy','sm')}</button>
  <button class="btn dark" id="invSh">${ic('share-2')}Отправить ссылку</button>
  <div class="fine2">${ic('lock','sm')}<span>В ссылке — секрет пары. Отправь лично ${Pd()}.</span></div>`);
 let sec=await SEC.secret(),cp=CLOUD.couple();
 if(!cp||!sec){try{await CLOUD.ensureCouple()}catch(e){$('#qr2').innerHTML=`<div class="c" style="padding:12px;text-align:center">Не получилось: ${esc(String(e&&e.message||e))}</div>`;return}sec=await SEC.secret();cp=CLOUD.couple()}
 if(!cp||!sec){$('#qr2').innerHTML=`<div class="c" style="padding:12px;text-align:center">Пара не найдена. Закрой и открой приложение.</div>`;return}
 const link=CLOUD.inviteLink(cp.code,sec);
 try{const q=qrcode(0,'M');q.addData(link);q.make();$('#qr2').innerHTML=q.createSvgTag({cellSize:4,margin:0,scalable:true})}catch(e){$('#qr2').innerHTML=''}
 const full=cp.code+sec;$('#invCv').textContent=cp.code.slice(0,4)+'-'+cp.code.slice(4)+' · ••••';
 $('#invCode').onclick=async()=>{try{await navigator.clipboard.writeText(full);toast('Код скопирован — вставь его половинке в «У меня есть приглашение»')}catch(e){}};
 $('#invSh').onclick=()=>shareText(`Давай растить малыша вместе в SofLuv. Открой ссылку: ${link}`,link)}
function openJoin(){if(!CLOUD.on)return openInvite();
 sheet(`<div class="kk">пара</div><div class="h2" style="margin-top:6px">Приглашение</div>
  <div class="sub" style="margin-top:8px">Вставь ссылку от половинки. Твой малыш станет общим — тем, что у ${g()?'него':'неё'}.</div>
  <label class="field" style="margin-top:14px"><input id="jI" autocapitalize="characters" autocomplete="off" placeholder="Ссылка или код приглашения"></label>
  <button class="btn dark" id="jGo" style="margin-top:12px">Соединить</button>`);
 $('#jGo').onclick=async()=>{const inv=CLOUD.parseInvite($('#jI').value);if(!inv){toast('Это не похоже на приглашение');return}const b=$('#jGo');b.disabled=true;b.textContent='Соединяем…';
  try{localStorage.setItem('sofluv-inv','#j='+inv.code+'.'+inv.secret)}catch(e){}await CLOUD.ensureCouple();closeSheet();
  if(S.pair.linked){M.v0-=.6;impulse3(.5,.8);const st=nextStage();if(st!=='home'){tab('home');setStage(st)}else render()}else{b.disabled=false;b.textContent='Соединить'}}}
async function shareText(t,l){try{if(navigator.share)await navigator.share({text:t});else{await navigator.clipboard.writeText(l||t);toast('Скопировано')}}catch(e){}}
/* демо-половинка: ответы теста, имя и заполненная карточка — чтобы было видно, как всё работает вдвоём */
function demoLink(){const f=S.me.g!=='f';const r=a=>a[Math.floor(Math.random()*a.length)];const els=['water','fire','air','earth'];
 S.pair.linked=true;S.pair.pg=f?'f':'m';S.pair.pname=S.pair.pname||(f?'Алина':'Даниил');S.pair.partner='LUV·DEMO';
 S.pair.ans={el:r(els.filter(x=>x!==S.ans.el)),anim:r(['cat','dog','bird','otter']),temp:r(['calm','lively']),elP:Math.random()<.6?S.ans.el:r(els),face:r([0,1,2])};
 const card=f?{bday:'14 апреля',city:'Москва',love:'Время вместе, Прикосновения',helps:'обнять и просто послушать',avoid:'не спорить, пока я злюсь',calm:'ванна и сериал',food:'том ям',sweet:'фисташковый макарон',drink:'раф на кокосовом',flowers:'пионы, не красные розы',perfume:'Molecule 01',game:'Sims 4',brand:'COS, Zara',music:'Земфира',movie:'Гордость и предубеждение',color:'лавандовый',wish:'плёночный фотик',trip:'Япония весной',ring:'16,5',shoes:'37',clothes:'S / 42',dislike:'орехи, громкие места'}
  :{bday:'2 ноября',city:'Алматы',love:'Слова, Время вместе',helps:'побыть одному, потом обнять',avoid:'не допрашивать',calm:'спортзал, музыка',food:'бургеры',sweet:'чизкейк',drink:'американо',car:'Porsche 911',team:'Реал Мадрид',game:'CS2',brand:'Nike, Stone Island',music:'Скриптонит',movie:'Интерстеллар',color:'чёрный',wish:'наушники AirPods Max',trip:'Токио',shoes:'43',clothes:'L / 50',dislike:'лук, опоздания'};
 setCard('her',card);save();M.v0-=.6;impulse3(.5,.8);
 LDR.incoming({type:'mood',v:r(['tired','great','sad','ok'])});LDR.incoming({type:'q2',a:f?'Проснуться у тебя и никуда не спешить':'Завтрак в постель и долгая прогулка',qid:0});
 toast(`${S.pet.name||'Малыш'} взял частичку от ${S.pair.pname}`,css(LK.b));if(S.pet.prop&&S.pet.prop.me&&!S.pet.final)NAME.demoHer();render()}
let phFor=null;
$('#upPh').onchange=e=>{const f=e.target.files[0];if(!f||!phFor)return;const img=new Image();img.onload=()=>{const c=document.createElement('canvas');const s=200/Math.min(img.width,img.height);c.width=c.height=200;
 const x=c.getContext('2d');x.drawImage(img,(200-img.width*s)/2,(200-img.height*s)/2,img.width*s,img.height*s);phFor.photo=c.toDataURL('image/jpeg',.75);sv();render();URL.revokeObjectURL(img.src)};img.src=URL.createObjectURL(f);e.target.value=''};

/* ---------- локация: радар без карты ---------- */
function locCard(){const v=GEO.view();const pn=S.pair.pname||Pn();
 if(v.mode==='off')return`<div class="kk">где вы</div><div class="big">Локация</div><div class="s">Включи — и вы будете видеть, кто где. Зашифровано</div>`;
 const rd=v.dist?`<div class="radar"><i class="me"></i><i class="her" style="transform:rotate(${v.bear}rad) translateY(-${Math.min(30,8+Math.log10(Math.max(v.meters,10))*6)}px)"></i></div>`:`<div class="radar"><i class="me"></i></div>`;
 const st=v.pOff===undefined?(CLOUD.on?`${pn} ещё не делится`:'появится у пары с сервером'):v.pPaused?`${pn} на паузе`:v.pOff?`${pn} не делится`:`${v.pPlace?(g()?'он ':'она ')+placeWord(v.pPlace):''}${v.dist?(v.pPlace?' · ':'')+v.dist:''}`;
 return`<div class="kk">где ${g()?'он':'она'}</div>${rd}<div class="big sm">${esc(st||'…')}</div><div class="s">${v.pAgo?'обновлено '+v.pAgo:v.paused?'ты на паузе':'ты делишься'}</div>`}
const placeWord=p=>({'Дом':'дома','Работа':'на работе','Учёба':'на учёбе','Зал':'в зале'}[p]||'· '+p);
function openLoc(){const v=GEO.view();const G=GEO.G;const off=G.mode==='off';
 sheet(`<div class="kk">локация</div><div class="h2" style="margin-top:6px">Где вы</div>
  <div class="sub" style="margin-top:8px">${off?`Включи — и ${P()} будет видеть, где ты и сколько между вами. Место шифруется на телефоне, сервер видит только шифр.`:`Точное место, зашифровано. ${Pn()} видит, сколько минут назад обновилось.`}</div>
  ${off?`<button class="btn dark" id="locOn" style="margin-top:16px">Включить</button>`:`
  <div class="kk" style="margin:16px 0 6px">мои места</div><div class="places">${['Дом','Работа','Учёба','Зал'].map(n=>`<button data-p="${n}" class="${G.places.some(p=>p.n===n)?'on':''}">${n}</button>`).join('')}</div>
  <div class="c" style="margin-top:6px">Нажми, когда ты там, — ${P()} будет видеть «дома», а не цифры.</div>
  <div class="kk" style="margin:16px 0 6px">пауза</div><div class="places"><button data-z="3600000">На час</button><button data-z="morning">До утра</button>${v.paused?'<button data-z="0" class="on">Снять паузу</button>':''}</div>
  <button class="btn soft" style="margin-top:18px" id="locOk">Готово</button><button class="btn ghost" id="locOff">Выключить</button>`}`);
 const lo=$('#locOn');if(lo)lo.onclick=async()=>{if(!navigator.geolocation){toast('Геолокация недоступна');return}await GEO.setMode('exact');openLoc();render()};
 const lf=$('#locOff');if(lf)lf.onclick=async()=>{await GEO.setMode('off');closeSheet();render()};
 $$('#uSheet [data-p]').forEach(b=>b.onclick=()=>{if(GEO.addPlace(b.dataset.p)){toast(`Отмечено: ${b.dataset.p}`);openLoc()}else toast('Сначала дай доступ к локации')});
 $$('#uSheet [data-z]').forEach(b=>b.onclick=()=>{const z=b.dataset.z;let ms=+z;if(z==='morning'){const d=new Date();d.setDate(d.getDate()+(d.getHours()>=8?1:0));d.setHours(8,0,0,0);ms=d-Date.now()}GEO.setPause(ms);openLoc();render()});
 const ok=$('#locOk');if(ok)ok.onclick=()=>{closeSheet();render()}}
/* ---------- цикл ---------- */
function ring(i){const R=26,L=2*Math.PI*R;const segs=[['period',0,i.per],['foll',i.per,i.len-15],['ovu',i.len-15,i.len-12],['calm',i.len-12,i.len-5],['pms',i.len-5,i.len]];
 return`<svg viewBox="0 0 64 64" class="cring">${segs.map(([k,a,b])=>`<circle cx="32" cy="32" r="${R}" fill="none" stroke="${CYC.PH[k].c}" stroke-opacity=".9" stroke-width="7" stroke-dasharray="${Math.max(0,(b-a)/i.len*L-1.5)} ${L}" stroke-dashoffset="${-a/i.len*L}" transform="rotate(-90 32 32)"/>`).join('')}
 <circle cx="${32+R*Math.sin((i.day-.5)/i.len*2*Math.PI)}" cy="${32-R*Math.cos((i.day-.5)/i.len*2*Math.PI)}" r="5.5" fill="#fff" stroke="#121117" stroke-width="2"/><text x="32" y="37" text-anchor="middle">${i.day}</text></svg>`}
function cycleCard(){const i=CYC.info();const sh={none:'ничего',phase:'только фазу',full:'всё'}[CYC.C.share];
 if(!i)return`<div class="ugap"></div><button class="ucard cycC" id="uCyc" style="width:100%;text-align:left"><div class="kk">цикл · видишь только ты</div><div class="big2">Отметь начало месячных</div><div class="c">Малыш подскажет, когда беречь себя, а ${Pd()} — как быть рядом. Что видит ${P()}, решаешь ты.</div></button>`;
 const p=CYC.PH[i.ph];
 return`<div class="ugap"></div><button class="ucard cycC" id="uCyc" style="width:100%;text-align:left"><div class="cw">${ring(i)}<div><div class="kk">цикл · день ${i.day} из ${i.len}</div><div class="big2" style="color:${p.c}">${p.n}</div><div class="c">${i.ph==='period'?`ещё ~${Math.max(0,i.per-i.day+1)} дн.`:`следующие ~${CYC.fmt(i.next)}, через ${i.inDays} дн.`} · ${P()} видит ${sh}</div></div></div><div class="ct">${p.me}</div></button>`}
function herCycle(){const h=CYC.her();if(!h)return'';const p=CYC.PH[h.ph];const nm=S.pair.pname||'Она';
 return`<div class="ucard cycC him"><div class="cw">${h.full?ring(h):`<div class="dot" style="background:${p.c}"></div>`}<div><div class="kk">${esc(nm)} сейчас</div><div class="big2" style="color:${p.c}">${p.n}</div>${h.full?`<div class="c">день ${h.day} · следующие ~${CYC.fmt(h.next)}</div>`:''}</div></div><div class="ct">${p.him}</div></div><div class="ugap"></div>`}
function openCycle(){const C=CYC.C;const i=CYC.info();
 sheet(`<div class="kk">цикл</div><div class="h2" style="margin-top:6px">${i?'Твой цикл':'Начало месячных'}</div>
  <button class="btn dark" id="cyNow" style="margin-top:14px">Начались сегодня</button>
  <label class="field" style="margin-top:10px"><span class="lbl">Или выбери дату начала</span><input id="cyD" type="date" value="${C.start||''}"></label>
  <div class="ff" style="margin-top:10px"><label class="field"><span class="lbl">Длина цикла, дней</span><input id="cyL" inputmode="numeric" value="${C.len}"></label><label class="field"><span class="lbl">Месячные, дней</span><input id="cyP" inputmode="numeric" value="${C.per}"></label></div>
  <div class="kk" style="margin:16px 0 6px">что видит ${P()}</div>
  <div class="segx">${[['none','Ничего'],['phase','Только фазу'],['full','Всё']].map(([k,n])=>`<button data-s="${k}" class="${C.share===k?'on':''}">${n}</button>`).join('')}</div>
  <div class="c" style="margin-top:8px">«Только фазу» — ${P()} видит, например, «перед месячными» и подсказку, как быть рядом. Без дат. Всё зашифровано.</div>
  <button class="btn soft" id="cyOk" style="margin-top:14px">Сохранить</button>
  <div class="c" style="margin-top:10px;text-align:center">Это прогноз по твоим датам, не медицинский совет и не контрацепция. Длина цикла уточняется сама с каждым разом.</div>`);
 let shr=C.share;$$('#uSheet .segx button').forEach(b=>b.onclick=()=>{shr=b.dataset.s;$$('#uSheet .segx button').forEach(x=>x.classList.toggle('on',x===b))});
 const cfg=()=>({len:Math.min(45,Math.max(20,+$('#cyL').value||28)),per:Math.min(10,Math.max(2,+$('#cyP').value||5)),share:shr});
 $('#cyNow').onclick=()=>{CYC.setCfg(cfg());CYC.started();closeSheet();render();toast('Отмечено. Береги себя','#FF8AB8')};
 $('#cyOk').onclick=()=>{const d=$('#cyD').value;CYC.setCfg(cfg());if(d&&d!==C.start)CYC.started(d);closeSheet();render()}}
/* ---------- мир после ссоры: коротко и по делу ---------- */
function openPeace(){const pn=S.pair.pname||Pn();const P=S.ldr.peace;
 const T=[`Я не хочу ссориться. Ты мне важн${g()?'ен':'а'}.`,'Давай договорим, когда оба остынем.',`Прости, я был${S.me.g==='f'?'а':''} резк${S.me.g==='f'?'ой':'им'}.`,'Мне было обидно, но я рядом.'];
 sheet(`<div class="kk">если поссорились</div><div class="h2" style="margin-top:6px">Сначала — пауза</div>
  <div class="steps"><div><b>1</b><span>Возьмите 20 минут. Пока сердце колотится, слова выходят острее, чем вы думаете.</span></div>
  <div><b>2</b><span>Говори о себе: «мне было обидно, когда…», а не «ты всегда…».</span></div>
  <div><b>3</b><span>Один тёплый шаг первым — не проигрыш. Малыш отнесёт ${g()?'ему':'ей'}:</span></div></div>
  <div class="tpl">${T.map(t=>`<button>${esc(t)}</button>`).join('')}</div>
  <button class="btn dark" id="pzOk" style="margin-top:14px">${P.her&&!P.done?'Мир':'Предложить мир'}</button>
  <div class="c" style="margin-top:8px;text-align:center">${esc(pet())} обнимет вас, когда «мир» нажмёте оба</div>`);
 $$('#uSheet .tpl button').forEach(b=>b.onclick=()=>{MEDIA.send('text',{t:b.textContent});toast(`${pet()} понёс: «${b.textContent.slice(0,28)}…»`,'#B89BFF');b.classList.add('sent')});
 $('#pzOk').onclick=()=>{LDR.peace();closeSheet();render();if(!LDR.fighting())return;toast('Ты сделал'+(S.me.g==='f'?'а':'')+' шаг. Это смело','#8FD3FF')}}
const pet=()=>S.pet.name||'Малыш';
/* ---------- лента: записки, голосовые, фото ---------- */
async function renderFeed(){let items=[];try{items=await MEDIA.list()}catch(e){}const pn=S.pair.pname||Pn();window.__feed=items;
 {const n=items.filter(i=>i.who!=='me'&&Date.now()-i.ts<864e5).length;const lv=$('.lr[data-k="feed"] .lv');if(lv)lv.innerHTML=n?`<b class="badge">${n}</b>`:''}
 if(!items.some(i=>i.kind==='text'||i.kind==='voice')){const tx=$('#uFeedT');if(tx)tx.innerHTML=`<div class="c" style="padding:4px 0 8px">Записок пока нет</div>`}
 const tx=$('#uFeedT');if(tx&&items.some(i=>i.kind==='text'||i.kind==='voice'))tx.innerHTML=items.filter(i=>i.kind==='text'||i.kind==='voice').slice(0,4).map((it,k)=>`<button class="nt ${it.kind}" data-i="${k}"><div class="tx">${it.kind==='voice'?`${I.play} Голосовое · ${(it.body&&it.body.dur)||''} с`:esc(it.body&&it.body.t||'')}</div><small>${it.who==='me'?'ты':esc(pn)} · ${when(it.ts)}</small></button>`).join('');
 const tl=items.filter(i=>i.kind==='text'||i.kind==='voice').slice(0,4);$$('#uFeedT .nt.voice').forEach(b=>b.onclick=()=>MEDIA.play(tl[+b.dataset.i]));
 const ph=items.filter(i=>i.kind==='photo');const mg=$('#uMom');if(mg){mg.innerHTML=ph.length?ph.slice(0,9).map((p,k)=>`<button class="mt" data-i="${k}" style="background-image:url(${p.body&&p.body.thumb||''})"><small>${p.who==='me'?'ты':esc(pn)}</small></button>`).join(''):`<div class="c" style="grid-column:1/-1;padding:2px 0 8px">Фото пока нет</div>`;
  $$('#uMom .mt').forEach(b=>b.onclick=()=>MEDIA.view(ph[+b.dataset.i]))}}
function openSecret(){SEC.secret().then(s=>{sheet(`<div class="kk">безопасность</div><div class="h2" style="margin-top:6px">Секрет пары</div>
 <div class="sub" style="margin-top:8px">Только он открывает ваши записки, фото и место. На новом телефоне войди по почте и введи его. Никому не показывай.</div>
 <div class="secret" id="secV">${s?'•••• •••• •••• •••• •••• •••• •••• ••••':'нет на этом телефоне'}</div>
 ${s?'<button class="btn soft" id="secShow">Показать</button>':''}<button class="btn dark" style="margin-top:10px" id="secOk">Готово</button>`);
 const sh=$('#secShow');if(sh)sh.onclick=()=>{$('#secV').textContent=SEC.fmtSecret(s);sh.remove()};$('#secOk').onclick=closeSheet})}
$('#upMom').onchange=async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;try{toast('Шифруем и отправляем…');const p=await MEDIA.photo(f);await MEDIA.send('photo',{mime:p.mime,w:p.w,h:p.h,thumb:p.thumb},p.blob);toast(`${S.pet.name||'Малыш'} понёс фото`,'#B89BFF');render();if(window.TAB==='home')setTimeout(()=>{if(M.room===0&&M.mode==='idle')goVisit()},500)}catch(err){toast('Не получилось отправить фото')}};

/* шит */
function sheet(html){const s=$('#uSheet');s.querySelector('.pn').innerHTML='<div class="grab"></div>'+html;typo(s);s.classList.add('on');s.querySelector('.sc').onclick=closeSheet;}
function closeSheet(){$('#uSheet').classList.remove('on');document.activeElement&&document.activeElement.blur()}
function openCard(w,grp){const c=D2.cards[w];const mine=w==='me';const rows=fieldsFor(w).filter(f=>!grp||f[3]===grp);const gname=(FG.find(x=>x[0]===grp)||[0,''])[1];
 sheet(`<div class="kk">${mine?'о себе':Pg()+' карточка'}</div><div class="h2" style="margin-top:6px">${gname||'Карточка'}</div>
  ${grp==='hard'?`<div class="sub" style="margin-top:8px">Это самое важное в отношениях на расстоянии. ${Pn()} будет знать, как быть рядом, когда тебе плохо.</div>`:''}
  ${!mine&&grp==='base'?`<label class="field" style="margin-top:14px"><span class="lbl">Как ${g()?'его':'её'} зовут</span><input id="uPName" value="${esc(S.pair.pname||'')}" placeholder="${g()?'Даниил':'Алина'}"></label>`:''}
  <div class="ff">${rows.map(f=>f[0]==='love'?`<div class="w2"><div class="lbl2">${f[1]}</div><div class="lv">${LOVE.map(x=>`<button data-l="${x}" class="${(c.love||'').split(', ').includes(x)?'on':''}">${x}</button>`).join('')}</div></div>`
   :`<label class="field ${f[4]?'w2':''}"><span class="lbl">${f[1]}</span><input data-k="${f[0]}" value="${esc(c[f[0]])}" placeholder="${f[2]}"></label>`).join('')}</div>
  <button class="btn dark" id="uCardOk" style="margin-top:16px">Сохранить</button>`);
 $$('#uSheet .lv button').forEach(b=>b.onclick=()=>b.classList.toggle('on'));
 $('#uCardOk').onclick=()=>{$$('#uSheet input[data-k]').forEach(i=>c[i.dataset.k]=i.value.trim());const lv=$$('#uSheet .lv button.on').map(b=>b.dataset.l);if($('#uSheet .lv'))c.love=lv.join(', ');
  const pn=$('#uPName');if(pn){S.pair.pname=pn.value.trim();save()}sv();if(mine){CLOUD.saveCard(c);MECH.on('answer')}closeSheet();render()};}
function openCare(){const X=MECH.info();sheet(`<div class="kk">как растёт малыш</div><div class="h2" style="margin-top:6px">Забота — это валюта</div>
 <div class="rules">
  <div><b>Покормить</b><span>+2 ✦ · до 2 раз в день</span></div><div><b>Уложить и разбудить</b><span>+1 ✦ каждое</span></div>
  <div><b>Обнять</b><span>+1 ✦ · до 3 раз</span></div><div><b>Записка</b><span>+2 ✦ · малыш отнесёт</span></div><div><b>Сбылась мечта</b><span>+3 ✦</span></div>
  <div><b>Серия</b><span>день засчитан, когда позаботились <i>оба</i> · бонус до +5 ✦</span></div></div>
 <div class="sub" style="margin-top:12px">Забота копит связь — от неё малыш растёт: ${MECH.STAGES.map(s=>s[1]).join(' → ')}. Сейчас: <b>${X.name}</b>. Искорки тратятся на вещи для малыша — каждая подписана, от кого она.</div>
 <button class="btn soft" style="margin-top:16px" id="uCareOk">Понятно</button>`);$('#uCareOk').onclick=closeSheet;}
function openAnn(){const A=anniv();sheet(`<div style="display:flex;flex-direction:column;align-items:center;text-align:center;padding:10px 0 4px">
 <div style="width:120px;height:120px;border-radius:60px;background:radial-gradient(circle at 35% 30%,#fff,${EL[S.ans.el].a} 40%,${EL[S.ans.elP].b});filter:blur(.5px);box-shadow:0 20px 50px -10px ${EL[S.ans.elP].b};position:relative;animation:mb 3s ease-in-out infinite"><div style="position:absolute;inset:0;display:grid;place-items:center;font-size:13px;font-weight:600;color:#fff;letter-spacing:.04em">${A.days} дн.</div></div>
 <div class="h2" style="margin-top:22px">Подарок от малыша</div><div class="sub" style="margin-top:8px;max-width:300px">${fmt(A.date)} ${esc(S.pet.name||'малыш')} откроет его вам обоим. Внутри — то, что он копил весь год: ваши мечты, фото и одна новая вещь для комнаты.</div>
 <button class="btn soft" style="margin-top:18px" id="uAnnOk">Жду</button></div>`);$('#uAnnOk').onclick=closeSheet;}

/* помощник: собирает идеи из карточек и стихий */
function ask(q){q=(q||'').trim();if(!q)q='Свидание на выходных';const out=$('#uAns');const orb=$('#uOrb');orb.classList.add('think');out.innerHTML='<div class="idea" style="color:var(--mute)">думаю…</div>';
 setTimeout(()=>{orb.classList.remove('think');out.innerHTML=ideas(q).map((it,i)=>it.sur?`<div class="idea sur" style="animation-delay:${i*.15}s"><div class="bl">${it.t}</div><div class="lk">сюрприз · нажми, если ты готовишь</div></div>`
  :`<div class="idea" style="animation-delay:${i*.15}s">${it.t}${it.src?`<br><span class="src">${it.src}</span>`:''}</div>`).join('');
  $$('.idea.sur').forEach(x=>x.onclick=()=>x.classList.add('open'))},1100);}
function ideas(q){const h=D2.cards.her,me=D2.cards.me;const ep=S.ans.elP;const lq=q.toLowerCase();const r=[];
 const place={water:'набережную или крытый бассейн на закате',fire:'ужин при свечах на террасе',air:'смотровую площадку, где ветер и весь город',earth:'ботанический сад или поход по тропе в горах'}[ep];
 const gift=lq.includes('подар');const home=lq.includes('дом')||lq.includes('уют');
 if(gift){
  if(h.wish)r.push({t:`<b>${esc(h.wish)}</b> — ${P()} сам${g()?'':'а'} хотел${g()?'':'а'} это. Подари не в праздник, а в обычный вторник.`,src:`из ${Pg()} карточки`});
  if(h.flowers)r.push({t:`Букет из <b>${esc(h.flowers)}</b> — но не в руки, а пусть ждёт дома с запиской от малыша.`,src:`из ${Pg()} карточки`});
  else r.push({t:`Цветы, которые ${P()} ещё не называл${g()?'':'а'} — спроси невзначай, что ${Pd()} нравится больше всего.`,src:'не хватает данных'});
  if(h.ring)r.push({t:`Тонкое кольцо, размер <b>${esc(h.ring)}</b> — без повода, просто «увидел и подумал о тебе».`,src:`размер из карточки`});
 }else if(home){
  r.push({t:`Вечер в ${{water:'ванне с пеной и плейлистом дождя',fire:'свечах и с пледом',air:'открытом окне, с чаем и звёздами',earth:'пледе на полу, с настольной игрой'}[ep]} — это ${Pg()} стихия.`,src:'по стихии ядра'});
  if(h.food)r.push({t:`Приготовить вместе <b>${esc(h.food)}</b>. Продукты закажи заранее, чтобы было сюрпризом.`,src:`из ${Pg()} карточки`});
 }else{
  r.push({t:`Сходить на ${place} — это ${Pg()} стихия.`,src:'по стихии ядра'});
  if(h.food)r.push({t:`Закончить вечер там, где готовят <b>${esc(h.food)}</b>.`,src:`из ${Pg()} карточки`});
  else r.push({t:`Узнай невзначай ${Pg()} любимую еду — малыш тоже спросит.`,src:'не хватает данных'});
 }
 if(h.allergy&&!/нет/i.test(h.allergy))r.push({t:`Помни: аллергия на <b>${esc(h.allergy)}</b>.`,src:'важно'});
 const dr=D2.dreams.find(d=>!d.done);if(dr)r.push({t:`Отметить одну из мечт: <b>${esc(dr.t)}</b>.`,src:'из ваших мечт'});
 r.push({sur:1,t:`Записка внутри малыша: он «передаст» её, когда ${P()} покормит его утром.`});
 return r.slice(0,4)}

/* итоги года — история */
function openStory(){const dn=daysTogether();const done=D2.dreams.filter(d=>d.done);const e=EL[S.ans.el],ep=EL[S.ans.elP];
 const sl=[{k:`${new Date().getFullYear()} · вы`,n:dn,t:`${plural(dn,'день','дня','дней')} вместе. Каждый из них малыш помнит.`,c:[e.b,ep.b]},
  {k:'мечты',n:done.length,t:done.length?`Сбылось: ${esc(done[0].t.toLowerCase())}${done.length>1?' и ещё '+(done.length-1):''}.`:'Ещё впереди. Отметьте первую.',c:['#FF6FD8','#6F7BFF']},
  {k:'малыш',n:Math.max(1,Math.floor((Date.now()-(S.pet.born||Date.now()))/864e5)+1),t:`${esc(S.pet.name||'Малыш')} — ${e.n.toLowerCase()} снаружи, ${ep.n.toLowerCase()} внутри. Он из вас двоих.`,c:[e.a,e.b]},
  {k:'дальше',n:anniv().days,t:`дней до годовщины. Там вас ждёт подарок.`,c:['#FFB36B','#FF6F9C']}];
 let i=0;const st=$('#story');
 const draw=()=>{const s=sl[i];st.innerHTML=`<div class="sbg"><i style="background:radial-gradient(circle,${s.c[0]},${s.c[1]} 55%,transparent 70%)"></i></div>
  <div class="bars">${sl.map((_,k)=>`<i class="${k<i?'d':k===i?'on':''}"><b></b></i>`).join('')}</div><button class="cls" id="sCls">${I.x}</button>
  <div class="sl"><div class="sk">${s.k}</div><div class="sn">${s.n}</div><div class="st">${s.t}</div></div>`;
  $('#sCls').onclick=ev=>{ev.stopPropagation();close()}};
 const next=()=>{clearInterval(st.iv);st.iv=setInterval(next,4500);i++;if(i>=sl.length)close();else draw()};
 const close=()=>{st.classList.remove('on');clearInterval(st.iv)};
 draw();st.classList.add('on');st.onclick=next;clearInterval(st.iv);st.iv=setInterval(next,4500);}
function reset(){D2={dreams:[],cards:{me:{},her:{}},seen:false};try{localStorage.removeItem(UK)}catch(e){}}
function setCard(w,c){D2.cards[w]=Object.assign({},c);sv();if(VIEW!=='pair'&&window.TAB==='us')render()}
function answer(k,v){D2.cards.me[k]=v;sv();CLOUD.saveCard(D2.cards.me)}
return{render,reset,sheet,close:closeSheet,go,cards:()=>D2.cards,setCard,answer,fields:()=>fieldsFor('me'),demoLink,openInvite,openJoin,openMood};})();
window.US=US;
