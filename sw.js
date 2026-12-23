/* オフラインでも開けるようにするしくみ。中身を更新したら VER の数字を上げる */
var VER = 'vm2027-v109';
var CORE = ['./', 'index.html', 'app.js', 'data.js', 'gallery.js', 'manifest.webmanifest', 'img/floor.svg', 'img/hero.jpg', 'img/icon-192.png', 'shindan/index.html', 'shindan/hero.jpg'];
self.addEventListener('install', function (e) { e.waitUntil(caches.open(VER).then(function (c) { return c.addAll(CORE); })); self.skipWaiting(); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== VER; }).map(function (k) { return caches.delete(k); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var same = new URL(e.request.url).origin === location.origin;
  // 自分のファイル: ネット優先(最新を出す)→だめならキャッシュ。紹介画像など外部: キャッシュ優先
  e.respondWith(same
    ? fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(VER).then(function (c) { c.put(e.request, cp); }); return r; }).catch(function () { return caches.match(e.request, { ignoreSearch: true }); })
    : caches.match(e.request).then(function (m) { return m || fetch(e.request).then(function (r) { var cp = r.clone(); caches.open(VER).then(function (c) { c.put(e.request, cp); }); return r; }); }));
});
