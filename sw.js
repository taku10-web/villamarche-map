/* 会場の電波が混んでいてもすぐ開けるようにするしくみ。中身を更新したら VER の数字を上げる
   - ページ本体とデータ: 保存ずみをすぐ出し、裏で新しいものを取りに行く。変わっていたらページに知らせる
   - 自分の写真: 保存ずみがあればそれを使う(同じ名前で差し替えたら VER を上げる)
   - お店の紹介画像とフォント: 一度見たら保存。画像はアドレスに固有の番号が入るので VER を上げても消さない */
var VER = 'vm2027-v186', EXT = 'vm2027-ext';
var CORE = ['./', 'app.js', 'data.js', 'gallery.js', 'manifest.webmanifest', 'img/floor.svg', 'img/hero.jpg', 'img/logo-180.png', 'img/logo-192.png', 'img/logo-tab-48.png', 'img/spots/chapel-in.jpg', 'img/illust/calc.webp', 'img/illust/lottery.webp', 'img/illust/swatch.webp', 'img/illust/dressticket.webp', 'img/illust/camera.webp', 'img/illust/dress.webp', 'shindan/', 'shindan/hero.jpg', 'shindan/types/WALF.webp', 'shindan/types/HCGE.webp', 'shindan/types/WCGF.webp', 'shindan/types/HCLE.webp', 'shindan/types/HAGF.webp', 'shindan/types/HCGF.webp'];
var EXT_HOSTS = ['s3-ap-northeast-1.amazonaws.com', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VER).then(function (c) { return c.addAll(CORE.map(function (u) { return new Request(u, { cache: 'reload' }); })); }));
  self.skipWaiting();
});
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) { return k.indexOf('vm2027-') === 0 && k !== VER && k !== EXT; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function put(name, key, r) { var cp = r.clone(); return caches.open(name).then(function (c) { return c.put(key, cp); }).catch(function () {}); }
function tag(r) { return (r.headers.get('etag') || r.headers.get('last-modified') || '').replace(/^W\//, ''); }

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') return;
  var u = new URL(e.request.url);

  if (u.origin !== location.origin) {
    if (EXT_HOSTS.indexOf(u.hostname) < 0) return;
    e.respondWith(caches.open(EXT).then(function (c) { return c.match(u.href); }).then(function (m) {
      return m || fetch(u.href, { mode: 'cors', credentials: 'omit', cache: 'reload' }).then(function (r) { if (r.ok) e.waitUntil(put(EXT, u.href, r)); return r; })
        .catch(function () { return fetch(e.request); }); // 保存用に取れないときは、ふつうに読みこむ
    }));
    return;
  }

  var key = u.origin + u.pathname.replace(/\/index\.html$/, '/');
  var photo = /\.(jpe?g|png|webp)$/i.test(u.pathname);
  var hit = caches.open(VER).then(function (c) { return c.match(key); });
  if (photo) {
    e.respondWith(hit.then(function (m) { return m || fetch(e.request).then(function (r) { if (r.ok) e.waitUntil(put(VER, key, r)); return r; }); }));
    return;
  }
  var fresh = hit.then(function (m) {
    return fetch(key, { cache: 'no-cache' }).then(function (r) {
      if (!r.ok) return r;
      var changed = m && tag(m) && tag(r) && tag(m) !== tag(r);
      return put(VER, key, r).then(function () {
        if (changed) return self.clients.matchAll().then(function (cs) { cs.forEach(function (c) { c.postMessage('vm-new'); }); });
      }).then(function () { return r; });
    });
  });
  e.waitUntil(fresh.catch(function () {}));
  e.respondWith(hit.then(function (m) { return m || fresh; }));
});

/* 紹介画像の先読み(app.js から全店のアドレスが届く)。3枚ずつ順に保存し、届いた一覧にない古い紹介画像は消す */
var preBusy = false;
self.addEventListener('message', function (e) {
  var d = e.data;
  if (!d || d.t !== 'vm-pre' || preBusy || !Array.isArray(d.urls)) return;
  preBusy = true;
  var want = {}; d.urls.forEach(function (u) { want[u] = 1; });
  e.waitUntil(Promise.all([caches.open(EXT), caches.open(VER)]).then(function (cs) {
    var ext = cs[0], own = cs[1];
    return ext.keys().then(function (ks) {
      // 古い紹介画像(ペライチの画像フォルダのもの)だけ消す。フォントなどは残す
      return Promise.all(ks.filter(function (k) { return d.base && k.url.indexOf(d.base) === 0 && !want[k.url]; }).map(function (k) { return ext.delete(k); }));
    }).then(function () {
      var q = d.urls.slice();
      function one(u) {
        var same = new URL(u).origin === location.origin, c = same ? own : ext;
        return c.match(u).then(function (m) {
          if (m) return;
          return fetch(u, same ? { cache: 'reload' } : { mode: 'cors', credentials: 'omit', cache: 'reload' }).then(function (r) { if (r.ok) return c.put(u, r); });
        }).catch(function () {});
      }
      function next() { if (!q.length) return; return Promise.all(q.splice(0, 3).map(one)).then(next); }
      return next();
    });
  }).then(function () { preBusy = false; }, function () { preBusy = false; }));
});
