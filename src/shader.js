/* ======================================================================
   SofLuv · шейдер. Всё рисуется кодом:
   - светлый фон онбординга (пастельные размытые пятна + зерно)
   - комнаты из «пухлых» матовых форм (2D SDF + псевдо-объём)
   - материя (малыш): жидкость в невесомости — моды поверхности, капли,
     кайма, ядро партнёра, материал стихии, искры тока
   - яйцо из жидкого стекла, облака ответов теста
   ====================================================================== */
const VS='attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}';

const FS=`precision highp float;
uniform vec2 uRes,uZA,uZB;uniform float uDay;uniform vec3 uSk[4];uniform vec2 uWx,uCv;uniform float uDirt,uFoam;uniform vec4 uGR[8],uGP[8];uniform vec4 uHT[8];uniform vec4 uFP[6];uniform float uNeck;uniform float uT,uAsp,uCam,uD,uFY,uZoom,uDim,uOb,uDark;
uniform vec4 uObP[3];uniform vec3 uObC[3];
uniform vec4 uOrb[5];uniform vec3 uOrbC[5];
uniform vec2 uP,uM2,uM3,uLook,uLDir;uniform vec3 uStr,uPoke,uLC;uniform vec4 uDrop[5];
uniform vec3 uEyeC,uShp;uniform float uEyeS,uLid,uWave,uTailA,uLimbs,uDarkB;uniform vec2 uPad;
uniform float uR,uM0,uRot,uForm,uBlur,uEyeA,uBlink,uExpr,uBlush,uApp,uAppW,uHead,uMat,uSpark,uGlow,uVis,uCoreA,uSleepZ;
uniform vec3 uBA,uBB,uCore,uRimA,uRimB;
uniform vec4 uEgg,uEggPalm,uEggPalm2;uniform float uEggW,uEggH,uEggLiq;
float hash(vec2 p){p=fract(p*vec2(.1031,.103));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hash(i),hash(i+vec2(1.,0.)),f.x),mix(hash(i+vec2(0.,1.)),hash(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){return vn(p)*.55+vn(p*2.03+7.1)*.3+vn(p*4.1+3.7)*.15;}
float smin(float a,float b,float k){float h=clamp(.5+.5*(b-a)/k,0.,1.);return mix(b,a,h)-k*h*(1.-h);}
float smax(float a,float b,float k){return -smin(-a,-b,k);}
mat2 rot(float a){float c=cos(a),s=sin(a);return mat2(c,s,-s,c);}
float fill(float d,float w){return 1.-smoothstep(-w,w,d);}
vec3 scr(vec3 c,vec3 l){return 1.-(1.-c)*(1.-clamp(l,0.,1.));}
float eout(float t){return 1.-pow(1.-clamp(t,0.,1.),3.);}
float sdRB(vec2 p,vec2 b,float r){vec2 q=abs(p)-b+r;return length(max(q,0.))+min(max(q.x,q.y),0.)-r;}
float dot2(vec2 v){return dot(v,v);}
float sdHeart(vec2 p){p.x=abs(p.x);if(p.y+p.x>1.)return sqrt(dot2(p-vec2(.25,.75)))-sqrt(2.)/4.;return sqrt(min(dot2(p-vec2(0.,1.)),dot2(p-.5*max(p.x+p.y,0.))))*sign(p.x-p.y);}
float sdCap(vec2 p,float h,float r){p.y-=clamp(p.y,-h,h);return length(p)-r;}
float sdTri(vec2 p,vec2 q){p.x=abs(p.x);vec2 a=p-q*clamp(dot(p,q)/dot(q,q),0.,1.);vec2 b=p-q*vec2(clamp(p.x/q.x,0.,1.),1.);float s=-sign(q.y);
 vec2 d=min(vec2(dot(a,a),s*(p.x*q.y-p.y*q.x)),vec2(dot(b,b),s*(p.y-q.y)));return -sqrt(d.x)*sign(d.y);}

/* «пухлый» матовый объём: d — SDF, g — градиент, r — радиус скругления */
vec3 puffy(vec3 base,float d,vec2 g,float r,vec3 lc,float on,float spec){
 float t=clamp(-d/r,0.,1.);float s=1.-t;
 vec2 gn=normalize(g+1e-5);vec3 n=normalize(vec3(gn*s/max(sqrt(1.-s*s),.12),1.));
 vec3 L=normalize(vec3(-.45,.75,.65));float dif=max(dot(n,L),0.);
 float wrap=dot(n,L)*.5+.5;
 vec3 col=base*(.62+.38*wrap)+base*.12*dif;
 col=mix(col,col*vec3(.9,.88,.96),(1.-wrap)*.5);                // холодная тень
 col+=vec3(1.)*spec*pow(max(dot(reflect(-L,n),vec3(0.,0.,1.)),0.),18.)*.5;
 col+=base*.18*pow(1.-n.z,2.);                                   // подповерхностный край
 col+=lc*on*.12*max(n.x*.5+n.y*.2,0.);
 return col;}

/* ---------- небо пары: две половины цвета, время суток, погода ---------- */
vec4 dayW(float d){float n=1.-smoothstep(0.,.4,d),dw=smoothstep(.6,1.,d),sw=smoothstep(.4,.6,d)*(1.-dw);return vec4(n,max(0.,1.-n-sw-dw),sw,dw);}
vec3 skyCol(vec2 p){
 float k=smoothstep(uD*.15,uD*.85,p.x);
 vec3 top=mix(uSk[0],uSk[2],k),bot=mix(uSk[1],uSk[3],k);
 float lx=p.x-uD*floor(p.x/uD+.5);
 vec3 c=mix(bot,top,smoothstep(-1.2,1.1,p.y*.85-lx*.5));
 vec2 b=vec2(lx+.55,p.y-.6);c=mix(c,mix(top,vec3(1.),.4),.38*exp(-dot(b,b)/.45));
 // канвас половины: мягкие формы на фоне
 float cv=k<.5?uCv.x:uCv.y;float ca=smoothstep(0.,.3,abs(k-.5));
 if(cv>.5&&ca>.01){vec3 li=mix(top,vec3(1.),.45),dk=mix(bot,vec3(0.,0.,.1),.12);float t=uT;vec2 u=vec2(lx,p.y);
  if(cv<1.5){ // пятна
   c=mix(c,li,ca*.32*(1.-smoothstep(-.3,.3,length(u-vec2(-.42+.06*sin(t*.09),.52+.05*cos(t*.07)))-.4)));
   c=mix(c,dk,ca*.22*(1.-smoothstep(-.35,.35,length(u-vec2(.5+.06*cos(t*.08),-.45+.04*sin(t*.06)))-.5)));
   c=mix(c,li,ca*.2*(1.-smoothstep(-.18,.18,length(u-vec2(.4+.04*sin(t*.11),.66))-.16)));}
  else if(cv<2.5){ // волны
   for(int i=0;i<3;i++){float fi=float(i);float y=-.32-fi*.22+.05*sin(u.x*2.2+t*.25+fi*1.7)+.03*sin(u.x*5.+fi);c=mix(c,mix(li,dk,fi/2.),ca*(.32+fi*.1)*smoothstep(.03,-.03,u.y-y));}}
  else if(cv<3.5){ // кольца вокруг малыша
   float r=length(u-vec2(0.,-.02));for(int i=0;i<4;i++){float fi=float(i);c=mix(c,li,ca*(.22-fi*.04)*(1.-smoothstep(.006,.02,abs(r-.42-fi*.24-.01*sin(t*.6+fi)))));}}
  else if(cv<4.5){ // арка
   vec2 a=u-vec2(0.,-.14);float ad=min(sdRB(a-vec2(0.,-.25),vec2(.36,.45),0.),length(a-vec2(0.,.2))-.36);c=mix(c,li,ca*.45*(1.-smoothstep(-.02,.02,ad)));
   c=mix(c,dk,ca*.25*(1.-smoothstep(-.02,.02,abs(ad+.0)-.004))*0.);}
  else{ // горошек
   vec2 g=u*7.+vec2(0.,t*.05);vec2 f=fract(g)-.5;float h=step(.5,fract((floor(g.x)+floor(g.y))*.5));c=mix(c,li,ca*.3*(1.-smoothstep(.07,.11,length(f)))*(.4+.6*smoothstep(-1.,.6,u.y)));}}
 vec4 W=dayW(uDay);
 vec3 su=mix(c*vec3(.86,.8,1.),vec3(1.,.6,.48),smoothstep(.5,-1.,p.y)*.6),ev=c*vec3(.6,.54,.86)+vec3(.03,.02,.09),ni=mix(c*.2,vec3(.035,.045,.12),.62);
 return c*W.w+su*W.z+ev*W.y+ni*W.x;}
vec3 sky(vec2 p){
 vec3 c=skyCol(p);vec4 W=dayW(uDay);
 // звёзды ночью: мягкие, мерцают
 float st=W.x+.35*W.y;if(st>.01){vec2 g=p*26.;vec2 ce=floor(g);float h=hash(ce);vec2 f=fract(g)-.5-(vec2(hash(ce+1.),hash(ce+2.))-.5)*.6;
  c+=vec3(1.,.97,.9)*st*step(.9,h)*(1.-smoothstep(.0,.05,length(f)-.012))*(.5+.5*sin(uT*1.4+h*60.))*smoothstep(-.5,.4,p.y);}
 // погода своей половины: здесь только настроение света, сами снег/дождь/облака — отдельный лёгкий слой (wx.js)
 float k=smoothstep(uD*.15,uD*.85,p.x);float ty=k<.5?uWx.x:uWx.y;float wa=smoothstep(0.,.3,abs(k-.5));
 if(ty>.5&&wa>.01){
  if(ty<1.5)c=mix(c,c*vec3(.96,.98,1.03)+vec3(.04),.5*wa);                                   // снег: светлее, прохладнее
  else if(ty<2.5)c=mix(c,c*vec3(.8,.85,.95)+vec3(.02,.03,.06),.55*wa);                       // дождь: холоднее, приглушённо
  else if(ty>6.5&&ty<7.5)c=mix(c,c*vec3(.62,.64,.78)+vec3(.02,.02,.06),.6*wa);               // гроза: темнее
  else if(ty>4.5&&ty<5.5)c=mix(c,mix(c,vec3(.93,.94,.98),.3),.6*wa);                         // облака: мягче
  else if(ty>5.5&&ty<6.5)c=mix(c,vec3(.9,.91,.95),.3*smoothstep(.9,-.9,p.y)*wa);             // туман
  else if(ty>7.5){vec2 s=p-vec2(-.55+uD*floor(p.x/uD+.5),.85);c=scr(c,vec3(1.,.84,.6)*.32*exp(-dot(s,s)/.5)*wa);} // солнце
 }
 return c;}
/* ---------- фон онбординга: белый, пастельные пятна ---------- */
vec3 obBG(vec2 p){
 vec3 c=mix(vec3(.965,.962,.98),vec3(.985,.982,.99),smoothstep(-1.,1.,p.y));
 for(int k=0;k<3;k++){vec4 b=uObP[k];float fk=float(k);vec2 bp=b.xy+.05*vec2(sin(uT*.21+fk*2.),cos(uT*.17+fk));vec2 d=(p-bp)/b.z;c=mix(c,uObC[k],b.w*exp(-dot(d,d)));}
 return c;}

/* ---------- облака ответов (мягкие, с хроматикой) ---------- */
vec3 orbs(vec3 c,vec2 p){
 for(int i=0;i<5;i++){vec4 o=uOrb[i];if(o.w<.003)continue;vec2 d=p-o.xy;float fi=float(i);
  d*=1.+.08*sin(atan(d.y,d.x)*2.+uT*.7+fi*1.3);float r=length(d)/o.z;
  vec3 oc=uOrbC[i];
  c=mix(c,oc*.97,o.w*.92*exp(-r*r*1.15));
  c=mix(c,mix(oc,vec3(1.),.2),o.w*.35*exp(-r*r*4.));
  c+=vec3(.3,-.05,.35)*o.w*.06*exp(-pow(r-1.,2.)*6.);}
 return c;}

/* ---------- материя ---------- */
float matter(vec2 q,float t){
 float a=atan(q.y,q.x+1e-5);
 vec2 s=vec2(q.x*.92*(1.+.05*q.y),q.y*1.05+.02);
 float rr=1.+uM0+uM2.x*cos(2.*a)+uM2.y*sin(2.*a)+uM3.x*cos(3.*a)+uM3.y*sin(3.*a);
 float d=length(s)-rr;
 d=smax(d,-q.y-.86,.3);                                          // мягкое плоское дно, как у моти
 float fo=uForm*step(.5,uForm);
 // форма стихии: огонь — язычок пламени, вода — волнистый низ, воздух — облачные бугорки
 if(uShp.x>.01){float fl=1e3;for(int k=0;k<3;k++){float fk=float(k)-1.;vec2 f=q-vec2(fk*.36,.72-abs(fk)*.12);f.x+=.04*sin(t*3.1+fk*2.+q.y*6.)*smoothstep(-.1,.4,f.y);float h=.34-abs(fk)*.1;fl=min(fl,sdTri(vec2(f.x,h+.12-f.y),vec2(.17,h))-.07);}d=mix(d,smin(d,fl,.2),uShp.x*uForm);}
 if(uShp.y>.01){d=smax(d,-q.y-1.05,.2);d+=uShp.y*uForm*smoothstep(-.45,-1.,q.y)*.07*sin(q.x*10.+t*2.);}
 if(uShp.z>.01)d-=uShp.z*uForm*.07*max(0.,sin(a*6.+.6))*smoothstep(-.2,.6,q.y);
 if(fo>.01&&uLimbs>.5){
  // пушистый контур
  d+=fo*(.012*(vn(vec2(a*7.,1.3))-.5)+.005*sin(a*38.));
  // лапки снизу
  vec2 f1=q-vec2(-.33,-.9-uPad.x),f2=q-vec2(.33,-.9-uPad.y);
  float ft=min(length(f1/vec2(.21,.13))-1.,length(f2/vec2(.21,.13))-1.)*.13;d=smin(d,ft,.07);
  // ручки
  vec2 a1=rot(.5+uWave*.9)*(q-vec2(-.9,-.32)),a2=rot(-.5)*(q-vec2(.9,-.32));
  float ar=min(length(a1/vec2(.13,.2))-1.,length(a2/vec2(.13,.2))-1.)*.13;d=smin(d,ar,.08);
  // хвостик
  if(uApp>.5){float tl;float w=uTailA;
   if(uApp<1.5){vec2 tp=rot(w*.4)*(q-vec2(.75,-.6));vec2 c1=vec2(.32,.2),c2=vec2(.42,.6);float a0=sdCap(rot(-.9)*(tp-vec2(.16,.1)),.14,.075),a1b=sdCap(rot(-.15)*(tp-c1-vec2(.04,.17)),.16,.07);tl=smin(a0,a1b,.06);tl=smin(tl,length(tp-c2-vec2(0.,.08))-.09,.05);}
   else if(uApp<2.5){vec2 tp=rot(w*1.)*(q-vec2(.82,-.55));tl=sdCap(rot(-.7)*(tp-vec2(.14,.1)),.13,.07);}
   else if(uApp<3.5){vec2 tp=rot(w*.5)*(q-vec2(.85,-.62));tl=min(sdCap(rot(-1.)*(tp-vec2(.12,.05)),.1,.05),sdCap(rot(-1.4)*(tp-vec2(.14,-.02)),.1,.05));}
   else{vec2 tp=rot(w*.5)*(q-vec2(.8,-.75));tl=sdCap(rot(-1.25)*(tp-vec2(.2,.05)),.2,.1);}
   d=smin(d,tl,.06);}
 }
 float uf=1.-uForm;
 if(uf>.01)d+=uf*(fbm(q*1.5+vec2(t*.25,-t*.2))-.5)*.75;
 // уши/хохолок по зверю
 if(uAppW>.01){float ap=1e3,k2=.16;
  if(uApp<1.5){vec2 e=rot(-.35)*(q-vec2(-.55,.74));vec2 f=rot(.35)*(q-vec2(.55,.74));ap=min(sdTri(vec2(e.x,.46-e.y),vec2(.28,.48))-.09,sdTri(vec2(f.x,.46-f.y),vec2(.28,.48))-.09);}
  else if(uApp<2.5){float fl=.1*sin(t*2.)+uM2.x*2.;vec2 e=rot(.45+fl)*(q-vec2(-.82,.36));vec2 f=rot(-.45-fl)*(q-vec2(.82,.36));ap=min((length(e/vec2(.2,.38))-1.)*.2,(length(f/vec2(.2,.38))-1.)*.2);k2=.11;}
  else if(uApp<3.5){for(int i=0;i<3;i++){float fi=float(i)-1.;vec2 e=rot(fi*.45+.1*sin(t*2.2+fi)-uM2.y)*(q-vec2(fi*.13,.92-abs(fi)*.05));ap=min(ap,sdTri(vec2(e.x,.34-e.y),vec2(.07,.34))-.04);}k2=.09;}
  else{ap=min(length(q-vec2(-.6,.8))-.16,length(q-vec2(.6,.8))-.16);k2=.1;}
  d=mix(d,smin(d,ap,k2),uAppW*uForm);}
 vec2 pk=q-uPoke.xy;d+=uPoke.z*.25*exp(-dot(pk,pk)/.08);
 return d;}
vec2 toQ(vec2 p){
 vec2 g=p-uP;vec2 dir=uStr.xy;float e=uStr.z;
 float a=dot(g,dir);vec2 pe=g-a*dir;g=a*dir/(1.+e)+pe*sqrt(1.+e);  // вытягивание вдоль скорости (объём сохраняется)
 vec2 q=rot(-uRot)*g/uR;return q;}
float matterW(vec2 p,float t){
 float d=matter(toQ(p),t);
 for(int i=0;i<5;i++){vec4 dr=uDrop[i];if(dr.z<.002)continue;float dd=(length(p-dr.xy)-dr.z)/uR;d=smin(d,dd,.32);}
 return d;}

/* ---------- малыш: чистый мягкий объём, свет сверху-слева, крупные глаза ---------- */
float aSoft(float d,float pr){return 1.-smoothstep(-.035-pr,.03+pr,d);}
vec3 accTone(vec3 col,vec2 q,vec2 c0,float t){vec3 o=mix(col*.86,mix(col,vec3(1.),.35),smoothstep(-.2,.25,dot(q-c0,normalize(vec2(-.55,.75)))));return o+(hash(q*400.+fract(t*2.)*17.)-.5)*.06;}
vec3 accHead(vec3 c,vec2 q,float pr,float ea,float t){
 if(uHead<.5)return c;float hd=1e3;vec3 hc=vec3(1.);vec2 c0=vec2(0.,1.);
 if(uHead<1.5){ // нимб: мягкое светящееся кольцо
  vec2 h=vec2(q.x/.55,(q.y-1.22-.03*sin(t*1.5))/.12);float r=length(h);c=scr(c,vec3(1.,.9,.6)*.5*exp(-pow((r-1.)*2.2,2.))*ea);hd=(abs(r-1.)-.16)*.1;hc=vec3(1.,.93,.66);c0=vec2(0.,1.22);}
 else if(uHead<2.5){ // бантик: два мягких лепестка
  vec2 e=rot(.28)*(q-vec2(.5,.86));hd=min(length((e-vec2(-.15,0.))/vec2(.16,.11))-1.,length((e-vec2(.15,0.))/vec2(.16,.11))-1.)*.11;hd=min(hd,length(e)-.06);hc=vec3(1.,.55,.72);c0=vec2(.5,.86);}
 else if(uHead<3.5){ // бутон-росток
  vec2 s0=q-vec2(.05,.95);float stem=sdCap(rot(-.15)*(s0-vec2(0.,.12)),.12,.022);float leaf=length(rot(.9)*(s0-vec2(.13,.14))/vec2(.13,.06))-1.;leaf*=.06;
  float bud=length((s0-vec2(-.02,.3))/vec2(.11,.13))-1.;bud*=.11;
  c=mix(c,accTone(vec3(.42,.78,.5),q,s0,t),aSoft(min(stem,leaf),pr)*ea);hd=bud;hc=vec3(1.,.62,.72);c0=vec2(-.02,1.25);}
 else if(uHead<4.5){ // шапочка: мягкий купол + помпон
  float cap=max(length((q-vec2(0.,.6))/vec2(.88,.62))-1.,.52-q.y)*.45;float pom=length(q-vec2(0.,1.27))-.15;
  c=mix(c,accTone(vec3(1.,.55,.5),q,vec2(0.,.9),t),aSoft(cap,pr)*ea);
  c=mix(c,accTone(vec3(.95,.48,.45),q,vec2(0.,.55),t),aSoft(max(cap,abs(q.y-.58)-.09),pr)*ea);
  hd=pom;hc=vec3(1.,.96,.93);c0=vec2(0.,1.27);}
 else if(uHead<5.5){ // наушники: мягкая дуга и подушки
  float band=max(abs(length((q-vec2(0.,.12))/vec2(1.04,1.))-1.)-.05,.2-q.y);c=mix(c,accTone(vec3(.94,.94,.98),q,vec2(0.,1.1),t),aSoft(band,pr)*ea);
  hd=min(length((q-vec2(-1.,.12))/vec2(.14,.24))-1.,length((q-vec2(1.,.12))/vec2(.14,.24))-1.)*.14;hc=vec3(.72,.66,1.);c0=vec2(0.,.4);}
 else if(uHead<6.5){ // корона: три мягких зубца
  vec2 k=(q-vec2(0.,1.12))/1.15;float base=sdRB(k,vec2(.34,.07),.05);float tth=1e3;for(int i=0;i<3;i++){float fi=float(i)-1.;tth=min(tth,length((k-vec2(fi*.24,.14+.04*(1.-abs(fi))))/vec2(.09,.14))-1.);}
  hd=min(base,tth*.09);hc=vec3(1.,.84,.45);c0=vec2(0.,1.1);c=scr(c,vec3(1.,.85,.5)*.25*exp(-max(hd,0.)*20.)*ea);}
 else{ // звёздочка-заколка
  vec2 k=rot(.3)*(q-vec2(.55,.8));float a=atan(k.y,k.x);float r=length(k);hd=r-(.1+.05*cos(a*5.));hc=vec3(1.,.9,.5);c0=vec2(.55,.8);c=scr(c,vec3(1.,.9,.6)*.35*exp(-max(hd,0.)*18.)*ea*(.7+.3*sin(t*3.)));}
 return mix(c,accTone(hc,q,c0,t),aSoft(hd,pr)*ea);}
vec3 accNeck(vec3 c,vec2 q,float pr,float ea,float d){
 if(uNeck<.5)return c;
 if(uNeck<1.5){ // шарфик: мягкая лента + хвостик
  float y0=-.3+.04*q.x;float sc=max(abs(q.y-y0)-.11,d-.03);float tail=sdRB(rot(-.12)*(q-vec2(.4,-.58)),vec2(.09,.22),.07);
  float s=smin(sc,tail,.04);c=mix(c,accTone(vec3(1.,.72,.42),q,vec2(0.,-.2),uT),aSoft(s,pr)*ea);}
 else if(uNeck<2.5){ // бабочка
  vec2 b=q-vec2(0.,-.34);float w=min(length((b-vec2(-.12,0.))/vec2(.13,.09))-1.,length((b-vec2(.12,0.))/vec2(.13,.09))-1.)*.09;w=min(w,length(b)-.045);
  c=mix(c,accTone(vec3(.32,.3,.42),q,vec2(0.,-.3),uT),aSoft(w,pr)*ea);}
 else{ // колокольчик
  vec2 b=q-vec2(0.,-.42-.012*sin(uT*5.));float bell=max(length((b-vec2(0.,.02))/vec2(.1,.11))-1.,-b.y-.07)*.1;float rope=max(abs(q.y+.3+.03*q.x)-.025,d-.02);
  c=mix(c,accTone(vec3(1.,.55,.6),q,vec2(0.,-.3),uT),aSoft(rope,pr)*ea);c=mix(c,accTone(vec3(1.,.82,.42),q,vec2(0.,-.4),uT),aSoft(bell,pr)*ea);}
 return c;}
vec3 creature(vec3 c,vec2 p,float px){
 vec2 g=p-uP;float far=dot(g,g);
 float maxd=uR*3.2;for(int i=0;i<5;i++){if(uDrop[i].z>.002)maxd=max(maxd,length(uDrop[i].xy-uP)+uDrop[i].z*3.);}
 if(far>maxd*maxd)return c;
 float t=uT;vec2 q=toQ(p);
 float d=matterW(p,t);
 float mat=uMat;
 // 2D: плоское тело, мягкий размытый край, «неопознанная» дрожь контура и зерно
 float wob=mat<.5?.03:mat<1.5?0.:mat<2.5?.015:mat<3.5?.02:.025;
 float dd=d+wob*(fbm(q*1.4+vec2(t*.22,-t*.17))-.5)*2.;
 float soft=mat<.5?.09:mat<1.5?.012:mat<2.5?.05:mat<3.5?.1:.06;
 float bl=px/uR*1.2+soft+uBlur+(1.-uForm)*.16;
 vec2 L=normalize(vec2(-.55,.75));
 if(mat>2.5&&mat<3.5){c=mix(c,mix(uBB,uBA,.5),.38*uVis*exp(-max(dd,0.)*3.2));c=scr(c,uBA*.35*uVis*exp(-max(dd,0.)*6.));}  // сияние вокруг
 if(mat>3.5){ // мираж: цветные смещённые копии контура
  float dc=matterW(p+vec2(uR*.07,0.),t)+wob*(fbm(q*1.4+vec2(t*.22,-t*.17))-.5)*2.,dm=matterW(p-vec2(uR*.07,0.),t);
  c=mix(c,vec3(.35,.95,1.),.55*uVis*(1.-smoothstep(-bl,bl,dc)));c=mix(c,vec3(1.,.35,.85),.5*uVis*(1.-smoothstep(-bl,bl,dm)));}
 float al=(1.-smoothstep(-bl,bl,dd))*uVis;
 if(al>.002){
  float lf=clamp(.5+dot(q,L)*.45,0.,1.);
  vec3 bc=mix(uBB,uBA,smoothstep(.05,1.,lf)*.85);
  if(mat>2.5&&mat<3.5)bc=mix(bc,mix(uBA,vec3(1.),.5),.45*exp(-dot(q-vec2(-.1,.1),q-vec2(-.1,.1))/.35));
  float gr=mat<.5?.07:mat<1.5?.025:mat<2.5?.24:.06;
  float h=hash(floor(p*uRes.y*(mat>1.5&&mat<2.5?.5:1.))+fract(t*2.)*31.);
  bc+=(h-.5)*gr;
  if(uDirt>.01){float gy=dot(bc,vec3(.3,.59,.11));bc=mix(bc,mix(vec3(gy),vec3(.55,.45,.35),.35),uDirt*.45);
   for(int k=0;k<7;k++){float fk=float(k);vec2 sp=vec2(hash(vec2(fk,1.))-.5,hash(vec2(fk,2.))-.6)*1.3;float rr=.07+.07*hash(vec2(fk,3.));
    float sd=length((q-sp)*vec2(1.,1.25))-rr+.012*sin(atan(q.y-sp.y,q.x-sp.x)*3.+fk);bc=mix(bc,vec3(.45,.36,.28),fill(sd,.05)*smoothstep(fk/7.,fk/7.+.15,uDirt)*.55);}}
  if(uSpark>.01){bc=mix(bc,vec3(1.),uSpark*.35);c=mix(c,mix(uBA,vec3(1.),.5),uSpark*.3*exp(-max(d,0.)*8.));}
  c=mix(c,bc,al);}
 if(uFoam>.01){float fm=0.;for(int k=0;k<6;k++){vec4 f=uFP[k];if(f.z<.01)continue;for(int j=0;j<5;j++){float fj=float(j);vec2 o=vec2(cos(fj*2.4+f.w),sin(fj*2.4+f.w))*f.z*.6;
   float bd=length(q-f.xy-o)-f.z*(.55+.25*hash(vec2(fj,f.w)));fm=max(fm,fill(bd,.04));}}
  vec3 fc=mix(vec3(1.),vec3(.86,.92,1.),.3);c=mix(c,fc,fm*uFoam*.95*uVis);}
 // ---- глаза ----
 float ea=uEyeA*uForm*uVis;
 if(ea>.01){
  float pr=px/uR*1.2;vec2 lk=uLook*vec2(.12,.08);
  float hap=(uExpr>.5&&uExpr<1.5)?1.:0.,slp=(uExpr>1.5&&uExpr<2.5)?1.:0.,sur=(uExpr>2.5&&uExpr<3.5)?1.:0.;
  vec3 ink=vec3(.06,.05,.09);float bk=clamp(1.-.95*uBlink,.06,1.);
  if(uExpr>3.5&&uExpr<4.5){ // любовь: глаза-сердечки
   float hd=1e3;for(int i=0;i<2;i++){float sg=i==0?-1.:1.;float sc=.3*(1.+.06*sin(uT*9.));vec2 e=(q-vec2(sg*.28,-.16)-lk*.5)/sc;hd=min(hd,sdHeart(e)*sc);}
   float gr=(hash(q*500.+fract(uT*3.)*13.)-.5)*.08;
   c=scr(c,vec3(1.,.45,.62)*.45*exp(-max(hd,0.)*18.)*ea);
   vec3 hc=mix(vec3(1.,.36,.55),vec3(1.,.72,.82),smoothstep(-.06,.02,-hd-.03))+gr;
   c=mix(c,hc,(1.-smoothstep(-.03,.025,hd))*ea);}
  else if(uExpr>4.5&&uExpr<5.5){ // грусть: глаза вниз, приопущены, слезинка
   float ed=1e3;for(int i=0;i<2;i++){float sg=i==0?-1.:1.;vec2 e=q-vec2(sg*.28,-.07);float d0=(length(e/vec2(.12,.13))-1.)*.12;float lid=e.y-.02+sg*e.x*.35;ed=min(ed,max(d0,lid));}
   c=mix(c,ink,fill(ed,pr)*ea);vec2 tq=q-vec2(-.3,-.24-.06*fract(uT*.4));c=mix(c,vec3(.6,.85,1.),fill(length(tq*vec2(1.,.75))-.035,pr)*ea*(1.-fract(uT*.4)));}
  else if(uExpr>5.5){ // смех: >  <
   float w2=1e3;for(int i=0;i<2;i++){float sg=i==0?-1.:1.;vec2 e=q-vec2(sg*.27,-.03);e.x*=sg;float l1=sdCap(rot(.55)*(e-vec2(-.06,.04)),.065,.026),l2=sdCap(rot(-.55)*(e-vec2(-.06,-.04)),.065,.026);w2=min(w2,min(l1,l2));}
   c=mix(c,ink,fill(w2,pr)*ea);}
  else if(slp>.5||hap>.5){float w2=1e3;for(int i=0;i<2;i++){float sg=i==0?-1.:1.;vec2 e=q-vec2(sg*.27,-.02)-lk*.4;
    if(slp>.5){e.y+=e.x*e.x*2.;w2=min(w2,sdRB(e,vec2(.1,0.),.028));}
    else{vec2 hh=e+vec2(0.,.06);w2=min(w2,hh.y>0.?abs(length(hh)-.1)-.03:length(vec2(abs(hh.x)-.1,hh.y))-.03);}}
   c=mix(c,ink,fill(w2,pr)*ea);}
  else if(uEyeS<.5){ // блестяшки: большие глянцевые глаза с двумя бликами
   float ed=1e3,hl=1e3;
   for(int i=0;i<2;i++){float sg=i==0?-1.:1.;vec2 e=q-vec2(sg*.3,-.04)-lk;vec2 es=vec2(.15,.18)*(1.+.12*sur);
    vec2 ee=vec2(e.x,e.y/bk);float d0=(length(ee/es)-1.)*es.x;ed=min(ed,d0);
    float h0=min(length(ee-vec2(-.045,.065))-.058,length(ee-vec2(.06,-.07))-.026);hl=min(hl,max(h0,d0));}
   c=mix(c,ink,fill(ed,pr)*ea);vec3 shine=mix(ink,vec3(.35,.38,.6),.6);
   c=mix(c,shine,fill(ed+.05,.06)*ea*.0);
   c=mix(c,vec3(1.),fill(hl,pr)*ea*step(.3,bk));}
  else if(uEyeS<1.5){ // визор: белая плашка с двумя зрачками
   vec2 v=rot(.07)*(q-vec2(.02,.02)-lk*.35);vec2 vs=vec2(.44,.2*bk*(1.+.15*sur));
   float vd=sdRB(v,vs,min(vs.y,.2));
   float pr2=1e3,hl=1e3;for(int i=0;i<2;i++){float sg=i==0?-1.:1.;vec2 e=v-vec2(sg*.2,-.01)-lk*.9;e.y/=bk;pr2=min(pr2,length(e)-.155*(1.+.1*sur));hl=min(hl,length(e-vec2(-.05,.05))-.04);}
   pr2=max(pr2,vd);vec3 vc=vec3(1.);vc=mix(vc,ink,fill(pr2,pr));vc=mix(vc,vec3(1.),fill(max(hl,pr2),pr)*step(.3,bk));
   c=mix(c,vc,fill(vd,pr)*ea);}
  else if(uEyeS<2.5){ // глазища
   float wd=1e3,pd=1e3,hd=1e3;
   for(int i=0;i<2;i++){float sg=i==0?-1.:1.;vec2 e=q-vec2(sg*.22,0.)-lk*.35;e.y/=bk;float w0=length(e)-.2*(1.+.12*sur);wd=min(wd,w0);vec2 pp=e-lk*.9-vec2(.02,-.03);
    float p0=max(length(pp)-.12,w0);pd=min(pd,p0);hd=min(hd,max(length(pp-vec2(-.04,.045))-.038,p0));}
   c=mix(c,vec3(1.),fill(wd,pr)*ea);c=mix(c,ink,fill(pd,pr)*ea);c=mix(c,vec3(1.),fill(hd,pr)*ea*step(.3,bk));}
  else if(uEyeS<3.5){ // бусинки
   float eyes=1e3,hl=1e3;for(int i=0;i<2;i++){float sg=i==0?-1.:1.;vec2 e=q-vec2(sg*.26,-.03)-lk;e.y/=bk;float d0=length(e)-.09*(1.+.3*sur);eyes=min(eyes,d0);hl=min(hl,max(length(e-vec2(-.025,.03))-.022,d0));}
   c=mix(c,ink,fill(eyes,pr)*ea);c=mix(c,vec3(1.),fill(hl,pr)*ea*.9*step(.3,bk));}
  else{ // звёздочки
   float sd=1e3;for(int i=0;i<2;i++){float sg=i==0?-1.:1.;vec2 e=q-vec2(sg*.27,-.02)-lk;e.y/=bk;float an=atan(e.y,e.x)+uT*.4*sg;float rr=.14*(.62+.38*cos(an*5.)*.5+.19);sd=min(sd,length(e)-rr*(1.+.15*sin(uT*3.)));}
   c=scr(c,vec3(1.,.9,.5)*.6*exp(-max(sd,0.)*25.)*ea);c=mix(c,vec3(1.,.97,.8),fill(sd,pr)*ea);c=mix(c,vec3(1.,.8,.35),fill(sd+.03,pr)*ea*.6);}
  // румянец
  float bls=uBlush*ea;
  {vec2 b1=(q-vec2(-.46,-.2))/vec2(1.,.6),b2=(q-vec2(.46,-.2))/vec2(1.,.6);c=mix(c,vec3(1.,.5,.66),bls*.6*(exp(-dot(b1,b1)/.01)+exp(-dot(b2,b2)/.01)));}
  c=accNeck(c,q,pr,ea,d);
  c=accHead(c,q,pr,ea,t);
 }
 // сон: пузырьки
 if(uSleepZ>.01){for(int k=0;k<3;k++){float fk=float(k);float ph=fract(t*.18+fk/3.);vec2 bp=uP+vec2(uR*(.6+.25*sin(ph*6.+fk)),uR*(.9+ph*1.6));float r=uR*.06*(1.+ph);
  float bd=length(p-bp)-r;c=mix(c,mix(c,vec3(1.),.7),fill(abs(bd)-r*.1,px)*uSleepZ*(1.-ph)*.9);}}
 return c;}

/* ---------- яйцо из жидкого стекла ---------- */
float eggD(vec2 q,float t){vec2 s=vec2(q.x*(1.+.13*q.y),q.y*.8);float d=length(s)-1.;
 float a=atan(q.y,q.x);d+=(.004+.03*uEggLiq)*sin(a*3.+t*1.3)*sin(a*2.-t*.9)+uEggW*.006*sin(length(q)*12.-t*4.);return d;}
vec3 egg(vec3 c,vec2 p,float px){
 vec2 q=(p-uEgg.xy)/uEgg.z;float t=uT;float A=uEgg.w;float H=uEggH;
 float shell=A*(1.-smoothstep(.0,.3,H));
 // тень и каустика на полу/фоне
 c*=1.-.1*shell*exp(-pow(q.x/1.,2.)-pow((q.y+1.32)/.14,2.));
 c+=mix(uRimA,uRimB,.5)*.08*shell*exp(-pow(q.x/.5,2.)-pow((q.y+1.3)/.1,2.));
 float d=eggD(q,t);
 float pr=px/uEgg.z;
 if(d<.2&&shell>.001){
  float inside=fill(d,pr*1.2+.004);
  float fr=smoothstep(-.42,0.,d);fr*=fr;
  float an=atan(q.y,q.x);
  vec3 gc=c*mix(vec3(1.),vec3(.97,.96,1.),.6);
  vec3 disp=mix(uRimA,uRimB,.5+.5*sin(an*1.3+t*.35));
  gc=mix(gc,mix(gc,disp,.35),fr*.6);                                          // плоский цветной край стекла
  gc=mix(gc,vec3(1.),.75*fill(length((rot(.6)*(q-vec2(-.45,.42)))/vec2(.06,.16))-1.,.15));
  gc+=vec3(1.,.72,.5)*uEggPalm.z*.28*exp(-dot(q-uEggPalm.xy,q-uEggPalm.xy)/.15);
  gc+=vec3(1.,.6,.8)*uEggPalm2.z*.28*exp(-dot(q-uEggPalm2.xy,q-uEggPalm2.xy)/.15);
  gc+=mix(uRimA,uRimB,.5)*uEggW*.08*exp(-dot(q,q)*1.5);
  gc+=(hash(p*uRes.y+fract(t*5.)*31.)-.5)*.045;
  c=mix(c,gc,inside*shell);
  c=mix(c,vec3(1.),fill(abs(d)-.006,pr*1.3+.003)*shell*.55);
  c=mix(c,uRimB,(1.-smoothstep(0.,.12,d))*step(0.,d)*shell*.25);
 }
 // стекло растекается каплями при вылуплении
 if(H>.01&&H<1.){for(int k=0;k<7;k++){float fk=float(k);float an=fk*.8976+.4*sin(fk*3.1);float sp2=.8+.4*hash(vec2(fk,2.));
  float e=eout(H);vec2 dp=uEgg.xy+vec2(cos(an)*1.,sin(an)*1.2)*uEgg.z*(.9+e*1.1*sp2)+vec2(0.,-H*H*.2);float r=uEgg.z*(.1+.05*hash(vec2(fk,5.)))*(1.-H)*(1.-H*.3);
  float dd=length(p-dp)-r;vec3 dcol=mix(c,vec3(1.),.35)+mix(uRimA,uRimB,fk/7.)*.18*smoothstep(-r*.7,0.,dd);
  c=mix(c,dcol,fill(dd,px*1.2)*A*(1.-H));}}
 return c;}



/* ---------- liquid glass: настоящее стекло для меню и кнопок, прямо в шейдере ----------
   uGR: x,y — центр в пикселях холста, z,w — полуразмеры; uGP: радиус, тип, видимость.
   тип 1 — панель, 2 — активная капля (молочная), 3 — кнопка, 4 — главная кнопка (белая) */
vec2 toWorld(vec2 f){vec2 sp=f/uRes*2.-1.;sp.x*=uAsp;vec2 s=(sp-uZA)/uZoom+uZB;return vec2(uCam+s.x,s.y);}
vec3 glassLayer(vec3 c,vec2 fc){
 float px=uRes.y/844.;
 for(int i=0;i<8;i++){vec4 R=uGR[i],P=uGP[i];if(P.z<.01)continue;
  vec2 pc=fc-R.xy;float r=min(P.x,min(R.z,R.w));float d=sdRB(pc,R.zw,r);
  if(d>0.){float sh=exp(-pow(max(sdRB(pc+vec2(0.,7.*px),R.zw,r),0.)/(16.*px),2.));c=mix(c,c*vec3(.8,.82,.9),sh*.3*P.z);continue;}
  vec2 q=abs(pc)-R.zw+r;vec2 n=(q.x>0.||q.y>0.)?normalize(max(q,0.))*sign(pc):(q.x>q.y?vec2(sign(pc.x),0.):vec2(0.,sign(pc.y)));
  float ew=min(16.*px,min(R.z,R.w)*.7);float edge=1.-smoothstep(0.,ew,-d);
  vec2 off=-n*edge*edge*(16.*px)-pc*.06;
  vec3 g;g.r=skyCol(toWorld(fc+off*1.15)).r;g.g=skyCol(toWorld(fc+off)).g;g.b=skyCol(toWorld(fc+off*.85)).b;
  float lu=dot(g,vec3(.3,.59,.11));g=mix(vec3(lu),g,1.25);
  float ty=P.y;float tk=ty<1.5?.1:ty<2.5?.7:ty<3.5?.16:.94;
  g=mix(g,vec3(1.),tk);
  vec2 L=normalize(vec2(-.6,.8));float rim=1.-smoothstep(0.,2.4*px,-d);
  g+=rim*(.3+.5*max(dot(n,L),0.))*(ty>3.5?.25:1.);
  g+=(1.-smoothstep(0.,1.8*px,-d))*.2*max(dot(n,-L),0.);
  g+=.1*smoothstep(R.w*.1,R.w,pc.y)*(1.-edge);
  float a=(1.-smoothstep(-1.,1.,d))*P.z;
  c=mix(c,min(g,vec3(1.)),a);}
 return c;}

/* сердечки от поглаживания: мягкие, с дымкой и зерном */
vec3 heartsLayer(vec3 c,vec2 p){
 for(int i=0;i<8;i++){vec4 h=uHT[i];if(h.w<.01)continue;vec2 e=(p-h.xy)/h.z;e.x*=1.05;e.y+=.45;
  float d=sdHeart(e)*h.z;float soft=h.z*.18;float a=(1.-smoothstep(-soft,soft*.6,d))*h.w;
  c=scr(c,vec3(1.,.5,.68)*.35*h.w*exp(-max(d,0.)/(h.z*.25)));
  vec3 col=mix(vec3(1.,.42,.6),vec3(1.,.82,.88),smoothstep(.2,1.,e.y))+(hash(p*900.+fract(uT*5.)*31.)-.5)*.1;
  c=mix(c,col,a*.92);}
 return c;}
void main(){
 vec2 fc=gl_FragCoord.xy;vec2 sp=fc/uRes*2.-1.;sp.x*=uAsp;
 vec2 s=(sp-uZA)/uZoom+uZB;float px=2./uRes.y/uZoom;
 vec2 p=vec2(uCam+s.x,s.y);
 vec3 c=vec3(0.);
 if(uOb<.999)c=sky(p);
 if(uOb>.001){vec3 o=obBG(p);c=uOb>.999?o:mix(c,o,uOb);}
 c=orbs(c,p);
 if(uVis>.001)c=creature(c,p,px);
 if(uEgg.w>.001)c=egg(c,p,px);
 c=heartsLayer(c,p);
 c=mix(c,c*vec3(.82,.82,.92),uDim);
 if(uOb<.5)c=glassLayer(c,fc);
 float gn=hash(fc+fract(uT*13.)*97.)+hash(fc*1.7+fract(uT*7.)*61.)-1.;c+=gn*(.012+.016*uOb);
 gl_FragColor=vec4(c,1.);
}`;
