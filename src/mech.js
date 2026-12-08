/* =====================================================================
   SofLuv · механика пары
   Забота → искорки ✦ и связь. Связь растит малыша (стадии).
   Серия — дни, когда о малыше позаботились ОБА. Подарки и записки — партнёру.
   Без бэкенда: вторая сторона пока эмулируется (её кормление в демо).
   ===================================================================== */
const MECH=(()=>{
const tdy=()=>new Date().toDateString();
const yst=()=>new Date(Date.now()-864e5).toDateString();
if(!S.mech)S.mech={sp:3,xp:0,streak:{n:0,last:''},day:{d:'',me:{},her:{}},notes:[],gifts:[],seenStage:0};
const Mx=S.mech;
const INF=!(window.CLOUD&&CLOUD.on); // демо без сервера: бесконечные искорки для тестов. С сервером — настоящие
/* огонёк серии (как в тиктоке): день засчитан, когда позаботились ОБА. Пропустили день — огонёк гаснет.
   Сгоревший огонёк можно вернуть один раз в 30 дней, если успеть в течение суток. */
(function checkLost(){const s=Mx.streak;if(s.n>0&&s.last&&s.last!==tdy()&&s.last!==yst()){Mx.lost={n:s.n,at:Date.now()};s.n=0;}})();
function restore(){if(window.CLOUD&&CLOUD.ready()){CLOUD.streakRestore().then(ok=>{if(ok)toast('Огонёк вернулся','#FF9A3C')});return true}const l=Mx.lost;if(!l)return false;const okWindow=Date.now()-l.at<864e5;const okMonth=!Mx.restoredAt||Date.now()-Mx.restoredAt>30*864e5;
 if(!okWindow||!okMonth){toast(okMonth?'Поздно — прошло больше суток':'Возвращать можно раз в 30 дней','#FF8A8A');return false}
 Mx.streak.n=l.n;Mx.streak.last=yst();Mx.lost=null;Mx.restoredAt=Date.now();save();toast(`Огонёк вернулся: ${l.n}`,'#FF9A3C');return true}
function streakInfo(){if(window.CLOUD&&CLOUD.ready()&&S.mech.cloud){const s=S.mech.cloud.streak||{};const d=new Date(),iso=new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);const y=new Date(d.getTime()-864e5-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
  const done=s.last===iso,alive=done||s.last===y,n=alive?(s.n||0):0;const mid=new Date();mid.setHours(24,0,0,0);const left=mid-Date.now();const h=Math.floor(left/36e5),m=Math.floor(left%36e5/6e4);const td=CLOUD.today();
  return{n,done,risk:alive&&!done&&n>0,left:h>0?`${h}ч ${m}м`:`${m}м`,lost:s.lost&&Date.now()-Date.parse(s.lost.at)<864e5?s.lost.n:0,me:td.me,her:td.her,tier:n>=365?4:n>=100?3:n>=30?2:n>=7?1:0}}
 roll();const s=Mx.streak;const done=s.last===tdy();const alive=done||s.last===yst();const n=alive?s.n:0;
 const mid=new Date();mid.setHours(24,0,0,0);const left=mid-Date.now();const h=Math.floor(left/36e5),m=Math.floor(left%36e5/6e4);
 const lost=Mx.lost&&Date.now()-Mx.lost.at<864e5?Mx.lost.n:0;
 return{n,done,risk:alive&&!done&&n>0,left:h>0?`${h}ч ${m}м`:`${m}м`,lost,me:Object.keys(Mx.day.me).length>0,her:Object.keys(Mx.day.her).length>0,
  tier:n>=365?4:n>=100?3:n>=30?2:n>=7?1:0}}
const STAGES=[[0,'Кроха'],[60,'Малыш'],[200,'Подросток'],[500,'Взрослый'],[1000,'Хранитель']];
const RW={feed:{sp:2,xp:6,cap:2,n:'покормил'},sleep:{sp:1,xp:3,cap:1,n:'уложил'},wake:{sp:1,xp:2,cap:1,n:'разбудил'},hug:{sp:1,xp:2,cap:3,n:'обнял'},
 note:{sp:2,xp:6,cap:3,n:'записка'},wash:{sp:2,xp:6,cap:2,n:'помыл'},pet:{sp:1,xp:2,cap:3,n:'погладил'},tickle:{sp:1,xp:2,cap:2,n:'щекотал'},miss:{sp:1,xp:2,cap:2,n:'скучает'},answer:{sp:2,xp:6,cap:1,n:'ответил'},dream:{sp:3,xp:10,cap:3,n:'мечта'},gift:{sp:0,xp:8,cap:5,n:'подарок'}};
function roll(){if(Mx.day.d!==tdy()){Mx.day={d:tdy(),me:{},her:{}}}}
const XP=()=>S.mech.cloud?S.mech.cloud.xp:Mx.xp;
function stage(){let s=0;STAGES.forEach((st,i)=>{if(XP()>=st[0])s=i});return s}
function on(k,who){who=who||'me';if(who==='me'&&(k==='feed'||k==='wash')&&window.PERM)setTimeout(()=>PERM.askPush(),2500);if(who==='me'&&window.CLOUD&&CLOUD.ready()){CLOUD.care(k);if(k==='pet')return}roll();const r=RW[k]||RW.hug;const c=Mx.day[who][k]||0;Mx.day[who][k]=c+1;
 const before=stage();
 if(c<r.cap){Mx.xp+=r.xp;if(who==='me'&&r.sp){Mx.sp+=r.sp;spark(r.sp)}}
 // серия: оба позаботились сегодня
 const both=Object.keys(Mx.day.me).length&&Object.keys(Mx.day.her).length;
 if(both&&Mx.streak.last!==tdy()){Mx.streak.n=Mx.streak.last===yst()?Mx.streak.n+1:1;Mx.streak.last=tdy();Mx.sp+=Math.min(5,Mx.streak.n);
  setTimeout(()=>toast(`Серия ${Mx.streak.n} ${plural(Mx.streak.n,'день','дня','дней')} · +${Math.min(5,Mx.streak.n)} ✦`,'#FFB36B'),1400)}
 const after=stage();if(after>before){setTimeout(()=>{toast(`${S.pet.name||'Малыш'} подрос: ${STAGES[after][1]}`,'#B89BFF');M.v0+=.5;M.sparkT=1;setTimeout(()=>M.sparkT=0,500)},2200)}
 save();if(window.TAB==='us'&&window.US)US.render();}
function spark(n){const b=document.createElement('div');b.className='spk';b.textContent=`+${n} ✦`;document.body.appendChild(b);setTimeout(()=>b.remove(),1500)}
const plural=(n,a,b,c)=>{n=Math.abs(n)%100;const n1=n%10;if(n>10&&n<20)return c;if(n1>1&&n1<5)return b;if(n1===1)return a;return c};
function info(){const s=stage();const cur=STAGES[s][0],nx=STAGES[s+1]?STAGES[s+1][0]:null;roll();
 return{stage:s,name:STAGES[s][1],next:nx?STAGES[s+1][1]:null,k:nx?(XP()-cur)/(nx-cur):1,left:nx?nx-XP():0,sp:INF?Infinity:(S.mech.cloud?S.mech.cloud.sp:Mx.sp),spT:INF?'∞':String(S.mech.cloud?S.mech.cloud.sp:Mx.sp),streak:Mx.streak.last===tdy()||Mx.streak.last===yst()?Mx.streak.n:0,
  meToday:Object.keys(Mx.day.me).length>0,herToday:Object.keys(Mx.day.her).length>0,notes:Mx.notes,gifts:Mx.gifts}}
/* вещь в общий гардероб = подарок малышу (виден обоим, подписан «от кого») */
function buy(c,k,p,n){if(window.CLOUD&&CLOUD.ready()){CLOUD.buy(c,k,p).then(ok=>{if(ok){M.v0-=.45;M.exprT=1;M.blushT=1;setTimeout(()=>{M.exprT=0;M.blushT=0},1400);toast(`${n} — от тебя`,'#B89BFF')}});return true}
 if(!INF&&Mx.sp<p){toast(`Не хватает ✦ — нужно ${p}`,'#FF8A8A');return false}
 if(!INF)Mx.sp-=p;S.wd.own[c+':'+k]='me';S.wd.log.unshift({c,k,n,who:'me',ts:Date.now()});S.wd.log=S.wd.log.slice(0,30);on('gift');
 M.v0-=.45;M.exprT=1;M.blushT=1;setTimeout(()=>{M.exprT=0;M.blushT=0},1400);toast(`${n} — от тебя. ${S.me.g==='f'?'Он':'Она'} тоже увидит`,'#B89BFF');save();return true}
/* записки: малыш относит */
function note(txt){txt=(txt||'').trim();if(!txt)return;Mx.notes.unshift({t:txt,ts:Date.now(),from:'me'});Mx.notes=Mx.notes.slice(0,20);if(window.CLOUD&&CLOUD.ready())CLOUD.sendNote('text',{t:txt});else on('note');save();
 const name=S.pet.name||'Малыш';
 if(M.mode==='idle'&&!M.act&&M.room===0){if(typeof tab==='function')tab('home');setTimeout(()=>{goVisit();toast(`${name} несёт записку`,'#FFD59E')},350)}
 else toast(M.mode==='sleep'?`${name} спит — отнесёт, когда проснётся`:'Записка отправлена','#FFD59E');}
return{on,info,buy,note,stage,STAGES,streakInfo,restore};})();
window.MECH=MECH;
