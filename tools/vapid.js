const b64u=b=>btoa(String.fromCharCode(...new Uint8Array(b))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
document.getElementById('go').onclick=async()=>{const k=await crypto.subtle.generateKey({name:'ECDSA',namedCurve:'P-256'},true,['sign','verify']);
 const pub=await crypto.subtle.exportKey('raw',k.publicKey);const jwk=await crypto.subtle.exportKey('jwk',k.privateKey);
 document.getElementById('out').innerHTML='<p><b>VAPID_PUBLIC_KEY</b> (в config.js и в секреты)</p><code>'+b64u(pub)+'</code><p><b>VAPID_PRIVATE_KEY</b> (только в секреты Supabase)</p><code>'+jwk.d+'</code>';};
