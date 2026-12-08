/* =====================================================================
   SofLuv · имя малыша на двоих + кинетическая подпись над ним.
   Имя: каждый предлагает своё. Совпало — готово. Разное — оба выбирают из двух.
   Опять разное — малыш выбирает сам (одинаково на обоих телефонах). Решает сервер, тут — отражение.
   ===================================================================== */
const NAME=(()=>{
const P=()=>S.pet||(S.pet={});
const pn=()=>S.pair.pname||(S.me.g==='f'?'Он':'Она');
const ensure=()=>{const p=P();p.prop=p.prop||{};p.vote=p.vote||{};return p};
function state(){const p=ensure();if(p.final)return'final';if(!p.prop.me)return p.prop.her?'herFirst':'none';
 if(!S.pair.linked||!p.prop.her)return'wait';if(p.prop.me.toLowerCase()===p.prop.her.toLowerCase())return'final';return p.vote.me?'voted':'choose'}
function finalized(){const p=P();if(!p.final||p.ann===p.name)return;p.ann=p.name;save();
 if(OB.stage!=='home')return;
 M.exprT=1;M.blushT=1;M.v0-=.4;setTimeout(()=>{M.exprT=0;M.blushT=0},1400);
 toast(p.by==='pet'?`Не сошлись — я выбрал сам: «${p.name}»`:`Меня зовут ${p.name}`,css(LK.b));updHud();if(window.TAB==='us')US.render()}
/* локально (демо): та же логика, что на сервере */
const pick2=(a,b)=>{let h=0;for(const ch of (S.pair.code||'')+a+b)h=(h*31+ch.charCodeAt(0))|0;return (h&1)?(a<b?a:b):(a<b?b:a)};
function localProp(n){const p=ensure();if(p.final){p.final=false;p.vote={};p.by=null;p.prop={}}p.prop.me=n;p.vote={};if(!p.name)p.name=n;
 if(p.prop.her&&p.prop.her.toLowerCase()===n.toLowerCase()){p.name=p.prop.her;p.final=true}save()}
function localVote(n){const p=ensure();p.vote.me=n;if(n===p.prop.her){p.name=n;p.final=true}
 else if(p.vote.her){p.name=pick2(p.prop.me,p.prop.her);p.final=true;p.by='pet'}save()}
async function propose(n){n=(n||'').trim().slice(0,14);if(!n)return;const p=ensure();if(!p.born)p.born=Date.now();
 if(CLOUD.ready()){await CLOUD.namePet('prop',n)}else{localProp(n);demoHer()}
 finalized();if(window.TAB==='us')US.render()}
async function vote(n){const p=ensure();if(CLOUD.ready()){await CLOUD.namePet('vote',n)}else{localVote(n);demoHerVote()}finalized();if(window.TAB==='us')US.render()}
/* демо: половинка отвечает сама, чтобы было видно, как это работает вдвоём */
const NM={water:['Бульк','Мими','Лу'],fire:['Искра','Уголёк','Сола'],air:['Пух','Фью','Ним'],earth:['Тофу','Гуми','Боб']};
function demoHer(){if(CLOUD.on||!S.pair.linked)return;const p=ensure();if(p.prop.her||p.final)return;
 setTimeout(()=>{const q=ensure();if(q.prop.her||q.final)return;const pool=NM[(S.pair.ans&&S.pair.ans.el)||'air'].filter(x=>x!==q.prop.me);q.prop.her=pool[Math.floor(Math.random()*pool.length)];save();
  if(OB.stage==='home'){toast(`${pn()} предлагает имя «${q.prop.her}»`,'#B89BFF');setTimeout(()=>{if(state()==='choose'&&!(window.TOUR&&TOUR.active()))openChoose()},1600)}if(window.TAB==='us')US.render()},4200)}
function demoHerVote(){if(CLOUD.on)return;const p=ensure();if(p.final||p.vote.her)return;
 setTimeout(()=>{const q=ensure();if(q.final)return;if(Math.random()<.5){q.vote.her=q.prop.me;q.name=q.prop.me;q.final=true}else{q.vote.her=q.prop.her;if(q.vote.me){q.name=pick2(q.prop.me,q.prop.her);q.final=true;q.by='pet'}}save();finalized();if(window.TAB==='us')US.render()},2600)}
/* шит выбора: два имени, одно нажатие */
function openChoose(){const p=ensure();if(state()!=='choose'&&state()!=='voted')return;const me=p.prop.me,her=p.prop.her;
 US.sheet(`<div class="kk">имя малыша</div><div class="h2" style="margin-top:6px">Как меня зовут?</div>
  <div class="nmc"><button data-n="${esc(me)}" class="${p.vote.me===me?'on':''}"><small>ты</small><b>${esc(me)}</b></button><button data-n="${esc(her)}" class="${p.vote.me===her?'on':''}"><small>${esc(pn())}</small><b>${esc(her)}</b></button></div>
  <div class="c" style="margin-top:10px;text-align:center">${p.vote.me?`Ждём, что выберет ${esc(pn())}`:'Выберете разное — решу сам'}</div>`);
 $$('#uSheet .nmc button').forEach(b=>b.onclick=()=>{vote(b.dataset.n);US.close()})}
const esc=s=>String(s||'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* после обучения: если ждём выбора — спросить один раз за вход */
let asked=0;function maybeAsk(){if(asked||OB.stage!=='home'||(window.TOUR&&TOUR.active()))return;if(state()==='choose'){asked=1;setTimeout(openChoose,700)}}
return{state,propose,vote,openChoose,finalized,maybeAsk,demoHer};})();
window.NAME=NAME;

/* ---------- над малышом: что сейчас у половинки — и куда нажать ----------
   «Даня сегодня устал», «Алина ответила на вопрос дня», «до встречи 12 дней».
   Нажал — открывается то самое место в «Мы». На экране имени — черты самого малыша. */
const KIN=(()=>{
const el=document.createElement('button');el.id='kin';el.type='button';document.body.appendChild(el);
let i=-1,t=0,vis=false,cur=null,list=[];
const he=()=>S.pair.pg?S.pair.pg==='m':S.me.g==='f';
const MW={great:()=>'в отличном настроении',ok:()=>'сегодня в норме',tired:()=>he()?'сегодня устал':'сегодня устала',sad:()=>'сегодня грустит',anx:()=>'сегодня тревожится'};
const toUs=()=>US.openHerNow();
function statuses(){const L=[];const pn=S.pair.pname||(he()?'Он':'Она');
 if(!S.pair.linked){L.push({t:he()?'позови его — я стану общим':'позови её — я стану общим',go:()=>{tab('us');US.openInvite()}});return L}
 const mt=LDR.moodToday();if(mt.her&&MW[mt.her])L.push({t:`${pn} ${MW[mt.her]()}`,go:toUs});
 const hc=window.CYC&&CYC.her();if(hc&&(hc.ph==='period'||hc.ph==='pms'))L.push({t:`${pn}: ${CYC.PH[hc.ph].n.toLowerCase()} — будь рядом`,go:toUs});
 const q=LDR.q2Today();if(q.her&&!q.me)L.push({t:`${pn} ${he()?'ответил':'ответила'} на вопрос дня`,go:()=>US.openQ2()});
 if(!mt.me)L.push({t:'как ты сегодня?',go:()=>US.openMood()});
 const fi=MECH.streakInfo();if(fi.her&&!fi.me)L.push({t:`${pn} уже ${he()?'заходил':'заходила'} ко мне сегодня`,go:null});
 const hn=LDR.herNow();if(hn.wx)L.push({t:`там, где ${pn}, — ${hn.wx}`,go:toUs});
 if(hn.time&&hn.tzDiff)L.push({t:`у ${he()?'него':'неё'} уже ${hn.time}`,go:toUs});
 const md=LDR.meetDays();if(md!=null)L.push({go:null,t:md===0?'сегодня вы увидитесь':`до встречи ${md} ${md%10===1&&md%100!==11?'день':md%10>=2&&md%10<=4&&(md%100<10||md%100>=20)?'дня':'дней'}`,go:toUs});
 if(hn.dist)L.push({t:`между вами ${hn.dist}`,go:()=>US.openMap()});
 return L}
function phrase(w){return w.split(' ').map((wd,k)=>`<span style="--d:${(k*.07).toFixed(2)}s">${wd}</span>`).join(' ')}
function show(item,trait){cur=item;el.classList.remove('in');void el.offsetWidth;el.innerHTML=phrase(item.t)+(item.go?`<i>${ic('chevron-right','sm')}</i>`:'');el.classList.toggle('tap',!!item.go);el.classList.add('in')}
function next(){if(OB.stage==='name'){const w=CR().words;i=(i+1)%w.length;show({t:w[i]},1);return}
 list=statuses();if(!list.length){el.classList.remove('on');vis=false;return}i=(i+1)%list.length;show(list[i])}
el.onclick=e=>{e.stopPropagation();if(cur&&cur.go){el.classList.add('hit');setTimeout(()=>el.classList.remove('hit'),300);cur.go()}};
function tick(dt){const home=OB.stage==='home'&&window.TAB==='home'&&M.mode!=='sleep'&&!M.act&&!(window.LIFE&&LIFE.W.on)&&(CAM.view===undefined||CAM.view===M.room)&&!$('#bub').classList.contains('on')&&!(window.TOUR&&TOUR.active())&&!document.querySelector('#uSheet.on')&&!document.body.classList.contains('rec');
 const on=(home||(OB.stage==='name'&&M.form>.9))&&!!(S.ans&&S.ans.el);
 if(on!==vis){vis=on;el.classList.toggle('on',on);if(on){t=0;next()}}
 if(!vis)return;t+=dt;if(t>(OB.stage==='name'?4.6:6.5)){t=0;next()}
 const s=toScr(M.x,M.y+M.R*1.42);el.style.transform=`translate(${s[0].toFixed(1)}px,${(s[1]-6).toFixed(1)}px) translate(-50%,-100%)`}
return{tick,reset:()=>{i=-1},refresh:()=>{t=99}};})();
{const _ut=window.uiTick;window.uiTick=dt=>{if(_ut)_ut(dt);KIN.tick(dt)}}

/* ---------- фото и голос прямо с главного: справа, под большим пальцем ---------- */
const SIDE=(()=>{
const d=document.createElement('div');d.id='side';d.innerHTML=`<button id="hPh" aria-label="Фото">${ic('camera')}</button><button id="hMic" aria-label="Голосовое">${ic('mic')}<b class="rr"></b></button><span id="hHint">держи и говори</span>`;
$('#app').appendChild(d);const ph=d.querySelector('#hPh'),mic=d.querySelector('#hMic'),hint=d.querySelector('#hHint');
const need=()=>{if(S.pair.linked)return true;toast('Сначала позови половинку — тогда малыш будет относить');tab('us');setTimeout(()=>US.openInvite(),300);return false};
ph.onclick=()=>{if(!need())return;US.pickPhoto()};
let t0=0,hintT=0,armed=false;
/* отпустил палец раньше, чем включился микрофон (первый запрос доступа) — сразу гасим, чтобы микрофон не остался включённым */
const down=async e=>{e.preventDefault();if(!need())return;t0=Date.now();armed=true;MEDIA.unlock();try{await MEDIA.recStart();if(!armed){MEDIA.recCancel();return}mic.classList.add('rec');document.body.classList.add('rec');M.lookT=[.9,-.5];M.exprT=3;M.v0-=.2}catch(err){toast(err.message||'Нет доступа к микрофону')}};
const up=async()=>{armed=false;if(!MEDIA.recording()){const lr=MEDIA.recStop.last;MEDIA.recStop.last=null;if(lr){sendV(lr);return}if(t0&&Date.now()-t0<350){hint.classList.add('on');clearTimeout(hintT);hintT=setTimeout(()=>hint.classList.remove('on'),1800)}t0=0;return}
 mic.classList.remove('rec');document.body.classList.remove('rec');M.exprT=0;const r=await MEDIA.recStop();t0=0;sendV(r)};
const sendV=async r=>{mic.classList.remove('rec');document.body.classList.remove('rec');
 if(!r||r.dur<.7){hint.classList.add('on');clearTimeout(hintT);hintT=setTimeout(()=>hint.classList.remove('on'),1800);return}
 try{await MEDIA.send('voice',{mime:r.mime,dur:r.dur},r.blob);M.exprT=1;setTimeout(()=>M.exprT=0,900);toast(`${S.pet.name||'Малыш'} понёс голосовое`,'#B89BFF');setTimeout(()=>{if(M.room===0&&M.mode==='idle')goVisit()},500)}catch(err){toast('Не отправилось — проверь интернет');CLOUD.reportErr('voice',err)}};
mic.onpointerdown=down;mic.onpointerup=up;mic.onpointercancel=up;mic.oncontextmenu=e=>e.preventDefault();
function tick(){const on=OB.stage==='home'&&window.TAB==='home'&&!(window.TOUR&&TOUR.active())&&M.mode!=='sleep'&&(CAM.view===undefined||CAM.view===M.room||M.room===0);d.classList.toggle('on',on)}
return{tick};})();
{const _ut=window.uiTick;window.uiTick=dt=>{if(_ut)_ut(dt);SIDE.tick()}}
