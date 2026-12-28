(function () {
const W = typeof window !== 'undefined' ? window : globalThis;
const G = (W.G = W.G || {});
const PURSE_BASE = 100;
const PURSE = [18, 10.9, 6.9, 4.9, 4.1, 3.625, 3.375, 3.125, 2.925, 2.725, 2.525, 2.325, 2.125, 1.925, 1.825, 1.725, 1.625, 1.525, 1.425, 1.325,
1.225, 1.125, 1.045, 0.965, 0.885, 0.805, 0.775, 0.745, 0.715, 0.685, 0.655, 0.625, 0.595, 0.57, 0.545, 0.52, 0.495, 0.475, 0.455, 0.435,
0.415, 0.395, 0.375, 0.355, 0.335, 0.315, 0.295, 0.279, 0.265, 0.257, 0.251, 0.245, 0.241];
const shareAt = i => PURSE[Math.min(PURSE.length - 1, i)];
const prize = (pos, n, mult, cut = false) => {
if (cut || !(mult > 0) || !(pos >= 1)) return 0;
n = Math.max(1, Math.floor(n) || 1);
let s = 0; for (let k = 0; k < n; k++) s += shareAt(pos - 1 + k);
return Math.max(1, Math.round((PURSE_BASE * mult * s) / n / 100));
};
const TIER = { 1: [1, 1], 2: [2, 1], 3: [3, 1] };
const PRICE = { 1: 3, 2: 15, 3: 50 };
const SHAPES = {
driver: [['long', 'Long', 'power', 'accuracy'], ['finder', 'Fairway finder', 'accuracy', 'power']],
fairway: [['wood', '3-wood', 'power', 'accuracy'], ['hybrid', 'Hybrid', 'accuracy', 'power']],
irons: [['cavity', 'Cavity back', 'tempo', 'control'], ['blade', 'Blades', 'control', 'tempo']],
wedges: [['spin', 'Spin', 'short', 'control'], ['carry', 'Full-swing', 'control', 'short']],
putter: [['mallet', 'Mallet (forgiving face)', 'pline', 'ppace'], ['feel', 'Blade (distance feel)', 'ppace', 'pline']],
};
const BALLS = [['soft', 'Soft ball', 'short', 'power'], ['firm', 'Firm ball', 'power', 'short']];
const ITEMS = [];
for (const [slot, shapes] of Object.entries(SHAPES)) for (const t of [1, 2, 3]) for (const [id, name, plus, minus] of shapes)
ITEMS.push({ id: `${slot}.${id}.${t}`, slot, tier: t, name, plus: [plus, TIER[t][0]], minus: [minus, TIER[t][1]], price: PRICE[t] });
for (const [id, name, plus, minus] of BALLS) ITEMS.push({ id: `ball.${id}`, slot: 'ball', tier: 0, name, plus: [plus, 1], minus: [minus, 1], price: 0 });
const byId = Object.fromEntries(ITEMS.map(x => [x.id, x]));
const HALF = { pline: 'putting', ppace: 'putting' };
const KEYS = ['power', 'accuracy', 'control', 'short', 'pline', 'ppace', 'tempo'];
const towardZero = v => Math.trunc(v * 2) / 2;
function gearAdds(S, rate, helpers, bag) {
const items = (bag || []).map(id => byId[id]).filter(Boolean);
const r = k => rate[HALF[k] || k] || 0, h = k => helpers[HALF[k] || k] || 0;
const offered = Object.fromEntries(KEYS.map(k => [k, 0]));
for (const it of items) offered[it.plus[0]] += it.plus[1];
const got = {}, gear = {}, frac = {};
for (const k of KEYS) {
got[k] = S.bonus(r(k), h(k) + offered[k]);
gear[k] = got[k] - S.bonus(r(k), h(k));
frac[k] = offered[k] ? gear[k] / offered[k] : 1;
}
const add = { ...got }, lines = [];
for (const it of items) {
const [pk, pn] = it.plus, [mk, mn] = it.minus, f = frac[pk], pay = towardZero(mn * f);
add[mk] -= pay;
const counts = pn * f;
lines.push({ id: it.id, plus: [pk, pn, counts], minus: [mk, mn, pay], why: counts < pn ? S.bonusWhy(r(pk), h(pk) + offered[pk]) || 'cap' : null });
}
return { add, lines };
}
const forLaunch = (S, rate, helpers, bag) => {
const { add } = gearAdds(S, rate, helpers, bag);
return { power: add.power, accuracy: add.accuracy, control: add.control, short: add.short, tempo: add.tempo, puttLine: add.pline, puttPace: add.ppace };
};
const SLOTS = ['driver', 'fairway', 'irons', 'wedges', 'putter', 'ball'];
const TAB = { driver: 'Driver', fairway: 'Woods', irons: 'Irons', wedges: 'Wedges', putter: 'Putter', ball: 'Ball' };
const SKILL = { power: 'Power', accuracy: 'Accuracy', control: 'Distance control', short: 'Short game', pline: 'Putting line', ppace: 'Putting pace', tempo: 'Tempo' };
const money = v => '$' + Math.max(0, Math.round(+v || 0)).toLocaleString('en-US');
const ICON = (function () {
const PAL = { K: '#0e0a08', c: '#fff0c0', w: '#ffffff', g: '#f2c14e', G: '#b8862a', b: '#7ab8e8', B: '#3a78b8', h: '#1a1a12',
k: '#b8bec8', n: '#8a8f99', a: '#a9aeb5', A: '#858a92', Y: '#62666e', x: '#d6dbe2', X: '#9ba4b1', y: '#5d6672',
u: '#55556a', U: '#33333f', V: '#1d1d24', j: '#45454b', J: '#5e5e64', e: '#d9d9d0', E: '#a9a99f', r: '#e0483c', R: '#9a2620', L: '#a3aca7', l: '#5c6661' };
const grid = () => Array.from({ length: 32 }, () => Array(32).fill('.'));
const put = (g, x, y, ch) => { if (ch == null) return; x = Math.round(x); y = Math.round(y); if (y >= 0 && y < 32 && x >= 0 && x < 32) g[y][x] = ch; };
const get = (g, x, y) => (y >= 0 && y < 32 && x >= 0 && x < 32 ? g[y][x] : '.');
const rect = (g, x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) put(g, x, y, typeof ch === 'function' ? ch(x, y) : ch); };
const line = (g, x0, y0, x1, y1, ch) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i++) { const t = i / n; put(g, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, typeof ch === 'function' ? ch(t) : ch); } };
const disc = (g, cx, cy, rx, ry, ch) => { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
const u = (x - cx) / rx, v = (y - cy) / ry; if (u * u + v * v <= 1.05) put(g, x, y, typeof ch === 'function' ? ch(x, y, u, v) : ch); } };
const poly = (g, P, ch) => { for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) { let inn = false; const X = x + 0.5, Y = y + 0.5;
for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > Y) !== (yj > Y) && X < ((xj - xi) * (Y - yi)) / (yj - yi) + xi) inn = !inn; }
if (inn) put(g, x, y, typeof ch === 'function' ? ch(x, y) : ch); } };
const outline = g => { const o = g.map(r => r.slice());
for (let y = 0; y < 32; y++) for (let x = 0; x < 32; x++) if (g[y][x] === '.' && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => { const c = get(g, x + dx, y + dy); return c !== '.' && c !== 'K'; })) o[y][x] = 'K';
return o; };
const rim = q => q.map((r, y) => r.map((c, x) => { if (c !== 'K') return c; const f = (dx, dy) => { const n = get(q, x + dx, y + dy); return n !== '.' && n !== 'K'; };
return f(0, 1) || f(1, 0) ? 'L' : 'l'; }));
const done = (g, dark) => { const q = dark ? rim(outline(g)) : outline(g), pal = {}; for (const r of q) for (const ch of r) if (ch !== '.') pal[ch] = PAL[ch]; return { rows: q.map(r => r.join('')), pal, w: 32, h: 32 }; };
const FIN = {
plain: { r: ['Y', 'A', 'A', 'a'], shine: 0, face: 'Y', shaft: ['n', 'n'], grip: ['J', 'j'], trim: null },
good: { r: ['y', 'X', 'x', 'w'], shine: 1, face: 'y', shaft: ['k', 'n'], grip: ['h', 'j'], trim: 'B', trim2: 'b', ferrule: 'h' },
premium: { r: ['V', 'U', 'u', 'c'], shine: 1, face: 'V', hi: 0.975, shaft: ['u', 'U'], grip: ['h', 'h'], trim: 'g', trim2: 'G', ferrule: 'g', cap: 'g', glint: true },
};
const lit = (F, u, v) => { const nz = Math.sqrt(Math.max(0, 1 - u * u - v * v)), l = -0.55 * u - 0.6 * v + 0.58 * nz;
if (F.shine && l > (F.hi || 0.62)) return F.r[3]; return l > 0.18 ? F.r[2] : l > -0.3 ? F.r[1] : F.r[0]; };
const glint = (g, x, y) => { put(g, x, y, 'w'); put(g, x - 1, y, 'c'); put(g, x + 1, y, 'c'); put(g, x, y - 1, 'c'); put(g, x, y + 1, 'c'); };
function club(g, F, x0, y0, x1, y1, gl = 0.34, gw = 2) {
for (let i = 0; i <= 40; i++) { const t = i / 40; if (t < gl) continue; put(g, x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, F.shaft[0]); put(g, x0 + (x1 - x0) * t + 0.6, y0 + (y1 - y0) * t + 0.6, F.shaft[1]); }
for (let i = 0; i <= 40; i++) { const t = (i / 40) * gl, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t;
for (let k = 0; k < gw; k++) put(g, x + k * 0.7 - 0.3, y + k * 0.7 - 0.3, k ? F.grip[1] : F.grip[0]); }
if (F === FIN.good) for (const t of [0.12, 0.24]) { const x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; for (let k = 0; k < gw; k++) put(g, x + k * 0.7 - 0.3, y + k * 0.7 - 0.3, k ? F.trim : F.trim2); }
if (F.cap) { put(g, x0, y0, F.cap); put(g, x0 + 0.7, y0 + 0.7, F.trim2); }
if (F.ferrule) { const t = 0.93, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; put(g, x, y, F.ferrule); put(g, x + 0.6, y + 0.6, F.ferrule); }
}
function wood(g, F, cx, cy, rx, ry, num) {
disc(g, cx, cy, rx, ry, (x, y, u, v) => { if (v > 0.62) return null;
if (v < -0.12) return lit(F, u, v);
return (y - Math.round(cy)) % 2 === 0 && Math.abs(u) < 0.62 && v < 0.5 ? F.r[1] : F.face; });
if (F === FIN.good) line(g, cx - rx * 0.4, cy - ry * 0.62, cx + rx * 0.1, cy - ry * 0.62, F.trim2);
if (F === FIN.premium) { disc(g, cx, cy, rx, ry, (x, y, u, v) => (v >= -0.12 && v < 0.1 ? F.trim : null));
glint(g, Math.round(cx - rx * 0.3), Math.round(cy - ry * 0.6)); }
if (num) { const D = { 3: ['##.', '..#', '.#.', '..#', '##.'] }[num]; D.forEach((row, j) => { for (let i = 0; i < 3; i++) if (row[i] === '#') put(g, cx + rx * 0.45 - 1 + i, cy - ry * 0.2 + j, F === FIN.premium ? 'g' : 'w'); }); }
}
function wedge(g, F, hx, hy, w, h) {
poly(g, [[hx + w, hy - 1], [hx + w * 0.55, hy - h * 0.25], [hx + w * 0.15, hy], [hx - 0.5, hy + h * 0.45], [hx + w * 0.15, hy + h * 0.85], [hx + w * 0.7, hy + h * 0.8], [hx + w + 0.5, hy + h * 0.4]],
(x, y) => lit(F, (((x - hx) / w) * 2 - 1) * 0.6, (((y - hy) / h) * 1.6 - 0.4) * 0.8));
for (let i = 0; i < 4; i++) { const y = Math.round(hy + 1.5 + i * 1.6); line(g, hx + 2, y, hx + w - 1.5, y - 0.4, t => (t > 0.05 && t < 0.92 ? F.face : null)); }
if (F.trim) line(g, hx + w * 0.2, hy + h * 0.78, hx + w * 0.7, hy + h * 0.74, F.trim);
}
function iron(g, F, hx, hy, w, h, grooves = 3) {
poly(g, [[hx, hy], [hx + w * 0.7, hy - h * 0.55], [hx + w, hy - h * 0.25], [hx + w, hy + h * 0.55], [hx + w * 0.15, hy + h * 0.7], [hx - 0.5, hy + h * 0.45]],
(x, y) => { const u = ((x - hx) / w) * 2 - 1, v = ((y - hy) / h) * 1.6 - 0.2; return lit(F, u * 0.6, v * 0.8); });
for (let i = 0; i < grooves; i++) { const y = Math.round(hy + 0.5 + i * (h / (grooves + 0.6))); line(g, hx + 1.5, y, hx + w - 1.5, y - 0.6, (t) => (t > 0.1 && t < 0.9 ? F.face : null)); }
if (F === FIN.good) line(g, hx + w * 0.3, hy + h * 0.5, hx + w * 0.8, hy + h * 0.4, F.trim2);
if (F === FIN.premium) { line(g, hx + w * 0.25, hy + h * 0.52, hx + w * 0.85, hy + h * 0.38, F.trim); }
}
const SLOT = {
driver: (g, F) => { club(g, F, 28, 2, 17, 18, 0.36); rect(g, 16, 18, 17, 19, F.r[0]); wood(g, F, 10.5, 24, 10.2, 7.8); },
fairway: (g, F) => { club(g, F, 28, 2, 16, 19, 0.36); rect(g, 15, 19, 16, 20, F.r[0]); wood(g, F, 11.5, 25.5, 6.8, 5, 3); },
irons: (g, F) => {
const C = [[[19, 2], [9, 20], [4, 20]], [[23, 2], [15, 21], [11, 22]], [[27, 3], [22, 21], [18, 24]]];
for (const [[x0, y0], [x1, y1], [hx, hy]] of C) { club(g, F, x0, y0, x1, y1, 0.32, 2); iron(g, F, hx, hy, 9, 6, 3); }
if (F.glint) glint(g, 25, 24);
},
wedges: (g, F) => {
club(g, F, 21, 2, 12, 18, 0.32); club(g, F, 28, 3, 23, 19, 0.32);
wedge(g, F, 3, 18, 10, 9); wedge(g, F, 15, 19, 10, 9);
if (F.glint) glint(g, 6, 19);
},
putter: (g, F) => {
club(g, F, 27, 2, 20, 21, 0.36, 3);
rect(g, 19, 21, 20, 22, F.r[0]);
rect(g, 5, 22, 26, 27, (x, y) => (y === 27 ? F.r[0] : y === 22 ? F.r[2] : x < 9 || x > 23 ? F.r[1] : y < 25 ? (F.shine && x > 10 && x < 15 && y === 23 ? F.r[3] : F.r[2]) : F.r[1]));
rect(g, 5, 22, 5, 27, F.r[0]); rect(g, 26, 22, 26, 27, F.r[0]);
if (F === FIN.good) rect(g, 15, 22, 16, 24, 'w');
if (F === FIN.premium) { rect(g, 15, 22, 16, 24, F.trim); rect(g, 8, 25, 23, 26, (x) => (x % 2 ? F.trim : F.trim2)); glint(g, 11, 23); }
},
ball: (g, F) => {
disc(g, 15.5, 16.5, 12, 12, (x, y, u, v) => { const l = -0.5 * u - 0.6 * v + 0.6 * Math.sqrt(Math.max(0, 1 - u * u - v * v));
const dimple = (x + (y % 3 === 0 ? 1 : 0)) % 3 === 0 && y % 3 === 0;
if (l < -0.35) return dimple ? 'n' : 'E'; if (l < 0.15) return dimple ? 'E' : 'e'; return dimple ? 'e' : 'w'; });
if (F === FIN.good) { line(g, 6, 17, 25, 15, 'h'); rect(g, 13, 19, 17, 19, 'B'); }
if (F === FIN.premium) { line(g, 9, 14, 22, 13, 'r'); line(g, 9, 16, 22, 15, 'h'); line(g, 9, 18, 22, 17, 'r');
const S = ['..g..', '.ggg.', 'ggGgg', '.g.g.']; S.forEach((row, j) => { for (let i = 0; i < 5; i++) if (row[i] !== '.') put(g, 13 + i, 20 + j, row[i]); });
glint(g, 9, 8); }
},
};
function icon(slot, tier, o = {}) {
const F = FIN[tier], fn = SLOT[slot]; if (!F || !fn) return null;
const g = grid(); fn(g, F); return done(g, !!o.dark);
}
const SLOTS = ['driver', 'fairway', 'irons', 'wedges', 'putter', 'ball'], TIERS = ['plain', 'good', 'premium'];
const LABEL = { driver: 'Driver', fairway: 'Fairway / hybrid', irons: 'Iron set', wedges: 'Wedges', putter: 'Putter', ball: 'Ball' };
const TIER_LABEL = { plain: 'Plain', good: 'Good', premium: 'Premium' };
const canvas = (pix, k = 1) => { if (!pix || typeof document === 'undefined') return null; const c = document.createElement('canvas'); c.width = pix.w * k; c.height = pix.h * k; const x = c.getContext('2d');
pix.rows.forEach((row, y) => { for (let i = 0; i < row.length; i++) { const col = pix.pal[row[i]]; if (col) { x.fillStyle = col; x.fillRect(i * k, y * k, k, k); } } }); return c; };
return { icon, canvas, PAL };
})();
const FIN = ['plain', 'plain', 'good', 'premium'];
const icon = (slot, tier, o = {}) => ICON.icon(slot, typeof tier === 'string' ? tier : FIN[Math.max(0, Math.min(3, tier | 0))], o);
const iconOf = (id, o = {}) => { const it = byId[id]; return it ? icon(it.slot, it.slot === 'ball' ? 2 : it.tier, o) : null; };
G.Gear = { PURSE_BASE, PURSE, prize, TIER, PRICE, SHAPES, BALLS, ITEMS, byId, KEYS, gearAdds, forLaunch, towardZero,
SLOTS, TAB, SKILL, money, icon, iconOf, canvas: ICON.canvas };
if (typeof module !== 'undefined' && module.exports) module.exports = G.Gear;
})();
