/* LULC Accuracy - Ihsan Syahidan. Citra peta sengaja tidak disimpan. */
const V='2026-12-31 12.05',APP='lulc-bbaaa9d0',PUS='pustaka-1',ISI=['./','manifest.webmanifest','ikon-192.png','ikon-512.png'],LIB=["https://cdn.jsdelivr.net/npm/geotiff@2.1.3/dist-browser/geotiff.js", "https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js", "https://cdn.jsdelivr.net/npm/proj4@2.11.0/dist/proj4.js", "https://cdn.jsdelivr.net/npm/sql.js@1.10.3/dist/sql-asm.js", "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js"];
const tunggu=ms=>new Promise(s=>setTimeout(s,ms)),jawab=new Set();
self.addEventListener('message',e=>{if(e.data&&e.data.jawab&&e.source)jawab.add(e.source.id)});
/* 'reload' melewati simpanan 10 menit milik browser, supaya yang disimpan benar-benar versi baru. */
self.addEventListener('install',e=>e.waitUntil((async()=>{await(await caches.open(APP)).addAll(ISI.map(u=>new Request(u,{cache:'reload'})));await self.skipWaiting()})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{const K=await caches.keys(),dulu=K.some(k=>k.startsWith('app-'));for(const k of K)if(k!==APP&&k!==PUS)await caches.delete(k);await self.clients.claim();
 const J=await self.clients.matchAll({type:'window'});for(const c of J)c.postMessage({versi:V});
 /* Sekali saja: halaman dari versi sebelum ada pemberitahuan tidak bisa menjawab, jadi dimuat ulang dari sini. */
 if(dulu)(async()=>{await tunggu(1500);for(const c of J)if(!jawab.has(c.id))c.navigate(c.url).catch(()=>{})})();
 const c=await caches.open(PUS);Promise.allSettled(LIB.map(async u=>{if(!await c.match(u))await c.add(u)}))})()));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET')return;
 if(LIB.includes(r.url))return e.respondWith((async()=>{const c=await caches.open(PUS),a=await c.match(r.url);if(a)return a;const f=await fetch(r);if(f.ok||f.type==='opaque')c.put(r.url,f.clone());return f})());
 if(u.origin!==location.origin||!u.href.startsWith(self.registration.scope))return;
 /* Selalu tanya server dulu. Tanpa internet, atau server diam 5 detik, pakai simpanan. */
 const k=r.mode==='navigate'?'./':r,jar=(async()=>{const f=await fetch(r,{cache:'no-cache'});if(f.status>=500)throw 0;if(f.ok)await(await caches.open(APP)).put(k,f.clone());return f})();
 e.waitUntil(jar.catch(()=>{}));
 e.respondWith((async()=>{const a=await(await caches.open(APP)).match(k);if(!a)return jar.catch(()=>Response.error());
  try{return await Promise.race([jar,tunggu(5000).then(()=>{throw 0})])}catch{const h=new Headers(a.headers);h.set('x-simpanan','1');return new Response(a.body,{status:200,headers:h})}})())});
