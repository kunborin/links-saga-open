(function () {
const W = typeof window !== 'undefined' ? window : globalThis, G = (W.G = W.G || {});
const WHITE = { w: '#ffffff', W: '#f3f1ea', s: '#b8b8c2' }, EDGE = '#1a120c';
const BALLS = [
[['.ddd.', 'dwWWd', 'dWWsd', 'dWssd', '.ddd.'], 2, 3],
[['..ddd..', '.dwWwd.', 'dwWWWWd', 'dWWWWsd', 'dWWWssd', '.dsssd.', '..ddd..'], 3, 5],
[['..ddddd..', '.dwwWWWd.', 'dwwWWWWWd', 'dwWWWWWWd', 'dWWWWWWsd', 'dWWWWWssd', 'dWWWWsssd', '.dWssssd.', '..ddddd..'], 4, 7],
[['...ddddd...', '.ddwwWWWdd.', '.dwwWWWWWd.', 'dwwWWWWWWWd', 'dwWWWWWWWWd', 'dWWWWWWWWsd', 'dWWWWWWWssd', 'dWWWWWWsssd', '.dWWWssssd.', '.ddsssssdd.', '...ddddd...'], 5, 9]];
const HALF = { w: 'x', W: 'X', s: 'y' };
function ball(looks, size = 0) {
const [rows, ax, ay] = BALLS[size], c = looks || WHITE, m = rows[0].length >> 1;
return { ax, ay, pal: { w: c.w, W: c.W, s: c.s, d: EDGE, ...(c.X ? { x: c.x, X: c.X, y: c.y } : null) }, rows: c.X ? rows.map(r => [...r].map((q, i) => (i >= m + (size ? 0 : 1) && HALF[q]) || q).join('')) : rows };
}
const coin = looks => ({ rows: looks.on, pal: { d: EDGE, ...looks.pal }, ax: 3, ay: 3 });
function dress(who, cover, bag) {
if (!who || (!cover && !bag)) return who;
return { ...who, pose: who.pose || 'bag', extra: { ...(who.extra || {}), ...(bag ? { bagStyle: 'staff', ...bag.looks } : null), ...(cover ? { cover2: undefined, coverPom: false, ...cover.looks } : null) } };
}
const rgb = h => { const n = parseInt(h.slice(1), 16); return (0xff000000 | ((n & 255) << 16) | (n & 0xff00) | (n >> 16)) >>> 0; };
function put(B, w, h, sp, x, y, k = 1) {
sp.rows.forEach((r, j) => { for (let i = 0; i < r.length; i++) { const c = sp.pal[r[i]]; if (!c) continue; const p = rgb(c); for (let v = 0; v < k; v++) for (let u = 0; u < k; u++) { const X = x + (i - sp.ax) * k + u, Y = y + (j - sp.ay) * k + v; if (X >= 0 && Y >= 0 && X < w && Y < h) B[Y * w + X] = p; } } });
}
const GROUND = [['#6fa83e', '#79b445'], ['#3f6e2c', '#46782f'], ['#d8bd84', '#e0c68e'], ['#2f5f78', '#376a84']];
function scene(B, w, h, g) {
const small = w < 60, n = small || g.group === 'marker' ? 1 : GROUND.length;
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const [a, b] = GROUND[Math.min(n - 1, Math.floor(x * n / w))]; B[y * w + x] = rgb(((x + y * 2) >> 4) & 1 ? a : b); }
if (g.group === 'marker' && g.looks) {
B.set(new Uint32Array(G.YoursPic.mark(w, h, { kind: g.kind, a: g.looks.a, b: g.looks.b, x: small ? 0.5 : 0.32 }).d.buffer)); if (!small) { put(B, w, h, coin(g.looks), Math.round(w * 0.7), (h >> 1) + 4, 2); put(B, w, h, ball(null, 0), Math.round(w * 0.82), (h >> 1) + 4, 2); } return; }
if (g.group === 'marker') { put(B, w, h, ball(null, 3), w >> 1, (h >> 1) + 4, 1); return; }
if (small) { put(B, w, h, ball(g.looks, 3), w >> 1, (h >> 1) + 4, 1); return; }
for (let i = 0; i < n; i++) { const cx = Math.round((i + 0.5) * w / n), big = ball(g.looks, 3), at = ball(g.looks, 0); put(B, w, h, big, cx - 8, (h >> 1) + 1, 1); put(B, w, h, at, cx + 12, (h >> 1) + 9, 1); }
}
G.Yours = { ball, coin, dress, scene, put, rgb, WHITE };
})();
