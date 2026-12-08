/* =====================================================================
   SofLuv · жизнь малыша
   Голод, чистота, ласка, бодрость — в реальном времени (и пока приложение закрыто).
   Жесты: тап, щекотка (3 тапа), поглаживание (вести пальцем по малышу),
   обнимашка (долгое нажатие), мытьё (тереть пальцем в режиме ванны).
   Пузырь-мысль над малышом показывает самое срочное; тап по нему = сделать.
   ===================================================================== */
const LIFE=(()=>{
const HR=3600e3;
if(!S.life)S.life={food:.75,clean:1,love:.6,energy:.9,t:Date.now()};
const L=S.life;
const RATE={food:1/10,clean:1/30,love:1/14};           // голоден ~2–3 раза за день, мыть ~раз в день           // сколько теряет в час (0..1)
const W={on:false,foam:0,vis:0,pts:[],k:0,shake:0};    // ванна
const P={d:0,last:null,on:false,t:0};                  // поглаживание
let taps=[];let sadT=0,hintT=NOW+120,bubK='';
function tick(){const now=Date.now();const h=(now-L.t)/HR;if(h<=0)return;L.t=now;
 const sl=S.sleep?.5:1;L.food=Math.max(0,L.food-RATE.food*h*sl);L.clean=Math.max(0,L.clean-RATE.clean*h*sl);L.love=Math.max(0,L.love-RATE.love*h*sl);
 if(S.sleep)L.energy=Math.min(1,L.energy+h/6);else L.energy=Math.max(0,L.energy-h/16);}
tick();
function need(){if(M.mode==='sleep')return '';
 if(L.food<.35)return 'food';if(L.clean<.35)return 'wash';if(L.love<.3)return 'love';if(L.energy<.2)return 'sleep';return ''}
const sad=()=>L.food<.15||L.clean<.15||L.love<.12||(window.LDR&&LDR.fighting());
/* ---- действия ---- */
function fed(){L.food=Math.min(1,L.food+.45);save()}
function canEat(){return L.food<.9}
function startWash(){if(M.mode!=='idle'||M.act){if(M.mode==='sleep')toast('Он спит');return}
 if(L.clean>.92){toast('Он и так чистенький');return}
 W.on=true;W.foam=0;W.pts=[];M.follow=false;M.moment=null;M.exprT=3;setTimeout(()=>{if(W.on)M.exprT=0},600);
 if(typeof tab==='function'&&window.TAB!=='home')tab('home');hint('Три пальцем по малышу');updHud()}
function rub(qx,qy,dist){if(!W.on)return;W.foam=Math.min(1.2,W.foam+dist*.9);
 if(Math.hypot(qx-(W.lx||9),qy-(W.ly||9))>.22){W.pts[W.k%6]=[qx,qy,.2+.1*Math.random(),Math.random()*6];W.k++;W.lx=qx;W.ly=qy}
 M.poke=[qx,qy,M.poke[2]];M.pokeV+=dist*2;if(Math.random()<.08)M.v0-=.06;M.exprT=1;}
function rubEnd(){if(!W.on)return;if(W.foam<1){M.exprT=0;return}
 // отряхивается: пена слетает, становится чистым
 W.on=false;W.shake=NOW;M.exprT=6;L.clean=1;save();if(window.MECH)MECH.on('wash');
 setTimeout(()=>{W.pts=[];M.exprT=1;M.sparkT=1;toast(`${S.pet.name||'Малыш'} чистенький`,'#8FD3FF');setTimeout(()=>{M.exprT=0;M.sparkT=0},900)},900);updHud()}
function pet(dist,wx,wy){P.d+=dist;P.t=NOW;if(!P.on){P.on=true;M.exprT=4;M.blushT=1}
 if(P.d>.22){P.d=0;L.love=Math.min(1,L.love+.035);heart(wx,wy);if(Math.random()<.3)M.v0-=.08;save();if(window.MECH)MECH.on('pet')}}
function petEnd(){if(!P.on)return;P.on=false;setTimeout(()=>{if(!P.on){M.exprT=0;M.blushT=0}},700)}
function tap(){const t=NOW;taps=taps.filter(x=>t-x<1.1);taps.push(t);
 if(taps.length>=3){taps=[];M.exprT=6;M.v0-=.5;M.blushT=1;L.love=Math.min(1,L.love+.04);save();if(window.MECH)MECH.on('tickle');clearTimeout(tap.h);tap.h=setTimeout(()=>{M.exprT=0;M.blushT=0},1500);return true}return false}
function hugged(){L.love=Math.min(1,L.love+.15);save();for(let i=0;i<5;i++)setTimeout(()=>heart(M.x+rnd(-.7,.7)*M.R,M.y+rnd(.2,.9)*M.R),i*140)}
const HT=[];function heart(wx,wy){if(HT.length>=8)HT.shift();HT.push({x:wx+rnd(-.05,.05),y:wy,vx:rnd(-.06,.06),t0:NOW,s:rnd(.045,.075)})}
function heartsStep(){for(let i=HT.length-1;i>=0;i--){const h=HT[i],k=(NOW-h.t0)/1.6;if(k>=1){HT.splice(i,1);continue}h.cx=h.x+h.vx*k+Math.sin(k*7+h.s*40)*.015;h.cy=h.y+.28*k;h.a=Math.sin(Math.min(k*4,1)*Math.PI/2)*(1-k*k);h.sz=h.s*(.7+.5*Math.min(k*3,1))}}
/* пузырь над малышом: стекло, иконка, короткий текст. Важное (записка, голос, фото) держится до тапа */
const bubH=(icon,txt,cls)=>`<i class="bi ${cls||''}">${ic(icon)}</i><span>${txt}</span>`;
function hint(txt){const b=$('#bub');b.className='bub txt on';b.innerHTML=bubH('sparkle',txt);b.dataset.k='hint';clearTimeout(hint.h);hint.h=setTimeout(()=>{if(b.dataset.k==='hint'){b.classList.remove('on');b.dataset.k=''}},4200)}
/* подсказки малыша из карточки партнёра: малыш «подслушал» */
function gossip(){const c=window.US&&US.cards?US.cards().her:{};const p=S.me.g==='f'?'он':'она',P2=S.me.g==='f'?'Он':'Она';const name=S.pair.pname||P2;
 const opts=[];const dk=new Date().toDateString();if(S.cycTipDay!==dk){const cn=window.CYC?CYC.nudge():'';const ch=window.CYC?CYC.her():null;const t=cn||(ch&&(ch.ph==='period'||ch.ph==='pms')?CYC.PH[ch.ph].tip:'');if(t){S.cycTipDay=dk;save();return t}}const md=window.LDR?LDR.meetDays():null;if(md!=null)opts.push(md===0?'Сегодня встреча! Я так ждал':`До встречи ${md} ${md%10===1&&md%100!==11?'день':md%10>=2&&md%10<=4&&(md%100<10||md%100>=20)?'дня':'дней'} — я считаю`);if(c.flowers)opts.push(`${name} любит ${c.flowers}`);if(c.wish)opts.push(`${P2} мечтает: ${c.wish}`);if(c.food)opts.push(`${P2} обожает ${c.food}`);if(c.hobby)opts.push(`${P2} увлекается: ${c.hobby}`);
 if(!opts.length)return '';return opts[Math.floor(Math.random()*opts.length)]}
/* ---- кадр ---- */
const ICO={food:'<svg viewBox="0 0 24 24"><path d="M12 3.5c3 3.6 5.5 7 5.5 10a5.5 5.5 0 0 1-11 0c0-3 2.5-6.4 5.5-10z"/></svg>',
 wash:'<svg viewBox="0 0 24 24"><circle cx="9" cy="14" r="4.5"/><circle cx="16.5" cy="8.5" r="3"/><circle cx="17.5" cy="16.5" r="1.6"/></svg>',
 love:'<svg viewBox="0 0 24 24"><path d="M12 20s-7.5-4.6-7.5-10A4.2 4.2 0 0 1 12 7.4 4.2 4.2 0 0 1 19.5 10c0 5.4-7.5 10-7.5 10z"/></svg>',
 sleep:'<svg viewBox="0 0 24 24"><path d="M19.5 14.6A7.8 7.8 0 0 1 9.4 4.5a7.8 7.8 0 1 0 10.1 10.1z"/></svg>'};
function step(dt){if(OB.stage!=='home')return;if(!pushed)showPush();
 if((step.k=(step.k||0)+dt)>2){step.k=0;tick()}
 W.vis=lerp(W.vis,W.on||W.pts.length?Math.min(1,W.foam):0,1-Math.exp(-dt*(W.on?6:2)));
 if(W.shake){const k=NOW-W.shake;if(k<.9){M.rotT=Math.sin(k*38)*.22*(1-k/.9);}else{W.shake=0;M.rotT=0}}
 if(P.on&&NOW-P.t>.35)petEnd();
 // грусть, если о нём забыли
 if(M.mode==='idle'&&!M.act&&M.exprT===0&&!W.on&&!P.on&&sad()){if(NOW>sadT){sadT=NOW+7;M.exprT=5;setTimeout(()=>{if(M.exprT===5)M.exprT=0},3200)}}
 // пузырь-мысль: только на главном экране; на «Мы» и в шитах прячется, но важное не теряется
 const b=$('#bub');if(!b)return;const home=window.TAB==='home'&&!document.querySelector('#uSheet.on,#chat.on,#viewer.on');b.classList.toggle('away',!home);
 const show=home&&M.mode==='idle'&&!M.act&&!W.on&&(CAM.view===undefined||CAM.view===M.room);
 const n=show?need():'';const K=b.dataset.k||'';const keep=K==='inbox'||K==='ldr';
 if(!keep&&K!=='hint'&&(K!=='q'||n)&&(K!=='gossip'||n)){
  if(n!==bubK||(n&&K!==n)){bubK=n;if(n){b.className='bub on ico '+n;b.innerHTML=ICO[n];b.dataset.k=n}else if(K===''||K==='food'||K==='wash'||K==='love'||K==='sleep'){b.classList.remove('on');b.dataset.k=''}}}
 if(show&&!n&&!b.dataset.k&&NOW>hintT&&!(window.TOUR&&TOUR.active())){hintT=NOW+rnd(300,600);if(askQ())return;const gs=gossip();if(gs){b.className='bub txt on';b.innerHTML=bubH('sparkle',gs);b.dataset.k='gossip';setTimeout(()=>{if(b.dataset.k==='gossip'){b.classList.remove('on');b.dataset.k=''}},6000)}}
 if(!show&&!keep&&b.dataset.k&&b.dataset.k!=='hint'&&home){b.classList.remove('on');b.dataset.k='';bubK=''}
 const tx=b.classList.contains('txt');const [x,y]=toScr(M.x+(tx?0:M.R*.92),M.y+M.R*(tx?1.25:1.08));b.style.transform=`translate(${x}px,${y}px) translate(${tx?'-50%':'-20%'},-100%)`;}
function bubTap(){const k=$('#bub').dataset.k;if(k==='ldr'){$('#bub').classList.remove('on');$('#bub').dataset.k='';const t=$('#bub').dataset.t;if(window.US)(t==='q2'?US.openQ2():t==='peace'?US.openPeace():t==='locask'?US.openLoc():US.openHerNow());return}if(k==='inbox'){if(window.MEDIA)MEDIA.unlock();return openInbox()}if(k==='q')return answerQ();if(k==='food')feed();else if(k==='wash')startWash();else if(k==='love')hint('Погладь меня пальцем');else if(k==='sleep')sleep();else if(k==='gossip'){$('#bub').classList.remove('on');$('#bub').dataset.k='';if(window.US)US.openHer()}}
function uniforms(){heartsStep();u4v('uHT',[0,1,2,3,4,5,6,7].map(i=>{const h=HT[i];return h?[h.cx||h.x,h.cy||h.y,h.sz||h.s,h.a||0]:[0,0,0,0]}));u1('uDirt',sm(Math.max(0,(.62-L.clean)/.62)));u1('uFoam',W.vis);
 u4v('uFP',[0,1,2,3,4,5].map(i=>W.pts[i]||[0,0,0,0]));}
/* пуши от малыша: персональные, каждому своё. Правила (на сервере, Supabase Edge Function по крону):
   — не больше 3 в день на человека, тихие часы 23:00–08:00 (кроме огонька в 23:00);
   — потребность: когда голод/чистота/ласка ниже порога, не чаще раза в 4 часа;
   — огонёк: в 20:00 и 23:00, если сегодня ещё не засчитан;
   — партнёр: сразу, когда он позаботился («Она покормила меня — твоя очередь»);
   — записка: сразу; ритуал: 9:00 «доброе утро», 22:30 «спокойной ночи».
   Здесь, без сервера, показываем тот пуш, который пришёл бы сейчас — при входе в приложение. */
function pushNow(){const pet=S.pet.name||'Малыш';const fi=MECH.streakInfo();const pn=S.pair.pname||(S.me.g==='f'?'Он':'Она');const fem=S.me.g!=='f';
 const P=S.push||{};const list=[];
 if(P.fire&&fi.risk)list.push(fi.her&&!fi.me?`${fi.n} ${plural2(fi.n)} под угрозой! ${pn} уже позаботил${fem?'ась':'ся'} — твоя очередь`:`Огонёк ${fi.n} ${plural2(fi.n)} гаснет — зайдите оба до полуночи`);
 if(P.fire&&fi.lost)list.push(`Огонёк погас. Вернуть ${fi.lost} ${plural2(fi.lost)} можно ещё сутки`);
 if(P.need&&L.food<.35)list.push('Я проголодался. Покормишь?');
 if(P.need&&L.clean<.35)list.push('Я весь испачкался… помоешь меня?');
 if(P.need&&L.love<.3)list.push(S.pair.linked?`Скучаю. Погладь меня — и передай ${fem?'ей':'ему'} привет`:'Скучаю. Погладь меня');
 if(P.partner&&fi.her&&!fi.me)list.push(`${pn} уже ${fem?'заходила':'заходил'} ко мне сегодня. А ты?`);
 if(P.ritual&&!list.length){const h=new Date().getHours();list.push(h>=5&&h<12?(S.pair.linked?`Доброе утро! ${pn} уже ${fem?'проснулась':'проснулся'}?`:'Доброе утро! Я проснулся'):(h>=22||h<5)?'Спокойной ночи. Уложишь меня?':`Как ты? Я тут, жду тебя`)}
 return list[0]?{t:pet,b:list[0]}:null}
const plural2=n=>{n=Math.abs(n)%100;const n1=n%10;if(n>10&&n<20)return'дней';if(n1>1&&n1<5)return'дня';if(n1===1)return'день';return'дней'};
let pushed=false;function showPush(){if(pushed||OB.stage!=='home'||window.TAB!=='home'||(window.TOUR&&TOUR.active())||!S.tour||document.querySelector('#uSheet.on'))return;pushed=true;const p=pushNow();if(!p)return;
 const el=$('#push');$('#pushT').textContent=p.t;$('#pushB').textContent=p.b;el.querySelector('i').style.background=`radial-gradient(circle at 35% 30%,${css(LK.a)},${css(LK.b)})`;
 setTimeout(()=>{el.classList.add('on');setTimeout(()=>el.classList.remove('on'),4800)},1200);el.onclick=()=>el.classList.remove('on')}
/* ---------- что делает партнёр (приходит по realtime) ---------- */
const DID={feed:'покормил{a} меня',wash:'помыл{a} меня',hug:'обнял{a} меня',pet:'гладил{a} меня',tickle:'щекотал{a} меня',sleep:'уложил{a} меня спать',wake:'разбудил{a} меня',miss:'передаёт, что скучает',dream:'отметил{a} мечту',answer:'ответил{a} на мой вопрос',visit:'позвал{a} меня в гости',gift:'подарил{a} мне вещь'};
function partnerDid(k){const f=S.me.g!=='f';const nm=S.pair.pname||(f?'Она':'Он');const t=DID[k];if(!t)return;
 if(OB.stage==='home'){if(['hug','miss','gift','visit'].includes(k)&&window.TAB==='home')toast(`${nm} ${t.replace('{a}',f?'а':'')}`,f?'#FF8AB8':'#7FB6FF');if(M.mode==='idle'){M.exprT=1;M.v0-=.35;M.blushT=1;setTimeout(()=>{M.exprT=0;M.blushT=0},1400)}}
 if(typeof updHud==='function')updHud()}
/* ---------- входящее: записка / голосовое / фото — малыш приносит ---------- */
let inbox=[];
function incoming(row){if(window.US&&US.chatAdd(row))return;inbox.push(row);const f=S.me.g!=='f';const w=f?'неё':'него';
 const nm=S.pair.pname||(f?'Она':'Он');const ic0=row.kind==='voice'?'mic':row.kind==='photo'?'image':'mail';
 const txt=(row.kind==='voice'?'Голосовое от ':row.kind==='photo'?'Фото от ':'Записка от ')+(S.pair.pname?pnGen(S.pair.pname):w)+(inbox.length>1?` · ещё ${inbox.length-1}`:'');
 const b=$('#bub');b.className='bub txt on in';b.innerHTML=bubH(ic0,txt,'acc');b.dataset.k='inbox';if(window.US)US.unread();if(M.mode==='idle'){M.exprT=1;M.v0-=.4;setTimeout(()=>M.exprT=0,900)}
 if(navigator.vibrate)navigator.vibrate(40)}
function incomingLdr(b){if(b.type==='cycle')return;const P=S.pair.pname||(S.me.g==='f'?'Он':'Она'),a=S.me.g==='f'?'':'а';
 if(b.type==='mood'){if(window.KIN)KIN.refresh();if(window.TAB==='us'&&window.US)US.render();return}   // настроение — тихо, в статусе над малышом и в «Мы»
 if(b.type==='locask'&&window.GEO&&GEO.state()==='on')return;   // уже делится — не дёргаем
 const txt=b.type==='q2'?`${P} ответил${a} на вопрос дня. Ответь — и увидишь`:b.type==='locask'?`${P} просит включить локацию`:`${P} хочет мириться`;
 const bb=$('#bub');if(bb.dataset.k==='inbox')return;bb.className='bub txt on in';bb.innerHTML=bubH(b.type==='q2'?'circle-help':b.type==='locask'?'map-pin':'heart-handshake',txt,'acc');bb.dataset.k='ldr';bb.dataset.t=b.type;if(M.mode==='idle'){M.exprT=b.type==='peace'?4:1;M.v0-=.35;setTimeout(()=>M.exprT=0,1200)}if(navigator.vibrate)navigator.vibrate([60,80,60])}
async function openInbox(){const row=inbox.shift();const b=$('#bub');b.classList.remove('on');b.dataset.k='';if(!row)return;
 const item={id:row.id,kind:row.kind,row,ts:Date.parse(row.at),who:'her',body:await SEC.dec(row.box)};
 if(row.kind==='photo')MEDIA.view(item);else if(row.kind==='voice')MEDIA.play(item);else if(window.US)US.openChat(row.id);
 if(inbox.length)setTimeout(()=>incoming(inbox.shift()),600)}
/* ---------- вопрос дня: малыш спрашивает — ответ заполняет «Мы» ---------- */
function question(){const d=new Date().toDateString();if(S.qDay===d)return null;const c=window.US?US.cards().me:{};const QF=window.US?US.fields():[];
 const f=QF.find(x=>!c[x[0]]);if(!f)return null;return f}
function askQ(){const dk=new Date().toDateString();if(S.qAsk===dk)return false;const f=question();if(!f)return false;S.qAsk=dk;save();const b=$('#bub');b.className='bub txt on q';const qq=(f[5]||f[1].toLowerCase()+'?');b.innerHTML=bubH('circle-help',qq.charAt(0).toUpperCase()+qq.slice(1));b.dataset.k='q';b.dataset.f=f[0];return true}
function answerQ(){const k=$('#bub').dataset.f;const f=US.fields().find(x=>x[0]===k);if(!f)return;$('#bub').classList.remove('on');$('#bub').dataset.k='';
 US.sheet(`<div class="kk">вопрос дня</div><div class="h2" style="margin-top:8px">${f[5]||f[1]}</div><div class="sub" style="margin-top:6px">Ответ попадёт в твою карточку. ${S.me.g==='f'?'Он':'Она'} увидит — и я буду подсказывать.</div>
  <label class="field" style="margin-top:14px"><input id="qA" maxlength="60" placeholder="${f[2]}"></label><button class="btn dark" id="qOk" style="margin-top:12px">Ответить · +2 ✦</button>`);
 setTimeout(()=>$('#qA').focus(),350);$('#qOk').onclick=()=>{const v=$('#qA').value.trim();if(!v)return;US.answer(k,v);S.qDay=new Date().toDateString();save();US.close();if(window.MECH)MECH.on('answer');M.exprT=4;M.blushT=1;setTimeout(()=>{M.exprT=0;M.blushT=0},1500)}}
window.__life=o=>Object.assign(L,o);
return{incomingLdr,partnerDid,incoming,openInbox,askQ,showPush,pushNow,L,W,P,tick,need,sad,fed,canEat,startWash,rub,rubEnd,pet,petEnd,tap,hugged,step,bubTap,uniforms,hint,gossip};})();
window.LIFE=LIFE;
