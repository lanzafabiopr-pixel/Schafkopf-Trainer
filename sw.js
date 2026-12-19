/* Service Worker: macht den Schafkopf-Ansagetrainer offline nutzbar. Bei jeder neuen Version VERSION erhöhen. */
const VERSION='sk-trainer-202612192243';
const FILES=['./','index.html','sk_wasm.js','sk_wasm_bg.wasm','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==VERSION).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  const req=e.request;if(req.method!=='GET')return;
  e.respondWith(caches.match(req,{ignoreSearch:true}).then(hit=>hit||fetch(req).then(res=>{
    // Schriften von Google und eigene Dateien für später merken
    if(res.ok||res.type==='opaque'){const copy=res.clone();caches.open(VERSION).then(c=>c.put(req,copy));}
    return res;
  }).catch(()=>caches.match('index.html'))));
});
