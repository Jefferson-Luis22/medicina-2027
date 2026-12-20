// Mantém uma cópia local apenas dos arquivos do aplicativo.
const cache='med27-'+self.registration.scope+'-1',files=['./','./index.html','./manifest.json','./icon-192.png','./icon-512.png'].map(x=>new URL(x,self.registration.scope).href)
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil(self.clients.claim())
self.onfetch=e=>{const url=e.request.url.split('?')[0];if(files.includes(url))e.respondWith(caches.open(cache).then(async c=>{try{let r=await fetch(url);if(r.ok)await c.put(url,r.clone());return r}catch{return c.match(url)}}))}
