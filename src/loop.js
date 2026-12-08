/* =====================================================================
   SofLuv · поведение и кадр
   ===================================================================== */
let T0=performance.now(),NOW=0,LAST=0,ACC=0;
let man=false;window.__man=()=>{man=true};
const rnd=(a,b)=>a+Math.random()*(b-a);
const CB=[];const after=(s,f)=>CB.push({t:NOW+s,f});

/* ---------- моргание ---------- */
let blinkT=2,blinkPh=-1,dbl=false;
function stepBlink(dt){blinkT-=dt;if(blinkT<=0&&blinkPh<0){blinkPh=0;dbl=Math.random()<.22;blinkT=rnd(2.4,5.5)*(CR().has('cat')?1.5:1)}
 if(blinkPh>=0){blinkPh+=dt/(CR().has('cat')&&!M.ob?.34:.17);M.blink=Math.sin(Math.min(blinkPh,1)*Math.PI);if(blinkPh>=1){blinkPh=dbl?-.0001:-1;if(dbl){dbl=false;blinkT=.12}M.blink=0;}}}

/* ---------- характер ---------- */
const isCalm=()=>CR().calm();
function wander(t){const c=isCalm()?1:1.7;const a=CR().has('otter')?'otter':'';
 let x=Math.sin(t*.21)*.07*c+Math.sin(t*.53+1.3)*.025*c,y=Math.sin(t*.37+.5)*.018*c+Math.sin(t*.9)*per().bob;
 if(a==='otter'){x=Math.sin(t*.3)*.08*c;y=Math.sin(t*.6)*.03*c}
 return[x,y]}
let glanceT=1;
function stepGlance(dt){glanceT-=dt;if(glanceT>0)return;glanceT=rnd(1.8,4.2);
 const r=Math.random();if(r<.35)M.lookT=[0,0];else if(r<.55){M.lookT=[-.7,.6]}else M.lookT=[rnd(-1,1),rnd(-.6,.6)];
 if(CR().has('bird'))M.rotT=rnd(-.18,.18);}

/* ---------- «моменты» материи — с замахом, действием и затуханием ---------- */
function startMoment(){if(M.mode!=='idle'||M.act)return;const els=CR().els;const el=els[Math.floor(Math.random()*els.length)]||'water';M.moment={el,t0:NOW};}
function stepMoment(){const mo=M.moment;if(!mo)return[0,0];const t=NOW-mo.t0;let ox=0,oy=0;
 if(mo.el==='water'){ // волна: вдох → волна по кругу → покачивание
  if(t<.5){M.m0=lerp(M.m0,-.05,.08);M.lookT=[0,.5]}
  else if(t<2.2){M.lookT=[Math.sin((t-.5)*3.),.3];M.exprT=t>1.4?1:0}
  else if(t>2.9){M.exprT=0;M.moment=null}}
 else if(mo.el==='fire'){ // вспышка: присел → выстрел вверх с искрами → оседает
  if(t<.45){oy=-.035*eio(t/.45);M.m0=lerp(M.m0,-.06,.1);M.lookT=[0,-.4]}
  else if(t<.6){oy=.09;M.sparkT=1;M.lookT=[0,.8]}
  else if(t<1.6){oy=.09*(1-eio((t-.6)/1));M.exprT=1}
  else{M.sparkT=0;if(t>2.2){M.exprT=0;M.moment=null}}}
 else if(mo.el==='air'){ // туман: поднимается, рассеивается, собирается
  if(t<2.8){const k=Math.sin(Math.min(t/2.8,1)*Math.PI);oy=.06*k;M.formOv=1-.3*k;M.blurOv=.12*k;M.drops.forEach((d,i)=>{d.lock=1;const a=NOW*1.3+i*1.256;d.x=M.x+Math.cos(a)*M.R*(1.1+.5*k);d.y=M.y+Math.sin(a)*M.R*(.6+.3*k);d.r=M.R*.14*k})}
  else{M.formOv=null;M.blurOv=null;M.drops.forEach(d=>{d.lock=0;d.vx=d.vy=0});M.exprT=1;if(t>3.4){M.exprT=0;M.moment=null}}}
 else{ // земля: сжимается в лепёшку → пружинит вверх → приземляется
  if(t<.6){oy=-.03*eio(t/.6);M.lookT=[0,-.3]}
  else if(t<.75){oy=.1}
  else if(t<1.5){oy=.1*(1-eout((t-.75)/.75))}
  else if(t<1.65){M.v0-=.06;M.exprT=1}
  else if(t>2.3){M.exprT=0;M.moment=null}}
 return[ox,oy]}

/* ---------- действия ---------- */
function toast(txt,col){const t=$('#toast');t.querySelector('span').textContent=txt;typo(t);t.querySelector('i').style.background=col||css(LK.b);t.classList.add('on');clearTimeout(toast.h);toast.h=setTimeout(()=>t.classList.remove('on'),2600)}
function poke(wx,wy){if(M.mode==='sleep'){wake();return}if(LIFE.W.on)return;if(LIFE.tap())return;if(Math.random()<.6)M.waveT=NOW;
 const qx=(wx-M.x)/M.R,qy=(wy-M.y)/M.R;M.poke=[qx,qy,M.poke[2]];M.pokeV+=.7;M.v0-=.35;
 M.exprT=1;M.blushT=1;M.lookT=[qx*.6,qy*.6];if(CR().els.includes('fire')){M.sparkT=1;after(.5,()=>M.sparkT=0)}
 if(CR().has('dog')){M.wag=NOW}
 clearTimeout(poke.h);poke.h=setTimeout(()=>{M.exprT=0;M.blushT=0},1100)}
function hug(){if(M.mode!=='idle'||LIFE.W.on)return;if(window.MECH)MECH.on('hug');LIFE.hugged();M.v0-=.7;M.exprT=4;M.blushT=1;M.glowP=NOW;toast('Обнимашки','#FF8AB8');setTimeout(()=>{M.exprT=0;M.blushT=0},1900)}
function lookAtW(wx,wy){M.lookT=[cl((wx-M.x)/(M.R*3),-1,1),cl((wy-M.y)/(M.R*3),-1,1)];glanceT=2.5;
 if(CR().has('dog')&&M.mode==='idle'&&!M.act){M.act={k:'rush',t0:NOW,x:cl(wx-M.room*D,-ASP*.55,ASP*.55)}}}
function feed(){const today=new Date().toDateString();if(S.feed.day!==today){S.feed.day=today;S.feed.n=0}
 if(!LIFE.canEat()){toast('Не хочет — сытый','#9BE07A');M.exprT=1;setTimeout(()=>M.exprT=0,700);return}if(LIFE.W.on)return;if(M.act||M.mode!=='idle'){if(M.mode==='sleep')toast('Он спит — тише');return}
 M.act={k:'feed',t0:NOW,who:'me'};}
function partnerFeed(){if(S.feed.n>=2)return;M.act={k:'feed',t0:NOW,who:'her'}}
/* засыпание: потянулся → зевнул → глазки слипаются → сон; небо уходит в закат и ночь */
function sleep(){if(M.mode==='sleep'){wake();return}if(M.act||M.mode!=='idle')return;M.mode='yawn';M.moment=null;M.follow=false;M.formOv=M.blurOv=null;M.sleepZ=0;
 M.v0+=.38;M.lookT=[0,.4];toast('Зевает… пора спать','#8F8BFF');updHud();
 after(.8,()=>{if(M.mode!=='yawn')return;M.exprT=2;M.v0-=.3;M.lookT=[0,-.1]});
 after(1.5,()=>{if(M.mode!=='yawn')return;M.exprT=0;M.v0+=.08});
 after(1.9,()=>{if(M.mode!=='yawn')return;M.exprT=2;M.v0-=.12});
 after(2.6,()=>{if(M.mode!=='yawn')return;M.mode='sleep';S.sleep=true;save();updHud();if(window.MECH)MECH.on('sleep')});}
/* пробуждение: рассвет → глазки открываются → потягушки → подпрыгнул */
function wake(){if(M.mode!=='sleep')return;M.mode='waking';S.sleep=false;save();updHud();
 after(1.1,()=>{if(M.mode!=='waking')return;M.exprT=0;M.v0+=.25;M.lookT=[0,.35]});
 after(1.4,()=>{if(M.mode!=='waking')return;blinkPh=0});
 after(2.0,()=>{if(M.mode!=='waking')return;M.v0+=.45;M.sparkT=1;after(.35,()=>M.sparkT=0)});
 after(2.7,()=>{if(M.mode!=='waking')return;M.mode='idle';M.v0-=.2;M.lookT=[0,0];updHud();toast(skyGoal()>.8?'Доброе утро':'Проснулся','#FFC785');if(window.MECH)MECH.on('wake')});}
function goVisit(){if(M.act||M.mode!=='idle'){if(M.mode==='sleep')toast('Сначала разбуди его');return}const to=1-M.room;M.act={k:'fly',t0:NOW,from:M.room,to,x0:M.x,y0:M.y};CAM.follow=true;}

function stepAct(dt){const a=M.act;if(!a)return null;const t=NOW-a.t0;
 if(a.k==='rush'){const tx=M.room*D+a.x;if(t>1.6){M.act=null;return null}M.wag=NOW;return[tx,homeY()+.02]}
 if(a.k==='feed'){ // капля еды падает сверху, малыш тянется и вбирает
  const d=M.drops[4];const col=a.who==='me'?LK.core:hex(S.me.g==='f'?'#7FB6FF':'#FF8AB8');
  if(t<.05){d.lock=1;d.x=M.x+.02;d.y=M.y+.75;d.vx=d.vy=0;d.r=0;a.col=col}
  M.lookT=[cl((d.x-M.x)*4,-1,1),cl((d.y-M.y)*2,-1,1)];
  if(t<1.4){d.r=lerp(d.r,M.R*.2,.08);const k=eio(t/1.4);d.x=M.x+.02*(1-k);d.y=lerp(M.y+.75,M.y+M.R*.95,k)}
  if(t>.9&&t<1.4)M.ryOv=.025*sm((t-.9)/.3);
  if(t>=1.4&&t<1.9){d.x=lerp(d.x,M.x,.15);d.y=lerp(d.y,M.y+M.R*.3,.15);d.r=lerp(d.r,0,.12);M.ryOv=0;if(!a.ate){a.ate=1;M.v0-=.45;M.exprT=1;M.blushT=.7;LK.core=mix3(LK.core,col,.0)}}
  if(t>=1.9){d.lock=0;d.r=0;M.exprT=0;M.blushT=0;M.act=null;S.feed.n++;LIFE.fed();save();updHud();if(window.MECH)MECH.on('feed',a.who);
   if(a.who==='me'){toast(LIFE.L.food>.85?'Сыт и доволен':'Ням! Ещё бы чуть-чуть',css(LK.b));
    // ДЕМО без сервера: партнёр «тоже позаботился» через пару секунд — чтобы огонёк засчитался
    if(!MECH.info().herToday)setTimeout(()=>{toast(`${her()==='она'?'Она':'Он'} тоже заботится`,S.me.g==='f'?'#7FB6FF':'#FF8AB8');MECH.on('feed','her')},3200)}}
  return null}
 if(a.k==='fly'){ // замах → полёт по дуге → приземление и осмотр
  const x1=a.to*D,y1=homeY();
  if(t<.55){const k=eio(t/.55);M.v0-=.012;M.lookT=[a.to>a.from?1:-1,.1];return[a.x0-(a.to>a.from?1:-1)*.04*k,a.y0-.045*k]}
  const ft=1.7;if(t<.55+ft){const k=eio((t-.55)/ft);const x=lerp(a.x0,x1,k),y=lerp(a.y0,y1,k)+Math.sin(k*Math.PI)*.16;if(!a.mid&&k>.5){a.mid=1;M.room=a.to;updHud()}return[x,y]}
  if(!a.land){a.land=1;M.v0-=.4;M.waveT=NOW+.9;M.lookT=[-.8,0];}
  if(t<.55+ft+.6)return[x1,y1];
  if(t<.55+ft+1.3){M.lookT=[.9,.35];return[x1,y1]}
  M.exprT=1;M.blushT=.6;if(t>.55+ft+2.2){M.exprT=0;M.blushT=0;M.act=null;CAM.follow=false;toast(M.room===0?'Вернулся домой':`В гостях у ${her()==='она'?'неё':'него'}`,css(LK.b))}
  return[x1,y1]}
 return null}

/* ---------- онбординг: сцена ---------- */
const OB={stage:S.stage,t0:0};
function setStage(s){OB.stage=s;OB.t0=NOW;S.stage=s;if(s!=='boot')save();if(typeof onStage==='function')onStage(s)}
function obScene(dt){
 const st=OB.stage,t=NOW-OB.t0;
 if(st==='boot'){
  OBT={a:hex('#C3CCFF'),b:hex('#6A63FF'),ra:hex('#5FF2FF'),rb:hex('#FF5CD6'),core:hex('#FF6FC0')};LK.coreA=.85;LK.mat=0;
  M.rx=0;M.ry=.04;M.Rt=.15;
  const conv=Math.max(.6*Math.sin(cl((t-.8)/1.3,0,1)*Math.PI),sm((t-2.3)/1.0));
  M.drops.forEach((d,i)=>{d.lock=1;const a=t*(.9+i*.23)+i*1.256;const rr=M.R*(1.5+.6*Math.sin(t*.7+i))*(1-conv);d.x=M.x+Math.cos(a)*rr;d.y=M.y+Math.sin(a)*rr*.85;d.r=M.R*(.28+.08*Math.sin(t*1.3+i))*(1-conv*.9)});
  M.formT=t<2.3?.1+.35*conv:t<3.2?.72:t<4.3?.8:.12;M.blurT=t<2.2?.16:t<4.3?.05:.35;
  M.eyeAT=t>3.25&&t<4.25?1:0;if(t>3.6&&t<3.62)blinkPh=0;
  if(t>3.4&&t<3.45){M.v0-=.4;impulse3(1,.5)}
  if(t>4.3){M.Rt=.42;M.ry=.3;}
  SC.obT=1;
  if(t>4.3)$('#boot').style.opacity=0;
  if(t>5.1){M.drops.forEach(d=>{d.lock=0;d.r=0});setStage(nextStage())}
  return}
 M.drops.forEach(d=>{if(!M.act&&!(M.moment&&M.moment.el==='air'))d.lock=0});
 if(st==='hello'||st==='pair'){M.rx=Math.sin(NOW*.3)*.06;M.ry=.32+Math.sin(NOW*.4)*.03;M.Rt=.42;M.formT=.12;M.blurT=.34;M.eyeAT=0;
  OBT={a:hex('#DCE6FF'),b:hex(st==='pair'?'#FF8FC8':'#8F8BFF'),ra:hex('#5FF2FF'),rb:hex('#FF5CD6'),core:hex(st==='pair'?'#8F8BFF':'#FF9AD5')};}
 if(st==='gender'){M.rx=0;M.ry=.32;M.Rt=.1;M.formT=.25;M.blurT=.06;M.eyeAT=0}
 if(st==='test'){M.rx=0;M.ry=-.56+Math.sin(NOW*.8)*.01;M.Rt=.12;M.formT=.3;M.blurT=.05;M.eyeAT=0}
 if(st==='egg'){M.rx=EGG.x;M.ry=EGG.y-.01+.008*Math.sin(NOW*1.4);M.formT=.45+.55*EGG.w;M.blurT=.03;
  M.Rt=EGG.done?.19:.14;M.eyeAT=0;LK.appW=EGG.done?1:sm((EGG.w-.3)/.6)*.8;LK.coreA=.75;}
 if(st==='name'){M.rx=0;M.ry=.12+Math.sin(NOW*.9)*.01;M.Rt=.2;M.formT=1;M.blurT=0;M.eyeAT=1;LK.appW=1;}
}

/* ---------- камера ---------- */
CAM.follow=false;
function stepCam(dt){
 const roomX=(CAM.view!==undefined?CAM.view:M.room)*D;let tx=CAM.follow?M.x-(M.x-Math.round(M.x/D)*D)*0:roomX;if(CAM.follow)tx=M.x;
 if(SC.ob>.5)tx=0;
 const w=CAM.follow?5:4.2;CAM.v+=(w*w*(tx-CAM.x)-2*w*CAM.v)*dt;CAM.x+=CAM.v*dt;
 const k=1-Math.exp(-dt*4);CAM.zoom+=(CAM.zt-CAM.zoom)*k;for(let i=0;i<2;i++){CAM.za[i]+=(CAM.zat[i]-CAM.za[i])*k;CAM.zb[i]+=(CAM.zbt[i]-CAM.zb[i])*k}
 if(window.TAB==='look'){CAM.zbt=[M.x-CAM.x,M.y+.02];}}

/* ---------- кадр ---------- */
let spk=0,fpsA=16,slowN=0,slowT=0,LAST0=0,VIS_T=0,ERRN=0;document.addEventListener('visibilitychange',()=>{VIS_T=performance.now();if(!document.hidden&&SCALE<1&&!SLOWHW){SCALE=1;resize()}});const SLOWHW=SCALE<1;
function frame(now){
 if(!man)requestAnimationFrame(frame);
 const t=(now-T0)/1000;let dt=t-LAST;LAST=t;if(dt>.1||dt<0)dt=.016;NOW=t;
 if(!man){const raw=(t-LAST0)*1000,ok0=LAST0>0&&!document.hidden&&performance.now()-VIS_T>1500;LAST0=t;if(ok0){fpsA=lerp(fpsA,Math.min(raw,400),.12);slowT+=raw/1000;
  // fpsA — среднее время кадра в мс. Разовые рывки (клавиатура, шиты, смена вкладок) качество не роняют: нужно 4 медленных кадра подряд.
  // Пол — 0.55 (0.35 на совсем слабом железе), и качество возвращается само, как только кадры снова ровные.
  spk=raw>140?spk+1:0;const MINS=SLOWHW?.35:.55;
  if(spk>=4&&SCALE>MINS){SCALE=Math.max(MINS,SCALE*.8);resize();spk=0;slowT=0;fpsA=20}
  else if(slowT>1.5){if(fpsA>30&&SCALE>MINS){SCALE=Math.max(MINS,SCALE*.9);resize();fpsA=20}else if(fpsA<19.5&&SCALE<1){SCALE=Math.min(1,SCALE*1.12);resize()}slowT=0}}}
 for(let i=CB.length-1;i>=0;i--)if(NOW>=CB[i].t){const f=CB[i].f;CB.splice(i,1);f()}
 try{
 M.ob=OB.stage!=='home';
 if(M.ob){obScene(dt);if(window.obTick)obTick(dt)}
 else{
  OBT=null;SC.obT=0;LK.appW=lerp(LK.appW,1,.05);LK.coreA=lerp(LK.coreA,.55,.05);LK.headW=1;
  const P=per();M.Rt=.27+.01*(window.MECH?MECH.stage():0);M.formT=1;M.blurT=0;M.eyeAT=1;
  let tgt=stepAct(dt);
  if(!tgt){
   if(M.mode==='sleep'){tgt=[M.room*D+Math.sin(NOW*.1)*.02,homeY()-.03];M.sleepZ=lerp(M.sleepZ,1,.02);}
   else if(LIFE.W.on||LIFE.W.shake){tgt=[M.room*D,homeY()]}
   else if(M.mode==='yawn'||M.mode==='waking'){tgt=[M.room*D,homeY()+(M.mode==='yawn'?-.015:.01)];M.sleepZ=lerp(M.sleepZ,M.mode==='yawn'?.4:0,.03)}
   else if(M.follow){tgt=[cl(M.fx,M.room*D-ASP*.6,M.room*D+ASP*.6),cl(M.fy,FY+M.R*.95,.55)];M.sleepZ=lerp(M.sleepZ,0,.1)}
   else{const w=wander(NOW);const mo=stepMoment();
    // маленький прыжок раз в несколько секунд: присел → прыг → мягко приземлился
    if(!M.hopAt)M.hopAt=NOW+rnd(4,7);let hy=0;M.hopK=0;
    if(!M.moment&&NOW>M.hopAt){const k=NOW-M.hopAt;if(k<.22){hy=-.012*Math.sin(k/.22*Math.PI/2);if(!M.hopSq){M.hopSq=1;M.v0-=.18}}else if(k<.75){const u=(k-.22)/.53;hy=.055*Math.sin(u*Math.PI);M.hopK=Math.sin(u*Math.PI);if(!M.hopUp){M.hopUp=1;M.v0+=.12}}else{M.hopAt=NOW+rnd(isCalm()?7:4,isCalm()?12:8);M.hopSq=M.hopUp=0;M.v0-=.14}}
    tgt=[M.room*D+w[0]+mo[0],homeY()+w[1]+mo[1]+hy];M.sleepZ=lerp(M.sleepZ,0,.1);
    if(NOW>M.nextMoment){if(M.nextMoment>0)startMoment();M.nextMoment=NOW+rnd(isCalm()?32:22,isCalm()?50:36)}}}
  if(M.ryOv)tgt=[tgt[0],tgt[1]+M.ryOv];
  M.rx=tgt[0];M.ry=tgt[1];
  if(M.mode==='idle'&&!M.act&&!M.moment&&!M.follow)stepGlance(dt);
  if(M.mode==='sleep'){M.lookT=[0,-.3]}
  // собака виляет всем телом
  if(M.wag&&NOW-M.wag<1.2&&CR().has('dog')){M.rotT=Math.sin(NOW*11)*.06}else if(!CR().has('bird'))M.rotT=0;
  M.exprT=M.mode==='sleep'?2:(M.exprT===2&&M.mode==='idle')?0:M.exprT;
 }
 // плавные значения
 SC.ob=lerp(SC.ob,SC.obT,1-Math.exp(-dt*1.6));if(Math.abs(SC.ob-SC.obT)<.002)SC.ob=SC.obT;
 SC.dim=lerp(SC.dim,(S.sleep&&!M.ob)?.18:0,1-Math.exp(-dt*2));
 {const g=M.ob?.4:skyGoal();const sp=(M.mode==='yawn'||M.mode==='sleep'||M.mode==='waking')?.2:.35;SKY.d+=cl(g-SKY.d,-sp*dt,sp*dt);}
 const fT=M.formOv!=null?M.formOv:M.formT,bT=M.blurOv!=null?M.blurOv:M.blurT;
 M.form=lerp(M.form,fT,1-Math.exp(-dt*3));M.blur=lerp(M.blur,bT,1-Math.exp(-dt*3));M.eyeA=lerp(M.eyeA,M.eyeAT,1-Math.exp(-dt*7));
 const kr=1-Math.exp(-dt*3.2);const R0=M.R;M.R=lerp(M.R,M.Rt,kr);if(Math.abs(M.R-R0)>.0015)M.v0+=(M.R-R0)*1.5;
 M.blush=lerp(M.blush,M.blushT*(S.look.blush?1:.0),1-Math.exp(-dt*5));M.spark=lerp(M.spark,M.sparkT||0,1-Math.exp(-dt*(M.sparkT?10:3)));
 M.expr=M.exprT;
 M.glow=.35+(M.glowP&&NOW-M.glowP<1.5?.6*Math.sin((NOW-M.glowP)/1.5*Math.PI):0);
 // фиксированные подшаги физики 120 Гц
 ACC+=dt;let n=0;while(ACC>=1/120&&n<12){physStep(1/120);ACC-=1/120;n++}if(n>=12)ACC=0;
 stepBlink(dt);stepLook(dt);stepSky(dt);stepCam(dt);
 if(window.uiTick)uiTick(dt);if(window.LIFE)LIFE.step(dt);
 }catch(e){if(ERRN++<1){console.error(e);try{toast('Сбой: '+String(e&&e.message||e).slice(0,80))}catch(_){}}}
 try{renderAll(NOW)}catch(e){if(ERRN++<2)console.error(e)}
}
window.__tick=(n,ms)=>{for(let i=0;i<n;i++)frame(T0+(LAST+ms/1000)*1000)};
window.__perf=()=>({fps:fpsA,scale:SCALE,w:cv.width,h:cv.height});window.__now=()=>NOW;window.__SKY=SKY;window.__CAM=CAM;window.__rs=()=>renderSheet();window.__sleep=()=>sleep();window.__S=S;window.__M=M;window.__OB=OB;window.__set=setStage;window.__EGG=EGG;
window.__M2=M;window.__setExpr=e=>{M.exprT=e;M.expr=e};
