// Urjuzah Mi’iyyah Anak v1.1.0
const C="um-v1.1.0";
const A=["./","index.html","manifest.webmanifest","icon-192.png","icon-512.png","icon.svg"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(A)).then(()=>self.skipWaiting()))});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener("fetch",e=>{
  const r=e.request;if(r.method!=="GET")return;
  const u=new URL(r.url),font=u.hostname.endsWith("googleapis.com")||u.hostname.endsWith("gstatic.com");
  if(u.origin!==location.origin&&!font)return;
  e.respondWith(caches.match(r).then(h=>{
    const n=fetch(r).then(x=>{if(x.ok||x.type==="opaque"){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>h||caches.match("index.html"));
    return h||n;
  }));
});
