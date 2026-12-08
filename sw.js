/* SofLuv · service worker: офлайн-оболочка + web push от малыша.
   Кэшируются только файлы приложения. Данные пары (Supabase) никогда не кэшируются. */
const V='sofluv-v15-stub';
const SHELL=['./','index.html','css/app.css','js/app.js','config.js','vendor/supabase.js','vendor/qrcode.js','manifest.webmanifest','icons/icon-192.png',
 'fonts/inter-tight-cyrillic-wght-normal.woff2','fonts/inter-tight-latin-wght-normal.woff2','fonts/inter-cyrillic-wght-normal.woff2','fonts/inter-latin-wght-normal.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;   // Supabase и погоду не трогаем
 e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(V).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
/* имя партнёра хранится только на телефоне: сервер шлёт «{p}», здесь подставляется «Алина» */
function pname(){return new Promise(res=>{try{const r=indexedDB.open('sofluv-sw',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>{try{const q=r.result.transaction('k').objectStore('k').get('pname');q.onsuccess=()=>res(q.result||'');q.onerror=()=>res('')}catch(_){res('')}};r.onerror=()=>res('')}catch(_){res('')}})}
/* число на иконке: копится, пока приложение закрыто; приложение обнуляет при открытии */
function bump(){return new Promise(res=>{try{const r=indexedDB.open('sofluv-sw',1);r.onupgradeneeded=()=>r.result.createObjectStore('k');r.onsuccess=()=>{try{const st=r.result.transaction('k','readwrite').objectStore('k');const q=st.get('badge');q.onsuccess=()=>{const n=(q.result|0)+1;st.put(n,'badge');res(n)};q.onerror=()=>res(0)}catch(_){res(0)}};r.onerror=()=>res(0)}catch(_){res(0)}})}
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(_){d={title:'SofLuv',body:e.data&&e.data.text()}}
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{const vis=cs.some(c=>c.visibilityState==='visible');
  return Promise.all([pname(),vis||d.tag==='test'?0:bump()]).then(([n,k])=>{if(k&&self.navigator.setAppBadge)self.navigator.setAppBadge(k).catch(()=>{});
   const b=(d.body||'').replace(/\{p\}/g,n||d.pf||'Она');return self.registration.showNotification(d.title||'SofLuv',{body:b,icon:'icons/icon-192.png',badge:'icons/icon-192.png',tag:/^note/.test(d.tag||'')?'note'+Date.now():(d.tag||'sofluv'),renotify:true,data:{url:d.url||(/^note/.test(d.tag||'')?'./#chat':'./')}})})}))});
/* тап по уведомлению о сообщении — сразу в чат */
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||'./';const chat=/#chat/.test(u);
 e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(cs=>{for(const c of cs){if('focus' in c){if(chat)c.postMessage({go:'chat'});return c.focus()}}return self.clients.openWindow(u)}))});
