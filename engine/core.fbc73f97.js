(function () {
const G = (window.G = {});
const MOUSE = typeof matchMedia === 'function' && typeof location === 'object' && !/[?&]desk=0(?!\d)/.test(location.search || '') && matchMedia('(hover:hover) and (pointer:fine)').matches;
G.tapw = s => (MOUSE && s ? String(s).replace(/\bTap\b(?!-)/g, 'Click').replace(/\btap\b(?!-)/g, 'click') : s);
G.clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
G.lerp = (a, b, t) => a + (b - a) * t;
G.smooth = (a, b, v) => { const t = G.clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
G.hash = (x, y, s = 0) => {
let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul((s | 0) + 1, 1442695041);
h = Math.imul(h ^ (h >>> 13), 1274126177); h ^= h >>> 16;
return (h >>> 0) / 4294967296;
};
G.vnoise = (x, y, s = 0) => {
const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
const a = G.hash(xi, yi, s), b = G.hash(xi + 1, yi, s), c = G.hash(xi, yi + 1, s), d = G.hash(xi + 1, yi + 1, s);
return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
G.fbm = (x, y, s = 0, oct = 4) => {
let f = 0, a = 0.5, fr = 1, n = 0;
for (let i = 0; i < oct; i++) { f += a * G.vnoise(x * fr, y * fr, s + i * 31); n += a; a *= 0.5; fr *= 2.03; }
return f / n;
};
const B4 = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => (v + 0.5) / 16);
G.bayer = (x, y) => B4[((y & 3) << 2) | (x & 3)];
G.hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
G.ramp = list => list.map(G.hex);
G.mix = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
G.pick = (ramp, idx, x, y, dither = 0.9) => {
const i = Math.round(idx + (G.bayer(x, y) - 0.5) * dither);
return ramp[i < 0 ? 0 : i >= ramp.length ? ramp.length - 1 : i];
};
G.sdSeg = (px, py, ax, ay, bx, by) => {
const pax = px - ax, pay = py - ay, bax = bx - ax, bay = by - ay;
const h = G.clamp((pax * bax + pay * bay) / (bax * bax + bay * bay), 0, 1);
const dx = pax - bax * h, dy = pay - bay * h; return Math.sqrt(dx * dx + dy * dy);
};
G.sdCapsule = (px, py, ax, ay, bx, by, r) => G.sdSeg(px, py, ax, ay, bx, by) - r;
G.sdEllipse = (px, py, cx, cy, rx, ry, ang = 0) => {
const c = Math.cos(ang), s = Math.sin(ang);
const dx = px - cx, dy = py - cy;
const x = (dx * c + dy * s) / rx, y = (-dx * s + dy * c) / ry;
return (Math.sqrt(x * x + y * y) - 1) * Math.min(rx, ry);
};
G.sdPath = (px, py, pts, r) => {
let d = 1e9;
for (let i = 0; i < pts.length - 1; i++) d = Math.min(d, G.sdSeg(px, py, pts[i][0], pts[i][1], pts[i + 1][0], pts[i + 1][1]));
return d - r;
};
G.sdPoly = (px, py, pts) => {
let d = 1e9, s = 1;
for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
const [ax, ay] = pts[j], [bx, by] = pts[i];
d = Math.min(d, G.sdSeg(px, py, ax, ay, bx, by));
if ((by > py) !== (ay > py) && px < ((ax - bx) * (py - by)) / (ay - by) + bx) s = -s;
}
return s * d;
};
G.Ground = class {
constructor(w, gy0, gy1) {
this.w = w; this.gy0 = gy0; this.gy1 = gy1; const n = w * (gy1 - gy0);
this.h = new Float32Array(n); this.m = new Uint8Array(n); this.f = new Uint8Array(n);
this.a = new Float32Array(n); this.b = new Float32Array(n);
}
i(x, gy) { return (gy - this.gy0) * this.w + x; }
H(x, gy) {
x = x < 0 ? 0 : x >= this.w ? this.w - 1 : x | 0;
gy = gy < this.gy0 ? this.gy0 : gy >= this.gy1 ? this.gy1 - 1 : gy | 0;
return this.h[(gy - this.gy0) * this.w + x];
}
Hf(x, y) {
const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0;
return G.lerp(G.lerp(this.H(x0, y0), this.H(x0 + 1, y0), fx), G.lerp(this.H(x0, y0 + 1), this.H(x0 + 1, y0 + 1), fx), fy);
}
M(x, gy) {
x = x < 0 ? 0 : x >= this.w ? this.w - 1 : x | 0;
gy = gy < this.gy0 ? this.gy0 : gy >= this.gy1 ? this.gy1 - 1 : gy | 0;
return this.m[(gy - this.gy0) * this.w + x];
}
fill(fn) {
const cell = { h: 0, m: 0, f: 0, a: 0, b: 0 };
for (let gy = this.gy0; gy < this.gy1; gy++) for (let x = 0; x < this.w; x++) {
cell.h = 0; cell.m = 0; cell.f = 0; cell.a = 0; cell.b = 0;
fn(x, gy, cell);
const k = this.i(x, gy);
this.h[k] = cell.h; this.m[k] = cell.m; this.f[k] = cell.f; this.a[k] = cell.a; this.b[k] = cell.b;
}
}
distanceInside(ids, cap = 10) {
const n = this.h.length, d = new Float32Array(n).fill(cap), w = this.w, rows = this.gy1 - this.gy0;
const q = [];
for (let k = 0; k < n; k++) if (!ids.has(this.m[k])) { d[k] = 0; q.push(k); }
let head = 0;
while (head < q.length) {
const k = q[head++], x = k % w, y = (k / w) | 0, nd = d[k] + 1;
if (nd >= cap) continue;
if (x > 0 && d[k - 1] > nd) { d[k - 1] = nd; q.push(k - 1); }
if (x < w - 1 && d[k + 1] > nd) { d[k + 1] = nd; q.push(k + 1); }
if (y > 0 && d[k - w] > nd) { d[k - w] = nd; q.push(k - w); }
if (y < rows - 1 && d[k + w] > nd) { d[k + w] = nd; q.push(k + w); }
}
return d;
}
};
G.Sprite = class {
constructor(w, h, ax, ay) { this.w = w; this.h = h; this.ax = ax; this.ay = ay; this.px = new Array(w * h).fill(null); this.zb = new Float32Array(w * h).fill(-1e9); }
set(x, y, c, depth = 0) {
x |= 0; y |= 0; if (x < 0 || y < 0 || x >= this.w || y >= this.h) return;
const k = y * this.w + x; if (depth >= this.zb[k]) { this.zb[k] = depth; this.px[k] = c; }
}
get(x, y) { if (x < 0 || y < 0 || x >= this.w || y >= this.h) return null; return this.px[y * this.w + x]; }
outline(col, mode = 'hue') {
const px = this.px, out = px.slice(), W = this.w, H = this.h, hue = mode === 'hue', c0 = col[0] * 0.5, c1 = col[1] * 0.5, c2 = col[2] * 0.5;
for (let y = 0, k = 0; y < H; y++) for (let x = 0; x < W; x++, k++) {
if (px[k]) continue;
const nb = (y + 1 < H && px[k + W]) || (x + 1 < W && px[k + 1]) || (x > 0 && px[k - 1]) || (y > 0 && px[k - W]);
if (nb) out[k] = hue ? [nb[0] * 0.28 + c0, nb[1] * 0.28 + c1, nb[2] * 0.28 + c2] : col;
}
this.px = out; return this;
}
};
G.ascii = (rows, pal, ax, ay) => {
const h = rows.length, w = Math.max(...rows.map(r => r.length));
const s = new G.Sprite(w, h, ax ?? (w >> 1), ay ?? h - 1);
const P = {}; for (const k in pal) P[k] = G.hex(pal[k]);
rows.forEach((r, y) => [...r].forEach((ch, x) => { if (P[ch]) s.set(x, y, P[ch]); }));
return s;
};
G.render = function (scene) {
const W = scene.W, H = scene.H, L = scene.light;
const g = new G.Ground(W, scene.gy0, scene.gy1);
scene.build(g, scene);
const N = W * H;
const pGy = new Float32Array(N).fill(1e9), pKind = new Uint8Array(N), pK = new Uint8Array(N), pSpan = new Uint8Array(N);
const pMat = new Uint8Array(N), pH = new Float32Array(N);
for (let x = 0; x < W; x++) {
let horizon = H + 40;
for (let gy = scene.gy1 - 1; gy >= scene.gy0; gy--) {
const k = g.i(x, gy), h = g.h[k], top = Math.round(gy - h);
if (top >= horizon) continue;
const hf = gy + 1 < scene.gy1 ? g.h[k + W] : h, dh = h - hf, wall = dh > 2.5;
const span = Math.min(255, horizon - top);
for (let y = Math.max(top, 0); y < Math.min(horizon, H); y++) {
const p = y * W + x, kk = y - top;
pGy[p] = gy; pH[p] = h; pK[p] = Math.min(255, kk); pSpan[p] = span;
if (wall && kk >= 1) { pKind[p] = 2; pMat[p] = g.f[k] || g.m[k]; } else { pKind[p] = 1; pMat[p] = g.m[k]; }
}
horizon = top; if (horizon <= 0) break;
}
}
const lh = Math.hypot(L.sun[0], L.sun[1]);
const sx = L.sun[0] / lh, sy = L.sun[1] / lh, tanE = L.elev;
const L3 = (() => { const v = [sx, sy, tanE]; const n = Math.hypot(...v); return v.map(c => c / n); })();
const shadowDX = -sx / tanE, shadowDY = -sy / tanE;
const shadow = new Float32Array(N);
const maxT = scene.maxShadowT || Math.min(140, 40 / tanE + 10);
for (let p = 0; p < N; p++) {
if (!pKind[p]) continue;
const x = p % W, gy = pGy[p];
let h0 = pH[p];
if (pKind[p] === 2) {
h0 = pH[p] - pK[p];
if (sy < -0.15 && L.faceSelfShadow) { shadow[p] = L.faceSelfShadow; continue; }
}
const startGy = pKind[p] === 2 ? gy + 0.6 : gy;
for (let t = 1.5; t < maxT; t += 1) {
const qx = x + sx * t, qy = startGy + sy * t;
if (g.Hf(qx, qy) > h0 + tanE * t + 0.35) { shadow[p] = 1; break; }
}
}
const sprites = scene.sprites ? scene.sprites(g, scene) : [];
sprites.forEach(sp => { sp.z0 = sp.z0 ?? g.H(Math.round(sp.x), Math.round(sp.gy)); sp.lift = sp.lift || 0; });
sprites.sort((a, b) => (a.gy - b.gy) || (a.x - b.x));
const spShadow = new Float32Array(N);
for (const sp of sprites) {
if (sp.noShadow) continue;
const s = sp.s, baseSy = Math.round(sp.gy - sp.z0 - sp.lift);
for (let yy = 0; yy < s.h; yy++) for (let xx = 0; xx < s.w; xx++) {
if (!s.px[yy * s.w + xx]) continue;
const z = (s.ay - yy) + sp.lift + 0.5, wx = sp.x - s.ax + xx;
if (z < 0) continue;
const steps = Math.max(1, Math.ceil(Math.hypot(shadowDX, shadowDY)));
for (let t = 0; t < steps; t++) {
const zz = z + t / steps;
const gx = Math.round(wx + shadowDX * zz), gyy = sp.gy + shadowDY * zz;
const sy2 = Math.round(gyy - g.H(gx, Math.round(gyy)));
if (gx < 0 || gx >= W || sy2 < 0 || sy2 >= H) continue;
spShadow[sy2 * W + gx] = 1;
}
}
}
const col = new Float32Array(N * 3);
const flat = new Float32Array(scene.noStages ? 3 : N * 3);
const lit = new Float32Array(scene.noStages ? 3 : N * 3);
const ctx = { scene, g, x: 0, y: 0, gx: 0, gy: 0, h: 0, kind: 0, k: 0, span: 0, light: 0, cell: 0, ao: 0 };
for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
const p = y * W + x;
if (!pKind[p]) { col.set(scene.void || [10, 10, 14], p * 3); continue; }
const gy = pGy[p], mat = scene.mats[pMat[p]];
ctx.x = x; ctx.y = y; ctx.gx = x; ctx.gy = gy; ctx.h = pH[p]; ctx.kind = pKind[p]; ctx.k = pK[p]; ctx.span = pSpan[p];
ctx.cell = g.i(x, G.clamp(gy, scene.gy0, scene.gy1 - 1));
let light = 0;
if (pKind[p] === 1) {
const dx = (g.H(x + 1, gy) - g.H(x - 1, gy)) * 0.5, dy = (g.H(x, gy + 1) - g.H(x, gy - 1)) * 0.5;
const nx = -dx, ny = -dy, nz = 1, nl = Math.hypot(nx, ny, nz);
const dot = (nx * L3[0] + ny * L3[1] + nz * L3[2]) / nl;
light = G.clamp((dot - L3[2]) * (L.slopeGain || 5), -2.2, 1.6);
let ao = 0; const hc = pH[p];
for (const [ox, oy, w] of [[0, -1, 1], [0, -2, 0.6], [-1, -1, 0.5], [1, -1, 0.5], [-1, 0, 0.5], [1, 0, 0.5], [0, -3, 0.35]]) {
const d = g.H(x + ox, gy + oy) - hc; if (d > 1.2) ao += Math.min(d, 8) * w;
}
light -= Math.min(1.6, ao * 0.09);
if (y + 1 < H && pKind[p + W] && pGy[p + W] - gy > 3 && pH[p + W] > pH[p] + 1.5) light -= 1.2;
} else {
const t = pK[p] / Math.max(1, pSpan[p]);
light = (L.faceLight || -0.4) - t * 0.9 + (pK[p] === 1 ? 0.5 : 0);
}
if (!scene.noStages) {
ctx.light = 0;
const base = mat.color(ctx);
flat[p * 3] = base[0]; flat[p * 3 + 1] = base[1]; flat[p * 3 + 2] = base[2];
}
ctx.light = light;
let c = mat.color(ctx);
if (!scene.noStages) { lit[p * 3] = c[0]; lit[p * 3 + 1] = c[1]; lit[p * 3 + 2] = c[2]; }
const sh = Math.max(shadow[p], spShadow[p]) * (L.shadowAlpha ?? 1) * (mat.shadowMul ?? 1);
const sun = L.sunTint || [1, 1, 1], amb = L.shadowTint || [0.6, 0.62, 0.8];
c = [c[0] * G.lerp(sun[0], amb[0], sh), c[1] * G.lerp(sun[1], amb[1], sh), c[2] * G.lerp(sun[2], amb[2], sh)];
col[p * 3] = c[0]; col[p * 3 + 1] = c[1]; col[p * 3 + 2] = c[2];
}
const spriteMask = new Uint8Array(N);
const pDepth = Float32Array.from(pGy);
const sun = L.sunTint || [1, 1, 1], amb = L.shadowTint || [0.6, 0.62, 0.8];
for (const sp of sprites) {
const s = sp.s, ox = Math.round(sp.x) - s.ax, oy = Math.round(sp.gy - sp.z0 - sp.lift) - s.ay;
for (let yy = 0; yy < s.h; yy++) for (let xx = 0; xx < s.w; xx++) {
const c = s.px[yy * s.w + xx]; if (!c) continue;
const X = ox + xx, Y = oy + yy; if (X < 0 || Y < 0 || X >= W || Y >= H) continue;
const p = Y * W + X;
if (!sp.overlay && pKind[p] && pGy[p] > sp.gy + 0.5 && !spriteMask[p]) continue;
let r = c[0], gg = c[1], b = c[2];
let sh = 0;
if (sp.recv) sh = Math.max(shadow[p], spShadow[p]) * (L.shadowAlpha ?? 1);
const t = sp.tint || sun;
r *= G.lerp(t[0], amb[0], sh); gg *= G.lerp(t[1], amb[1], sh); b *= G.lerp(t[2], amb[2], sh);
if (c.length === 4) { const a = c[3]; col[p * 3] = G.lerp(col[p * 3], r, a); col[p * 3 + 1] = G.lerp(col[p * 3 + 1], gg, a); col[p * 3 + 2] = G.lerp(col[p * 3 + 2], b, a); }
else { col[p * 3] = r; col[p * 3 + 1] = gg; col[p * 3 + 2] = b; if (!sp.overlay) { spriteMask[p] = 1; pDepth[p] = sp.depth ?? sp.gy; } }
}
}
const toCanvas = (buf) => {
const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
const cx = cv.getContext('2d'), im = cx.createImageData(W, H);
for (let p = 0; p < N; p++) { im.data[p * 4] = buf[p * 3]; im.data[p * 4 + 1] = buf[p * 3 + 1]; im.data[p * 4 + 2] = buf[p * 3 + 2]; im.data[p * 4 + 3] = 255; }
cx.putImageData(im, 0, 0); return cv;
};
const shadowMask = new Uint8Array(N);
for (let p = 0; p < N; p++) if (Math.max(shadow[p], spShadow[p]) > 0.5) shadowMask[p] = 1;
if (scene.noStages) return { W, H, g, col, canvas: toCanvas(col), pGy, pH, pKind, pDepth, shadowMask, toCanvas };
return { W, H, g, col, canvas: toCanvas(col), flat: toCanvas(flat), lit: toCanvas(lit), pGy, pH, pKind, pDepth, shadowMask, toCanvas };
};
G.post = function (lowCanvas, opts) {
const S = opts.scale || 3, W = lowCanvas.width * S, H = lowCanvas.height * S;
const cv = document.createElement('canvas'); cv.width = W; cv.height = H;
const c = cv.getContext('2d');
c.imageSmoothingEnabled = false; c.drawImage(lowCanvas, 0, 0, W, H);
const P = opts.fx || {};
const layer = () => { const l = document.createElement('canvas'); l.width = W; l.height = H; return l; };
if (P.clouds) {
const n = document.createElement('canvas'); const nw = 64, nh = 36; n.width = nw; n.height = nh;
const nc = n.getContext('2d'), im = nc.createImageData(nw, nh);
for (let y = 0; y < nh; y++) for (let x = 0; x < nw; x++) {
const v = G.fbm(x / 14 + P.clouds.seed, y / 9, 7, 4), a = G.smooth(0.5, 0.68, v);
const k = (y * nw + x) * 4; im.data[k] = 255; im.data[k + 1] = 255; im.data[k + 2] = 255; im.data[k + 3] = 0;
const sh = P.clouds.color || [70, 80, 120];
im.data[k] = sh[0]; im.data[k + 1] = sh[1]; im.data[k + 2] = sh[2]; im.data[k + 3] = a * 255 * P.clouds.alpha;
}
nc.putImageData(im, 0, 0);
c.save(); c.globalCompositeOperation = 'multiply'; c.imageSmoothingEnabled = true; c.filter = 'blur(18px)';
c.drawImage(n, -40, -40, W + 80, H + 80); c.restore();
}
if (P.haze) {
const gr = c.createLinearGradient(0, 0, 0, H);
P.haze.stops.forEach(([t, col]) => gr.addColorStop(t, col));
c.save(); c.globalCompositeOperation = P.haze.mode || 'source-over'; c.fillStyle = gr; c.fillRect(0, 0, W, H); c.restore();
}
if (P.fog) {
const l = layer(), lc = l.getContext('2d');
const n = document.createElement('canvas'), nw = 96, nh = 54; n.width = nw; n.height = nh;
const nc = n.getContext('2d'), im = nc.createImageData(nw, nh);
for (let y = 0; y < nh; y++) for (let x = 0; x < nw; x++) {
const v = G.fbm(x / 22 + 3.1, y / 6 + 1.7, 11, 5);
const depth = 1 - y / nh;
const a = G.clamp(G.smooth(0.45, 0.8, v) * (0.12 + 0.8 * depth * depth) + P.fog.base * Math.pow(depth, 1.6), 0, 1);
const k = (y * nw + x) * 4; const fc = P.fog.color;
im.data[k] = fc[0]; im.data[k + 1] = fc[1]; im.data[k + 2] = fc[2]; im.data[k + 3] = a * 255 * P.fog.alpha;
}
nc.putImageData(im, 0, 0);
lc.imageSmoothingEnabled = true; lc.filter = 'blur(10px)'; lc.drawImage(n, -30, -30, W + 60, H + 60);
c.drawImage(l, 0, 0);
}
if (P.glow) {
c.save(); c.globalCompositeOperation = 'screen';
const [gx, gy] = [P.glow.x * W, P.glow.y * H];
const rg = c.createRadialGradient(gx, gy, 0, gx, gy, P.glow.r * W);
rg.addColorStop(0, P.glow.color); rg.addColorStop(1, 'rgba(0,0,0,0)');
c.fillStyle = rg; c.fillRect(0, 0, W, H);
if (P.glow.rays) {
c.filter = 'blur(14px)';
for (let i = 0; i < P.glow.rays; i++) {
const a0 = P.glow.rayAngle + (G.hash(i, 3, 9) - 0.5) * 0.5, wdt = 0.012 + G.hash(i, 5, 9) * 0.03;
c.beginPath(); c.moveTo(gx, gy);
c.lineTo(gx + Math.cos(a0 - wdt) * W * 1.6, gy + Math.sin(a0 - wdt) * W * 1.6);
c.lineTo(gx + Math.cos(a0 + wdt) * W * 1.6, gy + Math.sin(a0 + wdt) * W * 1.6);
c.closePath(); c.fillStyle = P.glow.rayColor; c.globalAlpha = 0.35 + G.hash(i, 7, 9) * 0.5; c.fill();
}
}
c.restore();
}
if (P.grade) {
const g = P.grade;
c.save(); c.filter = `saturate(${g.sat ?? 1}) contrast(${g.con ?? 1}) brightness(${g.bri ?? 1})`;
c.drawImage(cv, 0, 0); c.restore();
if (g.tint) { c.save(); c.globalCompositeOperation = g.tintMode || 'soft-light'; c.fillStyle = g.tint; c.globalAlpha = g.tintA ?? 0.3; c.fillRect(0, 0, W, H); c.restore(); }
}
if (P.bloom) {
const l = layer(), lc = l.getContext('2d');
lc.filter = `brightness(${P.bloom.pre || 1.2}) contrast(${P.bloom.con || 2.6}) blur(${P.bloom.r || 10}px)`;
lc.drawImage(cv, 0, 0);
c.save(); c.globalCompositeOperation = 'screen'; c.globalAlpha = P.bloom.a || 0.18; c.drawImage(l, 0, 0); c.restore();
}
if (P.dof) {
const l = layer(), lc = l.getContext('2d');
lc.filter = `blur(${P.dof.r || 3}px)`; lc.drawImage(cv, 0, 0); lc.filter = 'none';
lc.globalCompositeOperation = 'destination-in';
const gr = lc.createLinearGradient(0, 0, 0, H);
gr.addColorStop(0, 'rgba(0,0,0,1)'); gr.addColorStop(P.dof.top, 'rgba(0,0,0,0)');
gr.addColorStop(1 - P.dof.bottom, 'rgba(0,0,0,0)'); gr.addColorStop(1, 'rgba(0,0,0,0.85)');
lc.fillStyle = gr; lc.fillRect(0, 0, W, H);
c.drawImage(l, 0, 0);
}
if (P.vignette) {
const rg = c.createRadialGradient(W / 2, H * 0.48, W * 0.28, W / 2, H / 2, W * 0.75);
rg.addColorStop(0, 'rgba(0,0,0,0)'); rg.addColorStop(1, P.vignette);
c.fillStyle = rg; c.fillRect(0, 0, W, H);
}
return cv;
};
})();
