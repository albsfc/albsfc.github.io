const cache='ak-stereo-test-55-radio1',files=['./','180.png','192.png','512.png','manifest.webmanifest'];
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(files.map(f=>new Request(f,{cache:"reload"})))));
self.onfetch=e=>{if(e.request.method==='GET'&&files.some(f=>new URL(f,self.registration.scope).href===e.request.url))e.respondWith(fetch(e.request).catch(()=>caches.open(cache).then(c=>c.match(e.request))))}
