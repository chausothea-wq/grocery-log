const cacheName='grocery-log-2'
self.oninstall=e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(['./','./index.html','./icon.png','./app.webmanifest'])))
self.onfetch=e=>{if(e.request.method==='GET')e.respondWith(caches.open(cacheName).then(async c=>(await c.match(e.request))||fetch(e.request)))}

