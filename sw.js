// بيت اللحوم: التطبيق اتنقل على سيرفرنا. الخدمة دي بتمسح الكاش القديم وبتجيب الصفحة من النت على طول.
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
