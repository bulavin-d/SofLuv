/* =====================================================================
   SofLuv · локация и погода
   Как это работает (и почему так):
   — Браузер отдаёт геолокацию только пока приложение открыто. Поэтому место обновляется
     при каждом открытии, при возврате в приложение и раз в 2 минуты, пока оно на экране.
     Партнёр всегда видит «обновлено N минут назад» — честно, без фантазий.
     Фоновая локация (когда приложение закрыто) — только в нативной обёртке (Capacitor), это следующий шаг.
   — Место всегда точное (без «района»). Можно выключить или поставить паузу на час / до утра.
   — Координаты шифруются на телефоне ключом пары. Сервер видит только шифротекст и время.
   — «Места»: отмечаешь «Дом», «Работа», «Учёба» — и партнёр видит «дома», а не цифры.
     Названия мест считаются на твоём телефоне.
   — Карты нет нарочно: тайлы карт отдали бы координаты чужому серверу. Вместо карты — «радар»:
     расстояние и направление между вами.
   — Погода: координаты округляются до ~10 км и уходят в Open-Meteo (без ключей и аккаунтов).
     Твоя половина неба показывает твою погоду, её половина — её.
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
 if((moved||Date.now()-lastSent>5*6e4)&&window.CLOUD&&CLOUD.ready()){lastSent=Date.now();const b=shareBox(p);CLOUD.saveGeo(b||{off:true})}
 G.err=0;if(window.US&&US.mapOpen())US.openMap();else if(window.TAB==='us'&&window.US)US.render()}
/* ошибка геолокации — говорим человеку, что делать (на iPhone часто выключено для сайтов) */
let errShown=0;function onErr(e){G.err=e&&e.code||0;if(window.US&&US.mapOpen()&&!last)US.openMap();if(e&&e.code===1&&Date.now()-errShown>6e5){errShown=Date.now();
 toast(/iPhone|iPad/.test(navigator.userAgent)?'Нет доступа к месту: Настройки → Конфиденциальность → Службы геолокации → Safari → «При использовании»':'Нет доступа к месту — разреши в настройках браузера')}
 if(window.CLOUD)CLOUD.reportErr('geo',(e&&e.code)+' '+(e&&e.message))}
function start(){if(!navigator.geolocation||G.mode==='off'){weatherByIP();return}
 navigator.geolocation.getCurrentPosition(onPos,onErr,{enableHighAccuracy:G.mode==='exact',maximumAge:6e4,timeout:15000});
 if(watch==null)watch=navigator.geolocation.watchPosition(onPos,onErr,{enableHighAccuracy:G.mode==='exact',maximumAge:12e4,timeout:20000})}
/* сервер стал доступен позже, чем пришло место — отправляем сразу */
function flush(){if(last&&G.mode!=='off'&&window.CLOUD&&CLOUD.ready()){lastSent=Date.now();CLOUD.saveGeo(shareBox(last)||{off:true})}}
function stop(){if(watch!=null){navigator.geolocation.clearWatch(watch);watch=null}}
async function setMode(m){G.mode=m;save();if(m==='off'){stop();if(window.CLOUD&&CLOUD.ready())CLOUD.saveGeo({off:true})}else{stop();start()}}
function setPause(ms){G.pause=ms?Date.now()+ms:0;save();if(last&&window.CLOUD&&CLOUD.ready())CLOUD.saveGeo(shareBox(last)||{off:true})}
function addPlace(n){if(!last)return false;G.places=G.places.filter(p=>p.n!==n);G.places.push({n,lat:last.lat,lng:last.lng,r:150});save();if(window.CLOUD&&CLOUD.ready())CLOUD.saveGeo(shareBox(last)||{off:true});return true}
function partner(box,at){partnerBox=box;partnerAt=at?Date.parse(at):null;if(box&&box.lat)weather(1,box)}
function view(){const me=last,pb=partnerBox;const v={me:!!me,mode:G.mode,paused:paused(),places:G.places,meAgo:me?ago(me.t):''};
 v.meP=me?{lat:me.lat,lng:me.lng}:null;if(pb){v.pOff=!!pb.off;v.herP=pb.lat?{lat:pb.lat,lng:pb.lng,acc:pb.acc}:null;v.pAt=partnerAt;v.pPaused=!!pb.paused;v.pPlace=pb.place||'';v.pAgo=ago(partnerAt);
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
return{flush,start,stop,setMode,setPause,addPlace,partner,view,fmtD,ago,G};})();
window.GEO=GEO;
