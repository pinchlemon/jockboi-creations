const V='jockboi-v28';
const FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable.png','home.webp','knit-tile.webp','pressed.webp','edge-l.webp','t1.webp','t2.webp','t3.webp','t4.webp','t5.webp','t6.webp','mon.webp','ring.webp','glassmask.png','curve.webp','splash.webp','ghost.gif','skull.gif','catpumpkin.gif','pumpkin.gif'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 e.respondWith(fetch(e.request).then(r=>{const cp=r.clone();caches.open(V).then(c=>c.put(e.request,cp));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
