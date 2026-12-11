/* إنجليزي 30 يوم — service worker: كل حاجة متخزنة محلياً، بيشتغل بدون نت */
var CACHE = 'eng30-v4';
var PREFIX = 'eng30-';
var SHELL = ["index.html", "9-manifest.webmanifest", "5-audio.js", "49-correct.js", "50-data.js", "51-chat.js", "48-app.js", "10-icon-192.png", "11-icon-512.png", "12-icon-maskable-512.png"];
var AUDIO = ["13-day-01.mp3", "14-day-02.mp3", "15-day-03.mp3", "16-day-04.mp3", "17-day-05.mp3", "18-day-06.mp3", "19-day-07.mp3", "20-day-08.mp3", "21-day-09.mp3", "22-day-10.mp3", "23-day-11.mp3", "24-day-12.mp3", "25-day-13.mp3", "26-day-14.mp3", "27-day-15.mp3", "28-day-16.mp3", "29-day-17.mp3", "30-day-18.mp3", "31-day-19.mp3", "32-day-20.mp3", "33-day-21.mp3", "34-day-22.mp3", "35-day-23.mp3", "36-day-24.mp3", "37-day-25.mp3", "38-day-26.mp3", "39-day-27.mp3", "40-day-28.mp3", "41-day-29.mp3", "42-day-30.mp3", "43-chat.mp3"];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) {
    return c.addAll(SHELL);
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE && k.indexOf(PREFIX) === 0; })
      .map(function (k) { return caches.delete(k); }));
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
