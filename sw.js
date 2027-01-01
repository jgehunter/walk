/* Keeps everything on the phone. Serves the stored copy at once and fetches a newer one quietly, whole or not at all. */
const V='8f759aecd4f2',F=['./','index.html','box.bin?'+V,'app.webmanifest','icon.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.match(e.request,{cacheName:V}).then(r=>r||(e.request.mode==='navigate'?caches.match('index.html',{cacheName:V}):null)).then(r=>r||fetch(e.request)))});
