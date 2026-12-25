// Bildirimleri gösterir ve uygulamayı güncel tutar.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const pages=()=>self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.filter(c=>c.url.startsWith(self.registration.scope)));
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
 e.waitUntil(Promise.all([self.registration.showNotification(d.title||'Lightning Racing',{body:d.body||'Yeni bir gelişme var.',icon:'icon-192.png',badge:'badge.png',data:{}}),pages().then(l=>l.forEach(c=>c.postMessage('yenile')))]))});
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(pages().then(l=>l[0]?l[0].focus():self.clients.openWindow(self.registration.scope)))});
// Sayfa her açılışta sunucudan sorulur, eski sürüm ekranda kalmaz.
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request.url,{cache:'no-cache'}).catch(()=>fetch(e.request)))});
