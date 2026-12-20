/* Service Worker: macht den Schafkopf-Ansagetrainer offline nutzbar. VERSION wird beim Bauen ersetzt.
   Seite (index.html): erst Netz, dann Cache -> Updates kommen sofort an. Rest: Cache zuerst. */
const VERSION='sk-trainer-202612200921';
const FILES=['./','index.html','sk_wasm.js','sk_wasm_bg.wasm','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES.map(f=>new Request(f,{cache:'reload'})))).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  const page=req.mode==='navigate'||/\/(index\.html)?$/.test(new URL(req.url).pathname);
  if(page){
    e.respondWith(fetch(req,{cache:'no-store'}).then(res=>{if(res.ok){const copy=res.clone();caches.open(VERSION).then(c=>c.put('index.html',copy));}return res;})
      .catch(()=>caches.match('index.html')));
    return;
  }
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(hit=>hit||fetch(req).then(res=>{
    if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(VERSION).then(c=>c.put(req,copy));}
    return res;
  }).catch(()=>caches.match('index.html'))));
});
