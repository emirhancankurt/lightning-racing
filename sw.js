// Bildirimleri gösterir ve uygulamayı güncel tutar.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
const pages=()=>self.clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.filter(c=>c.url.startsWith(self.registration.scope)&&!/kilavuz|guide/.test(c.url)));
const REV=[60,40,60,40,60,40,260,90,420]; // gaz verir gibi titreşim
self.addEventListener('push',e=>{let d={};try{d=e.data.json()}catch(x){}
 const k=['new','ok','back','sent'].includes(d.kind)?d.kind:'new',en=d.lang==='en',o={body:d.body||'Yeni bir gelişme var.',icon:'icon-192.png',badge:'badge.png',image:`n-${d.kind==='test'?'test':k}${en?'-en':''}.jpg`,vibrate:REV,lang:en?'en':'tr',data:{task:d.task||''}};
 if(d.task)o.actions=[{action:'ac',title:en?'Open task':'Görevi aç'}];
 e.waitUntil(Promise.all([self.registration.showNotification(d.title||'Lightning Racing',o),self.navigator.setAppBadge?.().catch(()=>{}),pages().then(l=>l.forEach(c=>c.postMessage({push:{t:d.title,b:d.body,k:d.kind,task:d.task}})))]))});
self.addEventListener('notificationclick',e=>{const t=e.notification.data?.task||'';e.notification.close();
 e.waitUntil(pages().then(l=>{if(!l[0])return self.clients.openWindow(self.registration.scope+(t?'?g='+t:''));if(t)l[0].postMessage({task:t});return l[0].focus()}))});
// Sayfa her açılışta sunucudan sorulur, eski sürüm ekranda kalmaz.
self.addEventListener('fetch',e=>{if(e.request.mode==='navigate')e.respondWith(fetch(e.request.url,{cache:'no-cache'}).catch(()=>fetch(e.request)))});
