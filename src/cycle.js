/* =====================================================================
   SofLuv · цикл. Ведёт она — и сама решает, что видит он: ничего, только фазу, или всё.
   Данные шифруются ключом пары, как записки. Это подсказки для заботы, не медицина и не контрацепция.
   ===================================================================== */
const CYC=(()=>{
if(!S.cycle)S.cycle={start:'',len:28,per:5,share:'phase',log:[]};
const C=S.cycle;if(!S.cycHer)S.cycHer=null;      // что прислала она (у него)
const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const today=()=>new Date(new Date().toDateString());
const addD=(s,n)=>{const d=new Date(s+'T00:00:00');d.setDate(d.getDate()+n);return iso(d)};
const fmt=s=>new Date(s+'T00:00:00').toLocaleDateString('ru-RU',{day:'numeric',month:'long'});
const PH={
 period:{n:'Месячные',c:'#FF6B8A',me:'Береги себя: тепло, вода, меньше планов. Малыш сегодня тихий и рядом.',him:'У неё месячные. Может болеть и не быть сил — тёплое, сладкое, меньше планов, больше «я рядом».'},
 foll:{n:'Энергия',c:'#FFB547',me:'Обычно сил больше — хорошее время для дел и долгих созвонов.',him:'У неё сейчас обычно больше энергии — самое время для планов и долгого созвона.'},
 ovu:{n:'Пик',c:'#B67CFF',me:'Пик настроения и смелости. Хороший день для чего-то нового.',him:'У неё пик настроения — хороший момент для свидания по видео или смелых планов.'},
 calm:{n:'Спокойствие',c:'#6FB8FF',me:'Ровная спокойная фаза. Больше уюта, меньше суеты.',him:'Спокойная фаза. Уют и внимание работают лучше громких планов.'},
 pms:{n:'Перед месячными',c:'#9A8CFF',me:'Может быть тревожно и всё раздражать — это не ты, это гормоны. Будь к себе мягче.',him:'Перед месячными бывает тревожно и всё раздражает. Не принимай на свой счёт — будь мягче и терпеливее.'}};
function info(c){c=c||C;if(!c||!c.start)return null;const L=+c.len||28,P=+c.per||5;
 let diff=Math.floor((today()-new Date(c.start+'T00:00:00'))/864e5);if(diff<0)return null;
 const cyc=Math.floor(diff/L),day=diff%L+1,curStart=addD(c.start,cyc*L),next=addD(curStart,L);
 const ov=L-14;const ph=day<=P?'period':day>=L-4?'pms':day>=ov-1&&day<=ov+1?'ovu':day<ov?'foll':'calm';
 return{day,len:L,per:P,ph,next,inDays:Math.round((new Date(next+'T00:00:00')-today())/864e5),late:cyc>0&&c.log&&!c.log.includes(curStart)&&day<=3}}
function started(d){d=d||iso(new Date());if(C.start&&C.start!==d){const gap=Math.round((new Date(d+'T00:00:00')-new Date(C.start+'T00:00:00'))/864e5);if(gap>=20&&gap<=45){C.log=(C.log||[]).concat(gap).slice(-6);C.len=Math.round(C.log.reduce((a,b)=>a+b,0)/C.log.length)}}
 C.start=d;save();share()}
function setCfg(o){Object.assign(C,o);save();share()}
/* партнёру уходит только то, что она разрешила. Для «только фаза» даты не отправляются */
let lastSent='';
function share(){if(S.me.g!=='f'||!window.CLOUD||!CLOUD.ready())return;const i=info();let box;
 if(C.share==='none'||!i)box={type:'cycle',share:'none'};
 else if(C.share==='phase')box={type:'cycle',share:'phase',ph:i.ph,d:iso(new Date())};
 else box={type:'cycle',share:'full',start:C.start,len:C.len,per:C.per};
 const k=JSON.stringify(box);if(k===lastSent)return;lastSent=k;CLOUD.sendNote('answer',box).catch(()=>{})}
function incoming(b){if(!b||b.type!=='cycle')return false;S.cycHer=b;save();return true}
function her(){const b=S.cycHer;if(!b||b.share==='none')return null;
 if(b.share==='full'){const i=info({start:b.start,len:b.len,per:b.per});return i&&Object.assign({full:true},i)}
 if(b.d!==iso(new Date()))return null;return{ph:b.ph}}   // фаза — только за сегодня, чтобы не устаревала
/* её личная подсказка от малыша */
function nudge(){if(S.me.g!=='f')return'';const i=info();if(!i)return'';
 if(i.ph==='period'&&i.day===1)return'Береги себя сегодня. Тёплый чай?';
 if(i.inDays===2)return'Через 2 дня, похоже, начнутся месячные';
 if(i.ph==='pms')return'Если всё раздражает — это нормально. Я рядом';return''}
return{PH,info,started,setCfg,share,incoming,her,nudge,fmt,addD,iso,C};})();
window.CYC=CYC;
