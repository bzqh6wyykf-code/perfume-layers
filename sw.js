const V='perfume-06494d2b',CORE=['./','index.html','manifest.webmanifest','icon-192.png','zain-latin-400.woff2','zain-latin-700.woff2','zain-latin-800.woff2'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('perfume-')&&x!==V).map(x=>caches.delete(x)))).then(()=>clients.claim())));
// the page: newest first, saved copy when offline. Fonts: saved copy first. Weather is never saved.
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.hostname.endsWith('met.no'))return;const put=r=>{if(r.ok){const c=r.clone();caches.open(V).then(x=>x.put(e.request,c))}return r};
 if(u.origin===location.origin)e.respondWith(fetch(e.request).then(put).catch(()=>caches.match(e.request,{ignoreSearch:true}).then(r=>r||caches.match('index.html'))));
 else if(/gstatic|googleapis/.test(u.hostname))e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request).then(put)))});
