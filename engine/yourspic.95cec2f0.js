(function () {
const W = typeof window !== 'undefined' ? window : globalThis, G = (W.G = W.G || {});
const EDGE = [24, 17, 14], L = [-0.52, 0.5, 0.69], clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const hex = h => { const n = parseInt(h.slice(1), 16); return [n >> 16, (n >> 8) & 255, n & 255]; }, mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
const memo = {}, ramp = h => memo[h] || (memo[h] = (c => { const lum = (c[0] * 2 + c[1] * 5 + c[2]) / 2040, lift = lum < 0.25 ? 0.16 : 0; return [mix(c, [22, 14, 26], 0.72), mix(c, [26, 16, 34], 0.5), mix(c, [30, 20, 40], 0.27), c, mix(c, [255, 240, 205], 0.16 + lift * 0.5), mix(c, [255, 246, 222], 0.34 + lift), mix(c, [255, 252, 240], 0.6)]; })(hex(h)));
const tone = (r, l) => r[clamp(Math.round(l), 0, 6)];
const lit = (nx, ny) => { const nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny)), d = nx * L[0] + ny * L[1] + nz * L[2]; return 0.9 + Math.max(0, d) * 3.5 + (d > 0.95 ? 0.6 : 0); };
function board(w, h, ox, oy, s, turn) {
const d = new Uint8ClampedArray(w * h * 4), P = { w, h, d, s }, st = []; let T;
const at = (o, y, k, a) => { T = { ox: o, oy: y, s: k, c: Math.cos(a), n: Math.sin(a) }; P.s = k; }; at(ox, oy, s, turn || 0);
P.push = (x, y, k, a) => { st.push(T); const X = x * T.c + y * T.n, Y = -x * T.n + y * T.c; at(T.ox + X * T.s, T.oy - Y * T.s, T.s * k, Math.atan2(T.n, T.c) + a); }; P.pop = () => { T = st.pop(); P.s = T.s; };
const set = (i, c, a = 255) => { const k = i * 4, t = a / 255; if (a < 255 && d[k + 3]) for (let q = 0; q < 3; q++) d[k + q] += (c[q] - d[k + q]) * t; else { d[k] = c[0]; d[k + 1] = c[1]; d[k + 2] = c[2]; d[k + 3] = a; } };
P.part = (f, edge = true) => { const m = new Array(w * h); for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = (i + 0.5 - T.ox) / T.s, Y = -(j + 0.5 - T.oy) / T.s, c = f(X * T.c - Y * T.n, X * T.n + Y * T.c, i, j); if (c) m[j * w + i] = c; }
const e = edge === true ? EDGE : edge; if (e) for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = j * w + i; if (!m[k] && ((i && m[k - 1]) || (i < w - 1 && m[k + 1]) || (j && m[k - w]) || (j < h - 1 && m[k + w]))) set(k, e); }
for (let k = 0; k < m.length; k++) if (m[k]) set(k, m[k]); };
P.shade = f => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const X = (i + 0.5 - T.ox) / T.s, Y = -(j + 0.5 - T.oy) / T.s, a = f(X * T.c - Y * T.n, X * T.n + Y * T.c); if (a) set(j * w + i, [12, 26, 14], a * 255); } };
P.ground = () => { for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const g = (((i * 1.1 + j * 2) / (w > 60 ? 17 : 10)) | 0) & 1, r = Math.hypot((i - w * 0.42) / w, (j - h * 0.45) / h), k = r < 0.3 ? 1.07 : r < 0.5 ? 1 : 0.92; set(j * w + i, (g ? [92, 146, 56] : [82, 134, 50]).map(v => v * k)); } };
return P;
}
const seg = (x, y, a, b, c, e) => { const X = c - a, Y = e - b, t = clamp(((x - a) * X + (y - b) * Y) / (X * X + Y * Y || 1), 0, 1), dx = x - a - X * t, dy = y - b - Y * t; return [Math.hypot(dx, dy), t, (dx * -Y + dy * X) / (Math.hypot(X, Y) || 1)]; };
const rod = (P, a, b, c, e, r, R, edge) => P.part((x, y) => { const [d, , u] = seg(x, y, a, b, c, e), q = Math.max(r, 0.55 / P.s); return d <= q ? tone(R, 3.3 + u / q * 2) : null; }, edge);
const ball = (P, cx, cy, rx, ry, f, edge) => P.part((x, y, i, j) => { const u = (x - cx) / rx, v = (y - cy) / ry; return u * u + v * v <= 1 ? f(u, v, lit(u * 0.96, v * 0.96), i, j) : null; }, edge);
const box = (x, y, a, b, c, e, r) => { const X = Math.max(a + r - x, x - c + r, 0), Y = Math.max(b + r - y, y - e + r, 0); return X * X + Y * Y <= r * r && x >= a && x <= c && y >= b && y <= e; };
const PROF = [[0, 18], [6, 18], [28, 16.5], [38, 17.5], [48, 22.5], [58, 27.5], [68, 29.5], [78, 27.5], [86, 21.5], [91.5, 13], [94.5, 0]];
const wide = y => { if (y < 0 || y > 94.5) return 0; let i = 1; while (PROF[i][0] < y) i++; const [a, r] = PROF[i - 1], [b, q] = PROF[i], t = (y - a) / (b - a); return i === PROF.length - 1 ? 13 * Math.sqrt(1 - t * t) : r + (q - r) * (t * t * (3 - 2 * t) * 0.5 + t * 0.5); };
function coverOn(P, o) {
const A = ramp(o.a), B = ramp(o.b), K = ramp('#2a2024'), IV = ramp('#fff6e4'), fine = P.s > 0.62, kind = o.kind || 'knit';
if (kind === 'none') { const S = ramp('#b9c2cc'), H = ramp('#4a4f5c'); rod(P, 12, 0, 12, 70, 2, S); rod(P, 12, 48, 12, 62, 3, K);
P.part((x, y) => { const u = (x + 6) / (x < -6 ? 28 : 24), v = (y - 72) / (y < 72 ? 12 : 21); if (u * u + v * v > 1) return null; const l = lit(u * 0.9, v * 0.8); return y < 66 - u * 2 ? tone(S, l + 0.2 - (fine && (Math.floor(x / 2.2) & 1) && Math.abs(x + 6) < 13 ? 1.4 : 0)) : Math.abs(x + 6) < 2.4 + (y - 66) * 0.05 && y > 74 ? tone(A, l + 0.6) : tone(H, l); }); return; }
const knit = (x, y, r, l) => {
const th = Math.asin(clamp(x / r, -1, 1)), low = y < 40, c = th * (low ? (fine ? 5.2 : 2.6) : fine ? 4.4 : 2.2) + 50, f = c - Math.floor(c), q = Math.round(l); if (f < (low ? 0.36 : 0.24)) return q - 1;
if (!fine || low) return q; const row = (y + Math.abs(f - 0.62) * 7) / 5.2, z = row - Math.floor(row); return z < 0.24 ? q - 0.51 : q; };
const skin = (x, y, r) => { const sag = Math.sqrt(Math.max(0, 1 - (x / r) ** 2)) * 5, h = y + sag;
if (kind === 'stripe') return (h > 46 && h < 54) || (h > 60 && h < 68) || (h > 74 && h < 82) || (h > 11 && h < 17) || (h > 23 && h < 29) ? B : A;
if (kind === 'bee') return h < 40 ? (((h / 8) | 0) & 1 ? A : B) : h < 48 ? B : A;
if (kind === 'fox') { const X = Math.abs(x), zig = Math.abs(((x + 40) % 6) - 3) * 0.9;
return h < 11 + zig || (y > 22 && y <= 44 && X < (y - 22) * 0.62 - zig * 0.5) || (y > 44 && y < 58 + X * 0.3 && X > (y - 52) * 1.15) ? B : A; }
return h < 9 || (h > 40 && h < 47) || (h > 55 && h < 60) ? B : A; };
if (kind === 'bee') { for (const s of [-1, 1]) { P.part((x, y) => { const u = (x * s - 30) * 0.86 + (y - 44) * 0.5, v = -(x * s - 30) * 0.5 + (y - 44) * 0.86, q = (u / 17) ** 2 + (v / 9) ** 2; return q <= 1 ? tone(ramp('#cfe6f2'), 4.4 - v * 0.12 + (q > 0.6 ? -1 : 0)) : null; });
rod(P, 7 * s, 88, 14 * s, 104, 1.2, K, false); ball(P, 15 * s, 106, 4, 4, (u, v, l) => tone(K, l + 0.6)); } }
if (kind === 'fox') for (const s of [-1, 1]) { const ear = (k, t0, f) => (x, y) => { const t = (y - 76) / 38, q = (x * s - 16 - t * 10) / (13.5 * k * (1 - t) ** 0.85 || 1); return t >= t0 && t < 1 - (1 - k) * 0.55 && Math.abs(q) <= 1 ? f(t, q * s) : null; };
P.part(ear(1, 0, (t, q) => tone(t > 0.62 + q * s * 0.1 ? K : A, (t > 0.62 + q * s * 0.1 ? 2.4 : 3.6) - q * 1.1))); P.part(ear(0.5, 0.2, (t, q) => tone(IV, 4.2 - q * 0.8 - (t < 0.34 ? 1 : 0))), false); }
if (o.pom) P.part((x, y, i, j) => { const u = x / 12.5, v = (y - 101) / 11.5, a = Math.atan2(v, u), q = Math.hypot(u, v), n = ((i * 7 + j * 13 + ((i * j) % 5)) % 6) / 6; return q <= 0.93 + 0.07 * Math.sin(a * 11) ? tone(B, lit(u * 0.95, v * 0.95) + (fine ? n * 1.3 - 0.75 : 0)) : null; });
P.part((x, y) => { const r = wide(y); if (!r || Math.abs(x) > r) return null; const u = x / r, slope = clamp((wide(y - 1.5) - wide(Math.min(94, y + 1.5))) / 3, -1.4, 1.4), ny = slope / Math.hypot(1, slope), nx = u * Math.sqrt(1 - ny * ny * 0.8), l = lit(nx, ny * 0.9) - (y > 34 && y < 43 ? 0.8 : 0); return tone(skin(x, y, r), kind === 'fox' || kind === 'bee' ? (y < 38 ? knit(x, y, r, l) : l + (fine && ((Math.floor(x * 1.3) * 5 + Math.floor(y * 0.7) * 3) % 7 === 0) ? -0.55 : 0)) : knit(x, y, r, l)); });
if (kind === 'bee' || kind === 'fox') {
const F = kind === 'fox', ey = F ? 71 : 69, ex = F ? 12.5 : 12;
for (const s of [-1, 1]) { ball(P, ex * s, ey, F ? 5.6 : 7.6, F ? 6.6 : 9, () => IV[6]); ball(P, (ex - 0.8) * s, ey - 0.8, F ? 3.8 : 4.8, F ? 4.9 : 6.2, () => K[1], false); ball(P, (ex - 0.8) * s - 1.6, ey + 2.2, F ? 1.6 : 2, F ? 1.7 : 2.1, () => [255, 255, 255], false); }
if (F) { P.part((x, y) => { const v = (y - 48.5) / 17.5, r = 8.2 * Math.sqrt(Math.max(0, 1 - (2 * Math.max(0, 0.42 - v)) ** 2)) * (v > 0.42 ? 1 - (v - 0.42) * 0.75 : 1); return v >= 0 && v <= 1 && Math.abs(x) <= r ? tone(Math.abs(x) < (y - 54.5) * 0.62 ? A : IV, 4.7 - (x / r) * 1.1 - (v < 0.2 ? 1.2 : 0)) : null; }, false);
ball(P, 0, 57, 4.3, 3.3, (u, v, l) => tone(K, l - 0.4), false); ball(P, -1.3, 58.2, 1.1, 0.8, () => [236, 232, 228], false); rod(P, 0, 54, 0, 52, 0.6, K, false); }
const my = F ? 52.4 : 55, mw = F ? 5.6 : 8; for (const s of F ? [-1, 1] : [0]) P.part((x, y) => { const u = (x - s * mw * 0.62) / (F ? mw * 0.62 : mw); return Math.abs(u) <= 1 && Math.abs(y - (my - (1 - u * u) * (F ? 2.2 : 4.5))) < Math.max(0.8, 0.6 / P.s) ? K[1] : null; }, false);
if (!F) for (const s of [-1, 1]) ball(P, 19.5 * s, 58.5, 4, 2.6, () => ramp('#ff9a6a')[3], false);
}
if (kind !== 'bee' && fine) P.part((x, y) => (box(x, y, -4.6, 15.4 - 4, 4.6, 24 - 4, 1) && kind === 'knit' ? (Math.abs(x + 1.6) < 0.6 && y > 12.8 && y < 18.8) || (x > -1.2 && x < 3 && y > 15 && y < 18.8 && x + 1 < 4 - Math.abs(y - 16.9) * 1.7) ? A[2] : tone(IV, box(x, y, -3.6, 12.2, 3.6, 19.2, 0.5) ? 5 : 3.6) : null), kind === 'knit' ? A[1] : false);
}
function cover(w, h, o) {
const s = o.back === false ? h / 118 : h / 124, P = board(w, h, w * 0.5, h - 6 * s, s); if (o.back !== false) P.ground();
if (o.back !== false) P.shade((x, y) => { const X = x - y * 0.05 - 26, q = (X / 44) ** 2 + ((y + 0.5) / 4.5) ** 2; return q < 1 ? 0.34 : 0; });
P.push(0, 0, 1, 0.05); coverOn(P, o); P.pop(); return P;
}
const flag = (u, v) => Math.abs(u + 0.24) < 0.055 && v > -0.5 && v < 0.55 ? 1 : u > -0.2 && u < 0.42 && v > 0.02 && v < 0.55 && (u + 0.2) / 0.62 < 1 - Math.abs(v - 0.29) / 0.27 ? 1 : 0;
const star = (u, v, R) => { const a = Math.atan2(u, v), k = Math.PI / 5, q = Math.abs(((a % (2 * k)) + 3 * k) % (2 * k) - k), r = Math.hypot(u, v), i = 0.42; return r * (Math.sin(q) * (1 - i * Math.cos(k)) + Math.cos(q) * i * Math.sin(k)) <= R * i * Math.sin(k) ? (((a + 9 * k) % (2 * k)) < k ? 1 : 2) : 0; };
const FACE = {
penny: (u, v, l, c, r) => { const f = flag(u, v), g = flag(u + 0.07, v - 0.07), rim = r > 0.84; return tone(c.a, rim ? l + (r > 0.91 ? 0.7 : -0.9) : f ? l + 1.4 : g ? l - 1.3 : r > 0.66 && r < 0.77 && ((Math.atan2(v, u) * 9) & 1) ? l - 0.8 : l); },
chip: (u, v, l, c, r) => { const s = Math.cos(Math.atan2(v, u) * 6) > 0.35; return r > 0.6 ? (r < 0.66 ? tone(c.a, l - 1.2) : tone(s ? c.b : c.a, l)) : r > 0.5 ? tone(c.b, l) : flag(u * 1.7, v * 1.7) ? tone(c.a, l) : tone(c.b, l + 0.3); },
clover: (u, v, l, c, r) => { if (r > 0.86) return tone(c.a, l + (r > 0.93 ? 0.5 : -0.6)); if (Math.abs(u - 0.1 - v * v * 0.3) < 0.05 && v < -0.1 && v > -0.74) return tone(c.a, 1.6); for (const [x, y] of [[-1, 1], [1, 1], [-1, -1], [1, -1]]) { const a = (u * x + v * y) / 1.414, b = (u * -y + v * x) / 1.414, q = a - 0.36; if (a > 0.03 && (q * q) / 0.1 + (Math.abs(b) - 0.13) ** 2 / 0.028 < 1 && !(q > 0.2 && Math.abs(b) < (q - 0.2) * 0.9)) return tone(c.a, l + (Math.abs(b) < 0.035 ? 1.1 : y > 0 ? 0.2 : -0.6)); } return tone(c.b, l + 0.2); },
ladybird: (u, v, l, c) => { if (u > 0.5) return Math.hypot(u - 0.7, Math.abs(v) - 0.34) < 0.13 ? (Math.hypot(u - 0.74, Math.abs(v) - 0.36) < 0.06 ? c.k[0] : [255, 250, 240]) : tone(c.k, l - 0.2); if (Math.abs(v) < 0.035) return c.k[1]; for (const [x, y, q] of [[-0.02, 0.5, 0.19], [-0.45, 0.32, 0.17], [0.26, 0.2, 0.12], [-0.62, 0.02, 0]]) if (Math.hypot(u - x, Math.abs(v) - y) < q) return tone(c.k, l - 0.4); return tone(c.a, l); },
star: (u, v, l, c, r) => { if (r > 0.86) return tone(c.b, l + (r > 0.93 ? 0.6 : -0.7)); const s = star(u, v - 0.03, 0.74); return s ? tone(c.b, l + (s === 1 ? 0.8 : -0.7)) : tone(c.a, l); },
smile: (u, v, l, c, r) => (Math.hypot((Math.abs(u) - 0.33) / 0.11, (v - 0.26) / 0.2) < 1 ? (Math.hypot(Math.abs(u) - 0.3, v - 0.34) < 0.05 ? [255, 255, 255] : c.k[1]) : r > 0.5 && r < 0.63 && v < -0.08 ? c.k[1] : Math.hypot(Math.abs(u) - 0.6, v + 0.02) < 0.1 ? tone(ramp('#ff9a5a'), l) : tone(c.a, r > 0.9 ? l - 0.8 : l)) };
FACE.silver = FACE.penny;
function mark(w, h, o) {
const s = Math.min(w / 62, h / 52), P = board(w, h, w * (o.x || 0.5), h * 0.5, s), T = 0.8, R = 24, c = { a: ramp(o.a), b: ramp(o.b), k: ramp('#2a2024') }, bug = o.kind === 'ladybird', daisy = o.kind === 'daisy', thick = daisy ? 2 : bug ? 1.5 : 3.6; P.ground();
P.shade((x, y) => (((x - 4) / (R + 2)) ** 2 + ((y + thick + 3) / (R * T + 1)) ** 2 < 1 ? 0.36 : 0));
if (daisy) { for (let i = 0; i < 9; i++) { const a = i * Math.PI * 2 / 9 + 0.3, C = Math.cos(a), S = Math.sin(a); P.part((x, y) => { const X = x, Y = y / T, p = X * C + Y * S, q = -X * S + Y * C, m = ((p - 15.5) / 10.5) ** 2 + (q / 6.2) ** 2; return m <= 1 ? tone(c.a, 4.3 - (C * 0.6 - S * 0.5) - (Math.abs(q) < 0.7 ? 1 : 0) - (p < 12 ? 0.8 : 0)) : null; }, [96, 92, 104]); } ball(P, 0, 1, 8, 7, (u, v, l, i, j) => tone(c.b, l + ((i + j * 2) % 3 ? 0 : -0.8))); return P; }
if (bug) for (const v of [-1, 1]) rod(P, 20, v * 6, 29, v * 11, 0.8, c.k, false);
if (!bug) P.part((x, y) => { const X = x / R, Y = (y + thick) / (R * T); return X * X + Y * Y <= 1 ? tone(o.kind === 'chip' && Math.cos(Math.atan2(Y, X) * 6) > 0.35 ? c.b : o.kind === 'star' ? c.b : c.a, 2 - X * 1.4) : null; });
P.part((x, y) => { const u = x / R, v = y / (R * T), r = Math.hypot(u, v); if (r > 1) return null; const l = bug ? lit(u * 0.92, v * 0.92) : 3.7 + clamp((v - u) * 0.9, -1.1, 1.3) + (r < 0.84 && Math.abs(u - v * 0.5 + 0.45) < 0.09 ? 0.7 : 0); return FACE[o.kind](u, v, l, c, r); }, bug || o.kind === 'smile' ? EDGE : [52, 34, 24]);
return P;
}
const TOP = 80, E = 0.24, rad = h => (h < 6 ? 19.4 : h > 69 ? 20.6 : 17.6 + h * 0.022);
function bag(w, h, o) {
const s = h / 138, P = board(w, h, w * (w > h ? 0.44 : 0.4), h - 9 * s, s, 0), A = ramp(o.bag), B = ramp(o.trim), ST = ramp('#b9c2cc'), DK = ramp('#2b2a30'), LE = ramp('#e9dcc0'), fine = s > 0.62, cut = o.cut || 'plain';
if (o.back !== false) { P.ground(); P.shade((x, y) => { const q = ((x - 34 - y) / 52) ** 2 + ((y + 1) / 5.5) ** 2; return q < 1 ? 0.34 : 0; }); }
for (const [a, b] of [[41, 7], [50, -1]]) { rod(P, 21, 58, a, b, 1.1, ST); P.part((x, y) => (box(x, y, a - 3, b - 2.2, a + 3.6, b + 1.6, 1.4) ? tone(DK, 3.4 - (x - a) * 0.3) : null)); }
P.push(0, 0, 1, 0.13);
P.part((x, y) => { const r = rad(TOP), v = (y - TOP) / (r * E), q = (x / r) ** 2 + v * v; return q <= 1 ? (q > 0.76 ? tone(B, 3.6 - x * 0.05) : [26, 22, 26]) : null; });
const iron = (x0, x1, y1, f) => { rod(P, x0, TOP - 3, x1, y1, 0.7, ST); P.part((x, y) => { const X = (x - x1) * f, Y = y - y1, top = 2 + X * 0.42, toe = ((X - 7.2) / 4.4) ** 2 + ((Y - 1.4) / 4.6) ** 2; if (X < -1.5 || Y < -2.6 || (X < 7.2 ? Y > top : toe > 1)) return null;
return tone(ST, X < 0.8 ? 2.6 : (X < 7.2 ? top - Y : 5.2 - (Y - 1.4)) < 1.1 ? 6 : fine && Y > -1.6 && X < 8.4 && (Math.floor((Y + 3) * P.s * 0.55) & 1) ? 3 : Y < -1.6 ? 5.4 : 4.4); }); };
iron(9, 15, TOP + 17, 1); iron(3, 5, TOP + 23, 1); iron(12, 21, TOP + 9, 1);
rod(P, -2, TOP - 3, -3, TOP + 21, 0.8, ST); P.part((x, y) => (((x + 2) / 8.5) ** 2 + ((y - TOP - 23) / 5.4) ** 2 <= 1 && y > TOP + 19.4 ? tone(B, 4.6 - (x + 2) * 0.2 + (y - TOP - 23) * 0.2) : null));
P.push(o.cover && o.cover.kind !== 'none' ? -11 : -13, TOP - 7, 0.43, -0.13); coverOn(P, o.cover || { kind: 'none', a: o.trim, b: '#fff6e4' }); P.pop();
P.part((x, y) => {
let r = rad(40), h1 = y; for (let k = 0; k < 3; k++) { if (Math.abs(x) > r) { const q = rad(h1); if (Math.abs(x) > q) return null; } h1 = y + E * r * Math.sqrt(Math.max(0, 1 - (x / r) ** 2)); r = rad(h1); }
if (Math.abs(x) > r || h1 < 0 || h1 > TOP) return null; const u = x / r, th = Math.asin(u), l = lit(u * 0.98, 0.12);
if (h1 < 6) return tone(DK, l - 0.2 + (h1 > 4.8 ? 0.9 : 0));
if (h1 > 69) return tone(B, l + (h1 > 78 ? 1 : h1 < 70.3 ? -1.4 : 0) + (fine && Math.abs(h1 - 73.4) < 0.55 && (Math.floor(th * 13) & 1) ? 1.2 : 0));
const under = h1 > 66.6 ? -0.9 : h1 < 7.4 ? -0.6 : 0, seam = Math.abs(th + 0.78) < 0.035 || Math.abs(th - 0.72) < 0.035;
if (fine && seam) return tone(A, l - 1.3 + under); if (fine && (Math.abs(th + 0.86) < 0.03 || Math.abs(th - 0.64) < 0.03) && (Math.floor(h1 / 1.7) & 1)) return tone(cut === 'race' || cut === 'tour' ? B : LE, l - 0.2);
if (cut === 'bands' && ((h1 > 52 && h1 < 56) || (h1 > 59 && h1 < 63))) return tone(B, l + under);
if (cut === 'race' && (Math.abs(th + 0.98) < 0.07 || Math.abs(th - 0.86) < 0.07)) return tone(B, l + 0.2 + under);
if (cut === 'tour' && th < -0.34 && h1 < 66 && Math.abs(h1 - 34 - (th + 0.8) * 34) < 5) return tone(B, l + under);
if (cut === 'tour' && th > 0.72) return tone(B, l + under);
if (cut === 'quilt' && h1 > 47) { const p = (th * 9 + h1 * 0.42) % 3, q = (th * -9 + h1 * 0.42 + 30) % 3; if (Math.min(Math.abs(p), Math.abs(q)) < 0.34) return tone(A, l - 1.1); return tone(A, l + 0.35); }
if (cut === 'buckle' && ((h1 > 58 && h1 < 62.5) || (h1 > 9.5 && h1 < 12.5))) return tone(B, l + (h1 > 61.4 || (h1 > 11.6 && h1 < 12.5) ? 0.8 : 0) + under);
if (cut === 'leather' && h1 < 15) return tone(B, l + (h1 > 14 ? 0.8 : 0) - 0.2);
return tone(A, l + under); });
const pocket = (a, b, c, e, R, zip, r = 3.4) => P.part((x, y) => { const q = y + 0.012 * (17 ** 2 - x * x) * 0.9; if (!box(x, q, a, b, c, e, r)) return null; const u = x / 21, top = e - q, l = lit(clamp(u, -0.95, 0.95), 0.16) + 0.35;
if (top < 1.3) return tone(R, l + 1.3); if (q - b < 1.6) return tone(R, l - 1.2); if (zip && Math.abs(top - 4.2) < 0.9 && x > a + 2 && x < c - 2) return fine ? ((Math.floor(x / 0.95) & 1) ? ST[5] : DK[2]) : ST[4];
if (fine && (Math.abs(x - a - 1.8) < 0.45 || Math.abs(c - x - 1.8) < 0.45 || Math.abs(q - b - 2.8) < 0.45) && (Math.floor((x + q) / 1.3) & 1) && q < e - 5) return tone(cut === 'race' || cut === 'tour' ? B : LE, l - 0.6); return tone(R, l); });
pocket(-9.5, 11, 9.5, 34, cut === 'leather' ? B : A, true); pocket(-8, 37.5, 8, 50.5, A, true, 2.6);
pocket(12, 13, 19.6, 56, cut === 'tour' ? B : A, false, 3);
rod(P, 13.6, 47, 13.6, 24, 0.55, ST, false);
if (cut === 'buckle') for (const y of [55, 6.7]) P.part((x, q) => (box(x, q, -3, y - 1.4, 3, y + 3.4, 1) && !(fine && box(x, q, -1.6, y, 1.6, y + 2, 0.4)) ? ramp('#e2b84a')[4] : null));
if (fine) { P.part((x, y) => (((x / 5) ** 2 + ((y - 19.4) / 5) ** 2) <= 1 ? tone(cut === 'leather' ? A : B, 4 - x * 0.12) : null), cut === 'leather' ? A[1] : B[1]); const F = cut === 'leather' ? B[6] : (hex(o.trim)[1] > 150 ? A[1] : IVORY); P.part((x, y) => (Math.abs(x + 1.4) < 0.6 && y > 16 && y < 23 ? F : x > -1 && x < 3 && y > 19.4 && y < 23 && x + 1 < 4 - Math.abs(y - 21.2) * 1.5 ? F : null), false); }
const strap = [[-17, 66], [-27, 58], [-31, 45], [-28, 32], [-18, 22]]; P.part((x, y) => { let best = null; for (let i = 0; i < 4; i++) for (let k = 0; k < 6; k++) { const c = t => { const p = i + t, n = Math.min(3, Math.floor(p)), f = p - n, q = j => strap[clamp(j, 0, 4)], z = m => 0.5 * (2 * q(n)[m] + (q(n + 1)[m] - q(n - 1)[m]) * f + (2 * q(n - 1)[m] - 5 * q(n)[m] + 4 * q(n + 1)[m] - q(n + 2)[m]) * f * f + (3 * q(n)[m] - q(n - 1)[m] - 3 * q(n + 1)[m] + q(n + 2)[m]) * f * f * f); return [z(0), z(1)]; }, a = c(k / 6), b = c((k + 1) / 6), [dd, t, sd] = seg(x, y, ...a, ...b); if (!best || dd < best[0]) best = [dd, (i + (k + t) / 6) / 4, sd]; }
const pad = best[1] > 0.2 && best[1] < 0.8, r = pad ? 3.7 : 1.7; if (best[0] > r) return null; const e = best[2] / r; return pad ? (fine && Math.abs(Math.abs(e) - 0.6) < 0.14 && (Math.floor(best[1] * 60) & 1) ? tone(LE, 4) : tone(B, 3.4 - e * 1.5)) : tone(DK, 3.6 - e); });
P.pop(); return P;
}
const IVORY = [255, 246, 228];
G.YoursPic = { bag, cover, mark, cutOf: { 'bag.green': 'leather', 'bag.canvas': 'buckle', 'bag.red': 'race', 'bag.sky': 'bands', 'bag.wine': 'quilt', 'bag.tour': 'tour' }, kindOf: { 'cover.navy': 'stripe', 'cover.bee': 'bee', 'cover.fox': 'fox' } };
if (typeof module !== 'undefined') module.exports = G.YoursPic;
})();
