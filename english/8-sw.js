/* إنجليزي 30 يوم — service worker: كل حاجة متخزنة محلياً، بيشتغل بدون نت */
var CACHE = 'eng30-v2';
var SHELL = ["./", "index.html", "styles.css", "app.js", "data.js", "audio.js", "correct.js", "chat.js", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-maskable-512.png"];
var AUDIO = ["day-01.mp3", "day-02.mp3", "day-03.mp3", "day-04.mp3", "day-05.mp3", "day-06.mp3", "day-07.mp3", "day-08.mp3", "day-09.mp3", "day-10.mp3", "day-11.mp3", "day-12.mp3", "day-13.mp3", "day-14.mp3", "day-15.mp3", "day-16.mp3", "day-17.mp3", "day-18.mp3", "day-19.mp3", "day-20.mp3", "day-21.mp3", "day-22.mp3", "day-23.mp3", "day-24.mp3", "day-25.mp3", "day-26.mp3", "day-27.mp3", "day-28.mp3", "day-29.mp3", "day-30.mp3", "chat.mp3"];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(SHELL);
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.map(function (k) { if (k !== CACHE) return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);
  if (url.origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (res) {
        if (res && res.ok) {
          var copy = res.clone();
          caches.open(CACHE).then(function (c) { c.put(req, copy); });
        }
        return res;
      }).catch(function () {
        return caches.match('index.html');
      });
    })
  );
});

function post(msg) {
  return self.clients.matchAll({ includeUncontrolled: true }).then(function (cs) {
    cs.forEach(function (c) { c.postMessage(msg); });
  });
}

function countCached() {
  return caches.open(CACHE).then(function (c) {
    return Promise.all(AUDIO.map(function (u) { return c.match(u); }))
      .then(function (r) { return r.filter(Boolean).length; });
  });
}

function cacheAudio() {
  return caches.open(CACHE).then(function (c) {
    var done = 0;
    return countCached().then(function (n) {
      done = n;
      return post({ type: 'cacheProgress', done: done, total: AUDIO.length });
    }).then(function () {
      return AUDIO.reduce(function (chain, url) {
        return chain.then(function () {
          return c.match(url).then(function (hit) {
            if (hit) return null;
            return fetch(url).then(function (res) {
              if (res && res.ok) return c.put(url, res);
            }).catch(function () { return null; });
          }).then(function () {
            done++;
            return post({ type: 'cacheProgress', done: done, total: AUDIO.length });
          });
        });
      }, Promise.resolve());
    });
  });
}

self.addEventListener('message', function (e) {
  var d = e.data || {};
  if (d.type === 'cacheAudio') { e.waitUntil(cacheAudio()); }
  if (d.type === 'cacheStatus') {
    e.waitUntil(countCached().then(function (n) {
      return post({ type: 'cacheStatus', done: n, total: AUDIO.length });
    }));
  }
});
