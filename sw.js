// Önce internet, yoksa kayıtlı kopya: güncellemeler hemen gelir, internetsiz de açılır
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.location.origin))return;
e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open('poz').then(k=>k.put(e.request,c)))}return r}).catch(()=>caches.match(e.request)))});
