var C = 'links-files-1', PAGES = ['./', 'round.html', 'play.html'], NAMED = /\.[0-9a-f]{8}\.[a-z0-9]+$/, WAIT = 5000;
var keep = function (k, r) { var c = r.clone(); return caches.open(C).then(function (s) { return s.put(k, c); }).catch(function () {}); };
var bare = function (u) { var a = new URL(u); return a.origin + a.pathname.replace(/index\.html$/, ''); };
self.addEventListener('install', function (e) { e.waitUntil(self.skipWaiting()); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
var q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin || q.headers.get('range')) return;
if (NAMED.test(u.pathname)) e.respondWith(caches.match(bare(q.url)).then(function (r) { return r || fetch(q).then(function (n) { if (n.status === 200) e.waitUntil(keep(bare(q.url), n)); return n; }); }));
else if (q.mode === 'navigate') e.respondWith(page(e, q));
});
function page(e, q) {
var k = bare(q.url), had = function () { return caches.match(k); };
var net = fetch(q.url, { cache: 'no-cache', credentials: 'same-origin' }).then(function (r) { if (r.redirected) return Response.redirect(r.url, 302); if (r.status === 200) e.waitUntil(keep(k, r)); return r; });
var slow = new Promise(function (y) { setTimeout(y, WAIT); }).then(had).then(function (r) { return r || net; });
return Promise.race([net.then(function (r) { return r.status < 500 ? r : had().then(function (h) { return h || r; }); }), slow]).catch(function () { return had().then(function (r) { return r || Response.error(); }); });
}
self.addEventListener('message', function (e) { if (e.data && /^[0-9a-f]{8}$/.test(e.data.b || '')) e.waitUntil(tidy(e.data.b).catch(function () {})); });
function tidy(b) {
return Promise.all(PAGES.map(function (p) { return fetch(p, { cache: 'no-cache' }).then(function (r) { if (r.status !== 200) throw 0; return r.text().then(function (t) { var m = /window\.__VER = \{ f: (\{.*?\}), a: (\{.*?\}), b: "([0-9a-f]{8})"/.exec(t); if (!m || m[3] !== b) throw 0; return { p: p, t: t, f: JSON.parse(m[1]), a: JSON.parse(m[2]) }; }); }); })).then(function (L) {
return caches.open(C).then(function (s) {
var ours = {}; L.forEach(function (x) { [x.f, x.a].forEach(function (f) { for (var p in f) ours[new URL(p.replace(/(\.[a-z0-9]+)$/i, '.' + f[p] + '$1'), self.registration.scope).href] = 1; }); });
return Promise.all(L.map(function (x) { return s.put(bare(new URL(x.p, self.registration.scope).href), new Response(x.t, { headers: { 'content-type': 'text/html; charset=utf-8' } })); }))
.then(function () { return s.keys(); }).then(function (K) { return Promise.all(K.map(function (r) { return NAMED.test(new URL(r.url).pathname) && !ours[r.url] ? s.delete(r) : 0; })); });
});
});
}
