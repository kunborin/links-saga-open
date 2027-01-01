(function (W) {
'use strict';
const G = W.G = W.G || {};
const C = { r: '#c8282e', w: '#f6f2e6', b: '#1f3b8c', B: '#6fa4dc', y: '#f2c230', g: '#1f7a3a', k: '#1f1d1c', o: '#f08a24', n: '#8a5a2a', m: '#8c1f34', s: '#b9bfc4', t: '#2f6fb8' };
const RGB = Object.fromEntries(Object.entries(C).map(([k, v]) => [k, [1, 3, 5].map(i => parseInt(v.slice(i, i + 2), 16))]));
const v3 = (a, b, c, p = 44 / 3, q = 88 / 3) => x => (x < p ? a : x < q ? b : c), h3 = (a, b, c, p = 28 / 3, q = 56 / 3) => (x, y) => (y < p ? a : y < q ? b : c);
const disc = (x, y, cx, cy, r) => (x - cx) ** 2 + (y - cy) ** 2 < r * r, box = (x, y, a, b, c, d) => x >= a && x < c && y >= b && y < d;
const star = (x, y, cx, cy, r, n = 5, turn = 0, inner = 0.4) => {
const dx = x - cx, dy = y - cy, d = Math.hypot(dx, dy); if (r < 2.7) return Math.abs(dx) + Math.abs(dy) < r; if (d > r) return false;
if (d < r * inner * 0.9) return true;
const s = Math.PI / n, a = ((Math.atan2(dx, -dy) - turn) % (2 * s) + 2 * s) % (2 * s), u = Math.abs(a > s ? 2 * s - a : a);
const ri = r * inner; return d * (Math.sin(u) * (r - ri * Math.cos(s)) + Math.cos(u) * ri * Math.sin(s)) < r * ri * Math.sin(s);
};
const line = (x, y, a, b, c, d, w) => { const L = Math.hypot(c - a, d - b), t = Math.max(0, Math.min(1, ((x - a) * (c - a) + (y - b) * (d - b)) / (L * L))); return Math.hypot(x - a - t * (c - a), y - b - t * (d - b)) < w; };
const pic = (rows, x, y, ax, ay, k = 1) => { const r = rows[Math.floor((y - ay) / k)], c = r && r[Math.floor((x - ax) / k)]; return c && c !== '.' ? c : null; };
const nordic = (field, cross, edge) => (x, y) => (Math.abs(x - 15) < 2.5 || Math.abs(y - 14) < 2.5 ? cross : edge && (Math.abs(x - 15) < 4.5 || Math.abs(y - 14) < 4.5) ? edge : field);
const union = (x, y, w = 22, h = 14) => {
if (x >= w || y >= h) return null; const cx = w / 2, cy = h / 2, d = Math.min(Math.abs((x - cx) * h - (y - cy) * w), Math.abs((x - cx) * h + (y - cy) * w)) / Math.hypot(w, h);
if (Math.abs(x - cx) < 1.5 || Math.abs(y - cy) < 1.5) return 'r'; if (Math.abs(x - cx) < 2.6 || Math.abs(y - cy) < 2.6) return 'w'; return d < 0.6 ? 'r' : d < 1.7 ? 'w' : 'b';
};
const cross4 = (x, y, L, c) => { for (const [a, b, r, n] of L) if (star(x, y, a, b, r, n || 7)) return c; return null; };
const LEAF = ['......r......', '.....rrr.....', '...r.rrr.r...', '...rrrrrrr...', 'r..rrrrrrr..r', 'rrrrrrrrrrrrr', '.rrrrrrrrrrr.', '..rrrrrrrrr..', '...rrrrrrr...', '..rrrrrrrrr..', '......r......', '......r......', '......r......'];
const DRAGON = ['.....rr...........', '..r.rrrr...rr.....', '.rrrrr.r..rrrr..r.', '..rrr..rrrrrr...rr', '...rrrrrrrrrrr..r.', '.rrrrrrrrrrrrrrr..', 'rr.rrrrrrrrrrrr...', '...rr.rrrrrrrr....', '..rr..rrr..rrrr...', '.rr...rr....rr.rr.', '......rrr...rrr...'];
const TEMPLE = ['.........w.........', '....w....w....w....', '....w...www...w....', '...www..www..www...', '...www.wwwww.www...', '...wwwwwwwwwwwww...', '..wwwwwwwwwwwwwww..', '..ww.ww.www.ww.ww..', '.wwwwwwwwwwwwwwwww.', 'wwwwwwwwwwwwwwwwwww'];
const EAGLE = ['..yy...', '.yyyy..', 'yyyyyyy', 'yyyyyyy', '.yyyyy.', '..yyy..', '.yyyyy.'];
const CREED = ['w.w..ww.w..w.ww..w.w..w', 'w.ww.w.ww.ww.w.w.ww.w.w', 'wwwwww.wwww.wwwwww.wwww', '.w..w.w..w.w..w.w..w.w.', 'wwww.wwwww.wwww.wwwww.w'];
const trig = (x, y, cx, cy, a) => { const u = (x - cx) * Math.cos(a) + (y - cy) * Math.sin(a), v = -(x - cx) * Math.sin(a) + (y - cy) * Math.cos(a); return Math.abs(u) < 3.1 && Math.abs(v) < 2.6 && !(Math.abs(v) > 0.65 && Math.abs(v) < 1.35); };
const FL = {
'Sweden': nordic('b', 'y'), 'Denmark': nordic('r', 'w'), 'Finland': nordic('w', 'b'), 'Norway': nordic('r', 'b', 'w'),
'Scotland': (x, y) => { const d = Math.min(Math.abs(x * 28 - y * 44), Math.abs((44 - x) * 28 - y * 44)) / Math.hypot(44, 28); return d < 2.7 ? 'w' : 't'; },
'England': (x, y) => (Math.abs(x - 22) < 2.6 || Math.abs(y - 14) < 2.6 ? 'r' : 'w'),
'Wales': (x, y) => pic(DRAGON, x, y, 9, 6, 1.45) || (y < 14 ? 'w' : 'g'),
'Ireland': v3('g', 'w', 'o'), 'France': v3('b', 'w', 'r'), 'Italy': v3('g', 'w', 'r'), 'Belgium': v3('k', 'y', 'r'), 'Nigeria': v3('g', 'w', 'g'),
'Mexico': (x, y) => (disc(x, y, 22, 13, 3.2) ? 'n' : disc(x, y, 22, 14.4, 4.6) && y > 14.5 ? 'g' : v3('g', 'w', 'r')(x)),
'Germany': h3('k', 'r', 'y'), 'Netherlands': h3('r', 'w', 'b'), 'Austria': h3('r', 'w', 'r'), 'Poland': (x, y) => (y < 14 ? 'w' : 'r'),
'Croatia': (x, y) => (box(x, y, 17, 7, 27, 19) && !(y > 16.5 && (x < 18.5 || x > 25.5)) ? ((Math.floor((x - 17) / 2) + Math.floor((y - 7) / 2)) % 2 ? 'w' : 'r') : box(x, y, 17, 4.5, 27, 7) ? (Math.floor((x - 17) / 2) % 2 ? 'b' : 'B') : h3('r', 'w', 'b')(x, y)),
'Colombia': h3('y', 'b', 'r', 14, 21), 'Thailand': (x, y) => { const q = Math.min(y, 28 - y); return q < 4.67 ? 'r' : q < 9.33 ? 'w' : 'b'; },
'Spain': (x, y) => (y < 7 || y >= 21 ? 'r' : box(x, y, 11, 10, 17, 18) ? (box(x, y, 12.4, 11, 15.6, 17) ? ((Math.floor(x - 12.4) + Math.floor((y - 11) / 3)) % 2 ? 'w' : 'r') : 'm') : box(x, y, 12, 8.4, 16, 10) ? 'r' : 'y'),
'Argentina': (x, y) => (disc(x, y, 22, 14, 2.6) || star(x, y, 22, 14, 4.6, 12, 0, 0.6) ? 'y' : h3('B', 'w', 'B')(x, y)),
'India': (x, y) => { const d = Math.hypot(x - 22, y - 14); return d < 3.9 && (d > 2.9 || d < 0.9 || Math.abs(Math.sin(4 * Math.atan2(y - 14, x - 22))) < 0.38) ? 'b' : h3('o', 'w', 'g')(x, y); },
'Japan': (x, y) => (disc(x, y, 22, 14, 8.2) ? 'r' : 'w'),
'China': (x, y) => (star(x, y, 8, 8, 5) || star(x, y, 15.5, 3.5, 2) || star(x, y, 19.5, 6.5, 2) || star(x, y, 19.5, 11.5, 2) || star(x, y, 15.5, 14.5, 2) ? 'y' : 'r'),
'South Korea': (x, y) => { const dx = x - 22, dy = y - 14, a = 0.55, u = dx * Math.cos(a) + dy * Math.sin(a), v = -dx * Math.sin(a) + dy * Math.cos(a), R = 6.6;
if (Math.hypot(u, v) < R) return Math.hypot(u + R / 2, v) < R / 2 ? 'r' : Math.hypot(u - R / 2, v) < R / 2 ? 'b' : v < 0 ? 'r' : 'b';
return trig(x, y, 9, 6.4, -0.98) || trig(x, y, 35, 6.4, 0.98) || trig(x, y, 9, 21.6, 0.98) || trig(x, y, 35, 21.6, -0.98) ? 'k' : 'w'; },
'United States': (x, y) => { if (x >= 19 || y >= 28 * 7 / 13) return Math.floor(y * 13 / 28) % 2 ? 'w' : 'r';
const j = Math.floor((y - 0.5) / 2), odd = j % 2, i = (x - 1 - odd * 1.5) / 3, f = i - Math.floor(i); return y > 0.5 && j < 7 && (y - 0.5) % 2 < 1.05 && f < 0.36 && i >= 0 && i < (odd ? 5 : 6) ? 'w' : 'b'; },
'Australia': (x, y) => union(x, y) || cross4(x, y, [[11, 21, 4.6, 7], [33.5, 4.5, 2.5], [33.5, 23.5, 2.5], [27.5, 12.5, 2.5], [38.5, 10.5, 2.5], [35.5, 16.5, 1.2, 5]], 'w') || 'b',
'New Zealand': (x, y) => cross4(x, y, [[33.5, 5.5, 1.9], [33.5, 22.5, 1.9], [27.5, 12.5, 1.9], [38.5, 10.5, 1.9]], 'r') || union(x, y) || cross4(x, y, [[33.5, 5.5, 2.69], [33.5, 22.5, 2.69], [27.5, 12.5, 2.69], [38.5, 10.5, 2.69]], 'w') || 'b',
'Fiji': (x, y) => union(x, y) || (box(x, y, 28, 9, 38, 21) && !(y > 18 && (x < 29.5 || x > 36.5)) ? (y < 12 ? (Math.abs(x - 33) < 1 ? 'y' : 'r') : Math.abs(x - 33) < 1 || Math.abs(y - 15.4) < 1 ? 'r' : 'w') : 'B'),
'Canada': (x, y) => (x < 11 || x >= 33 ? 'r' : pic(LEAF, x, y, 13.6, 5.4, 1.3) || 'w'),
'Brazil': (x, y) => { const d = Math.hypot(x - 22, y - 14); if (d < 5.9) { const e = Math.hypot(x - 19, y - 24.5); return e > 9.9 && e < 11.6 ? 'w' : (Math.floor(x) * 7 + Math.floor(y) * 5) % 13 === 0 && y > 15 ? 'w' : 'b'; } return Math.abs(x - 22) / 18.5 + Math.abs(y - 14) / 11.4 < 1 ? 'y' : 'g'; },
'Chile': (x, y) => (y >= 14 ? 'r' : x < 14 ? (star(x, y, 7, 7.2, 4.4) ? 'w' : 'b') : 'w'),
'Czechia': (x, y) => (x < 20 * (1 - Math.abs(y - 14) / 14) ? 'b' : y < 14 ? 'w' : 'r'),
'South Africa': (x, y) => { const a = Math.abs(y - 14), d = x < 15 ? (15 - x) * 28 / 44 * 1.02 : 0, q = x < 15 + a * 1.1 ? Math.abs(a - Math.max(0, 14 - x * 0.93)) * 0.73 : a;
const y0 = x + a * 1.08; if (y0 < 11.2) return y0 < 8.6 ? 'k' : 'y'; const g = Math.min(x > 14 ? a : 99, Math.abs(y0 - 14.9) * 0.68); return g < 2.7 ? 'g' : g < 4.6 ? 'w' : y < 14 ? 'r' : 'b'; },
'Zimbabwe': (x, y) => { const e = 16 * (1 - Math.abs(y - 14) / 14); return x < e - 1.6 ? (pic(['..yy.', '.yyy.', '..yy.', '.yyyy', '.yyy.', 'yyyyy'], x, y, 2.6, 9.6, 1.4) || (star(x, y, 5.4, 14, 5.4) ? 'r' : 'w')) : x < e ? 'k' : ['g', 'y', 'r', 'k', 'r', 'y', 'g'][Math.min(6, Math.floor(y / 4))]; },
'Kenya': (x, y) => { const e = ((x - 22) / 5.2) ** 2 + ((y - 14) / 9) ** 2; if (e < 1) return Math.abs(x - 22) < 0.8 || Math.abs(y - 14) < 1.4 && Math.abs(x - 22) < 2.4 ? 'w' : Math.abs(x - 22) > 3.1 ? 'k' : 'r'; if (line(x, y, 15, 24.5, 29, 3.5, 0.6) || line(x, y, 29, 24.5, 15, 3.5, 0.6)) return 'w';
return y < 8.2 ? 'k' : y < 9.8 ? 'w' : y < 18.2 ? 'r' : y < 19.8 ? 'w' : 'g'; },
'Philippines': (x, y) => { const e = 21 * (1 - Math.abs(y - 14) / 14); return x < e ? (star(x, y, 7, 14, 4.4, 8, 0, 0.6) || star(x, y, 2.5, 5.5, 1.6) || star(x, y, 2.5, 22.5, 1.6) || star(x, y, 16.5, 14.5, 1.6) ? 'y' : 'w') : y < 14 ? 'b' : 'r'; },
'Morocco': (x, y) => (star(x, y, 22, 14.6, 8.2, 5, 0, 0.38) && !star(x, y, 22, 14.6, 4.8, 5, 0, 0.38) ? 'g' : 'r'),
'Venezuela': (x, y) => { for (let i = 0; i < 8; i++) { const a = Math.PI * (1.12 + i * 0.76 / 7); if (star(x, y, 22 + Math.cos(a) * 8.6, 19.6 + Math.sin(a) * 8, 1.5)) return 'w'; } return h3('y', 'b', 'r')(x, y); },
'Northern Ireland': (x, y) => (box(x, y, 19.4, 4.6, 24.6, 7.6) ? 'y' : star(x, y, 22, 14, 6.4, 6, 0, 0.58) ? (box(x, y, 20.8, 12, 23.2, 16.4) ? 'r' : 'w') : Math.abs(x - 22) < 2.6 || Math.abs(y - 14) < 2.6 ? 'r' : 'w'),
'Portugal': (x, y) => { const d = Math.hypot(x - 17.6, y - 14); return box(x, y, 14.6, 10.4, 20.6, 17.6) && !(y > 16 && (x < 15.8 || x > 19.4)) ? (box(x, y, 16, 11.6, 19.2, 16.2) ? (Math.abs(x - 17.6) < 0.6 || Math.abs(y - 13.8) < 0.6 ? 'b' : 'w') : 'r') : d < 6.2 ? 'y' : x < 17.6 ? 'g' : 'r'; },
'Switzerland': (x, y) => ((Math.abs(x - 22) < 2.8 && Math.abs(y - 14) < 9) || (Math.abs(y - 14) < 2.8 && Math.abs(x - 22) < 9) ? 'w' : 'r'),
'Egypt': (x, y) => pic(EAGLE, x, y, 18.5, 10, 1.05) || h3('r', 'w', 'k')(x, y),
'Malaysia': (x, y) => (x < 22 && y < 16 ? ((disc(x, y, 8, 8, 5.6) && !disc(x, y, 10, 8, 4.8)) || star(x, y, 14.6, 8, 4.4, 11, 0, 0.5) ? 'y' : 'b') : Math.floor(y / 2) % 2 ? 'w' : 'r'),
'Singapore': (x, y) => { if (y >= 14) return 'w'; if (disc(x, y, 8, 7, 5) && !disc(x, y, 10.2, 7, 4.6)) return 'w'; for (let i = 0; i < 5; i++) { const a = -Math.PI / 2 + i * Math.PI * 2 / 5; if (star(x, y, 15 + Math.cos(a) * 3.3, 7.1 + Math.sin(a) * 3.3, 1.35)) return 'w'; } return 'r'; },
'Indonesia': (x, y) => (y < 14 ? 'r' : 'w'), 'Vietnam': (x, y) => (star(x, y, 22, 14.8, 8.8) ? 'y' : 'r'),
'United Arab Emirates': (x, y) => (x < 11 ? 'r' : h3('g', 'w', 'k')(x, y)),
'Saudi Arabia': (x, y) => pic(CREED, x, y, 10.5, 7, 1) || (y >= 7 && y < 12 ? null : box(x, y, 11, 18, 32, 19.2) || box(x, y, 29, 16.4, 30.4, 20.8) ? 'w' : null) || 'g',
'Cambodia': (x, y) => pic(TEMPLE, x, y, 12.5, 9, 1) || h3('b', 'r', 'b', 7, 21)(x, y), 'Laos': (x, y) => (disc(x, y, 22, 14, 5.4) ? 'w' : h3('r', 'b', 'r', 7, 21)(x, y)),
'Turkey': (x, y) => ((disc(x, y, 15.4, 14, 7) && !disc(x, y, 17.2, 14, 5.6)) || star(x, y, 25, 14, 3.6, 5, -Math.PI / 2) ? 'w' : 'r'),
};
const kept = new Map(), N = 4;
function pixels(country, w = 44, h = 28) {
const f = FL[country]; if (!f) return null; const key = country + w + 'x' + h; let P = kept.get(key); if (P) return P; P = [];
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const n = {}; let b = '', m = 0;
for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) { const q = f((x + (i + 0.5) / N) * 44 / w, (y + (j + 0.5) / N) * 28 / h); n[q] = (n[q] || 0) + 1; if (n[q] > m) { m = n[q]; b = q; } }
P.push(RGB[b]); }
kept.set(key, P); return P;
}
let cv = null;
function wave(g, country, x, y, w, h, t, o = {}) {
const P = pixels(country, w, h); if (!P) return false; const A = o.amp == null ? 2.4 : o.amp, H = h + 12, d = o.d < 0 ? -1 : 1, hue = o.hue || [1, 1, 1];
if (!cv || cv.width !== w || cv.height !== H) { cv = W.document.createElement('canvas'); cv.width = w; cv.height = H; } const c = cv.getContext('2d'), im = c.createImageData(w, H), D = im.data;
for (let i = 0; i < w; i++) {
const u = i / w, s = Math.min(1, u * 2.4), p = u * 6.6 - t, up = o.still ? 0 : Math.sin(p) * A * s + u * 1.5, sl = Math.cos(p) * s, k = sl > 0.35 ? 1.08 : sl < -0.45 ? 0.78 : 0.95, add = k > 1 ? 10 : 0, X = d > 0 ? i : w - 1 - i, y0 = 5 + Math.round(up);
for (let j = 0; j < h; j++) { const v = P[j * w + i], q = ((y0 + j) * w + X) * 4; if (q < 0 || q >= D.length) continue; for (let e = 0; e < 3; e++) D[q + e] = Math.min(255, (v[e] * k + add) * hue[e]); D[q + 3] = 255; }
}
c.putImageData(im, 0, 0); g.drawImage(cv, d > 0 ? x : x - w, y - 5); return true;
}
G.BigFlag = { pixels, wave, knows: Object.keys(FL) };
})(typeof window !== 'undefined' ? window : globalThis);
