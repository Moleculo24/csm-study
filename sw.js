const V='csm-57ba1775f50b';
const FILES=['./','index.html','data.enc','manifest.webmanifest','apple-touch-icon.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)));});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const u=new URL(e.request.url); if(u.origin!==location.origin)return;
  const key=e.request.mode==='navigate'?'index.html':e.request;
  e.respondWith(caches.open(V).then(c=>c.match(key,{ignoreSearch:true}).then(r=>r||fetch(e.request))));
});
