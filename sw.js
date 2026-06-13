const CACHE = 'rw-phase1-graphics-v1';
const FILES = [
  './','./index.html','./style.css','./app.js','./manifest.json',
  './assets/logo-header.jpg','./assets/logo-badge.jpg','./assets/icon-192.png','./assets/icon-512.png',
  './assets/themes/forged-steel.jpg','./assets/themes/diesel-power.jpg','./assets/themes/black-ops.jpg','./assets/themes/american-iron.jpg','./assets/themes/fast-chrome.jpg','./assets/themes/wrench-gears.jpg','./assets/themes/industrial-edge.jpg','./assets/themes/midnight-garage.jpg','./assets/themes/off-road.jpg','./assets/themes/premium-leather.jpg'
];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener('fetch', e => { e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))); });
