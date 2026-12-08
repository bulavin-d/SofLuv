/* =====================================================================
   SofLuv · шифрование
   У пары есть «секрет пары». Из него через HKDF-SHA256 получаются два ключа AES-GCM-256:
   · KEY — сообщения, фото, голосовые, карточки, мечты, ответы. Его копия, зашифрованная открытым ключом
     модератора (RSA-OAEP), лежит в couples.kesc — так модерация может проверить пару при нарушениях.
   · KEYP — место и цикл. Его нет ни у кого, кроме двоих в паре.
   В базе лежит только шифротекст: утечка базы ничего не раскрывает.
   ===================================================================== */
const SEC=(()=>{
const A32='ABCDEFGHJKMNPQRSTUVWXYZ23456789';           // без похожих символов: 0/O, 1/I/L
const te=new TextEncoder(),td=new TextDecoder();
const b64=u=>{let s='';const b=new Uint8Array(u);for(let i=0;i<b.length;i++)s+=String.fromCharCode(b[i]);return btoa(s)};
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const ok=()=>!!(window.crypto&&crypto.subtle);
function rnd(n){return crypto.getRandomValues(new Uint8Array(n))}
function code(n){const b=rnd(n);let s='';for(let i=0;i<n;i++)s+=A32[b[i]%A32.length];return s}   // смещение ~0.3% — для кода пары не критично
function newSecret(){return code(32)}                                   // 32 символа × ~4.95 бит ≈ 158 бит
const fmtSecret=s=>s.replace(/(.{4})/g,'$1 ').trim();
const normSecret=s=>(s||'').toUpperCase().replace(/[^A-Z0-9]/g,'');
/* IndexedDB: маленькое хранилище ключа */
function idb(){return new Promise((res,rej)=>{const r=indexedDB.open('sofluv-keys',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function put(k,v){const d=await idb();return new Promise((res,rej)=>{const t=d.transaction('k','readwrite');t.objectStore('k').put(v,k);t.oncomplete=res;t.onerror=()=>rej(t.error)})}
async function get(k){const d=await idb();return new Promise((res,rej)=>{const t=d.transaction('k','readonly');const r=t.objectStore('k').get(k);r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)})}
async function del(k){const d=await idb();return new Promise(res=>{const t=d.transaction('k','readwrite');t.objectStore('k').delete(k);t.oncomplete=res})}
let KEY=null,KEYP=null,RAW=null,CID='';
/* из секрета и id пары — ключи. id пары — соль: один секрет не даст ключи другой пары.
   deriveBits(256) с теми же параметрами даёт ровно тот же ключ, что раньше deriveKey, — старые записи читаются */
async function mk(secret,coupleId){const base=await crypto.subtle.importKey('raw',te.encode(normSecret(secret)),'HKDF',false,['deriveBits']);
 const bits=info=>crypto.subtle.deriveBits({name:'HKDF',hash:'SHA-256',salt:te.encode('sofluv:'+coupleId),info:te.encode(info)},base,256);
 const raw=new Uint8Array(await bits('sofluv-e2e-v1')),rawP=new Uint8Array(await bits('sofluv-private-v1'));
 KEY=await crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['encrypt','decrypt']);KEYP=await crypto.subtle.importKey('raw',rawP,{name:'AES-GCM'},false,['encrypt','decrypt']);RAW=raw;CID=coupleId}
async function setup(secret,coupleId){await mk(secret,coupleId);await put('cid',coupleId);await put('secret',normSecret(secret));try{await del('key')}catch(e){}return true}
async function load(){if(!ok())return false;try{CID=await get('cid')||'';KEY=null;const s=await get('secret');if(s&&CID)await mk(s,CID);return !!KEY}catch(e){return false}}
/* копия ключа сообщений для модерации: шифруем открытым ключом модератора */
async function escrow(pubJwk){if(!RAW)return'';const pk=await crypto.subtle.importKey('jwk',typeof pubJwk==='string'?JSON.parse(pubJwk):pubJwk,{name:'RSA-OAEP',hash:'SHA-256'},false,['encrypt']);
 return b64(await crypto.subtle.encrypt({name:'RSA-OAEP'},pk,RAW))}
async function secret(){try{return await get('secret')||''}catch(e){return''}}
async function forget(){KEY=null;KEYP=null;RAW=null;CID='';try{await del('key');await del('cid');await del('secret')}catch(e){}}
/* шифр: AES-GCM, случайный IV 96 бит на каждое сообщение, id пары — доп. данные (AAD) */
async function enc(obj){if(!KEY)throw new Error('нет ключа пары');const iv=rnd(12);
 const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:te.encode(CID)},KEY,te.encode(JSON.stringify(obj)));return{v:1,iv:b64(iv),ct:b64(ct)}}
async function dec(box){if(!KEY||!box||!box.ct)return null;try{const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(box.iv),additionalData:te.encode(CID)},KEY,unb64(box.ct));return JSON.parse(td.decode(pt))}catch(e){return null}}
async function encP(obj){if(!KEYP)throw new Error('нет ключа пары');const iv=rnd(12);
 const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:te.encode(CID)},KEYP,te.encode(JSON.stringify(obj)));return{v:2,iv:b64(iv),ct:b64(ct)}}
async function decP(box){if(!KEYP||!box||!box.ct)return null;try{const pt=await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(box.iv),additionalData:te.encode(CID)},KEYP,unb64(box.ct));return JSON.parse(td.decode(pt))}catch(e){return null}}
async function encBytes(buf){const iv=rnd(12);const ct=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:te.encode(CID)},KEY,buf);const out=new Uint8Array(12+ct.byteLength);out.set(iv,0);out.set(new Uint8Array(ct),12);return out}
async function decBytes(buf){const u=new Uint8Array(buf);return crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12),additionalData:te.encode(CID)},KEY,u.slice(12))}
return{escrow,encP,decP,ok,code,newSecret,fmtSecret,normSecret,setup,load,secret,forget,enc,dec,encBytes,decBytes,has:()=>!!KEY};})();
window.SEC=SEC;
