// se il CDN OneSignal non risponde, il service worker deve comunque partire (offline e cache)
try {
  importScripts('https://cdn.onesignal.com/sdks/web/v16/OneSignalSDK.sw.js');
} catch (e) {}

var CACHE = 'ks-v58';
var ASSETS = [
  './',
  './index.html',
  './libri.html',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png'
];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).then(function () {
      return self.skipWaiting();
    })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.map(function (k) {
        if (k !== CACHE) return caches.delete(k);
      }));
    }).then(function () { return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function (e) {
  var url = new URL(e.request.url);
  if (url.origin !== self.location.origin) return; // fonts, Calendly: rete diretta
  if (url.pathname.indexOf('/chepostura/') !== -1) return; // Che Postura, area riservata: sempre dalla rete, mai dalla cache
  if (url.pathname.indexOf('/percorso/') !== -1) return; // Percorso del cliente: i piani cambiano, sempre dalla rete

  if (e.request.mode === 'navigate') {
    // network-first: l'app si aggiorna appena pubblichiamo, offline usa la cache
    e.respondWith(
      fetch(e.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put('./index.html', copy); });
        return res;
      }).catch(function () {
        return caches.match('./index.html');
      })
    );
    return;
  }

  e.respondWith(
    caches.match(e.request).then(function (hit) {
      return hit || fetch(e.request).then(function (res) {
        var copy = res.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, copy); });
        return res;
      });
    })
  );
});
