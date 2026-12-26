const name='catlybird-51696a2c1edd';
const root=new URL('./',self.location).href;
const files=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-icon.png'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(name);
 await cache.addAll(files.map(f=>new Request(new URL(f,root),{cache:'reload'})));
 await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith('catlybird-')&&k!==name)await caches.delete(k);
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const path=new URL(e.request.url);
 if(!path.href.startsWith(root))return;
 const file=path.pathname.slice(new URL(root).pathname.length)||'index.html';
 if(!files.includes(file))return;
 e.respondWith((async()=>{
   const cache=await caches.open(name);
   const cached=await cache.match(new URL(file,root));
   if(cached)return cached;
   const response=await fetch(e.request);
   if(response.ok)await cache.put(new URL(file,root),response.clone());
   return response
 })())
});