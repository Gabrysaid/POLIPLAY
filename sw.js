// Abre desde la copia guardada, sin esperar a la red; lo nuevo se baja en segundo plano y aparece la próxima vez.
const C='polyplay';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','peerjs.min.js','manifest.webmanifest','icon-192.png'].map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url),mio=u.origin===location.origin;if(e.request.method!=='GET'||!mio&&!/^fonts\.(googleapis|gstatic)\.com$/.test(u.hostname))return;
 const k=mio?(e.request.mode==='navigate'?new URL('./',self.registration.scope).href:u.origin+u.pathname):e.request.url;
 const red=async()=>{const r=await fetch(k,mio?{cache:'no-cache'}:undefined);if(r.ok)await(await caches.open(C)).put(k,r.clone());return r};
 e.respondWith(caches.open(C).then(c=>c.match(k,{ignoreSearch:mio})).then(ya=>{if(!ya)return red();if(mio)e.waitUntil(red().catch(()=>{}));return ya}))});
