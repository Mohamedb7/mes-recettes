// Service worker minimal : rend l'appli installable. Pas de cache (les données viennent de Drive).
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', () => {});
