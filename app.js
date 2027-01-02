(function () {
'use strict';
var VM = window.VM, G = VM.genres, E = VM.event;
var app = document.getElementById('app');
var MW = 2285, MH = 1315; // 会場部分の大きさ(px)。お店や印の位置(%)はここを基準にする
var X0 = -130, TW = MW - X0, TH = MH + 450; // マップ画像の左端と幅・高さ(左と下は、道路の向こうの駐車場の分だけ広い)
var GO = { kc: 0, food: 1, shop: 2, ws: 3 };
var DY = { both: '両日', '30': '30日(土)', '31': '31日(日)', tbd: '日程調整中' };
/* 施設の印はアイコン＋文字で(本人 12/28「トイレとかのアイコンもわかりやすく」) */
var SV = function (d) { return '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">' + d + '</svg>'; };
var PI = { wc: SV('<circle cx="7" cy="4.5" r="1.8"/><path d="M5 9h4l1 6H8v6H6v-6H4z"/><circle cx="17" cy="4.5" r="1.8"/><path d="M15 9h4l1.5 7h-2v5h-3v-5h-2z"/>') + '<b>トイレ</b>', info: 'i', baby: SV('<circle cx="12" cy="6" r="3"/><path d="M6 21v-4a6 6 0 0 1 12 0v4"/>') + '<b>母子室</b>', smoke: SV('<path d="M3 15h14v4H3zM19 15v4M21 15v4M18 11c0-2 2-2 2-4"/>') + '<b>喫煙所</b>', gate: '入', tour: '見', hq: '本', flea: 'フリマ会場', parking: 'P' };
var st = { day: 'all', g: 'all', q: '', pur: '' };
var shops = VM.shops.slice().sort(function (a, b) { return (GO[a.g] - GO[b.g]) || ((a.no || 99) - (b.no || 99)); });
var FAV = {};
try { (JSON.parse(localStorage.getItem('vm-fav') || '[]')).forEach(function (c) { FAV[c] = 1; }); } catch (e) {}
function isFav(s) { return !!FAV[s.code]; }
function toggleFav(c) { if (FAV[c]) delete FAV[c]; else FAV[c] = 1; try { localStorage.setItem('vm-fav', JSON.stringify(Object.keys(FAV))); } catch (e) {} }
function favBtn(s, pill) { return '<button type="button" class="fav' + (pill ? ' favp' : '') + '" data-fav="' + esc(s.code) + '" aria-pressed="' + isFav(s) + '" aria-label="お気に入り">' + favTxt(isFav(s), pill) + '</button>'; }
function favTxt(on, pill) { return pill ? (on ? '♥ お気に入り済み' : '♡ お気に入り') : (on ? '♥' : '♡'); }
function okG(s) { return st.g !== 'flea' && (st.g === 'all' || (st.g === 'fav' ? isFav(s) : s.g === st.g)); }
var byCode = {}; shops.forEach(function (s) { byCode[s.code.toUpperCase()] = s; });

function esc(t) { return String(t == null ? '' : t).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function gv(g) { return '--g:' + G[g].color + ';--gt:' + G[g].tint; }
function nn(n) { return n ? (n < 10 ? '0' : '') + n : ''; }
function okDay(s) { return st.day === 'all' || s.day === 'both' || s.day === 'tbd' || s.day === st.day; }
/* 開催日のしくみ(本人 12/24): 当日はその日のお店を選んだ状態で開き、翌日だけのお店も「あす」として候補に出す。
   ?now=2027-01-30T11:00 をアドレスに付けると、その日時のつもりで表示を確かめられる */
var NOWP = (/[?&]now=([\d\-T:]+)/.exec(location.search) || [])[1], NOWD = NOWP ? new Date(NOWP.length > 10 ? (NOWP.length < 17 ? NOWP + ':00' : NOWP) + '+09:00' : NOWP + 'T09:00:00+09:00') - Date.now() : 0;
if (isNaN(NOWD)) NOWD = 0;
function nowD() { return new Date(Date.now() + NOWD); }
function jstDay(d) { return new Date(+d + 324e5).toISOString().slice(0, 10); }
/* きょうが開催日ならその日のキー('30' / '31')、ちがえば '' */
function todayKey() { var n = jstDay(nowD()), d = E.days.filter(function (x) { return x.start.slice(0, 10) === n; })[0]; return d ? d.key : ''; }
/* きょうの次の開催日のキー。なければ '' */
function nextKey() { var k = todayKey(), i = E.days.map(function (x) { return x.key; }).indexOf(k); return k && E.days[i + 1] ? E.days[i + 1].key : ''; }
/* 最初に選んでおく日。1日目の終了後は翌日、開催日以外は両日 */
function autoDay() { var k = todayKey(), d = E.days.filter(function (x) { return x.key === k; })[0]; return !k ? 'all' : nowD() < new Date(d.end) ? k : nextKey() || k; }
/* きょうを表示しているときだけ、あすだけ出るお店を候補として返す */
function isNext(s) { var n = nextKey(); return !!n && st.day === todayKey() && s.day === n; }
var AUTO = st.day = autoDay();
function ig(s) { return 'https://www.instagram.com/' + encodeURIComponent(s.ig) + '/'; }
function img(s) { return s.src ? s.src : s.img ? VM.imgBase + s.img + '/vm2027_' + s.code + '.jpg' : ''; }
function dayTag(s) { return (isNext(s) ? 'あす ' : '') + DY[s.day]; }
function booth(s) { return s.booth ? s.booth : '調整中'; }
function norm(t) {
  return String(t || '').normalize('NFKC').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').normalize('NFC')
    .replace(/[ァ-ヶ]/g, function (c) { return String.fromCharCode(c.charCodeAt(0) - 0x60); })
    .replace(/[\s・\-ー〜~、,.。]/g, '');
}
/* 言いかえ検索: 左のことばで探すと、右のことばを含むお店も出る */
var SYN = [
  ['コーヒー 珈琲 カフェ 喫茶 coffee', 'コーヒー 喫茶 café'],
  ['ランチ お昼 昼ごはん ごはん ご飯 食事', '天丼 ホットドッグ サンド バーガー チキン南蛮 ラム料理 たこ焼き カレー おむすび おにぎり 韓国料理 お弁当'],
  ['おにぎり おむすび', 'おにぎり おむすび'],
  ['スイーツ デザート おやつ お菓子 甘いもの', 'スイーツ 団子 チュロス わたがし わたあめ クレープ シフォン 和菓子 クッキー 焼き菓子 ドーナツ チョコレート 揚げパン'],
  ['わたあめ わたがし 綿あめ 綿菓子', 'わたあめ わたがし'],
  ['飲み物 飲みもの ドリンク', 'ドリンク レモネード ジュース ワイン コーヒー ホットチョコレート'],
  ['お酒 アルコール', 'ワイン'],
  ['パン', 'パン サンド ベーグル バーガー'],
  ['芋 いも さつまいも', '焼き芋 サツマイモ'],
  ['服 洋服 古着', '洋服 古着 Tシャツ'],
  ['子供 子ども こども キッズ', '似顔絵 キーホルダー バルーン わたがし わたあめ'],
  ['植物 花', '多肉植物 押し花 フラワー 一輪挿し'],
  ['やきいも 焼きいも 焼芋 おいも', '焼き芋 焼芋 サツマイモ'],
  ['だんご 団子', '団子 和菓子'],
  ['シュシュ リボン 髪飾り ヘアゴム バレッタ', 'リボン ヘアアクセサリー'],
  ['プレゼント ギフト 贈り物 贈りもの おみやげ お土産 雑貨', 'アクセサリー 名入れ 一輪挿し 手ぬぐい 巾着 布小物 雑貨 カトラリー 焼き菓子 チョコレート 和菓子 琥珀糖 キーチャーム イラストグッズ'],
  ['アクセ ピアス イヤリング ネックレス', 'アクセサリー イヤリング ピアス ブレスレット'],
  ['お肉 肉', 'ケバブ メンチカツ バーガー チキン ラム 肉盛り'],
  ['麺 そば やきそば', '焼きそば オムそば'],
  ['ケーキ', 'シフォン ケーキ'],
  ['体験 ワークショップ ws', 'WS ワークショップ 体験 キーホルダーづくり ヘアアレンジ']
].map(function (x) { return x.map(function (w) { return w.split(' ').map(norm); }); });
/* 目的ボタン(提案 12/24): 文字を打たずに選べる。ことばは店名・販売物・kw(さがす言葉)にあたる */
var PUR = [
  ['lunch', 'お昼ごはん', function (s) { return /天丼|ホットドッグ|ケバブ|サンド|メンチ|バーガー|チキン|ラム|たこ焼|カレー|そば|おむすび|おにぎり|韓国|弁当|惣菜|ベーグル/.test(s.item + (s.kw || '')); }],
  ['sweet', '甘いもの', function (s) { return /スイーツ|団子|チュロス|揚げパン|わた[があ]|クレープ|シフォン|和菓子|クッキー|焼き菓子|ドーナツ|チョコ|焼き芋|琥珀糖/.test(s.item + (s.kw || '')); }],
  ['drink', 'コーヒー・飲みもの', function (s) { return /コーヒー|ドリンク|レモネード|ジュース|ワイン|ホットチョコ|スープ/.test(s.item + (s.kw || '')); }],
  ['gift', '贈りもの', function (s) { return s.g === 'shop' || /名入れ|焼き菓子|チョコ|和菓子|似顔絵/.test(s.item + (s.kw || '')); }],
  ['kids', '子どもと', function (s) { return s.g === 'ws' && !/試食|ヘアアレンジ/.test(s.item) || /わた[があ]|チュロス|クレープ|たこ焼|作りWS|ワークショップ/.test(s.item + (s.kw || '')); }],
  ['ws', '体験', function (s) { return s.g === 'ws' || /WS|ワークショップ|体験/.test(s.item + (s.kw || '')); }]
];
var PURF = {}; PUR.forEach(function (p) { PURF[p[0]] = p; });
function purBar() {
  return '<div class="purs" id="purs">' + PUR.map(function (p) { return '<button type="button" data-pur="' + p[0] + '" aria-pressed="' + (st.pur === p[0]) + '">' + p[1] + '</button>'; }).join('') + '</div>';
}
function okPur(s) { return !st.pur || !PURF[st.pur] || PURF[st.pur][2](s); }
function hitText(s, q) {
  if (!q) return true;
  var t = norm(s.name + s.kana + s.item + (s.kw || '') + G[s.g].ja + G[s.g].en + (s.booth || ''));
  if (t.indexOf(q) >= 0) return true;
  var u = norm(s.name + s.item + (s.kw || ''));
  return SYN.some(function (x) { return x[0].indexOf(q) >= 0 && x[1].some(function (w) { return u.indexOf(w) >= 0; }); });
}
function header(title, back) {
  return '<header class="hd"><button class="bk" type="button" aria-label="戻る" data-back="' + (back || '#/') + '">←</button><h2>' + esc(title) + '</h2></header>';
}
function dayBar() {
  return '<div class="days" id="days">' + [['all', '両日すべて'], ['30', '30日(土)'], ['31', '31日(日)']].map(function (d) {
    var w = d[0] === todayKey() ? 'きょう' : d[0] === nextKey() ? 'あす' : '';
    return '<button type="button" data-d="' + d[0] + '" aria-pressed="' + (st.day === d[0]) + '">' + (w ? '<em>' + w + '</em>' : '') + d[1] + '</button>';
  }).join('') + '</div>';
}
function chipBar(onMap) {
  // ジャンルボタンは2段にそろえて並べる(一覧: 4列×2段、マップ: 3列×2段。マップには「すべて」なし)
  var pr = function (k) { return k === 'wed' ? String(!!(onMap && st.wed)) : onMap ? 'false' : String(st.g === k); };
  var B = (onMap ? [] : [['all', 'すべて', '']]).concat(['kc', 'food', 'shop', 'ws'].map(function (k) { return [k, G[k].ja, gv(k)]; }))
    .concat([['flea', 'フリマ', '--g:#1A6A8E']]).concat(onMap ? [] : [['fav', '♥お気に入り', '--g:#B83A56']]);
  var cn = function (k) { return onMap && G[k] && k !== 'flea' ? '<small data-cn="' + k + '">' + shops.filter(function (s) { return s.g === k && okDay(s); }).length + '</small>' : ''; };
  return '<div class="chips g2' + (onMap ? ' c3 mc' : '') + '" id="chips">' + B.map(function (x) {
    return '<button type="button" style="' + x[2] + '" data-g="' + x[0] + '" aria-pressed="' + pr(x[0]) + '">' + x[1] + cn(x[0]) + '</button>';
  }).join('') + '</div>';
}

/* ---------- 開催までのカウントダウン ---------- */
function phase(now) {
  var d = E.days, i;
  for (i = 0; i < d.length; i++) {
    var s = new Date(d[i].start), e = new Date(d[i].end);
    if (now < s) return { k: 'before', to: s, i: i };
    if (now < e) return { k: 'open', i: i };
  }
  return { k: 'after' };
}
function cdHtml() {
  var now = nowD(), p = phase(now);
  if (p.k === 'open') return '<p class="cd-l" style="font-size:20px;font-weight:700">ただいま開催中!(' + E.days[p.i].label + ')</p>';
  if (p.k === 'after') return '<p class="cd-l" style="font-size:16px">ご来場ありがとうございました</p>';
  var ms = p.to - now, D = Math.floor(ms / 864e5), H = Math.floor(ms / 36e5) % 24, M = Math.floor(ms / 6e4) % 60, S = Math.floor(ms / 1e3) % 60;
  return '<p class="cd-l" style="margin:0 0 4px">' + (p.i === 0 ? '開催まで あと' : '2日目の開場まで あと') + '</p><div class="cd">' +
    [[D, 'DAYS'], [H, 'HOURS'], [M, 'MIN'], [S, 'SEC']].map(function (x) { return '<div><b>' + (x[1] === 'DAYS' ? x[0] : nn(x[0]) || '00') + '</b><small>' + x[1] + '</small></div>'; }).join('') +
    '</div><p class="cd-l"></p>';
}
function statusText() {
  var p = phase(nowD());
  if (p.k === 'open') return 'ただいま開催中';
  if (p.k === 'after') return 'ご来場ありがとうございました';
  var D = Math.floor((p.to - nowD()) / 864e5); // カウントダウンの DAYS と同じ数え方
  return p.i === 0 ? (D > 0 ? '開催まで あと' + D + '日' : 'まもなく開催')  : '2日目は あした10:00から';
}

/* ---------- スプラッシュ ---------- */
var splash = document.getElementById('splash'), cdT;
function showSplash() {
  splash.hidden = false;
  var cd = document.getElementById('cd');
  var tick = function () { cd.innerHTML = cdHtml(); };
  tick(); cdT = setInterval(tick, 1000);
  var close = function () { splash.classList.add('hide'); clearInterval(cdT); setTimeout(function () { splash.hidden = true; }, 500); setTimeout(guideFirst, 450); };
  document.getElementById('go').onclick = close;
  splash.addEventListener('click', function (e) { if (e.target === splash) close(); });
}

/* ---------- はじめての人への案内 ---------- */
/* 本人 1/2: メニューを見てわかることは書かず、ホーム画面に追加・お気に入り・インスタ・相性診断の4つだけ。離脱されないようできるだけ短く。1画面にまとめる案と見比べて、実際の画面を動かしながら案内する形に決定 */
function isApp() { return window.matchMedia('(display-mode: standalone)').matches || !!navigator.standalone; }
function addHow() {
  var ua = navigator.userAgent, ios = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
  // インスタやLINEの中で開いた画面では、ホーム画面に追加できない
  return /Instagram|FBAN|FBAV|Line\//.test(ua) ? (ios ? 'Safari' : 'Chrome') + 'で開くと追加できます' : ios ? '共有ボタン →「ホーム画面に追加」' : '︙ →「ホーム画面に追加」';
}
function guideFirst() {
  // 一度出したら次からは出さない。もう使っている人(お気に入りなどの保存がある人)と、ホーム画面のアプリにも出さない
  try {
    if (localStorage.getItem('vm-guide') || localStorage.getItem('vm-fav') || localStorage.getItem('vm-a2hs') || isApp()) return;
    localStorage.setItem('vm-guide', '1');
  } catch (e) { return; }
  if (!location.hash.replace(/^#\/?/, '')) tourStart();
}
document.addEventListener('click', function (e) {
  if (e.target.closest('[data-guide]')) tourStart();
});
/* 実際のボタンを光らせて順に案内する。光っている所を押すか「つぎへ」で進み、「スキップ」でいつでも閉じる */
var tour = null;
function tourCard(sel) { // お気に入りとインスタのボタンが両方ある最初のお店
  var c = [].filter.call(document.querySelectorAll('#sld .sc'), function (x) { return x.querySelector('.ighit') && x.querySelector('.favi'); })[0];
  return c && c.querySelector(sel);
}
function tourSteps() {
  return [ // ホーム画面に追加は「忘れちゃうから」一番最後(本人 1/2)
    { h: '#/search', el: function () { return tourCard('.favi'); }, t: '行きたいお店を、先にチェック', d: '♡ のお店を、マップにまとめて出せます', done: 'お気に入りに保存しました', act: function (el) { if (el.getAttribute('aria-pressed') !== 'true') el.click(); } },
    { h: '#/search', el: function () { return tourCard('.ighit'); }, t: 'お店のインスタは、ここから' }, // 案内の途中でアプリから出ないよう、押しても開かずにつぎへ進む
    { h: '#/', el: function () { return document.querySelector('.menu a[href="#/shindan"]'); }, t: 'ふたりの相性診断は、ここから' }, // 押しても「つぎへ」でも、結果のサンプルへ
    { fin: 1 },
    isApp() ? null : { h: '#/', el: function () { return document.getElementById('a2hs') || document.querySelector('.hero'); }, t: 'ホーム画面に追加できます', d: addHow() }
  ].filter(Boolean);
}
function tourStart() {
  if (tour) return;
  closeSheet(); st.g = 'all'; st.q = ''; st.pur = '';
  var o = document.createElement('div'); o.className = 'tour'; o.setAttribute('role', 'dialog'); o.setAttribute('aria-modal', 'true'); o.setAttribute('aria-label', '使い方');
  o.innerHTML = '<div class="hole"></div><div class="tb"><p aria-live="polite"></p><small></small><div class="tf"><button type="button" data-ts>スキップ</button><span class="dots"></span><button type="button" class="nx" data-tn></button></div></div>';
  document.body.appendChild(o);
  TY.map(tyImg).concat(WP.map(function (x) { return wpImg(x[0]); })).forEach(function (u) { new Image().src = u; }); // 最後の場面の絵と写真を先に読んでおく
  tour = { o: o, i: -1, s: tourSteps(), el: null, busy: false };
  o.addEventListener('touchmove', function (e) { e.preventDefault(); }, { passive: false });
  o.addEventListener('wheel', function (e) { e.preventDefault(); }, { passive: false });
  o.addEventListener('click', function (e) {
    if (e.target.closest('[data-ts]')) return tourEnd();
    if (tour.busy || Date.now() - tour.at < 350) return; // 続けて押したとき、次の場面まで進まないように
    var end = tour.i === tour.s.length - 1;
    if (e.target.closest('[data-tn]')) return end ? tourShindan() : tourNext();
    if (end) return;
    var b = tour.el && tour.el.getBoundingClientRect(), s = tour.s[tour.i];
    if (!b || e.target.closest('.tb') || e.clientX < b.left - 8 || e.clientX > b.right + 8 || e.clientY < b.top - 8 || e.clientY > b.bottom + 8) return;
    if (!s.act) return tourNext();
    s.act(tour.el); o.querySelector('p').textContent = s.done; tour.busy = true;
    var me = tour; setTimeout(function () { if (tour === me) tourNext(); }, 900);
  });
  tourNext();
}
function tourEnd(stay) {
  if (!tour) return;
  tour.o.remove(); tour = null;
  if (!stay) window.scrollTo(0, 0);
  if (!stay && location.hash === '#/search') location.replace('#/'); // 途中でやめてもトップに戻す
}
function tourShindan() { tourEnd(true); location.hash = '#/shindan'; }
function tourNext() {
  var me = tour, s = me.s[++me.i];
  if (!s) return tourEnd();
  if (s.fin) return tourFin(me);
  me.busy = true; me.el = null; me.o.classList.add('wait');
  if ((location.hash || '#/') !== s.h) location.replace(s.h);
  var n = 0;
  (function find() { // 画面が切りかわり、紹介画像が出るまで少し待つ
    if (tour !== me) return;
    var el = (location.hash || '#/') === s.h && s.el(), pic = el && el.closest('.pic'), im = pic && pic.querySelector('img');
    if (im && im.loading === 'lazy') im.loading = 'eager';
    if ((!el || (im && !(im.complete && im.naturalWidth))) && n++ < 50) return void setTimeout(find, 100);
    if (!el) { me.busy = false; return tourNext(); }
    // お店の場面は、紹介画像が上から全部見える位置に合わせる(♡とインスタで後ろの画面を動かさない)。入りきらない低い画面では、ボタンと吹き出しが見えるところまで送る
    var r = el.getBoundingClientRect(), y = r.top + r.height / 2 - innerHeight * .42;
    if (pic) { var bar = document.querySelector('.bar'); y = Math.max(pic.getBoundingClientRect().top - (bar ? bar.getBoundingClientRect().height + 52 : 52) - 16, r.bottom + 150 - innerHeight); }
    window.scrollTo(0, Math.max(0, window.scrollY + y));
    me.el = el; me.busy = false;
    me.o.querySelector('p').textContent = s.t;
    me.o.querySelector('small').textContent = s.d || ''; me.o.querySelector('small').hidden = !s.d;
    me.o.querySelector('.dots').innerHTML = me.s.map(function (x, i) { return x.fin ? '' : '<i' + (i === me.i ? ' class="on"' : '') + '></i>'; }).join('');
    var nx = me.o.querySelector('[data-tn]'), end = me.i === me.s.length - 1;
    nx.textContent = end ? '診断してみる' : 'つぎへ'; me.o.querySelector('.tf [data-ts]').textContent = end ? 'アプリをはじめる' : 'スキップ';
    me.o.classList.toggle('end', end); me.at = Date.now();
    tourPlace(); tourFollow(me); me.o.classList.remove('wait'); nx.focus({ preventScroll: true });
  })();
}
/* 最後に、診断でどこまでわかるかを3枚、タップで順に見せる(本人 1/2: 「〇〇のふたり」と%はやめて、全16タイプ・「これからのふたりに」・エステリオの実際の結婚式)。
   「これからのふたりに」の文は shindan/ の「おたがいのトリセツ」を短く言いかえたもの、写真は結果に実際に出るもの(くま WCGF と しば犬 HCLE の組み合わせ、写真は選んだ「好き」ごとに出るもの) */
var TY = 'WALF WALE WAGF WAGE WCLF WCLE WCGF WCGE HALF HALE HAGF HAGE HCLF HCLE HCGF HCGE'.split(' ');
var WP = [['out-9', 'アウトドア'], ['food-7', '食べること'], ['ride-4', '乗りもの'], ['watch-5', 'スポーツ観戦']];
function tyImg(k) { return 'shindan/types/' + k + '.webp'; }
function wpImg(f) { return 'shindan/photos/' + f + '.jpg'; }
function tourFin(me) {
  me.el = null; me.busy = true;
  var tip = function (k, w, d) { return '<div class="ft"><img src="' + tyImg(k) + '" alt="" width="84" height="84"><div><b>' + w + '</b><span>' + d + '</span></div></div>'; };
  var S = [
    ['ふたりは、どのタイプ？', '全16タイプの性格', '<div class="f16">' + TY.map(function (k) { return '<img src="' + tyImg(k) + '" alt="" width="64" height="64">'; }).join('') + '</div>'],
    ['これからのふたりに', '', tip('WCGF', '悩んでいるくまさんには', 'まず、ゆっくり話を<br>聞いてあげましょう。') + tip('HCLE', '疲れているしば犬さんには', '元気が戻ってから、<br>お出かけに誘いましょう。')],
    ['こんな結婚式が合いそう', 'エステリオの実際の結婚式の写真から', '<div class="fw">' + WP.map(function (x) { return '<figure><img src="' + wpImg(x[0]) + '" alt=""><figcaption>' + x[1] + '</figcaption></figure>'; }).join('') + '</div>']
  ];
  me.o.classList.add('fin');
  var fc = document.createElement('div'), end = me.i === me.s.length - 1; fc.className = 'fc'; me.o.appendChild(fc);
  fc.innerHTML = '<h3>こんなところまでわかる</h3><div class="fl" aria-live="polite">' + S.map(function (x) {
    return '<section class="fr"><h4>' + x[0] + '</h4>' + (x[1] ? '<small>' + x[1] + '</small>' : '') + '<div class="fb">' + x[2] + '</div></section>';
  }).join('') + '</div><div class="dots">' + S.map(function () { return '<i></i>'; }).join('') + '</div>' +
    '<button type="button" class="btn" data-fx></button><button type="button" data-ts></button>';
  var n = -1, t = 0, fl = fc.querySelector('.fl'), b = fc.querySelector('.btn');
  var next = function () {
    if (Date.now() - t < 350) return; // 続けて押したとき、2枚ぶん進んだり診断が開いたりしないように
    if (n === S.length - 1) {
      if (end) return tourShindan();
      fc.remove(); me.o.classList.remove('fin'); return tourNext();
    }
    n++; t = Date.now();
    [fl.children, fc.querySelectorAll('.dots i')].forEach(function (l) { [].forEach.call(l, function (x, i) { x.classList.toggle('on', i === n); }); });
    var last = end && n === S.length - 1; // ホーム画面のアプリでは、ここが最後の場面
    b.textContent = last ? '診断してみる' : 'つぎへ'; fc.querySelector('[data-ts]').textContent = last ? 'アプリをはじめる' : 'スキップ';
  };
  fc.addEventListener('click', function (e) {
    if (e.target.closest('[data-ts]')) return;
    e.stopPropagation();
    if (e.target.closest('[data-fx]') || (!(end && n === S.length - 1) && e.target.closest('.fl'))) next();
  });
  next(); b.focus({ preventScroll: true });
}
function tourFollow(me) { // 画像の読みこみや画面の伸び縮みで位置が動いても、枠をボタンに合わせ続ける
  if (me.fol) return; me.fol = 1; var last = '';
  (function f() {
    if (tour !== me) return;
    if (me.el) { var b = me.el.getBoundingClientRect(), k = [b.left, b.top, b.width, b.height, innerHeight].join(); if (k !== last) { last = k; tourPlace(); } }
    requestAnimationFrame(f);
  })();
}
function tourPlace() {
  if (!tour || !tour.el) return;
  var b = tour.el.getBoundingClientRect(), h = tour.o.querySelector('.hole'), t = tour.o.querySelector('.tb'), g = 7;
  h.style.cssText = 'left:' + (b.left - g) + 'px;top:' + (b.top - g) + 'px;width:' + (b.width + g * 2) + 'px;height:' + (b.height + g * 2) + 'px';
  var below = b.bottom + g + 18, fits = below + t.offsetHeight + 12 < innerHeight;
  t.style.top = (fits ? below : Math.max(12, b.top - g - 18 - t.offsetHeight)) + 'px';
  t.classList.toggle('up', !fits);
  t.style.setProperty('--ax', Math.max(24, Math.min(t.offsetWidth - 24, b.left + b.width / 2 - t.offsetLeft)) + 'px');
}
window.addEventListener('resize', tourPlace);
window.addEventListener('keydown', function (e) { if (e.key === 'Escape') tourEnd(); });
window.addEventListener('popstate', function () { if (tour && (location.hash || '#/') !== (tour.s[tour.i] || { h: '#/' }).h) tourEnd(true); });

/* ---------- 画面 ---------- */
var FAIR = 'https://select.crm.oiwaii-taian.com/customer/public/bridal_fair_pages/uYuoFF0qslxtUAQXw2CFJeeGN6ydmyFa/fairs';
/* Marché × 甲府花嫁フェス 会場(チャペル。本人 12/28 予約ブースから改名)。中身は data.js の booking。特典は「かんたん見積もりをした方」と「当日予約してご成約した方」に分ける */
function vBooking() {
  var B = VM.booking, ill = function (f) { return '<img src="img/illust/' + f + '.webp" alt="" width="376" height="376">'; };
  return header('花嫁フェス会場') + '<div class="bk2">' +
    '<p class="lead"><small class="ey">Marché × 甲府花嫁フェス</small><b>2日間だけ、チャペルが花嫁フェスに</b></p>' +
    '<p class="intro">マルシェの2日間、チャペルで「甲府花嫁フェス」を同時開催します。結婚式の費用がその場でわかる「かんたん見積もり」をした方に、<b>当日限定の特典を4つ</b>ご用意しました。入場も見積もりも無料、事前予約もいりません。お買い物の途中に、ふらっとのぞいてみてください。</p>' +
    '<figure class="bkph"><img src="img/spots/chapel-in.jpg" alt="自然光のチャペル" width="828" height="590"><figcaption>会場はチャペルの中です</figcaption></figure>' +
    '<section class="bkc"><div class="top">' + ill('calc') + '<h3>' + esc(B.title) + '</h3><p>' + esc(B.text) + '</p><p class="tags">' + B.tags.map(function (x) { return '<span>' + esc(x) + '</span>'; }).join('') + '</p>' +
    '<a class="btn" href="#/map/@' + VM.places.findIndex(function (p) { return p.kind === 'chapel'; }) + '">会場の場所をマップで見る</a></div>' +
    '<h4 class="band"><small>かんたん見積もりをした方に</small>当日限定の特典</h4><ul>' + B.perks.map(function (x, i) {
      return '<li>' + ill(x.img) + '<div><em>特典 ' + (i + 1) + '</em><b>' + esc(x.t) + '</b><p>' + esc(x.d) + '</p></div></li>';
    }).join('') + '</ul><p class="nt">' + B.notes.map(esc).join('<br>') + '</p>' +
    '<p class="nt dl">花嫁フェス会場でご予約のうえ、ご成約された方には、' + esc(B.deal.t) + '。' + esc(B.deal.d) + '。</p></section>' +
    '<div class="card"><h4>どんな見積もりができる?</h4><p>' + esc(B.about) + '</p></div>' +
    // ここから下は「あわせて楽しめます」(衣裳展示→Instagram)。フリマは花嫁フェスの一部ではないので載せない(本人 12/28)
    '<h4 class="also">あわせて楽しめます</h4><p class="lead s" style="margin-top:4px">衣裳展示は、見るだけでも大歓迎です。</p>' +
    VM.events.filter(function (e) { return !e.booking; }).map(function (e) {
      return '<div class="card">' + (e.badge ? '<span class="bdg">' + esc(e.badge) + '</span>' : '') + '<h4>' + esc(e.title) + '</h4><p>' + esc(e.text) + '</p>' + (e.place ? '<p class="meta">展示場所　' + esc(e.place) + '</p>' : '') + '</div>';
    }).join('') +
    '<p class="lead s">最新情報はInstagramで</p><a class="btn sub" href="' + esc(E.instagram) + '" target="_blank" rel="noopener">公式Instagramを見る</a>' +
    '<p class="fair">後日ゆっくり式場を見てみたい方は <a href="' + FAIR + '" target="_blank" rel="noopener">見学の日程を見る ›</a></p></div>';
}
/* ご来場の前に(駐車場・悪天候時・お支払い)。文言は data.js の event.info */
function infoHtml() {
  if (!(E.info || []).length) return '';
  return '<section class="card info"><h3>ご来場の前に</h3><dl class="kv">' + E.info.map(function (x) {
    return '<dt>' + esc(x.t) + '</dt><dd>' + esc(x.d) + (x.ig ? '<a href="' + esc(E.instagram) + '" target="_blank" rel="noopener">公式Instagramを見る</a>' : '') + (x.href ? '<a href="' + esc(x.href) + '" target="_blank" rel="noopener">' + esc(x.btn) + '</a>' : '') + '</dd>';
  }).join('') + '</dl></section>';
}
function vHome() {
  var standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  var tip = standalone || localStorage.getItem('vm-a2hs') ? '' :
    '<div class="a2hs" id="a2hs"><span>📲</span><span><b>ホーム画面に追加</b>するとアプリのようにすぐ開けます。<br>iPhone：共有ボタン →「ホーム画面に追加」<br>Android：︙メニュー →「ホーム画面に追加」<br><small>※iPhoneはお気に入りの保存がSafariとホーム画面のアプリで別々になります</small></span><button type="button" aria-label="閉じる" data-x="a2hs">×</button></div>';
  return '<section class="hero"><p class="en">The 5th</p><h1>VILLA Marché<br>&amp; Flea Market</h1><p>2027.1.30 sat – 31 sun ／ ' + esc(E.hours) + '<br>' + esc(E.venue) + '</p><span class="st">' + statusText() + '</span></section>' +
    '<nav class="menu">' +
    '<a href="#/map"><span class="ic">⌖</span><b>館内マップ</b><small>出店場所・トイレなど</small></a>' +
    '<a href="#/search"><span class="ic">⌕</span><b>出店者一覧</b><small>ジャンル・販売物で探す</small></a>' +
    '<a href="#/flea"><span class="ic">✿</span><b>フリーマーケット</b><small>' + (VM.flea.soon ? '近日公開' : '会場の区画図を見る') + '</small></a>' +
    '<a href="#/shindan"><span class="ic">❦</span><b>ふたりの相性診断</b><small>12問でふたりの相性がわかる</small></a>' +
    '<a class="wide" href="#/booking" style="--navy:#A84A24"><span class="ic">❀</span><span class="tx"><b>甲府花嫁フェス</b><small>2日間だけ・当日限定特典</small></span></a>' +
    '<a class="wide" href="#/esterio"><span class="ic">✦</span><span class="tx"><b>ヴィラ・エステリオだからできること</b><small>テーマ挙式・理念式・フォトウエディング・宴会</small></span></a>' +
    '</nav>' + infoHtml() + tip +
    '<p class="foot"><button type="button" data-guide>使い方</button> ／ <a href="' + esc(E.hp) + '" target="_blank" rel="noopener">公式ホームページ</a> ／ <a href="' + esc(E.instagram) + '" target="_blank" rel="noopener">Instagram</a></p>';
}

/* --- フォトギャラリー(結婚式モードと同じ写真 GAL.photos。場所で絞り込み) --- */
var GL = { loc: 'all' };
var GLOC = (window.GAL && GAL.places) ? GAL.places.map(function (q) { return q.n; }) : ['ガーデン', 'チャペル', '披露宴会場', '受付'];
function vGallery() {
  if (!window.GAL) return header('フォトギャラリー') + '<p class="empty">写真を読み込めませんでした。</p>';
  return header('フォトギャラリー') + '<div class="bar"><p class="glead">ヴィラ・エステリオで実際にあった結婚式の写真です。</p>' +
    '<div class="chips g2" id="gloc" style="grid-template-columns:repeat(3,1fr)">' + [['all', 'すべて']].concat(GLOC.map(function (l) { return [l, l]; })).map(function (x) {
      return '<button type="button" data-gl="' + esc(x[0]) + '" aria-pressed="' + (GL.loc === x[0]) + '">' + esc(x[1]) + '</button>';
    }).join('') + '</div></div><div id="gal"></div>';
}
function galList() { return GAL.photos.filter(function (p) { return GL.loc === 'all' || p.l.indexOf(GL.loc) >= 0; }); }
function renderGal() {
  var el = document.getElementById('gal'); if (!el || !window.GAL) return;
  var L = galList();
  el.innerHTML = '<p class="cnt">' + L.length + '枚</p>' + (L.length ? '<div class="ggrid">' + L.map(function (p) {
    return '<button type="button" class="gph" data-gp="' + esc(p.f) + '"><img src="' + (GAL.dir == null ? 'shindan/photos/' : GAL.dir) + esc(p.f) + '.jpg" alt="' + esc(p.c) + '" width="900" height="508" loading="lazy" decoding="async"></button>';
  }).join('') + '</div>' : '<p class="empty">この場所の写真はまだありません。</p>');
}
function galSheet(f) {
  var L = galList(), i = 0; L.forEach(function (p, j) { if (p.f === f) i = j; }); var p = L[i]; if (!p) return;
  openSheet('<div class="gsh"><img src="' + (GAL.dir == null ? 'shindan/photos/' : GAL.dir) + esc(p.f) + '.jpg" alt="' + esc(p.c) + '" width="900" height="508"><p class="gcap">' + esc(p.c) + '</p>' +
    '<p class="gtags">' + p.l.map(function (t) { return '<span class="tag">' + esc(t) + '</span>'; }).join('') + '</p>' +
    '<div class="gnav"><button type="button" data-gp="' + esc((L[i - 1] || L[L.length - 1]).f) + '">‹ 前の写真</button><span>' + (i + 1) + ' / ' + L.length + '</span><button type="button" data-gp="' + esc((L[i + 1] || L[0]).f) + '">次の写真 ›</button></div></div>');
}

/* --- ヴィラ・エステリオのこと(テーマ挙式。中身は data.js の esterio。予約・見学の導線は入れない、本人 12/28) --- */
function vEsterio(sub) {
  var D = VM.esterio, br = function (t) { return esc(t).replace(/\n/g, '<br>'); };
  if (sub === 'theme') return vEsterioTheme();
  var K = {}; D.kinds.forEach(function (k) { K[k.id] = k; });
  var top = function (k) { return '<section class="eh sm" style="background-image:url(' + esc(k.img) + ')"><small>ヴィラ・エステリオだからできること</small><h3>' + esc(k.t) + '</h3><p>' + esc(k.c) + '</p></section>'; };
  var more = '<p class="esback"><a href="#/esterio">‹ ほかの楽しみ方も見る</a></p>';
  if (sub === 'rinen') { var R = D.rinen; return header('理念式', '#/esterio') + '<div class="es">' + top(K.rinen) + '<section class="es-s"><p class="es-lead rq">' + esc(R.lead) + '</p><p class="es-lead">' + esc(R.about) + '</p></section>' +
    '<section class="es-s"><h3>たとえば、こんなことを話します</h3><ul class="rask">' + R.ask.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul><p class="exn">' + esc(R.asknote) + '</p></section>' +
    '<section class="es-s"><h3>理念は、こんなときに効いてくる</h3>' + R.scene.map(function (x) { return '<div class="pcard"><b>' + esc(x[0]) + '</b><p>' + esc(x[1]) + '</p><p class="rv"><small>つくった夫婦の声</small>' + esc(x[2]) + '</p></div>'; }).join('') + '</section>' +
    '<section class="es-s"><h3>実際の理念と、込めた想い</h3>' + R.ex.map(function (x) { return '<div class="rex"><b>' + esc(x[0]) + '</b><span>' + esc(x[1]) + '</span><p><em>ふたりの毎日では</em>' + esc(x[2]) + '</p></div>'; }).join('') + '</section>' +
    '<section class="es-s"><h3>理念のつくり方と理念式</h3><p class="es-lead">' + esc(R.how) + '</p>' +
    '<p class="exn">' + esc(R.note) + '</p><a class="btn sub" style="margin-top:14px" href="' + esc(R.link) + '" target="_blank" rel="noopener">' + esc(R.ltxt) + '</a></section>' + more + '</div>'; }
  if (sub === 'photo') { var F = D.photo; return header('フォトウエディング', '#/esterio') + '<div class="es">' + top(K.photo) + '<div class="ph big">' + F.gal.map(function (f) { return '<img src="img/photo/' + esc(f) + '.jpg" alt="" loading="lazy">'; }).join('') + '</div><p class="exn gn">' + esc(F.galnote) + '</p>' +
    '<section class="es-s"><p class="es-lead">' + esc(F.lead) + '</p></section>' +
    '<section class="es-s"><h3>どこで撮る?</h3>' + F.where.map(function (w, i) {
      return '<details class="cat"' + (i ? '' : ' open') + '><summary><b>' + esc(w.t) + '</b><span>' + esc(w.c) + '</span></summary><div class="ph">' + w.ph.map(function (f) { return '<img src="' + esc(f) + '" alt="" loading="lazy">'; }).join('') + '</div><p class="t">' + esc(w.d) + '</p><div class="plx">' +
        w.plans.map(function (x) { return '<div><b>' + esc(x[0]) + '</b><em>' + esc(x[1]) + '</em><p>' + esc(x[2]) + '</p></div>'; }).join('') + '</div></details>';
    }).join('') + '<p class="tg2">ほかにも: ' + F.more.map(esc).join('・') + '</p></section>' +
    '<section class="es-s"><h3>衣裳</h3><p class="es-lead">' + esc(F.costume) + '</p><h3>撮影の流れ</h3><ol class="flow">' +
    F.flow.map(function (x) { return '<li><b>' + esc(x[0]) + '</b>' + esc(x[1]) + '</li>'; }).join('') + '</ol>' +
    '<p class="exn">' + esc(F.pnote) + '</p><a class="btn sub" style="margin-top:14px" href="' + esc(F.link) + '" target="_blank" rel="noopener">' + esc(F.ltxt) + '</a></section>' + more + '</div>'; }
  if (sub === 'party') return header('宴会・お祝い', '#/esterio') + '<div class="es">' + top(K.party) + '<section class="es-s"><p class="es-lead">' + esc(D.party.lead) + '</p>' +
    D.party.list.map(function (x) { return '<div class="pcard"><b>' + esc(x.t) + '</b><small>' + esc(x.w) + '</small><p>' + esc(x.d) + '</p></div>'; }).join('') +
    '<p class="exn">' + esc(D.party.note) + '</p></section>' + more + '</div>';
  return header('エステリオだからできること') + '<div class="es"><section class="eh hub"><small>' + esc(D.hub.ey) + '</small><h3>' + br(D.hub.t) + '</h3><p>' + esc(D.hub.d) + '</p></section><div class="kinds">' +
    D.kinds.map(function (k) { return '<a href="#/esterio/' + k.id + '"><img src="' + esc(k.img) + '" alt="" loading="lazy"><span><b>' + esc(k.t) + '</b>' + esc(k.c) + '</span></a>'; }).join('') +
    '</div><div class="esend"><b>気になるものがあれば、</b><br>今日のチャペル(花嫁フェス会場)で<br>気軽に話しかけてください。</div></div>';
}
function vEsterioTheme() {
  var D = VM.esterio, P = 'shindan/photos/', br = function (t) { return esc(t).replace(/\n/g, '<br>'); };
  var img = function (f, w) { return '<img src="' + P + esc(f) + '.jpg" alt="" width="900" height="508" loading="lazy" decoding="async">'; };
  return header('テーマ挙式', '#/esterio') + '<div class="es">' +
    '<section class="eh"><small>' + esc(D.hero.ey) + '</small><h3>' + br(D.hero.t) + '</h3><p>' + br(D.hero.d) + '</p></section>' +
    '<section class="es-s"><h3>テーマ挙式のつくり方</h3><p class="sub">ふたりのことを聞くところから、はじまります。</p><ol class="flow">' +
    D.steps.map(function (x) { return '<li><b>' + esc(x.t) + '</b>' + esc(x.d) + '</li>'; }).join('') + '</ol>' +
    '<div class="ex"><p class="exh">たとえば</p><div class="exr"><span>出会い</span><p>' + esc(D.ex.meet) + '</p></div><div class="exr th"><span>テーマ</span><p>' + esc(D.ex.theme) + '</p></div><div class="exg">' +
    D.ex.ph.map(function (x) { return '<figure>' + img(x[0]) + '<figcaption>' + esc(x[1]) + '<br>' + esc(x[2]) + '</figcaption></figure>'; }).join('') +
    '</div><p class="exn">' + esc(D.ex.note) + '</p></div></section>' +
    '<section class="es-s"><h3>「好き」から生まれたテーマ</h3><p class="sub">タップすると、ここで本当にあった結婚式の写真が開きます。</p>' +
    D.cats.map(function (c, i) {
      return '<details class="cat"' + (i ? '' : ' open') + '><summary><b>' + esc(c.t) + '</b><span>' + esc(c.c) + '</span></summary><div class="ph">' + c.ph.map(function (f) { return img(f); }).join('') +
        '</div><p class="t">' + esc(c.d) + '</p><p class="tg">' + c.tags.map(function (g) { return '<span>' + esc(g) + '</span>'; }).join('') + '</p></details>';
    }).join('') + '<p class="note">ここにない「好き」も、テーマになります。</p></section>' +
    '<section class="es-s"><h3>テーマ挙式ができる理由</h3><div class="why">' + D.why.map(function (x) { return '<div><b>' + esc(x[0]) + '</b>' + esc(x[1]) + '</div>'; }).join('') + '</div></section>' +
    /* よくある質問は本人「いらない」で外した(12/28、data.js の faq は残置) */
    '<div class="esend"><b>ふたりの物語を、聞かせてください。</b><br>今日のチャペル(花嫁フェス会場)でも、<br>気軽に話しかけてください。</div>' +
    '<a class="btn sub" href="#/shindan">ふたりの相性診断をしてみる</a><p class="esback"><a href="#/esterio">‹ ほかの楽しみ方も見る</a></p></div>';
}

/* --- ふたりの相性診断(shindan/ の別ページを枠の中で開く。中身は診断スレッドで直し check/copy-shindan.sh で写す) --- */
function vShindan() {
  return header('ふたりの相性診断') + '<iframe class="sdf" src="shindan/index.html" title="ふたりの相性診断"></iframe>';
}

/* --- マップ --- */
var mp = null; // {s,tx,ty}
var BOOTHS = null;
function booths() {
  if (BOOTHS) return BOOTHS;
  var m = {};
  shops.forEach(function (s) {
    if (!s.booth) return;
    var b = m[s.booth] || (m[s.booth] = { no: s.booth, list: [], x: 0, y: 0 });
    b.list.push(s); b.x += s.x; b.y += s.y;
  });
  BOOTHS = Object.keys(m).map(function (k) {
    var b = m[k]; b.x /= b.list.length; b.y /= b.list.length;
    b.g = b.no[0] === 'K' ? 'kc' : b.no[0] === 'F' ? 'food' : b.list.every(function (s) { return s.g === 'ws'; }) ? 'ws' : 'shop';
    b.list.sort(function (a, c) { return (a.day === '31') - (c.day === '31'); });
    return b;
  });
  return BOOTHS;
}
function boothOf(no) { return booths().filter(function (b) { return b.no === no; })[0]; }
function boothShown(b) { return b.list.filter(function (s) { return okDay(s) && okG(s); }); }
function vMap() {
  st.g = st.favMap ? 'fav' : 'all'; // マップではジャンルで絞り込まない(ボタンは一覧とエリア移動)。#/map/fav のときだけお気に入りのお店にしぼる
  // ピンはブースごとに1つ(30日と31日で同じ枠を使う店もまとめる)
  var pins = booths().map(function (b) {
    return '<button type="button" class="pin" data-b="' + esc(b.no) + '" style="' + gv(b.g) + ';left:' + (b.x / 100 * MW) + 'px;top:' + (b.y / 100 * MH) + 'px" aria-label="' + esc(b.list.map(function (x) { return x.name; }).join('・')) + '"><span class="pn"></span></button>';
  }).join('') + VM.places.map(function (p, i) {
    return '<button type="button" class="pin pl ' + p.kind + '" data-p="' + i + '" style="left:' + (p.x / 100 * MW) + 'px;top:' + (p.y / 100 * MH) + 'px" aria-label="' + esc(p.name) + '">' + (p.kind === 'fc' ? FCI + '<b>' + esc(p.label || p.name) + '</b>' : p.kind === 'chapel' ? '<b>' + esc(p.name) + '</b><small>' + esc(p.label) + '</small>' : p.kind === 'parking' ? '<b>P</b><span>' + esc(p.name) + '</span>' : p.kind === 'baby' ? PI.baby.replace('母子室', esc(p.name)) : PI[p.kind]) + '</button>';
  }).join('');
  pins += (VM.spots || []).map(function (p, i) {
    return '<button type="button" class="pin spot" data-sp="' + i + '" style="left:' + (p.x / 100 * MW) + 'px;top:' + (p.y / 100 * MH) + 'px" aria-label="' + esc(p.name) + 'の写真"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/></svg></button>';
  }).join('');
  // キッチンカーは、全体表示のときだけエリアのボタンでまとめ、押すとお店の一覧を出す(店の数は mapFilter で日ごとに入れる)。拡大すると1台ごとの場所と店名が出る
  /* キッチンカーもほかのお店と同じピンにした(本人 12/28。会場図のオレンジの大枠は駐車場)。kcAreas はエリアへ移動する範囲(KCZ)にだけ使う */
  // 結婚式モード: 場所ごとの写真アイコン(ふだんは隠す)
  pins += (window.GAL ? GAL.places : []).map(function (q) { return '<span class="wlab" style="left:' + q.x + 'px;top:' + q.y + 'px">' + esc(q.n) + '</span>'; }).join('');
  pins += WED.map(function (w, i) {
    var n = w.list.length;
    var dir = GAL.dir == null ? 'shindan/photos/' : GAL.dir;
    return '<button type="button" class="wpin" data-wed="' + i + '" style="left:' + w.x + 'px;top:' + w.y + 'px" aria-label="' + esc(w.loc) + 'の結婚式の写真 ' + n + '枚"><span class="wth" style="background-image:url(' + esc(dir + w.list[0].f) + '.jpg)"></span><small>' + n + '</small></button>';
  }).join('');
  pins += (VM.labels || []).map(function (l) {
    return '<span class="mlab' + (l.v ? ' v' : '') + '" style="left:' + (l.x / 100 * MW) + 'px;top:' + (l.y / 100 * MH) + 'px">' + esc(l.t) + '</span>';
  }).join('');
  return header('館内マップ') + '<div class="bar">' + chipBar(1) + (st.wed ? dayBar().replace('id="days"', 'id="days" style="display:none"') : dayBar()) + '</div>' +
    '<div class="mapv" id="mapv"><div class="mapc' + (st.wed ? ' wed' : '') + (st.favMap ? ' favm' : '') + '" id="mapc"><img src="img/floor.svg" alt="ヴィラ・エステリオ館内図" width="2415" height="1765">' + pins + '</div>' +
    '<div class="zoom"><button type="button" data-z="0" aria-label="全体" style="font-size:13px">全体</button><button type="button" id="wcb" aria-pressed="false" style="font-size:11px">トイレ</button></div>' +
    (st.favMap ? '<div class="favbar"><span id="favn"></span><a href="#/map">全店を表示</a></div>' : '') +
    '<button type="button" class="mnav r" data-side="r" hidden>キッチンカー・フリマ側 ›</button><button type="button" class="mnav l" data-side="l" hidden>‹ ガーデン側</button></div>';
}
var FCI = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 3v8M5 3v5a2 2 0 0 0 4 0V3M7 11v10M17 3c-2 1-3 3.5-3 7h3v11"/></svg>';
/* 結婚式モード(本人 12/23): ブースを薄くして、場所ごとに実際の結婚式の写真を見られる。位置は map px */
/* 結婚式モード: 写真は編集ページでマップに置いた位置(x,y)ごとにまとめて印を出す(本人 12/28「前に指定したものとズレて」)。
   場所の名前(GAL.places)は文字で出し、印を押すとその場所の宣材写真・説明→その位置の写真 */
var WED = [];
if (window.GAL) GAL.photos.forEach(function (p) {
  var w = WED.filter(function (q) { return q.x === p.x && q.y === p.y; })[0];
  if (!w) WED.push(w = { x: p.x, y: p.y, loc: p.l[0] || '', list: [] });
  w.list.push(p);
});
function setWed(on) {
  if (on && st.favMap) { location.hash = '#/map/wed'; return; }
  if (on) setWc(false);
  st.wed = on; var c = document.getElementById('mapc'); if (c) c.classList.toggle('wed', on); dayFloor();
  var dd = document.getElementById('days'); if (dd && c) dd.style.display = on ? 'none' : ''; // 結婚式モードでは日付の切り替えを出さない
  var b = document.querySelector('#chips [data-g="wed"]'); if (b) b.setAttribute('aria-pressed', on);
  closeSheet(); if (on && mapInit.area) mapInit.area('wed');
}
/* トイレの印を大きくして、会場全体の中で見せる */
function setWc(on) {
  var c = document.getElementById('mapc'), b = document.getElementById('wcb'); if (!c || !b) return;
  c.classList.toggle('wcon', on); b.setAttribute('aria-pressed', on);
}
/* 結婚式モードの場所のシート(本人 12/28): 宣材写真→場所の説明→本人が選んだ写真を縦にスクロール。宣材写真と説明は data.js の VM.wedInfo */
function wedSheet(i) {
  var w = WED[i], inf = (VM.wedInfo || {})[w.loc] || {}, dir = GAL.dir == null ? 'shindan/photos/' : GAL.dir;
  var L = w.list.filter(function (p) { return p.f !== inf.hero; }); if (!L.length) L = w.list;
  openSheet('<div class="wsh">' + (inf.hero ? '<img class="wh" src="' + esc(dir + inf.hero) + '.jpg" alt="' + esc(w.loc) + '" width="900" height="508">' : '') +
    '<h3>' + esc(w.loc) + '</h3>' + (inf.text ? '<p class="wt">' + esc(inf.text) + '</p>' : '') +
    '<p class="wl">ここで撮った実際の結婚式 ' + L.length + '枚</p>' + L.map(function (p) {
      return '<figure><img src="' + esc(dir + p.f) + '.jpg" alt="' + esc(p.c) + '" width="900" height="508" loading="lazy">' + (p.c ? '<figcaption>' + esc(p.c) + '</figcaption>' : '') + '</figure>';
    }).join('') + '</div>');
}
/* KCZ はキッチンカーの全部のエリアを囲む範囲 */
var KCZ = VM.kcAreas.reduce(function (z, a) { return { x0: Math.min(z.x0, a.x), y0: Math.min(z.y0, a.y), x1: Math.max(z.x1, a.x + a.w), y1: Math.max(z.y1, a.y + a.h) }; }, { x0: 1e9, y0: 1e9, x1: 0, y1: 0 });
function kcList() { return shops.filter(function (s) { return s.g === 'kc' && okDay(s) && (st.g !== 'fav' || isFav(s)); }); }
function boothOpen(no) {
  var b = boothOf(no), L = boothShown(b);
  if (b.list.length === 1) shopSheet(b.list[0]);
  else if (L.length && b.list.some(isNext)) boothSheet(no); // きょうとあすでお店がかわる場所は両方見せる
  else if (L.length === 1) shopSheet(L[0]);
  else boothSheet(no);
}
function boothSheet(no) {
  var b = boothOf(no), L = boothShown(b); if (!L.length) L = b.list; else L = L.concat(b.list.filter(isNext));
  openSheet('<div class="kcs" style="' + gv(b.g) + '"><h3>この場所のお店</h3><p>' + (b.list.some(function (s) { return s.day !== 'both'; }) ? '日によって出店するお店がかわります。' : 'この場所のお店です。') + '</p>' +
    L.map(function (s) { return '<button type="button" class="row" data-kcs="' + esc(s.code) + '" data-from="b:' + esc(no) + '" style="' + gv(s.g) + '"><i></i><span><b>' + esc(s.name) + '</b><small>' + esc(s.item) + '</small></span><span class="tag">' + (isFav(s) ? '♥ ' : '') + dayTag(s) + '</span></button>'; }).join('') + '</div>');
}
function kcSheet() { gSheet('kc'); }
/* ジャンルの一覧(縦並び)。名前を押すとお店、右のピンを押すとマップのその場所へ */
var PINI = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>';
function gSheet(k) {
  if (k === 'flea') { openSheet('<div class="kcs" style="--g:#1A6A8E"><h3>フリーマーケット</h3><p>会場は「' + esc(VM.flea.venue) + '」です。マップの「フリマ会場」の印の所です。</p>' + fleaRows() + '</div>'); return; }
  var L = shops.filter(function (s) { return (okDay(s) || isNext(s)) && (k === 'fav' ? isFav(s) : s.g === k); }), N = L.filter(isNext).length;
  var t = k === 'kc' ? 'キッチンカー' : k === 'fav' ? '♥ お気に入り' : G[k].ja;
  var note = 'お店の名前を押すと紹介、右の印を押すとマップでその場所に移動します。';
  openSheet('<div class="kcs" style="' + (k === 'fav' ? '--g:#D2556E' : gv(k)) + '"><h3>' + t + '<small> ' + (N ? 'きょう' + (L.length - N) + '店・あすだけ' + N : L.length) + '店</small></h3><p>' + note + '</p>' +
    (L.length ? [['both', '両日'], ['30', '1/30(土)のみ'], ['31', '1/31(日)のみ'], ['tbd', '日程調整中']].map(function (d) {
      var M = L.filter(function (s) { return s.day === d[0]; }); if (!M.length) return '';
      return '<p class="kch' + (M.some(isNext) ? ' nx' : '') + '">' + (M.some(isNext) ? 'あす ' : '') + d[1] + '</p>' + M.map(function (s) {
        return '<div class="grw" style="' + gv(s.g) + '"><button type="button" class="row" data-kcs="' + esc(s.code) + '" data-from="g:' + k + '"><i></i><span><b>' + (isFav(s) && k !== 'fav' ? '♥ ' : '') + esc(s.name) + '</b><small>' + esc(s.item) + '</small></span><span></span></button>' +
          '<button type="button" class="gpin" data-goto="' + esc(s.code) + '" aria-label="' + esc(s.name) + 'の場所をマップで見る">' + PINI + '</button></div>';
      }).join('');
    }).join('') : '<p class="empty">' + (k === 'fav' ? 'お気に入りはまだありません。' : 'この日の出店はありません。') + '</p>') + '</div>');
}
function mapFilter() {
  [].forEach.call(document.querySelectorAll('#mapc .pin[data-b]'), function (el) {
    var b = boothOf(el.dataset.b), L = boothShown(b);
    el.classList.toggle('dim', !L.length); el.classList.toggle('fv', L.some(isFav));
    el.querySelector('.pn').innerHTML = L.map(function (s) { return esc(s.name) + (s.day === '30' || s.day === '31' ? '<i class="di d' + s.day + '" aria-label="' + s.day + '日のみ">' + s.day + '</i>' : ''); }).join('<br>'); /* 1日だけの店は店名の後ろに日付アイコン(本人 12/28) */
  });
  dayFloor();
  [].forEach.call(document.querySelectorAll('#chips [data-cn]'), function (e) { var k = e.dataset.cn; e.textContent = shops.filter(function (s) { return s.g === k && okDay(s); }).length; });
  placeLabels();
  var fn = document.getElementById('favn'); if (fn) { var fc = shops.filter(function (s) { return okDay(s) && isFav(s); }).length; fn.textContent = fc ? '♥ お気に入り ' + fc + '店を表示中' : '♥ この日は0店'; }
  var K = kcList();
  [].forEach.call(document.querySelectorAll('#mapc .kca'), function (el) {
    el.hidden = st.g === 'fav' && !K.length;
    el.querySelector('small').textContent = (st.g === 'fav' ? '♥ ' : '') + '全' + K.length + '店を見る';
  });
}
/* その日に出ないブースは枠ごと出さない(本人 12/28)。floor.svg のブース枠(ジャンル色の線の角丸)を、中にあるお店の出店日で消した版を作る */
var FLOOR = { src: null, url: {} };
function dayFloor() {
  var im = document.querySelector('#mapc > img'); if (!im) return;
  var d = st.wed ? 'all' : st.day;
  if (d === 'all' || d === 'tbd') { if (im.getAttribute('src') !== 'img/floor.svg') im.src = 'img/floor.svg'; return; }
  if (FLOOR.url[d]) { im.src = FLOOR.url[d]; return; }
  var go = function (t) {
    var BC = /stroke="#(B9707E|C9962E|A84A24)"/;
    var v = t.replace(/<rect x="([\d.]+)" y="([\d.]+)" width="([\d.]+)" height="([\d.]+)"[^>]*\/>/g, function (m, x, y, w, h) {
      if (!/rx="6"/.test(m) || !BC.test(m)) return m;
      x = +x; y = +y; w = +w; h = +h;
      var S = shops.filter(function (s) { var px = s.x / 100 * MW - X0 + 310, py = s.y / 100 * MH; return px >= x - 2 && px <= x + w + 2 && py >= y - 2 && py <= y + h + 2; });
      return S.some(function (s) { return s.day === 'both' || s.day === 'tbd' || s.day === d; }) ? m : '';
    });
    FLOOR.url[d] = URL.createObjectURL(new Blob([v], { type: 'image/svg+xml' }));
    var im2 = document.querySelector('#mapc > img'); if (im2 && (st.wed ? 'all' : st.day) === d) im2.src = FLOOR.url[d];
  };
  if (FLOOR.src) go(FLOOR.src); else fetch('img/floor.svg').then(function (r) { return r.text(); }).then(function (t) { FLOOR.src = t; go(t); }).catch(function () {});
}
/* 店名ラベルの配置 */
var plT = 0;
function placeLabels(wait) {
  clearTimeout(plT);
  plT = setTimeout(function () {
    var c = document.getElementById('mapc'); if (!c || !c.classList.contains('zl')) return;
    var box = []; c.classList.add('meas'); // 目印のアニメーション中でも本来の大きさで測る
    function r(e, m) { var q = e.getBoundingClientRect(); return { l: q.left - m, t: q.top - m, r: q.right + m, b: q.bottom + m }; }
    [].forEach.call(c.querySelectorAll('.pin:not(.dim)'), function (p) { var q = r(p, 1); q.el = p; box.push(q); });
    [].forEach.call(c.querySelectorAll('.mlab'), function (p) { box.push(r(p, 1)); });
    // 店名は必ず全部出す。基本は枠の真ん中、重なるときだけ自分の枠にかかる範囲でずらす(本人 12/24)
    var fix = box.filter(function (q) { return !(q.el && q.el.dataset.b); }), N = [];
    [].forEach.call(c.querySelectorAll('.pin[data-b]:not(.dim) .pn'), function (n) {
      n.className = 'pn c'; n.style.marginLeft = n.style.marginTop = '0px';
      var q = n.getBoundingClientRect(), k = q.width / (n.offsetWidth || 1);
      if (q.width) N.push({ n: n, k: k, w: q.width, h: q.height, x: q.left + q.width / 2, y: q.top + q.height / 2, dx: 0, dy: 0 });
    });
    function ov(ax, ay, aw, ah, bx, by, bw, bh) { var w = (aw + bw) / 2 + 1 - Math.abs(ax - bx), h = (ah + bh) / 2 + 1 - Math.abs(ay - by); return w > 0 && h > 0 ? w * h : 0; }
    function cost(a, dx, dy) {
      var s = Math.abs(dx) * .3 + Math.abs(dy) * .5, x = a.x + dx, y = a.y + dy;
      N.forEach(function (o) { if (o !== a) s += 10 * ov(x, y, a.w, a.h, o.x + o.dx, o.y + o.dy, o.w, o.h); });
      fix.forEach(function (o) { s += 10 * ov(x, y, a.w, a.h, (o.l + o.r) / 2, (o.t + o.b) / 2, o.r - o.l, o.b - o.t); });
      return s;
    }
    for (var pass = 0, mv = 1; pass < 8 && mv; pass++) {
      mv = 0;
      N.forEach(function (a) {
        var best = cost(a, a.dx, a.dy), bx = a.dx, by = a.dy;
        for (var i = -4; i <= 4; i++) for (var j = -4; j <= 4; j++) {
          var dx = i / 4 * (a.w / 2 + 4), dy = j / 4 * (a.h / 2 + 8), v = cost(a, dx, dy);
          if (v < best - .01) { best = v; bx = dx; by = dy; mv = 1; }
        }
        a.dx = bx; a.dy = by;
      });
    }
    N.forEach(function (a) { a.n.style.marginLeft = a.dx / a.k + 'px'; a.n.style.marginTop = a.dy / a.k + 'px'; });
    c.classList.remove('meas');
  }, wait || 40);
}
var LBL = 0.4; // この拡大率から店名を出す(重なる所は自動で隠す)
function mapInit(focus) {
  var v = document.getElementById('mapv'), c = document.getElementById('mapc');
  // 上のボタンが2段になったので、地図の高さは画面の残りぴったりに合わせる
  v.style.height = Math.max(240, window.innerHeight - v.getBoundingClientRect().top - window.scrollY) + 'px';
  var W = v.clientWidth, H = v.clientHeight;
  var fit = Math.min(W / TW, H / TH);
  var minS = fit * 0.9, maxS = 2.4;
  // 最初は会場全体ではなく出店ブースのあたりを大きめに映す(店名が読める大きさ)
  var A = { x0: 320, x1: 1010, y0: 70, y1: 870 };
  var TOP = 8;
  var s0 = Math.max(fit, Math.min(0.8, W / (A.x1 - A.x0), (H - TOP) / (A.y1 - A.y0)));
  // 最初はガーデン側を、店名がぎりぎり出る大きさ(LBL)で映す(本人 12/23)
  var SIDE = { l: 725, r: 1510 }, CY = (A.y0 + A.y1) / 2;
  var sL = Math.max(fit, 0.55); /* 最初は少し寄って、店名が読める大きさで開く(12/28) */
  if (!mp) mp = { s: sL, tx: W / 2 - SIDE.l * sL, ty: TOP + (H - TOP) / 2 - CY * sL };
  function clamp() {
    mp.s = Math.max(minS, Math.min(maxS, mp.s));
    var w = TW * mp.s, h = TH * mp.s, m = 60, o = X0 * mp.s;
    mp.tx = (w <= W + 1 ? (W - w) / 2 : Math.min(m, Math.max(W - w - m, mp.tx + o))) - o;
    mp.ty = h <= H + 1 ? (H - h) / 2 : Math.min(m, Math.max(H - h - m, mp.ty));
  }
  var lastS = null;
  function apply(anim) {
    clamp();
    c.style.transition = anim ? 'transform .35s ease' : 'none';
    c.style.transform = 'translate3d(' + mp.tx + 'px,' + mp.ty + 'px,0) scale(' + mp.s + ')';
    // 右側(キッチンカー・フリマ)と左側(ガーデン)を行き来するボタン。見ていない側へのボタンだけ出す
    var fits = TW * mp.s <= W + 1, cx = (W / 2 - mp.tx) / mp.s;
    var nr = v.querySelector('.mnav.r'), nl = v.querySelector('.mnav.l');
    if (nr) { nr.hidden = fits || cx >= MW / 2; nl.hidden = fits || cx < MW / 2; }
    // ピンの大きさの計算は拡大率が変わったときだけ(パンのたびに全ピンを計算し直すと重くなる)
    if (mp.s !== lastS) { lastS = mp.s; c.style.setProperty('--ps', Math.max(0.42, Math.min(1, mp.s * 1.3)) / mp.s); c.classList.toggle('zl', mp.s >= LBL); placeLabels(anim ? 420 : 40); }
  }
  function zoomAt(f, px, py, anim) {
    var ns = Math.max(minS, Math.min(maxS, mp.s * f)); f = ns / mp.s;
    mp.tx = px - (px - mp.tx) * f; mp.ty = py - (py - mp.ty) * f; mp.s = ns; apply(anim);
  }
  function center(x, y, s) { mp.s = s; mp.tx = W / 2 - x * s; mp.ty = H / 2 - y * s; apply(true); }
  apply(false);
  var P = {}, moved = 0, last = null;
  v.addEventListener('pointerdown', function (e) { if (e.target.closest('.zoom, .msch, .mnav')) return; cancelAnimationFrame(glide); vel = {}; touched = true; P[e.pointerId] = { x: e.clientX, y: e.clientY }; moved = 0; last = null; });
  if (mapInit.off) mapInit.off();
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp); window.addEventListener('pointercancel', onUp);
  mapInit.off = function () { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); window.removeEventListener('pointercancel', onUp); };
  function onMove(e) {
    if (!P[e.pointerId] || !document.body.contains(v)) return;
    var ids = Object.keys(P), p = P[e.pointerId];
    if (ids.length === 1) {
      var dx = (e.clientX - p.x) * 1.1, dy = (e.clientY - p.y) * 1.1; moved += Math.abs(dx) + Math.abs(dy);
      mp.tx += dx; mp.ty += dy; apply(false);
      var now = performance.now(), dt = Math.max(8, now - (vel.t || now - 16));
      vel = { x: dx / dt, y: dy / dt, t: now };
    } else if (ids.length === 2) {
      var o = P[ids[0] == e.pointerId ? ids[1] : ids[0]];
      var d0 = Math.hypot(p.x - o.x, p.y - o.y), d1 = Math.hypot(e.clientX - o.x, e.clientY - o.y);
      var r = v.getBoundingClientRect();
      if (d0 > 0) zoomAt(d1 / d0, (e.clientX + o.x) / 2 - r.left, (e.clientY + o.y) / 2 - r.top, false);
      moved += 20;
    }
    p.x = e.clientX; p.y = e.clientY;
  }
  // 指を離したあとも少し滑る(慣性)
  var vel = {}, glide = 0;
  function onUp(e) {
    var one = Object.keys(P).length === 1 && P[e.pointerId]; delete P[e.pointerId];
    if (!one || !vel.t || performance.now() - vel.t > 80) { vel = {}; return; }
    var vx = vel.x, vy = vel.y, lt = performance.now(); vel = {};
    cancelAnimationFrame(glide);
    (function step() {
      var now = performance.now(), dt = now - lt; lt = now;
      mp.tx += vx * dt; mp.ty += vy * dt; apply(false);
      var k = Math.pow(0.88, dt / 16); vx *= k; vy *= k;
      if (Math.abs(vx) + Math.abs(vy) > 0.02 && !Object.keys(P).length) glide = requestAnimationFrame(step);
    })();
  }
  v.addEventListener('wheel', function (e) { if (e.target.closest('.msch')) return; e.preventDefault(); var r = v.getBoundingClientRect(); zoomAt(e.deltaY < 0 ? 1.15 : 0.87, e.clientX - r.left, e.clientY - r.top, false); }, { passive: false });
  v.addEventListener('click', function (e) {
    if (e.target.closest('.msch')) return;
    var sd = e.target.closest('[data-side]');
    if (sd) { var ss = Math.max(mp.s, sL); mp.s = ss; mp.tx = W / 2 - SIDE[sd.dataset.side] * ss; mp.ty = TOP + (H - TOP) / 2 - (sd.dataset.side === 'r' ? CY + 400 : CY) * ss; /* 右側はキッチンカーが下のボタンに隠れないように少し上げる */ apply(true); return; }
    if (e.target.closest('#wcb')) { var won = !c.classList.contains('wcon'); if (won && st.wed) setWed(false); closeSheet(); setWc(won); if (won) { mp.s = fit * 0.9; apply(true); } return; }
    var z = e.target.closest('[data-z]');
    if (z) { var f = +z.dataset.z; if (!f) { mp.s = fit; mp.tx = (W - TW * fit) / 2 - X0 * fit; mp.ty = TOP + (H - TOP - TH * fit) / 2; apply(true); } else zoomAt(f, W / 2, H / 2, true); return; }
    if (moved > 8) return;
    var wb = e.target.closest('.wpin'); if (wb) { wedSheet(+wb.dataset.wed); return; }
    if (e.target.closest('.kca')) { gSheet(st.favMap ? 'fav' : 'kc'); return; }
    var b = e.target.closest('.pin'); if (!b) { closeSheet(); return; }
    if (b.dataset.sp) spotSheet(VM.spots[+b.dataset.sp]);
    else if (b.dataset.kc) kcSheet();
    else if (b.dataset.b) boothOpen(b.dataset.b);
    else { var pl = VM.places[+b.dataset.p]; if (pl.go) location.hash = '#/' + pl.go; else placeSheet(pl); }
  });
  mapFilter();
  mapSearch(function (s) { msFocus(s); });
  // ジャンルを押したら、そのエリアへ地図を動かす
  mapInit.focus = msFocus;
  mapInit.full = function () { mp.s = fit; mp.tx = (W - TW * fit) / 2 - X0 * fit; mp.ty = TOP + (H - TOP - TH * fit) / 2; apply(true); };
  mapInit.area = function (k) {
    var r = null;
    function fitBox(x0, y0, x1, y1, smax) {
      var s = Math.max(fit, Math.min(smax || 0.9, W / (x1 - x0), (H - TOP) / (y1 - y0)));
      mp.s = s; mp.tx = W / 2 - (x0 + x1) / 2 * s; mp.ty = TOP + (H - TOP) / 2 - (y0 + y1) / 2 * s; apply(true);
    }
    if (k === 'wed') { fitBox(40, 90, 1250, 940, 0.9); return; } /* 結婚式の5か所が最大限映る範囲。バージンロードより右は入れない(本人 12/28) */
    if (k === 'flea') {
      var fi = -1; VM.places.forEach(function (p, i) { if (p.go === 'flea') fi = i; });
      if (fi >= 0) { var fp = VM.places[fi]; center(fp.x / 100 * MW, fp.y / 100 * MH, 0.75); r = c.querySelector('[data-p="' + fi + '"]'); }
    } else if (k === 'all') { fitBox(A.x0, A.y0, A.x1, A.y1, 0.8); }
    else {
      var P = booths().filter(function (b) { return k === 'fav' ? b.list.some(isFav) : b.list.some(function (s) { return s.g === k; }); });
      if (!P.length) return;
      var xs = P.map(function (b) { return b.x / 100 * MW; }), ys = P.map(function (b) { return b.y / 100 * MH; });
      var m = 110; fitBox(Math.min.apply(0, xs) - m, Math.min.apply(0, ys) - m, Math.max.apply(0, xs) + m, Math.max.apply(0, ys) + m, 1.1);
    }
    if (r) { r.classList.remove('hit'); void r.offsetWidth; r.classList.add('hit'); }
  };
  var backT = 0, touched = false;
  function hitKc() { [].forEach.call(c.querySelectorAll('.kca'), function (e) { e.classList.remove('hit'); void e.offsetWidth; e.classList.add('hit'); }); }
  function msFocus(focus) {
    [].forEach.call(c.querySelectorAll('.kca.hit'), function (e) { e.classList.remove('hit'); });
    [].forEach.call(c.querySelectorAll('.pin.hit'), function (e) { e.classList.remove('hit'); });
    var t = focus.place ? focus.place : focus;
    var isK = !focus.place && focus.g === 'kc' && !focus.booth;
    var fb = !focus.place && !isK && focus.booth ? boothOf(focus.booth) : null; if (fb) t = fb;
    var fx, fy, fs;
    if (isK) { fx = (KCZ.x0 + KCZ.x1) / 2; fy = (KCZ.y0 + KCZ.y1) / 2; fs = Math.max(sL, Math.min(0.8, W / (KCZ.x1 - KCZ.x0 + 60))); } else { fx = t.x / 100 * MW; fy = t.y / 100 * MH; fs = 1.2; }
    center(fx, fy, fs);
    // 少し大きく見せたあと、最初の表示くらいの大きさに自動で戻す(その場所は真ん中のまま。途中で触ったらやめる)
    clearTimeout(backT); touched = false;
    backT = setTimeout(function () { if (!touched && document.body.contains(v)) center(fx, fy, sL); }, 1800);
    var el = focus.place ? c.querySelector('[data-p="' + VM.places.indexOf(focus.place) + '"]') : fb ? c.querySelector('[data-b="' + fb.no + '"]') : null;
    if (isK) hitKc(); else if (el) { el.classList.remove('dim'); void el.offsetWidth; el.classList.add('hit'); }
  }
  if (focus) msFocus(focus);
  else if (st.wed) mapInit.area('wed');
  else if (st.favMap) { var fs = shops.filter(function (s) { return okDay(s) && isFav(s); }); if (fs.length && fs.every(function (s) { return s.g === 'kc'; })) mapInit.area('kc'); } // キッチンカーだけなら、そちら側を映す
}
/* マップの上の検索欄: 店名・読み・販売物・ジャンル・ブース番号で探して、押すとその場所へ移動 */
function mapSearch(go) {
  var q = document.getElementById('mq'), R = document.getElementById('mres'); if (!q) return;
  function find(t) {
    t = norm(t); if (!t) return [];
    return shops.filter(function (s) { return hitText(s, t); }).slice(0, 8);
  }
  function show() {
    var L = find(q.value);
    if (!q.value.trim()) { R.hidden = true; R.innerHTML = ''; return; }
    R.innerHTML = L.length ? L.map(function (s) {
      return '<button type="button" class="row" data-ms="' + esc(s.code) + '" style="' + gv(s.g) + '"><i></i><span><b>' + esc(s.name) + '</b><small>' + esc(s.item) + '</small></span><span class="tag">' + esc((s.g === 'kc' ? 'キッチンカー ' : '') + booth(s)) + '<br>' + DY[s.day] + '</span></button>';
    }).join('') : '<p class="empty">見つかりませんでした</p>';
    R.hidden = false;
  }
  q.addEventListener('input', show);
  q.addEventListener('focus', show);
  q.addEventListener('keydown', function (e) { if (e.key === 'Enter') { var L = find(q.value); if (L[0]) pick(L[0]); } });
  function pick(s) { R.hidden = true; q.blur(); closeSheet(); go(s); }
  R.addEventListener('click', function (e) { var b = e.target.closest('[data-ms]'); if (b) pick(byCode[b.dataset.ms]); });
  document.getElementById('mapv').addEventListener('pointerdown', function (e) { if (!e.target.closest('.msch')) R.hidden = true; });
}

/* --- シート --- */
var sheet = document.getElementById('sheet'), sc = document.getElementById('sc');
var shbg = document.getElementById('shbg');
sc.addEventListener('click', function (e) {
  var b = e.target.closest('[data-kcs]'); if (b) { shopSheet(byCode[b.dataset.kcs.toUpperCase()], b.dataset.from || 'kc'); return; }
  if ((b = e.target.closest('[data-gp]'))) { galSheet(b.dataset.gp); return; }
  if ((b = e.target.closest('[data-goto]'))) { closeSheet(); if (mapInit.focus) mapInit.focus(byCode[b.dataset.goto.toUpperCase()]); return; }
  if ((b = e.target.closest('[data-kcback]'))) { var f = b.dataset.kcback; if (f.indexOf('b:') === 0) boothSheet(f.slice(2)); else if (f.indexOf('g:') === 0) gSheet(f.slice(2)); else kcSheet(); }
});
function openSheet(h) { sc.innerHTML = h; sc.scrollTop = 0; sheet.classList.remove('drag'); sheet.style.transform = ''; sheet.classList.add('on'); shbg.classList.add('on'); }
function closeSheet() { sheet.classList.remove('on', 'drag'); sheet.style.transform = ''; shbg.classList.remove('on'); }
document.getElementById('sx').onclick = closeSheet;
shbg.addEventListener('click', closeSheet);
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeSheet(); });
// 下へスワイプで閉じる(つまみの所はいつでも、中身は一番上までスクロールしているとき)
(function () {
  var d = null;
  function y(e) { return (e.touches ? e.touches[0] : e).clientY; }
  function start(e) {
    if (!sheet.classList.contains('on')) return;
    var head = !!e.target.closest('#shh');
    if (!head && sc.scrollTop > 0) return;
    d = { y0: y(e), t0: Date.now(), dy: 0, head: head, on: head };
  }
  function move(e) {
    if (!d) return;
    var dy = y(e) - d.y0;
    if (!d.on) { if (dy < -4) { d = null; return; } if (dy > 6 && sc.scrollTop <= 0) d.on = true; else return; }
    if (e.cancelable) e.preventDefault();
    d.dy = Math.max(0, dy);
    sheet.classList.add('drag'); sheet.style.transform = 'translateY(' + d.dy + 'px)';
  }
  function end() {
    if (!d) return;
    var v = d.dy / Math.max(1, Date.now() - d.t0), on = d.on, dy = d.dy; d = null;
    sheet.classList.remove('drag');
    if (on && (dy > 90 || (dy > 30 && v > 0.5))) closeSheet(); else sheet.style.transform = '';
  }
  sheet.addEventListener('touchstart', start, { passive: true });
  sheet.addEventListener('touchmove', move, { passive: false });
  sheet.addEventListener('touchend', end); sheet.addEventListener('touchcancel', end);
  document.getElementById('shh').addEventListener('mousedown', function (e) { start(e); function mm(ev) { move(ev); } function mu() { end(); window.removeEventListener('mousemove', mm); window.removeEventListener('mouseup', mu); } window.addEventListener('mousemove', mm); window.addEventListener('mouseup', mu); });
})();
/* 紹介画像の「ブース」欄の上に重ねる、マップへ飛ぶボタン(画像は直さずアプリ側で表示) */
/* 紹介画像の店名の横(右上の空き)に重ねるお気に入りボタン */
function favHit(s) { return '<div class="favw"><span>お気に入り</span><button type="button" class="fav favi" data-fav="' + esc(s.code) + '" aria-pressed="' + isFav(s) + '" aria-label="お気に入り">' + favTxt(isFav(s)) + '</button></div>'; }
function mapHit(s) {
  var t = (s.ig2 ? 75.97 : (s.igt || 76.4)) - 14.5;
  return '<a class="mphit" href="#/map/' + esc(s.code) + '" style="top:' + t.toFixed(2) + '%;' + gv(s.g) + '" aria-label="' + esc(s.name) + 'の場所をマップで見る"><span><svg viewBox="0 0 24 24" width="1.2em" height="1.2em" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/></svg>' + (s.booth ? '<b>' + esc(s.booth) + '</b>' : '') + 'マップ<i>で見る</i> ›</span></a>';
}
function igHit(s) {
  if (!s.ig) return '';
  if (s.ig2) {
    return '<a class="ighit" href="' + ig(s) + '" target="_blank" rel="noopener" aria-label="' + esc(s.name) + 'のInstagram(@' + esc(s.ig) + ')を見る" style="top:75.97%;height:2.3%"></a>' +
      '<a class="ighit" href="https://www.instagram.com/' + encodeURIComponent(s.ig2) + '/" target="_blank" rel="noopener" aria-label="' + esc(s.name) + 'のInstagram(@' + esc(s.ig2) + ')を見る" style="top:78.27%;height:3.96%"></a>';
  }
  return '<a class="ighit" href="' + ig(s) + '" target="_blank" rel="noopener" aria-label="' + esc(s.name) + 'のInstagramを見る"' + (s.igt ? ' style="top:' + s.igt + '%"' : '') + '></a>';
}
function shopSheet(s, from) {
  var bk = from && from.indexOf('g:') === 0 ? '<button type="button" class="shback" data-kcback="' + esc(from) + '">← 一覧にもどる</button>' : from === 'kc' ? '<button type="button" class="shback" data-kcback="kc">← キッチンカー一覧</button>' : from && from.indexOf('b:') === 0 ? '<button type="button" class="shback" data-kcback="' + esc(from) + '">← この場所のお店</button>' : '';
  if (img(s)) {
    openSheet(bk + '<div class="spic" style="' + gv(s.g) + '"><div class="pw"><img src="' + img(s) + '" alt="' + esc(s.name) + 'の紹介" width="1080" height="1440">' + igHit(s) + mapHit(s) + favHit(s) + '</div></div>');
    return;
  }
  openSheet(bk + '<div style="' + gv(s.g) + '"><div style="display:flex;align-items:center;gap:8px;padding-right:40px;margin:0 0 10px"><div style="flex:1;min-width:0"><p class="en" style="color:var(--g);margin:0">' + G[s.g].en + (s.no ? ' No.' + nn(s.no) : '') + '</p>' +
    '<h3 style="margin:0;font-size:19px;color:var(--navy);line-height:1.35">' + esc(s.name) + '</h3></div>' + favBtn(s) + '</div>' +
    '<p style="margin:0 0 10px;font-size:13.5px">' + esc(s.item) + '</p><p style="margin:0 0 14px;display:flex;gap:6px"><span class="tag">' + DY[s.day] + '</span></p>' +
    (s.ig ? '<a class="btn sub" href="' + ig(s) + '" target="_blank" rel="noopener">Instagramを見る</a>' : '') + '</div>');
}
function spotSheet(p) { openSheet('<h3 style="margin:4px 40px 10px 0;font-size:18px;color:var(--navy)">' + esc(p.name) + '</h3><img class="spimg" src="img/spots/' + esc(p.img) + '.jpg" alt="' + esc(p.name) + 'の写真" width="1600" height="1200"><p style="margin:8px 0 0;font-size:12.5px;color:var(--mut)">マップのカメラの印のあたりから見た景色です。</p>'); }
function placeSheet(p) {
  var ph = p.img ? '<img class="spimg" src="img/spots/' + esc(p.img) + '.jpg" alt="' + esc(p.name) + 'の写真" width="1600" height="1200">' : /^(wc|smoke|baby)$/.test(p.kind) ? '<p style="margin:0;font-size:13px;color:var(--mut)">場所がわかる写真は準備中です。</p>' : '';
  // チャペルでは、data.js の events のうち場所がチャペルのものを案内する
  if (p.kind === 'chapel') ph += VM.events.filter(function (e) { return (e.place || '').indexOf('チャペル') === 0; }).map(function (e) {
    return '<div class="chev"><h4>' + esc(e.title) + '</h4><p class="meta">' + esc([e.time, e.place].filter(Boolean).join(' ／ ')) + '</p><p>' + esc(e.text) + '</p>' + (e.href ? '<a class="btn" style="background:#A84A24" href="' + esc(e.href) + '">' + esc(e.btn || 'くわしく見る') + '</a>' : '') + '</div>';
  }).join('');
  openSheet('<h3 style="margin:4px 40px 10px 0;font-size:18px;color:var(--navy)">' + esc(p.name) + '</h3>' + ph + (p.note ? '<p style="margin:8px 0 0;font-size:13px;color:var(--mut)">' + esc(p.note) + '</p>' : ''));
}

/* --- 出店者一覧の紹介画像を大きく見る(本人 12/31) ---
   開くときに履歴を1つ足すので、スマホの「戻る」でも閉じる。一覧は後ろに残したままなので、見ていた位置も絞り込みも変わらない。
   左右のスワイプと下のボタンで、一覧の並び順のまま前後のお店へ移れる */
var zv = document.getElementById('zv'), zst = document.getElementById('zst'), ztr = document.getElementById('ztr');
var Z = { s: 1, x: 0, y: 0, d: 0 }, zCode = null, zIdx = 0, zEl = {}, zEnd = null; // d: 前後のお店へ動かしている量
function zCards() { return [].slice.call(document.querySelectorAll('#sld img[data-zv]')); }
function zMx() { var p = zEl[0].firstElementChild; return Math.max(0, (p.offsetWidth * Z.s - zst.clientWidth) / 2); }
function zApply(an) {
  var p = zEl[0] && zEl[0].firstElementChild; if (!p) return;
  // 画像の端より外へは動かさない(offsetWidth は拡大前の大きさ)
  var mx = zMx(), my = Math.max(0, (p.offsetHeight * Z.s - zst.clientHeight) / 2);
  Z.x = Math.max(-mx, Math.min(mx, Z.x)); Z.y = Math.max(-my, Math.min(my, Z.y));
  p.style.transition = an ? 'transform .2s' : 'none';
  p.style.transform = 'translate(' + Z.x + 'px,' + Z.y + 'px) scale(' + Z.s + ')';
}
function zTrack(x, an) { ztr.style.transition = an ? 'transform .22s ease-out' : 'none'; ztr.style.transform = x ? 'translateX(' + x + 'px)' : ''; }
// 画面の (cx, cy) にある所を動かさずに、倍率を s にする
function zTo(s, cx, cy, an) {
  var r = zst.getBoundingClientRect(), k; s = Math.max(1, Math.min(4, s)); k = s / Z.s;
  cx -= r.left + r.width / 2; cy -= r.top + r.height / 2;
  Z.x = cx - (cx - Z.x) * k; Z.y = cy - (cy - Z.y) * k; Z.s = s; zApply(an);
}
function zMake(code) {
  var s = byCode[code], d = document.createElement('div'); d.className = 'zs'; d.dataset.c = code;
  d.innerHTML = '<div class="zp" style="' + gv(s.g) + '"><img src="' + img(s) + '" alt="' + esc(s.name) + 'の紹介" width="1080" height="1440" draggable="false">' + igHit(s) + mapHit(s) + favHit(s) + '</div>';
  return d;
}
// 今のお店を真ん中に、一覧での前後のお店を左右に並べる。もう並んでいる画像は作り直さない(ちらつき防止)
function zBuild() {
  var L = zCards().map(function (x) { return x.dataset.zv; }), i = L.indexOf(zCode), here = i >= 0;
  if (here) zIdx = i; else i = Math.min(zIdx, L.length); // お気に入りだけの一覧で♥を外したときは、もとの順番の所から続ける
  var want = { '-1': L[i - 1], 0: zCode, 1: L[here ? i + 1 : i] }, old = [].slice.call(ztr.children);
  zEl = {};
  [0, -1, 1].forEach(function (k) {
    if (!want[k]) return;
    var j = old.findIndex(function (e) { return e.dataset.c === want[k]; }), e = j >= 0 ? old.splice(j, 1)[0] : ztr.appendChild(zMake(want[k]));
    zEl[k] = e; e.style.left = k * 100 + '%'; e.classList.toggle('cur', k === 0); e.inert = k !== 0;
    if (k) e.firstElementChild.style.transform = '';
  });
  old.forEach(function (e) { e.remove(); });
  document.getElementById('zprev').disabled = !zEl[-1]; document.getElementById('znext').disabled = !zEl[1];
  document.getElementById('zn').textContent = here ? (i + 1) + ' / ' + L.length : '';
  zv.setAttribute('aria-label', byCode[zCode].name + 'の紹介画像');
}
function zShow(s) {
  if (zEnd) zEnd();
  if (zCode !== s.code) ztr.innerHTML = '';
  zCode = s.code; Z = { s: 1, x: 0, y: 0, d: 0 }; zTrack(0); zBuild(); zApply(); zv.classList.add('on');
}
// 前(-1)・次(1)のお店へ。後ろの一覧も同じお店まで動かすので、戻ると今見ていたお店が出る
function zGo(k) {
  if (zEnd) zEnd();
  if (!zv.classList.contains('on') || zv.dataset.c || !zEl[k]) { Z.d = 0; zTrack(0, true); return; }
  var t = setTimeout(function () { zEnd(); }, 230);
  zEnd = function () {
    clearTimeout(t); zEnd = null;
    if (!zEl[k] || !zv.classList.contains('on')) return;
    zCode = zEl[k].dataset.c; Z = { s: 1, x: 0, y: 0, d: 0 }; zBuild(); zTrack(0); zApply();
    if (history.state && history.state.zv) history.replaceState({ zv: zCode }, '');
    var c = zCards()[zIdx], sl = document.getElementById('sld');
    if (c && c.dataset.zv === zCode) { c = c.closest('.sc'); sl.scrollLeft = c.offsetLeft - sl.offsetLeft - (sl.clientWidth - c.offsetWidth) / 2; }
  };
  zTrack(-k * zst.clientWidth, true);
}
document.getElementById('zprev').onclick = function () { zGo(-1); };
document.getElementById('znext').onclick = function () { zGo(1); };
function zSync() { // 履歴の状態に合わせて開け閉めする
  var s = history.state && history.state.zv && byCode[history.state.zv];
  if (s) { zShow(s); return; }
  if (!zv.classList.contains('on')) return;
  if (zEnd) zEnd();
  zv.classList.remove('on');
  var c = zCards().filter(function (x) { return x.dataset.zv === zCode; })[0]; if (c) c.focus({ preventScroll: true });
}
function zOpen(el) {
  if (zv.classList.contains('on')) return;
  history.pushState({ zv: el.dataset.zv }, ''); zSync(); document.getElementById('zx').focus({ preventScroll: true });
}
function zClose() { if (zv.classList.contains('on') && !zv.dataset.c) { zv.dataset.c = '1'; history.back(); } }
window.addEventListener('popstate', function () { delete zv.dataset.c; zSync(); });
document.getElementById('zx').onclick = zClose;
(function () {
  var P = {}, last = null, moved = false, tap = null, lock = false, t0 = 0;
  function pts() { return Object.keys(P).map(function (k) { return P[k]; }); }
  function mid() { var a = pts(), b = a[1] || a[0]; return { x: (a[0].x + b.x) / 2, y: (a[0].y + b.y) / 2, d: a[1] ? Math.hypot(a[0].x - b.x, a[0].y - b.y) : 0 }; }
  zst.addEventListener('pointerdown', function (e) {
    if (e.pointerType === 'mouse' && e.button) return;
    if (zEnd) zEnd();
    if (e.isPrimary) { P = {}; moved = false; lock = false; t0 = Date.now(); }
    P[e.pointerId] = { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY };
    if (pts().length > 1) { moved = true; Z.d = 0; zTrack(0); }
    last = mid();
  });
  window.addEventListener('pointermove', function (e) {
    var p = P[e.pointerId]; if (!p) return;
    p.x = e.clientX; p.y = e.clientY;
    if (!moved && Math.hypot(p.x - p.x0, p.y - p.y0) < 8) return;
    if (!moved) lock = Z.s < 1.02 && Math.abs(p.y - p.y0) > Math.abs(p.x - p.x0); // 縦の動きでは前後へ動かさない
    moved = true;
    var m = mid(); Z.y += m.y - last.y;
    if (m.d && last.d) { Z.x += m.x - last.x; zTo(Z.s * m.d / last.d, m.x, m.y); }
    else if (!lock) { // 画像の端まで来たら、残りの動きで前後のお店を引き出す
      var x = Z.x + Z.d + m.x - last.x, mx = zMx(); Z.x = Math.max(-mx, Math.min(mx, x)); Z.d = x - Z.x;
      zApply(); zTrack(Z.d * (zEl[Z.d < 0 ? 1 : -1] ? 1 : 0.25));
    }
    last = m;
  });
  function up(e) {
    if (!P[e.pointerId]) return; delete P[e.pointerId];
    if (pts().length) { last = mid(); return; }
    if (!Z.d) return;
    var d = Z.d, a = Math.abs(d), fast = Z.s < 1.02 && a > 24 && a / Math.max(1, Date.now() - t0) > 0.3; Z.d = 0;
    if (e.type === 'pointerup' && (a > zst.clientWidth * 0.2 || fast)) zGo(d < 0 ? 1 : -1); else zTrack(0, true);
  }
  window.addEventListener('pointerup', up); window.addEventListener('pointercancel', up);
  zst.addEventListener('click', function (e) {
    if (moved) { e.preventDefault(); e.stopPropagation(); return; }
    if (e.target.closest('a,button')) return;
    if (!e.target.closest('.zp')) { zClose(); return; }
    var n = Date.now(); // 2回続けてタップで拡大・元の大きさ
    if (tap && n - tap.t < 350 && Math.hypot(e.clientX - tap.x, e.clientY - tap.y) < 40) { tap = null; zTo(Z.s > 1.05 ? 1 : 2.5, e.clientX, e.clientY, true); }
    else tap = { t: n, x: e.clientX, y: e.clientY };
  });
  zv.addEventListener('wheel', function (e) { e.preventDefault(); zTo(Z.s * Math.exp(-e.deltaY * 0.003), e.clientX, e.clientY); }, { passive: false });
  zv.addEventListener('touchmove', function (e) { if (e.cancelable) e.preventDefault(); }, { passive: false });
  zv.addEventListener('gesturestart', function (e) { e.preventDefault(); });
  window.addEventListener('resize', function () { if (zv.classList.contains('on')) zApply(); });
})();
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') zClose();
  else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && zv.classList.contains('on')) { e.preventDefault(); zGo(e.key === 'ArrowLeft' ? -1 : 1); }
  else if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset && e.target.dataset.zv) { e.preventDefault(); zOpen(e.target); }
});

/* --- 検索 --- */
function vSearch() {
  return header('出店者一覧') + '<div class="bar ns"><div class="sbox"><input id="q" type="search" placeholder="店名・食べたいもの・ほしいもので検索" value="' + esc(st.q) + '" enterkeyhint="search" autocomplete="off"></div>' + purBar() + '<div id="fb">' + fBar() + '</div></div><div id="res" class="list"></div>';
}
var OPEN = {};
/* フリマの出店(番号・販売物だけ。名前は載せない=本人 12/23)。VM.flea.list に {day:'30', no:1, item:'販売物'} を入れると出る */
function fleaList() { return (VM.flea.list || []).filter(function (f) { return st.day === 'all' || f.day === st.day; }).sort(function (a, b) { return (a.day - b.day) || (a.no - b.no); }); }
function fleaRows() {
  if (VM.flea.soon) return '<p class="empty"><b>近日公開</b><br>フリーマーケットの出店情報は、<br>準備ができしだいここに載せます。</p>';
  var L = fleaList(), q = norm(st.q || '');
  if (q) L = L.filter(function (f) { return norm(f.item || '').indexOf(q) >= 0; });
  var h = L.length ? L.map(function (f) {
    return '<a class="row fl" href="#/flea" style="--g:#1A6A8E"><span class="fno">' + f.no + '</span><span><b>' + esc(f.item || '販売物は確認中') + '</b></span><span class="tag">' + (f.day === '30' ? '30日(土)' : '31日(日)') + '</span></a>';
  }).join('') : '<p class="empty">フリーマーケットの区画ごとの販売物は、<br>決まりしだいここに載せます(各日26区画)。</p>';
  return h + '<div style="padding:12px 16px 0"><a class="btn g" style="--g:#1A6A8E" href="#/flea">フリマ会場の区画図を見る</a></div>';
}
/* HPの出店者一覧と同じ並び: 日付(店数つき)→ジャンル(店数つき)。数は検索語・目的ボタンも反映 */
function fBar() {
  var q = norm(st.q), base = shops.filter(function (s) { return okPur(s) && hitText(s, q); });
  var dn = function (d) { return base.filter(function (s) { return d === 'all' || s.day === 'both' || s.day === 'tbd' || s.day === d; }).length; };
  var inDay = base.filter(okDay);
  var days = '<div class="days" id="days">' + [['all', 'すべて'], ['30', '30日(土)'], ['31', '31日(日)']].map(function (d) {
    var w = d[0] === todayKey() ? 'きょう' : d[0] === nextKey() ? 'あす' : '';
    return '<button type="button" data-d="' + d[0] + '" aria-pressed="' + (st.day === d[0]) + '">' + (w ? '<em>' + w + '</em>' : '') + d[1] + '<small>' + dn(d[0]) + '</small></button>';
  }).join('') + '</div>';
  var B = [['all', 'すべて', '', inDay.length]].concat(['kc', 'food', 'shop', 'ws'].map(function (k) { return [k, G[k].ja, gv(k), inDay.filter(function (s) { return s.g === k; }).length]; }))
    .concat([['flea', 'フリマ', '--g:#1A6A8E', ''], ['fav', '♥お気に入り', '--g:#B83A56', '']]);
  return days + '<div class="chips lc" id="chips">' + B.map(function (x) {
    return '<button type="button" style="' + x[2] + '" data-g="' + x[0] + '" aria-pressed="' + (st.g === x[0]) + '">' + x[1] + (x[3] !== '' ? '<small>' + x[3] + '</small>' : '') + '</button>';
  }).join('') + '</div>';
}
function renderRes() {
  var fb = document.getElementById('fb'); if (fb) fb.innerHTML = fBar();
  var q = norm(st.q), res = document.getElementById('res'); if (!res) return;
  if (st.g === 'flea') { res.innerHTML = '<p class="cnt">フリーマーケット' + (fleaList().length ? ' ' + fleaList().length + '区画' : '') + '</p>' + fleaRows(); return; }
  var hitQ = function (s) { return okG(s) && okPur(s) && hitText(s, q); };
  var L = shops.filter(function (s) { return okDay(s) && hitQ(s); });
  var N = shops.filter(function (s) { return isNext(s) && hitQ(s); });
  var openAll = !!q || !!st.pur || st.g !== 'all';
  var h = '', cnt = '<p class="cnt">' + L.length + '店舗' + (st.pur ? '(' + PURF[st.pur][1] + ')' : '') + '</p>';
  L.forEach(function (s, j) {
    var op = openAll || OPEN[s.g];
    if (j === 0 || L[j - 1].g !== s.g) h += '<button type="button" class="gh kh" data-kg="' + s.g + '" aria-expanded="' + !!op + '" style="' + gv(s.g) + '">' + G[s.g].ja + '<span>' + L.filter(function (x) { return x.g === s.g; }).length + '店舗</span></button>';
    h += '<a class="row" href="#/shop/' + esc(s.code) + '" style="' + gv(s.g) + '" data-jump="' + j + '"' + (op ? '' : ' hidden') + '><i></i><span><b>' + esc(s.name) + '</b><small>' + esc(s.item) + '</small></span><span class="tag">' + (isFav(s) ? '♥ ' : '') + DY[s.day] + '</span></a>';
  });
  if (N.length) {
    var nop = openAll || OPEN.next;
    h += '<button type="button" class="gh kh nx" data-kg="next" aria-expanded="' + !!nop + '">あすだけのお店<span>' + N.length + '店舗</span></button>' + N.map(function (s) {
      return '<a class="row" href="#/shop/' + esc(s.code) + '" style="' + gv(s.g) + '"' + (nop ? '' : ' hidden') + '><i></i><span><b>' + esc(s.name) + '</b><small>' + esc(s.item) + '</small></span><span class="tag">' + (isFav(s) ? '♥ ' : '') + dayTag(s) + '</span></a>';
    }).join('');
  }
  var lh = h; h = '';
  if (L.length) {
    h += '<div class="sld-h"><span id="sldn">1 / ' + L.length + '</span><span>タップで拡大 ／ スワイプで次のお店 →</span></div><div class="sld" id="sld">' + L.map(function (s) {
      return '<div class="sc" style="' + gv(s.g) + '"><div class="pic">' +
        (img(s) ? '<img src="' + img(s) + '" alt="' + esc(s.name) + 'の紹介を大きく見る" width="900" height="1200" loading="lazy" role="button" tabindex="0" data-zv="' + esc(s.code) + '">' + igHit(s) + mapHit(s) + favHit(s) : '<span class="noimg"><b>' + esc(s.name) + '</b><small>' + esc(s.item) + '</small></span>') +
        '</div>' + (img(s) ? '' : '<div class="acts">' + favBtn(s, 1) + '</div>') + '</div>';
    }).join('') + '</div>';
  }
  if (L.length || N.length) h = cnt + h + '<div class="nmh"><b>店名で見る</b><span>' + (openAll ? 'タップで上の紹介ページへ' : 'ジャンルをタップで開く') + '</span></div>' + lh;
  if (!L.length && N.length) h = '<p class="cnt">きょうのお店には見つかりませんでした。あすのお店にあります。</p>' + h.replace(/^<p.*?<\/p>/, '');
  else if (!L.length) {
    h = q && !st.pur ? '' : cnt;
    if (st.g === 'fav') h += '<p class="empty">お気に入りはまだありません。<br>お店のページの ♡ を押すと追加できます。</p>';
    else {
      var pl = q ? VM.places.map(function (p, i) { return [p, i]; }).filter(function (x, j, A) { return norm(x[0].name).indexOf(q) >= 0 && A.findIndex(function (y) { return y[0].name === x[0].name; }) === j; }) : [];
      h += pl.length ? '<div class="plx">' + pl.map(function (x) { return '<a class="btn sub" href="#/map/@' + x[1] + '">' + esc(x[0].name) + 'をマップで見る</a>'; }).join('') + '</div>'
        : '<p class="empty">見つかりませんでした。<br>「お昼ごはん」「甘いもの」などのボタンからも探せます。</p>';
    }
  }
  if (st.g === 'fav') h = (Object.keys(FAV).length ? '<div style="padding:12px 16px 0"><a class="btn" style="background:#B83A56" href="#/map/fav">マップでお気に入りだけ見る</a></div>' : '') + h + '<p class="cnt" style="text-align:center"><a href="#/fav" style="color:var(--ct);font-weight:700">お気に入りを別の画面に引き継ぐ ›</a></p>';
  var keep = document.getElementById('sld'), sx = keep ? keep.scrollLeft : 0;
  res.innerHTML = h;
  var sl = document.getElementById('sld');
  if (sl) {
    if (keep && st.keepScroll) sl.scrollLeft = sx;
    sl.addEventListener('scroll', function () {
      var c = sl.firstElementChild; if (!c) return;
      var i = Math.round(sl.scrollLeft / (c.offsetWidth + 12));
      document.getElementById('sldn').textContent = Math.min(L.length, i + 1) + ' / ' + L.length;
    }, { passive: true });
    // 軽いスワイプでも1枚進む(指を離したとき、横に24px以上動いていれば隣のカードへ)
    var tx = null;
    sl.addEventListener('touchstart', function (e) { var t = e.touches[0]; var c = sl.firstElementChild; tx = { x: t.clientX, y: t.clientY, i: c ? Math.round(sl.scrollLeft / (c.offsetWidth + 12)) : 0, t: Date.now() }; }, { passive: true });
    sl.addEventListener('touchend', function (e) {
      if (!tx || e.touches.length) return; var t = e.changedTouches[0], dx = t.clientX - tx.x, dy = t.clientY - tx.y, st0 = tx; tx = null;
      if (Math.abs(dx) < 24 || Math.abs(dx) < Math.abs(dy)) return;
      var n = Math.max(0, Math.min(sl.children.length - 1, st0.i + (dx < 0 ? 1 : -1))), card = sl.children[n];
      if (card) sl.scrollTo({ left: card.offsetLeft - sl.offsetLeft - (sl.clientWidth - card.offsetWidth) / 2, behavior: 'smooth' });
    }, { passive: true });
  }
  st.keepScroll = false;
  if (zv.classList.contains('on')) zBuild(); // 拡大中に一覧が変わったら、前後のお店も合わせる
}

/* --- 店の詳細 --- */
function vShop(s) {
  if (!s) return header('お店') + '<p class="empty">お店が見つかりませんでした。</p>';
  var hd = '<header class="hd sh"><button class="bk" type="button" aria-label="戻る" data-back="#/search">←</button><h2>' + esc(s.name) + '</h2></header>';
  if (img(s)) return hd + '<div class="sd full" style="' + gv(s.g) + '"><div class="pic"><img src="' + img(s) + '" alt="' + esc(s.name) + 'の紹介" width="1080" height="1440">' + igHit(s) + mapHit(s) + favHit(s) + '</div></div>';
  return hd + '<div class="sd" style="' + gv(s.g) + '">' +
    '<div class="bd"><p class="gl">' + G[s.g].en + (s.no ? ' No.' + nn(s.no) : '') + '</p><h3>' + esc(s.name) + '</h3><p class="kn">' + esc(s.kana) + '</p>' +
    '<dl class="kv"><dt>' + (s.g === 'ws' ? '内容' : '販売物') + '</dt><dd>' + esc(s.item) + '</dd><dt>出店日</dt><dd><b>' + DY[s.day] + '</b></dd><dt>出店場所</dt><dd><b>' + esc(booth(s)) + '</b></dd></dl>' +
    '<a class="btn g" href="#/map/' + esc(s.code) + '">マップで場所を見る</a>' + (s.ig ? '<a class="btn sub" href="' + ig(s) + '" target="_blank" rel="noopener">Instagramを見る</a>' : '') + '</div></div>';
}

/* --- フリマ --- */
var fDay = '30';
/* 出店者の募集の案内。締切(data.js の flea.recruit.until)を過ぎたら出さない */
function fleaRecruit() {
  var r = VM.flea.recruit;
  if (!r || Date.now() >= Date.parse(r.until)) return '';
  return '<div class="fleainfo" style="margin:22px 0 0;text-align:center"><b>' + esc(r.text) + '</b></div><a class="btn sub" style="margin:10px 0 0" href="' + esc(r.href) + '" target="_blank" rel="noopener">' + esc(r.btn) + '</a>';
}
function fleaAt(d, n) { return (VM.flea.list || []).filter(function (f) { return f.day === d && +f.no === +n; })[0]; }
function fleaSvg() {
  // ホール: 横10m × 縦16m。上=スクリーン(奥)、下=窓側。1単位=0.1m
  var X = { LW: 0, CL: 33, CR: 50, RW: 83 }, w = 17, h = 20, y0 = 14;
  // 区画は data.js の flea.layout([番号, x0, y0, x1, y1]、単位0.1m)。編集はフリマ区画の配置エディタで
  var s = '<svg viewBox="-4 -4 108 196" role="img" aria-label="フリーマーケット会場の区画図">' +
    '<rect x="0" y="0" width="100" height="' + (y0 + 8 * h + 4) + '" fill="#F2F8FB" stroke="#1F2E3A" stroke-width="1"/>' +
    '<rect x="25" y="1.5" width="50" height="4" fill="#1F2E3A"/><text x="50" y="11" font-size="4" text-anchor="middle" fill="#1F2E3A">スクリーン(奥)</text>' +
    '<text x="91.5" y="' + (y0 + 14) + '" font-size="3.4" text-anchor="middle" fill="#5c6b76">出入口</text><text x="91.5" y="' + (y0 + 19) + '" font-size="3.4" text-anchor="middle" fill="#5c6b76">階段</text>';
  [2, 4, 6].forEach(function (r) { var y = y0 + r * h; s += '<line x1="0" y1="' + y + '" x2="100" y2="' + y + '" stroke="#5E9FC2" stroke-width=".8" stroke-dasharray="2 1.5"/><text x="25" y="' + (y - 1) + '" font-size="2.8" text-anchor="middle" fill="#5E9FC2">段差</text>'; });
  s += '<text x="25" y="' + (y0 + 7 * h + 6) + '" font-size="3" text-anchor="middle" fill="#5E9FC2">小上がり</text>'; // 区画に隠れない通路に置く
  var by = y0 + 8 * h;
  s += '<text x="50" y="' + (by + 9) + '" font-size="4" text-anchor="middle" fill="#1F2E3A">窓</text>';
  s += '<path d="M88 ' + (by + 2) + ' l4 6 l4 -6" fill="none" stroke="#A84A24" stroke-width="1.4"/><text x="92" y="' + (by + 13) + '" font-size="3.6" text-anchor="middle" fill="#A84A24" font-weight="700">メイン入口</text>';
  // 日付ごとの出店(VM.flea.list の {day,no,item})。決まった区画は色を付け、番号の下に販売物を出す
  VM.flea.layout.forEach(function (q) {
    var n = q[0], w2 = q[3] - q[1], h2 = q[4] - q[2], cx = q[1] + w2 / 2, f = fleaAt(fDay, n);
    s += '<g class="sl' + (f ? ' got' : '') + '" data-n="' + n + '"><rect x="' + q[1] + '" y="' + q[2] + '" width="' + w2 + '" height="' + h2 + '" rx="1.5"/>';
    if (f) {
      var t = String(f.item || ''), per = Math.max(3, Math.floor((w2 - 1.5) / 2.8)), L = [];
      for (var i = 0; i < t.length && L.length < 3; i += per) L.push(t.slice(i, i + per));
      if (t.length > per * 3) L[2] = L[2].slice(0, per - 1) + '…';
      s += '<text x="' + cx + '" y="' + (q[2] + 6) + '" font-size="4.6" font-weight="700" text-anchor="middle" class="no">' + n + '</text>' +
        L.map(function (l, k) { return '<text x="' + cx + '" y="' + (q[2] + 10.2 + k * 3.3) + '" font-size="2.7" text-anchor="middle" class="it">' + esc(l) + '</text>'; }).join('');
    } else s += '<text x="' + cx + '" y="' + (q[2] + h2 / 2 + 2) + '" font-size="6" font-weight="700" text-anchor="middle" class="no">' + n + '</text>';
    s += '</g>';
  });
  return s + '</svg>';
}
function vFlea() {
  if (VM.flea.soon) return header('フリーマーケット') + '<div class="flea"><div class="fleainfo" style="margin:10px 0 0;padding:34px 18px;text-align:center;line-height:1.8"><b style="display:block;font-size:22px;letter-spacing:.08em;margin-bottom:8px">近日公開</b>フリーマーケットの出店情報は、<br>準備ができしだいここに載せます。<br><small style="display:block;margin-top:12px;font-size:13px">会場: ' + esc(VM.flea.venue) + '<br>両日 ' + esc(E.hours) + '</small></div><a class="btn g" style="--g:#1A6A8E;margin:14px 0 0" href="#/map/@' + VM.places.findIndex(function (p) { return p.go === 'flea'; }) + '">会場の場所をマップで見る</a>' + fleaRecruit() + '</div>';
  if (st.day === '30' || st.day === '31') fDay = st.day;
  var tot = VM.flea.layout.length, cnt = function (d) { return (VM.flea.list || []).filter(function (f) { return f.day === d; }).length; };
  var dbar = '<div class="seg fday" role="group" aria-label="日付">' + ['30', '31'].map(function (d) { return '<button type="button" data-fd="' + d + '" class="' + (fDay === d ? 'on' : '') + '" aria-pressed="' + (fDay === d) + '">' + DY[d] + '<small>' + cnt(d) + '/' + tot + '区画</small></button>'; }).join('') + '</div>';
  return header('フリーマーケット') + '<div class="flea"><p class="sec-t" style="text-align:center;margin:0 0 10px">会場: ' + esc(VM.flea.venue) + '(各日' + tot + '区画)</p>' + '<figure style="margin:0 0 12px"><img class="spimg" src="img/spots/flea-entrance.jpg" alt="フリーマーケット会場の入口" width="1600" height="1200" loading="lazy"><figcaption style="font-size:12.5px;color:var(--mut);margin-top:4px;text-align:center">会場の入口</figcaption></figure>' + dbar + '<div id="fsvg">' + fleaSvg() + '</div>' +
    '<div class="fleainfo" id="fi">' + (cnt(fDay) ? '区画をタップすると販売物が見られます。' : '出店が決まりしだい、区画に番号と販売物を載せます。') + '</div><a class="btn g" style="--g:#1A6A8E;margin:14px 0 0" href="#/map/@' + VM.places.findIndex(function (p) { return p.go === 'flea'; }) + '">会場の場所をマップで見る</a></div>';
}

/* --- お気に入り --- */
function vFav() {
  var L = shops.filter(isFav);
  var code = L.map(function (s) { return s.code; }).join('.');
  return header('お気に入り') + '<div class="list">' + (L.length ? L.map(function (s) {
    return '<a class="row" href="#/shop/' + esc(s.code) + '" style="' + gv(s.g) + '"><i></i><span><b>' + esc(s.name) + '</b><small>' + esc(s.item) + '</small></span><span class="tag">' + DY[s.day] + '</span></a>';
  }).join('') + '<div style="padding:14px 16px 0"><a class="btn g" style="--g:#D2556E" href="#/map/fav">マップでお気に入りだけ見る</a></div>' : '<p class="empty">お気に入りはまだありません。<br>お店のページの ♡ を押すと追加できます。</p>') +
    '<div class="card" style="margin:18px 14px 0"><div class="t"><h4>お気に入りの引き継ぎ</h4></div>' +
    '<p class="meta">iPhoneでは、Safariとホーム画面に追加したアプリでお気に入りが別々に保存されます。ホーム画面のアプリで使うのがおすすめです。</p>' +
    '<p style="font-size:13px;margin-top:10px">① 移したい側でコードをコピー</p>' +
    '<div style="display:flex;gap:8px;margin-top:6px"><input id="fcode" readonly value="' + esc(code) + '" placeholder="お気に入りがありません" style="flex:1;height:44px;border-radius:10px;border:1.5px solid var(--line);padding:0 10px;font-size:14px;background:var(--bg)"><button type="button" class="btn sub" id="fcopy" style="width:auto;margin:0;padding:0 14px">コピー</button></div>' +
    '<p style="font-size:13px;margin-top:12px">② もう一方で開いて、ここに貼り付け</p>' +
    '<div style="display:flex;gap:8px;margin-top:6px"><input id="fin" placeholder="コードを貼り付け" autocomplete="off" style="flex:1;height:44px;border-radius:10px;border:1.5px solid var(--line);padding:0 10px;font-size:16px"><button type="button" class="btn g" id="fimp" style="--g:#D2556E;width:auto;margin:0;padding:0 14px">追加</button></div>' +
    '<p class="meta" id="fmsg" style="margin-top:8px"></p></div><div style="height:30px"></div></div>';
}

/* --- 読みもの --- */

/* --- 施設 --- */
function vPlaces() {
  return header('トイレ・施設') + '<div class="list">' + VM.places.map(function (p, i) {
    return '<a class="row" href="#/map/@' + i + '" style="--g:var(--navy)"><i style="border-radius:3px"></i><span><b>' + esc(p.name) + '</b></span><span></span></a>';
  }).join('') + '</div>';
}

/* ---------- ルーター ---------- */
var SAVED = {}, curHash = null;
function saveView() {
  if (curHash == null) return;
  var sl = document.getElementById('sld');
  SAVED[curHash] = { y: window.scrollY, sl: sl ? sl.scrollLeft : 0, open: JSON.stringify(OPEN) };
}
function route() {
  closeSheet();
  saveView();
  var h = location.hash.replace(/^#/, '');
  curHash = location.hash;
  var back = SAVED[curHash];
  if (back && curHash.indexOf('#/search') === 0) { try { OPEN = JSON.parse(back.open); } catch (e) {} }
  if (/^[A-Za-z]+\d+$/.test(h)) { location.replace('#/shop/' + h.toUpperCase()); return; }
  var p = h.replace(/^\//, '').split('/'), html, after;
  switch (p[0]) {
    case 'map':
      var f = null;
      st.wed = false; st.favMap = p[1] === 'fav'; if (p[1] === 'wed' || st.favMap) p[1] = ''; /* 結婚式モードは外した(本人 12/28)。コードとデータ(gallery.js・wedInfo)は残す */
      if (p[1] && p[1][0] === '@') f = { place: VM.places[+p[1].slice(1)] };
      else if (p[1]) f = byCode[decodeURIComponent(p[1]).toUpperCase()] || null;
      if (f && !f.place) { st.g = 'all'; if (!todayKey()) st.day = 'all'; else if (!okDay(f)) st.day = f.day; }
      if (st.day === 'all') st.day = (f && !f.place && f.day !== 'both') ? f.day : '30'; /* 両日だと名前が重なるので1日を選んで開く(提案10) */
      mp = null; html = vMap(); after = function () { mapInit(f); }; break;
    case 'search': html = vSearch(); after = renderRes; break;
    case 'shop': html = vShop(byCode[decodeURIComponent(p[1] || '').toUpperCase()]); break;
    case 'flea': html = vFlea(); break;
    case 'booking': html = vBooking(); break;
    case 'ws': case 'mitsumori': location.replace('#/booking'); return; /* 旧「館内イベント」「見積もり体験」 */
    case 'read': html = vShindan(); break; // 旧「ヴィラ・エステリオのこと」は診断に置き換え
    case 'places': html = vPlaces(); break;
    case 'fav': html = vFav(); break;
    case 'shindan': html = vShindan(); break;
    case 'esterio': html = vEsterio(p[1]); break;
    case 'gallery': location.replace('#/map'); return; /* トップのフォトギャラリーは廃止(本人 12/23、重いため) */
    default: html = vHome();
  }
  app.innerHTML = html;
  window.scrollTo(0, 0);
  document.title = (p[0] ? (app.querySelector('h2') || {}).textContent + ' | ' : '') + 'VILLA Marché 2027 館内マップ';
  if (after) after();
  if (back && p[0] !== 'map') {
    var sl = document.getElementById('sld');
    if (sl) { sl.style.scrollSnapType = 'none'; sl.scrollLeft = back.sl; requestAnimationFrame(function () { sl.style.scrollSnapType = ''; sl.dispatchEvent(new Event('scroll')); }); }
    window.scrollTo(0, back.y);
    requestAnimationFrame(function () { window.scrollTo(0, back.y); });
  }
}
app.addEventListener('click', function (e) {
  var b;
  if ((b = e.target.closest('[data-back]'))) { if (sessionStorage.getItem('vm-nav')) history.back(); else location.hash = b.dataset.back; return; }
  if ((b = e.target.closest('#chips [data-g="wed"]'))) { if (document.getElementById('mapc')) { setWed(!st.wed); } else { location.hash = '#/map/wed'; } return; }
  if ((b = e.target.closest('#chips button')) && document.getElementById('mapc')) { if (st.wed) setWed(false); if (mapInit.area) mapInit.area(b.dataset.g); gSheet(b.dataset.g); return; }
  if ((b = e.target.closest('#chips button'))) { st.g = b.dataset.g; [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); }); mapFilter2(); renderRes(); if (!document.getElementById('mapc')) window.scrollTo({ top: 0, behavior: 'smooth' }); if (document.getElementById('mapc') && mapInit.area) mapInit.area(st.g); return; }
  if ((b = e.target.closest('[data-gl]'))) { GL.loc = b.dataset.gl; [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); }); renderGal(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  if ((b = e.target.closest('#gal [data-gp]'))) { galSheet(b.dataset.gp); return; }
  if ((b = e.target.closest('#days button'))) { st.day = b.dataset.d; [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x === b); }); mapFilter2(); renderRes(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
  if ((b = e.target.closest('[data-zv]'))) { zOpen(b); return; }
  if ((b = e.target.closest('[data-jump]'))) {
    var sl = document.getElementById('sld'), cd = sl && sl.children[+b.dataset.jump];
    if (cd) { e.preventDefault(); sl.scrollTo({ left: cd.offsetLeft - sl.offsetLeft - 16, behavior: 'smooth' }); var y = sl.getBoundingClientRect().top + window.scrollY - 70; window.scrollTo({ top: y, behavior: 'smooth' }); return; }
  }
  if ((b = e.target.closest('[data-kg]'))) { var k = b.dataset.kg, on = !OPEN[k]; OPEN = {}; OPEN[k] = on; st.keepScroll = true; renderRes(); return; }
  if ((b = e.target.closest('[data-pur]'))) { st.pur = st.pur === b.dataset.pur ? '' : b.dataset.pur; [].forEach.call(b.parentNode.children, function (x) { x.setAttribute('aria-pressed', x.dataset.pur === st.pur); }); renderRes(); return; }
  if ((b = e.target.closest('#fcopy'))) {
    var inp = document.getElementById('fcode'); if (!inp.value) return;
    var done = function () { b.textContent = 'コピーしました'; setTimeout(function () { b.textContent = 'コピー'; }, 1800); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(inp.value).then(done, function () { inp.select(); document.execCommand('copy'); done(); });
    else { inp.select(); document.execCommand('copy'); done(); }
    return;
  }
  if ((b = e.target.closest('#fimp'))) {
    var n = 0; (document.getElementById('fin').value || '').toUpperCase().split(/[^A-Z0-9]+/).forEach(function (c) { if (byCode[c] && !FAV[byCode[c].code]) { toggleFav(byCode[c].code); n++; } });
    if (n) route(); var m = document.getElementById('fmsg'); if (m) m.textContent = n ? n + '店を追加しました' : '追加できるお店が見つかりませんでした';
    return;
  }
  if ((b = e.target.closest('[data-x]'))) { localStorage.setItem('vm-a2hs', '1'); document.getElementById(b.dataset.x).remove(); return; }
  if ((b = e.target.closest('.sl'))) {
    [].forEach.call(document.querySelectorAll('.sl'), function (x) { x.classList.toggle('on', x === b); });
    var n = b.dataset.n, f = fleaAt(fDay, n);
    document.getElementById('fi').innerHTML = '<b>' + DY[fDay] + '　' + n + '番</b>　' + (f ? esc(f.item) : '出店が決まりしだい掲載します');
  }
  if ((b = e.target.closest('[data-fd]'))) {
    fDay = b.dataset.fd;
    [].forEach.call(document.querySelectorAll('[data-fd]'), function (x) { var on = x === b; x.classList.toggle('on', on); x.setAttribute('aria-pressed', on); });
    document.getElementById('fsvg').innerHTML = fleaSvg();
    var c = (VM.flea.list || []).filter(function (f) { return f.day === fDay; }).length;
    document.getElementById('fi').textContent = c ? '区画をタップすると販売物が見られます。' : '出店が決まりしだい、区画に番号と販売物を載せます。';
  }
});
document.addEventListener('click', function (e) {
  var b = e.target.closest('[data-fav]'); if (!b) return;
  e.preventDefault(); e.stopPropagation();
  var c = b.dataset.fav; toggleFav(c); var on = !!FAV[c];
  [].forEach.call(document.querySelectorAll('[data-fav="' + c + '"]'), function (x) {
    x.setAttribute('aria-pressed', on);
    x.textContent = x.classList.contains('favb') ? (on ? '♥ お気に入りに追加済み' : '♡ お気に入りに追加') : favTxt(on, x.classList.contains('favp'));
  });
  st.keepScroll = true; mapFilter2(); renderRes();
}, true);
function mapFilter2() { if (document.getElementById('mapc')) mapFilter(); }
app.addEventListener('input', function (e) { if (e.target.id === 'q') { st.q = e.target.value; renderRes(); } });
/* 開いたまま日をまたいだら、選ぶ日を新しい当日に切りかえる(自分で日を選びなおしていても、日が変われば当日に戻す) */
document.addEventListener('visibilitychange', function () { var a = autoDay(); if (document.hidden || a === AUTO) return; AUTO = st.day = a; route(); });
window.addEventListener('hashchange', function () { sessionStorage.setItem('vm-nav', '1'); route(); zSync(); });

var first = location.hash.replace(/^#\/?/, '');
if (!first && !sessionStorage.getItem('vm-splash')) { sessionStorage.setItem('vm-splash', '1'); showSplash(); }
route();
zSync();

/* 保存ずみの内容ですぐ開き、裏で新しい内容が見つかったら知らせる */
function newBar() {
  if (document.getElementById('newb')) return;
  var b = document.createElement('button'); b.id = 'newb'; b.type = 'button'; b.className = 'newb'; b.textContent = '新しい情報があります。押すと更新';
  b.onclick = function () { location.reload(); }; document.body.appendChild(b);
}
if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
  navigator.serviceWorker.addEventListener('message', function (e) { if (e.data === 'vm-new') newBar(); });
  navigator.serviceWorker.register('sw.js').catch(function () {});
  // 紹介画像をオフラインでも出せるよう、開いて少したったら手がすいたときに全店分を先に保存する(一度見た店だけでなく)。
  // データ節約モードのときはしない。data.js から消えた古い画像は消す
  var pre = function () {
    var c = navigator.serviceWorker.controller, cn = navigator.connection;
    if (!c || (cn && cn.saveData)) return;
    var L = shops.map(img).filter(Boolean).map(function (u) { return new URL(u, location.href).href; });
    c.postMessage({ t: 'vm-pre', urls: L, base: VM.imgBase });
  };
  var later = function () { setTimeout(function () { (window.requestIdleCallback || setTimeout)(pre); }, 4000); };
  if (navigator.serviceWorker.controller) later(); else navigator.serviceWorker.addEventListener('controllerchange', later);
}
})();
