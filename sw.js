const V='2026.12.26-1', CACHE='financas-'+V;
const ARQ=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png'];

self.addEventListener('install',e=>{
  self.skipWaiting();
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(ARQ.map(u=>new Request(u,{cache:'reload'})))));
});

self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys()
    .then(k=>Promise.all(k.filter(n=>n.startsWith('financas-')&&n!==CACHE).map(n=>caches.delete(n))))
    .then(()=>self.clients.claim()));
});

// Rede primeiro; sem internet, usa a cópia guardada. A planilha (outro domínio) nunca é guardada.
self.addEventListener('fetch',e=>{
  const r=e.request,u=new URL(r.url);
  if(r.method!=='GET'||u.origin!==location.origin||u.pathname.endsWith('version.json'))return;
  e.respondWith(fetch(r).then(res=>{
    if(res.ok){const copia=res.clone();e.waitUntil(caches.open(CACHE).then(c=>c.put(r,copia)))}
    return res;
  }).catch(()=>caches.match(r,{ignoreSearch:true}).then(m=>m||Response.error())));
});
