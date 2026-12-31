/* Uji Akurasi Klasifikasi - Ihsan Syahidan. Citra peta sengaja tidak disimpan. */
const APP='app-eef27e31',PUS='pustaka-1',ISI=['./','manifest.webmanifest','ikon-192.png','ikon-512.png'],LIB=["https://cdn.jsdelivr.net/npm/geotiff@2.1.3/dist-browser/geotiff.js", "https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js", "https://cdn.jsdelivr.net/npm/proj4@2.11.0/dist/proj4.js", "https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/sql-asm.js", "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"];
self.addEventListener('install',e=>e.waitUntil((async()=>{await(await caches.open(APP)).addAll(ISI);await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==APP&&k!==PUS)await caches.delete(k);await self.clients.claim();const c=await caches.open(PUS);Promise.allSettled(LIB.map(async u=>{if(!await c.match(u))await c.add(u)}))})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(LIB.includes(r.url))e.respondWith((async()=>{const c=await caches.open(PUS),a=await c.match(r.url);if(a)return a;const f=await fetch(r);if(f.ok||f.type==='opaque')c.put(r.url,f.clone());return f})());
 /* Halaman: ambil versi terbaru dulu, pakai simpanan kalau tidak ada internet. */
 else if(u.origin===location.origin&&u.href.startsWith(self.registration.scope))e.respondWith((async()=>{const c=await caches.open(APP),k=r.mode==='navigate'?'./':r;try{const f=await fetch(r);if(f.ok)c.put(k,f.clone());return f}catch{return await c.match(k)||Response.error()}})())});
