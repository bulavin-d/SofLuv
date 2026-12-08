/* =====================================================================
   SofLuv · локация и погода
   — Браузер отдаёт место только пока приложение открыто: при открытии, при возврате и раз в 2 минуты.
     Половинка видит «обновлено N минут назад».
   — Состояния моего места: выключено · ищем · нет доступа (запрещено в телефоне) · не находит · работает.
     «Нет доступа» уходит и половинке — она видит причину и может попросить включить.
   — Погода: координаты округляются до ~10 км и уходят в Open-Meteo.
   ===================================================================== */
const GEO=(()=>{
if(!S.geo||S.geo.lat!==undefined&&S.geo.mode===undefined)S.geo={mode:'off',places:[],pause:0};
const G=S.geo;G.pause=0;if(!G.places)G.places=[];if(G.mode==='area')G.mode='exact';  // точность больше не выбирается: всегда точно
let watch=null,last=null,lastSent=0,partnerBox=null,partnerAt=null;
const R=6371e3,rad=d=>d*Math.PI/180;
function dist(a,b){const dl=rad(b.lat-a.lat),dn=rad(b.lng-a.lng);const h=Math.sin(dl/2)**2+Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))}
function bearing(a,b){const y=Math.sin(rad(b.lng-a.lng))*Math.cos(rad(b.lat)),x=Math.cos(rad(a.lat))*Math.sin(rad(b.lat))-Math.sin(rad(a.lat))*Math.cos(rad(b.lat))*Math.cos(rad(b.lng-a.lng));return Math.atan2(y,x)}
const fmtD=m=>m<50?'рядом':m<1000?Math.round(m/10)*10+' м':(m/1000).toFixed(m<10000?1:0).replace('.',',')+' км';
const ago=t=>{if(!t)return'';const s=(Date.now()-t)/1000;return s<90?'только что':s<3600?Math.round(s/60)+' мин назад':s<86400?Math.round(s/3600)+' ч назад':'давно'};
function placeOf(p){let best=null;G.places.forEach(pl=>{const d=dist(p,pl);if(d<(pl.r||150)&&(!best||d<best.d))best={n:pl.n,d}});return best?best.n:''}
const paused=()=>G.pause&&Date.now()<G.pause;
function shareBox(p){if(G.mode==='off')return null;if(paused())return{paused:true};
 const round=G.mode==='area';const lat=round?Math.round(p.lat*100)/100:p.lat,lng=round?Math.round(p.lng*100)/100:p.lng;
 return{lat,lng,acc:round?1000:Math.round(p.acc||50),place:'',mode:G.mode}}
function onPos(pos){const p={lat:pos.coords.latitude,lng:pos.coords.longitude,acc:pos.coords.accuracy,t:Date.now()};
 const moved=!last||dist(last,p)>100;last=p;weather(0,p);
 if((moved||Date.now()-lastSent>5*6e4)&&window.CLOUD&&CLOUD.ready()){lastSent=Date.now();const b=shareBox(p);CLOUD.saveGeo(b||{off:true}).catch(()=>{lastSent=0})}
 G.err=0;refreshUI()}
/* ошибка геолокации — говорим человеку, что делать (на iPhone часто выключено для сайтов) */
let deniedSent=0;function onErr(e){const code=e&&e.code||0;if(last&&code!==1)return;   // место уже есть — разовые сбои не считаем
 G.err=code;if(code===1&&window.CLOUD&&CLOUD.ready()&&Date.now()-deniedSent>36e5){deniedSent=Date.now();CLOUD.saveGeo({denied:true}).catch(()=>{})}
 refreshUI();if(window.CLOUD&&code===1)CLOUD.reportErr('geo','denied')}
function refreshUI(){if(window.US){if(US.mapOpen())US.openMap(true);else if(US.locOpen())US.openLoc();else if(window.TAB==='us')US.render()}}
/* состояние моего места — для экранов */
function state(){if(G.mode==='off')return'off';if(last&&Date.now()-last.t<15*6e4)return'on';if(G.err===1)return'denied';if(G.err)return'weak';return last?'on':'search'}
/* включить по нажатию: запрос сразу в жесте (iPhone иначе может не спросить) */
function request(){G.err=0;G.mode='exact';G.userOff=false;save();stop();if(!navigator.geolocation){G.err=2;refreshUI();return}
 navigator.geolocation.getCurrentPosition(onPos,onErr,{enableHighAccuracy:true,maximumAge:0,timeout:20000});
 watch=navigator.geolocation.watchPosition(onPos,onErr,{enableHighAccuracy:true,maximumAge:12e4,timeout:30000});refreshUI()}
/* браузер сообщает, разрешено ли место. Разрешили в настройках — сразу начинаем */
/* место уже разрешено в телефоне, а человек сам не выключал — включаем молча, без вопросов */
try{navigator.permissions&&navigator.permissions.query({name:'geolocation'}).then(p=>{const f=()=>{
 if(p.state==='denied'){G.err=1}
 else if(p.state==='granted'&&G.mode==='off'&&!G.userOff){G.err=0;G.mode='exact';save();if(OB.stage==='home')start()}
 else if(G.err===1){G.err=0;if(G.mode!=='off')start()}
 refreshUI()};f();p.onchange=f}).catch(()=>{})}catch(e){}
function start(){if(!navigator.geolocation||G.mode==='off'){weatherByIP();return}
 navigator.geolocation.getCurrentPosition(onPos,onErr,{enableHighAccuracy:G.mode==='exact',maximumAge:6e4,timeout:15000});
 if(watch==null)watch=navigator.geolocation.watchPosition(onPos,onErr,{enableHighAccuracy:G.mode==='exact',maximumAge:12e4,timeout:20000})}
/* сервер стал доступен позже, чем пришло место — отправляем сразу */
function flush(){if(last&&G.mode!=='off'&&window.CLOUD&&CLOUD.ready()){lastSent=Date.now();CLOUD.saveGeo(shareBox(last)||{off:true}).catch(()=>{lastSent=0})}}
function stop(){if(watch!=null){navigator.geolocation.clearWatch(watch);watch=null}}
async function setMode(m){G.mode=m;G.userOff=m==='off';save();if(m==='off'){stop();G.err=0;if(window.CLOUD&&CLOUD.ready())CLOUD.saveGeo({off:true}).catch(()=>{})}else{stop();start()}}
function setPause(ms){G.pause=ms?Date.now()+ms:0;save();if(last&&window.CLOUD&&CLOUD.ready())CLOUD.saveGeo(shareBox(last)||{off:true})}
function addPlace(n){if(!last)return false;G.places=G.places.filter(p=>p.n!==n);G.places.push({n,lat:last.lat,lng:last.lng,r:150});save();if(window.CLOUD&&CLOUD.ready())CLOUD.saveGeo(shareBox(last)||{off:true});return true}
function partner(box,at){partnerBox=box;partnerAt=at?Date.parse(at):null;if(box&&box.lat)weather(1,box)}
function view(){const me=last,pb=partnerBox;const v={pState:'none',state:state(),me:!!me,mode:G.mode,paused:paused(),places:G.places,meAgo:me?ago(me.t):''};
 v.meP=me?{lat:me.lat,lng:me.lng}:null;if(pb){v.pOff=!!pb.off;v.pDenied=!!pb.denied;v.pState=pb.denied?'denied':pb.off?'off':pb.lat?(partnerAt&&Date.now()-partnerAt>864e5?'old':'on'):'none';v.herP=pb.lat?{lat:pb.lat,lng:pb.lng,acc:pb.acc}:null;v.pAt=partnerAt;v.pPaused=!!pb.paused;v.pPlace=pb.place||'';v.pAgo=ago(partnerAt);
  if(me&&pb.lat){v.dist=fmtD(dist(me,pb));v.bear=bearing(me,pb);v.meters=dist(me,pb)}}
 return v}
/* ---------- погода ---------- */
const WMO=c=>c<=1?0:c<=3?5:c<=48?6:c<=67?2:c<=77?1:c<=82?2:c<=86?1:7;    // → тип эффекта в шейдере
const wxAt=[0,0];
async function weather(i,p){if(Date.now()-wxAt[i]<20*6e4)return;wxAt[i]=Date.now();
 const lat=Math.round(p.lat*10)/10,lng=Math.round(p.lng*10)/10;
 try{const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lng}&current=weather_code,temperature_2m,is_day`);const j=await r.json();
  const c=j.current;let t=WMO(c.weather_code);if(t===0&&c.is_day)t=8;WXR[i].t=t;WXR[i].temp=c.temperature_2m;WXR[i].code=c.weather_code;if(i===0&&window.CLOUD)CLOUD.saveWx(WXR[0])}catch(e){}}
async function weatherByIP(){} // без локации погоду не угадываем — остаётся ясное небо
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&G.mode!=='off'&&OB.stage==='home')start()});
setInterval(()=>{if(document.visibilityState==='visible'&&G.mode!=='off'&&last&&Date.now()-last.t>2*6e4)start()},6e4);
return{state,request,flush,start,stop,setMode,setPause,addPlace,partner,view,fmtD,ago,G};})();
window.GEO=GEO;
