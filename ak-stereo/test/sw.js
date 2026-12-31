const cache='ak-stereo-test-60',files=['./','180.png','192.png','512.png','manifest.webmanifest']
self.oninstall=e=>e.waitUntil((async()=>{
 const c=await caches.open(cache)
 await c.addAll(files.map(f=>new Request(new URL(f,self.registration.scope),{cache:'reload'})))
 await self.skipWaiting()
})())
self.onactivate=e=>e.waitUntil((async()=>{
 await self.clients.claim()
 for(const k of await caches.keys())if((k.startsWith('ak-stereo-test-55')||k==='ak-stereo-test-56'||k==='ak-stereo-test-57'||k==='ak-stereo-test-58'||k==='ak-stereo-test-59'))await caches.delete(k)
})())
self.onfetch=e=>{
 const u=new URL(e.request.url)
 u.search=''
 if(u.href===new URL('index.html',self.registration.scope).href)u.pathname=u.pathname.slice(0,-10)
 if(e.request.method!=='GET'||!files.some(f=>new URL(f,self.registration.scope).href===u.href))return
 e.respondWith(fetch(e.request,{cache:'no-cache'}).catch(async()=> (await caches.open(cache)).match(u.href)))
}
