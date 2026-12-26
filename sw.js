// Uygulama https://lightningracing.github.io adresine taşındı. Bu dosya eski kaydı siler.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.registration.unregister()));
