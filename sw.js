var C = 'links-files-1', PAGES = ['./', 'round.html', 'play.html'], NAMED = /\.[0-9a-f]{8}\.[a-z0-9]+$/, WAIT = 5000, round = Promise.resolve();
var keep = function (k, r) { var c = r.clone(); return caches.open(C).then(function (s) { return s.put(k, c); }).catch(function () {}); };
var bare = function (u) { var a = new URL(u); return a.origin + a.pathname.replace(/index\.html$/, ''); };
var GO = {};
function net(e, q) { return fetch(q).then(function (n) { if (n.status === 200) e.waitUntil(keep(bare(q.url), n)); if (n.status === 404) e.waitUntil(drop()); return n; }); }
function ahead(e, q) {
var k = bare(q.url), g = GO[k] = { ac: new AbortController() }, end = function () { if (GO[k] === g) delete GO[k]; };
var f = fetch(q.url, { signal: g.ac.signal, credentials: 'same-origin' }).then(function (n) { if (n.status === 200) { g.r = n.clone(); e.waitUntil(keep(k, n).then(end)); } else end(); return n; }, function (x) { end(); throw x; });
g.p = f.then(function () { return g.r; }, function () {}); return f;
}
function join(e, q) { return GO[bare(q.url)].p.then(function (r) { return r ? r.clone() : net(e, q); }); }
self.addEventListener('message', function (e) { var d = e.data || {}, g = d.stop && GO[d.stop]; if (g) { delete GO[d.stop]; g.ac.abort(); } if (d.ahead && e.ports[0]) e.ports[0].postMessage(1); });
var VER = /window\.__VER = \{ f: (\{.*?\}), a: (\{.*?\}), b: "([0-9a-f]{8})"/;
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function (e) {
var q = e.request, u = new URL(q.url); if (q.method !== 'GET' || u.origin !== location.origin || q.headers.get('range')) return;
if (NAMED.test(u.pathname)) e.respondWith(GO[bare(q.url)] ? join(e, q) : caches.match(bare(q.url)).then(function (r) { return r || (q.headers.get('x-ahead') ? ahead(e, q) : net(e, q)); }));
else if (q.mode === 'navigate') e.respondWith(/\/play\.html$/.test(u.pathname) && q.destination === 'iframe' && q.cache === 'default' ? hole(e, q) : page(e, q));
});
function hole(e, q) {
return Promise.race([round, new Promise(function (y) { setTimeout(y, 1000); })]).then(function () { return Promise.all([caches.match(bare(q.url)), caches.match(new URL('round.html', self.registration.scope).href)]); })
.then(function (P) { return Promise.all(P.map(release)).then(function (b) { return b[0] && b[0] === b[1] ? P[0] : null; }); }).catch(function () { return null; }).then(function (r) { return r || page(e, q); });
}
function release(r) { return r ? r.clone().text().then(function (t) { return (VER.exec(t) || [])[3]; }) : ''; }
function drop() { return caches.open(C).then(function (s) { return s.delete(new URL('play.html', self.registration.scope).href); }).catch(function () {}); }
function page(e, q) {
var k = bare(q.url), had = function () { return caches.match(k); }, late = false, R = /\/round\.html$/.test(k), H = R || /\/play\.html$/.test(k);
var net = fetch(q.url, { cache: 'no-cache', credentials: 'same-origin' }).then(function (r) {
if (r.redirected) return Response.redirect(r.url, 302);
if (r.status === 200 && !(late && H)) { var s = keep(k, r); if (R) round = s; e.waitUntil(s); }
return r;
});
var slow = new Promise(function (y) { setTimeout(y, WAIT); }).then(had).then(function (r) { if (r) late = true; return r || net; });
return Promise.race([net.then(function (r) { return r.status < 500 ? r : had().then(function (h) { return h || r; }); }), slow]).catch(function () { return had().then(function (r) { return r || Response.error(); }); });
}
self.addEventListener('message', function (e) { if (e.data && /^[0-9a-f]{8}$/.test(e.data.b || '')) e.waitUntil(tidy(e.data.b).catch(function () {})); });
function tidy(b) {
return Promise.all(PAGES.map(function (p) { return fetch(p, { cache: 'no-cache' }).then(function (r) { if (r.status !== 200) throw 0; return r.text().then(function (t) { var m = VER.exec(t); if (!m || m[3] !== b) throw 0; return { p: p, t: t, f: JSON.parse(m[1]), a: JSON.parse(m[2]) }; }); }); })).then(function (L) {
return caches.open(C).then(function (s) {
var ours = {}; L.forEach(function (x) { [x.f, x.a].forEach(function (f) { for (var p in f) ours[new URL(p.replace(/(\.[a-z0-9]+)$/i, '.' + f[p] + '$1'), self.registration.scope).href] = 1; }); });
return Promise.all(L.map(function (x) { return s.put(bare(new URL(x.p, self.registration.scope).href), new Response(x.t, { headers: { 'content-type': 'text/html; charset=utf-8' } })); }))
.then(function () { return s.keys(); }).then(function (K) { return Promise.all(K.map(function (r) { return NAMED.test(new URL(r.url).pathname) && !ours[r.url] ? s.delete(r) : 0; })); });
});
});
}
