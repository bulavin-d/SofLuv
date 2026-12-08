/* =====================================================================
   SofLuv · движок: состояние, данные, физика жидкой материи, рендер
   ===================================================================== */
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const cl=(x,a,b)=>Math.max(a,Math.min(b,x)),lerp=(a,b,t)=>a+(b-a)*t,sm=t=>{t=cl(t,0,1);return t*t*(3-2*t)};
const eio=t=>{t=cl(t,0,1);return t<.5?4*t*t*t:1-Math.pow(-2*t+2,3)/2},eout=t=>1-Math.pow(1-cl(t,0,1),3);
const hex=h=>{h=h.replace('#','');return[parseInt(h.slice(0,2),16)/255,parseInt(h.slice(2,4),16)/255,parseInt(h.slice(4,6),16)/255]};
const mix3=(a,b,t)=>[lerp(a[0],b[0],t),lerp(a[1],b[1],t),lerp(a[2],b[2],t)];
/* типографика: короткие слова не висят в конце строки, «—» не уходит в начало следующей */
const NBR=/(^|[\s(«„])((?:[вксуояиа]|не|на|по|за|от|до|из|ко|со|во|об|но|же|ли|бы|для|без|при|про|над|под|ни|то|это|ты|он|мы|вы|её|их|его|уже|ещё)) /gi;
function typo(root){if(!root)return;const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:n=>n.parentNode&&/^(SCRIPT|STYLE|TEXTAREA|INPUT)$/.test(n.parentNode.nodeName)?2:1});
 let n;while((n=w.nextNode())){const v=n.nodeValue;if(v.length<3)continue;const r=v.replace(NBR,'$1$2\u00A0').replace(/ —/g,'\u00A0—').replace(/(\d) (\S)/g,'$1\u00A0$2');if(r!==v)n.nodeValue=r}}
const css=c=>`rgb(${c.map(v=>Math.round(cl(v,0,1)*255)).join(',')})`;

/* ---------- данные ---------- */
const EL={
 water:{n:'Вода',a:'#CFEAFF',b:'#2F86FF',ra:'#9FDBFF',rb:'#5C8DFF',shp:[0,1,0],dark:0,mat:0,core:'#9FD8FF',
  w:3.4,z:1,mw:2.2,mz:.6,bob:.012,feel:'течёт и долго колышется после движения'},
 fire:{n:'Огонь',a:'#FFE3C4',b:'#FF5A3C',ra:'#FFC08A',rb:'#FF5A7A',shp:[1,0,0],dark:0,mat:1,core:'#FF7A2E',
  w:4.6,z:1,mw:2.2,mz:.6,bob:.008,feel:'вспыхивает и искрит, когда рад'},
 air:{n:'Воздух',a:'#FFFFFF',b:'#A99BFF',ra:'#B8F4FF',rb:'#FF8FE0',shp:[0,0,1],dark:0,mat:2,core:'#C7B8FF',
  w:2.5,z:1,mw:2.2,mz:.6,bob:.02,feel:'лёгкий, парит и иногда рассеивается в туман'},
 earth:{n:'Земля',a:'#E0F8E9',b:'#22B07A',ra:'#9FF0C8',rb:'#2FA6A0',shp:[0,0,0],dark:0,mat:3,core:'#3FD08A',
  w:3.6,z:1,mw:2.2,mz:.6,bob:.006,feel:'плотный, как мягкая глина — сжимается и пружинит'}};
const ANIM={cat:{n:'Кот',app:1,feel:'трётся о палец и медленно моргает'},dog:{n:'Пёс',app:2,feel:'бежит встречать и виляет всем телом'},
 bird:{n:'Птица',app:3,feel:'наклоняет голову, когда слушает'},otter:{n:'Выдра',app:4,feel:'игриво кувыркается на месте'}};
const TEMP={calm:{n:'Тихий',feel:'держится рядом и не суетится'},lively:{n:'Живой',feel:'много исследует и любит внимание'}};
const EYESH=[{n:'Кошачьи'},{n:'Круглые'},{n:'Бусинки'}];
const EYEC={amber:{n:'Янтарь',c:'#FFAE3B'},ice:{n:'Лёд',c:'#8DE6FF'},lime:{n:'Лайм',c:'#DDF26A'},rose:{n:'Роза',c:'#FF8DB4'},pearl:{n:'Жемчуг',c:'#F6F2FF'}};
const EYEDEF={water:'amber',fire:'ice',air:'lime',earth:'amber'};
const SHDEF={cat:0,dog:1,bird:2,otter:1};
/* ---------- общий гардероб малыша и небо пары ---------- */
// p — цена в искорках ✦ (0 — бесплатно). Купленное кем-то из пары доступно обоим.
const MATS={fog:{n:'Дымка',t:0,p:0},clean:{n:'Чётко',t:1,p:0},grain:{n:'Зерно',t:2,p:0},glow:{n:'Сияние',t:3,p:12},mirage:{n:'Мираж',t:4,p:25}};
const MATDEF={water:'fog',fire:'fog',air:'fog',earth:'fog'};
const GCOL={auto:{n:'Своя',p:0},sky:{n:'Небо',a:'#CFEAFF',b:'#2F86FF',p:0},coral:{n:'Коралл',a:'#FFE3C4',b:'#FF5A3C',p:0},lilac:{n:'Лаванда',a:'#F3EEFF',b:'#8E7BFF',p:0},mint:{n:'Мята',a:'#E0F8E9',b:'#22B07A',p:0},
 lemon:{n:'Лимон',a:'#FFF8D6',b:'#FFBE2E',p:5},rose:{n:'Роза',a:'#FFE3EE',b:'#FF5C9A',p:5},milk:{n:'Молоко',a:'#FFFFFF',b:'#D6D0C6',p:8},ink:{n:'Чернила',a:'#6A74A0',b:'#141A33',p:8}};
const EYES={shine:{n:'Блестяшки',t:0,p:0},visor:{n:'Визор',t:1,p:0},big:{n:'Глазища',t:2,p:0},dots:{n:'Бусинки',t:3,p:0},star:{n:'Звёздочки',t:4,p:15}};
const HEAD={none:{n:'Ничего',t:0,p:0},bow:{n:'Бантик',t:2,p:5},bud:{n:'Бутон',t:3,p:5},beanie:{n:'Шапочка',t:4,p:8},star:{n:'Звёздочка',t:7,p:8},halo:{n:'Нимб',t:1,p:10},phones:{n:'Наушники',t:5,p:15},crown:{n:'Корона',t:6,p:25}};
const NECK={none:{n:'Ничего',t:0,p:0},scarf:{n:'Шарфик',t:1,p:8},bowtie:{n:'Бабочка',t:2,p:6},bell:{n:'Колокольчик',t:3,p:10}};
const SKYP={auto:{n:'Под малыша',a:'#9CCBFF',b:'#1F6BFF'},blue:{n:'Небо',a:'#9CCBFF',b:'#1F6BFF'},rose:{n:'Роза',a:'#FFD3E4',b:'#FF5E9C'},peach:{n:'Персик',a:'#FFDCC8',b:'#FF7A5E'},lav:{n:'Лаванда',a:'#E6DBFF',b:'#8466FF'},
 mint:{n:'Мята',a:'#D2F7E6',b:'#22B48C'},lemon:{n:'Лимон',a:'#FFF3C0',b:'#FFAA2E'},mono:{n:'Туман',a:'#F4F4F6',b:'#B4B8C4'},night:{n:'Полночь',a:'#46508A',b:'#0D1230'}};
const CANV={blobs:{n:'Пятна',t:1,p:0},waves:{n:'Волны',t:2,p:0},rings:{n:'Кольца',t:3,p:0},arch:{n:'Арка',t:4,p:6},dots:{n:'Горошек',t:5,p:6},none:{n:'Чисто',t:0,p:0}};
const WX={auto:{n:'Как на улице',t:-1,p:0},none:{n:'Ясно',t:0,p:0},clouds:{n:'Облака',t:5,p:0},snow:{n:'Снег',t:1,p:0},rain:{n:'Дождь',t:2,p:0},fog:{n:'Туман',t:6,p:0},sun:{n:'Солнце',t:8,p:0},petals:{n:'Лепестки',t:3,p:8},sparks:{n:'Искры',t:4,p:10}};
/* реальная погода по локации каждого: WXR[0] — у тебя, WXR[1] — у партнёра (ставит geo.js) */
const WXR=[{t:0,temp:null},{t:0,temp:null}];
const wxT=i=>{const k=S.sky[i].wx;return k==='auto'||!WX[k]?WXR[i].t:WX[k].t};
const skyFor=g=>({pal:'auto',wx:'auto'});
const LK0=k=>({mat:MATS,col:GCOL,esh:EYES,head:HEAD,neck:NECK,wx:WX,cv:CANV}[k]);

/* ---------- состояние ---------- */
const KEY='sofluv4';
/* время суток квартиры: общее на двоих. Не спит — по часам (день 7–18, иначе вечер с лампами); спит — ночь */
const SKY={d:1,force:null};
function skyGoal(){if(SKY.force!=null)return SKY.force;if(M.mode==='sleep'||M.mode==='yawn')return 0;const h=new Date().getHours();return h>=7&&h<18?1:.4}
const DEF={stage:'boot',sky:[{pal:'blue',wx:'none'},{pal:'rose',wx:'none'}],wd:{own:{},log:[]},me:{name:'',phone:'',g:''},pair:{code:'',linked:false,since:''},ans:{},pet:{name:'',born:0},
 look:{head:'none',neck:'none',esh:'shine',mat:'fog',col:'auto',blush:1},egg:{day:'',me:0,her:0},feed:{day:'',n:0},sleep:false};
try{if(/[?#&]reset/.test(location.href)){localStorage.removeItem(KEY);localStorage.removeItem('sofluv4-us')}}catch(e){}
let S;try{S=JSON.parse(localStorage.getItem(KEY))||null}catch(e){S=null}
if(!S||!S.me)S=JSON.parse(JSON.stringify(DEF));
delete S.rooms;
if(!S.sky)S.sky=S.me&&S.me.g==='f'?[skyFor('f'),skyFor('m')]:[skyFor('m'),skyFor('f')];
if(!S.wd)S.wd={own:{},log:[]};
if(!EYES[S.look.esh])S.look.esh='shine';if(!S.look.v5){S.look.v5=1;if(S.look.esh==='visor')S.look.esh='shine'}
if(!S.look.v7){S.look.v7=1;S.sky.forEach(x=>{x.pal='auto'})}
if(!MATS[S.look.mat])S.look.mat='fog';if(S.look.head==='flower')S.look.head='bud';if(!HEAD[S.look.head])S.look.head='none';if(!NECK[S.look.neck])S.look.neck='none';S.sky.forEach(x=>{if(!WX[x.wx]||(!S.look.v8&&x.wx==='none'))x.wx='auto'});S.look.v8=1;if(!S.look.neck)S.look.neck='none';if(!HEAD[S.look.head])S.look.head='none';if(!GCOL[S.look.col])S.look.col='auto';
if(!S.egg)S.egg={day:'',me:0,her:0};
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
if(!S.pair.code){S.pair.code='LUV·'+String(1000+Math.floor(Math.random()*9000));}
const her=()=>S.me.g==='f'?'он':'она',herR=()=>S.me.g==='f'?'Его':'Её',herD=()=>S.me.g==='f'?'ему':'ей';

/* ---------- GL ---------- */
const cv=$('#gl');const gl=cv.getContext('webgl',{antialias:false,alpha:false,premultipliedAlpha:false,preserveDrawingBuffer:!!window.__TEST});
function sh(t,src){const s=gl.createShader(t);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){console.error(gl.getShaderInfoLog(s));throw new Error('shader')}return s}
function mkProg(fs){const p=gl.createProgram();gl.attachShader(p,sh(gl.VERTEX_SHADER,VS));gl.attachShader(p,sh(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(p,0,'a');gl.linkProgram(p);
 if(!gl.getProgramParameter(p,gl.LINK_STATUS))console.error(gl.getProgramInfoLog(p));p._ul={};return p}
let pg=null,curP=null;
const useP=p=>{curP=p;gl.useProgram(p)};
function initGL(){pg=mkProg(FS);useP(pg);
 const vb=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,vb);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);
 gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,2,gl.FLOAT,false,0,0)}
initGL();
/* телефон может отобрать WebGL (свернули, мало памяти) — тогда стекло не должно оставаться прозрачным над пустотой */
let GLLOST=false,GLOK=performance.now();
cv.addEventListener('webglcontextlost',e=>{e.preventDefault();GLLOST=true;document.body.classList.remove('lg');document.body.classList.add('nogl')});
cv.addEventListener('webglcontextrestored',()=>{try{initGL();GLLOST=false;GLon=null;document.body.classList.remove('nogl')}catch(e){location.reload()}});
document.addEventListener('visibilitychange',()=>{GLOK=performance.now()});
if(!window.__TEST)setInterval(()=>{if(document.hidden)return;const late=performance.now()-GLOK>1200;document.body.classList.toggle('slowgl',late);document.body.classList.toggle('nogl',GLLOST||gl.isContextLost());if(late||GLLOST){document.body.classList.remove('lg');GLon=null}},500);
const U=n=>{const c=curP._ul;return c[n]!==undefined?c[n]:(c[n]=gl.getUniformLocation(curP,n))};
const u1=(n,v)=>gl.uniform1f(U(n),v),u2=(n,a,b)=>gl.uniform2f(U(n),a,b),u3=(n,c)=>gl.uniform3f(U(n),c[0],c[1],c[2]),u4=(n,a,b,c,d)=>gl.uniform4f(U(n),a,b,c,d);
const u3v=(n,arr)=>gl.uniform3fv(U(n),new Float32Array(arr.flat())),u4v=(n,arr)=>gl.uniform4fv(U(n),new Float32Array(arr.flat()));
let W=0,H=0,ASP=1,SCALE=1,DPR=Math.min(window.devicePixelRatio||1,2);
try{const di=gl.getExtension('WEBGL_debug_renderer_info');const rn=di?String(gl.getParameter(di.UNMASKED_RENDERER_WEBGL)):'';if(/swiftshader|llvmpipe|software|basic render|microsoft basic/i.test(rn)&&!window.__TEST){SCALE=.5;DPR=1}}catch(e){}
const FY=-.5,D=2.2;
function resize(){W=innerWidth;H=innerHeight;ASP=W/H;let pxs=W*H*DPR*DPR*SCALE*SCALE;const cap=9e5;let k=pxs>cap?Math.sqrt(cap/pxs):1;
 cv.width=Math.round(W*DPR*SCALE*k);cv.height=Math.round(H*DPR*SCALE*k);gl.viewport(0,0,cv.width,cv.height);}
addEventListener('resize',resize);resize();

/* ---------- камера и координаты ---------- */
const CAM={x:0,v:0,tx:0,zoom:1,zt:1,za:[0,0],zat:[0,0],zb:[0,0],zbt:[0,0]};
function toScr(x,y){const sx=((x-CAM.x)-CAM.zb[0])*CAM.zoom+CAM.za[0],sy=(y-CAM.zb[1])*CAM.zoom+CAM.za[1];return[(sx/ASP+1)/2*W,(1-(sy+1)/2)*H]}
function toW(px,py){const sx=(px/W*2-1)*ASP,sy=1-py/H*2;return[(sx-CAM.za[0])/CAM.zoom+CAM.zb[0]+CAM.x,(sy-CAM.za[1])/CAM.zoom+CAM.zb[1]]}

/* ---------- небо (плавная смена палитр) ---------- */
/* фон всегда сочетается с малышом: «Под малыша» строит палитру из его цвета (соседний оттенок, другой тон),
   а у ручных палитр включается страховка контраста — малыш не сливается и не блекнет */
const rgb2hsl=([r,g,b])=>{const mx=Math.max(r,g,b),mn=Math.min(r,g,b);let h=0,s=0,l=(mx+mn)/2;if(mx!==mn){const d=mx-mn;s=l>.5?d/(2-mx-mn):d/(mx+mn);h=mx===r?(g-b)/d+(g<b?6:0):mx===g?(b-r)/d+2:(r-g)/d+4;h/=6}return[h,s,l]};
const hsl2rgb=([h,s,l])=>{const f=n=>{const k=(n+h*12)%12,a=s*Math.min(l,1-l);return l-a*Math.max(-1,Math.min(k-3,9-k,1))};return[f(0),f(8),f(4)]};
const lum=c=>.3*c[0]+.59*c[1]+.11*c[2];
function skyTarget(i){const p=SKYP[S.sky[i].pal]||SKYP.auto;const t=lookTarget();const ca=t.a,cb=t.b;const cm=mix3(ca,cb,.45);const [h,s0]=rgb2hsl(cb);
 if(S.sky[i].pal==='auto'||!SKYP[S.sky[i].pal]){const L=lum(cm);const s=Math.max(.55,Math.min(.95,s0));const hh=(h+(i?0.07:-0.06)+1)%1;
  if(L>.62)return{a:hsl2rgb([hh,s*.85,.62]),b:hsl2rgb([hh,s,.36])};   // светлый малыш → насыщенный тёмный фон
  if(L<.3)return{a:hsl2rgb([hh,s*.5,.93]),b:hsl2rgb([hh,s*.6,.76])};  // тёмный малыш → светлый пастельный фон
  return{a:hsl2rgb([hh,s*.8,.84]),b:hsl2rgb([hh,s*.95,.42])}}
 let a=hex(p.a),b=hex(p.b);const d=lum(mix3(a,b,.5))-lum(cm);
 if(Math.abs(d)<.18){const k=lum(cm)>.5?.62:1.35;a=a.map(v=>Math.min(1,v*k));b=b.map(v=>Math.min(1,v*k))}
 return{a,b}}
const SKC=[0,1].map(i=>{const t=skyTarget(i);return{a:t.a,b:t.b}});
function stepSky(dt){const k=1-Math.exp(-dt*2.5);SKC.forEach((c,i)=>{const t=skyTarget(i);c.a=mix3(c.a,t.a,k);c.b=mix3(c.b,t.b,k)})}

/* ---------- внешность (плавно) ---------- */
/* ---------- малыш из вас двоих ----------
   Цвет — смесь ваших стихий по кругу оттенков (вода + огонь = фиолетовый, а не серый).
   Ядро — как вы видите друг друга. Повадки — от обоих зверей. Характер — от обоих темпераментов.
   Порядок «сначала он, потом она» одинаковый на обоих телефонах, поэтому малыш у вас один и тот же. */
function hmix(x,y,k){const a=rgb2hsl(hex(x)),b=rgb2hsl(hex(y));let dh=b[0]-a[0];if(dh>.5)dh-=1;if(dh<-.5)dh+=1;
 return hsl2rgb([(a[0]+dh*k+1)%1,a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k])}
function lc(s){return(s||'').toLowerCase()}
var CRk='',CRv=null;
function CR(){const me=S.ans||{},pa=(S.pair&&S.pair.linked&&S.pair.ans&&S.pair.ans.el)?S.pair.ans:null;
 const key=JSON.stringify([me,pa,S.me.g]);if(key===CRk&&CRv)return CRv;CRk=key;
 let A=me,B=pa;if(pa&&S.me.g==='f'){A=pa;B=me}
 const ea=EL[A.el]||EL.water,eb=B?(EL[B.el]||ea):ea,two=!!B;
 const avg=(f)=>two?(ea[f]+eb[f])/2:ea[f];
 const c={two,A,B,els:two&&B.el!==A.el?[A.el,B.el]:[A.el||'water'],
  a:two?hmix(ea.a,eb.a,.5):hex(ea.a),b:two?hmix(ea.b,eb.b,.5):hex(ea.b),ra:hex(ea.ra),rb:hex(eb.rb),
  core:two?hmix(EL[A.elP||B.el||'water'].core,EL[B.elP||A.el||'water'].core,.5):hex(EL[A.elP||A.el||'water'].core),
  shp:ea.shp.map((v,i)=>two?(v+eb.shp[i])/2:v),anim:A.anim||'cat',anims:[A.anim||'cat'].concat(two&&B.anim&&B.anim!==A.anim?[B.anim]:[]),
  temp:two?(A.temp===B.temp?A.temp:'mix'):(A.temp||'calm'),face:two?Math.round(((A.face||0)+(B.face||0))/2):(A.face||0),
  match:two?(+(A.elP===B.el)+(B.elP===A.el)):0,
  per:{w:avg('w'),z:avg('z'),mw:avg('mw'),mz:avg('mz'),bob:avg('bob'),feel:ea.feel}};
 c.has=x=>c.anims.includes(x);
 c.calm=()=>c.temp==='calm'||(c.temp==='mix'&&new Date().getHours()%2===0);
 const en=c.els.map(k=>lc(EL[k].n)),an=c.anims.map(k=>lc(ANIM[k].n));
 c.words=[c.els.length>1?en.join(' и '):(two?'чистая '+en[0]:en[0]),an.join(' и '),{calm:'тихий',lively:'живой',mix:'то тихий, то живой'}[c.temp]];
 if(c.match===2)c.words.push('вы видите друг друга');
 CRv=c;return c}
function lookTarget(){const c=CR();
 const gc=S.look.col&&S.look.col!=='auto'&&GCOL[S.look.col]?GCOL[S.look.col]:null;
 const mk=MATS[S.look.mat]?S.look.mat:'fog';
 return{a:gc?hex(gc.a):c.a,b:gc?hex(gc.b):c.b,ra:c.ra,rb:c.rb,core:c.core,mat:MATS[mk].t,ec:hex('#111111'),dark:0}}
const LK={ec:hex('#FFA41F'),a:hex('#C9DBFF'),b:hex('#8C8CFF'),ra:hex('#5FF2FF'),rb:hex('#FF5CD6'),core:hex('#C7B8FF'),coreA:0,mat:2,appW:0,headW:0};
function stepLook(dt,force){const t=OBT||lookTarget();const k=force?1:1-Math.exp(-dt*2.2);
 ['a','b','ra','rb','core','ec'].forEach(n=>{if(t[n])LK[n]=mix3(LK[n],t[n],k)});if(!OBT)LK.mat=t.mat;}
let OBT=null;// цели внешности во время онбординга (материя ещё не оформилась)

/* ---------- материя: физика ---------- */
const M={x:0,y:.05,vx:0,vy:0,tx:0,ty:.05,rx:0,ry:.05,ax:0,ay:0,R:.2,Rt:.2,
 m2:[0,0],v2:[0,0],m3:[0,0],v3:[0,0],m0:0,v0:0,
 str:0,sv:0,dir:[0,1],rot:0,rotT:0,
 form:0,formT:0,blur:.1,blurT:.1,eyeA:0,eyeAT:0,vis:1,visT:1,
 look:[0,0],lv:[0,0],lookT:[0,0],blink:0,expr:0,exprT:0,blush:0,blushT:0,
 poke:[0,0,0],pokeV:0,spark:0,sparkT:0,glow:.4,sleepZ:0,
 drops:[0,1,2,3,4].map(i=>({x:0,y:0,vx:0,vy:0,r:0,rt:0,lock:0})),
 room:0,wF:0,follow:false,fx:0,fy:0,mode:'idle',act:null,moment:null,nextMoment:0,ob:true};
const homeY=()=>FY+.2+M.R;
const A0=()=>S.ans||{};
function eyeLid(){const c=CR();const f=[.03,.11,.2][c.face||0]||.06;return f+(c.calm()?.04:0)}
function per(){return CR().per}
function impulse2(ang,a){M.v2[0]+=Math.cos(2*ang)*a;M.v2[1]+=Math.sin(2*ang)*a}
function impulse3(ang,a){M.v3[0]+=Math.cos(3*ang)*a;M.v3[1]+=Math.sin(3*ang)*a}
function physStep(h){
 const P=per();const w=M.ob?3:P.w,z=M.ob?.9:P.z;
 // сглаженная цель — убирает любые рывки цели
 const kt=1-Math.exp(-h*(M.follow?14:7));M.tx+=(M.rx-M.tx)*kt;M.ty+=(M.ry-M.ty)*kt;
 const ax=w*w*(M.tx-M.x)-2*z*w*M.vx,ay=w*w*(M.ty-M.y)-2*z*w*M.vy;
 M.vx+=ax*h;M.vy+=ay*h;M.x+=M.vx*h;M.y+=M.vy*h;
 // моды поверхности — жидкость в невесомости: инерция сплющивает каплю вдоль ускорения
 const A=Math.hypot(ax,ay),ph=Math.atan2(ay,ax);
 const jx=(ax-M.ax)/h,jy=(ay-M.ay)/h;M.ax=ax;M.ay=ay;
 const mw=2*Math.PI*(M.ob?1.6:P.mw),mz=M.ob?.2:P.mz;
 const f2=-.004*cl(A,0,9);
 M.v2[0]+=(-mw*mw*M.m2[0]-2*mz*mw*M.v2[0]+f2*Math.cos(2*ph)*mw*mw)*h;M.v2[1]+=(-mw*mw*M.m2[1]-2*mz*mw*M.v2[1]+f2*Math.sin(2*ph)*mw*mw)*h;
 M.m2[0]+=M.v2[0]*h;M.m2[1]+=M.v2[1]*h;
 const mw3=mw*1.55,J=Math.hypot(jx,jy),pj=Math.atan2(jy,jx),f3=0;
 M.v3[0]+=(-mw3*mw3*M.m3[0]-2*mz*mw3*M.v3[0]+f3*Math.cos(3*pj)*mw3*mw3)*h;M.v3[1]+=(-mw3*mw3*M.m3[1]-2*mz*mw3*M.v3[1]+f3*Math.sin(3*pj)*mw3*mw3)*h;
 M.m3[0]+=M.v3[0]*h;M.m3[1]+=M.v3[1]*h;
 const m0w=2*Math.PI*1.4;M.v0+=(-m0w*m0w*M.m0-2*.25*m0w*M.v0)*h;M.m0+=M.v0*h;
 for(const m of[M.m2,M.m3]){const l=Math.hypot(m[0],m[1]);if(l>.22){m[0]*=.22/l;m[1]*=.22/l}}
 M.m0=cl(M.m0,-.18,.18);
 // вытягивание вдоль скорости (капля в полёте)
 const sp=Math.hypot(M.vx,M.vy);if(sp>.05){const k=1-Math.exp(-h*10);M.dir[0]+=(M.vx/sp-M.dir[0])*k;M.dir[1]+=(M.vy/sp-M.dir[1])*k;const l=Math.hypot(M.dir[0],M.dir[1])||1;M.dir[0]/=l;M.dir[1]/=l;}
 const st=cl(sp*.1,0,.1);const sw=2*Math.PI*2.2;M.sv+=(sw*sw*(st-M.str)-2*.55*sw*M.sv)*h;M.str+=M.sv*h;
 // наклон от боковой скорости
 M.rot+=(cl(-M.vx*.35,-.35,.35)+M.rotT-M.rot)*(1-Math.exp(-h*6));
 // капли-спутники: отрываются при быстром движении и сливаются обратно
 M.drops.forEach((d,i)=>{if(d.lock)return;const lag=M.R*(.75+i*.38);const tx=M.x-M.dir[0]*lag*cl(M.str*3,0,1),ty=M.y-M.dir[1]*lag*cl(M.str*3,0,1);
  const dw=5.5-i*.6;d.vx+=(dw*dw*(tx-d.x)-2*.7*dw*d.vx)*h;d.vy+=(dw*dw*(ty-d.y)-2*.7*dw*d.vy)*h;d.x+=d.vx*h;d.y+=d.vy*h;
  d.rt=0;d.r+=(d.rt-d.r)*(1-Math.exp(-h*(d.rt>d.r?9:3.5)));});
 // ямка от тычка
 M.pokeV+=(-60*M.poke[2]-9*M.pokeV)*h;M.poke[2]+=M.pokeV*h;
 // взгляд — пружина
 const lw=M.mode==='sleep'?3:9;for(let k=0;k<2;k++){M.lv[k]+=(lw*lw*(M.lookT[k]-M.look[k])-2*lw*M.lv[k])*h;M.look[k]+=M.lv[k]*h;}
}

/* ---------- облака теста / фон онбординга ---------- */
const ORB=[0,1,2,3,4].map(()=>({x:0,y:0,r:.2,a:0,at:0,c:[1,1,1],tx:0,ty:0,fly:0}));
const OBB={c:[hex('#C9DCFF'),hex('#FFD3E6'),hex('#E3D7FF')],p:[[-.3,.55,.55,.7],[.35,.1,.5,.6],[-.1,-.6,.6,.5]],ct:null};
const EGG={x:0,y:.05,r:.25,a:0,at:0,w:0,wh:0,h:0,liq:1,palm:[0,0,0],palm2:[0,0,0],hold:false,done:false};
const SC={ob:1,obT:1,dim:0,dimT:0};

/* ---------- шлём юниформы ---------- */
function upload(t){
 u2('uRes',cv.width,cv.height);u1('uT',t);u1('uAsp',ASP);u1('uCam',CAM.x);u1('uD',D);u1('uFY',FY);
 u1('uZoom',CAM.zoom);u2('uZA',CAM.za[0],CAM.za[1]);u2('uZB',CAM.zb[0],CAM.zb[1]);u1('uDim',SC.dim);u1('uOb',SC.ob);
 u1('uDay',SKY.d);u3v('uSk',[SKC[0].a,SKC[0].b,SKC[1].a,SKC[1].b]);u2('uCv',1,1);u2('uWx',wxT(0),wxT(1));
 u4v('uObP',OBB.p);u3v('uObC',OBB.c);
 u4v('uOrb',ORB.map(o=>[o.x,o.y,o.r,o.a]));u3v('uOrbC',ORB.map(o=>o.c));
 u2('uP',M.x,M.y);u1('uR',M.R);u2('uM2',M.m2[0],M.m2[1]);u2('uM3',M.m3[0],M.m3[1]);u1('uM0',M.m0+.012*Math.sin(t*(M.mode==='sleep'?1.1:1.9)));
 u3('uStr',[M.dir[0],M.dir[1],Math.max(0,M.str)]);u1('uRot',M.rot);u1('uForm',M.form);u1('uBlur',M.blur);
 u4v('uDrop',M.drops.map(d=>[d.x,d.y,d.r,0]));
 u1('uEyeA',M.eyeA);u2('uLook',M.look[0],M.look[1]);u1('uBlink',M.blink);u1('uExpr',M.expr);u3('uEyeC',LK.ec);u1('uLimbs',0);{const lt=lookTarget();LK.dark=lerp(LK.dark||0,lt.dark,.2);u1('uDarkB',SC.ob>.5&&M.form<.9?0:(LK.dark>.5?1:0));const e={shp:CR().shp};u3('uShp',(M.ob&&OB.stage!=='egg'&&OB.stage!=='name')?[0,0,0]:(S.look.head==='beanie'&&!M.ob?[0,e.shp[1],e.shp[2]]:e.shp));}u1('uEyeS',(EYES[S.look.esh]||EYES.visor).t);u1('uLid',eyeLid());u1('uBlush',S.look.blush?(M.ob?.45*M.form:.5+.5*M.blush):0);
 {const an=CR().anim;const happy=M.expr===1||(M.wag&&NOW-M.wag<1.5);
  const ta=an==='cat'?Math.sin(t*1.3)*.35+Math.sin(t*.47)*.15:an==='dog'?(happy?Math.sin(t*16)*.4:Math.sin(t*3)*.12):an==='bird'?Math.sin(t*2.2)*.15:Math.sin(t*1.1)*.25;
  u1('uTailA',ta);const wv=M.waveT!=null?NOW-M.waveT:9;u1('uWave',wv<1.3?Math.sin(wv*13)*Math.sin(Math.min(wv/1.3,1)*Math.PI):0);
  const pd=Math.min(Math.abs(M.vx)*2.5,1)*.07;const hop=M.hopK||0;u2('uPad',Math.max(0,Math.sin(t*12))*pd+hop*.08,Math.max(0,-Math.sin(t*12))*pd+hop*.08);}
 u1('uApp',ANIM[CR().anim]?ANIM[CR().anim].app:0);u1('uAppW',LK.appW*((S.look.head==='beanie'&&!M.ob)?0:1));u1('uHead',LK.headW>.5?HEAD[S.look.head].t:0);u1('uNeck',LK.headW>.5?(NECK[S.look.neck]||NECK.none).t:0);
 u3('uPoke',[M.poke[0],M.poke[1],M.poke[2]]);u1('uMat',LK.mat);u1('uSpark',M.spark);u1('uGlow',M.glow);u1('uVis',M.vis);u1('uCoreA',LK.coreA);u1('uSleepZ',M.sleepZ);
 u3('uBA',LK.a);u3('uBB',LK.b);u3('uCore',LK.core);u3('uRimA',LK.ra);u3('uRimB',LK.rb);
 // свет «солнца» пространства на малыше
 u2('uLDir',-.59,.8);
 glassUniforms();
 if(window.LIFE)LIFE.uniforms();else{u1('uDirt',0);u1('uFoam',0)}
 u4('uEgg',EGG.x,EGG.y,EGG.r,EGG.a);u1('uEggW',EGG.w);u1('uEggH',EGG.h);u1('uEggLiq',EGG.liq);u4('uEggPalm',EGG.palm[0],EGG.palm[1],EGG.palm[2],0);u4('uEggPalm2',EGG.palm2[0],EGG.palm2[1],EGG.palm2[2],0);
}

/* liquid glass: позиции стеклянных элементов → шейдер (настоящее преломление фона, работает и на iPhone) */
const GLS=[['#nav',1,31],['#lens',2,26],['#aFeed .ci',4,28],['#aWash .ci',3,28],['#aSleep .ci',3,28],['#aGo .ci',3,28],['#fire',3,19]];
var GLon=false;window.CR=CR;
function glassUniforms(){const on=OB.stage==='home'&&window.TAB!=='us'&&SC.ob<.5&&!document.body.classList.contains('nogl')&&!document.body.classList.contains('slowgl');if(on!==GLon){GLon=on;document.body.classList.toggle('lg',on)}
 const R=[],P=[];const sx=cv.width/innerWidth,sy=cv.height/innerHeight;
 for(let i=0;i<8;i++){const g=GLS[i];let el=g&&on?$(g[0]):null;if(!el){R.push([0,0,0,0]);P.push([0,0,0,0]);continue}
  const b=el.getBoundingClientRect();let op=1;for(let e=el;e&&e!==document.body;e=e.parentElement){const o=+getComputedStyle(e).opacity;op*=isNaN(o)?1:o;if(op<.01)break}
  R.push([(b.left+b.width/2)*sx,cv.height-(b.top+b.height/2)*sy,b.width/2*sx,b.height/2*sy]);P.push([g[2]*sy,g[1],b.width>0?op:0,0])}
 u4v('uGR',R);u4v('uGP',P)}
function renderAll(t){if(GLLOST||gl.isContextLost())return;useP(pg);gl.bindFramebuffer(gl.FRAMEBUFFER,null);gl.viewport(0,0,cv.width,cv.height);upload(t);gl.drawArrays(gl.TRIANGLES,0,3);GLOK=performance.now()}
