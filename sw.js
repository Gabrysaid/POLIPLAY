// Primero la red (siempre la versión más nueva); sin internet, la copia guardada.
const C='polyplay';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','peerjs.min.js','manifest.webmanifest','icon-192.png'])))});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!/^https?:/.test(e.request.url)||/peerjs\.com/.test(e.request.url))return;
 e.respondWith(fetch(e.request,e.request.mode==='navigate'?{cache:'no-cache'}:undefined).then(r=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(e.request,k))}return r}).catch(async()=>(await caches.match(e.request,{ignoreSearch:true}))||(e.request.mode==='navigate'&&await caches.match('./'))||Response.error()))});
