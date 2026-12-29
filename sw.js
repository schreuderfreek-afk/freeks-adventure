// Altijd eerst de nieuwste versie ophalen; zonder internet de laatst bewaarde.
const NAAM="freeks-adventure";
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open(NAAM).then(c=>c.add(new Request("./",{cache:"reload"}))))});
self.addEventListener("activate",e=>e.waitUntil(self.clients.claim()));
self.addEventListener("fetch",e=>{const r=e.request,u=new URL(r.url);
  if(r.method!=="GET"||u.origin!==location.origin||!u.href.startsWith(self.registration.scope)||/[.](apk|txt)$/.test(u.pathname))return;
  const k=r.mode==="navigate"?"./":r;
  e.respondWith(fetch(r.mode==="navigate"?new Request(u.href,{cache:"no-cache"}):r).then(a=>{if(a.ok){const b=a.clone();e.waitUntil(caches.open(NAAM).then(c=>c.put(k,b)))}return a}).catch(()=>caches.match(k).then(a=>a||Response.error())))});
