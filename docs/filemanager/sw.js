const version="fm-offline-53c6414d7a029e5b", files=["index.html","manifest.webmanifest","icon.png","assets/index-ywRyYdzZ.js","assets/main--Sbq5pEw.css","assets/main-sJ1Tg1ZI.js"];
self.addEventListener('install', event=>event.waitUntil((async()=>{
  const cache=await caches.open(version)
  await cache.addAll(files.map(name=>new Request(new URL(name,self.registration.scope),{cache:'reload'})))
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  for(const key of await caches.keys()) if(key.startsWith('fm-offline-')&&key!==version) await caches.delete(key)
  await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
  const req=event.request
  if(req.method!=='GET'||!req.url.startsWith(self.registration.scope))return
  const key=req.mode==='navigate'?new URL('index.html',self.registration.scope).href:req.url
  event.respondWith(caches.open(version).then(async cache=>(await cache.match(key,{ignoreSearch:true}))||fetch(req)))
})
