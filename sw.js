// Luna al punto: apre anche senza rete e ricorda le zone di mappa gia' guardate
const APP='luna-app-12',MAPS='luna-mappe-1',MAX=600,HOST=/arcgisonline\.com|opentopomap\.org|tiles\.openfreemap\.org/;
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(APP).then(c=>c.addAll(['./','icon.png']).catch(()=>{})))});
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('luna-')&&k!==APP&&k!==MAPS)await caches.delete(k);await clients.claim()})()));
const trim=async c=>{const k=await c.keys();for(let i=0;i<k.length-MAX;i++)await c.delete(k[i])};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 if(r.mode==='navigate'){e.respondWith((async()=>{const c=await caches.open(APP);try{const n=await fetch(r.url,{cache:'no-cache',signal:AbortSignal.timeout(8000)});if(n.ok)c.put('./',n.clone());return n}catch{return await c.match('./')||Response.error()}})());return}
 if(HOST.test(r.url))e.respondWith((async()=>{const c=await caches.open(MAPS),h=await c.match(r);if(h)return h;const n=await fetch(r);if(n.ok||n.type==='opaque'){const q=n.clone();e.waitUntil(c.put(r,q).then(()=>trim(c)).catch(()=>{}))}return n})())
});
