const V='vdl-v5',CORE=['./','./index.html','./manifest.webmanifest','./icon-192.png','./icon-512.png','./icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 e.respondWith(caches.match(r).then(c=>c||fetch(r).then(res=>{if(res&&/fonts\.(googleapis|gstatic)\.com/.test(r.url)){const cp=res.clone();caches.open(V).then(ch=>ch.put(r,cp))}return res}).catch(()=>caches.match('./index.html'))))});
