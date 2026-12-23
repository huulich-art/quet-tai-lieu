// Giữ ứng dụng trên máy để mở được khi không có mạng. Bản mới tự tải ngầm và dùng từ lần mở sau.
const C='quet-tai-lieu',F=['./','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return;
 const key=r.mode==='navigate'?'./':r,net=fetch(r).then(async a=>{if(a.ok)await(await caches.open(C)).put(key,a.clone());return a});
 e.waitUntil(net.catch(()=>{}));e.respondWith(caches.open(C).then(c=>c.match(key)).then(m=>m||net))});
