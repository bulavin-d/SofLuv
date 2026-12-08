/* =====================================================================
   SofLuv · погода. Отдельный лёгкий слой поверх неба (2D-холст), а не в шейдере:
   так красивее (глубина, ветер, всплески, молнии) и в разы дешевле для телефона.
   Небо в шейдере только чуть подкрашивается: в дождь холоднее, в солнце теплее.
   Каждая половина неба — своя погода: у тебя твоя, у неё её.
   ===================================================================== */
const WXL=(()=>{
const cv=document.createElement('canvas');cv.id='wx';cv.setAttribute('aria-hidden','true');
const gl0=document.getElementById('gl');gl0.parentNode.insertBefore(cv,gl0.nextSibling);
const x=cv.getContext('2d');let PW=0,PH=0,R=1;
function size(){R=Math.min(window.devicePixelRatio||1,1.5);PW=innerWidth;PH=innerHeight;cv.width=Math.round(PW*R);cv.height=Math.round(PH*R);x.setTransform(R,0,0,R,0,0)}
addEventListener('resize',size);size();
const rnd=(a,b)=>a+Math.random()*(b-a);
/* спрайты: рисуем один раз, потом только копируем — это быстро */
function spr(w,h,f){const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c}
const radial=(cx,stops)=>spr(64,64,(g,w)=>{const r=g.createRadialGradient(32,32,0,32,32,32);stops.forEach(([o,c])=>r.addColorStop(o,c));g.fillStyle=r;g.fillRect(0,0,w,w)});
const SP={
 flake:radial(0,[[0,'rgba(255,255,255,1)'],[.35,'rgba(255,255,255,.95)'],[.6,'rgba(255,255,255,.35)'],[1,'rgba(255,255,255,0)']]),
 bokeh:radial(0,[[0,'rgba(255,255,255,.55)'],[.55,'rgba(255,255,255,.28)'],[1,'rgba(255,255,255,0)']]),
 gold:radial(0,[[0,'rgba(255,246,220,1)'],[.3,'rgba(255,214,150,.7)'],[1,'rgba(255,190,120,0)']]),
 pink:radial(0,[[0,'rgba(255,255,255,1)'],[.3,'rgba(255,200,230,.75)'],[1,'rgba(255,150,210,0)']]),
 cloud:spr(512,256,(g)=>{const puffs=[[150,150,95],[250,120,120],[355,148,92],[205,170,80],[300,175,85],[110,180,60],[410,182,58]];
  puffs.forEach(([cx,cy,r])=>{const q=g.createRadialGradient(cx,cy,0,cx,cy,r);q.addColorStop(0,'rgba(255,255,255,.75)');q.addColorStop(.6,'rgba(255,255,255,.4)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.beginPath();g.arc(cx,cy,r,0,7);g.fill()})}),
 fog:spr(512,128,(g)=>{g.save();g.scale(1,.25);const q=g.createRadialGradient(256,256,0,256,256,256);q.addColorStop(0,'rgba(248,249,255,.85)');q.addColorStop(.6,'rgba(248,249,255,.35)');q.addColorStop(1,'rgba(248,249,255,0)');g.fillStyle=q;g.fillRect(0,0,512,512);g.restore()})};
/* частицы одной половины неба */
function make(t,HW){const P=[];const n={1:150,2:170,7:230,3:40,4:70,5:8,6:6,8:50}[t]||0;
 for(let i=0;i<n;i++){const z=Math.pow(Math.random(),1.25);
  P.push({x:rnd(-HW/2,HW/2),y:rnd(-.1,1.05)*PH,z,ph:rnd(0,6.28),s:rnd(.7,1.3),r:rnd(0,6.28),k:Math.random()})}
 if(t===5)P.forEach((p,i)=>{p.y=rnd(.04,.42)*PH;p.z=i%2?.3:.8});
 if(t===6)P.forEach((p,i)=>{p.y=rnd(.55,.98)*PH;p.z=Math.random()});
 return P}
const H=[0,1].map(()=>({t:-1,a:0,P:[],spl:[],flash:0,next:0}));
let wind=0,T=0,on=false;
function visible(){return OB.stage==='home'&&window.TAB!=='us'&&SC.ob<.3}
function step(dt){const vis=visible();if(!vis){if(on){x.clearRect(0,0,PW,PH);on=false}return}on=true;
 T+=dt;wind=Math.sin(T*.13)*16+Math.sin(T*.41+1)*7;
 x.clearRect(0,0,PW,PH);
 const day=SKY.d;const HW=PW*D/(2*ASP)+60;const gy=toScr(0,FY)[1];
 for(let i=0;i<2;i++){const h=H[i];let t=wxT(i);if(t===8&&day<.5)t=0;
  const cx=toScr(i*D,0)[0];if(cx<-HW||cx>PW+HW){h.a=t===h.t?h.a:0;continue}
  if(t!==h.t){h.a=Math.max(0,h.a-dt*1.6);if(h.a<=0){h.t=t;h.P=make(t,HW);h.spl=[];h.a=0}}else h.a=Math.min(1,h.a+dt*.8);
  if(!h.P.length||h.a<.01)continue;
  draw(h,h.t,dt,cx,HW,gy,day)}}
function edge(px,cx,HW){const d=Math.abs(px-cx)/(HW/2);return d<.78?1:Math.max(0,1-(d-.78)/.22)}
function draw(h,t,dt,cx,HW,gy,day){const A=h.a;const nightK=.55+.45*day;
 if(t===1){ // снег: три глубины, ближние — большие и размытые, как в объективе
  for(const p of h.P){const sp=14+p.z*58;p.y+=sp*dt*p.s;p.x+=(wind*(.3+p.z)+Math.sin(T*.7*p.s+p.ph)*(5+p.z*16))*dt;
   if(p.y>PH+20){p.y=-20;p.x=rnd(-HW/2,HW/2)}if(p.x>HW/2)p.x-=HW;if(p.x<-HW/2)p.x+=HW;
   const px=cx+p.x,e=edge(px,cx,HW);if(px<-40||px>PW+40||e<=0)continue;
   const big=p.z>.8;const sz=big?22+p.z*26:4+p.z*11;x.globalAlpha=A*e*(big?.4:.75+.25*(1-p.z))*nightK;
   x.drawImage(big?SP.bokeh:SP.flake,px-sz/2,p.y-sz/2,sz,sz)}}
 else if(t===2||t===7){ // дождь: тонкие косые штрихи, всплески у земли; гроза — гуще и с молнией
  const ang=.16+wind*.004;const dx=Math.sin(ang),dy=Math.cos(ang);x.lineCap='round';
  for(const p of h.P){const sp=520+p.z*620;p.y+=sp*dt*dy;p.x+=sp*dt*dx;
   const floor=gy-4+p.k*(PH-gy)*.6;
   if(p.y>floor){if(p.z>.45&&h.spl.length<40)h.spl.push({x:p.x,y:floor,t:0,s:.6+p.z});p.y=rnd(-120,-10);p.x=rnd(-HW/2,HW/2)}
   if(p.x>HW/2)p.x-=HW;
   const px=cx+p.x,e=edge(px,cx,HW);if(px<-30||px>PW+30||e<=0)continue;
   const len=9+p.z*26;x.globalAlpha=A*e*(.24+p.z*.42)*nightK;x.lineWidth=.7+p.z*1.2;x.strokeStyle=t===7?'#E4E9FF':'#F2F6FF';
   x.beginPath();x.moveTo(px,p.y);x.lineTo(px-dx*len,p.y-dy*len);x.stroke()}
  x.lineWidth=1;for(let k=h.spl.length-1;k>=0;k--){const s=h.spl[k];s.t+=dt;if(s.t>.35){h.spl.splice(k,1);continue}
   const u=s.t/.35,px=cx+s.x;x.globalAlpha=A*(1-u)*.45*nightK;x.strokeStyle='#FFFFFF';x.beginPath();x.ellipse(px,s.y,2+u*9*s.s,.6+u*2.2*s.s,0,0,7);x.stroke()}
  if(t===7){if(T>h.next){h.flash=1;h.next=T+rnd(5,11)}if(h.flash>0){h.flash=Math.max(0,h.flash-dt*2.6);const f=h.flash;const fl=f>.75?1:f>.55?.25:f>.4?.8:f;
   x.globalAlpha=A*fl*.32;x.fillStyle='#FFFFFF';x.fillRect(Math.max(0,cx-HW/2),0,HW,PH)}}}
 else if(t===3){ // лепестки: кружатся и переворачиваются
  for(const p of h.P){p.y+=(22+p.z*40)*dt*p.s;p.x+=(wind*.8+Math.sin(T*.9+p.ph)*24)*dt;p.r+=dt*(1+p.k);
   if(p.y>PH+20){p.y=-20;p.x=rnd(-HW/2,HW/2)}if(p.x>HW/2)p.x-=HW;if(p.x<-HW/2)p.x+=HW;
   const px=cx+p.x,e=edge(px,cx,HW);if(px<-30||px>PW+30||e<=0)continue;const w=5+p.z*9;
   x.save();x.translate(px,p.y);x.rotate(p.r);x.scale(1,.35+.65*Math.abs(Math.cos(p.r*1.7)));x.globalAlpha=A*e*(.45+p.z*.4);
   const g=x.createLinearGradient(-w,0,w,0);g.addColorStop(0,'#FFC6DA');g.addColorStop(1,'#FFEFF5');x.fillStyle=g;
   x.beginPath();x.ellipse(0,0,w,w*.55,0,0,7);x.fill();x.restore()}}
 else if(t===4){ // искры: поднимаются и мерцают
  for(const p of h.P){p.y-=(10+p.z*22)*dt;p.x+=Math.sin(T*.6+p.ph)*10*dt;if(p.y<-10){p.y=PH+10;p.x=rnd(-HW/2,HW/2)}
   const px=cx+p.x,e=edge(px,cx,HW);if(e<=0)continue;const tw=.5+.5*Math.sin(T*(2+p.k*3)+p.ph);const sz=4+p.z*12;
   x.globalAlpha=A*e*tw*(.35+p.z*.5);x.drawImage(p.k>.5?SP.gold:SP.pink,px-sz/2,p.y-sz/2,sz,sz)}}
 else if(t===5){ // облака: большие мягкие формы плывут в верхней части
  for(const p of h.P){p.x+=(5+p.z*9+wind*.15)*dt;if(p.x>HW/2+260)p.x=-HW/2-260;
   const w=(260+p.z*240)*p.s,hh=w*.5,px=cx+p.x;const e=edge(px,cx,HW);if(px+w/2<0||px-w/2>PW)continue;
   x.globalAlpha=A*e*(.38+p.z*.4)*(.6+.4*day);x.drawImage(SP.cloud,px-w/2,p.y-hh/2,w,hh)}}
 else if(t===6){ // туман: длинные полосы у земли
  for(const p of h.P){p.x+=(4+p.z*6)*dt*(p.k>.5?1:-1);if(p.x>HW/2+300)p.x=-HW/2-300;if(p.x<-HW/2-300)p.x=HW/2+300;
   const w=500+p.z*400,hh=110+p.z*80,px=cx+p.x;x.globalAlpha=A*(.4+p.z*.35)*(.7+.3*day);x.drawImage(SP.fog,px-w/2,p.y-hh/2,w,hh)}}
 else if(t===8){ // солнце: тёплое пятно, лучи и пылинки в свете
  const sx=cx-HW*.28,sy=PH*.1,br=1+.06*Math.sin(T*.5);const g=x.createRadialGradient(sx,sy,0,sx,sy,PW*.75*br);
  g.addColorStop(0,'rgba(255,236,196,.55)');g.addColorStop(.35,'rgba(255,214,170,.18)');g.addColorStop(1,'rgba(255,214,170,0)');x.globalAlpha=A;x.fillStyle=g;x.fillRect(0,0,PW,PH);
  x.save();x.translate(sx,sy);x.rotate(T*.02);for(let k=0;k<5;k++){x.rotate(1.256);x.globalAlpha=A*(.05+.03*Math.sin(T*.4+k));const rg=x.createLinearGradient(0,0,PH*1.1,0);rg.addColorStop(0,'rgba(255,240,210,.9)');rg.addColorStop(1,'rgba(255,240,210,0)');x.fillStyle=rg;
   x.beginPath();x.moveTo(0,0);x.lineTo(PH*1.1,-PH*.07);x.lineTo(PH*1.1,PH*.07);x.fill()}x.restore();
  for(const p of h.P){p.y+=Math.sin(T*.3+p.ph)*6*dt-2*dt;p.x+=Math.cos(T*.25+p.ph)*5*dt;if(p.y<-10)p.y=PH;
   const px=cx+p.x,e=edge(px,cx,HW);const tw=.4+.6*Math.sin(T*(1+p.k)+p.ph)**2;const sz=2+p.z*5;x.globalAlpha=A*e*tw*.7;x.drawImage(SP.gold,px-sz/2,p.y-sz/2,sz,sz)}}
 x.globalAlpha=1}
return{step};})();
window.WXL=WXL;
{const _ut=window.uiTick;window.uiTick=dt=>{if(_ut)_ut(dt);WXL.step(dt)}}
