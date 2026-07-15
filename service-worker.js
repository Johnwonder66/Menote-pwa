const CACHE='menote-0-12-0-rc-18';
const BASE=new URL('./',self.location.href);
const PRECACHE=[
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/menote-cat-logo.png',
  './assets/menote-cat-icon.png'
].map(path=>new URL(path,BASE).href);

self.addEventListener('install',event=>{
  event.waitUntil(caches.open(CACHE).then(cache=>cache.addAll(PRECACHE)).then(()=>self.skipWaiting()));
});

self.addEventListener('activate',event=>{
  event.waitUntil(caches.keys()
    .then(keys=>Promise.all(keys.filter(key=>key.startsWith('menote-')&&key!==CACHE).map(key=>caches.delete(key))))
    .then(()=>self.clients.claim()));
});

self.addEventListener('fetch',event=>{
  if(event.request.method!=='GET')return;
  event.respondWith(fetch(event.request)
    .then(response=>{
      if(response.ok){
        const copy=response.clone();
        caches.open(CACHE).then(cache=>cache.put(event.request,copy));
      }
      return response;
    })
    .catch(()=>caches.match(event.request).then(cached=>cached||caches.match(new URL('./index.html',BASE).href))));
});
