/* =====================================================================
   SofLuv · цикл, как во Flo. Ведёт она — отмечает дни месячных в календаре.
   Из её отметок сами считаются средняя длина цикла и месячных, прогноз, овуляция и фертильные дни.
   Что видит он, решает она: ничего, только фазу (без дат) или всё (календарь).
   Данные шифруются ключом пары, как записки. Это подсказки для заботы, не медицина и не контрацепция.
   ===================================================================== */
const CYC=(()=>{
if(!S.cycle)S.cycle={start:'',len:28,per:5,share:'full',log:[]};
const C=S.cycle;if(!C.shareSet){C.share='full';C.shareSet=1}   // по умолчанию он видит всё; поменять — в настройкахif(!S.cycHer)S.cycHer=null;      // что прислала она (у него)
const iso=d=>new Date(d.getTime()-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const today=()=>new Date(new Date().toDateString());
const tISO=()=>iso(today());
const dOf=s=>new Date(s+'T00:00:00');
const addD=(s,n)=>{const d=dOf(s);d.setDate(d.getDate()+n);return iso(d)};
const diffD=(a,b)=>Math.round((dOf(b)-dOf(a))/864e5);
const fmt=s=>dOf(s).toLocaleDateString('ru-RU',{day:'numeric',month:'long'});
// старые данные (одна дата начала) → отмеченные дни
if(!Array.isArray(C.days)){C.days=[];if(C.start)for(let i=0;i<(+C.per||5);i++)C.days.push(addD(C.start,i))}
const PH={
 period:{n:'Месячные',c:'#FF5C86',me:'Береги себя: тепло, вода, меньше планов.',him:'У неё месячные: может болеть и не быть сил. Тёплое, сладкое, меньше планов, больше «я рядом».',tip:'Месячные — будь мягче, предложи тёплое'},
 foll:{n:'Энергия',c:'#FFB23F',me:'Обычно сил больше — хорошее время для дел.',him:'У неё обычно больше энергии — время для планов и долгого созвона.',tip:'Много энергии — зови на созвон и планы'},
 ovu:{n:'Пик',c:'#A970FF',me:'Пик настроения и смелости.',him:'У неё пик настроения — хороший момент для свидания по видео.',tip:'Пик настроения — хороший день для свидания'},
 calm:{n:'Спокойствие',c:'#5FB0FF',me:'Ровная спокойная фаза. Больше уюта.',him:'Спокойная фаза. Уют и внимание лучше громких планов.',tip:'Спокойная фаза — уют лучше громких планов'},
 pms:{n:'Перед месячными',c:'#8C7DFF',me:'Может всё раздражать — это гормоны, не ты.',him:'Перед месячными бывает тревожно и всё раздражает. Не принимай на свой счёт.',tip:'Перед месячными — не спорь, будь терпеливее'}};
/* ---------- модель: из отмеченных дней ---------- */
function model(c){c=c||C;const set=new Set(c.days||[]);const days=[...set].sort();
 const starts=days.filter(d=>!set.has(addD(d,-1)));
 const runs=starts.map(s=>{let n=0;while(set.has(addD(s,n)))n++;return n});
 const gaps=[];for(let i=1;i<starts.length;i++){const g=diffD(starts[i-1],starts[i]);if(g>=20&&g<=45)gaps.push(g)}
 const avg=a=>Math.round(a.reduce((x,y)=>x+y,0)/a.length);
 const len=gaps.length?avg(gaps.slice(-6)):(+c.len||28),per=runs.length?Math.max(2,Math.min(10,avg(runs.slice(-6)))):(+c.per||5);
 const t=tISO();const past=starts.filter(s=>s<=t);const last=past[past.length-1]||'';
 return{set,starts,last,len,per,auto:gaps.length>0}}
function autofill(){const m=model();if(!m.last)return;const t=tISO();const d=diffD(m.last,t);if(d<=0||d>=m.per||(C.endAt&&C.endAt>=m.last))return;let ch=0;for(let i=1;i<=d;i++){const x=addD(m.last,i);if(!C.days.includes(x)){C.days.push(x);ch=1}}if(ch){C.days.sort();syncStart();save()}}
function info(c){if(!c)autofill();const m=model(c);if(!m.last)return null;const L=m.len,P=m.per;
 const diff=diffD(m.last,tISO());const day=diff+1;
 const late=day>L?day-L:0;const next=addD(m.last,L);
 const ov=L-14;const ph=day<=P&&m.set.has(tISO())?'period':day<=P&&!late?'period':late?'pms':day>=L-4?'pms':day>=ov-1&&day<=ov+1?'ovu':day<ov?'foll':'calm';
 return{day,len:L,per:P,ph,next,inDays:late?0:diffD(tISO(),next),late,start:m.last,auto:m.auto}}
/* что за день в календаре: факт / прогноз месячных, фертильно, овуляция */
function dayType(d,c){const m=model(c);if(m.set.has(d))return'per';if(!m.last)return'';const L=m.len,P=m.per;
 const k=Math.floor(diffD(m.last,d)/L);if(k<0)return'';const s=addD(m.last,k*L);const i=diffD(s,d);
 if(i<P&&d>tISO()&&(k>=1||!(c||C).endAt||(c||C).endAt<m.last))return'pred';const ov=L-14;if(i===ov-1)return'ovu';if(i>=ov-6&&i<=ov)return'fert';return''}
function toggleDay(d){const set=new Set(C.days);if(set.has(d))set.delete(d);else{if(d>tISO())return false;set.add(d)}C.days=[...set].sort().slice(-400);syncStart();save();share();return true}
function started(d){d=d||tISO();C.endAt='';const per=model().per;for(let i=0;i<per;i++){const x=addD(d,i);if(x<=tISO()&&!C.days.includes(x))C.days.push(x)}C.days.sort();syncStart();save();share()}
function ended(){const t=tISO();C.endAt=t;C.days=C.days.filter(x=>x<=t);syncStart();save();share()}
function syncStart(){const m=model();C.start=m.last;C.len=m.len;C.per=m.per}
function setCfg(o){Object.assign(C,o);save();share()}
/* календарь месяца: y, m — год и месяц; c — чьи данные (её или присланные ему) */
function month(y,mo,c,edit){const first=new Date(y,mo,1);const off=(first.getDay()+6)%7;const n=new Date(y,mo+1,0).getDate();const t=tISO();
 let h=`<div class="cal">${['пн','вт','ср','чт','пт','сб','вс'].map(x=>`<b>${x}</b>`).join('')}`;for(let i=0;i<off;i++)h+='<i></i>';
 for(let d=1;d<=n;d++){const s=iso(new Date(y,mo,d));const ty=dayType(s,c);h+=`<button class="cd ${ty} ${s===t?'td':''} ${s>t?'fu':''}" data-d="${s}" ${edit?'':'tabindex="-1"'}>${d}</button>`}
 return h+'</div>'}
/* кольцо цикла: каждый день — сегмент, сегодня — бегунок */
function ring(i){const L=i.len,P=i.per,ov=L-14,R0=100,cx=120,cy=120;const pt=a=>[cx+R0*Math.sin(a),cy-R0*Math.cos(a)];let h='';
 for(let d=0;d<L;d++){const a0=(d/L)*2*Math.PI+.012,a1=((d+1)/L)*2*Math.PI-.012;const [x0,y0]=pt(a0),[x1,y1]=pt(a1);
  const col=d<P?'#FF5C86':d===ov-1?'#A970FF':(d>=ov-6&&d<=ov)?'#D8C6FF':'#ECE9F2';h+=`<path d="M${x0.toFixed(1)} ${y0.toFixed(1)}A${R0} ${R0} 0 0 1 ${x1.toFixed(1)} ${y1.toFixed(1)}" stroke="${col}"/>`}
 const td=Math.min(L,i.day)-.5;const [kx,ky]=pt(td/L*2*Math.PI);const pc=PH[i.ph].c;
 return`<svg viewBox="0 0 240 240" class="cyr2"><g fill="none" stroke-width="18" stroke-linecap="butt">${h}</g><circle cx="${kx.toFixed(1)}" cy="${ky.toFixed(1)}" r="14" fill="#fff" stroke="${pc}" stroke-width="5"/></svg>`}
/* партнёру уходит только то, что она разрешила. Для «только фаза» даты не отправляются */
let lastSent='';
function share(){if(S.me.g!=='f'||!window.CLOUD||!CLOUD.ready())return;const i=info();let box;
 if(C.share==='none'||!i)box={type:'cycle',share:'none'};
 else if(C.share==='phase')box={type:'cycle',share:'phase',ph:i.ph,d:tISO()};
 else box={type:'cycle',share:'full',days:C.days.filter(x=>diffD(x,tISO())<200),len:C.len,per:C.per};
 const k=JSON.stringify(box);if(k===lastSent)return;lastSent=k;
 /* цикл шифруется вторым ключом пары — модерации он недоступен */
 SEC.encP(box).then(p=>CLOUD.sendNote('answer',{type:'cyc',p})).catch(()=>{})}
function incoming(b){if(!b||b.type!=='cycle')return false;S.cycHer=b;save();return true}
function herData(){const b=S.cycHer;if(!b||b.share!=='full')return null;if(!b.days&&b.start){const d=[];for(let i=0;i<(+b.per||5);i++)d.push(addD(b.start,i));return{days:d,len:b.len,per:b.per}}return{days:b.days||[],len:b.len,per:b.per}}
function her(){const b=S.cycHer;if(!b||b.share==='none')return null;
 if(b.share==='full'){const i=info(herData());return i&&Object.assign({full:true},i)}
 if(b.d!==tISO())return null;return{ph:b.ph}}   // фаза — только за сегодня, чтобы не устаревала
/* её личная подсказка от малыша */
function nudge(){if(S.me.g!=='f')return'';const i=info();if(!i)return'';
 if(i.late)return`Задержка ${i.late} дн. Отметь, когда начнутся`;
 if(i.ph==='period'&&i.day===1)return'Береги себя сегодня. Тёплый чай?';
 if(i.inDays===2)return'Через 2 дня, похоже, начнутся месячные';
 if(i.ph==='pms')return'Если всё раздражает — это нормально. Я рядом';return''}
return{ring,PH,info,model,dayType,toggleDay,started,ended,setCfg,share,incoming,her,herData,nudge,fmt,addD,iso,tISO,month,C};})();
window.CYC=CYC;
