const V='csm-6a5bb95d9c3f';
const FILES=['./','index.html','data.enc','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!=='csm-pages').map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url); if(u.origin!==location.origin)return;
  if(u.pathname.endsWith('pages.enc')){   // big file: own cache, kept across app updates, replaced only when it changes
    e.respondWith(caches.open('csm-pages').then(c=>c.match(e.request).then(r=>r||fetch(e.request).then(res=>{
      if(res.ok){c.keys().then(ks=>ks.forEach(k=>{if(k.url!==e.request.url)c.delete(k);}));c.put(e.request,res.clone());}
      return res;}))));
    return;
  }
  const key=e.request.mode==='navigate'?'index.html':e.request;
  e.respondWith(caches.open(V).then(c=>c.match(key,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
});
