/* =====================================================================
   SofLuv · голосовые и фото. Малыш их «приносит» партнёру.
   Файл шифруется на телефоне (AES-GCM) и только потом уходит в приватное хранилище Supabase.
   В демо-режиме (без сервера) всё хранится в IndexedDB этого телефона.
   ===================================================================== */
const MEDIA=(()=>{
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open('sofluv-media',1);r.onupgradeneeded=()=>r.result.createObjectStore('m');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function put(k,v){const d=await idb();return new Promise(res=>{const t=d.transaction('m','readwrite');t.objectStore('m').put(v,k);t.oncomplete=res})}
async function get(k){const d=await idb();return new Promise(res=>{const r=d.transaction('m').objectStore('m').get(k);r.onsuccess=()=>res(r.result)})}
if(!S.feedL)S.feedL=[];                                   // локальная лента: {id,kind,ts,who,body}
/* ---------- голос ---------- */
let rec=null,chunks=[],recT0=0,stopTimer=0;
const pickMime=()=>['audio/webm;codecs=opus','audio/mp4','audio/webm'].find(m=>window.MediaRecorder&&MediaRecorder.isTypeSupported&&MediaRecorder.isTypeSupported(m))||'';
async function recStart(){if(!navigator.mediaDevices||!window.MediaRecorder)throw new Error('Запись голоса не поддерживается этим браузером');
 const st=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:true,noiseSuppression:true}});const mime=pickMime();
 rec=new MediaRecorder(st,mime?{mimeType:mime,audioBitsPerSecond:32000}:undefined);chunks=[];rec.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};recT0=Date.now();rec.start(250);
 clearTimeout(stopTimer);stopTimer=setTimeout(()=>{if(rec&&rec.state==='recording')rec.stop()},30000);return true}
function recStop(){return new Promise(res=>{if(!rec)return res(null);const r=rec;r.onstop=()=>{r.stream.getTracks().forEach(t=>t.stop());const blob=new Blob(chunks,{type:r.mimeType||'audio/webm'});rec=null;res({blob,mime:blob.type,dur:Math.round((Date.now()-recT0)/100)/10})};if(r.state==='recording')r.stop();else r.onstop()})}
const recording=()=>!!rec;
/* ---------- фото: сжимаем до 1600 px, превью 24 px для размытого «проявления» ---------- */
async function photo(file){const bmp=await createImageBitmap(file);const s=Math.min(1,1600/Math.max(bmp.width,bmp.height));const w=Math.round(bmp.width*s),h=Math.round(bmp.height*s);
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
/* ---------- малыш «говорит» голосом партнёра ---------- */
let playing=null;
async function play(item){const blob=await blobOf(item);if(!blob){toast('Не удалось открыть');return}
 if(playing){playing.pause();playing=null}const url=URL.createObjectURL(blob);const a=new Audio(url);playing=a;
 let an=null,ac=null;try{ac=new (window.AudioContext||window.webkitAudioContext)();const src=ac.createMediaElementSource(a);an=ac.createAnalyser();an.fftSize=256;src.connect(an);an.connect(ac.destination)}catch(e){}
 const buf=new Uint8Array(128);let raf=0;const tick=()=>{if(an){an.getByteTimeDomainData(buf);let m=0;for(const v of buf)m=Math.max(m,Math.abs(v-128));if(m>14){M.v0-=m/900;M.exprT=1}}raf=requestAnimationFrame(tick)};
 a.onended=()=>{cancelAnimationFrame(raf);M.exprT=0;URL.revokeObjectURL(url);if(ac)ac.close();playing=null};await a.play();tick()}
async function view(item){const blob=await blobOf(item);if(!blob){toast('Не удалось открыть');return}const url=URL.createObjectURL(blob);
 const v=$('#viewer');v.innerHTML=`<div class="vb" style="background-image:url(${item.body&&item.body.thumb||''})"></div><img src="${url}" alt=""><button class="vx"></button>`;v.classList.add('on');
 const img=v.querySelector('img');img.onload=()=>img.classList.add('in');v.onclick=()=>{v.classList.remove('on');setTimeout(()=>{v.innerHTML='';URL.revokeObjectURL(url)},400)}}
return{recStart,recStop,recording,photo,send,list,play,view,blobOf};})();
window.MEDIA=MEDIA;
