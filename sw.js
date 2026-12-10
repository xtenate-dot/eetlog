// Netwerk eerst: je krijgt altijd de nieuwste versie als je online bent; offline valt de app terug op de laatst geopende versie.
const CACHE='eetlog-v1';
self.addEventListener('install',e=>{self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==CACHE)await caches.delete(k);await self.clients.claim()})())});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(!(u.origin===location.origin||u.hostname==='www.gstatic.com'||u.hostname==='fonts.googleapis.com'||u.hostname==='fonts.gstatic.com'))return;
  e.respondWith((async()=>{
    try{const res=await fetch(r,u.origin===location.origin?{cache:'no-cache'}:undefined);if(res&&(res.ok||res.type==='opaque')){const c=await caches.open(CACHE);c.put(r,res.clone())}return res}
    catch(err){const c=await caches.open(CACHE);const hit=await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'?await c.match('index.html')||await c.match('./'):null);if(hit)return hit;throw err}
  })());
});
