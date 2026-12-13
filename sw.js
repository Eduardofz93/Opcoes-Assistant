const CACHE='opcoes-assistant-v040';
const CORE=['./','./index.html','./manifest.webmanifest','./version.json','./logo.svg'];
self.addEventListener('install',event=>{self.skipWaiting();event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(CORE)))});
self.addEventListener('activate',event=>{event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key!==CACHE).map(key=>caches.delete(key)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',event=>{
 const request=event.request,url=new URL(request.url);
 if(request.method!=='GET'||url.origin!==self.location.origin)return;
 if(url.pathname.endsWith('/version.json')){event.respondWith(fetch(request,{cache:'no-store'}).catch(()=>caches.match(request)));return}
 if(request.mode==='navigate'||url.pathname.endsWith('.html')||url.pathname.endsWith('/')){
  event.respondWith(fetch(request,{cache:'no-store'}).then(response=>{if(response&&response.ok){const copy=response.clone();caches.open(CACHE).then(cache=>cache.put(request,copy))}return response}).catch(()=>caches.match(request).then(cached=>cached||caches.match('./index.html'))));return;
 }
 event.respondWith(caches.match(request).then(cached=>cached||fetch(request)));
});
