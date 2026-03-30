/* 离线缓存（仅本站资源）；样式脚本仍以在线 CDN 为主 */
var CACHE_NAME = 'plushie-collection-v1';
var PRECACHE_URLS = ['./index.html', './manifest.webmanifest', './icons/app-icon.svg'];

self.addEventListener('install', function (event) {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then(function (cache) {
        return cache.addAll(PRECACHE_URLS);
      })
      .then(function () {
        return self.skipWaiting();
      })
  );
});

self.addEventListener('activate', function (event) {
  event.waitUntil(
    caches
      .keys()
      .then(function (keys) {
        return Promise.all(
          keys.map(function (key) {
            if (key !== CACHE_NAME) return caches.delete(key);
          })
        );
      })
      .then(function () {
        return self.clients.claim();
      })
  );
});

self.addEventListener('fetch', function (event) {
  var req = event.request;
  if (req.method !== 'GET') return;

  var url = new URL(req.url);
  if (url.origin !== location.origin) return;

  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then(function (res) {
          return res;
        })
        .catch(function () {
          return caches.match('./index.html');
        })
    );
    return;
  }

  event.respondWith(
    caches.match(req).then(function (cached) {
      return (
        cached ||
        fetch(req).then(function (res) {
          if (!res || res.status !== 200 || res.type !== 'basic') return res;
          var copy = res.clone();
          caches.open(CACHE_NAME).then(function (c) {
            c.put(req, copy);
          });
          return res;
        })
      );
    })
  );
});
