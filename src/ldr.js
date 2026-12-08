/* =====================================================================
   SofLuv · пара на расстоянии: то, что держит вместе, когда вы в разных городах.
   — «Сейчас у неё»: её время, погода, расстояние между вами.
   — Как ты сегодня: одно нажатие в день. Партнёр видит и получает подсказку, как быть рядом.
   — Вопрос дня на двоих: ответ партнёра открывается только после твоего.
   — До встречи: обратный отсчёт.
   — Если поссорились: пауза, слова без обвинений, кнопка «мир». Малыш грустит, пока мир не нажмут оба.
   Всё это — зашифрованные записки типа answer: сервер видит только «что-то было», не что именно.
   ===================================================================== */
const LDR=(()=>{
if(!S.ldr)S.ldr={mood:{},q2:{},meet:'',peace:{}};
const D=S.ldr;
const dayKey=()=>{const d=new Date();return new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const f=()=>S.me.g!=='f';                 // партнёр — она?
/* ---------- настроение ---------- */
const MOODS=[['great','Отлично','#FFB020'],['ok','Нормально','#7BC6FF'],['tired','Устал{a}','#B9A6FF'],['sad','Грустно','#8FA3C8'],['anx','Тревожно','#FF8A8A']];
const CARE={  // одна строка, понятная любому: что сделать
 great:'{P} отлично — порадуйся вместе, расскажи что-то хорошее',
 ok:'Обычный день — короткое «думаю о тебе» сделает его лучше',
 tired:'{P} без сил — не грузи планами, просто «я рядом, отдыхай»',
 sad:'{P} грустно — не советуй, спроси: «поговорим или просто побудем?»',
 anx:'{P} тревожно — позвони и говори спокойно, по шагам'};
function setMood(v){D.mood[dayKey()]=Object.assign(D.mood[dayKey()]||{},{me:v});save();send({type:'mood',v,d:dayKey()});if(window.MECH)MECH.on('answer');
 M.exprT=v==='great'?1:v==='sad'||v==='anx'?5:4;setTimeout(()=>M.exprT=0,1600)}
const moodToday=()=>D.mood[dayKey()]||{};
/* ---------- вопрос дня на двоих ---------- */
const Q2=['Какой момент с {p} ты прокручиваешь в голове чаще всего?','Что ты сделал{a} бы в наш первый день, когда мы снова рядом?','Какая мелочь в {p} тебя трогает больше всего?',
 'Где мы будем через пять лет — опиши один обычный вечер.','Что тебе сложнее всего в расстоянии между нами?','Какая песня — про нас?','Чем ты гордишься в себе в этом месяце?',
 'Что тебе нужно от меня, когда тебе плохо, но ты не говоришь?','Какой у нас был самый смешной момент?','О чём ты мечтаешь, но редко говоришь вслух?','Что бы ты хотел{a} попробовать вместе впервые?',
 'Когда ты впервые понял{a}, что это серьёзно?','Что я делаю, отчего ты чувствуешь себя любимым?','Какой город мы выберем, если жить где угодно?','Что ты делаешь, когда скучаешь по мне?',
 'Какой привычкой {p} ты бы хотел{a} заразиться?','Какой подарок ты помнишь до сих пор — и почему?','Что для тебя «дом»?','О чём ты переживаешь последнее время?',
 'Какой у нас будет идеальный выходной после встречи?','Что ты хочешь, чтобы я знал{b} о твоём детстве?','Чему ты научил{a}ся благодаря нам?','Какое твоё самое тёплое воспоминание этой зимы?',
 'Если бы у нас был ритуал раз в неделю — какой?','Что я могу делать чаще?','Что тебя во мне удивило?','Какая наша общая мечта самая реальная прямо сейчас?','За что ты хочешь сказать мне спасибо сегодня?'];
const qid=()=>Math.floor((Date.now()-new Date().getTimezoneOffset()*6e4)/864e5)%Q2.length;
const fill=s=>s.replace(/\{p\}/g,S.pair.pname||(f()?'неё':'него')).replace(/\{P\}/g,S.pair.pname||(f()?'Ей':'Ему')).replace(/\{a\}/g,S.me.g==='f'?'а':'').replace(/\{b\}/g,f()?'а':'');
const q2Text=()=>fill(Q2[qid()]);
function answerQ2(a){const k=dayKey();D.q2[k]=Object.assign(D.q2[k]||{},{me:a,qid:qid()});save();send({type:'q2',qid:qid(),a,d:k});if(window.MECH)MECH.on('answer')}
const q2Today=()=>D.q2[dayKey()]||{};
/* ---------- до встречи ---------- */
function setMeet(d){D.meet=d||'';save();if(window.CLOUD&&CLOUD.ready())CLOUD.setMeet(D.meet)}
function meetDays(){const m=(window.CLOUD&&CLOUD.ready()&&CLOUD.couple()&&CLOUD.couple().meet)||D.meet;if(!m)return null;const d=Math.ceil((new Date(m+'T00:00:00')-new Date(new Date().toDateString()))/864e5);return d>=0?d:null}
/* ---------- мир после ссоры ---------- */
function peace(){D.peace={me:Date.now(),her:D.peace.her&&Date.now()-D.peace.her<864e5?D.peace.her:0};save();send({type:'peace'});check()}
function check(){const p=D.peace;if(p.me&&p.her&&Math.abs(p.me-p.her)<864e5&&!p.done){p.done=Date.now();save();
 if(OB.stage==='home'){toast('Мир. Вы молодцы','#8FD3FF');M.exprT=4;M.blushT=1;M.v0-=.6;if(window.LIFE)LIFE.hugged();setTimeout(()=>{M.exprT=0;M.blushT=0},2200)}}}
const fighting=()=>{const p=D.peace;return(p.me||p.her)&&!p.done&&Date.now()-Math.max(p.me||0,p.her||0)<864e5};
/* ---------- отправка и приём (зашифрованы) ---------- */
function send(box){if(window.CLOUD&&CLOUD.ready())CLOUD.sendNote('answer',box).catch(()=>{})}
function incoming(box){if(!box||!box.type)return false;if(box.type==='cycle')return window.CYC?CYC.incoming(box):false;
 if(box.type==='cyc'){SEC.decP(box.p).then(b=>{if(b&&window.CYC){CYC.incoming(b);if(window.TAB==='us'&&window.US)US.render()}});return true}const k=box.d||dayKey();
 if(box.type==='mood'){D.mood[k]=Object.assign(D.mood[k]||{},{her:box.v});save();return true}
 if(box.type==='q2'){D.q2[k]=Object.assign(D.q2[k]||{},{her:box.a,qid:box.qid});save();return true}
 if(box.type==='peace'){D.peace.her=Date.now();D.peace.done=0;save();check();return true}
 if(box.type==='locask'){D.locAsk=box.t||Date.now();save();return true}   // половинка просит включить локацию
 return false}
/* ---------- «сейчас у неё»: время, погода, расстояние ---------- */
const WXN={0:'ясно',1:'снег',2:'дождь',5:'облачно',6:'туман',7:'гроза',8:'солнце'};
const WXE={0:'',1:'',2:'',5:'',6:'',7:'',8:''};
function herNow(){const p=window.CLOUD&&CLOUD.partner&&CLOUD.partner();const o={};
 if(p&&p.tz){try{o.time=new Date().toLocaleTimeString('ru-RU',{timeZone:p.tz,hour:'2-digit',minute:'2-digit'});const mine=Intl.DateTimeFormat().resolvedOptions().timeZone;if(p.tz!==mine)o.tzDiff=true}catch(e){}}
 const w=WXR[1];if(w&&w.temp!=null){o.wx=((WXN[w.t]||'')+' '+(w.temp>0?'+':'')+Math.round(w.temp)+'°').trim();o.wxName=WXN[w.t]||''}
 if(window.GEO){const v=GEO.view();if(v.dist)o.dist=v.dist}
 return o}
/* попросить половинку включить локацию — не чаще раза в 3 часа */
function askLoc(){if(D.locAskSent&&Date.now()-D.locAskSent<3*36e5)return false;D.locAskSent=Date.now();save();send({type:'locask',t:Date.now()});return true}
const locAsked=()=>!!D.locAsk&&Date.now()-D.locAsk<864e5;
return{askLoc,locAsked,MOODS,CARE,setMood,moodToday,q2Text,answerQ2,q2Today,setMeet,meetDays,peace,fighting,incoming,herNow,fill,WXN,WXE,dayKey};})();
window.LDR=LDR;
