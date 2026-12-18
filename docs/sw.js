const key='gitbeam-tools-5'
const urls=['./','./player/','./player.js','./encoder/','./decoder/','./style.css','./live.js','./app.js','./gitbeam.js']
self.oninstall=e=>e.waitUntil(caches.open(key).then(c=>c.addAll(urls)).then(()=>self.skipWaiting()))
self.onactivate=e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())if(k.startsWith('gitbeam-tools-')&&k!==key)await caches.delete(k)
  await self.clients.claim()
})())
self.onfetch=e=>{
  if(e.request.method==='GET'&&new URL(e.request.url).origin===self.location.origin)e.respondWith(caches.open(key).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)))
}
