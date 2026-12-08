/* SofLuv · модерация. Видно: сообщения, фото, голосовые, карточки, мечты, ответы.
   Не видно (другой ключ пары): место и цикл. Закрытый ключ модератора живёт только в этом браузере. */
(()=>{
const CFG=window.SOFLUV_CONFIG||{};const $=s=>document.querySelector(s);
const sb=supabase.createClient(CFG.url,CFG.anonKey,{auth:{storageKey:'sofluv-admin',persistSession:true,detectSessionInUrl:false}});
const te=new TextEncoder(),td=new TextDecoder();
const unb64=s=>Uint8Array.from(atob(s),c=>c.charCodeAt(0));
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const dt=t=>t?new Date(t).toLocaleString('ru-RU',{day:'2-digit',month:'2-digit',year:'2-digit',hour:'2-digit',minute:'2-digit'}):'—';
const show=id=>['#vLogin','#vNo','#vKey','#vMain'].forEach(x=>$(x).classList.toggle('hide',x!==id));
let PRIV=null,USERS={},BANS={};

/* ---------- вход ---------- */
$('#emGo').onclick=async()=>{const {error}=await sb.auth.signInWithOtp({email:$('#em').value.trim().toLowerCase(),options:{shouldCreateUser:false}});
 $('#lgMsg').textContent=error?error.message:'Код отправлен';if(!error)$('#otpRow').classList.remove('hide')};
$('#otpGo').onclick=async()=>{const email=$('#em').value.trim().toLowerCase(),token=$('#otp').value.trim();let r=await sb.auth.verifyOtp({email,token,type:'email'});
 if(r.error)r=await sb.auth.verifyOtp({email,token,type:'magiclink'});if(r.error){$('#lgMsg').textContent=r.error.message;return}start()};
const out=async()=>{await sb.auth.signOut();location.reload()};$('#out1').onclick=out;$('#out2').onclick=out;

/* ---------- ключ модератора ---------- */
async function loadKey(){const j=localStorage.getItem('sofluv-admin-key');if(!j)return false;
 try{PRIV=await crypto.subtle.importKey('jwk',JSON.parse(j),{name:'RSA-OAEP',hash:'SHA-256'},false,['decrypt']);return true}catch(e){return false}}
$('#kGen').onclick=async()=>{if(CFG.adminKey&&!confirm('В config.js уже есть ключ модератора. Новый ключ не откроет пары, сохранённые под старым. Продолжить?'))return;
 const k=await crypto.subtle.generateKey({name:'RSA-OAEP',modulusLength:3072,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['encrypt','decrypt']);
 const pub=JSON.stringify(await crypto.subtle.exportKey('jwk',k.publicKey)),priv=JSON.stringify(await crypto.subtle.exportKey('jwk',k.privateKey));
 localStorage.setItem('sofluv-admin-key',priv);
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([priv],{type:'application/json'}));a.download='sofluv-moderator-PRIVATE-key.json';a.click();
 $('#kOut').innerHTML=`<p><b>1.</b> Файл с закрытым ключом скачан — убери его в надёжное место, никому не отправляй.</p>
  <p><b>2.</b> Вставь в <b>config.js</b> строку <code>adminKey</code> — открытый ключ ниже целиком, в одинарных кавычках:</p><textarea readonly>${esc(pub)}</textarea>
  <p><b>3.</b> Залей config.js на GitHub. Новые пары и все, кто примет правила, начнут сохранять копию ключа.</p><button id="kDone">Готово</button>`;
 $('#kDone').onclick=start};
$('#kLoad').onclick=()=>{$('#kOut').innerHTML=`<textarea id="kIn" placeholder="содержимое файла sofluv-moderator-PRIVATE-key.json"></textarea><button id="kSave">Сохранить</button>`;
 $('#kSave').onclick=async()=>{localStorage.setItem('sofluv-admin-key',$('#kIn').value.trim());if(await loadKey())start();else alert('Ключ не подошёл')}};
$('#kForget').onclick=()=>{if(confirm('Убрать ключ из этого браузера?')){localStorage.removeItem('sofluv-admin-key');location.reload()}};

/* ---------- ключ пары ---------- */
const KC={};
async function pairKey(c){if(KC[c.id])return KC[c.id];if(!c.kesc||!PRIV)return null;
 try{const raw=await crypto.subtle.decrypt({name:'RSA-OAEP'},PRIV,unb64(c.kesc));KC[c.id]=await crypto.subtle.importKey('raw',raw,{name:'AES-GCM'},false,['decrypt']);return KC[c.id]}catch(e){return null}}
async function dec(k,cid,box){if(!k||!box||!box.ct||box.v===2)return null;try{return JSON.parse(td.decode(await crypto.subtle.decrypt({name:'AES-GCM',iv:unb64(box.iv),additionalData:te.encode(cid)},k,unb64(box.ct))))}catch(e){return null}}
async function decBytes(k,cid,buf){const u=new Uint8Array(buf);return crypto.subtle.decrypt({name:'AES-GCM',iv:u.slice(0,12),additionalData:te.encode(cid)},k,u.slice(12))}

/* ---------- вкладки ---------- */
document.querySelectorAll('.tabs button[data-t]').forEach(b=>b.onclick=()=>{document.querySelectorAll('.tabs button[data-t]').forEach(x=>x.classList.toggle('on',x===b));({pairs,users,bans,errs})[b.dataset.t]()});
const who=id=>USERS[id]?esc(USERS[id].email):(id?id.slice(0,8):'—');
const banTag=id=>BANS[id]?'<span class="tag ban">заблокирован</span>':'';
async function loadMeta(){const u=await sb.rpc('admin_users');USERS={};(u.data||[]).forEach(x=>USERS[x.id]=x);const b=await sb.from('bans').select('*');BANS={};(b.data||[]).forEach(x=>BANS[x.user_id]=x)}

async function pairs(){$('#body').innerHTML='<p class="mu">Загрузка…</p>';await loadMeta();
 const {data,error}=await sb.from('couples').select('id,code,a,b,created_at,kesc,pet').order('created_at',{ascending:false});if(error){$('#body').textContent=error.message;return}
 $('#body').innerHTML=`<div class="card"><table><tr><th>Пара</th><th>Участники</th><th>Создана</th><th>Ключ</th></tr>${(data||[]).map(c=>`<tr class="cl" data-id="${c.id}"><td><b>${esc(c.code)}</b><br><span class="mu">${esc(c.pet&&c.pet.name||'')}</span></td>
  <td>${who(c.a)} ${banTag(c.a)}<br>${c.b?who(c.b)+' '+banTag(c.b):'<span class="mu">без пары</span>'}</td><td>${dt(c.created_at)}</td><td>${c.kesc?'есть':'<span class="mu">нет — правила ещё не приняты</span>'}</td></tr>`).join('')}</table></div>`;
 document.querySelectorAll('tr.cl').forEach(r=>r.onclick=()=>pair(data.find(c=>c.id===r.dataset.id)))}

async function pair(c){const k=await pairKey(c);const B=$('#body');
 B.innerHTML=`<button class="s" id="back">← Все пары</button><h2>Пара ${esc(c.code)} ${c.pet&&c.pet.name?'· '+esc(c.pet.name):''}</h2>
  ${!k?`<div class="card">Ключа пары нет или он не подходит к твоему ключу модератора. ${c.kesc?'<button class="s" id="rst">Сбросить, чтобы пара сохранила новый</button>':''}</div>`:''}
  <div id="pp"></div><h2>Сообщения</h2><div class="card" id="nn"><span class="mu">Загрузка…</span></div><h2>Мечты</h2><div class="card" id="dd"></div>`;
 $('#back').onclick=pairs;const rst=$('#rst');if(rst)rst.onclick=async()=>{await sb.from('couples').update({kesc:null}).eq('id',c.id);alert('Сброшено');pairs()};
 // профили
 const {data:pr}=await sb.from('profiles').select('id,gender,name_box,card,answers,created_at').in('id',[c.a,c.b].filter(Boolean));
 let ph='';for(const p of pr||[]){const nm=await dec(k,c.id,p.name_box),cd=await dec(k,c.id,p.card)||{};const ava=cd.ava;delete cd.ava;
  ph+=`<div class="card"><div class="row" style="justify-content:space-between"><div class="row">${ava?`<img src="${esc(ava)}" style="width:44px;height:44px;border-radius:50%">`:''}<b>${esc(nm&&nm.n||'—')}</b> <span class="mu">${who(p.id)} · ${p.gender==='f'?'девушка':'парень'}</span> ${banTag(p.id)}</div>
   <div>${BANS[p.id]?`<button class="s" data-unban="${p.id}">Разблокировать</button>`:`<button class="r" data-ban="${p.id}">Заблокировать</button>`}</div></div>
   ${Object.keys(cd).length?`<div class="kv" style="margin-top:10px">${Object.entries(cd).map(([a,b])=>`<b>${esc(a)}</b><span>${esc(b)}</span>`).join('')}</div>`:''}</div>`}
 $('#pp').innerHTML=ph;bindBan(()=>pair(c));
 // сообщения
 const {data:ns}=await sb.from('notes').select('*').eq('couple',c.id).order('at',{ascending:false}).limit(300);let h='';
 for(const n of ns||[]){const b=await dec(k,c.id,n.box);let body;
  if(!k)body='<span class="mu">зашифровано</span>';
  else if(!b)body='<span class="mu">не расшифровалось</span>';
  else if(n.kind==='answer')body=b.type==='cyc'||b.type==='cycle'?'<span class="mu">цикл — скрыт</span>':`<span class="tag">${esc(b.type)}</span>${esc(b.a||b.v||b.t||JSON.stringify(b))}`;
  else if(n.kind==='text')body=esc(b.t||'');
  else body=`<button class="s" data-open="${n.id}">${n.kind==='photo'?'Открыть фото':'Прослушать'}</button>${b.dur?` <span class="mu">${b.dur} c</span>`:''}`;
  h+=`<div class="msg" data-n="${n.id}"><div class="w">${dt(n.at)}<br>${who(n.who)}<br><span class="tag">${esc(n.kind)}</span></div><div class="b">${body}</div><button class="s" data-del="${n.id}">Удалить</button></div>`}
 $('#nn').innerHTML=h||'<span class="mu">пусто</span>';
 document.querySelectorAll('[data-open]').forEach(btn=>btn.onclick=async()=>{const n=ns.find(x=>x.id==btn.dataset.open);btn.disabled=true;
  const {data,error}=await sb.storage.from('media').download(n.media);if(error){btn.textContent='файла нет';return}
  const b=await dec(k,c.id,n.box);const url=URL.createObjectURL(new Blob([await decBytes(k,c.id,await data.arrayBuffer())],{type:(b&&b.mime)||''}));
  btn.outerHTML=n.kind==='photo'?`<img src="${url}">`:`<audio controls src="${url}"></audio>`});
 document.querySelectorAll('[data-del]').forEach(btn=>btn.onclick=async()=>{if(!confirm('Удалить сообщение у пары?'))return;const n=ns.find(x=>x.id==btn.dataset.del);
  if(n.media)await sb.storage.from('media').remove([n.media]);const {error}=await sb.from('notes').delete().eq('id',n.id);if(error)alert(error.message);else btn.closest('.msg').remove()});
 // мечты
 const {data:ds}=await sb.from('dreams').select('*').eq('couple',c.id);let dh='';for(const d of ds||[]){const b=await dec(k,c.id,d.box);dh+=`<div class="msg"><div class="w">${d.done?'сбылось':'—'}</div><div class="b">${b?esc(b.t):'<span class="mu">зашифровано</span>'}</div></div>`}
 $('#dd').innerHTML=dh||'<span class="mu">пусто</span>'}

function bindBan(after){document.querySelectorAll('[data-ban]').forEach(b=>b.onclick=async()=>{const r=prompt('Причина блокировки');if(r===null)return;const {error}=await sb.from('bans').insert({user_id:b.dataset.ban,reason:r});if(error)alert(error.message);await loadMeta();after()});
 document.querySelectorAll('[data-unban]').forEach(b=>b.onclick=async()=>{await sb.from('bans').delete().eq('user_id',b.dataset.unban);await loadMeta();after()})}
async function users(){await loadMeta();$('#body').innerHTML=`<div class="card"><table><tr><th>Почта</th><th>Регистрация</th><th>Последний вход</th><th></th></tr>${Object.values(USERS).map(u=>`<tr><td>${esc(u.email)} ${banTag(u.id)}</td><td>${dt(u.created_at)}</td><td>${dt(u.last_sign_in_at)}</td>
 <td>${BANS[u.id]?`<button class="s" data-unban="${u.id}">Разблокировать</button>`:`<button class="r" data-ban="${u.id}">Заблокировать</button>`}</td></tr>`).join('')}</table></div>`;bindBan(users)}
async function bans(){await loadMeta();$('#body').innerHTML=`<div class="card"><table><tr><th>Кто</th><th>Причина</th><th>Когда</th><th></th></tr>${Object.values(BANS).map(b=>`<tr><td>${who(b.user_id)}</td><td>${esc(b.reason)}</td><td>${dt(b.at)}</td><td><button class="s" data-unban="${b.user_id}">Разблокировать</button></td></tr>`).join('')||'<tr><td class="mu">никого</td></tr>'}</table></div>`;bindBan(bans)}
async function errs(){const {data}=await sb.from('client_errors').select('*').order('at',{ascending:false}).limit(200);await loadMeta();
 $('#body').innerHTML=`<div class="card"><button class="s" id="eClr">Очистить старше 7 дней</button><table><tr><th>Когда</th><th>Кто</th><th>Где</th><th>Ошибка</th></tr>${(data||[]).map(e=>`<tr><td>${dt(e.at)}</td><td>${who(e.user_id)}</td><td>${esc(e.where_)}</td><td>${esc(e.msg)}<br><span class="mu">${esc(e.ua)}</span></td></tr>`).join('')}</table></div>`;
 $('#eClr').onclick=async()=>{await sb.from('client_errors').delete().lt('at',new Date(Date.now()-7*864e5).toISOString());errs()}}

/* ---------- старт ---------- */
async function start(){const {data:{session}}=await sb.auth.getSession();if(!session){show('#vLogin');return}
 const {data:adm}=await sb.rpc('is_admin');if(!adm){show('#vNo');return}
 if(!(await loadKey())){show('#vKey');return}
 show('#vMain');pairs()}
if(!CFG.url){document.body.innerHTML='<main><h1>Нет config.js</h1></main>';return}
start();
})();
