(function () {
const { ramp, hex, pick, Sprite } = G;
const LT = (() => { const v = [-0.62, -0.55, 0.56], l = Math.hypot(...v); return v.map(a => a / l); })();
const OUT = hex('#140d10');
const h2 = (a, b, c) => { let h = Math.imul(a * 374761393 + b * 668265263 + c * 2147483647, 1274126177); h ^= h >>> 13; return ((h >>> 0) % 10000) / 10000; };
function ell(s, cx, cy, rx, ry, rmp, z = 1, base = 2.4, gain = 2.2, tex) {
for (let y = Math.floor(cy - ry - 1); y <= Math.ceil(cy + ry + 1); y++) for (let x = Math.floor(cx - rx - 1); x <= Math.ceil(cx + rx + 1); x++) {
const nx = (x + 0.5 - cx) / rx, ny = (y + 0.5 - cy) / ry, dd = nx * nx + ny * ny; if (dd > 1) continue;
const nz = Math.sqrt(1 - dd), l = nx * LT[0] + ny * LT[1] + nz * LT[2], r2 = tex && tex(x, y, nx, ny);
s.set(x, y, pick(r2 || rmp, base + (l - 0.4) * gain, x, y, 0.5), z + nz);
}
}
function seg(s, x0, y0, x1, y1, col, z = 1) {
const n = Math.max(1, Math.ceil(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
for (let i = 0; i <= n; i++) { const t = i / n; s.set(Math.round(x0 + (x1 - x0) * t), Math.round(y0 + (y1 - y0) * t), col, z); }
}
function tri(s, a, b, c, rmp, z = 1, base = 2.4) {
const minx = Math.floor(Math.min(a[0], b[0], c[0])), maxx = Math.ceil(Math.max(a[0], b[0], c[0])), miny = Math.floor(Math.min(a[1], b[1], c[1])), maxy = Math.ceil(Math.max(a[1], b[1], c[1]));
const ar = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]), A = ar(a, b, c);
for (let y = miny; y <= maxy; y++) for (let x = minx; x <= maxx; x++) { const p = [x + 0.5, y + 0.5], w0 = ar(b, c, p) / A, w1 = ar(c, a, p) / A, w2 = ar(a, b, p) / A;
if (w0 >= -0.02 && w1 >= -0.02 && w2 >= -0.02) s.set(x, y, pick(rmp, base + 0.8 - ((y - miny) / Math.max(1, maxy - miny)) * 1.4, x, y, 0.5), z); }
}
const R = l => ramp(l);
function bird(b, state, f) {
const air = state === 'flee' || state === 'dive', swim = b.water && state !== 'flee', span = b.span || b.len;
const W = Math.ceil(b.len + b.head * 2 + b.beak[0] + (b.neck ? b.neck[0] : 0) + (b.tail ? b.tail[0] : 0) + span * (air ? 0.4 : 0) + 8);
const Hh = Math.ceil(b.h + (swim ? 2 : b.legs[0]) + (b.neck ? b.neck[0] : 0) + b.head * 2 + (air ? span : 0) + 6);
const s = new Sprite(W, Hh, 0, 0), gy = Hh - 2;
if (state === 'dive') {
const cx = W / 2, cy = Hh / 2; ell(s, cx, cy, b.h / 2, b.len / 2 + 1, b.belly || b.back, 1);
ell(s, cx, cy + b.len / 2 + b.head * 0.6, b.head, b.head, b.headC || b.back, 2); seg(s, cx, cy + b.len / 2 + b.head * 1.6, cx, cy + b.len / 2 + b.head * 1.6 + b.beak[0], hex(b.beak[1]), 3);
tri(s, [cx - 1, cy - b.len / 2], [cx + 1, cy - b.len / 2], [cx, cy - b.len / 2 - span * 0.4], b.tip || b.wing || b.back, 2);
s.ax = Math.round(cx); s.ay = Math.round(cy); return s.outline(OUT);
}
const by = air ? Math.round(Hh * 0.55) : swim ? gy - b.h * 0.35 : gy - b.legs[0] - b.h / 2;
const cx = Math.round(W / 2 - (b.beak[0] + b.head) * 0.3) + (air ? 0 : 0);
const split = (x, y) => (y + 0.5 < by - (b.backDip || 0) ? b.back : b.belly || b.back);
if (b.tail) { const tx = cx - b.len / 2 - b.tail[0], ty = by - 0.5 + (b.tail[1] || 0); seg(s, cx - b.len / 2, by - 0.5, tx, ty, pick(b.tailC || b.back, 2, tx, ty), 1); seg(s, cx - b.len / 2, by + 0.5, tx, ty + 1, pick(b.tailC || b.back, 1, tx, ty), 1); }
if (!air && !swim) { const lc = hex(b.legs[1]), st = state === 'move' ? (f ? 1 : -1) : 0, ly = by + b.h / 2 - 0.5;
seg(s, cx - 1.5, ly, cx - 1.5 + st, gy, lc, 0); seg(s, cx + 1.5, ly, cx + 1.5 - st, gy, lc, 0.5); }
ell(s, cx, by, b.len / 2, b.h / 2, b.back, 1, 2.4, 2.2, split);
if (swim) for (let x = Math.floor(cx - b.len / 2 - 1); x <= cx + b.len / 2 + 1; x++) if ((x + f) % 3) s.set(x, Math.round(by + b.h * 0.35), hex('#d8e6ee'), 3);
const feeding = state === 'idle' && f === 1 && b.feed !== 'none', nk = b.neck ? b.neck[0] : 0, na = (b.neck ? b.neck[1] : 50) * Math.PI / 180;
let hx = cx + b.len / 2 + Math.cos(na) * nk * 0.6 + b.head * 0.3, hy = by - b.h * 0.35 - Math.sin(na) * nk - b.head * 0.4;
if (feeding) { hx = cx + b.len / 2 + b.head + nk * 0.4; hy = (swim ? by + 1 : gy - b.head - 0.5); }
if (air) { hx = cx + b.len / 2 + b.head * 0.5 + nk * 0.7; hy = by - 0.5; }
if (nk || feeding) { const nc = b.neckC || b.headC || b.back, n0 = [cx + b.len / 2 - 1, by - b.h * 0.2];
for (const o of [0, 1]) seg(s, n0[0], n0[1] + o, hx - b.head * 0.5, hy + o, pick(nc, 2 - o * 0.6, n0[0], n0[1]), 1.5); }
ell(s, hx, hy, b.head, b.head * 0.9, b.headC || b.back, 2);
const bc = hex(b.beak[1]), bl = b.beak[0], cv = b.beak[2] || 0, bx0 = hx + b.head * 0.8, by0 = hy + (feeding ? 0.5 : 0.2);
for (let i = 0; i <= bl; i++) s.set(Math.round(bx0 + i), Math.round(by0 + (cv * i * i) / (bl * bl || 1) * bl * 0.5 + (feeding ? i * 0.6 : 0)), bc, 3);
if (b.eye !== false) s.set(Math.round(hx + b.head * 0.2), Math.round(hy - b.head * 0.25), hex(b.eye || '#0e0a0a'), 4);
if (b.marks) b.marks(s, cx, by, hx, hy, state, f);
if (air) { const wr = b.wing || b.back, tipR = b.tip || wr, up = f % 2 === 0, wx = cx - b.len * 0.1;
if (up) { tri(s, [wx - b.len * 0.35, by - 1], [wx + b.len * 0.3, by - 1], [wx - span * 0.2, by - span * 0.55], wr, 3, 2.8); tri(s, [wx - span * 0.2 - 1.5, by - span * 0.4], [wx - span * 0.2 + 1.5, by - span * 0.4], [wx - span * 0.2, by - span * 0.55], tipR, 3.1, 2.4); }
else { tri(s, [wx - b.len * 0.35, by + 0.5], [wx + b.len * 0.3, by + 0.5], [wx - span * 0.1, by + span * 0.45], wr, 3, 2.0); tri(s, [wx - span * 0.1 - 1.5, by + span * 0.3], [wx - span * 0.1 + 1.5, by + span * 0.3], [wx - span * 0.1, by + span * 0.45], tipR, 3.1, 1.6); }
s.ax = Math.round(cx); s.ay = Math.round(by); return s.outline(OUT);
}
s.ax = Math.round(cx); s.ay = swim ? Math.round(by + b.h * 0.35) : gy; return s.outline(OUT);
}
function quadSit(q) {
const W = Math.ceil(q.len + q.head * 2 + q.snout + q.tail[0] + 8), Hh = Math.ceil(q.h * 1.4 + q.legs + q.head * 2 + q.ears[0] + 6);
const s = new Sprite(W, Hh, 0, 0), gy = Hh - 2, cx = Math.round(q.tail[0] + 3 + q.len * 0.4), lc = q.legC || q.coat;
const rx = cx - q.len * 0.18, ry = gy - q.h * 0.5, chx = cx + q.len * 0.22, chy = gy - q.legs - q.h * 0.45;
seg(s, rx - q.len * 0.2, gy - 0.6, rx - q.len * 0.2 - q.tail[0], gy - 0.2, pick(q.tailC || q.coat, 2, rx, gy), 0.5);
for (const [dx, sh, z] of [[-0.7, 1.2, 0.2], [0.5, 2, 2.6]]) seg(s, chx + dx, chy + q.h * 0.2, chx + dx + 0.3, gy, pick(lc, sh, chx, chy), z);
const belly = q.belly ? (x, y) => (x > chx - 0.4 && y > chy - q.h * 0.2 ? q.belly : null) : undefined;
for (let i = 0; i <= 3; i++) { const t = i / 3; ell(s, rx + (chx - rx) * t, ry + (chy - ry) * t, q.len * (0.28 - 0.06 * t), q.h * (0.55 - 0.1 * t), q.coat, 1 + t * 0.2, 2.4, 2.2, belly); }
ell(s, rx + 0.4, gy - q.h * 0.3, q.len * 0.18, q.h * 0.32, q.coat, 1.6, 2.2, 2.2);
const hx = chx + q.head * 0.5, hy = chy - q.h * 0.45 - q.head * 0.7;
for (const o of [0, 1]) seg(s, chx, chy - q.h * 0.2 + o, hx - 0.3, hy + o, pick(q.coat, 2 - o * 0.6, chx, chy), 1.5);
ell(s, hx, hy, q.head, q.head * 0.85, q.headC || q.coat, 2);
ell(s, hx + q.head * 0.8 + q.snout * 0.4, hy + q.head * 0.3, q.snout * 0.6 + 0.4, q.head * 0.45, q.snoutC || q.headC || q.coat, 2.2);
s.set(Math.round(hx + q.head * 0.8 + q.snout), Math.round(hy + q.head * 0.2), hex(q.nose || '#141010'), 3);
s.set(Math.round(hx + q.head * 0.3), Math.round(hy - q.head * 0.3), hex(q.eye || '#0e0a0a'), 3);
const ec = q.earC || q.headC || q.coat, el = q.ears[0];
if (q.ears[1] === 'flop') ell(s, hx - q.head * 0.4, hy + 0.3, 0.9, q.head * 0.7, q.earC || q.coat, 2.6);
else tri(s, [hx - 1.2, hy - q.head * 0.5], [hx + 0.4, hy - q.head * 0.5], [hx - 0.6, hy - q.head * 0.5 - el], ec, 2.6);
s.ax = cx; s.ay = gy; return s.outline(OUT);
}
function quad(q, state, f) {
if (state === 'sit') return quadSit(q);
const W = Math.ceil(q.len + q.head * 2 + q.snout + q.tail[0] + 10), Hh = Math.ceil(q.h + q.legs + q.head * 2 + (q.neck || 0) + q.ears[0] + 5);
const s = new Sprite(W, Hh, 0, 0), gy = Hh - 2, run = state === 'flee', walk = state === 'move';
const by = gy - q.legs - q.h / 2 + (run && f ? -1 : 0), cx = Math.round(q.tail[0] + 3 + q.len / 2);
const lc = q.legC || q.coat, legX = [cx - q.len * 0.32, cx - q.len * 0.18, cx + q.len * 0.22, cx + q.len * 0.34];
legX.forEach((x, i) => { const front = i > 1, ph = (i % 2 ? 1 : -1) * (front ? 1 : -1), dx = run ? (f ? (front ? 2.5 : -2.5) : (front ? -1 : 1)) * (i % 2 ? 1 : 0.6) : walk ? ph * (f ? 1 : -1) : 0;
const top = by + q.h * 0.25, foot = run && f ? gy - 1 : gy; seg(s, x, top, x + dx, foot, pick(lc, i % 2 ? 1.2 : 2, x, top), i % 2 ? 0.2 : 2.2); });
const tx = cx - q.len / 2, ty = by - q.h * 0.2, tc = q.tailC || q.coat;
if (q.tail[1] === 'bush') ell(s, tx - q.tail[0] * 0.5, ty + (run ? -1 : 1), q.tail[0] * 0.6, Math.max(1.2, q.tail[0] * 0.3), tc, 0.5, 2.4, 2, q.tailTip ? (x) => (x < tx - q.tail[0] * 0.85 ? q.tailTip : null) : undefined);
else if (q.tail[1] === 'puff') ell(s, tx, ty - 0.5, 1.3, 1.2, tc, 2);
else if (q.tail[1] === 'long') { seg(s, tx, ty, tx - q.tail[0], ty + 1.5, pick(tc, 2, tx, ty), 0.5); seg(s, tx, ty + 1, tx - q.tail[0] * 0.6, ty + 2, pick(tc, 1.2, tx, ty), 0.4); }
else if (q.tail[1] === 'up') seg(s, tx, ty, tx - q.tail[0] * 0.6, ty - q.tail[0] * 0.8, pick(tc, 2, tx, ty), 0.5);
else seg(s, tx, ty, tx - q.tail[0], ty + q.tail[0] * 0.4, pick(tc, 2, tx, ty), 0.5);
ell(s, cx, by, q.len / 2, q.h / 2, q.coat, 1, 2.4, 2.2, q.belly ? (x, y) => (y + 0.5 > by + q.h * 0.2 ? q.belly : null) : undefined);
const graze = state === 'idle' && f === 1, nk = q.neck || 0;
const hx = cx + q.len / 2 + q.head * 0.4 + (graze ? 1 : 0), hy = graze ? gy - q.head - 0.5 : by - q.h * 0.3 - nk - q.head * 0.3;
if (nk || graze) for (const o of [0, 1]) seg(s, cx + q.len / 2 - 1, by - q.h * 0.2 + o, hx - 0.5, hy + o, pick(q.coat, 2 - o * 0.6, cx, by), 1.5);
ell(s, hx, hy, q.head, q.head * 0.85, q.headC || q.coat, 2);
ell(s, hx + q.head * 0.8 + q.snout * 0.4, hy + q.head * 0.3, q.snout * 0.6 + 0.4, q.head * 0.45, q.snoutC || q.headC || q.coat, 2.2);
s.set(Math.round(hx + q.head * 0.8 + q.snout), Math.round(hy + q.head * 0.2), hex(q.nose || '#141010'), 3);
s.set(Math.round(hx + q.head * 0.3), Math.round(hy - q.head * 0.3), hex(q.eye || '#0e0a0a'), 3);
const ec = q.earC || q.headC || q.coat, el = q.ears[0], twitch = state === 'idle' && f === 1 ? 0.6 : 0;
if (q.ears[1] === 'long') { seg(s, hx - 0.5, hy - q.head * 0.6, hx - 1.5 - twitch, hy - q.head * 0.6 - el, pick(ec, 2, hx, hy), 2.5); seg(s, hx + 0.5, hy - q.head * 0.6, hx - 0.2, hy - q.head * 0.6 - el, pick(ec, 1.2, hx, hy), 1.8); }
else if (q.ears[1] === 'flop') ell(s, hx - q.head * 0.4, hy + 0.3, 0.9, q.head * 0.7, q.earC || q.coat, 2.6);
else { tri(s, [hx - 1.2, hy - q.head * 0.5], [hx + 0.4, hy - q.head * 0.5], [hx - 0.6 - twitch, hy - q.head * 0.5 - el], ec, 2.6); }
if (q.antlers) { const ax = hx - 0.5, ay = hy - q.head - 0.5, ac = hex('#8a6a48'); seg(s, ax, ay, ax - 2, ay - 4, ac, 3); seg(s, ax - 1, ay - 2, ax + 1, ay - 4, ac, 3); seg(s, ax - 2, ay - 4, ax - 3, ay - 5, ac, 3); }
if (q.marks) q.marks(s, cx, by, hx, hy, state, f);
s.ax = cx; s.ay = gy; return s.outline(OUT);
}
function rabbit(r, state, f) {
const L = r.long || 0, s = new Sprite(16 + L, 14 + L, 0, 0), gy = 12 + L, hop = state === 'move' || state === 'flee', up = hop && f === 0;
const cx = 7, by = gy - 2.4 - L * 0.8 - (up ? 2 : 0), stretch = (up ? 1.4 : 0) + L * 0.4;
ell(s, cx - 1.5 - 1.2, by + 0.3, 1.2, 1.1, r.tail, 0.5);
ell(s, cx, by, 3 + stretch, 2.3 - stretch * 0.3, r.coat, 1, 2.4, 2.2, (x, y) => (y + 0.5 > by + 1.2 ? r.belly : null));
if (!up && L) { seg(s, cx + 1.6, by + 1.2, cx + 1.8, gy, pick(r.coat, 2.4, cx, gy), 0.6); seg(s, cx - 2.2, by + 1.4, cx - 1, gy, pick(r.coat, 2.2, cx, gy), 0.4); }
if (!up) seg(s, cx - 1.8, gy, cx + 1.4, gy, pick(r.coat, 1.2, cx, gy), 0.5); else { seg(s, cx - 3, by + 1.5, cx - 4.5, gy - 0.5, pick(r.coat, 1.4, cx, gy), 0.5); seg(s, cx + 2.5, by + 1, cx + 4, gy - 1, pick(r.coat, 1.4, cx, gy), 0.5); }
const nib = state === 'idle' && f === 1, hx = cx + 2.8 + stretch, hy = by - 1.6 + (nib ? 1.6 : 0);
ell(s, hx, hy, 1.7, 1.5, r.coat, 2);
s.set(Math.round(hx + 0.6), Math.round(hy - 0.4), hex('#0e0a0a'), 3);
const ear = r.ear || 3.4; seg(s, hx - 0.6, hy - 1.2, hx - 1.8, hy - 1.2 - ear + (nib ? 0.8 : 0), pick(r.coat, 2.2, hx, hy), 2.5); seg(s, hx + 0.2, hy - 1.2, hx - 0.8, hy - 1.2 - ear + (nib ? 0.8 : 0), pick(r.coat, 1.2, hx, hy), 2.4);
if (r.earTip) { const ty = Math.round(hy - 1.2 - ear + (nib ? 0.8 : 0)); s.set(Math.round(hx - 1.8), ty, r.earTip, 2.6); s.set(Math.round(hx - 0.8), ty, r.earTip, 2.6); }
if (r.bushTail) { ell(s, cx - 3.6, by - 3, 2.2, 3.8, r.bushTail, 2.6, 2.8, 2.4); ell(s, cx - 2.4, by - 6.2, 1.6, 1.4, r.bushTail, 2.7, 3.0, 2.0); }
s.ax = cx; s.ay = gy; return s.outline(OUT);
}
function upright(u, state, f) {
const W = 22, Hh = u.h + 8, s = new Sprite(W, Hh, 0, 0), gy = Hh - 2, hop = state === 'move' || state === 'flee', air = hop && f === 0 ? 3 : 0, cx = 10;
const by = gy - u.legs - u.h * 0.35 - air;
if (u.kind === 'roo') {
seg(s, cx - 2, by + 2, cx - 9, gy - air * 0.2, pick(u.coat, 1.4, cx, by), 0.2); seg(s, cx - 2, by + 3, cx - 8, gy - air * 0.2, pick(u.coat, 2, cx, by), 0.3);
ell(s, cx, by + 1, 3.2, u.h * 0.32, u.coat, 1, 2.4, 2.2, (x, y, nx) => (nx > 0.3 ? u.belly : null));
ell(s, cx - 0.5, gy - 2.2 - air, 2.6, 2.2, u.coat, 1.5); seg(s, cx - 1, gy - 0.5 - air, cx + 3.5, gy - air, pick(u.coat, 1.2, cx, gy), 2);
seg(s, cx + 2.5, by - 1, cx + 3.8, by + 1.5, pick(u.coat, 2, cx, by), 2.5);
const hx = cx + 1.5, hy = by - u.h * 0.32 - 1.6; ell(s, hx, hy, 1.8, 1.5, u.coat, 2); ell(s, hx + 1.6, hy + 0.5, 1.2, 0.9, u.coat, 2.1);
seg(s, hx - 0.5, hy - 1, hx - 1.2, hy - 4, pick(u.coat, 2.2, hx, hy), 2.6); seg(s, hx + 0.4, hy - 1, hx + 0.2, hy - 3.8, pick(u.coat, 1.4, hx, hy), 2.5);
s.set(Math.round(hx + 0.6), Math.round(hy - 0.3), hex('#0e0a0a'), 3); s.set(Math.round(hx + 2.6), Math.round(hy + 0.3), hex('#141010'), 3);
} else {
const sit = state === 'idle', lp = !sit;
if (u.stub) seg(s, cx - 2.2, by + 2, cx - 3.6, by + 0.6, pick(u.coat, 1.6, cx, by), 0.3);
else for (let i = 0; i <= 8; i++) { const a = i / 8 * Math.PI * 1.2; s.set(Math.round(cx - 3 - Math.sin(a) * 3), Math.round(by + 2 - i * 0.9 + Math.cos(a) * 1.5), pick(u.coat, 1.6, i, 0), 0.3); }
ell(s, cx, by + 1, 2.6, sit ? 3.2 : 2.4, u.coat, 1, 2.4, 2.2, (x, y, nx) => (nx > 0.4 && y > by ? u.belly : null));
seg(s, cx - 1, by + 3, cx - 2 + (lp && f ? 2 : 0), gy, pick(u.coat, 1.4, cx, gy), 0.5); seg(s, cx + 1.5, by + 2.5, cx + 2 + (lp && !f ? 1.5 : 0), gy, pick(u.coat, 2, cx, gy), 2);
seg(s, cx + 2, by, cx + 3.5, by + (sit ? 2 + f : 3), pick(u.coat, 2, cx, by), 2.5);
const hx = cx + 1.2, hy = by - (sit ? 4 : 3); ell(s, hx, hy, 1.9, 1.7, u.coat, 2); ell(s, hx + 0.9, hy + 0.3, 1.1, 1.1, u.face, 2.5);
s.set(Math.round(hx + 1), Math.round(hy - 0.2), hex('#0e0a0a'), 3);
}
s.ax = cx; s.ay = gy; return s.outline(OUT);
}
function reptile(r, state, f) {
const W = r.len + 6, Hh = 10, s = new Sprite(W, Hh, 0, 0), gy = Hh - 2, cx = Math.round(W / 2);
if (state === 'lurk') {
for (let x = 2; x < W - 2; x++) if ((x + f) % 3) s.set(x, gy, hex('#c8dce6'), 1);
ell(s, cx + 2, gy - 0.6, 3.2, 0.9, r.coat, 2); ell(s, cx - 1, gy - 1.2, 1, 0.9, r.coat, 2.5); ell(s, cx + 0.6, gy - 1.2, 1, 0.9, r.coat, 2.5);
s.set(cx - 1, gy - 1.5, hex(r.eye || '#d8c040'), 3); s.set(cx + 1, gy - 1.5, hex(r.eye || '#d8c040'), 3);
s.ax = cx; s.ay = gy; return s.outline(OUT);
}
const by = gy - 1.5 - (r.h > 2 ? 0.5 : 0), len = r.len, wig = state !== 'idle' ? (f ? 1 : -1) : 0;
for (let i = 0; i < len * 0.45; i++) s.set(Math.round(cx - len * 0.2 - i), Math.round(by + Math.sin(i * 0.5 + wig) * (state === 'idle' ? 0.3 : 0.8)), pick(r.coat, 1.6, i, 0), 1);
ell(s, cx, by, len * 0.25, r.h / 2, r.coat, 1.5, 2.4, 2.2, r.belly ? (x, y) => (y + 0.5 > by + 0.4 ? r.belly : null) : undefined);
ell(s, cx + len * 0.27, by - 0.2, r.snout, r.h * 0.4, r.coat, 2);
for (const [lx, d] of [[cx - len * 0.15, 1], [cx + len * 0.12, -1]]) { seg(s, lx, by + 0.5, lx + wig * d, gy, pick(r.coat, 1.2, lx, gy), 0.5); seg(s, lx + 1, by + 0.5, lx + 1 - wig * d, gy, pick(r.coat, 2, lx, gy), 2.2); }
if (r.ridge) for (let x = Math.round(cx - len * 0.2); x < cx + len * 0.15; x += 2) s.set(x, Math.round(by - r.h / 2 - 0.5), pick(r.coat, 0.6, x, 0), 2.5);
if (r.marks) r.marks(s, cx, by, len, state, f);
s.set(Math.round(cx + len * 0.27), Math.round(by - r.h * 0.3), hex(r.eye || '#d8c040'), 3);
s.ax = cx; s.ay = gy; return s.outline(OUT);
}
function seal(c, state, f) {
const s = new Sprite(20, 10, 0, 0), gy = 8, cx = 10;
ell(s, cx, gy + 0.5, 8, 2.2, R(['#3a3a3e', '#56565c', '#76767c', '#96969c']), 0.2);
ell(s, cx, gy - 2, 5.5, 1.8, c.coat, 1, 2.4, 2.2, (x, y) => (y + 0.5 > gy - 1.6 ? c.belly : null));
seg(s, cx - 5.5, gy - 2, cx - 7.5, gy - 3 + f, pick(c.coat, 1.6, cx, gy), 1);
const up = state === 'idle' && f === 0, hx = cx + 5.2, hy = gy - (up ? 4.2 : 2.6); ell(s, hx, hy, 1.7, 1.5, c.coat, 2);
s.set(Math.round(hx + 0.6), Math.round(hy - 0.4), hex('#0e0a0a'), 3);
s.ax = cx; s.ay = gy; return s.outline(OUT);
}
function whale(w, state, f) {
const s = new Sprite(34, 24, 0, 0), gy = 20, cx = 16, sea = hex('#dce8f0'), fog = R(['#b8c2cc', '#d8dee4', '#eef2f5', '#ffffff']);
for (let x = 3; x < 31; x++) if ((x + f * 2) % 4) s.set(x, gy + (x % 7 === 0 ? 1 : 0), sea, 0.5);
if (state === 'tail') {
const top = gy - (f ? 9 : 5); seg(s, cx, gy, cx - 0.5, top + 1, pick(w.coat, 2, cx, gy), 1); seg(s, cx + 1, gy, cx + 0.5, top + 1, pick(w.coat, 1.4, cx, gy), 1);
tri(s, [cx - 0.5, top + 1.5], [cx - 6, top - 1], [cx - 5, top + 1.5], w.coat, 2); tri(s, [cx + 0.5, top + 1.5], [cx + 6.5, top - 1], [cx + 5.5, top + 1.5], w.belly, 2);
if (f) for (let i = 0; i < 4; i++) s.set(cx - 5 + i * 3.5, top + 3 + (i % 2) * 2, sea, 3);
} else if (state === 'breach') {
if (!f) { for (let i = 0; i <= 6; i++) { const t = i / 6; ell(s, cx - 4 + t * 7, gy - t * 14, 2.6 - t * 0.6, 2.4 - t * 0.5, w.coat, 1 + t, 2.4, 2.2, (x, y, nx) => (nx > 0.2 ? w.belly : null)); }
seg(s, cx, gy - 7, cx + 6, gy - 4, pick(w.belly, 3, cx, gy), 3); seg(s, cx, gy - 6, cx + 5, gy - 3, pick(w.belly, 2, cx, gy), 3); }
else { ell(s, cx, gy - 5, 7, 5, fog, 2, 2.6, 1.6); ell(s, cx - 3, gy - 9, 3, 3, fog, 2.5, 2.8, 1.2); ell(s, cx + 4, gy - 8, 3, 3.5, fog, 2.5, 2.8, 1.2); ell(s, cx, gy - 1, 9, 1.4, fog, 1, 2.2); }
} else {
ell(s, cx, gy - 0.4, 7, 1.6, w.coat, 1); s.set(cx - 3, gy - 2, pick(w.coat, 1.2, cx, gy), 2); s.set(cx - 4, gy - 2, pick(w.coat, 2, cx, gy), 2);
s.ax = cx; s.ay = gy; s.outline(OUT);
const H = f ? 6 : 10, dr = f ? 2.5 : 0;
for (let i = 0; i < 160; i++) { const t = Math.sqrt(G.hash(i, 1, 7)), y = gy - 2 - t * H - (f ? 4 : 0), half = 0.5 + t * t * (f ? 3.4 : 3), x = cx + 4.5 + dr * t + (G.hash(i, 2, 7) * 2 - 1) * half;
if (f && G.hash(i, 3, 7) > 0.7) continue; s.set(Math.round(x), Math.round(y), pick(fog, 2.2 + t * 1.4 + (G.hash(i, 4, 7) - 0.5), i, 0), 4); }
return s;
}
s.ax = cx; s.ay = gy; return s.outline(OUT);
}
function insect(k, state, f) {
const s = new Sprite(12, 12, 6, 6), c = k.colours.map(hex);
if (k.kind === 'butterfly') { const open = f % 2 === 0; if (open) { s.set(4, 5, c[0]); s.set(4, 6, c[0]); s.set(3, 5, c[1]); s.set(7, 5, c[0]); s.set(7, 6, c[0]); s.set(8, 5, c[1]); } else { s.set(5, 4, c[0]); s.set(6, 4, c[0]); } s.set(5, 6, c[2] || OUT); s.set(6, 6, c[2] || OUT); }
else if (k.kind === 'bee') { s.set(5, 6, c[0]); s.set(6, 6, c[1]); s.set(5 + (f % 2), 5, hex('#e8eef2')); }
else if (k.kind === 'dragonfly') { for (let x = 3; x <= 8; x++) s.set(x, 6, c[0]); s.set(9, 6, c[1]); const w = f % 2 ? 5 : 7; s.set(6, w, hex('#d8e8f0')); s.set(7, w, hex('#d8e8f0')); s.set(6, 12 - w, hex('#c8dce8')); }
else if (k.kind === 'moth') { s.set(5, 6, c[0]); s.set(6, 6, c[0]); s.set(4 + (f % 2), 5, c[1]); s.set(7 - (f % 2), 5, c[1]); }
else if (k.kind === 'swarm') for (let i = 0; i < 14; i++) { const x = Math.round(6 + (h2(i, f, 3) - 0.5) * 9), y = Math.round(6 + (h2(i, f, 7) - 0.5) * 8); s.set(x, y, c[i % c.length]); }
return s;
}
const C = {
black: R(['#0c0c10', '#1a1a20', '#2a2a32', '#3c3c46']), white: R(['#9a9ca4', '#c8cad0', '#e8e8ec', '#fafafa']), grey: R(['#4a4c54', '#6e7078', '#9496a0', '#b8bac2']),
brown: R(['#3a2618', '#5a3c26', '#7c5638', '#9c7450']), tan: R(['#6a5034', '#8e6e4a', '#b48e64', '#d4b088']), rust: R(['#5a2410', '#8a3a1a', '#b85a28', '#d87c3c']),
cream: R(['#9a8e78', '#c2b69e', '#e2d8c2', '#f4eee0']), green: R(['#14301c', '#1e4a2a', '#2e6a3a', '#4a8a50']), sand: R(['#7a6440', '#a08658', '#c4a874', '#e0c894']),
};
const SPECIES = {
oystercatcher: { label: 'Oystercatcher', where: ['links', 'coastal'], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'shore', group: 'flock', kind: 'bird',
b: { len: 8.5, h: 3.4, head: 1.5, beak: [3.5, '#e8601c'], legs: [2.2, '#d89aa0'], back: C.black, belly: C.white, headC: C.black, wing: C.black, tip: C.white, span: 11, eye: '#c02020', backDip: -0.6 } },
jackdaw: { label: 'Jackdaw', where: ['links', 'parkland', 'heath'], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'ground', group: 'flock', kind: 'bird',
b: { len: 7, h: 3.6, head: 1.6, beak: [1.5, '#141418'], legs: [2.2, '#141418'], back: C.black, headC: C.grey, wing: C.black, span: 10, eye: '#d8dce0' } },
crow: { label: 'Crow', where: ['links', 'parkland', 'heath', 'any'], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'ground', group: 'solo', kind: 'bird',
b: { len: 7, h: 4.5, head: 1.8, beak: [2, '#141418'], legs: [3, '#141418'], back: C.black, wing: C.black, span: 12 } },
skylark: { label: 'Skylark', where: ['links', 'heath'], when: ['dawn', 'day'], wet: false, habitat: 'air', group: 'solo', kind: 'bird',
b: { len: 4, h: 2.6, head: 1.2, beak: [1, '#7a6a50'], legs: [2, '#9a8060'], back: C.brown, belly: C.cream, wing: C.brown, span: 7,
marks: (s, cx, by, hx, hy) => s.set(Math.round(hx - 0.5), Math.round(hy - 1.4), C.brown[1]) } },
curlew: { label: 'Curlew', where: ['links', 'coastal'], when: ['dawn', 'dusk'], wet: true, habitat: 'shore', group: 'solo', kind: 'bird',
b: { len: 7, h: 4, head: 1.4, beak: [5, '#3a2a20', 1.6], legs: [4, '#5a6a70'], neck: [1.5, 60], back: C.tan, belly: C.cream, wing: C.tan, span: 12,
marks: (s, cx, by) => { for (let x = cx - 2; x <= cx + 2; x += 2) s.set(x, Math.round(by - 1), C.brown[0], 2.5); } } },
goose: { label: 'Canada goose', where: ['parkland'], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'ground', group: 'flock', kind: 'bird',
b: { len: 10, h: 6, head: 1.7, beak: [2, '#141418'], legs: [3, '#2a2a30'], neck: [5, 65], neckC: C.black, back: C.brown, belly: C.cream, headC: C.black, wing: C.brown, span: 18, feed: 'graze',
marks: (s, cx, by, hx, hy) => { s.set(Math.round(hx + 0.4), Math.round(hy + 0.6), C.white[2], 3); s.set(Math.round(hx - 0.4), Math.round(hy + 0.6), C.white[2], 3); } } },
mallard: { label: 'Mallard', where: ['parkland', 'heath'], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'water', group: 'pair', kind: 'bird',
b: { len: 7, h: 4, head: 1.6, beak: [2, '#d8b030'], legs: [2, '#e08030'], neck: [1, 70], back: C.grey, headC: C.green, wing: C.grey, span: 12, water: true,
marks: (s, cx, by) => { s.set(cx + 2, Math.round(by), C.brown[2], 2.5); s.set(cx + 3, Math.round(by - 1), C.white[3], 2.5); } } },
swan: { label: 'Mute swan', where: ['parkland'], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'water', group: 'pair', kind: 'bird',
b: { len: 12, h: 6, head: 1.7, beak: [2, '#e06a1c'], legs: [2, '#2a2a30'], neck: [6, 80], back: C.white, wing: C.white, span: 22, water: true } },
heron: { label: 'Grey heron', where: ['parkland', 'heath', 'links'], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'shore', group: 'solo', kind: 'bird',
b: { len: 8, h: 5, head: 1.4, beak: [4, '#d8b030'], legs: [7, '#9a8a6a'], neck: [6, 75], neckC: C.white, back: C.grey, belly: C.white, headC: C.white, wing: C.grey, tip: C.black, span: 22,
marks: (s, cx, by, hx, hy) => seg(s, hx - 1.5, hy - 0.8, hx - 3.5, hy - 0.2, C.black[1], 3) } },
pheasant: { label: 'Pheasant', where: ['heath', 'parkland'], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'rough', group: 'solo', kind: 'bird',
b: { len: 7, h: 4.5, head: 1.5, beak: [1, '#d8c890'], legs: [3, '#8a7a60'], neck: [2, 60], neckC: C.green, back: C.rust, headC: C.green, wing: C.rust, tail: [7, -2], tailC: C.tan, span: 12,
marks: (s, cx, by, hx, hy) => { s.set(Math.round(hx + 0.4), Math.round(hy), hex('#d0202a'), 4); s.set(Math.round(hx - 0.8), Math.round(hy + 1.4), C.white[3], 3); } } },
gannet: { label: 'Gannet', where: ['coastal', 'links'], when: ['day'], wet: true, habitat: 'air', group: 'flock', kind: 'bird',
b: { len: 8, h: 3.5, head: 1.5, beak: [2.5, '#b8c0c8'], legs: [2, '#3a3a40'], back: C.white, headC: R(['#a08a50', '#c8b070', '#e0cc90', '#f0e0b0']), wing: C.white, tip: C.black, span: 18 } },
hawk: { label: 'Hawk', where: ['desert', 'heath', 'warm'], when: ['day'], wet: false, habitat: 'air', group: 'solo', kind: 'bird',
b: { len: 8, h: 4, head: 1.6, beak: [1.5, '#2a2a30'], legs: [3, '#d8b030'], back: C.brown, belly: C.cream, wing: C.brown, tip: R(['#2a1a10', '#3a2618', '#4a3220', '#5a3c26']), span: 20, tail: [2, 0] } },
roadrunner: { label: 'Roadrunner', where: ['desert'], when: ['dawn', 'day'], wet: false, habitat: 'ground', group: 'solo', kind: 'bird',
b: { len: 7, h: 3.5, head: 1.5, beak: [2.5, '#2a2a30'], legs: [4, '#5a6a70'], neck: [2, 50], back: C.tan, belly: C.cream, wing: C.tan, tail: [6, -3], tailC: C.brown, span: 10,
marks: (s, cx, by, hx, hy) => { s.set(Math.round(hx - 0.6), Math.round(hy - 1.6), C.brown[0], 3); s.set(Math.round(hx - 1), Math.round(hy - 2.2), C.brown[0], 3); } } },
quail: { label: "Gambel's quail", where: ['desert'], when: ['dawn', 'day'], wet: false, habitat: 'ground', group: 'flock', kind: 'bird', covey: [5, 8], line: true,
b: { len: 5.5, h: 3.6, head: 1.5, beak: [0.8, '#2a2a30'], legs: [1.6, '#6a5a50'], back: C.grey, belly: C.cream, wing: C.grey, tail: [1.5, 0.5], span: 9,
marks: (s, cx, by, hx, hy) => { const X = Math.round, k = C.black[0];
s.set(X(hx), X(hy - 1.2), C.rust[1], 3); s.set(X(hx - 0.9), X(hy - 1), C.rust[1], 3);
s.set(X(hx + 0.9), X(hy + 0.6), k, 3.5); s.set(X(hx + 0.2), X(hy + 1.1), k, 3.5);
s.set(X(hx + 0.2), X(hy - 2.2), k, 4); s.set(X(hx + 0.8), X(hy - 3), k, 4); s.set(X(hx + 1.5), X(hy - 3.1), k, 4);
s.set(X(cx - 1.5), X(by + 0.2), C.rust[1], 2.6); s.set(X(cx), X(by + 0.4), C.rust[1], 2.6);
s.set(X(cx - 2.5), X(by + 0.6), C.cream[3], 2.7); s.set(X(cx - 0.8), X(by + 0.9), C.cream[3], 2.7); s.set(X(cx + 0.8), X(by + 0.8), C.cream[3], 2.7); } } },
egret: { label: 'Egret', where: ['warm', 'parkland'], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'shore', group: 'solo', kind: 'bird',
b: { len: 6, h: 4, head: 1.2, beak: [3.5, '#e0c030'], legs: [6, '#2a2a30'], neck: [6, 78], neckC: C.white, back: C.white, wing: C.white, span: 18 } },
ibis: { label: 'White ibis', where: ['warm'], when: ['day', 'dusk'], wet: true, habitat: 'ground', group: 'flock', kind: 'bird',
b: { len: 7, h: 4.5, head: 1.4, beak: [4.5, '#141418', 1.8], legs: [4, '#2a2a30'], neck: [3, 55], neckC: C.black, back: C.white, headC: C.black, wing: C.white, tip: C.black, span: 16 } },
rabbit: { label: 'Rabbit', where: ['links', 'heath', 'parkland'], when: ['dawn', 'dusk'], wet: false, habitat: 'rough', group: 'pair', kind: 'rabbit',
r: { coat: C.brown, belly: C.tan, tail: C.white } },
squirrel: { label: 'Grey squirrel', where: ['parkland'], when: ['dawn', 'day'], wet: false, habitat: 'tree', group: 'solo', kind: 'rabbit',
r: { coat: C.grey, belly: C.cream, tail: C.grey, bushTail: C.grey, ear: 1.4 } },
fox: { label: 'Fox', where: ['heath', 'parkland', 'links'], when: ['dawn', 'dusk'], wet: false, habitat: 'rough', group: 'solo', kind: 'quad',
q: { len: 9, h: 4, legs: 3, head: 1.8, snout: 1.6, ears: [2, 'point'], tail: [5, 'bush'], coat: C.rust, belly: C.cream, legC: C.black, tailTip: C.white } },
deer: { label: 'Fallow deer', where: ['parkland', 'heath'], when: ['dawn', 'dusk'], wet: true, habitat: 'rough', group: 'flock', kind: 'quad',
q: { len: 10, h: 5, legs: 7, head: 1.7, snout: 1.4, neck: 4, ears: [2.2, 'point'], tail: [2, 'up'], coat: C.tan, belly: C.cream, tailC: C.white,
marks: (s, cx, by) => { for (let x = cx - 3; x <= cx + 3; x += 2) s.set(x, Math.round(by - 1), C.cream[3], 2.5); } } },
coyote: { label: 'Coyote', where: ['desert'], when: ['dawn', 'dusk'], wet: false, habitat: 'rough', group: 'solo', kind: 'quad',
q: { len: 10, h: 4.5, legs: 4, head: 1.9, snout: 1.8, ears: [2.2, 'point'], tail: [5, 'bush'], coat: R(['#5a5040', '#7e725c', '#a09478', '#c0b496']), belly: C.cream } },
javelina: { label: 'Javelina', where: ['desert'], when: ['dawn', 'dusk'], wet: false, habitat: 'rough', group: 'flock', kind: 'quad',
q: { len: 9, h: 5, legs: 2.5, head: 2.3, snout: 2, ears: [1.4, 'point'], tail: [1.2, 'puff'], coat: R(['#2a2826', '#403c36', '#58534a', '#726c60']),
snoutC: R(['#1e1c1a', '#2e2a26', '#3e3a34', '#504a42']), legC: C.black, nose: '#1a1414',
marks: (s, cx, by) => { const X = Math.round, x0 = cx + 9 / 2 - 1.8;
for (let y = by - 2.4; y <= by + 1; y += 0.7) s.set(X(x0 + (y - by) * 0.35), X(y), C.cream[2], 2.5);
for (let x = cx - 3; x <= cx + 2; x++) s.set(x, X(by - 2.8), C.black[1], 2.6); } } },
dog: { label: 'Dog (with a walker)', where: ['links', 'parkland', 'heath', 'coastal'], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'ground', group: 'solo', kind: 'quad',
q: { len: 8, h: 4, legs: 3, head: 1.9, snout: 1.4, ears: [2, 'flop'], tail: [3, 'up'], coat: C.black } },
lizard: { label: 'Lizard', where: ['desert', 'warm'], when: ['day'], wet: false, habitat: 'ground', group: 'solo', kind: 'reptile',
r: { len: 9, h: 1.8, snout: 1.3, coat: R(['#4a4a2a', '#6e6a3c', '#948e52', '#b4ac6c']), eye: '#141010' } },
alligator: { label: 'Alligator', where: ['warm'], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'water', group: 'solo', kind: 'reptile',
r: { len: 22, h: 3, snout: 3, coat: R(['#1a2014', '#2a3420', '#3c482c', '#505c3a']), belly: R(['#6a6a4a', '#8a8a62', '#a8a67c', '#c4c296']), ridge: true } },
monkey: { label: 'Monkey', where: ['warm'], when: ['day'], wet: false, habitat: 'tree', group: 'flock', kind: 'upright',
u: { kind: 'monkey', h: 8, legs: 2, coat: R(['#4a3c2c', '#6a5640', '#8c7456', '#ac9470']), belly: R(['#8a7a62', '#ac9c80', '#ccbc9e', '#e0d4b8']), face: R(['#8a6a5a', '#b08a76', '#d0a890', '#e8c4aa']) } },
kangaroo: { label: 'Kangaroo', where: ['warm'], when: ['dawn', 'dusk'], wet: false, habitat: 'rough', group: 'flock', kind: 'upright',
u: { kind: 'roo', h: 12, legs: 2, coat: R(['#5a3a28', '#7e5638', '#a2764e', '#c49868']), belly: R(['#9a8268', '#bca286', '#d8c2a4', '#ecdcc2']) } },
seal: { label: 'Seal', where: ['coastal', 'links'], when: ['day'], wet: true, habitat: 'shore', group: 'pair', kind: 'seal',
c: { coat: R(['#2a2c32', '#44464e', '#62646c', '#80828a']), belly: R(['#5a5c62', '#7a7c84', '#9a9ca4', '#b8bac2']) } },
butterfly: { label: 'Butterfly', where: ['any'], when: ['day'], wet: false, habitat: 'air', group: 'solo', kind: 'insect', k: { kind: 'butterfly', colours: ['#e8a030', '#2a1a10', '#2a1a10'] } },
bee: { label: 'Bee', where: ['any'], when: ['day'], wet: false, habitat: 'air', group: 'solo', kind: 'insect', k: { kind: 'bee', colours: ['#e8b820', '#1a1410'] } },
dragonfly: { label: 'Dragonfly', where: ['parkland', 'heath', 'warm'], when: ['day'], wet: false, habitat: 'water', group: 'solo', kind: 'insect', k: { kind: 'dragonfly', colours: ['#2a7ab8', '#1a3a5a'] } },
midges: { label: 'Midges', where: ['links', 'heath', 'parkland'], when: ['dusk'], wet: true, habitat: 'air', group: 'swarm', kind: 'insect', k: { kind: 'swarm', colours: ['#2a2620', '#3a342c', '#4a4238'] } },
moth: { label: 'Moth', where: ['any'], when: ['dusk'], wet: false, habitat: 'air', group: 'solo', kind: 'insect', k: { kind: 'moth', colours: ['#c8bca0', '#a89c80'] } },
gull: { label: 'Herring gull', where: [], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'ground', group: 'solo', kind: 'bird',
b: { len: 8.5, h: 4, head: 1.7, beak: [2.2, '#e8c428'], legs: [2.4, '#e0a89a'], back: R(['#6e747e', '#929aa4', '#b6bcc6', '#d4d8de']), belly: C.white, headC: C.white,
wing: R(['#6e747e', '#929aa4', '#b6bcc6', '#d4d8de']), tip: C.black, span: 22, eye: '#a89a50',
marks: (s, cx, by, hx, hy) => s.set(Math.round(hx + 1.7 * 0.8 + 1.6), Math.round(hy + 0.2) + 1, hex('#d03020'), 3.5) } },
hare: { label: 'Brown hare', where: [], when: ['dawn', 'day', 'dusk'], wet: false, habitat: 'rough', group: 'solo', kind: 'rabbit',
r: { coat: R(['#4a3220', '#6e4c30', '#946a44', '#b88c5e']), belly: C.cream, tail: R(['#1a1a20', '#2a2a32', '#e8e8ec', '#fafafa']), ear: 4.6, long: 2, earTip: hex('#141016') } },
lapwing: { label: 'Lapwing', where: [], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'rough', group: 'pair', kind: 'bird',
b: { len: 6.5, h: 3.4, head: 1.5, beak: [1.2, '#141418'], legs: [2.6, '#c87a78'], back: R(['#14281a', '#1e3c24', '#2c5232', '#426a44']), belly: C.white, headC: C.white,
wing: C.black, tip: C.white, span: 15, backDip: 0.4,
marks: (s, cx, by, hx, hy) => { const X = Math.round, k = hex('#0e0e12'); s.set(X(hx), X(hy - 1), k, 3); s.set(X(hx - 0.8), X(hy - 1), k, 3); s.set(X(hx + 0.6), X(hy - 0.6), k, 3);
seg(s, hx - 0.8, hy - 1.6, hx - 2.8, hy - 3.6, k, 3.2);
for (let x = X(cx + 1.2); x <= X(cx + 3.2); x++) s.set(x, X(by - 0.4), k, 2.8); } } },
sheep: { label: 'Sheep', where: [], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'rough', group: 'flock', kind: 'quad',
q: { len: 10, h: 6, legs: 2.6, head: 1.6, snout: 1.2, ears: [1.4, 'flop'], tail: [1.4, 'puff'], coat: R(['#8a8478', '#b4ae9e', '#d6d0c0', '#eeeadc']),
headC: C.black, snoutC: C.black, legC: C.black, earC: C.black, nose: '#2a2a30', eye: '#c8b060',
marks: (s, cx, by) => { for (let i = 0; i < 12; i++) s.set(Math.round(cx - 3.6 + (i * 7 % 9) * 0.85), Math.round(by - 1.8 + (i * 3 % 5) * 0.8), hex(i % 2 ? '#c2bcac' : '#f6f2e6'), 2.6); } } },
nene: { label: 'Nēnē (Hawaiian goose)', where: [], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'ground', group: 'pair', kind: 'bird',
b: { len: 9, h: 5.4, head: 1.6, beak: [1.6, '#141418'], legs: [3, '#2a2a30'], neck: [4.5, 70], neckC: R(['#8a7a5a', '#b0a07a', '#d0c29a', '#e6dab8']),
back: R(['#463a2c', '#665642', '#88785e', '#a8987c']), belly: C.cream, headC: C.black, wing: R(['#463a2c', '#665642', '#88785e', '#a8987c']), span: 16, feed: 'graze',
marks: (s, cx, by, hx, hy) => { for (let x = cx - 3; x <= cx + 2; x += 2) s.set(x, Math.round(by - 0.6), hex('#e0d4b4'), 2.6);
s.set(Math.round(hx - 0.4), Math.round(hy + 0.6), hex('#d8c48a'), 3); } } },
myna: { label: 'Common myna', where: [], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'ground', group: 'flock', kind: 'bird',
b: { len: 5.5, h: 3.4, head: 1.5, beak: [1.2, '#e8c020'], legs: [2, '#e8c020'], back: R(['#3a2818', '#5a4028', '#7a5a3a', '#987450']), headC: C.black,
wing: R(['#3a2818', '#5a4028', '#7a5a3a', '#987450']), tip: C.white, span: 9, tail: [1.6, 0.3], tailC: C.black,
marks: (s, cx, by, hx, hy) => { s.set(Math.round(hx + 0.8), Math.round(hy), hex('#f0c828'), 4.5); s.set(Math.round(hx + 0.4), Math.round(hy + 0.6), hex('#f0c828'), 4.5);
s.set(Math.round(cx - 1), Math.round(by - 0.6), C.white[3], 2.6); } } },
kolea: { label: 'Kōlea (Pacific golden plover)', where: [], when: ['day'], wet: true, habitat: 'ground', group: 'solo', kind: 'bird',
b: { len: 5.5, h: 3.4, head: 1.4, beak: [1.2, '#141418'], legs: [2.6, '#3a3a40'], back: R(['#4a3a1c', '#7a6030', '#a8884a', '#d0b064']), belly: C.cream,
wing: R(['#4a3a1c', '#7a6030', '#a8884a', '#d0b064']), tip: C.grey, span: 12, backDip: 0.3,
marks: (s, cx, by, hx, hy) => { for (let x = cx - 2; x <= cx + 2; x += 2) s.set(x, Math.round(by - 1), hex('#ecd070'), 2.6);
s.set(Math.round(hx - 0.4), Math.round(hy - 0.8), C.cream[3], 3); } } },
mongoose: { label: 'Mongoose', where: [], when: ['dawn', 'day', 'dusk'], wet: false, habitat: 'rough', group: 'solo', kind: 'quad',
q: { len: 9, h: 2.8, legs: 1.6, head: 1.3, snout: 1.4, ears: [0.7, 'point'], tail: [7, 'long'], coat: R(['#3e3424', '#5e5038', '#806e50', '#a08c68']),
marks: (s, cx, by) => { for (let x = cx - 4; x <= cx + 3; x += 2) s.set(x, Math.round(by - 0.6 - (x & 2 ? 0.5 : 0)), hex('#b8a47c'), 2.6); } } },
gecko: { label: 'Gecko', where: [], when: ['day'], wet: false, habitat: 'ground', group: 'solo', kind: 'reptile',
r: { len: 7, h: 1.6, snout: 1, coat: R(['#1a5a1c', '#2a8a2a', '#48b038', '#78d050']), belly: R(['#5a8a3a', '#84b05a', '#a8cc7a', '#c8e49a']), eye: '#141010',
marks: (s, cx, by) => { s.set(cx - 1, Math.round(by - 0.8), hex('#d83020'), 2.6); s.set(cx + 1, Math.round(by - 0.8), hex('#d83020'), 2.6); s.set(cx, Math.round(by - 0.4), hex('#e85a28'), 2.6); } } },
whale: { label: 'Humpback whale', where: [], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'sea', group: 'solo', kind: 'whale',
w: { coat: R(['#14181e', '#242a32', '#363e48', '#4a5460']), belly: R(['#8a9098', '#b0b6be', '#d0d4da', '#eceef0']) } },
wagtail: { label: 'Japanese wagtail', where: [], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'shore', group: 'pair', kind: 'bird',
b: { len: 6, h: 3, head: 1.4, beak: [1.2, '#141418'], legs: [2.4, '#2a2a30'], back: C.black, belly: C.white, headC: C.black, wing: C.black, tip: C.white, span: 11, tail: [2.6, 0.2], tailC: C.black,
marks: (s, cx, by, hx, hy) => { const X = Math.round, w = C.white[3]; s.set(X(hx), X(hy - 0.8), w, 3); s.set(X(hx + 0.8), X(hy - 0.6), w, 3);
s.set(X(hx + 0.6), X(hy + 0.8), w, 3); for (let x = X(cx - 2); x <= X(cx); x++) s.set(x, X(by - 0.2), w, 2.6); } } },
bulbul: { label: 'Brown-eared bulbul', where: [], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'ground', group: 'flock', kind: 'bird',
b: { len: 6.5, h: 3.4, head: 1.5, beak: [1.4, '#1a1a20'], legs: [2, '#2a2a30'], back: R(['#3e4048', '#5a5c66', '#7a7c86', '#9a9ca6']), belly: R(['#5a5a62', '#7c7c84', '#9a9aa2', '#b8b8c0']),
headC: R(['#3e4048', '#5a5c66', '#7a7c86', '#9a9ca6']), wing: R(['#3e3a36', '#5a544c', '#7a7266', '#9a9080']), span: 12, tail: [2.6, 0.25], tailC: R(['#3e3a36', '#5a544c', '#7a7266', '#9a9080']),
marks: (s, cx, by, hx, hy) => { const X = Math.round, k = hex('#8a4a2a'); s.set(X(hx - 0.2), X(hy + 0.4), k, 3.2); s.set(X(hx - 0.8), X(hy + 0.4), k, 3.2);
for (let x = X(cx); x <= X(cx + 2); x += 2) s.set(x, X(by + 0.8), hex('#d8d8de'), 2.6); } } },
macaque: { label: 'Japanese macaque', where: [], when: ['day'], wet: true, habitat: 'tree', group: 'flock', kind: 'upright',
u: { kind: 'monkey', h: 8, legs: 2, stub: true, coat: R(['#4e4238', '#6e6052', '#90806e', '#b0a08a']), belly: R(['#7e7466', '#9e9482', '#bcb2a0', '#d6ccba']), face: R(['#7a2a22', '#a83a2e', '#cc5040', '#e2705c']) } },
sika: { label: 'Sika deer', where: [], when: ['dawn', 'dusk'], wet: true, habitat: 'rough', group: 'flock', kind: 'quad',
q: { len: 9.5, h: 5, legs: 6.5, head: 1.6, snout: 1.3, neck: 4, ears: [2, 'point'], tail: [1.6, 'up'], coat: R(['#3e2c20', '#5a4030', '#7a5842', '#987258']), belly: C.cream, tailC: C.white,
marks: (s, cx, by) => { for (let x = cx - 3; x <= cx + 2; x += 3) s.set(x, Math.round(by - 1.2), hex('#b89a78'), 2.5); } } },
akatombo: { label: 'Red dragonfly', where: [], when: ['day'], wet: false, habitat: 'water', group: 'solo', kind: 'insect', k: { kind: 'dragonfly', colours: ['#d0381e', '#7a1e10'] } },
galah: { label: 'Galah', where: [], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'ground', group: 'flock', kind: 'bird', covey: [4, 9],
b: { len: 7, h: 4, head: 1.7, beak: [1.2, '#d8d0c4'], legs: [2, '#6a6a70'], back: R(['#6a6a72', '#8a8a92', '#a8a8b0', '#c4c4cc']), belly: R(['#a8405a', '#c85874', '#e07890', '#f0a0b4']),
headC: R(['#b04a64', '#cc6680', '#e48ca2', '#f4b4c6']), wing: R(['#5a5a62', '#7a7a82', '#9a9aa2', '#b8b8c0']), span: 15, tail: [2.4, 0.3], tailC: R(['#4a4a52', '#626270', '#7e7e8a', '#9a9aa6']),
marks: (s, cx, by, hx, hy) => { const X = Math.round, p = hex('#f8dce4'); s.set(X(hx - 0.6), X(hy - 1.2), p, 4); s.set(X(hx + 0.2), X(hy - 1.4), p, 4); s.set(X(hx - 1.2), X(hy - 0.8), p, 4); } } },
magpie: { label: 'Australian magpie', where: [], when: ['dawn', 'day', 'dusk'], wet: true, habitat: 'ground', group: 'pair', kind: 'bird',
b: { len: 8, h: 4.2, head: 1.8, beak: [2, '#c8c4bc'], legs: [3, '#1a1a1e'], back: C.black, belly: C.black, headC: C.black, wing: C.black, tip: C.white, span: 17, tail: [2.6, 0.2], tailC: C.black,
marks: (s, cx, by, hx, hy) => { const X = Math.round, w = C.white[3]; for (let x = X(hx - 2.2); x <= X(hx - 0.6); x++) s.set(x, X(hy + 1), w, 3.2);
for (let x = X(cx - 2); x <= X(cx + 1); x++) s.set(x, X(by - 1), w, 2.8); s.set(X(cx - 4), X(by), w, 2.6); } } },
fairywren: { label: 'Fairy-wren', where: [], when: ['dawn', 'day'], wet: false, habitat: 'rough', group: 'flock', kind: 'bird',
b: { len: 4, h: 2.6, head: 1.2, beak: [0.8, '#1a1a20'], legs: [1.6, '#4a3a30'], back: R(['#4a3a2a', '#6a5440', '#8c7258', '#ac9070']), belly: C.cream, headC: R(['#0e3a7a', '#1a5aa8', '#3a86d8', '#70b4f0']),
wing: R(['#4a3a2a', '#6a5440', '#8c7258', '#ac9070']), span: 8, tail: [3.4, -1.6], tailC: R(['#0e2a5a', '#1a3e7a', '#2a5a9e', '#4a7cc0']), backDip: 0.2,
marks: (s, cx, by, hx, hy) => { const X = Math.round, k = hex('#101018'); s.set(X(hx + 0.4), X(hy + 1), k, 3.2); s.set(X(hx - 0.4), X(hy + 1.1), k, 3.2);
s.set(X(cx + 1), X(by - 1.2), hex('#3a86d8'), 2.6); } } },
};
const STATES = { bird: ['idle', 'move', 'flee'], quad: ['idle', 'move', 'flee'], rabbit: ['idle', 'move', 'flee'], upright: ['idle', 'move', 'flee'], reptile: ['idle', 'move'], seal: ['idle'], insect: ['move'], whale: ['spout', 'tail', 'breach'] };
const ONLY = { skylark: ['idle', 'flee'], gannet: ['flee', 'dive'], hawk: ['flee'], alligator: ['idle', 'move', 'lurk'], nene: ['idle', 'move'], sheep: ['idle', 'move'], dog: ['idle', 'move', 'flee', 'sit'] };
for (const id in SPECIES) SPECIES[id].states = (ONLY[id] || STATES[SPECIES[id].kind]).slice();
const DOGS = { black: C.black, golden: R(['#7a5420', '#a8782e', '#d0a048', '#e8c070']), brown: C.brown, white: C.white, collie: C.black };
const MS = { idle: 420, move: 150, flee: 90, dive: 80, lurk: 600, sit: 600, spout: 700, tail: 650, breach: 320 };
const NFR = { idle: 2, move: 2, flee: 2, dive: 1, lurk: 2, sit: 1 };
const cache = new Map();
function frames(id, state = 'idle', opts = {}) {
const sp = SPECIES[id]; if (!sp) return [];
const key = id + '|' + state + '|' + (opts.coat || ''); if (cache.has(key)) return cache.get(key);
const n = sp.kind === 'insect' ? (sp.k.kind === 'swarm' ? 3 : 2) : NFR[state] || 2, out = [];
for (let f = 0; f < n; f++) {
if (sp.kind === 'bird') out.push(bird(sp.b, state, f));
else if (sp.kind === 'quad') { const q = id === 'dog' && opts.coat ? { ...sp.q, coat: DOGS[opts.coat] || sp.q.coat, belly: opts.coat === 'collie' ? C.white : undefined } : sp.q; out.push(quad(q, state, f)); }
else if (sp.kind === 'rabbit') out.push(rabbit(sp.r, state, f));
else if (sp.kind === 'upright') out.push(upright(sp.u, state, f));
else if (sp.kind === 'reptile') out.push(reptile(sp.r, state, f));
else if (sp.kind === 'seal') out.push(seal(sp.c, state, f));
else if (sp.kind === 'whale') out.push(whale(sp.w, state, f));
else out.push(insect(sp.k, state, f));
}
cache.set(key, out); return out;
}
const pickFor = ({ course = 'links', time = 'day', sky = 'dry' } = {}) => Object.keys(SPECIES).filter(id => { const sp = SPECIES[id];
return (sp.where.includes(course) || sp.where.includes('any')) && sp.when.includes(time) && (sky !== 'rain' || sp.wet); });
const AT = {
twinburns: ['oystercatcher', 'curlew', 'jackdaw', 'crow', 'heron', 'rabbit', 'fox', 'gull', 'hare', 'lapwing', 'sheep'],
kahiko: ['egret', 'myna', 'nene', 'kolea', 'mongoose', 'gecko'],
hinoki: ['heron', 'crow', 'wagtail', 'bulbul', 'macaque', 'sika', 'fox'],
redgum: ['galah', 'magpie', 'fairywren', 'kangaroo', 'hawk', 'lizard'],
hollin: ['deer', 'rabbit', 'fox', 'pheasant', 'skylark', 'jackdaw', 'crow', 'hawk', 'squirrel', 'heron'],
};
const SEA = { kahiko: { id: 'whale', holes: [1, 3, 11, 14, 18], seq: ['spout', 'spout', 'tail'], breach: 1 / 6, every: [20, 40], far: true } };
const BEHAVE = {
gull: { react: 'fly', near: 8, nosy: 15, holes: [1, 17, 18], spot: 'keep', note: 'by the clubhouse; never takes the ball' },
hare: { react: 'run', run: 12, near: 10, zigzag: true, holes: [12, 13, 14, 15, 16], spot: 'keep', note: 'sits up in the dunes and fescue; faster than the rabbit' },
lapwing: { react: 'fly', near: 10, holes: [3, 4, 5, 7, 10], spot: 'keep', note: 'pairs by the burns; a tumbling, calling flight' },
sheep: { react: 'look', near: 30, holes: [8, 9], spot: 'ob', note: 'in a field past the fence, seen through the pines; lifts its head at a shot, then grazes' },
nene: { react: 'walk', run: 1.5, near: 6, holes: [1, 2, 6, 10, 12, 14, 18], spot: 'keep', give: true, note: 'tame; crosses fairways in pairs; the caddie says to wait if one is within 10 yd of the ball' },
myna: { react: 'fly', near: 5, nosy: 12, spot: 'keep', note: 'bold, on tees and greens edges; hops up to a stopped ball, off at the last moment' },
kolea: { react: 'fly', near: 20, low: true, holes: [1, 3, 6, 10, 12, 14], spot: 'keep', note: 'one to a fairway edge; runs, stops, runs; flies off low' },
mongoose: { react: 'run', run: 9, near: 8, pause: 0.6, holes: [4, 5, 8, 9, 13, 15, 16, 17], spot: 'keep', note: 'out of the gullies at dawn and dusk; stops for a look, then goes' },
gecko: { react: 'step', run: 2, near: 3, holes: [5, 8, 13, 16, 17], spot: 'keep', note: 'on the lava outcrops and walls' },
whale: { react: 'none', note: 'G.Fauna.SEA only: a backdrop on the sea, never in range' },
wagtail: { react: 'fly', near: 6, holes: [2, 3, 6, 8, 11, 13], spot: 'keep', note: 'pairs on the creek banks and by the bridges; bobs its tail; off in a short, dipping flight' },
bulbul: { react: 'fly', near: 8, holes: [9, 15, 16, 18], spot: 'keep', note: 'a noisy few at the wood edge; up into the trees at a shot' },
macaque: { react: 'run', run: 6, near: 12, pause: 0.8, holes: [4, 5, 14, 16, 17], spot: 'keep', note: 'a small troop on the terraces by the wood; sits and watches, lopes back to the trees if a ball comes near; never takes the ball' },
sika: { react: 'run', run: 10, near: 25, holes: [1, 5, 9, 17], spot: 'keep', note: 'a few at the wood edge at dawn and dusk; heads up at a shot, then bound off' },
akatombo: { react: 'none', holes: [3, 8, 11, 12], note: 'red dragonflies over the pond, the creeks and the rough in the autumn sun; they drift, never set off' },
galah: { react: 'fly', near: 10, holes: [1, 6, 10, 11, 18], spot: 'keep', note: 'a pink-and-grey flock grazing the fairway edges under the gums; up all at once, wheeling and screeching, and back down further on' },
magpie: { react: 'step', run: 2, near: 5, nosy: 10, holes: [2, 5, 8, 12, 14, 17], spot: 'keep', note: 'a pair walking the fairway, bold; strolls up to a stopped ball, steps off as a golfer comes, never takes it' },
fairywren: { react: 'fly', near: 4, low: true, holes: [8, 9, 13, 15, 18], spot: 'keep', note: 'a few in the heath tongues by the fairway; tails cocked, hopping; flit low into the heath' },
kangaroo: { react: 'run', run: 12, near: 15, pause: 0.8, holes: [4, 9, 13, 15, 17], spot: 'keep', note: 'a mob at the heath edge at dawn and dusk; heads up for a look, then bounds off into the heath' },
};
G.Fauna = { SPECIES, frames, MS, pick: pickFor, DOGS: Object.keys(DOGS), AT, SEA, BEHAVE };
const FXC = { turf: R(['#2a4a1c', '#3e6a28', '#58883a', '#78a450']), soil: R(['#3a2418', '#5a3a24', '#7a5434']), sand: C.sand, water: R(['#8ab0c8', '#b8d4e4', '#e0eef6', '#ffffff']),
dust: R(['#8a7a62', '#a8987c', '#c4b698']), breath: R(['#d8dce0', '#eef0f2', '#ffffff']), rain: R(['#8a9cb0', '#aabccc', '#c8d6e2']), fog: R(['#c8ccd2', '#dadde2', '#eceef2']) };
function burst(s, ox, oy, n, t, seed, spread, height, rmp, size = 1, fade = 0) {
for (let i = 0; i < n; i++) { const a = h2(i, seed, 1), v = 0.4 + h2(i, seed, 2) * 0.6, dir = (a - 0.5) * spread, x = ox + Math.sin(dir) * v * height * t * 1.6, y = oy - (Math.cos(dir) * v * height * t * 2 - height * 1.5 * t * t);
if (fade && h2(i, seed, 3) < t * fade) continue; if (y > oy + 0.5) continue;
for (let k = 0; k < size; k++) s.set(Math.round(x) + (k % 2), Math.round(y) - (k >> 1), pick(rmp, 1 + h2(i, seed, 4) * (rmp.length - 1.2), i, k), 1); }
}
function ring(s, cx, cy, rx, col, dots = 1) { for (let a = 0; a < Math.PI * 2; a += 0.25 / Math.max(1, rx)) if (dots === 1 || Math.round(a * 10) % dots) s.set(Math.round(cx + Math.cos(a) * rx), Math.round(cy + Math.sin(a) * rx * 0.45), col, 0.5); }
function puff(s, cx, cy, r, rmp, density, seed) { for (let y = Math.floor(cy - r); y <= cy + r; y++) for (let x = Math.floor(cx - r * 1.3); x <= cx + r * 1.3; x++) {
const d = Math.hypot((x + 0.5 - cx) / 1.3, y + 0.5 - cy) / r; if (d > 1) continue; if (h2(x, y, seed) > density * (1.1 - d * 0.6)) continue; s.set(x, y, pick(rmp, (1 - d) * (rmp.length - 1) + 0.3, x, y), 1); } }
const EFFECTS = {
divot: { label: 'Divot', ms: 70, loop: false, anchor: 'the strike point; the turf flies toward +x (flip for the other way)', n: 5,
draw: (s, f) => { const t = (f + 1) / 5; burst(s, 6, 13, 24, t, 11, 1.3, 11, FXC.turf, 1, f > 2 ? 0.6 : 0); if (f < 2) burst(s, 6, 13, 8, t, 12, 0.8, 6, FXC.soil);
const x = 6 + t * 13, y = 13 - (t * 12 - t * t * 10); for (const [dx, dy] of [[0, 0], [1, 0], [2, 0], [0, -1], [1, -1], [2, -1]]) s.set(Math.round(x + dx), Math.round(y + dy), dy ? FXC.turf[dx === 1 ? 3 : 2] : FXC.soil[dx === 1 ? 2 : 1], 2); } },
sandSplash: { label: 'Sand splash', ms: 70, loop: false, anchor: 'where the club enters the sand', n: 6,
draw: (s, f) => { const t = (f + 1) / 6; burst(s, 12, 17, 46, t, 21, 1.6, 13, FXC.sand, 2, f > 3 ? 0.8 : 0); if (f < 3) puff(s, 12, 15 - f, 2 + f * 1.5, FXC.sand, 0.5 - f * 0.1, 5 + f); } },
waterSplash: { label: 'Water splash', ms: 80, loop: false, anchor: 'where the ball meets the water', n: 6,
draw: (s, f) => { const t = (f + 1) / 6; if (f < 4) burst(s, 12, 16, 26, t, 31, 1.0, 11, FXC.water, 1, 0.5); ring(s, 12, 16, 1.5 + f * 1.6, FXC.water[f < 3 ? 2 : 1], f > 3 ? 2 : 1); if (f > 1) ring(s, 12, 16, f * 0.9, FXC.water[0], 3); } },
dustPuff: { label: 'Dust puff', ms: 90, loop: false, anchor: 'where the ball lands on a dry fairway', n: 4,
draw: (s, f) => puff(s, 8 + f * 0.6, 10 - f * 0.7, 1.5 + f * 1.2, FXC.dust, 0.75 - f * 0.17, 41 + f) },
dewSpray: { label: 'Dew spray', ms: 90, loop: false, anchor: 'where the ball runs through a wet green', n: 3,
draw: (s, f) => { for (let i = 0; i < 7; i++) { const x = 4 + i * 1.4 + f, y = 8 - h2(i, 3, 1) * (2 + f) + f; if (h2(i, f, 9) < 0.75 - f * 0.15) s.set(Math.round(x), Math.round(y), FXC.water[3 - (i % 2)], 1); } } },
breath: { label: 'Breath on a cold morning', ms: 160, loop: false, anchor: "the golfer's mouth; it drifts downwind (+x)", n: 4,
draw: (s, f) => puff(s, 3 + f * 1.4, 6 - f * 0.4, 0.9 + f * 0.7, FXC.breath, 0.85 - f * 0.2, 61 + f) },
rainStreak: { label: 'Rain streak', ms: 60, loop: true, anchor: 'the top of the streak; scatter many, move them down and downwind', n: 2,
draw: (s, f) => { for (let i = 0; i < 4; i++) s.set(2 + Math.round(i * 0.4) + f, 1 + i, FXC.rain[i === 3 ? 2 : 1], 1); } },
puddleSplash: { label: 'Puddle splash', ms: 80, loop: false, anchor: 'where a drop lands', n: 3,
draw: (s, f) => { ring(s, 6, 7, 1 + f * 1.3, FXC.rain[2 - Math.min(2, f)]); if (f === 0) { s.set(5, 5, FXC.rain[2]); s.set(7, 4, FXC.rain[2]); } } },
haar: { label: 'Haar (sea fog) wisp', ms: 400, loop: true, anchor: 'its middle; drift it slowly onshore, many layered', n: 2,
draw: (s, f) => { for (let y = 0; y < 12; y++) for (let x = 0; x < 44; x++) { const d = Math.hypot((x - 22 - f) / 22, (y - 6) / 6); if (d > 1) continue; if (h2(x >> 1, y, 77 + f) > (1 - d) * 0.8) continue; s.set(x, y, pick(FXC.fog, (1 - d) * 2.2, x, y), 1); } } },
sandDrift: { label: 'Blown sand', ms: 70, loop: true, anchor: 'a bunker lip; it streams downwind (+x)', n: 3,
draw: (s, f) => { for (let i = 0; i < 12; i++) { const x = (i * 5 + f * 4) % 20, y = 6 + Math.round((h2(i, 1, 2) - 0.5) * 4); s.set(x, y, FXC.sand[1 + (i % 3)], 1); if (i % 3 === 0) s.set(x + 1, y, FXC.sand[2], 1); } } },
leaf: { label: 'Falling leaf', ms: 140, loop: true, anchor: 'the leaf; drift it down and downwind', n: 4,
draw: (s, f) => { const L = R(['#6a3a10', '#a85a18', '#d8882a']), pts = [[[2, 3], [3, 3]], [[2, 2], [3, 3]], [[2, 3], [2, 2]], [[3, 2], [2, 3]]][f]; pts.forEach(([x, y], i) => s.set(x, y, L[1 + i], 1)); } },
};
const SIZES = { divot: [24, 16, 6, 14], sandSplash: [26, 20, 12, 17], waterSplash: [26, 20, 12, 16], dustPuff: [16, 14, 8, 10], dewSpray: [14, 12, 4, 8], breath: [12, 10, 2, 6],
rainStreak: [6, 6, 2, 1], puddleSplash: [12, 10, 6, 7], haar: [46, 12, 23, 6], sandDrift: [22, 12, 0, 6], leaf: [6, 6, 2, 3] };
const fxCache = new Map();
function fxFrames(id) {
const e = EFFECTS[id]; if (!e) return []; if (fxCache.has(id)) return fxCache.get(id);
const [w, h, ax, ay] = SIZES[id], out = [];
for (let f = 0; f < e.n; f++) { const s = new Sprite(w, h, ax, ay); e.draw(s, f); out.push(s); }
fxCache.set(id, out); return out;
}
const PUB = {}; for (const id in EFFECTS) PUB[id] = { label: EFFECTS[id].label, ms: EFFECTS[id].ms, loop: EFFECTS[id].loop, anchor: EFFECTS[id].anchor, frames: EFFECTS[id].n };
G.FX = { EFFECTS: PUB, frames: fxFrames };
const KITC = { post: R(['#14261a', '#1e3a26', '#2c5034', '#3e6a46']), steel: R(['#4c4f57', '#7d828b', '#b5bac2', '#e6e9ec']), wheel: R(['#141418', '#26262c', '#3a3a42']) };
function ballWasher() {
const s = new Sprite(10, 18, 5, 17);
for (let y = 6; y <= 17; y++) { s.set(4, y, KITC.post[2], 1); s.set(5, y, KITC.post[1], 1); }
ell(s, 5, 4.5, 3.4, 2.6, KITC.post, 2); seg(s, 5, 1, 5, 3, KITC.steel[2], 3); seg(s, 3, 0.5, 7, 0.5, KITC.steel[3], 3);
s.set(3, 4, hex('#e8e4d8'), 3);
return s.outline(OUT);
}
function bin() { const s = new Sprite(8, 11, 4, 10); ell(s, 4, 5.5, 2.8, 4.6, KITC.post, 1); for (let x = 1; x <= 6; x++) s.set(x, 1, KITC.post[3], 2); return s.outline(OUT); }
function bagOn(s, x0, y0, x1, y1, bagHex, trimHex) { const B = G.Look.rampFrom(bagHex || '#203059'), T = G.Look.rampFrom(trimHex || '#bb9a55');
for (let i = 0; i <= 10; i++) { const t = i / 10, x = x0 + (x1 - x0) * t, y = y0 + (y1 - y0) * t; ell(s, x, y, 2.1, 2.1, i > 8 ? T : B, 1 + t); }
for (const [dx, c] of [[-0.8, '#b8322e'], [0.6, '#2f6b4a'], [0, '#c9b98e']]) seg(s, x1 + dx, y1 - 1, x1 + dx * 1.6, y1 - 3.5, hex(c), 3); }
function trolley(bagHex, trimHex) { const s = new Sprite(18, 22, 9, 21);
seg(s, 4, 19, 15, 3, KITC.steel[1], 0.5); seg(s, 15, 3, 17, 1, KITC.steel[2], 0.5);
bagOn(s, 6, 17, 12, 6, bagHex, trimHex);
for (const [x, z] of [[4, 0.2], [8, 2.5]]) { ell(s, x, 19.5, 1.8, 1.8, KITC.wheel, z); s.set(x, 19, KITC.steel[2], z + 1); }
return s.outline(OUT); }
function bagStand(bagHex, trimHex) { const s = new Sprite(16, 22, 8, 21);
seg(s, 9, 9, 13, 21, KITC.steel[1], 0.4); seg(s, 9, 9, 11, 21, KITC.steel[2], 0.6);
bagOn(s, 6, 20, 9, 6, bagHex, trimHex); return s.outline(OUT); }
const BAGPX = ['.....qqq.......', '....qERRq......', '....qERRqggg...', '....qERrqLGGg..', '....qWWYqLGGg..', '....qERrgLGgo..',
'....qERrgWYYo..', '.....qRryLGgo..', '.....qRWWyGo...', '....kqrWYyTk...', '....kCCccTtk...', '....kccccTtk...',
'....ohmmTbo....', '....ohmmTtoS...', '...ohmmbTtoS...', '...ohmmbTtosS..', '...ohmmbTto.S..', '...ohmmbTto.S..',
'..ohmmmTtdo.sS.', '..ohmmmTtdo..S.', '..okkkkkko...S.', '..ohmmmbdo...S.', '.ohmmmbdo....sS', '.ohmmmbdo.....S',
'.obmmbbdo.....s', '..oooooo.......'];
function standBag(bagHex, trimHex) { const B = G.Look.rampFrom(bagHex || '#6b5a3e'), T = G.Look.rampFrom(trimHex || '#d8cfba'), s = new Sprite(15, 26, 6, 23);
const P = { o: OUT, d: B[1], b: B[2], m: B[3], h: B[4], k: T[0], t: T[1], T: T[2], c: T[3], C: T[4] };
for (const [k, h] of Object.entries({ q: '#4a1514', r: '#8c2623', R: '#b8322e', E: '#d9584c', g: '#173b28', G: '#2f6b4a', L: '#4f9168', y: '#6b6046', Y: '#c9b98e', W: '#ece0bd', s: '#34373c', S: '#70767e' })) P[k] = hex(h);
BAGPX.forEach((r, y) => { for (let x = 0; x < r.length; x++) if (P[r[x]]) s.set(x, y, P[r[x]], 1); });
return s; }
const CUPC = { gold: R(['#5a3c0c', '#8e6418', '#c08e2a', '#e6be52', '#f8e49a']), plinth: R(['#1e1410', '#4a3424']), cloth: R(['#b8bcc2', '#d6d9de', '#eef0f2', '#ffffff']), leg: R(['#2a1c12', '#3e2a1c']) };
const cupOn = (s, cx, by, z = 2) => { const air = G.Rig.cup((x, y, c) => s.set(x, y, c, z + 1), cx, by, CUPC.gold, CUPC.plinth).map(([x, y]) => y * s.w + x).filter(k => !s.px[k]);
s.outline(OUT); for (const k of air) s.px[k] = null; return s; };
function trophy() { return cupOn(new Sprite(17, 15, 8, 14), 8, 13); }
function trophyTable() { const s = new Sprite(24, 28, 12, 27);
for (const x of [4, 19]) for (let y = 20; y <= 27; y++) s.set(x, y, CUPC.leg[x < 12 ? 1 : 0], 0);
for (let y = 14; y <= 21; y++) for (let x = 2; x <= 21; x++) { const top = y <= 15, fold = (x + (y > 18 ? 1 : 0)) % 4 === 0; s.set(x, y, CUPC.cloth[top ? 3 : fold ? 0 : x < 12 ? 2 : 1], 1); }
return cupOn(s, 11, 14, 3); }
G.Kit = { ballWasher, bin, trolley, bagStand, standBag, trophy, trophyTable };
const React = (() => {
const Rig = G.Rig; if (!Rig) return null;
const V = Rig.V, UP = 4.5, LO = 4.0;
const ik = (S, T, pole) => {
const d = V.sub(T, S), L = Math.min(Math.hypot(...d), UP + LO - 0.05), n = V.norm(d);
const x = (UP * UP - LO * LO + L * L) / (2 * L), h = Math.sqrt(Math.max(0, UP * UP - x * x)), pp = V.norm(V.sub(pole, V.mul(n, V.dot(pole, n))));
return [V.add(V.add(S, V.mul(n, x)), V.mul(pp, h)), V.add(S, V.mul(n, L))];
};
const base = {}; for (const k in Rig.poses.watch) base[k] = Rig.poses.watch[k].slice();
const make = o => {
const p = {}; for (const k in base) p[k] = (o.set && o.set[k]) || base[k].slice();
if (o.set) for (const k in o.set) if (!(k in p)) p[k] = o.set[k];
if (o.L) [p.elL, p.handL] = ik(p.shL, o.L[0], o.L[1]);
if (o.R) [p.elR, p.handR] = ik(p.shR, o.R[0], o.R[1]);
if (o.face) p.face = V.norm(o.face);
return p;
};
const crouch = (k, hipZ = -2.2) => ({ hipL: [2.3, 15.2 - k * 3.6, hipZ], hipR: [-2.3, 15.2 - k * 3.6, hipZ], kneeL: [2.1, 8.4 - k * 1.8, 2.2 * k + 0.3], kneeR: [-2.1, 8.4 - k * 1.8, 2.2 * k + 0.3],
chest: [0, 22.2 - k * 4.4, 1.6 * k], shL: [3.4, 23.2 - k * 4.6, 1.9 * k], shR: [-3.4, 23.2 - k * 4.6, 1.9 * k], neck: [0, 24.8 - k * 5.2, 2.9 * k + 0.2], head: [0, 27.4 - k * 5.8, 3.8 * k + 0.4] });
const duck = (k) => { const set = crouch(k), hy = set.head[1] + 2.4, hz = set.head[2] + 0.4;
return make({ set, L: [[1.6, hy, hz], [1, 0.4, 0.2]], R: [[-1.6, hy, hz], [-1, 0.4, 0.2]], face: [0, -0.75, 0.66] }); };
const poses = {
duck: duck(1),
duckLow: duck(1.25),
flinch: make({ set: { hipL: [2.3, 14.4, -0.6], hipR: [-2.3, 14.4, -0.6], kneeL: [2.0, 8.0, 1.0], kneeR: [-2.0, 8.0, 1.0], chest: [0, 21.4, -1.0], shL: [3.5, 22.4, -1.1], shR: [-3.5, 22.4, -1.1], neck: [0, 24.0, -0.9], head: [0, 26.6, -0.7] },
L: [[1.3, 25.6, 2.6], [1, -0.6, 0.1]], R: [[-1.5, 25.0, 2.8], [-1, -0.6, 0.1]], face: [0, -0.1, 1] }),
flinchBack: make({ set: { ankleR: [-2.2, 1.1, -2.6], toeR: [-2.4, 0.5, -0.2], kneeR: [-2.0, 8.2, -1.4], hipL: [2.3, 14.8, -1.0], hipR: [-2.3, 14.8, -1.4], chest: [0, 21.8, -1.8], shL: [3.5, 22.8, -1.9], shR: [-3.5, 22.8, -1.9], neck: [0, 24.4, -1.8], head: [0, 27.0, -1.7] },
L: [[1.6, 25.8, 1.8], [1, -0.6, 0.1]], R: [[-1.8, 25.2, 2.0], [-1, -0.6, 0.1]], face: [0, 0.05, 1] }),
lookUp: make({ L: [[3.2, 18.6, 2.4], [1, -0.5, 0]], R: [[-3.4, 18.4, 2.2], [-1, -0.5, 0]], face: [0, 0.15, 1] }),
};
const shield = (name, h0, h1, top) => { const b = poses[name], set = {}; for (const k of ['hipL', 'hipR', 'kneeL', 'kneeR', 'ankleL', 'ankleR', 'toeL', 'toeR', 'chest', 'shL', 'shR', 'neck', 'head']) if (b[k]) set[k] = b[k];
return { ...make({ set, L: [h0, [1, -0.6, 0.2]], R: [h1, [-1, -0.6, 0.2]], face: b.face }), umb: top }; };
Object.assign(poses, {
'duck+umb': shield('duck', [0.5, 17.4, 4.4], [-0.5, 16.4, 4.0], [0, 23.2, 8.4]),
'duckLow+umb': shield('duckLow', [0.5, 16.0, 4.8], [-0.5, 15.0, 4.4], [0, 21.6, 8.8]),
'flinch+umb': shield('flinch', [0.5, 21.4, 2.6], [-0.5, 20.4, 2.4], [0, 28.4, 6.6]),
'flinchBack+umb': shield('flinchBack', [0.5, 21.8, 1.8], [-0.5, 20.8, 1.6], [0, 29.0, 5.4]),
'lookUp+umb': make({ face: [0, 0.15, 1] }),
});
const sq = (k, hipY, kneeZ) => ({ hipL: [2.3, hipY, -1.2 - k], hipR: [-2.3, hipY, -1.2 - k], kneeL: [2.4, 8.4 - k * 0.6, kneeZ], kneeR: [-2.4, 8.4 - k * 0.6, kneeZ] });
const club = (_, head) => ({ club: head });
const mirror = p => { const o = {}; for (const k in p) { const m = k.endsWith('L') ? k.slice(0, -1) + 'R' : k.endsWith('R') ? k.slice(0, -1) + 'L' : k, v = p[k];
o[m] = Array.isArray(v[0]) ? v.map(q => [-q[0], q[1], q[2]]) : Array.isArray(v) ? [-v[0], v[1], v[2]] : v; } return o; };
const UPV = { shL: [4.3, 25.6, -0.2], shR: [-4.3, 25.6, -0.2] };
const golf = {
handsHead: make({ L: [[1.5, 29.9, 0.8], [1, 0.4, -0.2]], R: [[-1.5, 29.9, 0.8], [-1, 0.4, -0.2]], face: [0, -0.05, 1] }),
lipCrouch: make({ set: { ...crouch(0.55, -1.6) }, L: [[2.2, 9.4, 2.9], [1, 0, -0.2]], R: [[-2.2, 9.4, 2.9], [-1, 0, -0.2]], face: [0, -0.5, 0.87] }),
armsUp: make({ set: UPV, L: [[10.4, 31.5, 0.8], [1, -0.6, 0]], R: [[-10.4, 31.5, 0.8], [-1, -0.6, 0]], face: [0, 0.35, 0.94] }),
armsUp2: make({ set: UPV, L: [[9.7, 32.2, 0.8], [1, -0.6, 0]], R: [[-9.7, 32.2, 0.8], [-1, -0.6, 0]], face: [0, 0.35, 0.94] }),
armsWide: make({ set: { chest: [0, 22.5, -0.2], shL: [3.7, 23.8, -0.2], shR: [-3.7, 23.8, -0.2], neck: [0, 25.2, 0], head: [0, 27.8, 0.1] },
L: [[9.0, 32.2, 0.6], [1, -0.2, -0.3]], R: [[-9.0, 32.2, 0.6], [-1, -0.2, -0.3]], face: [0, 0.3, 0.95] }),
point: make({ R: [[-5.6, 25.4, 6.4], [-1, -0.3, 0]], L: [[3.4, 16.4, 1.6], [1, 0, -0.3]], face: [0, 0.02, 1] }),
fistUp: make({ set: { shL: [3.9, 24.6, -0.2], shR: [-3.9, 24.6, -0.2] }, R: [[-8.4, 28.6, 1.6], [-1, -1, 0]], L: [[3.4, 16.4, 1.6], [1, 0, -0.3]], face: [0, 0.12, 1] }),
fistDown: make({ set: { chest: [0, 21.8, 0.5], shL: [3.5, 22.8, 0.5], shR: [-3.5, 22.6, 0.6], neck: [0, 24.4, 0.8], head: [0, 27.0, 1.1] },
R: [[-3.0, 18.6, 3.8], [-0.3, -1, 0.2]], L: [[3.4, 16.2, 1.8], [1, 0, -0.3]], face: [0, -0.1, 1] }),
slumpIn: make({ set: { chest: [0, 21.8, 0.3], shL: [3.4, 22.6, 0.4], shR: [-3.4, 22.6, 0.4], neck: [0, 24.2, 0.7], head: [0, 26.7, 1.0], ...club(0, [0.3, 0.6, 7.2]) },
L: [[0.5, 15.6, 4.6], [1, -0.4, 0]], R: [[-0.5, 15.0, 4.6], [-1, -0.4, 0]], face: [0, -0.45, 0.89] }),
slump: make({ set: { chest: [0, 20.7, 1.2], shL: [3.2, 21.0, 1.6], shR: [-3.2, 21.0, 1.6], neck: [0, 22.6, 2.3], head: [0, 24.9, 3.0], ...club(0, [0.3, 0.6, 6.8]) },
L: [[0.5, 15.0, 4.6], [1, -0.4, 0]], R: [[-0.5, 14.4, 4.6], [-1, -0.4, 0]], face: [0, -0.9, 0.44] }),
foreR: make({ R: [[-11.4, 25.4, 2.0], [0, -1, -0.2]], L: [[0.9, 26.4, 3.0], [1, -0.6, 0]], face: [-0.55, 0.15, 0.82] }),
foreR2: make({ R: [[-11.0, 27.2, 2.6], [0, -1, -0.2]], L: [[0.9, 26.4, 3.0], [1, -0.6, 0]], face: [-0.6, 0.2, 0.78] }),
thumbDown: make({ R: [[-2.0, 21.4, 4.8], [-1, -0.8, 0]], face: [0, -0.4, 0.92] }),
thumbUp: make({ R: [[-2.0, 21.8, 4.8], [-1, -0.8, 0]], face: [0, 0.06, 1] }),
shakeOut: make({ set: { chest: [0, 22.1, 0.4], shL: [3.5, 23.1, 0.4], shR: [-3.5, 23.0, 0.7], neck: [0, 24.7, 0.6], head: [0, 27.3, 0.8] }, R: [[-1.0, 20.4, 6.9], [-1, -0.8, 0]], face: [0, -0.05, 1] }),
shake1: make({ set: { chest: [0, 22.1, 0.4], shL: [3.5, 23.1, 0.4], shR: [-3.5, 23.0, 0.7], neck: [0, 24.7, 0.6], head: [0, 27.3, 0.8] }, R: [[-1.0, 21.0, 6.8], [-1, -0.8, 0]], face: [0, -0.05, 1] }),
shake2: make({ set: { chest: [0, 22.1, 0.4], shL: [3.5, 23.1, 0.4], shR: [-3.5, 23.0, 0.7], neck: [0, 24.7, 0.6], head: [0, 27.3, 0.8] }, R: [[-1.0, 19.8, 6.9], [-1, -0.8, 0]], face: [0, -0.05, 1] }),
hatReach: make({ R: [[-4.7, 30.6, 1.2], [-1, -0.5, 0]], face: [0, 0.02, 1] }),
hatUp: make({ R: [[-6.2, 30.2, 2.0], [-1, -0.2, 0]], face: [-0.2, 0.18, 0.96] }),
hatDown: make({ R: [[-2.2, 21.4, 4.2], [-1, -0.8, 0]], face: [0, -0.1, 1] }),
markBend: make({ set: { ...crouch(0.7, -2.0) }, R: [[-1.6, 8.6, 5.6], [-1, 0.2, 0]], L: [[2.2, 8.6, 3.0], [1, 0, -0.2]], face: [0, -0.7, 0.71] }),
markDown: make({ set: { ...sq(1, 5.4, 4.4), chest: [0, 10.6, 3.4], shL: [3.4, 10.2, 4.8], shR: [-3.4, 9.4, 5.2], neck: [0, 11.6, 6.6], head: [0, 13.2, 8.4] },
R: [[-1.4, 1.2, 9.4], [-1, 0.3, 0]], L: [[2.5, 8.2, 5.0], [1, 0.2, 0]], face: [0, -0.85, 0.53] }),
readBend: make({ set: { ...crouch(0.7, -2.0), ...club(0, [0.2, 0.6, 5.6]) }, L: [[0.5, 9.6, 4.6], [1, -0.4, 0]], R: [[-0.5, 9.2, 4.6], [-1, -0.4, 0]], face: [0, -0.45, 0.89] }),
read: make({ set: { ...sq(1, 5.6, 4.0), chest: [0, 11.8, 0.8], shL: [3.4, 12.5, 1.3], shR: [-3.4, 12.5, 1.3], neck: [0, 13.8, 2.3], head: [0, 16.0, 3.3], ...club(0, [0.2, 0.6, 6.0]) },
L: [[0.5, 9.4, 5.0], [1, -0.4, 0]], R: [[-0.5, 9.0, 5.0], [-1, -0.4, 0]], face: [0, -0.22, 0.97] }),
lean: make({ set: { hipL: [2.6, 15.4, 0], hipR: [-2.0, 14.7, 0.1], kneeR: [-1.5, 8.0, 1.3], ankleR: [-2.4, 1.1, 0.8], toeR: [-2.9, 0.5, 3.1], chest: [0.4, 22.2, 0], shL: [3.9, 23.3, 0], shR: [-3.1, 23.0, 0], neck: [0.3, 24.8, 0.2], head: [0.3, 27.4, 0.4],
bag: [[-7.4, 0.5, 2.2], [-6.6, 16.5, 0.2]] }, L: [[-2.4, 19.8, 3.4], [1, -0.6, 0.3]], R: [[2.8, 19.4, 3.2], [-1, -0.6, 0.3]], face: [0.1, -0.08, 1] }),
bagrest: make({ set: { hipL: [2.1, 15.0, 0], hipR: [-2.5, 15.4, 0], kneeL: [1.6, 8.1, 1.2], ankleL: [2.4, 1.1, 0.7], toeL: [2.8, 0.5, 3.0], chest: [-0.5, 22.1, 0], shL: [3.0, 23.3, 0], shR: [-4.0, 22.7, 0], neck: [-0.4, 24.7, 0.2], head: [-0.4, 27.3, 0.4],
bag: [[-7.4, 0.5, 2.2], [-6.6, 16.5, 0.2]] }, R: [[-5.5, 17.4, 0.9], [-1, 0, -0.3]], L: [[3.7, 15.6, 0.6], [1, 0, -0.4]], face: [-0.15, -0.1, 0.98] }),
shift: make({ set: { hipL: [2.0, 14.8, 0.1], hipR: [-2.6, 15.4, 0], kneeL: [1.6, 8.0, 1.3], ankleL: [2.4, 1.1, 0.8], toeL: [2.9, 0.5, 3.1], chest: [-0.4, 22.2, 0], shL: [3.1, 23.0, 0], shR: [-3.9, 23.3, 0], neck: [-0.3, 24.8, 0.2], head: [-0.3, 27.4, 0.4] },
L: [[4.1, 15.8, 0.4], [1, 0, -0.4]], R: [[-5.0, 16.0, 0.5], [-1, 0, -0.4]], face: [0, -0.1, 1] }),
lookL: make({ face: [0.62, -0.05, 0.78] }),
lookR: make({ face: [-0.62, -0.05, 0.78] }),
};
golf.foreL = mirror(golf.foreR); golf.foreL2 = mirror(golf.foreR2);
const UPJ = 3.0, up = q => [q[0], q[1] + UPJ, q[2]];
golf.jumpUp = make({ set: { hipL: [2.3, 15.0 + UPJ, 0], hipR: [-2.3, 15.0 + UPJ, 0], kneeL: [2.1, 9.6 + UPJ, 2.4], kneeR: [-2.1, 9.6 + UPJ, 2.4], ankleL: [2.0, 3.4 + UPJ, -0.6], ankleR: [-2.0, 3.4 + UPJ, -0.6],
toeL: [2.2, 2.6 + UPJ, 1.7], toeR: [-2.2, 2.6 + UPJ, 1.7], chest: up([0, 22.5, -0.2]), shL: up(UPV.shL), shR: up(UPV.shR), neck: up([0, 25.2, 0]), head: up([0, 27.8, 0.1]) },
L: [up([10.0, 31.6, 0.6]), [1, -0.6, 0]], R: [up([-10.0, 31.6, 0.6]), [-1, -0.6, 0]], face: [0, 0.35, 0.94] });
golf.jumpWide = make({ set: { hipL: golf.jumpUp.hipL, hipR: golf.jumpUp.hipR, kneeL: golf.jumpUp.kneeL, kneeR: golf.jumpUp.kneeR, ankleL: golf.jumpUp.ankleL, ankleR: golf.jumpUp.ankleR, toeL: golf.jumpUp.toeL, toeR: golf.jumpUp.toeR,
chest: up([0, 22.5, -0.2]), shL: up([3.7, 23.8, -0.2]), shR: up([-3.7, 23.8, -0.2]), neck: up([0, 25.2, 0]), head: up([0, 27.8, 0.1]) },
L: [up([8.6, 32.8, 0.6]), [1, -0.2, -0.3]], R: [up([-8.6, 32.8, 0.6]), [-1, -0.2, -0.3]], face: [0, 0.35, 0.94] });
const ST = Rig.poses.stand, sides = { L: [ST.handL, [1, 0, -0.2]], R: [ST.handR, [-1, 0, -0.2]] };
golf.strideMid = make({ set: { hipL: [2.3, 15.0, 0], hipR: [-2.3, 15.0, 0], kneeL: [1.9, 8.3, 0.9], ankleL: [2.0, 1.1, 0.2], toeL: [2.3, 0.5, 2.6], kneeR: [-1.9, 8.6, -0.1], ankleR: [-2.0, 2.2, -0.9], toeR: [-2.3, 0.9, 1.3] }, ...sides, face: [0, -0.05, 1] });
golf.strideL = make({ set: { hipL: [2.3, 14.7, 0.3], hipR: [-2.3, 14.7, -0.3], kneeL: [1.9, 8.2, 2.4], ankleL: [2.0, 1.4, 3.0], toeL: [2.2, 0.6, 5.3], kneeR: [-1.9, 8.0, -1.2], ankleR: [-2.0, 2.0, -3.2], toeR: [-2.2, 0.5, -1.2] },
L: [[4.3, 15.2, -2.2], [1, 0, -0.2]], R: [[-4.6, 15.6, 2.8], [-1, 0, -0.2]], face: [0, -0.05, 1] });
golf.strideR = mirror(golf.strideL);
const jogBody = (st, k) => ({ ...st, chest: [0, 22.0, 0.7], shL: [3.5, 23.0, 0.8], shR: [-3.5, 23.0, 0.8], neck: [0, 24.6, 1.1], head: [0, 27.2, 1.5],
hipL: [2.3, st.hipL ? st.hipL[1] + k : 15.0 + k, st.hipL ? st.hipL[2] : 0], hipR: [-2.3, st.hipR ? st.hipR[1] + k : 15.0 + k, st.hipR ? st.hipR[2] : 0] });
const strideSet = n => { const o = {}; for (const k of ['hipL', 'hipR', 'kneeL', 'kneeR', 'ankleL', 'ankleR', 'toeL', 'toeR']) o[k] = golf[n][k]; return o; };
golf.jogL = make({ set: jogBody(strideSet('strideL'), 0), L: [[3.6, 18.2, -1.4], [1, -0.6, -0.6]], R: [[-3.0, 19.6, 4.4], [-1, -0.6, -0.4]], face: [0, -0.02, 1] });
golf.jogMid = make({ set: jogBody(strideSet('strideMid'), 0.6), L: [[3.8, 18.6, 1.6], [1, -0.6, -0.6]], R: [[-3.8, 18.6, 1.6], [-1, -0.6, -0.6]], face: [0, -0.02, 1] });
golf.jogR = mirror(golf.jogL);
const PUSH = { L: [[2.2, 17.4, 5.6], [1, -0.4, -0.3]], R: [[-2.2, 17.4, 5.6], [-1, -0.4, -0.3]] };
const pushBody = st => ({ ...st, chest: [0, 22.1, 0.5], shL: [3.5, 23.1, 0.6], shR: [-3.5, 23.1, 0.6], neck: [0, 24.7, 0.8], head: [0, 27.3, 1.1] });
for (const n of ['L', 'Mid', 'R']) golf['push' + n] = make({ set: pushBody(strideSet('stride' + n)), ...PUSH, face: [0, -0.12, 1] });
golf.pushStand = make({ set: pushBody({}), ...PUSH, face: [0, -0.12, 1] });
golf.pushLookL = make({ set: pushBody({}), ...PUSH, face: [0.62, -0.08, 0.78] });
golf.pushLookR = make({ set: pushBody({}), ...PUSH, face: [-0.62, -0.08, 0.78] });
const SIDE = { L: [[5.0, 15.6, 1.4], [1, -0.4, -0.2]], R: [[-5.0, 15.6, 1.4], [-1, -0.4, -0.2]] };
golf.sideApart = make({ set: { hipL: [2.5, 14.6, 0], hipR: [-2.5, 14.6, 0], kneeL: [3.4, 8.0, 0.7], kneeR: [-3.4, 8.0, 0.7], ankleL: [4.4, 1.1, 0.1], ankleR: [-4.4, 1.1, 0.1], toeL: [4.8, 0.5, 2.5], toeR: [-4.8, 0.5, 2.5],
chest: [0, 21.7, 0.2], shL: [3.5, 22.7, 0.2], shR: [-3.5, 22.7, 0.2], neck: [0, 24.3, 0.4], head: [0, 26.9, 0.6] }, ...SIDE, face: [0, -0.1, 1] });
golf.sideTogether = make({ set: { hipL: [2.4, 15.0, 0], hipR: [-2.2, 15.2, 0], kneeL: [2.0, 8.3, 0.4], ankleL: [1.9, 1.1, 0], toeL: [2.2, 0.5, 2.4], kneeR: [-1.2, 8.8, 0.9], ankleR: [-0.6, 2.0, -0.4], toeR: [-0.8, 0.6, 1.9] },
...SIDE, face: [0, -0.1, 1] });
const COVER = [[0.6, 28.6, 3.4], [-1, 0.3, 0.2]], scatterBody = st => ({ ...st, chest: [0, 21.4, 1.6], shL: [3.5, 22.4, 1.7], shR: [-3.5, 22.4, 1.7], neck: [0, 23.9, 2.4], head: [0, 26.3, 3.0] });
golf.scatterL = make({ set: scatterBody(strideSet('strideL')), R: COVER, L: [[3.6, 18.0, -1.6], [1, -0.6, -0.6]], face: [0, -0.35, 0.94] });
golf.scatterR = make({ set: scatterBody(strideSet('strideR')), R: COVER, L: [[3.4, 19.2, 4.6], [1, -0.6, -0.4]], face: [0, -0.35, 0.94] });
golf.laugh = make({ set: { chest: [0, 22.1, -0.5], shL: [3.5, 23.0, -0.6], shR: [-3.5, 23.0, -0.6], neck: [0, 24.6, -0.6], head: [0, 27.2, -0.7] },
L: [[0.7, 20.4, 2.2], [1, -0.6, 0.2]], R: [[-4.3, 15.6, 1.4], [-1, 0, -0.2]], face: [0, 0.5, 0.87] });
golf.armsOut = make({ L: [[11.2, 22.4, 1.4], [0, -1, -0.3]], R: [[-11.2, 22.4, 1.4], [0, -1, -0.3]], face: [0, -0.05, 1] });
for (const n of ['L', 'Mid', 'R']) golf['stride' + n + '+umb'] = make({ set: strideSet('stride' + n), face: [0, -0.05, 1] });
const raking = (F, T, set, face) => { const at = t => V.add(F, V.mul(V.sub(T, F), t));
return { ...make({ set, R: [at(0.7), [-1, -0.2, -0.4]], L: [at(0.9), [1, -0.2, -0.4]], face }), rake: F }; };
golf.rakeOut = raking([-2.0, 0, 18.6], [2.4, 21.4, 2.4], { hipL: [2.3, 14.4, -1.2], hipR: [-2.3, 14.4, -1.2], kneeL: [2.0, 8.0, 1.6], kneeR: [-2.0, 8.0, 1.6],
chest: [0, 20.4, 3.0], shL: [3.4, 21.0, 3.6], shR: [-3.4, 21.0, 3.6], neck: [0, 22.4, 4.6], head: [0, 24.6, 5.8] }, [0, -0.6, 0.8]);
golf.rakeIn = raking([-2.0, 0, 11.4], [2.8, 22.0, 3.4], { hipL: [2.3, 14.8, -0.6], hipR: [-2.3, 14.8, -0.6], kneeL: [2.0, 8.2, 1.0], kneeR: [-2.0, 8.2, 1.0],
chest: [0, 21.6, 1.4], shL: [3.4, 22.5, 1.6], shR: [-3.4, 22.5, 1.6], neck: [0, 24.1, 2.2], head: [0, 26.6, 2.9] }, [0, -0.55, 0.84]);
const BAG = [[-7.4, 0.5, 2.2], [-6.6, 16.5, 0.2]];
const lean = (o, d) => { const q = {}; for (const k of ['chest', 'shL', 'shR', 'neck', 'head']) q[k] = V.add(base[k], V.mul(d, (base[k][1] - 15) / 12)); return { ...q, ...o }; };
const hoist = h => ({ shL: [4.4, 24.8, -0.4], shR: [-4.4, 24.8, -0.4], elL: [7.0, (h + 24.8) / 2, -0.7], elR: [-7.0, (h + 24.8) / 2, -0.7], handL: [5.7, h, -0.8], handR: [-5.7, h, -0.8] });
const fin = {
hugReach: make({ L: [[2.4, 21.6, 6.0], [1, 0.1, -0.3]], R: [[-2.4, 21.6, 6.0], [-1, 0.1, -0.3]], face: [0, -0.05, 1] }),
hug: make({ set: lean({}, [0.3, 0, 1.9]), L: [[-1.4, 21.0, 7.6], [1, 0.2, 0.4]], R: [[1.6, 22.0, 7.8], [-1, 0.2, 0.4]], face: [0.45, -0.15, 0.88] }),
hug2: make({ set: lean({}, [-0.3, 0, 2.0]), L: [[-1.2, 20.8, 7.7], [1, 0.2, 0.4]], R: [[1.8, 21.8, 7.9], [-1, 0.2, 0.4]], face: [0.4, -0.2, 0.89] }),
present: make({ L: [[2.0, 13.4, 4.2], [1, -0.4, -0.4]], R: [[-2.0, 13.4, 4.2], [-1, -0.4, -0.4]], face: [0, -0.05, 1] }),
presentOut: make({ set: lean({}, [0, 0, 0.6]), L: [[1.6, 15.4, 5.6], [1, -0.4, 0]], R: [[-1.6, 15.4, 5.6], [-1, -0.4, 0]], face: [0, -0.1, 1] }),
receive: make({ set: lean({}, [0, 0, 0.5]), L: [[1.4, 19.4, 6.8], [1, -0.4, 0]], R: [[-1.4, 19.4, 6.8], [-1, -0.4, 0]], face: [0, -0.1, 1] }),
take: make({ L: [[2.0, 13.8, 4.4], [1, -0.4, -0.4]], R: [[-2.0, 13.8, 4.4], [-1, -0.4, -0.4]], face: [0, 0, 1] }),
lift: { ...make({ set: { ...lean({}, [0, 0, -0.5]), ...UPV }, face: [0, 0.4, 0.92] }), ...hoist(37.8) },
liftHigh: { ...make({ set: { ...lean({ hipL: [2.3, 15.6, 0], hipR: [-2.3, 15.6, 0] }, [0, 0.4, -0.6]), ...UPV }, face: [0, 0.45, 0.9] }), ...hoist(39.6) },
hold: make({ L: [[5.7, 15.6, 5.0], [1, -0.4, -0.4]], R: [[-5.7, 15.6, 5.0], [-1, -0.4, -0.4]], face: [0, 0.02, 1] }),
flagReach: make({ set: { bag: BAG }, R: [[-3.9, 18.6, 4.6], [-1, -0.4, 0]], L: [[-3.2, 22.4, 4.6], [1, -0.6, 0]], face: [0, -0.2, 0.98] }),
flagPull: make({ set: { bag: BAG }, R: [[-4.2, 21.4, 4.6], [-1, -0.4, 0]], L: [[-3.5, 25.0, 4.0], [1, -0.6, 0]], face: [0, 0.2, 0.98] }),
flagFold: make({ set: { bag: BAG }, L: [[0.9, 20.2, 4.2], [1, -0.5, 0]], R: [[-0.9, 20.2, 4.2], [-1, -0.5, 0]], face: [0, -0.4, 0.92] }),
flagOffer: make({ set: { ...lean({}, [0, 0, 0.5]), bag: BAG }, L: [[0.9, 20.2, 6.8], [1, -0.5, 0]], R: [[-0.9, 20.2, 6.8], [-1, -0.5, 0]], face: [0, -0.1, 1] }),
flagTake: make({ L: [[0.9, 20.2, 5.4], [1, -0.5, 0]], R: [[-0.9, 20.2, 5.4], [-1, -0.5, 0]], face: [0, -0.15, 1] }),
flagShow: make({ L: [[4.8, 24.6, 3.4], [1, -0.4, 0]], R: [[-4.8, 24.6, 3.4], [-1, -0.4, 0]], face: [0, 0.1, 1] }),
};
Object.assign(golf, fin);
const hab = o => { const p = make(o); if (o.held) { const h = o.held.at || p.handR, d = V.norm(o.held.dir); p.grip = V.sub(h, V.mul(d, o.held.back || 0)); p.club = V.add(p.grip, V.mul(d, o.held.len || 13)); } return p; };
const trunk = (dx, dy, dz, tl = 0) => ({ chest: [dx, 22.2 + dy, dz], shL: [3.5 + dx, 23.2 + dy + tl, dz], shR: [-3.5 + dx, 23.2 + dy - tl, dz], neck: [dx * 1.2, 24.8 + dy, dz * 1.3 + 0.2], head: [dx * 1.5, 27.4 + dy, dz * 1.6 + 0.4] });
const bent = k => ({ hipL: [2.5, 15 - k * 1.6, -k], hipR: [-2.5, 15 - k * 1.6, -k], kneeL: [3, 8 - k * 0.5, 1.4 + k], kneeR: [-3, 8 - k * 0.5, 1.4 + k], ankleL: [3, 1.1, 0], ankleR: [-3, 1.1, 0], toeL: [3.6, 0.5, 2.3], toeR: [-3.6, 0.5, 2.3] });
const wide = { hipL: [2.7, 14.7, 0], hipR: [-2.7, 14.7, 0], kneeL: [3.9, 7.9, 1], kneeR: [-3.9, 7.9, 1], ankleL: [4.9, 1.1, -0.2], ankleR: [-4.9, 1.1, -0.2], toeL: [6, 0.5, 2], toeR: [-6, 0.5, 2] };
const HIP = [[4.2, 15.6, 0.2], [1, 0, -0.3]];
const spin = dir => hab({ R: [[-7.4, 18.8, 2.4], [-0.5, -0.4, -1]], L: HIP, face: [-0.15, -0.1, 1], held: { dir, back: 2 } });
Object.assign(golf, {
clubAloft: hab({ set: trunk(0.3, 0.2, -0.3, -0.4), R: [[-4.4, 32.6, 0.8], [-1, 0, -0.3]], L: [[4.4, 15.8, -0.3], [1, 0, -0.35]], face: [-0.1, 0.35, 0.93], held: { dir: [-0.32, 1, 0], back: 1.5, len: 13.5 } }),
armsWide: hab({ set: trunk(0, 0.2, -0.6), L: [[10.6, 26.4, 1.4], [0, -1, 0]], R: [[-10.6, 26.4, 1.4], [0, -1, 0]], face: [0, 0.3, 0.95] }),
bow: hab({ set: { hipL: [2.3, 15.1, -1.8], hipR: [-2.3, 15.1, -1.8], chest: [0, 19.6, 3.4], shL: [3.4, 19.9, 4.2], shR: [-3.4, 19.9, 4.2], neck: [0, 20.2, 6], head: [0, 20, 8.6] }, R: [[1.2, 16.2, 4.4], [-1, -0.4, 0.2]], L: [[11, 21.6, 0.4], [0, -1, 0]], face: [0, -0.75, 0.66] }),
across: hab({ L: [[8.2, 25.4, -1.6], [0, -1, 0.3]], R: [[-8.2, 25.4, -1.6], [0, -1, 0.3]], face: [0, 0.02, 1], held: { at: [10, 24.9, -1.6], dir: [-1, 0.03, 0], len: 20 } }),
stretch: hab({ set: { ...trunk(1.3, -0.1, 0, -1), head: [2.2, 27, 0.4] }, L: [[7.2, 30.8, 0.4], [1, 0, 0]], R: [[0.2, 33.4, 0.4], [-1, 0, 0]], face: [0.1, 0.05, 1], held: { at: [9.6, 29.6, 0.6], dir: [-1, 0.42, 0], len: 17 } }),
heart: hab({ set: { head: [0, 27.1, 0.6] }, R: [[1.5, 21.6, 3.9], [-1, -0.5, 0.2]], L: [[4.2, 15.4, 0.4], [1, 0, -0.3]], face: [0, -0.4, 0.92] }),
handsBack: hab({ set: { ...wide, ...trunk(0, -0.2, -0.2) }, L: [[2, 16.8, -3.2], [1, 0, 0.3]], R: [[-2, 16.8, -3.2], [-1, 0, 0.3]], face: [0, 0, 1] }),
fists: hab({ set: { ...bent(1), ...trunk(0, -1.8, 1) }, L: [[4, 22.6, 4.2], [1.4, -0.5, -0.4]], R: [[-4, 22.6, 4.2], [-1.4, -0.5, -0.4]], face: [0, -0.2, 1] }),
roar: hab({ set: { ...bent(0.8), ...trunk(0, -1.2, 0.2) }, L: [[10.4, 18.6, 1.6], [0.2, 0.2, -1]], R: [[-10.4, 18.6, 1.6], [-0.2, 0.2, -1]], face: [0, 0.42, 0.9] }),
kneel: hab({ set: { ...trunk(0, -5.6, 0.4), hipL: [2.3, 9.8, -0.4], hipR: [-2.3, 9.4, -0.4], kneeL: [3, 8.8, 5.8], ankleL: [3, 1.6, 5.4], toeL: [3.4, 0.5, 7.8], kneeR: [-2.6, 2.6, 0.6], ankleR: [-2.4, 1.2, -5.4], toeR: [-2.4, 0.6, -7.4] }, R: [[-7.6, 23.6, 1.4], [-0.6, -1, -0.2]], L: [[3.2, 10.6, 5.4], [1, 0, 0]], face: [0, 0.25, 0.97] }),
spin1: spin([-0.35, 1, 0]), spin2: spin([-1, -0.1, 0]), spin3: spin([-0.3, -1, 0.2]),
shoulder: hab({ set: { hipL: [2, 14.8, 0.1], hipR: [-2.6, 15.4, 0], kneeL: [1.8, 8, 1.3], toeL: [3.2, 0.5, 2.7] }, R: [[-3.4, 20.8, 3.2], [-1, -1, 0]], L: [[4.1, 15.8, 0.4], [1, 0, -0.4]], face: [0.15, 0.02, 1], held: { dir: [-0.62, 0.6, -0.62], back: 1, len: 14 } }),
crossLean: hab({ set: { ...trunk(-1, -0.2, 0, 0.4), hipL: [2, 15, 0], hipR: [-2.6, 15, 0], kneeL: [0.4, 8.2, 1.6], ankleL: [-3.4, 1.4, 2.2], toeL: [-4, 0.5, 4], kneeR: [-1.8, 8.2, 0.3], ankleR: [-0.8, 1.1, -0.4], toeR: [-0.6, 0.5, 1.8] }, R: [[-6.8, 15, 1.6], [-1, 0, -0.2]], L: [[3.4, 15.9, -0.3], [1, 0, -0.35]], face: [0.2, 0, 1], held: { dir: [-0.16, -1, 0.05], back: 1, len: 15 } }),
shrug: hab({ set: { shL: [3.6, 24.1, 0], shR: [-3.6, 24.1, 0], head: [0.5, 27.3, 0.4] }, L: [[9, 22.6, 2.2], [0.3, -1, -0.4]], R: [[-9, 22.6, 2.2], [-0.3, -1, -0.4]], face: [0.15, 0.1, 1] }),
danceL: hab({ set: { ...trunk(-1, 0.1, 0, 0.7), hipL: [2.2, 15.4, 0.4], hipR: [-2.6, 14.6, 0], kneeL: [3.4, 11.4, 4.2], ankleL: [2.2, 5.4, 2.6], toeL: [2.6, 4.4, 4.6], kneeR: [-2.6, 8, 1] }, L: [[8.4, 19.4, 0.8], [0.4, -0.3, -1]], R: [[-8.8, 29.8, -0.4], [-0.6, -1, 0]], face: [0.1, 0.2, 1] }),
balance: hab({ R: [[-8.4, 19.4, 2.4], [-0.6, -1, -0.3]], L: [[7.6, 19, 0.6], [0.4, -0.4, -1]], face: [-0.4, 0.45, 0.86], held: { dir: [0.06, 1, 0], back: -0.6 } }),
balance2: hab({ set: trunk(-0.5, 0, 0.2), R: [[-9.6, 19.8, 2.2], [-0.6, -1, -0.3]], L: [[8.4, 21.4, 0.4], [0.4, -0.4, -1]], face: [-0.4, 0.45, 0.86], held: { dir: [-0.2, 1, 0], back: -0.6 } }),
cane: hab({ set: { ...trunk(-0.7, -0.2, 0.3, -0.3), hipL: [2, 14.9, 0], hipR: [-2.6, 15, 0], kneeL: [3.4, 8.2, 2], ankleL: [4.2, 1.2, 1.8], toeL: [5.2, 0.5, 3.8] }, R: [[-8.6, 16.2, 2], [-1, 0.3, -0.4]], L: [[3.4, 15.9, -0.4], [1, 0, -0.2]], face: [0, 0, 1], held: { dir: [-0.05, -1, 0.03], len: 15.6, back: 0.8 } }),
brow: hab({ set: wide, R: [[-2.2, 28.6, 2.6], [-1, 0.1, 0]], L: [[3.4, 15.9, -0.4], [1, 0, -0.2]], face: [0.35, 0.05, 0.93] }),
});
golf.danceR = mirror(golf.danceL);
{ const f = { ...golf.lean, ...wide }; delete f.bag; f.elL = V.add(f.elL, [1.5, 0.5, 0]); f.elR = V.add(f.elR, [-1.5, 0.5, 0]); golf.folded = f; }
Object.assign(poses, golf);
const seq = {
duck: [['flinch', 0.07], ['duck', 0.55], ['duckLow', 0.5], ['duck', 0.35], ['lookUp', 0.9]],
flinch: [['flinch', 0.25], ['flinchBack', 0.45], ['flinch', 0.2], ['lookUp', 0.8]],
lipout: [['handsHead', 0.6], ['lipCrouch', 0.85], ['watch', 0.35]],
chipin: [['armsUp', 0.35], ['armsUp2', 0.25], ['armsUp', 0.25], ['point', 0.5], ['fistUp', 0.3], ['fistDown', 0.35]],
slump: [['slumpIn', 0.35], ['slump', 1.25]],
foreR: [['foreR', 0.45], ['foreR2', 0.5], ['foreR', 0.45]],
foreL: [['foreL', 0.45], ['foreL2', 0.5], ['foreL', 0.45]],
nod: [['thumbDown', 0.25], ['thumbUp', 0.25], ['thumbDown', 0.2], ['thumbUp', 0.2]],
shake: [['shakeOut', 0.3], ['shake1', 0.15], ['shake2', 0.15], ['shake1', 0.15], ['shake2', 0.15], ['shakeOut', 0.3]],
hatoff: [['hatReach', 0.3], ['hatUp', 0.9], ['hatDown', 0.3]],
mark: [['markBend', 0.2], ['markDown', 0.55], ['markBend', 0.25]],
read: [['readBend', 0.25], ['read', 1.0], ['readBend', 0.25]],
glance: [['lookL', 0.6], ['watch', 0.3], ['lookR', 0.6]],
wonDrop: [['armsWide', 0.3], ['jumpWide', 0.28], ['armsWide', 0.2], ['jumpWide', 0.28], ['armsWide', 0.55], ['hatReach', 0.24], ['hatUp', 1.35], ['hatDown', 0.4]],
wonArms: [['armsWide', 0.25], ['jumpWide', 0.28], ['armsWide', 0.22], ['jumpWide', 0.28], ['armsWide', 600]], wonCup: [['lift', 0.45], ['liftHigh', 0.35], ['lift', 0.35], ['liftHigh', 600]],
win: [['armsUp', 0.5], ['armsUp2', 0.3], ['armsUp', 0.35], ['fistDown', 0.3], ['hatReach', 0.3], ['hatUp', 1.4], ['hatDown', 0.45]],
hug: [['hugReach', 0.3], ['hug', 0.9], ['hug2', 0.5], ['hug', 0.6], ['watch', 0.2]],
present: [['present', 0.8], ['presentOut', 0.9], ['watch', 0.4]],
trophy: [['watch', 0.8], ['receive', 0.9], ['take', 0.5], ['lift', 1.3], ['liftHigh', 0.35], ['lift', 0.45], ['hold', 2.2]],
hugQ: [['hugReach', 0.2], ['hug', 0.55], ['hug2', 0.35], ['watch', 0.1]],
presentQ: [['present', 0.2], ['presentOut', 0.45], ['watch', 0.15]],
trophyQ: [['watch', 0.2], ['receive', 0.45], ['take', 0.3], ['lift', 0.9], ['liftHigh', 0.35], ['lift', 0.45], ['liftHigh', 1.3]],
flag: [['flagReach', 0.5], ['flagPull', 0.8], ['flagFold', 0.7], ['flagOffer', 0.9], ['watch', 0.3]],
keepsake: [['watch', 2.0], ['receive', 0.5], ['flagTake', 0.5], ['flagShow', 1.6]],
};
for (const k of ['duck', 'flinch']) seq[k + '+umb'] = seq[k].map(([p, s]) => [p + '+umb', s]);
Object.assign(seq, {
joy: [['armsUp', 0.2], ['jumpUp', 0.28], ['armsUp2', 0.22], ['jumpUp', 0.28], ['armsUp', 0.45]],
pointFlag: [['point', 1.8]],
handsUp: [['armsUp', 0.35], ['armsUp2', 0.3], ['armsUp', 0.35], ['armsUp2', 0.3], ['armsUp', 0.5]],
walk: [0, 1, 2].flatMap(() => [['strideL', 0.22], ['strideMid', 0.12], ['strideR', 0.22], ['strideMid', 0.12]]).slice(0, -1),
jog: [0, 1, 2].flatMap(() => [['jogL', 0.13], ['jogMid', 0.07], ['jogR', 0.13], ['jogMid', 0.07]]),
push: [0, 1, 2].flatMap(() => [['pushL', 0.22], ['pushMid', 0.12], ['pushR', 0.22], ['pushMid', 0.12]]).slice(0, -1),
pushGlance: [['pushLookL', 0.6], ['pushStand', 0.3], ['pushLookR', 0.6]],
sidestep: [0, 1, 2].flatMap(() => [['sideApart', 0.22], ['sideTogether', 0.22]]),
scatter: [0, 1, 2].flatMap(() => [['scatterL', 0.2], ['scatterR', 0.2]]),
laugh: [['laugh', 0.4], ['watch', 0.1], ['laugh', 0.5]],
armsOut: [['armsOut', 2.0]],
rake: [0, 1, 2].flatMap(() => [['rakeOut', 0.55], ['rakeIn', 0.45]]),
'walk+umb': [0, 1, 2].flatMap(() => [['strideL+umb', 0.22], ['strideMid+umb', 0.12], ['strideR+umb', 0.22], ['strideMid+umb', 0.12]]).slice(0, -1),
});
seq['scatter+umb'] = seq['duck+umb'];
const HABITS = (() => {
const x = (n, s) => Array.from({ length: n }, () => s).flat(), twirl = [['spin1', 0.12], ['spin2', 0.1], ['spin3', 0.12], ['spin2', 0.1]], jig = [['danceL', 0.24], ['danceR', 0.24]];
const set = (best, holed, good, bad, sand, wait) => ({ birdie: best, chipin: best, holed, good, groan: bad, slump: bad, lipout: bad, hips: sand, wait });
return {
showman: set([['clubAloft', 0.8], ['armsWide', 0.55], ['bow', 0.95]], [['armsWide', 0.55], ['bow', 0.95]], [['clubAloft', 0.9]], [['handsHead', 0.6], ['lipCrouch', 0.85]], [['armsOut', 1.2]], ['across', 'stretch', 'across']),
quiet: set([['heart', 1.2], ['watch', 0.2], ['tip', 0.8]], [['heart', 0.85], ['tip', 0.65]], [['tip', 0.9]], [['handsBack', 0.4], ['slumpIn', 0.8], ['handsBack', 0.3]], [['handsBack', 1.3]], ['handsBack', 'lookL', 'handsBack']),
fiery: set([['fists', 0.25], ['roar', 0.45], ['fists', 0.2], ['roar', 0.45], ['kneel', 0.95]], [['fists', 0.3], ['roar', 0.8]], [['fists', 0.7]], [['groan', 0.6], ['hips', 0.9]], [['folded', 1.4]], ['folded', 'hips', 'folded']),
cool: set([...x(2, twirl), ['spin1', 0.12], ['shoulder', 1.3]], [...twirl, ['spin1', 0.12], ['shoulder', 0.95]], [['shoulder', 1.1]], [['shrug', 0.7], ['shoulder', 0.8]], [['shrug', 1.1]], ['crossLean', 'shoulder', 'crossLean']),
joker: set([...x(3, jig), ['jumpUp', 0.28], ['armsUp', 0.45]], x(2, jig), jig, [['shrug', 0.6], ['laugh', 0.85]], [['laugh', 1.0]], [['balance', 'balance2'], ['balance', 'balance2'], 'lookR']),
oldschool: set([['hatReach', 0.3], ['hatUp', 1.1], ['hatDown', 0.4], ['cane', 0.5]], [['hatReach', 0.25], ['hatUp', 0.9], ['hatDown', 0.35]], [['hatReach', 0.25], ['hatUp', 0.8], ['hatDown', 0.3]], [['cane', 0.4], ['slump', 1.0]], [['cane', 1.3]], ['cane', 'brow', 'cane']),
};
})();
let HABS = !!Rig.NEW; try { if (/[?&]habits=0(?!\d)/.test(location.search)) HABS = false; } catch (e) { }
if (HABS) for (const h in HABITS) for (const k in HABITS[h]) if (k !== 'wait') seq[k + '~' + h] = HABITS[h][k];
const own = (kind, h) => (h && seq[kind + '~' + h] ? kind + '~' + h : kind);
const waits = h => (HABS && HABITS[h] && HABITS[h].wait) || null;
const OFF = { hatUp: 1, hatDown: 1 }, STAND = { stand: 1, watch: 1 };
const CUP = { present: 1, presentOut: 1, take: 1, lift: 1, liftHigh: 1, hold: 1 }, STICK = { flagReach: 0, flagPull: 6 }, CLOTH = { flagFold: 1, flagOffer: 1, flagTake: 1, flagShow: 1 };
const RED = R(['#6e141c', '#9a1d25', '#c22a2c', '#df4a3c', '#f07a5f']);
const flagRamp = f => (Array.isArray(f) ? (typeof f[0] === 'string' ? R(f) : f) : typeof f === 'string' && G.Look ? G.Look.rampFrom(f) : RED);
const dress = (pose, O, o = {}) => {
if (!O) return O;
if (O.lefty && !O.toUs && (poses[pose] || STAND[pose] || (G.Anim && G.Anim.poses[pose]))) O = { ...O, toUs: true };
if (OFF[pose]) return O.capStyle && O.capStyle !== 'none' ? { ...O, capStyle: 'none', prop: 'cap', propShape: O.capStyle } : O;
if (CUP[pose]) return { ...O, prop: 'trophy', propShape: undefined, propC: o.cup, propSize: o.cupSize || 1.3, umbrella: undefined };
if (pose in STICK) return { ...O, prop: 'flagstick', propC: flagRamp(o.flag), propLift: STICK[pose], umbrella: undefined };
if (CLOTH[pose]) return { ...O, prop: 'pinflag', propC: flagRamp(o.flag), umbrella: undefined };
return O;
};
const PAIR = { hug: 9, shake: 14, trophy: 18, flag: 13 };
const FRONT = ['hatReach', 'hatUp', 'hatDown', 'lift', 'liftHigh', 'hold', 'flagShow'];
const IDLES = { caddie: ['lean', 'bagrest'], golfer: ['shift', 'lookL', 'lookR'] };
const register = A => { if (!A || !A.poses) return false; Object.assign(A.poses, poses); if (A.seq) Object.assign(A.seq, seq); if (A.KINDS) for (const k in seq) if (!A.KINDS.includes(k)) A.KINDS.push(k); return true; };
const TALL = { clubAloft: 1, spin2: 1, jumpUp: 1, armsUp: 1, cheer2: 1, bow: 1 };
return { poses, seq, register, dress, mirror, IDLES, PAIR, FRONT, TALL, HABITS, own, waits };
})();
if (React) { G.React = React; if (G.Anim) React.register(G.Anim); }
const Icons = (() => {
const PAL = { K: '#0e0a08', c: '#fff0c0', w: '#ffffff', g: '#f2c14e', G: '#b8862a', f: '#9fe07a', F: '#4f9a42', d: '#2c5a2a', r: '#e0483c', R: '#9a2620',
s: '#f0dc9c', S: '#c9a95e', b: '#7ab8e8', B: '#3a78b8', k: '#b8bec8', n: '#8a8f99', o: '#e8904a', p: '#c27ae0', P: '#7a3a9a', z: '#d09060', Z: '#8a5a30', h: '#1a1a12', q: '#f29ab0', Q: '#b8506a' };
const grid = (w, h) => Array.from({ length: h }, () => Array(w).fill('.'));
const put = (g, x, y, ch) => { x = Math.round(x); y = Math.round(y); if (y >= 0 && y < g.length && x >= 0 && x < g[0].length) g[y][x] = ch; };
const rect = (g, x0, y0, x1, y1, ch) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) put(g, x, y, typeof ch === 'function' ? ch(x, y) : ch); };
const disc = (g, cx, cy, rx, ry, ch) => { for (let y = Math.floor(cy - ry); y <= Math.ceil(cy + ry); y++) for (let x = Math.floor(cx - rx); x <= Math.ceil(cx + rx); x++) {
const u = (x - cx) / rx, v = (y - cy) / ry; if (u * u + v * v <= 1.05) put(g, x, y, typeof ch === 'function' ? ch(x, y, u, v) : ch); } };
const line = (g, x0, y0, x1, y1, ch, every = 1) => { const n = Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0)) || 1; for (let i = 0; i <= n; i += every) put(g, x0 + ((x1 - x0) * i) / n, y0 + ((y1 - y0) * i) / n, ch); };
const stamp = (g, x0, y0, rows, map = {}) => rows.forEach((row, y) => { for (let x = 0; x < row.length; x++) if (row[x] !== '.') put(g, x0 + x, y0 + y, map[row[x]] || row[x]); });
const DIG = { 8: ['###', '#.#', '###', '#.#', '###'], 1: ['.#', '##', '.#', '.#', '.#'], 3: ['##.', '..#', '.#.', '..#', '##.'], 5: ['###', '#..', '##.', '..#', '##.'], '+': ['...', '.#.', '###', '.#.', '...'], '-': ['...', '...', '###', '...', '...'] };
const text = (g, x, y, s, ch) => { for (const d of s) { stamp(g, x, y, DIG[d], { '#': ch }); x += DIG[d][0].length + 1; } };
const outline = g => { const h = g.length, w = g[0].length, o = g.map(r => r.slice());
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (g[y][x] === '.' && [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([dx, dy]) => g[y + dy] && g[y + dy][x + dx] && g[y + dy][x + dx] !== '.' && g[y + dy][x + dx] !== 'K')) o[y][x] = 'K';
return o; };
const done = (g, out = true) => { const q = out ? outline(g) : g, pal = {}; for (const r of q) for (const ch of r) if (ch !== '.') pal[ch] = PAL[ch]; return { rows: q.map(r => r.join('')), pal, w: q[0].length, h: q.length }; };
const flag = (g, x, y0, y1, cloth = 'r') => { line(g, x, y0, x, y1, 'c'); rect(g, x + 1, y0, x + 3, y0, cloth); rect(g, x + 1, y0 + 1, x + 2, y0 + 1, cloth); put(g, x + 1, y0 + 2, cloth); };
const green = (g, cx, cy, rx, ry) => disc(g, cx, cy, rx, ry, (x, y, u, v) => (v > 0.35 ? 'F' : 'f'));
const FAM = {
fairways: g => { for (let y = 1; y <= 12; y++) { const hw = 2.4 + (y - 1) * 0.36; for (let x = Math.ceil(6.5 - hw); x <= Math.floor(6.5 + hw); x++) put(g, x, y, (y >> 1) % 2 ? 'F' : 'f'); }
rect(g, 6, 7, 7, 8, 'w'); put(g, 8, 8, 'd'); put(g, 7, 9, 'd'); put(g, 8, 9, 'd'); },
greens: g => { green(g, 6.5, 10.2, 5.6, 2.4); put(g, 7, 10, 'K'); flag(g, 7, 1, 9); },
putts: g => { line(g, 10, 1, 5, 9, 'k'); rect(g, 1, 9, 6, 10, (x, y) => (y === 9 ? 'k' : 'n')); disc(g, 10.5, 10.5, 1.4, 1.4, 'w'); },
threePutts: g => { green(g, 7, 11, 6, 1.8); put(g, 11, 11, 'K'); text(g, 2, 2, '3', 'c'); for (const [x, y] of [[6, 4], [7.5, 6], [9, 8]]) put(g, x, y, 'w'); },
birdies: g => stamp(g, 1, 2, ['...gg.......', '..gggg......', '...gggg..gg.', '....gggggggo', '.ggggggggg..', 'GGgggggggg..', '.GGggggggG..', '...GGGGGG...', '....G..G....'], {}),
bogeys: g => { rect(g, 1, 1, 12, 12, 'c'); rect(g, 2, 2, 11, 11, 'h'); text(g, 3, 5, '+1', 'r'); },
scrambles: g => { for (let y = 0; y < 5; y++) rect(g, 3.5 - y, 1 + y, 3.5 + y, 1 + y, 'f'); rect(g, 2, 5, 5, 12, 'f');
rect(g, 8, 1, 11, 8, 'g'); for (let y = 0; y < 5; y++) rect(g, 9.5 - (4 - y), 8 + y, 9.5 + (4 - y), 8 + y, 'g'); },
bunkers: g => { disc(g, 6.5, 8.5, 6, 3.6, (x, y, u, v) => (v < -0.55 ? 'S' : 's')); put(g, 3, 9, 'S'); put(g, 9, 10, 'S'); rect(g, 7, 7, 8, 8, 'w'); },
penalties: g => { for (let x = 1; x <= 12; x++) put(g, x, 11 + ((x >> 1) % 2), 'b'); rect(g, 1, 12, 12, 12, 'B'); rect(g, 5, 2, 7, 10, (x) => (x === 7 ? 'R' : 'r')); rect(g, 5, 1, 7, 1, 'w'); put(g, 6, 11, 'R'); },
approaches: g => { disc(g, 6.5, 8, 5.8, 4, 'c'); disc(g, 6.5, 8, 4.4, 2.9, 'h'); disc(g, 6.5, 8, 3, 1.9, 'g'); disc(g, 6.5, 8, 1.6, 0.9, 'h'); flag(g, 6, 1, 8); },
longPutt: g => { green(g, 6.5, 10.5, 6.2, 2); put(g, 11, 10, 'K'); disc(g, 2, 9.5, 1, 1, 'w'); for (let x = 4; x <= 10; x += 2) put(g, x, 9 - Math.sin(((x - 2) / 9) * Math.PI) * 2, 'c'); flag(g, 11, 2, 9, 'g'); },
par5s: g => { line(g, 2, 1, 2, 12, 'c'); rect(g, 3, 1, 10, 7, 'g'); rect(g, 3, 7, 10, 7, 'G'); text(g, 5, 2, '5', 'h'); },
finish: g => { rect(g, 1, 7, 4, 12, 'k'); rect(g, 5, 4, 8, 12, 'g'); rect(g, 9, 9, 12, 12, 'z'); text(g, 6, 6, '1', 'G'); put(g, 2, 9, 'n'); put(g, 3, 9, 'n'); put(g, 10, 10, 'Z'); put(g, 11, 10, 'Z'); },
};
const LABEL = { fairways: 'Fairways', greens: 'Greens', putts: 'Putts', threePutts: 'Three-putts', birdies: 'Birdies', bogeys: 'Bogeys', scrambles: 'Scrambles',
bunkers: 'Bunkers', penalties: 'Penalties', approaches: 'Close approaches', longPutt: 'Long putt', par5s: 'Par 5s', finish: 'Finishing position' };
const ALIAS = {}; for (const id in LABEL) { ALIAS[id.toLowerCase()] = id; ALIAS[LABEL[id].toLowerCase().replace(/[^a-z0-9]/g, '')] = id; }
Object.assign(ALIAS, { close: 'approaches', threeputt: 'threePutts', birdie: 'birdies', bogey: 'bogeys', scramble: 'scrambles', bunker: 'bunkers', sand: 'bunkers', penalty: 'penalties', approach: 'approaches', closeapproach: 'approaches',
longputts: 'longPutt', par5: 'par5s', finishingposition: 'finish', position: 'finish', fairway: 'fairways', green: 'greens', gir: 'greens', putt: 'putts' });
const key = s => ALIAS[String(s || '').toLowerCase().replace(/[^a-z0-9]/g, '')] || null;
const cache = new Map();
const goal = family => { const id = key(family); if (!id) return null; if (!cache.has(id)) { const g = grid(14, 14); FAM[id](g); cache.set(id, done(g)); } return cache.get(id); };
const course = () => { if (!cache.has('*')) { const g = grid(14, 14), pts = [];
for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 2.7 : 6.2; pts.push([6.5 + Math.cos(a) * r, 7.2 + Math.sin(a) * r]); }
for (let y = 0; y < 14; y++) for (let x = 0; x < 14; x++) { let inside = false; const px = x, py = y;
for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) inside = !inside; }
if (inside) put(g, x, y, y > 8 || x > 9 ? 'G' : 'g'); }
put(g, 5, 5, 'c'); put(g, 6, 4, 'c'); cache.set('*', done(g)); } return cache.get('*'); };
const TIERS = ['easy', 'medium', 'hard', 'challenging'], TCOL = { easy: ['f', 'F'], medium: ['g', 'G'], hard: ['o', 'Z'], challenging: ['p', 'P'] };
const tier = t => { const k = String(t || '').toLowerCase(), i = TIERS.indexOf(k); if (i < 0) return null;
if (!cache.has('t' + k)) { const g = grid(16, 9), [a, b] = TCOL[k];
rect(g, 2, 1, 13, 7, a); rect(g, 1, 2, 14, 6, a); rect(g, 2, 6, 13, 7, b); rect(g, 1, 6, 1, 6, b); rect(g, 14, 6, 14, 6, b);
const n = i + 1, x0 = Math.round(8 - (n * 3 - 1) / 2); for (let j = 0; j < n; j++) rect(g, x0 + j * 3, 3, x0 + j * 3 + 1, 4, 'h');
cache.set('t' + k, done(g)); } return cache.get('t' + k); };
const canvas = (pix, k = 1) => { if (!pix || typeof document === 'undefined') return null; const c = document.createElement('canvas'); c.width = pix.w * k; c.height = pix.h * k; const x = c.getContext('2d');
pix.rows.forEach((row, y) => { for (let i = 0; i < row.length; i++) { const col = pix.pal[row[i]]; if (col) { x.fillStyle = col; x.fillRect(i * k, y * k, k, k); } } }); return c; };
const sprite = pix => { if (!pix) return null; const s = new Sprite(pix.w, pix.h, pix.w >> 1, pix.h - 1); pix.rows.forEach((row, y) => { for (let i = 0; i < row.length; i++) { const col = pix.pal[row[i]]; if (col) s.set(i, y, hex(col)); } }); return s; };
const star = (g, cx, cy, ro, ri, ch, ch2) => { const pts = []; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? ri : ro; pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]); }
for (let y = 0; y < g.length; y++) for (let x = 0; x < g[0].length; x++) { let inside = false; for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) { const [xi, yi] = pts[i], [xj, yj] = pts[j]; if ((yi > y) !== (yj > y) && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) inside = !inside; }
if (inside) put(g, x, y, ch2 && (y > cy + 1 || x > cx + 2) ? ch2 : ch); } };
const AW = {
card: g => { rect(g, 1, 3, 12, 11, 'c'); rect(g, 1, 3, 12, 5, 'F'); rect(g, 1, 6, 12, 6, 'g'); line(g, 3, 8, 3, 10, 'G'); rect(g, 4, 8, 5, 8, 'r'); rect(g, 7, 8, 11, 8, 'k'); rect(g, 7, 10, 10, 10, 'k'); },
champion: g => { disc(g, 6.5, 4.5, 4.2, 3.6, (x, y) => (y > 4 ? 'g' : 'g')); rect(g, 2, 1, 11, 2, 'g'); rect(g, 2, 1, 11, 1, 'c'); for (const x of [1, 12]) { put(g, x, 3, 'G'); put(g, x, 4, 'G'); put(g, x + (x < 6 ? 1 : -1), 5, 'G'); }
rect(g, 4, 3, 9, 6, (x) => (x > 7 ? 'G' : 'g')); put(g, 5, 3, 'c'); rect(g, 6, 8, 7, 9, 'G'); rect(g, 4, 10, 9, 10, 'g'); rect(g, 3, 11, 10, 12, 'Z'); },
poy: g => { for (let i = 0; i <= 6; i++) { const a = Math.PI * (0.55 + i * 0.11); for (const sg of [-1, 1]) { const x = 6.5 + sg * Math.cos(a) * 5.6, y = 7 + Math.sin(a) * 5.2; put(g, x, y, i % 2 ? 'F' : 'f'); put(g, x - sg * 0.9, y - 0.6, 'F'); } }
star(g, 6.5, 6.4, 4.2, 1.8, 'g', 'G'); put(g, 6, 4, 'c'); },
rookie: g => { rect(g, 2, 11, 11, 12, 'Z'); rect(g, 3, 11, 10, 11, 'z'); line(g, 6, 11, 6, 5, 'F'); disc(g, 4, 5.5, 2.2, 1.3, 'f'); disc(g, 9, 4, 2.4, 1.4, 'f'); put(g, 3, 5, 'F'); put(g, 10, 4, 'F');
put(g, 11, 0, 'g'); put(g, 10, 1, 'g'); put(g, 12, 1, 'g'); put(g, 11, 2, 'g'); put(g, 11, 1, 'c'); },
medalist: g => { line(g, 3, 0, 6, 5, 'r'); line(g, 4, 0, 7, 5, 'R'); line(g, 10, 0, 7, 5, 'r'); line(g, 9, 0, 6, 5, 'R'); disc(g, 6.5, 9, 3.9, 3.9, (x, y, u, v) => (u + v > 0.5 ? 'n' : 'k')); disc(g, 6.5, 9, 2.2, 2.2, 'w'); put(g, 6, 8, 'k'); put(g, 7, 8, 'k'); put(g, 6, 10, 'k'); put(g, 7, 9, 'k'); },
scoring: g => { rect(g, 1, 1, 9, 12, 'c'); for (const y of [3, 5, 7, 9, 11]) rect(g, 2, y, 8, y, 'k'); for (const x of [4, 6]) line(g, x, 2, x, 11, 'k');
rect(g, 10, 2, 11, 8, 'f'); for (let y = 0; y < 4; y++) rect(g, 10.5 - (3 - y), 9 + y, 10.5 + (3 - y), 9 + y, 'f'); },
stats: g => { rect(g, 1, 8, 3, 12, 'k'); rect(g, 5, 5, 7, 12, 'c'); rect(g, 9, 1, 11, 12, 'g'); rect(g, 11, 1, 11, 12, 'G'); rect(g, 0, 12, 12, 12, 'n'); },
};
const AWL = { card: 'Tour card', champion: 'Season Champion', poy: 'Player of the Year', rookie: 'Rookie of the Year', medalist: 'Qualifying Medalist', scoring: 'Scoring leader', stats: 'Stats leader' };
const AWA = {}; for (const id in AWL) { AWA[id] = id; AWA[AWL[id].toLowerCase().replace(/[^a-z0-9]/g, '')] = id; }
Object.assign(AWA, { tourcard: 'card', seasonchampion: 'champion', playeroftheyear: 'poy', rookieoftheyear: 'rookie', qualifyingmedalist: 'medalist', scoringleader: 'scoring', statsleader: 'stats', statsleaders: 'stats', sg: 'stats', strokesgained: 'stats' });
const award = id => { const k = AWA[String(id || '').toLowerCase().replace(/[^a-z0-9]/g, '')]; if (!k) return null; if (!cache.has('a' + k)) { const g = grid(14, 14); AW[k](g); cache.set('a' + k, done(g)); } return cache.get('a' + k); };
const TR = {
closer: g => { line(g, 3, 1, 3, 12, 'c'); rect(g, 4, 1, 11, 7, 'r'); rect(g, 4, 7, 11, 7, 'R'); text(g, 5, 2, '18', 'c'); rect(g, 1, 12, 6, 12, 'F'); put(g, 3, 12, 'h'); },
frontrunner: g => { for (const [x, y] of [[1, 4], [1, 9], [3, 6.5]]) disc(g, x + 0.5, y, 1, 1, 'n'); rect(g, 5, 6, 8, 7, 'g'); for (let i = 0; i < 4; i++) rect(g, 9 + i, 3 + i, 9 + i, 10 - i, i % 2 ? 'G' : 'g'); },
grinder: g => { for (let k = 0; k < 8; k++) { const a = (k * Math.PI) / 4, x = 6.5 + Math.cos(a) * 5.2, y = 6.5 + Math.sin(a) * 5.2; rect(g, Math.round(x - 0.5), Math.round(y - 0.5), Math.round(x + 0.5), Math.round(y + 0.5), 'n'); }
disc(g, 6.5, 6.5, 4.4, 4.4, (x, y, u, v) => (u + v > 0.4 ? 'n' : 'k')); disc(g, 6.5, 6.5, 1.6, 1.6, 'h'); },
streaky: g => { const P = [[1, 11], [4, 3], [7, 10], [10, 2], [12, 6]]; for (let i = 1; i < P.length; i++) { const ch = P[i][1] < P[i - 1][1] ? 'f' : 'r'; line(g, P[i - 1][0], P[i - 1][1], P[i][0], P[i][1], ch); line(g, P[i - 1][0] + 1, P[i - 1][1], P[i][0] + 1, P[i][1], ch); } },
bighitter: g => { line(g, 12, 1, 6, 8, 'k'); line(g, 11, 1, 5, 8, 'n'); disc(g, 4, 10, 3.2, 2.2, (x, y, u, v) => (v < -0.2 ? 'c' : 'k')); for (const [y, x0] of [[4, 8], [6, 9], [8, 10]]) rect(g, x0, y + 4, x0 + 2, y + 4, 'g'); },
softhands: g => { rect(g, 3, 6, 9, 11, 'w'); for (const [x, y0] of [[3, 3], [5, 1], [7, 2], [9, 4]]) rect(g, x, y0, x + 1, 6, 'w'); rect(g, 10, 7, 11, 8, 'w'); put(g, 11, 6, 'w'); rect(g, 3, 11, 9, 12, 'B'); for (const y of [2, 3, 4, 5]) put(g, 6, y + 1, 'k'); put(g, 8, 4, 'k'); put(g, 4, 5, 'k'); },
weatherproof: g => { disc(g, 6.5, 6.5, 6.2, 5, (x, y) => (y > 6 ? '.' : Math.floor((x + 0.5) / 2.2) % 2 ? 'r' : 'w')); line(g, 6, 6, 6, 11, 'c'); put(g, 5, 12, 'c'); put(g, 4, 11, 'c');
for (const [x, y] of [[1, 9], [11, 8], [2, 12], [10, 12], [12, 11]]) put(g, x, y, 'b'); },
bigstage: g => { star(g, 6.5, 3.6, 3.4, 1.4, 'g', 'G'); const C = ['z', 'c', 'Z', 's', 'z'], T = ['r', 'B', 'f', 'g', 'p']; [1.5, 4, 6.5, 9, 11.5].forEach((x, i) => { disc(g, x, 9, 1.1, 1.1, C[i]); rect(g, Math.round(x - 1), 11, Math.round(x + 1), 12, T[i]); }); },
shortmemory: g => { for (let y = 2; y <= 8; y++) for (let x = 0; x < 6; x++) put(g, 4 + x + (8 - y) * 0.5, y, x === 3 || x === 4 ? 'B' : y < 4 ? 'q' : x > 4 ? 'Q' : 'q'); rect(g, 1, 12, 5, 12, 'c'); for (const x of [7, 9, 11]) put(g, x, 12, 'n'); put(g, 8, 11, 'n'); },
perfectionist: g => { for (let t = 0; t <= 1; t += 0.1) { put(g, 2 + t * 3, 7 + t * 3, 'f'); put(g, 2 + t * 3, 8 + t * 3, 'f'); put(g, 3 + t * 3, 7 + t * 3, 'F'); } for (let t = 0; t <= 1; t += 0.08) { put(g, 5 + t * 7, 10 - t * 8, 'f'); put(g, 5 + t * 7, 11 - t * 8, 'f'); put(g, 6 + t * 7, 10 - t * 8, 'F'); }
put(g, 2, 1, 'g'); put(g, 1, 2, 'g'); put(g, 3, 2, 'g'); put(g, 2, 3, 'g'); put(g, 2, 2, 'c'); },
};
const TRL = { closer: 'Closer', frontrunner: 'Front-runner', grinder: 'Grinder', streaky: 'Streaky', bighitter: "Big hitter's nerve", softhands: 'Soft hands', weatherproof: 'Weatherproof', bigstage: 'Big stage', shortmemory: 'Short memory', perfectionist: 'Perfectionist' };
const norm = x => String(x || '').toLowerCase().replace(/[^a-z0-9]/g, '');
const TRA = {}; for (const id in TRL) { TRA[id] = id; TRA[norm(TRL[id])] = id; } TRA.bighittersnerve = 'bighitter';
const trait = id => { const k = TRA[norm(id)]; if (!k) return null; if (!cache.has('r' + k)) { const g = grid(14, 14); TR[k](g); cache.set('r' + k, done(g)); } return cache.get('r' + k); };
const COMPOSURE = ['rattled', 'uneasy', 'steady', 'confident', 'zone'], CPL = { rattled: 'Rattled', uneasy: 'Uneasy', steady: 'Steady', confident: 'Confident', zone: 'In the zone' };
const RING = { rattled: 'B', uneasy: 'b', steady: 'k', confident: 'f', zone: 'g' };
const FACE = {
rattled: g => { rect(g, 4, 4, 4, 5, 'h'); rect(g, 9, 4, 9, 5, 'h'); put(g, 3, 3, 'h'); put(g, 10, 3, 'h'); [[4, 10], [5, 9], [6, 10], [7, 9], [8, 10], [9, 9]].forEach(([x, y]) => put(g, x, y, 'h')); put(g, 11, 4, 'b'); put(g, 11, 5, 'B'); },
uneasy: g => { put(g, 4, 5, 'h'); put(g, 9, 5, 'h'); [[4, 10], [5, 9], [6, 9], [7, 9], [8, 9], [9, 10]].forEach(([x, y]) => put(g, x, y, 'h')); },
steady: g => { put(g, 4, 5, 'h'); put(g, 9, 5, 'h'); rect(g, 5, 9, 8, 9, 'h'); },
confident: g => { put(g, 4, 5, 'h'); put(g, 9, 5, 'h'); [[4, 8], [5, 9], [6, 9], [7, 9], [8, 9], [9, 8]].forEach(([x, y]) => put(g, x, y, 'h')); put(g, 3, 4, 'h'); put(g, 10, 4, 'h'); },
zone: g => { rect(g, 3, 5, 5, 5, 'h'); rect(g, 8, 5, 10, 5, 'h'); [[5, 9], [6, 9], [7, 9], [8, 9]].forEach(([x, y]) => put(g, x, y, 'h')); put(g, 4, 8, 'h'); put(g, 9, 8, 'h'); },
};
const composure = st => { const k = COMPOSURE.includes(st) ? st : { inthezone: 'zone', inzone: 'zone' }[norm(st)] || (COMPOSURE.includes(norm(st)) ? norm(st) : null); if (!k) return null;
if (!cache.has('c' + k)) { const g = grid(14, 14), R = RING[k]; disc(g, 6.5, 6.5, 6.2, 6.2, R); disc(g, 6.5, 6.5, 5.0, 5.0, 'c'); FACE[k](g);
if (k === 'zone') for (const [x, y] of [[0, 0], [13, 0], [0, 13], [13, 13]]) put(g, x, y, 'g'); cache.set('c' + k, done(g)); } return cache.get('c' + k); };
return { goal, tier, course, award, AWARDS: Object.keys(AWL), AWARD_LABEL: AWL, trait, TRAITS: Object.keys(TRL), TRAIT_LABEL: TRL, composure, COMPOSURE, COMPOSURE_LABEL: CPL,
canvas, sprite, FAMILIES: Object.keys(LABEL), LABEL, TIERS, key };
})();
G.Icons = Icons;
})();
