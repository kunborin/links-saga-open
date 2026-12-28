(function () {
const W = typeof window !== 'undefined' ? window : globalThis;
const G = (W.G = W.G || {});
const CREAM = [255, 248, 230], CALM = 0.1, SHOW = 0.82, DARK = [20, 16, 12], WARM = [255, 176, 112], UMBER = [92, 52, 22], EDGE = 120;
const BOLD2 = [[0, 0, 1], [1, 0, 1], [2, 2, 0.34]], BOLD3 = [[-1, 0, 1], [0, 1, 0.9], [1, 0, 1], [2, 2, 0.34]];
const FINE2 = [[0, 0, 1], [1, 0, 0.5]], FINE3 = [[0, 0, 1], [1, 1, 0.8]];
const SOFT = [[-1, 0, 0.34], [0, 0, 0.94], [1, 0, 0.34]], WIDE = [[-1, 0, 0.6], [0, 1, 0.94], [1, 0, 0.6]];
const SHAPE = {
'driver.long': { a: [255, 98, 28], b: [255, 232, 212], P2: BOLD2, P3: BOLD3, hold: 0, blend: 1, taper: 1, keep: 0.4 },
'driver.finder': { a: [255, 60, 128], b: [255, 238, 242], P2: FINE2, P3: FINE3, hold: 0, blend: 1, keep: 0.4 },
'fairway.wood': { a: [244, 48, 52], b: [255, 206, 190], P2: BOLD2, P3: BOLD3, hold: 0, blend: 1, taper: 1 },
'fairway.hybrid': { a: [186, 88, 255], b: [255, 236, 252], P2: FINE2, P3: FINE3, hold: 0, blend: 1 },
'irons.cavity': { a: [255, 246, 226], b: [206, 226, 236], P2: SOFT, P3: WIDE, hold: 60, blend: 200 },
'irons.blade': { a: [255, 255, 255], b: [190, 118, 255], P2: [[0, 0, 1], [1, 2, 0.4]], P3: [[0, 0, 1], [1, 1, 0.8]], hold: 9999, blend: 1 },
'wedges.spin': { a: [255, 70, 176], b: [255, 246, 240], twist: 2, hold: 9999, blend: 1 },
'wedges.carry': { a: [214, 116, 255], b: [236, 196, 255], P2: [[0, 0, 0.94], [1, 0, 0.94]], P3: [[-1, 0, 0.5], [0, 0, 1], [1, 0, 0.8]], hold: 40, blend: 260 },
};
const RIVAL = { a: [150, 14, 44], b: [255, 70, 84], P3: [[-1, 0, 0.8], [0, 1, 0.9], [1, 0, 0.8]], hold: 0, blend: 1 };
const WORDS = {
'driver.long': ['Leaves a faint orange line.', 'Leaves an orange line.', 'Leaves an orange line with sparks.'],
'driver.finder': ['Leaves a faint pink line.', 'Leaves a crisp pink line.', 'Leaves a crisp pink line with sparks.'],
'fairway.wood': ['Leaves a faint red line.', 'Leaves a red line.', 'Leaves a red line with sparks.'],
'fairway.hybrid': ['Leaves a faint violet line.', 'Leaves a crisp violet line.', 'Leaves a crisp violet line with sparks.'],
'irons.cavity': ['Leaves a faint pearl line.', 'Leaves a soft pearl line.', 'Leaves a soft pearl line with sparks.'],
'irons.blade': ['Leaves a faint white line.', 'Leaves a razor-thin white line.', 'Leaves a thin white and violet line.'],
'wedges.spin': ['Leaves a faint pink line.', 'Leaves a pink twist.', 'Leaves a pink and white twist.'],
'wedges.carry': ['Leaves a faint lilac line.', 'Leaves a smooth lilac line.', 'Leaves a smooth lilac line with sparks.'],
'ball.soft': 'Your line fades softly behind it.', 'ball.firm': 'Your line stays strong behind it.', putter: 'A glint as a holed putt drops.',
};
const key = it => it.id.split('.').slice(0, 2).join('.');
const mix = (a, b, t) => [0, 1, 2].map(i => Math.round(a[i] + (b[i] - a[i]) * t));
const N = 64, STEP = 8;
const memo = {};
function of(club, ball, who) {
const it = club && club.slot !== 'putter' && club.slot !== 'ball' ? club : null, tail = ball ? (ball.id === 'ball.soft' ? 1 : ball.id === 'ball.firm' ? 2 : 0) : 0;
if (!it && !tail && who !== 'rival') return null;
const id = who === 'rival' ? 'rival' : (it ? it.id : 'std') + ':' + (tail || 0); if (memo[id]) return memo[id];
const S = who === 'rival' ? RIVAL : it ? SHAPE[key(it)] : null, tier = who === 'rival' ? 3 : it ? it.tier : 0; if (it && !S) return null;
const plain = tier < 2, col = tier === 1 ? mix(CREAM, S.a, 0.42) : tier ? mix(S.a, CREAM, CALM) : CREAM, across = plain || S.twist ? null : tier === 3 ? S.P3 : S.P2;
const q = { id, tier, plain, twist: plain ? 0 : S.twist || 0, top: tier === 3, col, keep: S && S.keep || 0, n: across ? across.length : 0, taper: !plain && !!S.taper,
off: Int8Array.from(across || [], v => v[0]), src: Uint8Array.from(across || [], v => v[1]), str: Uint8Array.from(across || [], v => Math.round(v[2] * 255)),
C: [], E: [], ink: [0, 1, 2].map(() => new Uint32Array(N)), al: new Uint8Array(N), wide: new Uint8Array(N), D: 0, H: 0, U: 0, light: undefined, set: false };
for (let i = 0; i < N; i++) { const d = i * STEP, head = Math.max(0, 1 - d / 48), far = Math.min(1, d / 480), gone = Math.max(0, Math.min(1, (d - 40) / 340)), two = tier === 3 ? S.b : col;
let c = tier === 3 && S.hold ? mix(col, S.b, Math.max(0, Math.min(1, (d - S.hold) / S.blend))) : col;
if (!plain) c = mix(mix(c, [255, 255, 255], head * 0.12), CREAM, gone * 0.4);
q.C.push(c); q.E.push(two);
let al = plain ? 0.45 + 0.35 * Math.max(0, 1 - d / 60) : SHOW * (1 - 0.45 * gone);
if (tail === 1) al *= 1 - 0.38 * far; else if (tail === 2) al = Math.min(1, al + 0.14 * far);
q.al[i] = Math.round(al * 255); q.wide[i] = q.taper ? Math.round(255 * Math.max(0.12, 1 - d / 260)) : 255; }
return (memo[id] = q);
}
const rgb = (r, g, b) => (0xff000000 | (b << 16) | (g << 8) | r) >>> 0, GLINT = rgb(255, 226, 200);
function ready(q, light, grade) {
if (q.light === light && q.set) return q;
const g = c => { const p = rgb(c[0], c[1], c[2]); return ((light ? grade(p, light) : p) | 0xff000000) >>> 0; }, d = g(DARK);
const hue = c => { const o = g(c); if (!q.keep || !light) return o; const r = o & 255, m = Math.max(r, (o >> 8) & 255, (o >> 16) & 255) / Math.max(1, c[0], c[1], c[2]), k = q.keep, v = i => ((o >> (i * 8)) & 255) * (1 - k) + c[i] * (m + (1 - m) * 0.5) * k; return rgb(Math.round(v(0)), Math.round(v(1)), Math.round(v(2))); };
for (let i = 0; i < N; i++) { q.ink[0][i] = hue(q.C[i]); q.ink[1][i] = hue(q.E[i]); q.ink[2][i] = d; }
q.D = d; q.H = g(WARM); q.U = g(UMBER); q.set = true; q.light = light; return q;
}
let P = null, PW = 0, PH = 0;
const imul = Math.imul, dot = (x, y, c, a) => { if (x < 0 || y < 0 || x >= PW || y >= PH) return; const k = y * PW + x; if (a > 250) { P[k] = c; return; } const p = P[k], z = 256 - a;
P[k] = (0xff000000 | (((imul(p & 0xff00ff, z) + imul(c & 0xff00ff, a)) >>> 8) & 0xff00ff) | ((imul((p >> 8) & 255, z) + imul((c >> 8) & 255, a)) & 0xff00)) >>> 0; };
const SINE = Int8Array.from({ length: 32 }, (_, i) => Math.round(Math.sin(i / 32 * Math.PI * 2) * 64));
const R = 11, GLOW = new Uint8Array((2 * R + 1) * (2 * R + 1));
for (let y = -R; y <= R; y++) for (let x = -R; x <= R; x++) { const d = Math.sqrt(x * x + y * y) / (R + 0.5); GLOW[(y + R) * (2 * R + 1) + x + R] = d < 1 && x * x + y * y > 8 ? Math.round(110 * (1 - d) * (1 - d)) : 0; }
const gl = []; GLOW.forEach((v, i) => { if (v > 3) gl.push([i % (2 * R + 1) - R, Math.floor(i / (2 * R + 1)) - R, v]); });
const GX = Int8Array.from(gl, v => v[0]), GY = Int8Array.from(gl, v => v[1]), GN = Uint8Array.from(gl, v => v[2]);
const SN = 7, SF = 6, LIFE = 380;
const sparks = () => ({ v: new Float32Array(SN * SF).fill(-1), at: 0, n: 0 });
const hash = (i, k) => { let h = (i * 374761393 + k * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
function spark(Q, wx, wy, now) {
if (now - Q.at >= 0 && now - Q.at < 120) return; Q.at = now; const i = (Q.n % SN) * SF, k = Q.n++, V = Q.v;
V[i] = wx; V[i + 1] = wy; V[i + 2] = (hash(k, 1) - 0.5) * 50; V[i + 3] = -14 - hash(k, 2) * 24; V[i + 4] = now % 1e6; V[i + 5] = 1;
}
const RO = new Int32Array(16), RC = new Uint32Array(16), RT = new Int32Array(16), RZ = new Int32Array(16), RR = new Int32Array(16), RG = new Int32Array(16);
const sandy = (p, l) => { const r = p & 255, g = (p >> 8) & 255; return r * 8 > g * 7 && r + g > l; };
function paint(B, w, h, T, cx, cy, q, tf, now, Q, live, sand) {
P = B; PW = w; PH = h; const n = T.length, [I0, I1] = q.ink, AL = q.al, D = q.D, k = Math.round(tf * 256), O = q.off, W2 = q.wide; let up = true, know = -1, was = -1, nr = 0, lo = 0, hi = 0, edge = 0, on = false;
for (let i = 0; i < n; i += 2) {
const x = T[i] - cx, y = T[i + 1] - cy; if (x < -8 || y < -8 || x >= w + 8 || y >= h + 8) continue;
let s = (n - 2 - i) >> 4; if (s > N - 1) s = N - 1;
const a = (AL[s] * k) >> 8;
if (q.plain) { const c = I0[s], e = (a * 102) >> 8; dot(x, y, c, a); dot(x + 1, y, c, (a * 205) >> 8); dot(x, y + 1, D, e); dot(x + 1, y + 1, D, e); continue; }
if (know !== i >> 3) { know = i >> 3; const i0 = i > 7 ? i - 8 : 0, i1 = i + 8 < n ? i + 8 : n - 2; up = Math.abs(T[i1 + 1] - T[i0 + 1]) >= Math.abs(T[i1] - T[i0]);
if (sand) { const u = up ? 5 : 0, v = up ? 0 : 5, at = d => { const X = x + u * d, Y = y + v * d; return X >= 0 && Y >= 0 && X < w && Y < h && sandy(B[Y * w + X], sand); }; on = at(-1) || at(1); } }
const v = i ? (up ? T[i + 1] - T[i - 1] : T[i] - T[i - 2]) : 1; if (!v) continue;
const m = v > 1 || v < -1 ? 2 : 1, b = v > 0 ? -1 : 1;
if (q.twist) {
const ph = (i >> 1) & 31, o = Math.round((SINE[ph] * q.twist) / 64), front = ph < 8 || ph >= 24, e = (a * 210) >> 8;
for (let j = 0; j < 2; j++) { const F = (j === 0) === front ? I1 : I0, c = F[s], u = F === I0 ? o : -o, t = j ? a : e;
for (let r = 0; r < m; r++) { if (up) { const X = x + u, Y = y + r * b; dot(X, Y, c, t); dot(X + 1, Y, c, (t * 180) >> 8); } else { const X = x + r * b, Y = y + u; dot(X, Y, c, t); dot(X, Y + 1, c, (t * 180) >> 8); } } }
continue;
}
if (s !== was) { was = s; nr = 0; lo = 9; hi = -9;
for (let j = 0; j < q.n; j++) { const u = O[j], c = q.ink[q.src[j]][s], t = (((a * q.str[j]) >> 8) * (u ? W2[s] : 255)) >> 8; if (t < 12) continue; if (q.src[j] < 2) { if (u < lo) lo = u; if (u > hi) hi = u; }
RO[nr] = u; RC[nr] = c; RT[nr] = t; RZ[nr] = t > 250 ? 0 : 256 - t; RR[nr] = imul(c & 0xff00ff, t); RG[nr++] = imul((c >> 8) & 255, t); } edge = (a * EDGE) >> 8; }
if (on && nr) for (let e = 0; e < 2; e++) { const u = e ? hi + 1 : lo - 1; for (let r = 0; r < m; r++) { if (up) dot(x + u, y + r * b, q.U, edge); else dot(x + r * b, y + u, q.U, edge); } }
if (x >= 8 && y >= 8 && x < w - 8 && y < h - 8) { const k0 = y * w + x, su = up ? 1 : w, sb = up ? b * w : b;
for (let j = 0; j < nr; j++) { let g = k0 + RO[j] * su; const z = RZ[j]; if (!z) { B[g] = RC[j]; if (m > 1) B[g + sb] = RC[j]; continue; }
for (let r = 0; r < m; r++, g += sb) { const p = B[g]; B[g] = (0xff000000 | (((imul(p & 0xff00ff, z) + RR[j]) >>> 8) & 0xff00ff) | ((imul((p >> 8) & 255, z) + RG[j]) & 0xff00)) >>> 0; } } }
else for (let j = 0; j < nr; j++) { const u = RO[j], c = RC[j], t = RT[j]; if (up) { dot(x + u, y, c, t); if (m > 1) dot(x + u, y + b, c, t); } else { dot(x, y + u, c, t); if (m > 1) dot(x + b, y + u, c, t); } }
}
if (q.top && live && n) { const X = T[n - 2] - cx, Y = T[n - 1] - cy, c = q.H, g = GN.length;
if (X >= R && Y >= R && X < w - R && Y < h - R) { const k0 = Y * w + X, rb = c & 0xff00ff, gr = (c >> 8) & 255; for (let i = 0; i < g; i++) { const t = GN[i], z = 256 - t, k = k0 + GY[i] * w + GX[i], p = B[k]; B[k] = (0xff000000 | (((imul(p & 0xff00ff, z) + imul(rb, t)) >>> 8) & 0xff00ff) | ((imul((p >> 8) & 255, z) + imul(gr, t)) & 0xff00)) >>> 0; } }
else for (let i = 0; i < g; i++) dot(X + GX[i], Y + GY[i], c, GN[i]); }
if (q.top && Q) { if (live && n) spark(Q, T[n - 2], T[n - 1], now); const V = Q.v, t = now % 1e6, c = I0[20];
for (let i = 0; i < SN * SF; i += SF) { if (V[i + 5] < 0) continue; const u = (t - V[i + 4]) / LIFE; if (u < 0 || u >= 1) { V[i + 5] = -1; continue; }
const s = (t - V[i + 4]) / 1000, x = Math.round(V[i] + V[i + 2] * s) - cx, y = Math.round(V[i + 1] + V[i + 3] * s + 60 * s * s) - cy, a = Math.round(230 * (1 - u * u) * tf);
dot(x, y, c, a); if (u < 0.5) { dot(x + 1, y, c, a); dot(x, y + 1, c, a); dot(x + 1, y + 1, c, a); } } }
P = null;
}
const BALL = ['.KKK.', 'KwwwK', 'KwwwK', 'KwweK', '.KKK.'], BCOL = { K: rgb(24, 20, 16), w: rgb(255, 252, 240), e: rgb(214, 208, 190) };
function scene(B, w, h, it, t, now, Q) {
const g0 = Math.round(h * 0.62), glint = it.slot === 'putter';
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { let c;
if (glint) c = ((x + y) >> 4) & 1 ? rgb(86, 142, 66) : rgb(80, 134, 62);
else if (y >= g0 + Math.round(3 * Math.sin(x / 17))) c = ((x + y * 2) >> 4) & 1 ? rgb(70, 118, 58) : rgb(64, 109, 54);
else { const u = y / g0; c = rgb(Math.round(46 + 66 * u), Math.round(56 + 46 * u), Math.round(84 + 22 * u)); }
B[y * w + x] = c; }
const ball = (x, y) => { P = B; PW = w; PH = h; BALL.forEach((r, j) => { for (let i = 0; i < 5; i++) if (r[i] !== '.') { dot(x + i - 2, y + j - 2, BCOL[r[i]], 256); } }); };
if (glint) { const cx = Math.round(w * 0.62), cy = h >> 1, u = Math.min(1, t / 0.5), x = Math.round(12 + (cx - 12) * (1 - (1 - u) * (1 - u))); P = B; PW = w; PH = h;
for (let y = -2; y <= 2; y++) for (let i = -5; i <= 5; i++) if (i * i / 27 + y * y / 5 <= 1) dot(cx + i, cy + y, rgb(20, 24, 18), 256);
if (u < 1) ball(x, cy); else { const v = (t - 0.5) / 0.22; if (v < 1) star(cx, cy - 3, Math.sin(v * Math.PI)); }
P = null; return; }
const q = ready(of(it.slot === 'ball' ? null : it, it.slot === 'ball' ? it : null), null, null), u = Math.min(1, t / 0.72), tf = t < 0.8 ? 1 : Math.max(0, 1 - (t - 0.8) / 0.18), T = [], m = Math.max(2, Math.round(u * w * 0.6)), at = f => [Math.round(8 + f * (w - 20)), Math.round(h * 0.84 - Math.sin(Math.pow(f, 0.86) * Math.PI) * h * 0.66)];
let lx = -99, ly = -99; for (let i = 0; i <= m; i++) { const [x, y] = at((i / m) * u), n = lx < 0 ? 1 : Math.max(1, Math.ceil(Math.max(Math.abs(x - lx), Math.abs(y - ly)) / 2)); if (x === lx && y === ly) continue; const ox = lx < 0 ? x : lx, oy = lx < 0 ? y : ly; for (let k = 1; k <= n; k++) T.push(Math.round(ox + (x - ox) * k / n), Math.round(oy + (y - oy) * k / n)); lx = x; ly = y; }
ball(T[T.length - 2], T[T.length - 1]); if (tf > 0) paint(B, w, h, T, 0, 0, q, tf, now, Q, u < 1);
}
function star(x, y, k, put) {
const n = Math.round(2 + 6 * k), m = Math.round(n * 0.4), d = put || ((X, Y, a) => dot(X, Y, GLINT, Math.round(a * 255)));
for (let i = 2; i <= n; i++) { const a = k * (1 - (i - 1) / n); d(x + i, y, a); d(x - i, y, a); d(x, y - i, a); d(x, y + i, a); if (i <= n / 2) { const e = a * 0.55; d(x + i, y - 1, e); d(x - i, y - 1, e); d(x + 1, y - i, e); d(x + 1, y + i, e); } }
for (let i = 2; i <= m; i++) { const a = k * 0.7 * (1 - (i - 1) / m); d(x + i, y + i, a); d(x - i, y + i, a); d(x + i, y - i, a); d(x - i, y - i, a); }
for (let v = -1; v < 2; v++) for (let h = -1; h < 2; h++) d(x + h, y + v, k);
}
const words = it => { if (!it) return ''; if (it.slot === 'putter') return it.tier === 3 ? WORDS.putter : ''; const v = WORDS[it.slot === 'ball' ? it.id : key(it)]; return Array.isArray(v) ? v[it.tier - 1] : v || ''; };
G.Trails = { SHAPE, RIVAL, of, ready, paint, sparks, words, scene, star, CREAM };
if (typeof module !== 'undefined' && module.exports) module.exports = G.Trails;
})();
