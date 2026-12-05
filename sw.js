// Retire the legacy cache-first service worker. The current website is online-first.
// Only remove caches belonging to this site's former service worker.
self.addEventListener('install', event => {
  event.waitUntil(self.skipWaiting());
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith('reymars-cache-')).map(key => caches.delete(key)));
    await self.clients.claim();
    await self.registration.unregister();
  })());
});
// No fetch interception: navigation and assets use normal browser/network loading.
