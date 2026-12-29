// Change this name on every release.
const C='ewan-v3';
const CORE=['./','index.html','manifest.webmanifest','assets/css/style.css','assets/js/data.js','assets/js/smart-search.js','assets/js/app.js','assets/js/pwa.js','assets/fonts/readex-pro-arabic.woff2','assets/fonts/readex-pro-latin.woff2','assets/icons/icon-192.png','assets/icons/favicon-32.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(CORE.map(u=>new Request(u,{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k.startsWith('ewan-')&&k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{const m=e.data||{};
if(m.type==='SKIP_WAITING')self.skipWaiting();
if(m.type==='PHOTOS')e.waitUntil((async()=>{const c=await caches.open(C);for(const u of m.list){if(await c.match(u))continue;try{const r=await fetch(u,{cache:'no-cache'});if(r.ok)await c.put(u,r)}catch(_){return}}})())});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
const put=async res=>{if(res.ok){const c=await caches.open(C);await c.put(e.request,res.clone())}return res};
// Photos and fonts: saved copy first.
if(/\.(webp|png|jpg|jpeg|svg|woff2)$/i.test(u.pathname)){e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(put)));return}
// Pages, code and prices: network first; the saved copy when offline or after 4 seconds.
e.respondWith((async()=>{const old=await caches.match(e.request,{ignoreSearch:true})||(e.request.mode==='navigate'?await caches.match('index.html'):undefined);
const net=fetch(e.request,{cache:'no-cache'}).then(put);
if(!old)return net;
net.catch(()=>{});
return Promise.race([net.catch(()=>old),new Promise(r=>setTimeout(()=>r(old),4000))])})())});
