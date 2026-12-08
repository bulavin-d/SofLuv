/* =====================================================================
   SofLuv · голосовые и фото. Малыш их «приносит» партнёру.
   Файл уходит в приватное хранилище Supabase: открыть его могут только двое в паре (и модерация).
   В демо-режиме (без сервера) всё хранится в IndexedDB этого телефона.
   ===================================================================== */
const MEDIA=(()=>{
{const v=document.getElementById('viewer');if(v&&v.parentElement!==document.body)document.body.appendChild(v)}   // просмотр — поверх всего, включая шиты
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open('sofluv-media',1);r.onupgradeneeded=()=>r.result.createObjectStore('m');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function put(k,v){const d=await idb();return new Promise(res=>{const t=d.transaction('m','readwrite');t.objectStore('m').put(v,k);t.oncomplete=res})}
async function get(k){const d=await idb();return new Promise(res=>{const r=d.transaction('m').objectStore('m').get(k);r.onsuccess=()=>res(r.result)})}
if(!S.feedL)S.feedL=[];                                   // локальная лента: {id,kind,ts,who,body}
/* ---------- голос ---------- */
// mp4/AAC первым: его играют и iPhone, и Android. webm — только если mp4 записать нельзя (старый Firefox).
let rec=null,stream=null,chunks=[],recT0=0,stopTimer=0;
const pickMime=()=>['audio/mp4;codecs=mp4a.40.2','audio/mp4','audio/webm;codecs=opus','audio/webm'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(m))||'';
function killStream(){if(stream){stream.getTracks().forEach(t=>{try{t.stop()}catch(e){}});stream=null}}   // гасим микрофон — у iPhone пропадает оранжевая точка
async function recStart(){if(!navigator.mediaDevices||!window.MediaRecorder)throw new Error('Запись голоса не поддерживается этим браузером');
 killStream();stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});const mime=pickMime();
 try{rec=new MediaRecorder(stream,mime?{mimeType:mime,audioBitsPerSecond:48000}:undefined)}catch(e){killStream();throw e}
 chunks=[];rec.ondataavailable=e=>{if(e.data&&e.data.size)chunks.push(e.data)};recT0=Date.now();rec.start(250);
 clearTimeout(stopTimer);stopTimer=setTimeout(()=>{if(rec&&rec.state==='recording'){toast('Максимум 60 секунд');recStop().then(r=>{recStop.last=r})}},60000);return true}
function recStop(){clearTimeout(stopTimer);return new Promise(res=>{if(!rec){killStream();return res(null)}const r=rec;rec=null;
 const fin=()=>{killStream();const type=(r.mimeType||'audio/mp4').split(';')[0];const blob=new Blob(chunks,{type});res(blob.size?{blob,mime:type,dur:Math.round((Date.now()-recT0)/100)/10}:null)};
 r.onstop=fin;r.onerror=fin;try{if(r.state!=='inactive')r.stop();else fin()}catch(e){fin()}})}
function recCancel(){clearTimeout(stopTimer);if(rec){try{rec.onstop=null;rec.stop()}catch(e){}rec=null}killStream()}
const recording=()=>!!rec;
/* ---------- фото: сжимаем до 1600 px, превью 24 px для размытого «проявления» ---------- */
async function photo(file){if(file.size>40e6)throw new Error('Файл больше 40 МБ');let bmp;try{bmp=await createImageBitmap(file)}catch(e){bmp=await new Promise((res,rej)=>{const im=new Image();im.onload=()=>res(im);im.onerror=()=>rej(new Error('Этот формат фото не открывается'));im.src=URL.createObjectURL(file)})}const s=Math.min(1,1600/Math.max(bmp.width,bmp.height));const w=Math.round(bmp.width*s),h=Math.round(bmp.height*s);
 const c=document.createElement('canvas');c.width=w;c.height=h;c.getContext('2d').drawImage(bmp,0,0,w,h);const blob=await new Promise(r=>c.toBlob(r,'image/jpeg',.82));
 const t=document.createElement('canvas');const ts=24/Math.max(w,h);t.width=Math.max(1,Math.round(w*ts));t.height=Math.max(1,Math.round(h*ts));t.getContext('2d').drawImage(c,0,0,t.width,t.height);
 return{blob,mime:'image/jpeg',w,h,thumb:t.toDataURL('image/jpeg',.6)}}
/* ---------- отправка ---------- */
async function send(kind,payload,blob){
 if(window.CLOUD&&CLOUD.ready()){const n=await CLOUD.sendNote(kind,payload,blob?await blob.arrayBuffer():null);return n}
 const id='l'+Date.now();if(blob)await put(id,blob);S.feedL.unshift({id,kind,ts:Date.now(),who:'me',body:payload});S.feedL=S.feedL.slice(0,60);save();if(window.MECH)MECH.on(kind==='text'?'note':'note');return{id}}
async function list(){if(window.CLOUD&&CLOUD.ready()){const rows=await CLOUD.listNotes(40);return Promise.all(rows.map(async r=>({id:r.id,kind:r.kind,ts:Date.parse(r.at),who:r.who===CLOUD.me().id?'me':'her',row:r,body:await SEC.dec(r.box)})))}
 return S.feedL}
async function blobOf(item){if(item.row){const o=await CLOUD.openNote(item.row);return o.blob}return await get(item.id)}
/* ---------- проигрывание ----------
   iPhone разрешает звук только прямо в момент нажатия. Расшифровка — это await, поэтому:
   в момент тапа «будим» постоянный <audio> (тихий звук) и AudioContext, а после расшифровки ставим src и играем. */
const AU=new Audio();AU.preload='auto';AU.setAttribute('playsinline','');let ac=null,an=null,playing=null,curUrl='',onTick=null;
const SILENT='data:audio/wav;base64,UklGRsQAAABXQVZFZm10IBAAAAABAAEAQB8AAIA+AAACABAAZGF0YaAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';
function unlock(){try{if(!AU.src||AU.src.startsWith('data:')){AU.src=SILENT;AU.play().catch(()=>{})}}catch(e){}
 try{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();const src=ac.createMediaElementSource(AU);an=ac.createAnalyser();an.fftSize=256;src.connect(an);an.connect(ac.destination)}if(ac.state==='suspended')ac.resume()}catch(e){an=null}}
function stop(){try{AU.pause()}catch(e){}if(playing&&playing.onEnd)playing.onEnd();playing=null;M.exprT=0}
async function play(item,ui){unlock();if(playing&&playing.id===item.id){stop();return}stop();const me={id:item.id,onEnd:ui&&ui.end};playing=me;ui&&ui.load&&ui.load();
 let blob=null,err=null;try{blob=await blobOf(item)}catch(e){err=e}if(playing!==me)return;
 if(!blob){stop();toast(err&&err.message||'Не удалось открыть голосовое');if(err&&window.CLOUD)CLOUD.reportErr('voice-open',err);return}
 if(curUrl)URL.revokeObjectURL(curUrl);curUrl=URL.createObjectURL(blob);AU.src=curUrl;
 const buf=new Uint8Array(128);let raf=0;
 const tick=()=>{if(playing!==me)return;if(an){an.getByteTimeDomainData(buf);let m=0;for(const v of buf)m=Math.max(m,Math.abs(v-128));if(m>14&&window.TAB==='home'){M.v0-=m/900;M.exprT=1}}
  ui&&ui.prog&&AU.duration&&isFinite(AU.duration)&&ui.prog(AU.currentTime/AU.duration,AU.currentTime);raf=requestAnimationFrame(tick)};
 AU.onended=()=>{cancelAnimationFrame(raf);if(playing===me)stop()};
 try{await AU.play();ui&&ui.start&&ui.start();tick()}
 catch(e){cancelAnimationFrame(raf);stop();toast(/NotSupported|decode/i.test(String(e&&e.name)+String(e&&e.message))?'Этот телефон не умеет такой формат звука — обнови iOS':'Нажми ещё раз, чтобы послушать')}}
/* просмотр фото: сразу открываем размытое превью, полное подгружается поверх */
async function view(item){const v=$('#viewer');let url='';
 v.innerHTML=`<div class="vb" style="background-image:url(${item.body&&item.body.thumb||''})"></div><img alt=""><button class="vx" aria-label="Закрыть">${ic('x')}</button>`;v.classList.add('on');
 const close=()=>{v.classList.remove('on');setTimeout(()=>{v.innerHTML='';if(url)URL.revokeObjectURL(url)},400)};v.onclick=close;
 let blob=null;try{blob=await blobOf(item)}catch(e){toast(e&&e.message||'Не удалось открыть фото');close();if(window.CLOUD)CLOUD.reportErr('photo-open',e);return}
 if(!blob){toast('Не удалось открыть фото');close();return}
 url=URL.createObjectURL(blob);const img=v.querySelector('img');if(!img)return;img.onload=()=>img.classList.add('in');img.src=url}
/* показать картинку крупно: src — ссылка/data URL или обещание Blob; пока грузится — размытое превью */
async function showImage(src,thumb){const v=$('#viewer');let url='';
 v.innerHTML=`<div class="vb" style="background-image:url(${thumb||''})"></div><img alt=""><button class="vx" aria-label="Закрыть">${ic('x')}</button>`;v.classList.add('on');
 const close=()=>{v.classList.remove('on');setTimeout(()=>{v.innerHTML='';if(url)URL.revokeObjectURL(url)},400)};v.onclick=close;
 let s2=thumb||'';try{const r=await src;if(r instanceof Blob){url=URL.createObjectURL(r);s2=url}else if(r)s2=r}catch(e){}
 const img=v.querySelector('img');if(!img)return;img.onload=()=>img.classList.add('in');img.src=s2}
return{showImage,recStart,recStop,recCancel,stop,unlock,recording,photo,send,list,play,view,blobOf};})();
window.MEDIA=MEDIA;
