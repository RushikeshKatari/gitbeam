// The build derives the cache key from the full set of UI files.
const key='gitbeam-tools-filemanager-ios-v4'
const urls=['./protect.html','./protect.js','./unlock.js','./','./player/','./player.js','./encoder/','./decoder/','./style.css','./live.js','./multipart.js','./app.js','./gitbeam.js']
const absolute=path=>new URL(path,self.registration.scope)
self.oninstall=e=>e.waitUntil((async()=>{
  const cache=await caches.open(key)
  // Bypass both old HTTP cache entries and host-side cached directory pages.
  const items=await Promise.all(urls.map(async path=>{
    const fresh=absolute(path)
    fresh.searchParams.set('build',key)
    const res=await fetch(fresh,{cache:'reload'})
    if(!res.ok)throw Error('Cannot refresh '+path)
    if(path.endsWith('/')&&!(await res.clone().text()).includes('id="gridOptions"'))throw Error('Stale navigation')
    if(path==='./decoder/'&&!(await res.clone().text()).includes('id="importLink"'))throw Error('Stale decoder')
    if(path==='./app.js'&&!(await res.clone().text()).includes('./unlock.js'))throw Error('Stale import controls')
    if(path==='./gitbeam.js'&&!(await res.clone().text()).includes('if (receiver) return'))throw Error('Stale receiver')
    return [absolute(path),res]
  }))
  await Promise.all(items.map(([url,res])=>cache.put(url,res)))
  await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{
  await self.clients.claim()
  for(const k of await caches.keys())if(k.startsWith('gitbeam-tools-')&&k!==key)await caches.delete(k)
})())
self.onfetch=e=>{
  const url=new URL(e.request.url)
  if(url.href.startsWith(absolute('./filemanager/').href))return
  if(e.request.method!=='GET'||!url.href.startsWith(self.registration.scope))return
  if(url.pathname.endsWith('/index.html'))url.pathname=url.pathname.slice(0,-10)
  e.respondWith(caches.open(key).then(async c=>(await c.match(url,{ignoreSearch:true}))||fetch(e.request)))
}
