const CACHE_NAME = "jumie-shell-v44";
const APP_SHELL = ["./", "./manifest.webmanifest", "./icons/jumie-192.svg", "./icons/jumie-512.svg"];
self.addEventListener("install", event => { event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL))); self.skipWaiting(); });
self.addEventListener("activate", event => { event.waitUntil((async () => { const keys=await caches.keys(); await Promise.all(keys.filter(key=>key.startsWith("jumie-shell-")&&key!==CACHE_NAME).map(key=>caches.delete(key))); await self.clients.claim(); })()); });
self.addEventListener("fetch", event => {
 const request=event.request, url=new URL(request.url);
 if(url.origin!==self.location.origin||request.method!=="GET") return;
 if(request.mode==="navigate") {
  event.respondWith((async()=>{ const cache=await caches.open(CACHE_NAME);
   try { const response=await fetch(request); if(response&&response.ok){await cache.put(request,response.clone());await cache.put(new URL("./",self.location).href,response.clone());} return response; }
   catch { return (await caches.match(request))||(await caches.match(new URL("./",self.location).href))||new Response("ALTARING is offline. Please reconnect and refresh.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}}); }
  })()); return;
 }
 event.respondWith((async()=>{try{const response=await fetch(request);if(response&&response.ok){const cache=await caches.open(CACHE_NAME);await cache.put(request,response.clone());}return response;}catch{return(await caches.match(request))||new Response("",{status:504});}})());
});