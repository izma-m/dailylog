const C='daylog-v1',A=['./','./index.html','./icon-192.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(A))));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||e.request.url.includes('script.google'))return;
e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)))});
