(function () {
const { ramp, hex, pick, clamp, Sprite, hash } = G;
const Rig = (G.Rig = {});
const RING = Array.from({ length: 192 }, (_, i) => { const a = (i >> 1) / 96 * 2 * Math.PI; return i & 1 ? Math.sin(a) : Math.cos(a); });
const LS = (() => { const v = [-0.6, -0.62, 0.5]; const l = Math.hypot(...v); return v.map(a => a / l); })();
const V = {
add: (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]],
sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]],
mul: (a, s) => [a[0] * s, a[1] * s, a[2] * s],
dot: (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2],
norm: a => { const l = Math.sqrt(a[0] * a[0] + a[1] * a[1] + a[2] * a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; },
lerp: (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t],
};
Rig.V = V;
Rig.outfits = {
august: {
skin: ramp(['#5e3127', '#8c4f3c', '#bd7f5f', '#dca382', '#f0c6a2']),
hair: ramp(['#2a140e', '#482216', '#6c3520', '#8f4c2b']),
cap: ramp(['#29231c', '#3f362b', '#594d3b', '#75664e', '#928367', '#ab9c7c']),
top: ramp(['#10292a', '#183e3d', '#215653', '#2c6f69', '#3c8980', '#55a196']),
sleeve: null,
collar: ramp(['#8c8676', '#b9b2a0', '#ddd6c4', '#f2ecdc']),
legs: ramp(['#3f3628', '#5b4f3b', '#7b6c50', '#9b8a68', '#b8a882', '#cfc19d']),
shoes: ramp(['#1a110d', '#2f1f17', '#4a3022', '#664530', '#80603f']),
gloveL: ramp(['#8f8f93', '#bdbdbd', '#e2e1dc', '#f7f6f1']),
capStyle: 'flat',
},
moira: {
skin: ramp(['#5b2f25', '#8a4b39', '#c07d5d', '#e2a684', '#f4cbaa']),
hair: ramp(['#34130b', '#561f12', '#7e3219', '#a74a23', '#c86734']),
cap: ramp(['#2a0f16', '#45161f', '#651f29', '#842c33', '#a33f3f']),
top: ramp(['#26152c', '#3a2142', '#52305b', '#6b4274', '#86598e']),
sleeve: ramp(['#1c1021', '#2c1934', '#3f2549', '#55345f', '#6c4777']),
collar: ramp(['#3a1a10', '#5a2a18', '#7e3a20', '#a04c2a']),
legs: ramp(['#111526', '#191e33', '#232a44', '#2f3858', '#3d486c']),
shoes: ramp(['#100c0b', '#1e1714', '#30251f', '#45362c']),
gloveL: null,
capStyle: 'beanie', ponytail: true, longHair: true,
},
};
const mk = (o) => Object.assign({ capStyle: 'flat', gloveL: null, sleeve: null }, o);
Object.assign(Rig.outfits, {
local1: mk({ skin: Rig.outfits.august.skin, hair: ramp(['#1e1a18', '#2f2925', '#463d36', '#5e544b']), cap: ramp(['#1c2230', '#283146', '#36425c', '#475674', '#5b6c8c']),
top: ramp(['#141b2b', '#1d2740', '#283657', '#36476f', '#485c88']), collar: ramp(['#141b2b', '#1d2740', '#283657', '#36476f']),
legs: ramp(['#2a2622', '#3b3530', '#4f4840', '#655c52', '#7a7064']), shoes: Rig.outfits.august.shoes }),
local1b: mk({ skin: ramp(['#3e2318', '#5e3423', '#7f4a33', '#9c6446', '#b67d5a']), hair: ramp(['#0f0c0b', '#1d1714', '#2b231e', '#3a302a']), capStyle: 'none',
top: ramp(['#5a3a0c', '#80540f', '#a87318', '#cc9325', '#e5b13d']), collar: ramp(['#5a3a0c', '#80540f', '#a87318', '#cc9325']),
cap: ramp(['#0f0c0b', '#1d1714', '#2b231e', '#3a302a', '#4a3e36']),
legs: ramp(['#14161c', '#1e2129', '#2a2e38', '#383d4a', '#484e5e']), shoes: ramp(['#0e0e10', '#1a1a1e', '#28282e', '#38383f']) }),
local2: mk({ skin: Rig.outfits.moira.skin, hair: ramp(['#5a4a2e', '#7c6840', '#a08a56', '#c4ad74', '#dcc897']), capStyle: 'beanie',
cap: ramp(['#0f2a2a', '#163b3b', '#1f4f4e', '#2a6462', '#377a77']),
top: ramp(['#4a0f14', '#6b1820', '#8e222b', '#b03238', '#cc4a48']), collar: ramp(['#4a0f14', '#6b1820', '#8e222b', '#b03238']),
legs: ramp(['#1b1c24', '#262833', '#333644', '#424657', '#53586b']), shoes: Rig.outfits.moira.shoes }),
local3: mk({ skin: Rig.outfits.august.skin, hair: ramp(['#d0d0d0', '#a8a8ac', '#e6e6e6', '#f4f4f4']), capStyle: 'flat',
cap: ramp(['#3a3226', '#52483a', '#6e624f', '#8a7c66', '#a69880']),
top: ramp(['#1d3220', '#28452b', '#355a37', '#447046', '#568758']), collar: ramp(['#8c8676', '#b9b2a0', '#ddd6c4', '#f2ecdc']),
legs: ramp(['#3a3530', '#4e4840', '#655d53', '#7d7467', '#958b7c']), shoes: Rig.outfits.august.shoes }),
});
const STEEL = ramp(['#4c4f57', '#7d828b', '#b5bac2', '#e6e9ec']);
const SPECS = ramp(['#2a2a30', '#6e7a88', '#b8c6d6', '#e8f0f8']);
const GRIP = ramp(['#101010', '#222222', '#363636']);
const WOODH = ramp(['#0d0f16', '#1c2130', '#313a52', '#56648a', '#b9c6e4']), SOLE = ramp(['#4a4038', '#7d7063', '#b3a593', '#d8ccb8']), GRAPH = ramp(['#3d4150', '#6d7385', '#a3a9b8', '#ccd1db']);
const DARKH = ramp(['#23262e', '#3d424d', '#666d7a', '#a4acb8']);
const IRONH = ramp(['#2f323a', '#565b65', '#868c97', '#b8bec8']), SHAFT = [148, 153, 163];
const WEDGEH = ramp(['#262b36', '#434b5b', '#6c7689', '#b4bfd2']);
const HEADS = { plain: { r: [0.55, 0.8], at: [0, 2.3], c: IRONH }, driver: { r: [1.2, 1.3], at: [0.2, 2.0], c: WOODH, deep: 1.1, lit: 4 }, wood: { r: [0.85, 0.75], at: [0.1, 1.5], c: WOODH, deep: 0.45, sole: true }, iron: { r: [0.42, 0.68], at: [0, 2.3], c: IRONH },
wedge: { r: [0.6, 1.2], at: [0, 2.2], c: WEDGEH, lit: 3 }, putter: { r: [0.5, 0.5], at: [-1.2, 2.0], c: DARKH, base: 1.7 } };
const PROP = ramp(['#6e5410', '#a8801a', '#d8aa2a', '#f2cf55', '#fbe89a']), GRIPR = ramp(['#141418', '#1e1e24', '#2a2a30', '#36363e']);
const PUSHC = ramp(['#1c2a3c', '#2e4560', '#466484', '#6a88a8']);
const PUSH_AT = [0, 17.4, 5.6];
const POLE = ramp(['#8a857c', '#c9c3b6', '#f4efe4']), LENSW = ramp(['#6e6c66', '#a9a69e', '#d8d5cc', '#efece4']), CAMBOX = ramp(['#3c3f46', '#5a5e66', '#80858e', '#a9aeb6', '#cfd3d8']);
const FUR = ramp(['#4a4744', '#6e6a64', '#938e86', '#b4aea4']), PAPER = ramp(['#b8b2a2', '#d8d2c2', '#efe9da', '#fbf7ec']);
const CUPROWS = [
'...443333322...',
'.33410000014221',
'3__444333322__1',
'3__344333221__1',
'3__344333221__1',
'3__334332211__1',
'.3__3433221__1.',
'..33_33221_11..',
'....3332211....',
'......321......',
'......321......',
'....3433221....',
'....KKKkkkk....'];
Rig.cup = (put, cx, by, T, P) => {
const air = [];
CUPROWS.forEach((r, j) => { for (let i = 0; i < r.length; i++) {
const c = r[i], x = cx - (r.length >> 1) + i, y = by - CUPROWS.length + 1 + j;
if (c === '_') air.push([x, y]); else if (c !== '.') put(x, y, c === 'k' ? P[0] : c === 'K' ? P[1] : T[+c]);
} });
return air;
};
const TROPHY = ramp(['#5a3c0c', '#8e6418', '#c08e2a', '#e6be52', '#f8e49a']);
const RAKE = ramp(['#3a2a1c', '#5c4430', '#8a6a48', '#b08c62']);
const MOWER = ramp(['#4a1410', '#7a2418', '#a8392a', '#cc5a3e', '#e48662']);
const CATCH = ramp(['#5c6064', '#868b90', '#b0b5ba', '#d6dadd']);
const ZIP = hex('#e6e0cf'), TOORIE = ramp(['#4a0f10', '#7d1b1a', '#b8322e', '#d8544a']);
const LENS = ramp(['#0b0c12', '#151a28', '#24324e', '#46658f', '#9cc0dc']);
const CAMP = [
'.ll...',
'lm....',
'......',
'...ll.',
'....lm',
'......',
];
const SOFT = new Map(), lumR = r => { const c = r[Math.min(2, r.length - 1)]; return c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11; };
function softer(a, b) {
let m = SOFT.get(a); if (!m) SOFT.set(a, m = new Map()); let q = m.get(b);
if (!q) { const la = lumR(a), lb = lumR(b), g = Math.max(0.6, (la + (lb < la ? -34 : 34)) / (la || 1));
m.set(b, q = a.map((c, i) => G.mix(c.map(v => Math.min(255, v * g)), b[Math.min(b.length - 1, Math.round(i * (b.length - 1) / (a.length - 1)))], 0.3).map(Math.round))); }
return q;
}
Rig.softer = softer;
const LEAF2 = ['.gg...', 'ggd..s', '.d..st', '......', '....gg', '.s.ggd', 'st..d.', '......'];
const P = (Rig.poses = {});
const base = {
ankleL: [3.2, 1.2, -9], ankleR: [-3.2, 1.2, -9], toeL: [4.0, 0.5, -6.3], toeR: [-3.6, 0.5, -6.3],
};
P.address = Object.assign({}, base, {
kneeL: [3.0, 8.8, -7.6], kneeR: [-3.0, 8.8, -7.6], hipL: [2.6, 16, -10.4], hipR: [-2.6, 16, -10.4],
chest: [0, 23.4, -6.6], shL: [3.8, 24.4, -5.8], shR: [-3.6, 23.8, -6.1], neck: [0, 25.9, -4.9],
head: [0, 28.4, -3.1], face: [0, -0.78, 0.62], elL: [2.0, 19.4, -3.7], elR: [-1.7, 19.6, -4.3],
handL: [0.9, 15.0, -2.7], handR: [0.5, 14.0, -2.5], club: [0.2, 0.6, 0.1],
});
P.top = Object.assign({}, base, {
ankleL: [3.0, 1.7, -8.8], toeL: [3.4, 0.5, -6.2],
kneeL: [1.2, 8.8, -7.0], kneeR: [-3.0, 8.9, -7.9], hipL: [1.9, 16.2, -8.4], hipR: [-1.9, 16.0, -12.2],
chest: [-0.4, 23.6, -7.4], shL: [0.6, 23.2, -3.4], shR: [-0.8, 25.4, -10.6], neck: [-0.2, 26.0, -5.1],
head: [-0.3, 28.5, -3.3], face: [0.1, -0.74, 0.66], elL: [-2.6, 26.0, -4.6], elR: [-5.0, 23.8, -10.4],
handL: [-5.2, 29.6, -7.4], handR: [-5.6, 29.2, -8.2], club: [6.4, 29.6, -11.6],
});
P.impact = Object.assign({}, base, {
ankleR: [-2.7, 2.4, -8.7], toeR: [-1.4, 0.5, -7.0],
kneeL: [3.4, 9.2, -8.3], kneeR: [-1.4, 8.5, -7.0], hipL: [2.6, 16.2, -11.9], hipR: [-2.0, 15.8, -8.8],
chest: [0.6, 23.4, -6.9], shL: [3.8, 24.8, -7.0], shR: [-3.0, 23.2, -5.0], neck: [0.2, 25.9, -5.0],
head: [-0.2, 28.4, -3.3], face: [0.05, -0.76, 0.64], elL: [2.6, 19.4, -4.1], elR: [-0.6, 19.0, -3.6],
handL: [1.9, 14.8, -2.6], handR: [1.4, 13.9, -2.4], club: [0.5, 0.6, 0.15],
});
P.finish = Object.assign({}, base, {
ankleR: [-2.0, 3.6, -8.6], toeR: [-3.4, 0.5, -8.8],
kneeL: [3.6, 8.9, -9.0], kneeR: [0.8, 8.8, -8.2], hipL: [2.4, 16.6, -11.6], hipR: [2.0, 16.4, -6.6],
chest: [3.0, 24.4, -9.2], shL: [2.2, 25.2, -12.8], shR: [3.8, 24.8, -5.8], neck: [3.2, 26.6, -9.0],
head: [3.6, 29.2, -9.0], face: [0.98, 0.05, 0.18], elL: [0.4, 28.0, -14.6], elR: [4.4, 28.6, -9.4],
handL: [1.0, 31.6, -11.8], handR: [1.4, 30.8, -11.0], club: [-8.6, 25.4, -14.6],
});
P.stand = {
ankleL: [2.0, 1.1, 0], ankleR: [-2.0, 1.1, 0], toeL: [2.3, 0.5, 2.4], toeR: [-2.3, 0.5, 2.4],
kneeL: [1.9, 8.4, 0.3], kneeR: [-1.9, 8.4, 0.3], hipL: [2.3, 15.2, 0], hipR: [-2.3, 15.2, 0],
chest: [0, 22.2, 0], shL: [3.5, 23.2, 0], shR: [-3.5, 23.2, 0], neck: [0, 24.8, 0.2],
head: [0, 27.4, 0.4], face: [0, -0.12, 1], elL: [4.3, 18.8, 0.5], elR: [-4.4, 18.9, -0.3],
handL: [4.4, 14.8, 1.0], handR: [-4.9, 15.4, 0.8], bag: [[-7.4, 0.5, 2.2], [-6.6, 16.5, 0.2]],
};
P.watch = Object.assign({}, P.stand, { elL: [3.6, 19.2, 1.6], handL: [1.2, 17.4, 2.6], elR: [-3.6, 19.2, 1.6], handR: [-1.0, 17.0, 2.6], bag: undefined });
delete P.watch.bag;
P.wear = Object.assign({}, P.watch, { elL: [7, 19.6, -0.6], handL: [3.9, 16.6, 1.2], elR: [-7, 19.6, -0.6], handR: [-3.9, 16.6, 1.2] });
P.wearLook = Object.assign({}, P.watch, { elL: [5.6, 19.2, 0.6], handL: [6.8, 15.8, 2.2], elR: [-5.6, 19.2, 0.6], handR: [-6.8, 15.8, 2.2], face: [0, -0.6, 1], head: [0, 27.1, 0.9] });
Rig.lightFrom = (sun, view = {}, soft = 0) => {
const F = V.norm([view.F ? view.F[0] : 1, 0, view.F ? view.F[1] : 0]), R = [-F[2], 0, F[0]], B = [-F[0], 0, -F[2]];
const ph = Math.atan(view.tilt ?? 0.55), c = Math.cos(ph), s = Math.sin(ph), S = V.norm(sun);
const U = V.add(V.mul([0, 1, 0], c), V.mul(B, -s)), T = V.add(V.mul(B, c), V.mul([0, 1, 0], s));
return { dir: [V.dot(S, R), -V.dot(S, U), V.dot(S, T)], soft };
};
Rig.sunDir = (azDeg, elDeg) => { const a = azDeg * Math.PI / 180, e = elDeg * Math.PI / 180; return [Math.cos(a) * Math.cos(e), Math.sin(e), Math.sin(a) * Math.cos(e)]; };
Rig.lightKey = light => (light && light.dir ? V.norm(light.dir).map(v => Math.round(v * 6)).join(',') + '/' + Math.round((light.soft || 0) * 4) : 'rig');
Rig.project = (pt, view = {}, anchor = [0, 0, -9]) => {
const F = V.norm([view.F ? view.F[0] : 1, 0, view.F ? view.F[1] : 0]), R = [-F[2], 0, F[0]], B = [-F[0], 0, -F[2]], tilt = view.tilt ?? 0.55;
const pr = q => [V.dot(q, R), -q[1] + V.dot(q, B) * tilt], a = pr(anchor), b = pr(pt); return [b[0] - a[0], b[1] - a[1]];
};
Rig.LEAD_END = [-7.5, 0, 4.5];
Rig.lerpPose = (a, b, t) => { const o = {}; for (const k in a) o[k] = Array.isArray(a[k][0]) ? a[k].map((v, i) => V.lerp(v, b[k][i], t)) : V.lerp(a[k], b[k], t); return o; };
Rig.rotatePose = (pose, yaw) => {
const c = Math.cos(yaw), s = Math.sin(yaw), rot = p => [p[0] * c + p[2] * s, p[1], -p[0] * s + p[2] * c];
const o = {}; for (const k in pose) o[k] = Array.isArray(pose[k][0]) ? pose[k].map(rot) : (k === 'face' ? rot(pose[k]) : rot(pose[k])); return o;
};
function ringRow(buf, Wd, Hd, s, f, sR, fR, cR, sB, fB, cB, cy, rs, rf, oy, tilt, nudge, id, v, L, turn, P) {
const depth = buf.depth, part = buf.part, px = buf.px, face = buf.face, na = RING.length / 2, lift$ = tilt * 0.62, s0 = s[0], s1 = s[1], s2 = s[2], f0 = f[0], f1 = f[1], f2 = f[2];
const l0 = P.LV[0], l1 = P.LV[1], l2 = P.LV[2], LK = P.LK, folds = P.pleat && !P.plain && v > 0.24, belt = v < (P.dress ? 0.1 : 0.13), tex = P.legTex && v > 0.1 ? P.legTex : null, stripe = !tex && P.top2 && Math.floor(v * L) % 3 === 2 ? [P.top2, 0] : null;
for (let i = 0; i < na; i++) {
const ca = RING[i * 2], sa = RING[i * 2 + 1], U = ca * rs, T = sa * rf, oB = sB * U + fB * T, z = cB + oB, x = Math.floor(sR * U + fR * T + cR), y = Math.floor(-(cy + s1 * U + f1 * T) + z * tilt - oB * lift$ + oy);
if (x < 0 || y < 0 || x >= Wd || y >= Hd) continue;
const k = y * Wd + x, d = z + 0.5 + nudge; if (d < depth[k]) continue;
const u$ = ca / rs, w$ = sa / rf, nB = sB * u$ + fB * w$, n1 = s1 * u$ + f1 * w$, n0 = s0 * u$ + f0 * w$, n2 = s2 * u$ + f2 * w$;
const nl = Math.sqrt(n0 * n0 + n1 * n1 + n2 * n2) || 1, nz = nB / nl; if (nz < -0.12) continue;
const a = i / na * 2 * Math.PI, l = (sR * u$ + fR * w$) / nl * l0 - n1 / nl * l1 + nz * l2, base = 2.55 + (l - 0.45) * 2.2 * LK;
const g = folds ? (((a / (2 * Math.PI) * P.N + turn * v * 0.6 + 0.5) % 1) + 1) % 1 : 0.5, fold = !P.pleat ? 0 : P.dark ? (g < 0.3 ? -1.2 : g < 0.62 ? 1.35 : 0.3) : g < 0.3 ? -1.55 : g < 0.6 ? 0.35 : 0;
const tl = tex ? tex(v * L, 0, x, y) : stripe;
depth[k] = d; part[k] = id; face[k] = 0;
px[k] = belt ? pick(P.band, 2.4 + P.bs + (l - 0.45) * LK, x, y, 0.3) : pick(tl ? tl[0] : P.legs, base + (tl ? tl[1] : fold) - (v > 0.94 ? 0.35 : 0), x, y, 0.35);
}
}
function over(part, depth, rod, p, d, k, low, arms) {
const q = part[k]; if (q === p || q < 0) return false; const t = rod[q]; return t !== 1 && depth[k] - d > (t > 1 && p < low ? -1.6 : t === 3 && p < arms ? 0 : 1.6);
}
function seams(px, out, part, depth, own, skin, Wd, low, club, all) {
for (let k = 0; k < px.length; k++) { const c = px[k]; if (!c || out[k] === c) continue;
const q = part[k], me = own[q]; if (q < low || q >= club || me === skin) continue;
let on = all; for (let n = 0; n < 4 && !on; n++) { const j = n < 2 ? k - 1 + n * 2 : k + (n * 2 - 5) * Wd, r = part[j]; on = r >= 0 && r !== q && own[r] !== me && depth[k] - depth[j] > -1.6; }
out[k] = on ? [c[0] * 0.72, c[1] * 0.68, c[2] * 0.64] : c; }
}
const GEM = [[0, -2], [-1, -1], [0, -1], [1, -1], [-2, 0], [-1, 0], [0, 0], [1, 0], [2, 0], [-1, 1], [0, 1], [1, 1], [0, 2]];
const lum = c => c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11;
function flatTone(a, b) { const m = lum(a[Math.min(2, a.length - 1)]), far = L => L.reduce((p, q) => (Math.abs(lum(q) - m) > Math.abs(lum(p) - m) ? q : p)), t = far(b.slice(2, 4)); return Math.abs(lum(t) - m) >= 50 ? t : far(b.slice(1)); }
const NUDGE = [[0, 0], [-1, 0], [1, 0], [0, -1], [0, 1], [-1, -1], [1, -1], [-1, 1], [1, 1]];
function pattern(px, part, own, top, top2, kind, M, ax, ay, Wd, Hd, low, end, arms, gems) {
const on = new Uint8Array(px.length), flat = Math.abs(ax) < 0.42; if (flat) { ax = 0; ay = -1; }
const cloth = k => { const q = part[k]; return q >= low && q < end && own[q] === top && top.indexOf(px[k]) >= 0; };
const dye = k => { const i = top.indexOf(px[k]) - (top.length - top2.length); px[k] = top2[Math.max(1, Math.min(top2.length - 1, i))]; };
const L = [], steep = !flat && Math.abs(ay) > 0.42, sg = ax * ay < 0 ? -1 : 1;
if (kind === 'stripes') {
const add = k => { on[k] = 1; L.push(k); }, wrap = (v, n) => ((v % n) + n) % n;
for (let k = 0; k < px.length; k++) if (px[k] && cloth(k)) { const x = (k % Wd) - M[0], y = ((k / Wd) | 0) - M[1];
if (flat ? y > 1 && y % 3 === 2 : steep ? wrap(x + y * sg, 5) < 2 : wrap(x, 3) === 0) add(k); }
for (const [q, x, y] of arms) for (let k = 0; k < px.length; k++) if (part[k] === q && top.indexOf(px[k]) >= 0) { const Y = ((k / Wd) | 0) - (flat ? M[1] : y); if (flat ? Y > 1 && Y % 3 === 2 : wrap(Y, 3) === 2) add(k); }
} else {
const at = [], tone = flatTone(top, top2), clear = (x0, y0) => at.every(([x, y]) => Math.abs(x0 - x) + Math.abs(y0 - y) >= 6);
const cut = (x0, y0) => { const S = []; for (const [x, y] of GEM) { const k = (y0 + y) * Wd + x0 + x; if (k >= 0 && k < px.length && px[k] && cloth(k)) S.push(k); } return S; };
const put = (S, X, Y) => { at.push([X, Y]); for (const k of S) { on[k] = 1; px[k] = tone; } };
for (const [gx, gy] of gems) { let best = null, X = 0, Y = 0;
for (const [jx, jy] of NUDGE) { const x0 = gx + jx, y0 = gy + jy; if (!clear(x0, y0)) continue;
const S = cut(x0, y0); if (!best || S.length > best.length) { best = S; X = x0; Y = y0; } if (S.length === GEM.length) break; }
if (best && best.length >= 10) put(best, X, Y); }
while (at.length < 2) { let best = null, X = 0, Y = 0, far = 0;
for (let y0 = M[1] - 7; y0 <= M[1] + 8; y0++) for (let x0 = M[0] - 8; x0 <= M[0] + 8; x0++) { if (!clear(x0, y0)) continue;
const S = cut(x0, y0), f = Math.abs(x0 - M[0]) + Math.abs(y0 - M[1]); if (!best || S.length > best.length || (S.length === best.length && f < far)) { best = S; X = x0; Y = y0; far = f; } }
if (!best || best.length < (at.length ? 9 : 7)) break; put(best, X, Y); }
return on;
}
const seen = new Uint8Array(px.length);
for (const k0 of L) { if (seen[k0]) continue; const S = [k0]; seen[k0] = 1;
for (let i = 0; i < S.length; i++) for (const n of [1, -1, Wd, -Wd, Wd + 1, Wd - 1, -Wd + 1, -Wd - 1]) { const j = S[i] + n; if (on[j] && !seen[j]) { seen[j] = 1; S.push(j); } }
if (S.length > 2) for (const k of S) dye(k); }
return on;
}
function scraps(px, raw, part, own, top, on, Wd, min) {
const N = [1, -1, Wd, -Wd, Wd + 1, Wd - 1, -Wd + 1, -Wd - 1], end = px.length - Wd, shirt = k => px[k] && part[k] >= 0 && own[part[k]] === top;
const is = k => on[k] === 1 && shirt(k) && px[k][1] > raw[k][1] * 0.8;
const off = k => { let to = -1; for (const n of N) { const j = k + n; if (shirt(j) && !on[j] && (to < 0 || px[j][1] > px[to][1])) to = j; } on[k] = 0; if (to >= 0) px[k] = px[to]; };
for (let k0 = Wd; k0 < end; k0++) { if (!is(k0)) continue; const S = [k0]; on[k0] = 2;
for (let i = 0; i < S.length; i++) for (const n of N) { const j = S[i] + n; if (is(j)) { on[j] = 2; S.push(j); } }
if (S.length < min) S.forEach(off); }
for (let k = Wd; k < end; k++) if (on[k] === 1 && shirt(k) && N.every(n => on[k + n] !== 2)) off(k);
}
function hem(px, part, own, top, belt, Y, Wd, low, end, out) {
let id = -1; for (let k = (Y - 4) * Wd; k < Y * Wd; k++) if (part[k] >= low && part[k] < end && own[part[k]] === top) id = part[k];
if (id < 0) return;
const y0 = Y - 2; if (out) for (let y = Y, n = 9; n > 2; y++) { n = 0; let a = -1, b = 0; for (let k = y * Wd; k < (y + 1) * Wd; k++) if (part[k] >= low && part[k] < end && own[part[k]] === top) { n++; b = k; if (a < 0) a = k; } if (n && b - a > 4) n = 9; if (n > 2) Y = y + 1; }
for (let y = y0; y <= Y; y++) for (let x = 0; x < Wd; x++) { const k = y * Wd + x, q = part[k]; if (q < 0 || q >= low || !own[q]) continue;
const i = own[q].indexOf(px[k]), c = y < Y ? top : belt; if (!c) continue;
px[k] = c[Math.max(1, Math.min(c.length - 1, (i < 0 ? 2 : i) - (y < Y ? 0 : 1)))]; part[k] = id; }
}
function slivers(px, part, own, Wd, low, arm0, club) {
const N = [1, -1, Wd, -Wd];
for (let k = Wd; k < px.length - Wd; k++) { const q = part[k]; if (q < arm0 || q >= club || !px[k]) continue;
const S = [k]; let from = -1, n = 0;
for (let i = 0; i < S.length && S.length < 3; i++) for (const d of N) { const j = S[i] + d, p = part[j]; if (!px[j]) continue; if (p >= club) n = -9; else if (p >= arm0) { if (S.indexOf(j) < 0) S.push(j); } else if (p >= low && own[p]) { from = j; n++; } }
if (S.length < 3 && n >= S.length) for (const j of S) { const p = part[j - 1], r = part[j + 1], f = px[j - 1] && p >= low && p < arm0 && own[p] ? j - 1 : px[j + 1] && r >= low && r < arm0 && own[r] ? j + 1 : from; px[j] = px[f]; part[j] = part[f]; } }
}
function glints(px, part, own, skin, Wd, low, club) {
const N = [1, -1, Wd, -Wd, Wd + 1, Wd - 1, -Wd + 1, -Wd - 1], is = k => { const q = part[k]; return q >= low && q < club && own[q] && own[q] !== skin; };
for (let k = Wd; k < px.length - Wd; k++) { const c = px[k]; if (!c || !is(k)) continue;
const l = lumR([c]); let alone = true, to = -1, tl = -1;
for (let i = 0; i < 8; i++) { const j = k + N[i], d = px[j]; if (!d || part[j] >= club) continue; const m = lumR([d]); if (l - m < (i < 4 ? 40 : 26)) { alone = false; break; } if (i < 4 && is(j) && m > tl) { to = j; tl = m; } }
if (alone && to < 0) for (let i = 0; i < 4; i++) { const j = k + N[i]; if (px[j] && part[j] >= low && part[j] < club) to = j; }
if (alone && to >= 0) { px[k] = px[to]; part[k] = part[to]; } }
}
function collar(px, raw, part, own, C, skin, top, x, y, see, side, Wd, low, end, ids, up) {
const flank = Math.abs(see) < 0.35; if (flank && !up) return;
const l = Math.round(x - 2); let y0 = Math.round(y) - 1; const hi = C.length > 4 ? 3 : 2, old = q => q >= ids[1] && q < ids[1] + 3, ok = k => part[k] >= low && part[k] < end && (own[part[k]] || old(part[k]));
const set = (X, Y, c, q) => { const k = Y * Wd + X; if (ok(k)) { px[k] = c; part[k] = q; } };
if (see > 0 || flank) for (let Y = y0 + 1; Y > y0 - 4; Y--) if (part[Y * Wd + l + 1] === ids[0] || part[Y * Wd + l + 2] === ids[0]) { y0 = Y; break; }
for (let Y = y0; Y < y0 + 4; Y++) for (let X = l - 2; X < l + 7; X++) { const k = Y * Wd + X; if (!ok(k)) continue; const q = part[k];
if (q === ids[0] && Y === y0) continue; px[k] = own[q] === C || old(q) || C.indexOf(raw[k]) >= 0 ? top[2] : raw[k]; }
if (flank) { for (let i = -1; i < 5; i++) { const q = part[y0 * Wd + l + i]; if (q === ids[0] || q === ids[1]) set(l + i, y0 + 1, C[i < 2 ? hi : hi - 1], ids[1]); } return; }
if (see < 0) { for (let i = 0; i < 4; i++) set(l + i, y0, C[i < 2 ? hi : hi - 1], ids[1]); return; }
const m = Math.round(side * 1.4), A = [[-1, 4], [0, 3], [1, 2]];
for (let j = 1; j < 3; j++) { const s = Math.round(m * j / 2), a = l + A[j][0] + s, b = l + A[j][1] + s;
for (let X = a + 1; X < b; X++) set(X, y0 + j, skin[1 + (X < l + 2 ? 1 : 0)], ids[0]);
set(a, y0 + j, C[hi], ids[1]); set(b, y0 + j, C[hi - 1], ids[1]); }
}
function specks(px, part, own, skin, Wd, Hd, low, club) {
const N = [1, -1, Wd, -Wd], end = px.length - Wd, all = [], no = new Uint8Array(own.length), C = new Uint8Array(px.length);
for (let q = low; q < club; q++) { const c = own[q]; if (c && c !== skin) { if (all.indexOf(c) < 0) all.push(c); no[q] = all.indexOf(c) + 1; } }
for (let k = 0; k < C.length; k++) if (part[k] >= 0 && px[k]) C[k] = no[part[k]];
const take = (k, j) => { if (C[k - 1] === C[j]) j = k - 1; else if (C[k + 1] === C[j]) j = k + 1; px[k] = px[j]; part[k] = part[j]; C[k] = C[j]; };
for (let k = Wd; k < end; k++) { const me = C[k]; if (!me) continue;
const a = C[k + 1], b = C[k - 1], c = C[k + Wd], d = C[k - Wd]; if (!a || !b || !c || !d || (a === me) + (b === me) + (c === me) + (d === me) > 1) continue;
const S = [k]; let from = -1, open = false;
for (let i = 0; i < S.length && S.length < 3 && !open; i++) for (const n of N) { const j = S[i] + n; if (C[j] === me) { if (S.indexOf(j) < 0) S.push(j); } else if (!C[j] || (from >= 0 && C[from] !== C[j])) open = true; else if (from < 0 || px[from][1] >= px[j][1]) from = j; }
if (!open && from >= 0 && S.length < 3) for (const j of S) take(j, from);
}
for (let n = 0; n < 3 && ends(C, px, part, Wd, end); n++);
}
function ends(C, px, part, Wd, end) {
let did = 0;
for (let k = Wd; k < end; k++) { const me = C[k]; if (me === 0) continue;
const a = C[k + 1], b = C[k - 1], c = C[k + Wd], d = C[k - Wd]; let m = 0; if (a !== 0 && a !== me) m++; if (b !== 0 && b !== me) m++; if (c !== 0 && c !== me) m++; if (d !== 0 && d !== me) m++; if (m < 3) continue;
const j = [k + 1, k - 1, k + Wd, k - Wd].filter(j => C[j] && C[j] !== me).sort((x, y) => px[x][1] - px[y][1])[1]; px[k] = px[j]; part[k] = part[j]; C[k] = C[j]; did++;
}
return did;
}
function mark(m, part, id, v) { for (let k = 0; k < m.length; k++) if (part[k] === id) m[k] = v; }
function swap(m, a, b) { for (let k = 0; k < m.length; k++) if (m[k] === a) m[k] = b; }
const EDGE = 70;
function edge(c) { const l = c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11, f = Math.min(1, EDGE / (l * 0.54)); return [c[0] * 0.55 * f, c[1] * 0.52 * f, c[2] * 0.6 * f]; }
function contour(px, out, part, depth, face, rod, Wd, Hd, low, arms) {
for (let y = 0, k = 0; y < Hd; y++) for (let x = 0; x < Wd; x++, k++) {
const p = part[k]; if (p < 0 || rod[p] === 1) continue;
const d = depth[k];
if ((x + 1 < Wd && over(part, depth, rod, p, d, k + 1, low, arms)) || (x > 0 && over(part, depth, rod, p, d, k - 1, low, arms)) || (y + 1 < Hd && over(part, depth, rod, p, d, k + Wd, low, arms)) || (y > 0 && over(part, depth, rod, p, d, k - Wd, low, arms))) {
const c = px[k]; out[k] = face[k] ? [c[0] * 0.9, c[1] * 0.84, c[2] * 0.82] : p < low && rod[arms] === 2 ? edge(c) : [c[0] * 0.55, c[1] * 0.52, c[2] * 0.6]; }
}
}
Rig.NEW = (() => { try { return !/[?&]golfers=0(?!\d)/.test(location.search); } catch (e) { return true; } })();
const HANDS = { address: { elL: [4.2, 19.0, -3.7], elR: [-3.2, 19.0, -4.3], handL: [3.6, 14.0, -2.4], handR: [3.0, 12.8, -2.1] },
putt: { elL: [4.6, 18.8, -4.2], elR: [-4.6, 18.7, -4.4], handL: [2.0, 12.9, -1.7], handR: [1.6, 11.8, -1.4] },
impact: { elL: [4.4, 19.2, -4.1], elR: [-1.6, 18.6, -3.6], handL: [4.0, 14.1, -2.4], handR: [3.4, 13.0, -2.2] },
watch: { elL: [3.9, 19.6, 1.4], elR: [-3.9, 19.6, 1.4], handL: [1.2, 18.7, 2.7], handR: [-1.0, 18.3, 2.7] } };
P.putt = Object.assign({}, P.address); if (Rig.NEW) for (const k in HANDS) Object.assign(P[k], HANDS[k]);
const asDrawn = O => (!Rig.NEW || O.tidy ? O : { ...O, tidy: true, skirtCut: O.skirtCut || (O.skirt ? 'pleat' : undefined) });
Rig.BODY = { build: { slim: 0.84, regular: 1, broad: 1.2, wiry: 0.72, stocky: 1.38 }, height: { short: 0.93, average: 1, tall: 1.07, small: 0.86, lofty: 1.13 } };
const bend = (p, k) => {
const o = Object.assign({}, p), f = V.norm([p.shR[2] - p.shL[2], 0, p.shL[0] - p.shR[0]]), up = k > 0;
const mv = (j, z, y) => { if (o[j]) o[j] = V.add(o[j], V.add(V.mul(f, z * k), [0, y * k, 0])); };
mv('chest', up ? 0.6 : -0.1, -0.7); mv('shL', up ? 1.3 : 0.5, -1.2); mv('shR', up ? 1.3 : 0.5, -1.2); mv('neck', up ? 2 : 0.2, -1.9); mv('head', up ? 3.2 : 0.4, -2.9);
mv('elL', 0.5, -0.6); mv('elR', 0.5, -0.6); if (up) { mv('kneeL', 0.6, 0); mv('kneeR', 0.6, 0); }
return o;
};
Rig.SWUNG = Rig.NEW && (() => { try { return !/[?&]swings=0(?!\d)/.test(location.search); } catch (e) { return true; } })();
Rig.render = (pose, outfit, view = {}, opt = {}) => {
outfit = asDrawn(outfit); if (outfit.swing && Rig.styled && Rig.SWUNG) pose = Rig.styled(pose, outfit.swing); if (outfit.stoop) pose = bend(pose, outfit.stoop * (pose.swinging ? 0.45 : 1));
const LV = opt.light && opt.light.dir ? V.norm(opt.light.dir) : LS, LK = opt.light ? 1 - Math.min(1, opt.light.soft || 0) * 0.65 : 1;
if (outfit.lefty) {
const m = outfit.toUs ? q => [-q[0], q[1], q[2]] : q => [q[0], q[1], -q[2]], o = {};
for (const k in pose) o[k] = Array.isArray(pose[k][0]) ? pose[k].map(m) : m(pose[k]);
pose = o; opt = { ...opt, anchor: m(opt.anchor || [0, 0, -9]) };
}
const ws = opt.wind && opt.wind.speed ? Math.min(1, opt.wind.speed) : 0;
const WD = ws ? V.mul(V.norm([opt.wind.dir[0], 0, opt.wind.dir[1]]), ws) : null;
const W = (pt, k, lift = 0) => (WD ? V.add(pt, V.add(V.mul(WD, k), [0, lift * ws, 0])) : pt);
const bld = outfit.build || {}, bw = bld.w || 1, bh = bld.h || 1, bs = bld.s || 1;
if (bs !== 1) { const o = {}; for (const k in pose) o[k] = k === 'face' ? pose[k] : Array.isArray(pose[k][0]) ? pose[k].map(q => V.mul(q, bs)) : V.mul(pose[k], bs); pose = o; }
if (bh !== 1) { const o = {}; for (const k in pose) o[k] = k === 'face' || k === 'club' || Array.isArray(pose[k][0]) ? pose[k] : [pose[k][0], pose[k][1] * bh, pose[k][2]]; pose = o; }
const Wb = r => r * bw, Wa = r => r * (1 + (bw - 1) * 0.6);
const F = V.norm([view.F ? view.F[0] : 1, 0, view.F ? view.F[1] : 0]);
const R = [-F[2], 0, F[0]], B = [-F[0], 0, -F[2]], tilt = view.tilt ?? 0.55;
const Wd = opt.w || 56, anchor3 = opt.anchor || [0, 0, -9];
const proj = p => { const d = V.dot(p, B); return [V.dot(p, R), -p[1] + d * tilt, d]; };
const a2 = proj(anchor3);
const foot$ = (opt.h || 50) - 3, low$ = outfit.tidy && pose.club ? Math.max(0, Math.min(14, Math.ceil(proj(pose.club)[1] - a2[1] + 1))) : 0, Hd = foot$ + 3 + low$;
const ox = Math.round(Wd / 2 - a2[0]), oy = Math.round(foot$ - a2[1]);
const s = new Sprite(Wd, Hd, Math.round(Wd / 2), foot$);
const part = new Int16Array(Wd * Hd).fill(-1);
const depth = new Float32Array(Wd * Hd).fill(-1e9);
const FSGN = outfit.tidy && outfit.lefty ? -1 : 1;
const own$ = [];
let pid = 0, nudge = 0, headId = 1e9, cupAir = null; const thin = new Set(), neck$ = new Set();
const face$ = new Uint8Array(Wd * Hd);
let eyes$ = null; const drawEyes = () => {
const at = (x, y) => x >= 0 && y >= 0 && x < Wd && y < Hd && face$[y * Wd + x] === 1, lum = c => c[0] * 0.3 + c[1] * 0.59 + c[2] * 0.11, sk = O.skin[Math.min(3, O.skin.length - 1)], L = lum(sk);
const shave = row => { const xs = eyes$.map(e => e[0]), xb = Math.max(...xs) + 2; for (let y = row - 1; y <= row; y++) for (let x = Math.min(...xs) - 2; x <= xb; x++) { const k = y * Wd + x;
if (x >= 0 && y >= 0 && x < Wd && y < Hd && face$[k] === 2) { put(x, y, sk, Math.min(...eyes$.map(e => e[2])) - 0.5, eyes$[0][3]); if (part[k] === eyes$[0][3]) face$[k] = 1; } } };
shave(eyes$[0][1]);
const cx = eyes$.reduce((a, e) => a + e[0], 0) / eyes$.length, m = Math.floor(cx), y0 = eyes$[0][1], bar = eyes$.length > 1 && !at(m, y0) && !at(m + (cx > m ? 1 : 0), y0) && (at(m, y0 + 1) || face$[(y0 + 1) * Wd + m] === 2);
const dark = L < 165, pup = hex(dark ? '#160b08' : '#3a2018'), W = [244, 226, 206], want = lum(pup) + 150, w0 = Math.max(0, Math.min(1, (want - L) / (lum(W) - L))), white = sk.map((v, j) => v + (W[j] - v) * w0);
if (bar) shave(y0 + 1);
for (const [x, y, z, id, sgn] of eyes$) { const yy = y + (bar ? 1 : 0), o = eyes$.length > 1 ? Math.sign(x - cx) || 1 : 1;
if (dark) { const q = at(x + o, yy) ? x + o : eyes$.length < 2 && at(x - o, yy) ? x - o : -1; if (q >= 0) put(q, yy, white, z, id); }
put(x, yy, pup, z, id); } };
const put = (x, y, c, d, id) => {
if (x < 0 || y < 0 || x >= Wd || y >= Hd) return;
d += nudge;
const k = y * Wd + x; if (d < depth[k]) return; depth[k] = d; part[k] = id; s.px[k] = c; face$[k] = 0;
};
let hem$ = 0;
const capsule = (A3, B3, rA, rB, rmp, baseIdx = 2.4, gain = 2.2, tex, cut, cutA) => {
const id = pid++; own$[id] = rmp;
const a = proj(A3), b = proj(B3);
const ax = a[0] + ox, ay = a[1] + oy, bx = b[0] + ox, by = b[1] + oy;
const minx = Math.floor(Math.min(ax, bx) - Math.max(rA, rB) - 1), maxx = Math.ceil(Math.max(ax, bx) + Math.max(rA, rB) + 1);
const miny = Math.floor(Math.min(ay, by) - Math.max(rA, rB) - 1), maxy = Math.ceil(Math.max(ay, by) + Math.max(rA, rB) + 1);
const dx = bx - ax, dy = by - ay, L2 = dx * dx + dy * dy || 1e-6, Ln = Math.sqrt(L2);
for (let y = miny; y <= maxy; y++) for (let x = minx; x <= maxx; x++) {
const px = x + 0.5, py = y + 0.5;
const tr = ((px - ax) * dx + (py - ay) * dy) / L2, t = clamp(tr, 0, 1);
if (cut !== undefined && tr > 1) { const q = Math.abs((px - ax) * dy - (py - ay) * dx) / Ln / rB; if ((tr - 1) * Ln > cut * Math.sqrt(Math.max(0, 1 - q * q))) continue; }
if (cutA !== undefined && tr < 0) { const q = Math.abs((px - ax) * dy - (py - ay) * dx) / Ln / rA; if (-tr * Ln > cutA * Math.sqrt(Math.max(0, 1 - q * q))) continue; }
const cx = ax + dx * t, cy = ay + dy * t, r = rA + (rB - rA) * t;
const ex = px - cx, ey = py - cy, rr = r + 0.18;
if (rr < 0 || ex * ex + ey * ey > rr * rr) continue;
const nx = ex / (r + 0.2), ny = ey / (r + 0.2), nz = Math.sqrt(Math.max(0, 1 - nx * nx - ny * ny));
const l = nx * LV[0] + ny * LV[1] + nz * LV[2];
const d = a[2] + (b[2] - a[2]) * t + nz * r * 0.6 + hem$ * Math.min(1, t * 2);
if (tex) { const q = tex(((px - ax) * dx + (py - ay) * dy) / Ln, (ex * dy - ey * dx) / Ln, x, y); if (q) { put(x, y, pick(q[0], baseIdx + q[1] + (l - 0.45) * gain * LK, x, y, 0.6), d, id); continue; } }
put(x, y, pick(rmp, baseIdx + (l - 0.45) * gain * LK, x, y, 0.6), d, id);
}
return id;
};
const line = (A3, B3, rmpFn, on) => {
const id = pid++, a = proj(A3), b = proj(B3);
const n = Math.ceil(Math.max(Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1]))) + 1;
for (let i = 0; i <= n; i++) {
const t = i / n, x = Math.round(a[0] + (b[0] - a[0]) * t + ox - 0.5), y = Math.round(a[1] + (b[1] - a[1]) * t + oy - 0.5);
if (on && !(x >= 0 && y >= 0 && x < Wd && y < Hd && part[y * Wd + x] >= 0)) continue;
put(x, y, rmpFn(t), a[2] + (b[2] - a[2]) * t + 0.4, id);
}
return id;
};
const O = outfit; let p = pose;
if (O.tidy) {
const up = V.norm(V.sub(p.chest, V.lerp(p.hipL, p.hipR, 0.5))), dn = V.mul(up, -0.7 * bs), sh = V.lerp(p.shL, p.shR, 0.5), hu = V.norm(V.sub(p.head, p.neck));
const gap = V.dot(V.sub(p.head, sh), up) - 3.35 + 0.7 * bs - Math.min(Wb(1.9), Wa(1.75)), k = clamp(V.dot(hu, up), 0, 1), lift = clamp((bw > 1.05 ? 3 : 2.1) - gap, 0, 3) * k;
const q = proj(V.add(p.head, V.mul(hu, lift))), q0 = proj(p.head);
p = { ...p, shL: V.add(p.shL, dn), shR: V.add(p.shR, dn), head: V.add(p.head, V.add(V.mul(R, Math.round(q[0] - q0[0])), [0, Math.round(q0[1] - q[1]), 0])) };
}
const pelvis = V.lerp(p.hipL, p.hipR, 0.5);
const kneeMid = V.lerp(p.kneeL, p.kneeR, 0.5);
const LP = O.legsPat, legTex = LP ? (s, u, x, y) => {
if (LP.patch) { const X = x + 300, Y = y + 300, j = Math.floor(Y / 4), i = Math.floor((X + (j % 2) * 1) / 3), n = LP.patch.length; return [LP.patch[(i * 2 + j * 3 + (i * j) % 3) % n], Y % 4 === 3 ? -0.7 : 0]; }
if (LP.check) return [((x >> 1) + (y >> 1)) % 2 ? LP.line : LP.base, 0];
const h = y % 4 === 0, v = x % 4 === 0;
if (h && v) return [LP.line, -0.6]; if (h || v) return [LP.line, 0];
if (LP.line2 && (x % 8 === 2 || y % 8 === 2)) return [LP.line2, 0.2];
return [LP.base, 0];
} : undefined;
const sock = (knee, ankle, from) => {
const L = O.sockLen || 'ankle', c = O.sockC || O.socks || O.collar; if (L === 'none') return;
const lm = q => q[2][0] * 0.3 + q[2][1] * 0.59 + q[2][2] * 0.11, pale = O.tidy && lm(c) > 150 && lm(O.shoes) > 150, pk = proj(knee), pa = proj(ankle), len = Math.hypot(pk[0] - pa[0], pk[1] - pa[1]), rim = f => s => (s > len * (1 - f) - 2.7 && s < len * (1 - f) - 1.2 ? [O.shoes, -3.2] : null);
if (L === 'ankle') capsule(V.lerp(knee, ankle, from), ankle, Wb(1.3), Wb(1.3), c, 2.6, 2.2, pale ? rim(from) : undefined);
else { const f = L === 'crew' ? 0.42 : 0.06; capsule(V.lerp(knee, ankle, f), ankle, Wb(L === 'knee' ? 1.5 : 1.42), Wb(1.3), c, 2.7, 2.2, s => (s < 0.4 ? [c, -0.9] : pale ? rim(f)(s) : null)); }
};
for (const [hip, knee, ankle] of [[p.hipL, p.kneeL, p.ankleL], [p.hipR, p.kneeR, p.ankleR]]) {
if (O.skirt) {
const shin = O.tights || O.skin;
if (O.skirtCut) { capsule(V.lerp(hip, knee, 0.5), knee, Wb(1.5), Wb(1.35), shin, 2.5); capsule(knee, ankle, Wb(1.4), Wb(1.15), shin, 2.5); if (!O.tights) sock(knee, ankle, 0.75); continue; }
capsule(V.lerp(hip, knee, 0.6), knee, Wb(1.5), Wb(1.45), shin); capsule(knee, ankle, Wb(1.45), Wb(1.2), shin);
if (!O.tights) sock(knee, ankle, 0.75);
} else if (O.shorts) {
const hem = V.lerp(hip, knee, 0.8);
capsule(hip, hem, Wb(2.05), Wb(1.95), O.legs, 2.4, 2.2, legTex); capsule(hem, knee, Wb(1.45), Wb(1.45), O.skin);
capsule(knee, ankle, Wb(1.45), Wb(1.2), O.skin); O.kneeSocks ? capsule(V.lerp(knee, ankle, 0.12), ankle, Wb(1.5), Wb(1.3), O.kneeSocks, 2.6) : sock(knee, ankle, 0.7);
} else if (O.plusFours) {
const bl = V.lerp(knee, ankle, 0.2);
capsule(hip, knee, Wb(2.1), Wb(2.2), O.legs, 2.4, 2.2, legTex); capsule(knee, bl, Wb(2.25), Wb(1.95), O.legs, 2.3, 2.2, legTex);
capsule(bl, ankle, Wb(1.4), Wb(1.25), O.socks || O.collar, 2.6, 2.2, O.sock2 ? (s, u) => {
const sc = ((s - 0.6) % 3 + 3) % 3 - 1.5; return Math.abs(sc) + Math.abs(u) * 1.1 < 1.25 ? [O.sock2, 0] : null; } : undefined);
} else if (O.fit === 'slim') {
const end = V.lerp(knee, ankle, 0.84), k = 1 + (bw - 1) * 0.5;
capsule(V.lerp(knee, ankle, 0.8), ankle, 0.95 * k, 0.95 * k, O.skin, 2.6);
capsule(hip, knee, 1.7 * k, 1.3 * k, O.legs, 2.5, 2.2, legTex); capsule(knee, end, 1.3 * k, 1.02 * k, O.legs, 2.5, 2.2, legTex, 0.4);
} else if (O.fit === 'jogger') {
const end = V.lerp(knee, ankle, 0.62), k = 1 + (bw - 1) * 0.8;
capsule(hip, knee, 1.95 * k, 1.75 * k, O.legs, 2.5, 2.2, legTex); capsule(knee, end, 1.75 * k, 1.5 * k, O.legs, 2.5, 2.2, legTex);
capsule(V.lerp(knee, ankle, 0.72), V.lerp(knee, ankle, 0.96), 1.2 * k, 1.12 * k, O.cuff || O.legs, O.cuff ? 2.6 : 0.9, 1.2);
if (O.stripe) { const sd = V.mul(V.norm(V.sub(p.hipL, p.hipR)), hip === p.hipL ? 1 : -1); line(V.add(hip, V.mul(sd, 1.75 * k)), V.add(knee, V.mul(sd, 1.55 * k)), () => O.stripe); line(V.add(knee, V.mul(sd, 1.55 * k)), V.add(end, V.mul(sd, 1.35 * k)), () => O.stripe); }
} else { capsule(hip, knee, Wb(2.0), Wb(1.75), O.legs, 2.4, 2.2, legTex); capsule(knee, ankle, Wb(1.75), Wb(1.45), O.legs, 2.4, 2.2, legTex); }
}
if (O.chunky) for (const [a, b] of [[p.ankleL, p.toeL], [p.ankleR, p.toeR]]) {
const f = V.norm(V.sub([b[0], 0, b[2]], [a[0], 0, a[2]])), a1 = V.add(a, V.mul(f, -0.3)), b1 = V.add(b, V.mul(f, 0.4));
capsule(V.add(a1, [0, -0.2, 0]), V.add(b1, [0, 0.35, 0]), 1.42, 1.3, O.shoes, 2.9, 1.8); capsule(V.add([a1[0], b[1], a1[2]], [0, -0.75, 0]), V.add(b1, [0, -0.75, 0]), 0.8, 0.8, O.sole || O.shoes, 2.4, 0.4);
} else { capsule(p.ankleL, p.toeL, 1.35, 1.15, O.shoes, 2.2); capsule(p.ankleR, p.toeR, 1.35, 1.15, O.shoes, 2.2); }
if (O.tidy) for (const [a, b, k] of [[p.ankleL, p.toeL, p.kneeL], [p.ankleR, p.toeR, p.kneeR]]) if (a[1] - b[1] > 2.4) {
const f = V.norm(V.sub(b, a)), q = V.sub(a, k), n = V.sub([q[0], 0, q[2]], V.mul(f, V.dot([q[0], 0, q[2]], f))); if (Math.hypot(...n) < 0.5) continue;
const o = V.mul(V.norm(n), 0.85); capsule(V.add(a, V.add(o, V.mul(f, 0.2))), V.add(b, V.add(o, V.mul(f, -0.2))), 0.85, 0.75, SOLE, 2.6, 1.2); }
const curved = O.figure === 'curved';
if (!O.skirtCut) { const hr0 = Wb(curved ? 2.55 : 2.3) - (O.fit === 'slim' ? 0.3 : 0); capsule(p.hipL, p.hipR, hr0, hr0, O.legs, 2.2, 2.2, legTex); }
const belt = V.lerp(pelvis, p.chest, 0.12);
const tuck$ = O.tidy && !O.dress && !O.untuck && !O.coat, waistTex = f => !tuck$ ? f : (s, u, x, y) => (s < -0.2 ? (knitT ? [O.top, -0.9] : [O.belt || O.shoes, -1]) : f ? f(s, u, x, y) : null);
if (!O.dress && !O.untuck && !O.skirtCut && !tuck$) capsule(belt, V.lerp(pelvis, p.chest, 0.15), Wb(2.7), Wb(2.8), O.belt || O.shoes, 1.6);
if (O.skirt && O.skirtCut) {
const X = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const pleat = O.skirtCut === 'pleat', sd0 = V.norm(V.sub(p.hipL, p.hipR)), up = V.norm(V.sub(p.chest, pelvis)), th = V.norm(V.sub(kneeMid, pelvis));
const bent = clamp(1 - Math.max(0, -th[1]), 0, 1), w = clamp(0.3 + bent * 1.6, 0, 1), ax = V.norm(V.lerp([0, -1, 0], th, w));
const len = Math.hypot(...V.sub(p.kneeL, p.hipL)), hc0 = V.add(pelvis, V.mul(ax, len * (O.dress ? 0.66 : 0.6)));
const foot = V.sub(p.ankleL, p.ankleR), fd = V.norm([foot[0], 0, foot[2]]), turn = clamp((sd0[0] * fd[2] - sd0[2] * fd[0]) * 0.8, -0.7, 0.7);
const ortho = (s, a) => { const q = V.sub(s, V.mul(a, V.dot(s, a))); return V.norm(q); };
const sT = ortho(sd0, up), fT = X(sT, up), sH = ortho(sd0, ax), fH = X(sH, ax), F0 = V.dot(X(sT, up), X(sH, ax)) < 0 ? -1 : 1;
const blow = WD ? 1.3 * ws : 0, hc = WD ? V.add(hc0, V.mul(WD, blow)) : hc0;
let hs = 0, hf = 0; for (const [h, k] of [[p.hipL, p.kneeL], [p.hipR, p.kneeR]]) {
const d0 = V.dot(V.sub(h, hc), ax), d1 = V.dot(V.sub(k, hc), ax), q = V.lerp(h, k, clamp(d0 / ((d0 - d1) || 1e-6), 0, 1)), v = V.sub(q, hc);
hs = Math.max(hs, Math.abs(V.dot(v, sH)) + Wb(1.5) + 0.35); hf = Math.max(hf, Math.abs(V.dot(v, fH)) + Wb(1.5) + 0.35); }
const hipW = Math.hypot(...V.sub(p.hipL, pelvis)) + Wb(curved ? 2.4 : 2.1), kick = Math.abs(turn) * 0.7;
hs = Math.max(hs, hipW + (pleat ? 0.95 : 0.25)) + (pleat ? kick : 0); hf = Math.max(hf, Wb(3.0) + (pleat ? 0.6 : 0.1)) + (pleat ? kick : 0);
const wc = V.lerp(pelvis, p.chest, 0.15), ws0 = Wb(curved ? 2.75 : 2.9), wf0 = Wb(2.55), id = pid++, L = Math.hypot(...V.sub(hc, wc)), nv = Math.ceil(L / 0.35);
const dk$ = O.legs[2] && O.legs[2][0] + O.legs[2][1] + O.legs[2][2] < 200, band = O.dress ? O.belt || O.legs : O.belt || O.shoes, bs$ = O.dress && !O.belt ? -1.7 : -0.8, N = 8;
if (bent > 0.35) { const st$ = V.add(V.mul(ax, 0.6), V.mul(B, 1.4)); capsule(V.add(V.lerp(p.hipL, pelvis, 0.2), st$), V.add(V.lerp(p.hipR, pelvis, 0.2), st$), Wb(3.1), Wb(3.1), O.legs, 2.5, 2.2, legTex); }
const buf = { depth, part, px: s.px, face: face$ }, paint = { LV, LK, pleat, plain: !!LP, dark: dk$, N, legTex, dress: O.dress, top2: O.dress && O.pattern === 'stripes' && O.top2, legs: O.legs, band, bs: bs$ };
for (let j = 0; j <= nv; j++) { const v = j / nv, c = V.lerp(wc, hc, v), e = Math.sin(Math.min(1, v / 0.55) * Math.PI / 2), rs = ws0 + (hipW - ws0) * e + (hs - hipW) * v * v ** 0.3, h0 = Wb(2.8), rf = wf0 + (h0 - wf0) * e + (hf - h0) * v;
const s = V.norm(V.lerp(sT, sH, v)), f = V.norm(V.lerp(fT, V.mul(fH, F0), v));
const sR = V.dot(s, R), fR = V.dot(f, R), cR = V.dot(c, R) + ox, sB = V.dot(s, B), fB = V.dot(f, B), cB = V.dot(c, B);
ringRow(buf, Wd, Hd, s, f, sR, fR, cR, sB, fB, cB, c[1], rs, rf, oy, tilt, nudge, id, v, L, turn, paint); }
} else if (O.skirt) {
const drop = V.lerp(pelvis, kneeMid, 0.8), hang = [pelvis[0], drop[1], pelvis[2]], hem = W(V.lerp(hang, drop, 0.45), 1.6, 0.8);
const waist = V.lerp(pelvis, p.chest, 0.06), pw = proj(waist), ph = proj(hem), hemAt = Math.hypot(ph[0] - pw[0], ph[1] - pw[1]) - 0.4;
const pleats = (s, u) => [O.legs, s > hemAt ? -0.6 : Math.floor((u + 20) / 1.5) % 2 ? -0.55 : 0.25];
capsule(waist, hem, Wb(2.7), Wb(3.95), O.legs, 2.5, 2.4, legTex || pleats, 1.3);
}
const low0 = pid;
const TT = O.topStyle, knitT = TT === 'jumper' || TT === 'slipover', shell = TT === 'rain', hiNeck = TT === 'qzip' || shell;
const pat = O.pattern && O.top2 ? O.pattern : null;
const camp = pat === 'leaf' && !O.leaf2, soft$ = camp ? softer(O.top, O.top2) : null, mid$ = camp ? proj(p.chest) : null, mx$ = camp ? Math.round(mid$[0] + ox) : 0, my$ = camp ? Math.round(mid$[1] + oy) : 0;
const texTop = knitT || pat ? (s, u, x, y) => {
if (pat === 'leaf' && O.leaf2) { const c = LEAF2[((y % 8) + 8) % 8][((x % 6) + 6) % 6]; return c === 'g' ? [O.top2, 0.3] : c === 'd' ? [O.top2, -1.1] : c === 's' ? [O.leaf2, 0.2] : c === 't' ? [O.leaf2, -1] : null; }
if (pat === 'leaf') { const c = CAMP[(((y - my$) % 6) + 6) % 6][(((x - mx$) % 6) + 6) % 6]; return c === 'l' ? [soft$, 0.35] : c === 'm' ? [soft$, -0.55] : null; }
if (knitT && s < 1.2) return [O.top, -0.5 + ((x & 1) ? -0.3 : 0)];
if (!O.tidy && pat === 'stripes' && ((s % 3) + 3) % 3 >= 2) return [O.top2, 0];
if (!O.tidy && pat === 'argyle') { const sc = ((s - 1) % 4.4 + 4.4) % 4.4 - 2.2, so = ((s + 1.2) % 4.4 + 4.4) % 4.4 - 2.2;
if (Math.abs(sc) + Math.abs(u) * 1.15 < 2.3 || Math.abs(so) + (Math.abs(Math.abs(u) - 4)) * 1.15 < 2.3) return [O.top2, 0]; }
return knitT ? [O.top, (x + (y >> 1)) & 1 ? -0.3 : 0.15] : null;
} : undefined;
const texArm = knitT ? (s, u, x, y) => [TT === 'slipover' ? O.sleeve || O.top : O.top, (x + (y >> 1)) & 1 ? -0.3 : 0.15] : undefined;
const vest$ = O.tidy && O.puffer && !O.zipC, open$ = O.tidy && O.boxy && !O.boxyShut;
const cup$ = O.prop === 'trophy';
const hang$ = cup$ ? 0 : open$ ? 0.9 : O.tidy && (camp || O.hood) && !O.puffer && !O.boxy ? 1.6 : 0;
const spine = Math.max(4, Math.hypot(...V.sub(p.chest, pelvis))), topAt = (r, was) => (O.tidy ? Math.min(was, 0.74 - (r - Wb(3.6)) / spine) : was);
const shR$ = O.tidy ? Math.min(Wb(1.9), Wa(1.75)) : 0, sink = r => (O.tidy ? V.mul(V.sub(p.chest, pelvis), -Math.max(0, r - shR$) / spine) : [0, 0, 0]);
if (shell) capsule(V.lerp(pelvis, p.chest, 0.04), V.lerp(pelvis, p.chest, topAt(Wb(3.85), 0.9)), Wb(3.45), Wb(3.85), O.top, 2.5, 3.0);
else if (curved || (O.skirtCut && O.dress)) {
const k = knitT ? 0.15 : 0, a0 = V.lerp(pelvis, p.chest, O.dress ? 0.08 : 0.18), mid = V.lerp(pelvis, p.chest, 0.48), a1 = V.lerp(pelvis, p.chest, O.tidy ? 0.74 : 0.88);
const pa = proj(a0), pm = proj(mid), off = Math.hypot(pm[0] - pa[0], pm[1] - pa[1]);
capsule(a0, mid, Wb(3.25) + k, Wb(2.7) + k, vest$ ? O.puffer : O.top, 2.6, 2.2, waistTex(texTop), undefined, tuck$ ? 1.2 : undefined);
capsule(mid, a1, Wb(2.7) + k, Wb(3.65) + k, vest$ ? O.puffer : O.top, 2.6, 2.2, texTop && ((s, u, x, y) => texTop(s + off, u, x, y)));
}
else capsule(V.lerp(pelvis, p.chest, 0.18), V.lerp(pelvis, p.chest, O.tidy ? 0.74 : 0.88), Wb(tuck$ ? 3.4 : 3.1) + (knitT ? 0.15 : 0), Wb(3.6) + (knitT ? 0.15 : 0), vest$ ? O.puffer : O.top, 2.6, 2.2, waistTex(texTop), undefined, tuck$ ? 1.2 : undefined);
if (O.untuck) {
const loose = O.loose ? 0.45 : 0, sd = V.norm(V.sub(p.hipL, p.hipR)), h0 = V.lerp(pelvis, p.chest, 0.4), h1 = V.lerp(pelvis, p.chest, O.hem !== undefined ? O.hem : O.loose ? -0.36 : -0.3);
for (const sgn of [-1, 1]) { const a = V.add(h0, V.mul(sd, sgn * 0.75)), b = V.add(h1, V.mul(sd, sgn * (1.25 + loose * 0.5))), q0 = proj(a), q1 = proj(b), at = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]);
hem$ = hang$; capsule(a, b, Wb(2.9) + loose, Wb(3.0) + loose, O.top, 2.6, 2.2, (s, u, x, y) => (s > at - 0.3 ? [O.top, -1] : texTop ? texTop(s, u, x, y) : null), 0.6); hem$ = 0; }
}
if (O.belly) { const fr = V.mul(V.norm([p.shR[2] - p.shL[2], 0, p.shL[0] - p.shR[0]]), FSGN), c0 = V.add(V.lerp(pelvis, p.chest, 0.24), V.mul(fr, O.belly)), c1 = V.add(V.lerp(pelvis, p.chest, 0.52), V.mul(fr, O.belly * 0.8));
capsule(c0, c1, Wb(3.35), Wb(3.2), O.coat || O.top, 2.6, 2.2, texTop); }
if (O.bareArms && !O.coat) capsule(V.lerp(p.shL, p.shR, O.tidy ? 0.04 : 0.16), V.lerp(p.shR, p.shL, O.tidy ? 0.04 : 0.16), O.tidy ? Math.min(Wb(1.9), Wa(1.75)) : Wb(2.0), O.tidy ? Math.min(Wb(1.9), Wa(1.75)) : Wb(2.0), O.top, 2.6, 2.2);
else if (vest$) capsule(V.lerp(p.shL, p.shR, 0.1), V.lerp(p.shR, p.shL, 0.1), shR$, shR$, O.puffer, 2.6, 2.2);
else capsule(p.shL, p.shR, (O.tidy ? Math.min(Wb(1.9), Wa(1.75)) : Wb(2.1)) + (O.coat ? 0.3 : 0), (O.tidy ? Math.min(Wb(1.9), Wa(1.75)) : Wb(2.1)) + (O.coat ? 0.3 : 0), O.coat || (O.vest ? O.top : O.sleeve || O.top), 2.6, 2.2, O.vest ? (s, u, x, y) => [O.top, (x + (y >> 1)) & 1 ? -0.3 : 0.15] : undefined);
const fr$ = V.mul(V.norm([p.shR[2] - p.shL[2], 0, p.shL[0] - p.shR[0]]), FSGN);
if (O.puffer) {
const q0 = proj(V.lerp(pelvis, p.chest, 0.97)), q1 = proj(V.lerp(pelvis, p.chest, 0.02)), at = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]);
const quilt = vest$ ? s => [O.puffer, s > at - 0.4 ? -0.8 : at > 5.5 && s > 1 && s % 2.6 > 1.6 ? (V.dot(fr$, B) > 0.3 ? -0.5 : -1.1) : 0.35] : (s, u) => [O.puffer, s > at - 0.4 ? -0.9 : ((s % 2.6) + 2.6) % 2.6 > 1.7 ? -1.5 : 0.5];
const s$ = V.norm(V.sub(p.hipL, p.hipR)); for (const g of [-1, 1]) capsule(V.add(V.lerp(pelvis, p.chest, topAt(Wb(3.35), 0.94)), V.mul(s$, g * 0.7)), V.add(V.lerp(pelvis, p.chest, 0.04), V.mul(s$, g * 1.0)), Wb(3.35), Wb(3.1), O.puffer, 2.6, 2.4, quilt, 0.7);
const bk$ = V.mul(V.mul(V.norm([p.shR[2] - p.shL[2], 0, p.shL[0] - p.shR[0]]), FSGN), -0.9); capsule(V.add(V.lerp(pelvis, p.chest, topAt(Wb(3.5), 0.94)), bk$), V.add(V.lerp(pelvis, p.chest, 0.04), bk$), Wb(3.5), Wb(3.2), O.puffer, 2.6, 2.4, quilt, 0.7);
if (O.belly) { const c = V.add(V.lerp(pelvis, p.chest, 0.4), V.mul(fr$, O.belly)); capsule(V.add(c, [0, 1.6, 0]), V.add(c, [0, -2.6, 0]), Wb(3.7), Wb(3.7), O.puffer, 2.7, 2.4, (s, u, x, y) => [O.puffer, y % 3 === 0 ? -1.4 : 0.4], 0.8); }
{ const dn = sink(Wb(2.35)); capsule(V.add(V.lerp(p.shL, p.shR, 0.08), dn), V.add(V.lerp(p.shR, p.shL, 0.08), dn), Wb(2.35), Wb(2.35), O.puffer, 2.8, 2.4); }
capsule(p.chest, V.lerp(p.chest, p.neck, 0.2), 2.35, 2.1, O.puffer, 3.0, 2.2);
line(V.add(V.lerp(p.chest, p.neck, 0.4), V.mul(fr$, 2.4)), V.add(V.lerp(pelvis, p.chest, 0.18), V.mul(fr$, Wb(4.0) + (O.belly || 0))), () => O.zipC || O.puffer[vest$ ? 1 : 0], vest$);
}
if (O.boxy) {
const lo = V.lerp(pelvis, p.chest, 0.2), hi = V.lerp(pelvis, p.chest, topAt(Wb(4.25), 0.98)), q0 = proj(hi), q1 = proj(lo), at = Math.hypot(q1[0] - q0[0], q1[1] - q0[1]);
if (O.belly) { const c = V.add(V.lerp(pelvis, p.chest, 0.45), V.mul(fr$, O.belly)); capsule(V.add(c, [0, 2, 0]), V.add(c, [0, -1.6, 0]), Wb(3.9), Wb(3.9), O.boxy, 2.5, 2.4, undefined, 0.6); }
hem$ = hang$; capsule(hi, lo, Wb(4.25), Wb(4.35), O.boxy, 2.5, 2.4, s => (s > at - 0.5 ? [O.boxy, -0.9] : null), 0.5); hem$ = 0;
{ const wide = V.mul(V.norm(V.sub(p.shL, p.shR)), 1.0), dn = sink(Wb(2.4)); capsule(V.add(V.add(p.shL, wide), dn), V.add(V.sub(p.shR, wide), dn), Wb(2.4), Wb(2.4), O.boxy, 2.7, 2.3);
if (O.tidy) capsule(V.lerp(p.shL, p.shR, 0.02), V.lerp(p.shR, p.shL, 0.02), shR$ + 0.2, shR$ + 0.2, O.boxy, 2.9, 2.2); }
if (O.tidy) {
const sd = V.norm(V.sub(p.shL, p.shR)), v0 = V.add(V.lerp(p.chest, p.neck, 0.1), V.mul(fr$, 2.4)), v1 = V.add(V.lerp(pelvis, p.chest, 0.56), V.mul(fr$, Wb(4.4) + (O.belly || 0) * 0.6)), v2 = V.add(V.lerp(pelvis, p.chest, 0.24), V.mul(fr$, Wb(4.5) + (O.belly || 0)));
if (O.boxyShut) {
const v3 = V.lerp(v0, v1, 0.3); capsule(v0, v3, 1.05, 0.5, O.top, 3.0, 1.2); nudge += 0.8; line(V.lerp(v0, v1, 0.45), v2, i => (i & 1 ? O.boxy[1] : O.boxyShut), true); nudge -= 0.8;
} else { capsule(v0, v1, 2.0, 0.85, O.top, 3.0, 1.2); capsule(v1, v2, 0.85, 0.85, O.top, 2.9, 1.2); }
nudge += 0.8; for (const k of [1, -1]) line(V.add(v0, V.mul(sd, k * 2.3)), V.add(v1, V.mul(sd, k * 1.3)), () => O.boxy[1], true); nudge -= 0.8;
} else capsule(V.add(V.lerp(p.chest, p.neck, 0.15), V.mul(fr$, 2.9)), V.add(V.lerp(pelvis, p.chest, 0.26), V.mul(fr$, Wb(4.5) + (O.belly || 0))), 1.05, 0.9, O.top, 3.0, 1.2);
}
if (O.hood) {
const n0 = V.lerp(p.chest, p.neck, 0.3), sd = V.norm(V.sub(p.shL, p.shR));
const at = (a, b, h) => V.add(n0, V.add(V.mul(sd, a), V.add(V.mul(fr$, b), [0, h, 0])));
capsule(at(-1.5, -3.3, -0.9), at(1.5, -3.3, -0.9), 2.2, 2.2, O.top, 3.1, 2.8); capsule(at(0, -3.7, -1.4), at(0, -3.4, -2.8), 1.9, 1.5, O.top, 2.7, 2.8);
capsule(at(-2.5, -2.0, 0.5), at(-1.9, 1.4, 0.2), 1.3, 1.0, O.top, 3.0, 2.2); capsule(at(2.5, -2.0, 0.5), at(1.9, 1.4, 0.2), 1.3, 1.0, O.top, 3.0, 2.2);
if (O.tidy && O.hoodC && V.dot(fr$, B) > 0.2) { nudge += 1; for (const k of [1, -1]) line(at(k * 2.2, 1.0, 1.7), at(0, 2.6, 0.3), () => O.hoodC[2], true); nudge -= 1; }
else { nudge += 2.4; capsule(at(-1.5, -2.6, 1.5), at(1.5, -2.6, 1.5), 0.8, 0.8, O.hoodC || O.top, O.hoodC ? 2.2 : 0.4, 1.2); nudge -= 2.4; }
capsule(V.add(V.lerp(pelvis, p.chest, 0.3), V.add(V.mul(sd, 1.5), V.mul(fr$, Wb(2.9)))), V.add(V.lerp(pelvis, p.chest, 0.3), V.add(V.mul(sd, -1.5), V.mul(fr$, Wb(2.9)))), 1.0, 1.0, O.top, 1.2, 1.0);
}
if (O.yoke) { capsule(V.lerp(pelvis, p.chest, 0.84), V.lerp(pelvis, p.chest, 0.94), Wb(3.3), Wb(3.65), O.yoke, 2.6, 2.2); capsule(p.shL, p.shR, Wb(2.15), Wb(2.15), O.yoke, 2.6, 2.2); }
let zip$ = -1; if (TT === 'qzip') {
const fr = V.mul(V.norm([p.shR[2] - p.shL[2], 0, p.shL[0] - p.shR[0]]), FSGN);
const z0 = V.add(V.lerp(p.chest, p.neck, 0.4), V.mul(fr, 1.6)), z1 = V.add(V.lerp(pelvis, p.chest, 0.62), V.mul(fr, Wb(3.5)));
line(z0, z1, () => ZIP); zip$ = pid - 1;
}
if (shell) { const fr = V.mul(V.norm([p.shR[2] - p.shL[2], 0, p.shL[0] - p.shR[0]]), FSGN);
line(V.add(V.lerp(p.chest, p.neck, 0.5), V.mul(fr, 1.8)), V.add(V.lerp(pelvis, p.chest, 0.06), V.mul(fr, Wb(3.5))), () => O.top[0]); }
const frontV = V.mul(V.norm([p.shR[2] - p.shL[2], 0, p.shL[0] - p.shR[0]]), FSGN);
if (O.coat) {
const hem = V.lerp(pelvis, kneeMid, O.blazer ? 0.14 : 0.78);
capsule(V.lerp(pelvis, p.chest, topAt(Wb(3.75), 0.94)), hem, Wb(3.75), Wb(O.blazer ? 3.5 : 3.6), O.coat, 2.4, 2.4);
if (O.blazer) capsule(V.add(V.lerp(p.chest, p.neck, 0.1), V.mul(frontV, 2.6)), V.add(V.lerp(pelvis, p.chest, 0.62), V.mul(frontV, Wb(3.55))), 1.2, 0.5, O.collar, 2.8, 1.6);
else {
line(V.add(V.lerp(pelvis, p.chest, 0.85), V.mul(frontV, Wb(3.7))), V.add(hem, V.mul(frontV, Wb(3.55))), () => O.coat[0]);
capsule(V.lerp(p.chest, p.neck, 0.15), V.lerp(p.chest, p.neck, 0.45), 2.3, 2.05, O.coat, 2.6);
}
}
if (O.tie && O.tidy && !O.coat) {
const t0 = V.add(V.lerp(p.chest, p.neck, 0.6), V.mul(frontV, 0.4)), t1 = V.add(V.lerp(pelvis, p.chest, 0.44), V.mul(frontV, Wb(3.5) + (O.belly || 0) * 0.8)), see = proj(frontV)[2] - proj([0, 0, 0])[2];
const a = proj(t0), b = proj(t1), x0 = a[0] + ox, y0 = Math.round(a[1] + oy), y1 = Math.round(b[1] + oy), n = Math.max(1, y1 - y0), id = pid++;
if (see > -0.15) for (let y = y0; y <= y1; y++) {
const t = (y - y0) / n, x = Math.round(x0 + (b[0] - a[0]) * t - (see > 0.55 && t > 0.12 ? 1 : 0.5));
for (let k = 0; k < (see > 0.55 && t > 0.12 ? 2 : 1); k++) { const X = x + k, j = y * Wd + X; if (X >= 0 && y >= 0 && X < Wd && y < Hd && part[j] >= 0) { const r = O.tie2 && (y - y0 + k) % 3 === 2 ? O.tie2 : O.tie; put(X, y, r[t < 0.12 ? 1 : k ? 1 : 2], depth[j] + 0.05 - nudge, id); } }
}
} else if (O.tie) line(V.add(V.lerp(p.chest, p.neck, 0.2), V.mul(frontV, 2.9)), V.add(V.lerp(pelvis, p.chest, 0.6), V.mul(frontV, Wb(O.coat ? 3.85 : 3.7))),
t => (O.tie2 && ((t * 7) | 0) % 2 ? O.tie2 : O.tie)[t < 0.15 ? 1 : 2]);
if (O.bib) {
const bTex = O.bibBand ? (s, u) => (s > 1.6 && s < 3.0 ? [O.bibBand, 0.3] : null) : undefined;
capsule(V.lerp(pelvis, p.chest, 0.16), V.lerp(pelvis, p.chest, 0.8), Wb(3.35) + (TT ? 0.3 : 0), Wb(3.8) + (TT ? 0.3 : 0), O.bib, 2.5, 2.2, bTex);
}
if (O.scarf) {
const sTex = O.scarf2 ? (s, u, x, y) => (((s % 2) + 2) % 2 >= 1 ? [O.scarf2, 0] : null) : undefined;
capsule(V.lerp(p.chest, p.neck, 0.5), V.lerp(p.chest, p.neck, 0.95), 2.2, 1.95, O.scarf, 2.4, 2.2, sTex);
const side = V.norm(V.sub(p.shL, p.shR)), t0 = V.add(V.lerp(p.chest, p.neck, 0.55), V.add(V.mul(frontV, 1.7), V.mul(side, 0.9)));
capsule(t0, W(V.add(V.lerp(pelvis, p.chest, 0.5), V.add(V.mul(frontV, Wb(O.coat ? 3.9 : 3.6)), V.mul(side, 1.1))), 3.0, 2.5), 0.95, 0.85, O.scarf, 2.3, 2.2, sTex);
}
let col$ = null;
if (O.tidy && !hiNeck && (!O.coat || O.blazer)) {
col$ = [pid, pid + 1]; neck$.add(capsule(V.lerp(p.chest, p.neck, 0.35), V.lerp(p.neck, p.head, 0.3), 1.5, 1.5, O.skin, 1.9, 1.4)); capsule(V.lerp(p.chest, p.neck, -0.1), V.lerp(p.chest, p.neck, 0.45), 1.9, 1.75, O.tee ? O.top : O.collar, O.tee ? 3.1 : 2.8, 1.4);
if (O.tee) col$ = null; else for (const k of [1, -1]) {
const sd = V.mul(V.norm(V.sub(p.shL, p.shR)), k);
line(V.add(V.lerp(p.chest, p.neck, 0.7), V.add(V.mul(frontV, 1.0), V.mul(sd, 2.1))), V.add(V.lerp(p.chest, p.neck, 0.7), V.add(V.mul(frontV, 2.5), V.mul(sd, 1.1))), () => O.collar[2], true); own$[pid - 1] = O.collar;
}
} else if (O.tidy && !O.coat) capsule(p.chest, V.lerp(p.chest, p.neck, 0.45), 1.95, 1.75, O.top, 3.1);
else if (O.hiNeck2) capsule(p.chest, V.lerp(p.chest, p.neck, 0.9), 1.95, 1.75, O.top, 2.6);
else capsule(p.chest, p.neck, hiNeck ? 1.95 : 1.7, hiNeck ? 1.6 : 1.4, hiNeck || O.tee ? O.top : O.collar, 2.4);
neck$.add(capsule(O.tidy ? V.lerp(p.neck, p.head, 0.4) : p.neck, p.head, 1.3, 1.3, O.skin, 2.4));
const bagAt = (b0, b1) => {
const BAG = O.bag || ramp(['#0e1428', '#16203f', '#203059', '#2d4275', '#3f5a92']);
const TRIM = O.bagTrim || ramp(['#6e5630', '#94763f', '#bb9a55', '#d9bb72']);
const rb = O.bagStyle === 'carry' ? 0.7 : O.bagStyle === 'pencil' ? 0.55 : 1;
capsule(b0, b1, 2.0 * rb, 2.2 * rb, BAG, 2.4);
capsule(V.lerp(b0, b1, 0.93), b1, 2.4 * rb, 2.4 * rb, TRIM, 2.5);
if (O.bagStyle === 'carry') for (const sg of [-1, 1]) line(V.lerp(b0, b1, 0.6), V.add(b0, [sg * 1.4, 0, 2.6]), () => STEEL[1]);
const heads = [[-0.6, 3.4, 0.6, '#b8322e'], [0.7, 3.0, -0.4, '#2f6b4a'], [0.1, 3.8, -1.2, '#c9b98e'], [-1.2, 2.4, -1.0, '#5a5a62']];
(rb < 1 ? heads.slice(0, 3) : heads).forEach(([hx, hy, hz, c]) => {
const top = V.add(b1, [hx, hy, hz]);
const hr = ramp(['#1b1b20', c, c, '#f0ead8']);
capsule(V.add(b1, [hx * 0.5, 0.6, hz * 0.5]), top, 1.0, 1.25, hr, 1.7, 1.6);
});
if (O.cover) { const cv = O.cover, t0 = V.add(b1, [-0.6, 1.4, 0.4]), t1 = V.add(b1, [-0.9, 5.4, 0.7]); capsule(t0, t1, 1.5, 2.1, cv, 2.4, 2.2, O.cover2 ? (s, u) => (s > 1.6 && s < 3 ? [O.cover2, 0.2] : null) : undefined); if (O.coverPom) capsule(V.add(t1, [0, 1.9, 0]), V.add(t1, [0, 2.2, 0]), 1.2, 1.2, O.cover2 || cv, 2.8); }
capsule(V.add(b0, [0.4, 6, 1.4]), V.add(b1, [0.6, -3, 1.6]), 0.7, 0.7, TRIM, 2.2);
};
if (p.bag) bagAt(p.bag[0], p.bag[1]);
const over = O.tidy ? V.mul(V.norm([p.shR[2] - p.shL[2], 0, p.shL[0] - p.shR[0]]), FSGN) : null, facing = over ? V.dot(over, B) : 0;
const lift$ = (O.belly ? 2.2 + O.belly * 1.6 : 0) + Math.max(0, bw - 1) * 6 + (O.puffer || O.boxy || O.loose || O.skirtCut || (O.hood && !cup$) ? 1.2 : 0) + (camp ? Math.max(0, hang$ - Math.max(0, bw - 1) * 6) : hang$);
const nud = q => (over && lift$ && facing > -0.45 && V.dot(V.sub(q, pelvis), over) > 1.2 && q[1] < p.chest[1] + 1.5 ? lift$ * Math.min(1, 0.55 + Math.max(0, facing)) : 0);
const sleeve = O.coat || O.sleeve || O.top, arm0 = pid, slv$ = [];
if (O.coat) for (const [sh, el, hd] of [[p.shL, p.elL, p.handL], [p.shR, p.elR, p.handR]]) {
capsule(sh, el, Wa(1.6) + 0.2, Wa(1.45) + 0.2, sleeve, 2.4); capsule(el, hd, Wa(1.45) + 0.2, Wa(1.3) + 0.15, sleeve, 2.4);
} else if (O.boxy) {
for (const [sh, el, hd] of [[p.shL, p.elL, p.handL], [p.shR, p.elR, p.handR]]) {
const wide = V.mul(V.norm(V.sub(sh, V.lerp(p.shL, p.shR, 0.5))), 1.0), s0 = V.add(V.add(sh, wide), sink(Wa(2.05))), end = V.lerp(s0, el, 0.8), long = O.boxySleeve;
nudge = nud(V.lerp(el, hd, 0.5)); capsule(V.lerp(sh, el, 0.6), el, Wa(long ? 1.35 : 1.25), Wa(1.2), long || O.skin, 2.5); capsule(el, hd, Wa(1.2), Wa(1.05), long || O.skin, 2.5);
nudge = nud(el); if (O.boxyShut) capsule(s0, end, Wa(1.8), Wa(1.6), O.boxyArm, 2.5, 2.2, s => (s < 0.3 ? [O.boxy, 0.2] : null), 0.5);
else capsule(s0, end, Wa(2.05), Wa(2.15), O.boxyArm || O.boxy, 2.5, 2.2, undefined, 0.5); nudge = 0;
}
} else if (TT) {
const k = shell ? 0.25 : 0, sg = shell ? 3.0 : 2.2;
let cuffAt = 99;
const E = O.sleeveEdge, cuff = TT === 'jumper' ? (s, u, x, y) => (s > cuffAt ? (E ? [E, 0] : [sleeve, -0.6]) : texArm(s, u, x, y)) : undefined;
for (const [sh, el, hd] of [[p.shL, p.elL, p.handL], [p.shR, p.elR, p.handR]]) {
if (pat && !O.sleeve) { const a = proj(sh), b = proj(el), n = Math.hypot(b[0] - a[0], b[1] - a[1]); slv$.push([pid, a[0] + ox, a[1] + oy, (b[0] - a[0]) / (n || 1), (b[1] - a[1]) / (n || 1), n]); }
capsule(sh, el, Wa(1.5) + k, Wa(1.3) + k, sleeve, 2.4, sg, TT === 'jumper' ? texArm : undefined);
const a = proj(el), b = proj(hd); cuffAt = Math.hypot(b[0] - a[0], b[1] - a[1]) - 1.3;
if (O.rolled) { capsule(el, V.lerp(el, hd, 0.15), Wa(1.45) + k, Wa(1.45) + k, sleeve, 1.9, sg); capsule(V.lerp(el, hd, 0.2), hd, Wa(1.2), Wa(1.05), O.skin); } else { nudge = nud(V.lerp(el, hd, 0.5)); capsule(el, hd, Wa(1.3) + k, Wa(1.1) + k, sleeve, 2.4, sg, cuff); nudge = 0; }
}
} else if (O.tee || O.shortSleeve) {
for (const [sh, el, hd] of [[p.shL, p.elL, p.handL], [p.shR, p.elR, p.handR]]) {
if (O.tidy) { const end = V.lerp(sh, el, 0.95), a = proj(sh), b = proj(end), at = Math.hypot(b[0] - a[0], b[1] - a[1]), Y = O.yoke || O.top, m = proj(p.chest), inn = Math.sign((m[0] - (a[0] + b[0]) / 2) * (b[1] - a[1]) - (m[1] - (a[1] + b[1]) / 2) * (b[0] - a[0])), seam = Math.abs(facing) > 0.45 ? Wa(1.7) - 0.75 : 99;
nudge = nud(el) + (lift$ ? 0.4 : 0); if (pat && !O.loose) slv$.push([pid, a[0] + ox, a[1] + oy, (b[0] - a[0]) / (at || 1), (b[1] - a[1]) / (at || 1), at || 0]); capsule(sh, end, Wa(O.loose ? 1.85 : 1.7), Wa(O.loose ? 1.95 : 1.7), Y, 2.6, 2.2, (s, u, x, y) => (O.sleeveEdge && s > at - 1 ? [O.sleeveEdge, 0.1] : s > at - 0.5 ? [Y, -0.7] : s > 0.8 && u * inn > seam ? [Y, -1.1] : O.loose && texTop ? texTop(s, u, x, y) : null), 0.6); nudge = 0; }
else capsule(sh, V.lerp(sh, el, O.loose ? 0.72 : 0.5), Wa(O.loose ? 1.85 : 1.65), Wa(O.loose ? 1.85 : 1.55), O.yoke || O.top, 2.6, 2.2, O.loose ? texTop : undefined, O.loose ? 0.5 : undefined);
nudge = nud(el); capsule(V.lerp(sh, el, O.tidy ? 0.8 : 0.45), el, Wa(1.3), Wa(1.2), O.skin); nudge = nud(V.lerp(el, hd, 0.5)); capsule(el, hd, Wa(1.2), Wa(1.05), O.skin); nudge = 0;
}
} else if (O.bareArms) {
for (const [sh, el, hd] of [[p.shL, p.elL, p.handL], [p.shR, p.elR, p.handR]]) {
capsule(sh, el, Wa(1.35), Wa(1.2), O.skin); nudge = nud(V.lerp(el, hd, 0.5)); capsule(el, hd, Wa(1.2), Wa(1.05), O.skin); nudge = 0;
}
} else {
for (const [sh, el, hd] of [[p.shL, p.elL, p.handL], [p.shR, p.elR, p.handR]]) { capsule(sh, el, Wa(1.5), Wa(1.3), sleeve); nudge = nud(V.lerp(el, hd, 0.5)); capsule(el, hd, Wa(1.3), Wa(1.1), sleeve); nudge = 0; }
}
const club0 = pid;
if (p.club) {
const hands = p.grip || V.lerp(p.handL, p.handR, 0.5); nudge = nud(hands);
const kind = O.tidy ? HEADS[O.club] || HEADS.plain : null;
const beh$ = Math.abs(B[0]) > 0.6, by$ = kind && beh$ && Math.abs(p.club[1]) < 3 && !p.bag ? clamp(1 - Math.hypot(p.club[0] - 0.3, p.club[2]) / 3, 0, 1) : 0, side$ = O.lefty ? -1 : 1, CL = by$ ? V.add(p.club, [-2.6 * by$, 0, -1.9 * side$ * by$]) : p.club;
const dir = V.norm(V.sub(CL, hands));
const gripEnd = V.add(hands, V.mul(dir, kind ? 4.6 : 3.2));
const butt = V.add(hands, V.mul(dir, -1.2));
const g$ = line(butt, gripEnd, t => GRIP[1]); nudge = nud(gripEnd);
const wd$ = kind && kind.c === WOODH, h$ = line(gripEnd, CL, t => wd$ ? GRAPH[t < 0.5 ? 2 : 3] : kind && kind.c !== DARKH ? SHAFT : STEEL[t < 0.5 ? 2 : 3]); nudge = 0;
if (kind) { thin.add(g$); thin.add(h$);
const lat = dir[0], z$ = [0, 0, side$], nrm = V.norm(V.sub(z$, V.mul(dir, V.dot(z$, dir)))), u$ = V.sub([0, 1, 0], V.mul(dir, dir[1])), ip = V.mul(V.norm(u$), hands[1] > p.chest[1] ? -1 : 1), w = clamp(Math.abs(lat) * 1.3 - 0.15, 0, 1);
const tw = beh$ ? V.norm(V.lerp(nrm, ip, w)) : [0.97, 0, 0.24 * side$], back = V.mul(V.norm(V.sub(V.mul([1, 0, 0], 1), V.mul(dir, dir[0]))), -1);
if (kind.deep) capsule(V.add(CL, V.add(V.mul(tw, 1.1), V.mul(back, kind.deep * 0.5))), V.add(CL, V.add(V.mul(tw, 1.3), V.mul(back, kind.deep))), kind.r[0], kind.r[1] * 0.9, kind.c, 2.0, 2.6);
nudge = kind.base ? 1 : 0;
capsule(V.add(CL, V.mul(tw, kind.at[0])), V.add(CL, V.mul(tw, kind.at[1])), kind.r[0], kind.r[1], kind.c, kind.base || (kind.deep ? 2.1 : 2.5), 2.4); nudge = 0;
const k$ = pid - 1, dot$ = (P3, c) => { const q = proj(P3), x = Math.floor(q[0] + ox), y = Math.floor(q[1] + oy), k = y * Wd + x; if (x >= 0 && y >= 0 && x < Wd && y < Hd && (part[k] === k$ || (kind.deep && part[k] === k$ - 1))) s.px[k] = c; };
const m$ = V.add(CL, V.mul(tw, (kind.at[0] + kind.at[1]) / 2));
if (kind.lit) dot$(V.add(kind.deep ? V.add(m$, V.mul(back, kind.deep * 0.5)) : V.add(CL, V.mul(tw, kind.at[1])), [0, kind.deep ? 0.7 : 0.5, 0]), kind.c[kind.lit]);
if (kind.sole) for (const t of [0, 0.5, 1]) dot$(V.add(CL, V.add(V.mul(tw, kind.at[0] + (kind.at[1] - kind.at[0]) * t), V.mul(dir, 0.7))), STEEL[1]);
} else {
const toe = V.add(p.club, [1.6, 0, 0.4]);
capsule(p.club, toe, 0.75, 0.6, STEEL, 2.2, 2); }
}
const fist = h => { if (!O.tidy || h[1] < p.chest[1] + 1.5) return null; const q = proj(h), x = q[0] + ox, y = q[1] + oy, dx = Math.floor(x) + 0.5 - x, dy = Math.floor(y) + 0.5 - y; return V.add(h, V.add(V.mul(R, dx), [0, -dy, 0])); };
const hand0 = pid; for (const [h, r, c] of [[p.handL, 1.25, O.gloveL || O.skin], [p.handR, 1.2, O.skin]]) {
const f = fist(h); nudge = nud(h); capsule(f || h, V.add(f || h, [0, f ? -0.02 : -0.2, 0]), f ? 1.25 : r, f ? 1.25 : r, c, 2.6); } nudge = 0; const hand1 = pid;
if (O.towel) {
for (const dir of [1, -1]) capsule(V.add(p.shL, V.add(V.mul(frontV, 0.6 * dir), [0, 1.4, 0])), W(V.add(V.lerp(pelvis, p.shL, 0.3), V.mul(frontV, (Wb(3.4) + (O.coat || TT ? 0.4 : 0)) * dir)), 1.4, 1.0), 1.45, 1.3, O.towel, 2.6, 2.0,
(s, u, x, y) => (s > 5.5 && s < 6.6 ? [O.towel, -1.0] : null));
}
if (O.umbrella && O.prop !== 'brolly' && p.umb) {
const hands = V.lerp(p.handL, p.handR, 0.5), apex = W(p.umb, -1.2, -0.3), ax = V.norm(V.sub(apex, hands)), side = V.norm(V.sub(p.shL, p.shR));
const u = V.norm(V.sub(side, V.mul(ax, V.dot(side, ax)))), v = [ax[1] * u[2] - ax[2] * u[1], ax[2] * u[0] - ax[0] * u[2], ax[0] * u[1] - ax[1] * u[0]];
line(V.sub(hands, V.mul(ax, 1.2)), apex, () => GRIP[2]);
const N = 16, U2 = O.umbrella2 || O.umbrella;
for (let i = 0; i < N; i++) {
const a = (i + 0.5) / N * Math.PI * 2, dir = V.add(V.mul(u, Math.cos(a)), V.mul(v, Math.sin(a)));
capsule(V.add(apex, V.mul(dir, 1.2)), V.add(apex, V.sub(V.mul(dir, 8.0), V.mul(ax, 3.2))), 2.1, 1.35, (i >> 1) & 1 ? U2 : O.umbrella, 2.6, 2.4);
}
capsule(apex, V.add(apex, V.mul(ax, 0.8)), 0.6, 0.5, GRIP, 1.6, 1);
} else if (O.umbrella && O.prop !== 'brolly') {
const hands = V.lerp(p.handL, p.handR, 0.5), bk = V.mul(frontV, -1);
const apex = W(V.add(p.head, V.add(V.mul(bk, 4.2), [0, 9.2, 0])), -2.2, -0.6), side = V.norm(V.sub(p.shL, p.shR));
line(V.add(hands, [0, -1, 0]), apex, () => GRIP[2]);
const N = 16, U2 = O.umbrella2 || O.umbrella;
for (let i = 0; i < N; i++) {
const a = (i + 0.5) / N * Math.PI * 2, dir = V.add(V.mul(bk, Math.cos(a)), V.mul(side, Math.sin(a)));
capsule(V.add(apex, V.mul(dir, 1.2)), V.add(apex, V.add(V.mul(dir, 8.0), [0, -3.2, 0])), 2.1, 1.35, (i >> 1) & 1 ? U2 : O.umbrella, 2.6, 2.4);
}
capsule(apex, V.add(apex, [0, 0.8, 0]), 0.6, 0.5, GRIP, 1.6, 1);
}
if (O.prop) {
const hands = V.lerp(p.handL, p.handR, 0.5), side = V.norm(V.sub(p.shL, p.shR)), PC = O.propC || PROP;
if (O.prop === 'paddle') {
const top = V.add(hands, V.add(V.add(V.mul(frontV, 1.2), V.mul(side, 2.2)), [0, 15.5, 0]));
line(V.add(hands, [0, -1, 0]), top, () => GRIP[2]);
capsule(V.add(top, V.add(V.mul(side, -1.3), [0, 1.6, 0])), V.add(top, V.add(V.mul(side, 1.3), [0, 1.6, 0])), 1.9, 1.9, PC, 2.6, 1.6, (s, u) => (Math.abs(u) < 0.5 && s > 0.6 && s < 2.6 ? [GRIPR, 0] : null));
} else if (O.prop === 'standard') {
const top = V.add(hands, V.add(V.mul(frontV, 1.2), [0, 21, 0]));
line(V.add(hands, [0, -2, 0]), top, () => STEEL[1]);
for (let i = 0; i < 4; i++) { const y = 1.2 + i * 1.7;
capsule(V.add(top, V.add(V.mul(side, -4.2), [0, y, 0])), V.add(top, V.add(V.mul(side, 4.2), [0, y, 0])), 1.05, 1.05, PC, 2.7, 1.2,
i > 0 ? (s, u) => ((s > 1 && s < 5.2) || (s > 6.2 && s < 7.4) ? [GRIPR, 0.4] : null) : undefined); }
} else if (O.prop === 'signal') {
const top = V.add(hands, V.add(V.mul(side, 2.5), [0, 12, 0]));
line(V.add(hands, [0, -1, 0]), top, () => STEEL[1]);
const fl = WD ? V.mul(V.norm(WD), 2 + ws * 2.5) : V.mul(side, 4);
for (let i = 0; i < 3; i++) capsule(V.add(top, [0, -0.8 - i * 1.1, 0]), V.add(top, V.add(fl, [0, -0.8 - i * 1.1 - (WD ? (1 - ws) * 1.2 : 0), 0])), 0.75, 0.75, PC, 2.5, 1.6);
} else if (O.prop === 'flagstick') {
const out = V.mul(side, -1.3), base = V.add([p.handR[0], O.propLift || 0, p.handR[2]], out), top = V.add(base, [0, 44, 0]);
line(base, top, t => POLE[t > 0.97 ? 1 : 2]);
if (WD) { const fd = V.norm(WD), len = 1.2 + ws * 2.4;
for (let i = 0; i < 3; i++) capsule(V.add(top, V.add(V.mul(fd, 0.6), [0, -1 - i * 1.0, 0])), V.add(top, V.add(V.mul(fd, 0.6 + len), [0, -1 - i * 1.0 - (1 - ws) * 1.4, 0])), 0.65, 0.65, O.propC || TOORIE, 2.4, 1.6); }
else for (let i = 0; i < 3; i++) capsule(V.add(top, V.add(V.mul(side, -0.9), [0, -1 - i * 1.0, 0])), V.add(top, V.add(V.mul(side, -3.2), [0, -1.4 - i * 1.0, 0])), 0.65, 0.65, O.propC || TOORIE, 2.4, 1.6);
} else if (O.prop === 'camera') {
const fh = V.norm([p.face[0], 0, p.face[2]]), body = V.add(p.head, V.add(V.mul(fh, 3.6), [0, -0.9, 0]));
capsule(V.add(body, V.mul(side, 0.6)), V.add(body, V.mul(side, -0.8)), 1.35, 1.35, GRIPR, 2.0, 1.4);
capsule(V.add(body, V.mul(fh, 0.8)), V.add(body, V.mul(fh, 6.2)), 1.05, 1.2, LENSW, 2.6, 2.0);
capsule(V.add(body, V.mul(fh, 6.2)), V.add(body, V.mul(fh, 7.2)), 1.25, 1.25, GRIPR, 1.6, 1.2);
} else if (O.prop === 'tvcam') {
const fh = V.norm([p.face[0], 0, p.face[2]]), sh = V.add(p.shR, [0, 2.1, 0]);
capsule(V.add(sh, V.mul(fh, -2.4)), V.add(sh, V.mul(fh, 2.4)), 1.7, 1.7, CAMBOX, 2.4, 1.8);
capsule(V.add(sh, V.mul(fh, 2.6)), V.add(sh, V.mul(fh, 4.6)), 1.2, 1.35, GRIPR, 1.8, 1.4);
capsule(V.add(sh, V.add(V.mul(fh, -1.0), [0, 1.9, 0])), V.add(sh, V.add(V.mul(fh, 0.8), [0, 1.9, 0])), 0.55, 0.55, GRIPR, 2.0, 1);
} else if (O.prop === 'boom') {
const fh = V.norm([p.face[0], 0, p.face[2]]), end = V.add(hands, V.add(V.mul(fh, 8), [0, 15, 0]));
line(V.add(hands, V.mul(V.norm(V.sub(hands, end)), 3)), end, () => STEEL[1]);
const d = V.norm(V.sub(end, hands));
capsule(end, V.add(end, V.mul(d, 2.6)), 1.45, 1.45, FUR, 2.4, 1.6, (s, u, x, y) => [FUR, (x * 3 + y) % 4 < 2 ? -0.5 : 0.3]);
} else if (O.prop === 'clipboard') {
const c = V.add(hands, V.add(V.mul(frontV, 1.6), [0, 1.4, 0]));
capsule(V.add(c, V.mul(side, -1.3)), V.add(c, V.mul(side, 1.3)), 1.6, 1.6, PAPER, 2.6, 1.4, (s, u) => (Math.abs(u) > 1.1 ? [RAKE, 0] : null));
} else if (O.prop === 'lead') {
line(p.handR, V.add(Rig.LEAD_END, [0, 1.6, 0]), t => GRIPR[t < 0.5 ? 2 : 1]);
} else if (O.prop === 'pushchair') {
const B = O.propC || PUSHC, H = PUSH_AT, sd = [1, 0, 0], fw = [0, 0, 1], at = (x, y, z) => [H[0] + x, y, H[2] + z];
const hL = V.add(H, V.mul(sd, 2.4)), hR = V.add(H, V.mul(sd, -2.4)); const side = sd;
line(hL, hR, () => GRIPR[2]);
for (const sg of [-1, 1]) {
const top = sg > 0 ? hL : hR, rear = at(sg * 2.3, 1.2, 3.4), front = at(sg * 2.0, 1.0, 8.6);
line(top, rear, () => STEEL[1]); line(at(sg * 2.2, 4.6, 3.6), front, () => STEEL[1]);
capsule(V.add(rear, V.mul(side, sg * -0.3)), V.add(rear, V.mul(side, sg * 0.3)), 1.35, 1.35, GRIPR, 2.0, 1.6);
capsule(V.add(front, V.mul(side, sg * -0.25)), V.add(front, V.mul(side, sg * 0.25)), 1.0, 1.0, GRIPR, 2.0, 1.6);
}
capsule(at(0, 6.0, 4.2), at(0, 7.4, 7.6), 2.5, 2.2, B, 2.4, 2.2);
capsule(at(0, 10.6, 3.8), at(0, 9.4, 6.2), 2.7, 2.2, B, 1.6, 2.2);
} else if (O.prop === 'mower') {
const B = O.propC || MOWER, H = PUSH_AT, at = (x, y, z) => [H[0] + x, y, H[2] + z], hL = V.add(H, [2.4, 0, 0]), hR = V.add(H, [-2.4, 0, 0]);
line(hL, hR, () => GRIPR[2]);
for (const sg of [-1, 1]) line(sg > 0 ? hL : hR, at(sg * 2.2, 3.4, 2.4), () => STEEL[1]);
capsule(at(-3.0, 1.1, 1.8), at(3.0, 1.1, 1.8), 1.1, 1.1, GRIPR, 2.0, 1.6);
capsule(at(-2.8, 1.0, 5.6), at(2.8, 1.0, 5.6), 0.95, 0.95, STEEL, 2.0, 1.8);
for (const z of [2.6, 3.6, 4.6]) capsule(at(-2.8, 2.6, z), at(2.8, 2.6, z), 1.3, 1.3, B, 2.4, 2.2);
capsule(at(0.6, 4.4, 3.2), at(0.6, 4.8, 3.6), 1.4, 1.2, STEEL, 2.2, 1.8);
capsule(at(-3.0, 2.0, 7.4), at(3.0, 2.2, 7.4), 1.7, 1.7, CATCH, 2.4, 2.0);
} else if (O.prop === 'trolley') {
const H = PUSH_AT, at = (x, y, z) => [H[0] + x, y, H[2] + z], ax = at(0, 1.7, 6.2);
line(V.add(H, [2.0, 0, 0]), V.add(H, [-2.0, 0, 0]), () => GRIPR[2]); line(H, ax, () => STEEL[1]); line(at(0, 4.4, 5.2), at(0, 0.9, 10.6), () => STEEL[1]);
line(at(-2.6, 1.7, 6.2), at(2.6, 1.7, 6.2), () => STEEL[0]);
for (const sg of [-1, 1]) capsule(at(sg * 2.6, 1.7, 6.2), at(sg * 3.1, 1.7, 6.2), 1.65, 1.65, GRIPR, 2.0, 1.6);
capsule(at(-0.25, 0.9, 10.6), at(0.25, 0.9, 10.6), 0.9, 0.9, GRIPR, 2.0, 1.6);
bagAt(at(0, 3.6, 8.0), at(0, 12.2, 2.6));
} else if (O.prop === 'brolly') {
const grip = Math.hypot(...V.sub(p.handL, p.handR)) > 4 ? p.handR : hands, rt = V.mul(side, -1);
const tip = V.add([grip[0], 0, grip[2]], V.add(V.mul(rt, 3.4), V.mul(frontV, 1.4))), top = V.add(grip, [0, 1.0, 0]), U = O.umbrella || GRIPR;
line(top, tip, () => GRIPR[2]);
capsule(V.lerp(top, tip, 0.22), V.lerp(top, tip, 0.8), 1.05, 0.6, U, 2.6, 1.8);
} else if (O.prop === 'trophy' && (O.propShape === 'jug' || O.propShape === 'plate')) {
const T = O.propC || TROPHY;
if (O.propShape === 'plate') {
const c = V.add(hands, V.add(V.mul(frontV, 1.8), [0, 4.2, 0])), sd = side;
capsule(V.add(c, V.mul(sd, -0.1)), V.add(c, V.mul(sd, 0.1)), 3.4, 3.4, T, 2.6, 2.6, (s, u, x, y) => (Math.hypot(u, s - 0.1) > 2.4 ? [T, -0.8] : null));
} else {
const h0 = V.add(hands, V.add(V.mul(frontV, 1.4), [0, 1.6, 0])), c = V.add(h0, [0, 1.2, 0]);
capsule(V.add(h0, [0, -0.6, 0]), h0, 1.2, 1.2, GRIPR, 2.0, 1.2);
capsule(c, V.add(c, [0, 4.2, 0]), 1.6, 1.1, T, 2.4, 2.6);
capsule(V.add(c, [0, 4.4, 0]), V.add(c, [0, 4.9, 0]), 1.15, 0.7, T, 1.6, 1.4);
capsule(V.add(c, V.add(V.mul(side, 1.8), [0, 3.6, 0])), V.add(c, V.add(V.mul(side, 2.2), [0, 1.0, 0])), 0.5, 0.45, T, 2.4, 1.6);
}
} else if (O.prop === 'trophy' && O.tidy && (O.propSize || 1) >= 1.2) {
const q = proj(hands), wide = Math.hypot(...V.sub(p.handL, p.handR)) > 9, off = wide ? 0 : V.dot(frontV, R) * 3.4, id = pid++;
const X = Math.round(q[0] + ox + off), Y = Math.round(q[1] + oy) + (wide ? 3 : 2), over = wide && q[2] > proj(p.chest)[2] + 2, hand = k => part[k] >= hand0 && part[k] < hand1;
cupAir = Rig.cup((x, y, c) => put(x, y, c, over && !hand(y * Wd + x) ? q[2] + 6 : q[2] - 0.4, id), X, Y, O.propC || TROPHY, GRIPR).map(([x, y]) => (x < 0 || y < 0 || x >= Wd || y >= Hd ? -1 : y * Wd + x));
} else if (O.prop === 'trophy') {
const z = O.propSize || 1, h0 = V.add(hands, V.add(V.mul(frontV, 1.4 * z), [0, 2.2 * z, 0])), c = V.add(h0, [0, 2.6 * z, 0]), T = O.propC || TROPHY;
capsule(V.add(h0, [0, -1.2 * z, 0]), V.add(h0, [0, -0.6 * z, 0]), 1.2 * z, 1.2 * z, GRIPR, 2.0, 1.2);
capsule(h0, c, 0.5 * z, 0.45 * z, T, 2.2, 1.6);
capsule(c, V.add(c, [0, 3.0 * z, 0]), 0.9 * z, 1.75 * z, T, 2.4, 3.0);
capsule(V.add(c, [0, 3.0 * z, 0]), V.add(c, [0, 3.2 * z, 0]), 1.75 * z, 1.75 * z, T, 1.4, 1.4);
for (const sg of [-1, 1]) capsule(V.add(c, V.add(V.mul(side, sg * 1.5 * z), [0, 2.6 * z, 0])), V.add(c, V.add(V.mul(side, sg * 2.7 * z), [0, 1.0 * z, 0])), 0.5 * z, 0.45 * z, T, 2.4, 1.6);
} else if (O.prop === 'rake' && p.rake) {
const F = V.add(p.rake, [0, 0.6, 0]), top = V.add(hands, V.mul(V.norm(V.sub(hands, F)), 3.4));
line(top, F, () => RAKE[2]);
capsule(V.add(F, V.mul(side, -2.4)), V.add(F, V.mul(side, 2.4)), 0.7, 0.7, O.propC || RAKE, 2.2, 1.6);
for (let i = -2; i <= 2; i++) line(V.add(F, V.mul(side, i * 1.1)), V.add(F, V.add(V.mul(side, i * 1.1), [0, -0.6, 0.5])), () => RAKE[1]);
} else if (O.prop === 'rake') {
const h = p.handR, foot = V.add(V.lerp(p.ankleR, p.toeR, 0.5), V.add(V.mul(side, -3.5), V.mul(frontV, 2.5)));
line(V.add(h, V.mul(V.norm(V.sub(h, foot)), 6)), foot, () => RAKE[2]);
const across = V.norm([frontV[0], 0, frontV[2]]);
capsule(V.add(foot, V.mul(across, -2.4)), V.add(foot, V.mul(across, 2.4)), 0.7, 0.7, O.propC || RAKE, 2.2, 1.6);
} else if (O.prop === 'cap' && O.cap) {
const c = V.add(p.handR, [0, 1.5, 0]), sh = O.propShape;
capsule(V.add(c, [0, -0.6, 0]), V.add(c, [0, 0.4, 0]), 2.1, 1.5, O.cap, 2.4, 2.2);
if (sh === 'ball' || sh === 'flat' || sh === 'visor') capsule(V.add(c, V.add(V.mul(side, -1.8), [0, -0.7, 0])), V.add(c, V.add(V.mul(side, -3.6), [0, -1.1, 0])), 0.85, 0.65, O.brim || O.cap, 1.6, 1.4);
else if (sh === 'bucket') capsule(V.add(c, [0, -0.8, 0]), V.add(c, [0, -0.9, 0]), 3.0, 3.0, O.brim || O.cap, 1.8, 1.2);
} else if (O.prop === 'pinflag') {
const C = O.propC || TOORIE, gap = Math.hypot(...V.sub(p.handL, p.handR));
if (gap > 5) for (let i = 0; i <= 5; i++) { const t = i / 5, top = V.add(V.lerp(p.handL, p.handR, t), V.mul(frontV, 0.4)), sag = Math.sin(t * Math.PI) * 0.7;
capsule(V.add(top, [0, 0.2 - sag, 0]), V.add(top, [0, -3.8 - sag, 0]), 0.95, 0.9, C, 2.5, 1.6, (s, u) => (i % 2 ? [C, -0.25] : null)); }
else { const c = V.add(V.lerp(p.handL, p.handR, 0.5), V.add(V.mul(frontV, 1.0), [0, 0.7, 0]));
capsule(V.add(c, V.mul(side, -1.3)), V.add(c, V.mul(side, 1.3)), 1.3, 1.3, C, 2.4, 1.8); capsule(V.add(c, [0, 0.9, 0]), V.add(c, [0, 1.1, 0]), 1.0, 1.0, C, 2.0, 1.4); }
}
}
{
const id = headId = pid++, hr = 3.35, h2 = proj(p.head), cx = h2[0] + ox, cy = h2[1] + oy;
const face = V.norm(p.face), up = [0, 1, 0];
const fUp = V.norm(V.sub(up, V.mul(face, V.dot(up, face)))), fSide = V.norm([face[2], 0, -face[0]]);
const fB = O.tidy && face[1] > 0 && Math.hypot(face[0], face[2]) > 0.05 ? V.norm([face[0], 0, face[2]]) : face, bUp = fB === face ? fUp : up; const bearded = O.tidy && O.beard;
for (let y = Math.floor(cy - hr - 2); y <= cy + hr + 1; y++) for (let x = Math.floor(cx - hr - 2); x <= cx + hr + 2; x++) {
const sx = (x + 0.5 - cx) / hr, sy = (y + 0.5 - cy) / hr, dd = sx * sx + sy * sy;
if (dd > 1.08) continue;
const sz = Math.sqrt(Math.max(0, 1 - dd));
const nW = V.norm(V.add(V.add(V.mul(R, sx), V.mul(up, -sy)), V.mul(B, sz)));
const l = sx * LV[0] + sy * LV[1] + sz * LV[2];
const fdot = V.dot(nW, face);
let rmp = O.skin, bi = 2.6, bare = false;
const low = O.tidy && !O.beard && nW[1] < 0.1;
const cs = O.capStyle, up1 = nW[1], hs = O.hairStyle;
const fu = V.dot(nW, fUp), fs = Math.abs(V.dot(nW, fSide));
const open = !cs || cs === 'none' || cs === 'visor' || cs === 'headband', vz = O.tidy && cs === 'visor' ? 0.2 : 0, crown = open && fu > (hs === 'buzz' ? 0.44 : 0.38) - fs * 0.32 && !(vz && fdot > 0.3 && up1 < 0.4 + vz);
const capTop = cs === 'beanie' ? up1 > 0.12 - fdot * 0.15 : cs === 'flat' ? up1 > 0.38 - fdot * 0.12 : cs === 'ball' ? up1 > 0.26 - fdot * 0.1
: cs === 'bucket' ? up1 > (O.tidy && !O.strawHat ? 0.34 : 0.06) - fdot * 0.05 : cs === 'tam' ? up1 > 0.3 - fdot * 0.08 : cs === 'headband' ? up1 > 0.2 - fdot * 0.12 && up1 < 0.48 - fdot * 0.08 : cs === 'visor' ? up1 > 0.24 + vz - fdot * 0.1 && up1 < 0.5 + vz * 0.8 + fdot * 0.1 && fdot > -0.35 : false;
if (capTop) { rmp = O.cap; bi = 2.4; if (cs === 'beanie' && (x + y) % 2 === 0) bi -= 0.4; }
else if (hs === 'buzz' ? fdot < -0.12 || (fdot < 0.22 && up1 > 0.3) || crown
: hs === 'curly' ? fdot < 0.02 || (fdot < 0.4 && up1 > 0.0)
: hs === 'afro' ? (O.tidy ? fdot < -0.05 || (fdot < 0.28 && up1 > 0.12) || crown : fdot < 0.1 || (fdot < 0.45 && up1 > -0.05))
: hs === 'locs' ? fdot < 0.05 || (fdot < 0.3 && up1 > 0.1) || (fdot < (O.tidy ? 0.25 : 0.62) && up1 > -0.55)
: hs === 'bob' ? fdot < 0.0 || (O.tidy ? (fdot < 0.3 && up1 > -0.3) || (fdot < 0.9 && up1 > 0.42) : (fdot < 0.6 && up1 > -0.4) || (fdot < 0.9 && up1 > 0.3))
: hs === 'receding' ? (fdot < -0.05 && up1 < 0.5) || (fdot < 0.25 && up1 > -0.2 && up1 < 0.28)
: hs === 'cornrows' ? fdot < -0.1 || (fdot < 0.25 && up1 > 0.15) || crown
: hs === 'slick' ? fdot < -0.05 || (fdot < 0.16 && up1 > 0.22) || crown
: O.hairStyle !== 'shaved' && (fdot < -0.05 || (fdot < 0.3 && up1 > 0.1) || crown || (O.longHair && fdot < (O.tidy ? 0.12 : O.hairFix ? 0.34 : 0.62) && up1 > -0.55))) {
rmp = O.hair; bi = 1.9;
if (hs === 'curly' || hs === 'afro') bi += (x * 5 + y * 3) % 4 < 2 ? -0.55 : 0.35;
else if (hs === 'buzz' && open) bi += (x + y) % 2 ? 0.5 : 0;
else if (hs === 'buzz' && fdot > -0.55 && (x + y) % 2) rmp = O.skin;
else if (hs === 'locs') bi += x % 2 ? -0.5 : 0.25;
else if (hs === 'cornrows' && (open ? Math.floor((V.dot(nW, fSide) + 1) * 6) % 3 === 0 : Math.floor((V.dot(nW, fSide) + 1) * 4.5) % 2)) { rmp = O.skin; bi = 1.2; }
else if (hs === 'slick') bi += up1 > 0.55 ? 0.8 : 0.1;
else if (hs === 'bob') bi += 0.15;
} else if (O.beard || O.eyewear) {
const fdot = V.dot(nW, fB), fu = V.dot(nW, bUp);
const lens = O.eyewear === 'wrap' ? fdot > 0.2 && fu > -0.16 && fu < 0.2 : O.eyewear === 'shades' || O.eyewear === 'specs' ? fdot > 0.5 && fu > -0.15 && fu < 0.19 && fs > 0.1 : false;
const bd = O.beard, mo = !(O.tidy && bd === 'mous') && fdot > 0.5 && fu < -0.22 && fu > -0.5 && fs < 0.5;
if (lens) { rmp = O.eyewear === 'specs' ? SPECS : LENS; bi = O.eyewear === 'wrap' ? 1.4 + (fu > 0.06 ? 1.2 : 0) : O.eyewear === 'specs' ? (fu > 0.1 ? 0.3 : 2.2) : 0.6; }
else if (bd === 'mous' ? mo : bd === 'short' ? mo || (fdot > -0.05 && fu < -0.42) : bd === 'full' ? mo || (fdot > -0.35 && fu < -0.18) : false) { rmp = O.hair; bi = 1.6;
if (bd === 'short' && O.tidy) { if (fu > -0.4 && !(mo && fu < -0.3)) rmp = O.skin, bi = 2.6; else rmp = O.hair.map((c, i) => c.map((v, j) => v * 0.62 + O.skin[Math.min(i, O.skin.length - 1)][j] * 0.38)), bi = 1.9; }
else if (bd === 'short' && !mo && (x + y) % 2) rmp = O.skin; }
else if (O.eyewear && fdot > -0.25 && fdot <= (O.eyewear === 'wrap' ? 0.2 : 0.5) && Math.abs(fu - 0.08) < 0.07) { rmp = LENS; bi = 0.2; }
}
bare = O.tidy && rmp === O.skin && fdot > -0.2;
const v = bi + (l - 0.4) * 2.4 * LK;
const k$ = y * Wd + x, own = bare && facing > 0 && x >= 0 && y >= 0 && x < Wd && y < Hd && part[k$] >= 0 && part[k$] < arm0;
if (own) nudge = Math.max(0, depth[k$] - h2[2] - sz * hr) + 0.01;
put(x, y, bare ? pick(rmp, Math.max(v, sy > 0.78 || sx > 0.8 ? 2.2 : 2.9), x, y, 0) : pick(rmp, v, x, y, 0.5), h2[2] + sz * hr, id); if (own) nudge = 0;
if (bare && x >= 0 && y >= 0 && x < Wd && y < Hd && part[y * Wd + x] === id) face$[y * Wd + x] = 1;
else if (bearded && rmp !== O.skin && fu < 0.3 && fdot > -0.4 && x >= 0 && y >= 0 && x < Wd && y < Hd && part[y * Wd + x] === id) face$[y * Wd + x] = 2;
}
const toward = V.dot(face, B);
const lip = (look, face, toward) => { if (!O.tidy || O.beard !== 'mous' || toward < 0.1) return;
const m = V.add(p.head, V.mul(look, hr * 0.92)), e = proj([m[0], m[1] + V.dot(V.sub(m, p.head), B) * tilt + 0.15 + (O.peakUp || 0), m[2]]), my = Math.round(e[1] + oy - 0.5) + 2, mx = Math.floor(e[0] + ox - 0.5), c = O.hair[1].map((v, j) => v * 0.6 + O.skin[1][j] * 0.4);
for (const d of toward > 0.75 ? [-1, 0, 1, 2] : [0, 1]) put(mx + d, my, c, e[2] + 9, id); };
if (O.eyewear) lip(face, face, V.dot(face, B));
if (O.tidy && !O.eyewear && face[1] < -0.5 && Math.hypot(face[0], face[2]) > 0.05) { const f0 = V.norm([face[0], 0, face[2]]), sd = [f0[2], 0, -f0[0]]; if (V.dot(f0, B) > 0.45) for (const g of [-1, 1]) {
const e3 = V.add(p.head, V.add(V.mul(V.norm([f0[0], -0.42, f0[2]]), hr * 0.92), V.mul(sd, g * hr * 0.42))), e = proj([e3[0], e3[1] + V.dot(V.sub(e3, p.head), B) * tilt - 0.3, e3[2]]);
put(Math.round(e[0] + ox - 0.5), Math.round(e[1] + oy - 0.5), O.skin[0].map((v, j) => v * 0.75), e[2] + 9, id); } }
if (toward > -0.15 && !O.eyewear) {
const side = V.norm([face[2], 0, -face[0]]), look = O.tidy && face[1] > 0 ? V.norm([face[0], -0.2, face[2]]) : face;
for (const sgn of [-1, 1]) {
const e3 = V.add(p.head, V.add(V.mul(look, hr * 0.92), V.add(V.mul(side, sgn * hr * 0.42), [0, 0.15, 0])));
if (V.dot(V.sub(e3, p.head), B) < 0.2) continue;
const e = proj(O.tidy ? V.add(e3, [0, V.dot(V.sub(e3, p.head), B) * tilt + (O.peakUp || 0), 0]) : e3), ex = Math.round(e[0] + ox - 0.5), ey = Math.round(e[1] + oy - 0.5);
if (O.tidy) (eyes$ = eyes$ || []).push([ex, ey, e[2] + 9, id, sgn, toward]); else put(ex, ey, hex('#1b1210'), e[2] + 9, id);
}
lip(look, face, toward);
if (O.tidy && p.mouth && toward > 0.5 && !O.beard) {
const m = V.add(p.head, V.mul(look, hr * 0.92)), e = proj([m[0], m[1] + V.dot(V.sub(m, p.head), B) * tilt - 1.6, m[2]]), my = Math.round(e[1] + oy - 0.5), mx = Math.floor(e[0] + ox - 0.5);
put(mx, my, hex('#7d2f2a'), e[2] + 9, id); if (p.mouth !== 'o') put(mx + 1, my, hex('#7d2f2a'), e[2] + 9, id);
}
}
const cs = O.capStyle, fwd = V.norm(O.capBack ? [-face[0], 0, -face[2]] : [face[0], 0, face[2]]);
if (cs === 'flat' || cs === 'ball' || cs === 'visor') {
const onHead = q => V.add(q, [0, V.dot(V.sub(q, p.head), B) * tilt, 0]);
const flat = cs === 'flat', edge = fd => (flat ? 0.38 - fd * 0.12 : cs === 'ball' ? 0.26 - fd * 0.1 : 0.24 - fd * 0.1);
const vis = O.tidy && cs === 'visor', lift = O.tidy ? 0.16 + (vis ? 0.2 : 0) : 0, side = [fwd[2], 0, -fwd[0]], L = flat ? 2.1 : O.flatBrim ? 3.3 : 3.0, drop = O.flatBrim ? 0.05 : flat ? 0.25 : (O.tidy ? 0.25 : 0.45) - Math.min(0, face[1]) * (O.tidy ? 0.7 : 1.4) - (O.tidy ? Math.max(0, face[1]) * 1.6 : 0);
const bill = pid; for (const a of [-0.6, 0, 0.6]) { if (vis) pid = bill;
const d = V.add(V.mul(fwd, Math.cos(a)), V.mul(side, Math.sin(a))), u = Math.min(0.9, edge(Math.cos(a)) + 0.06 + lift);
const root = V.add(p.head, V.mul(V.add(V.mul(d, Math.sqrt(1 - u * u)), [0, u, 0]), hr * 0.97));
const out = V.add(V.mul(fwd, Math.cos(a * 0.55)), V.mul(side, Math.sin(a * 0.55))), tip = V.add(root, V.add(V.mul(out, a ? L * 0.85 : L), [0, -drop, 0]));
capsule(onHead(root), onHead(tip), flat ? 0.85 : 0.75, flat ? 0.7 : 0.6, O.brim || O.cap, vis ? 2.7 : O.tidy ? 2.1 : 1.6, vis ? 1 : 1.4);
}
if (O.rope) for (let i = -8; i <= 8; i++) {
const a = i / 8 * 1.15, d = V.add(V.mul(fwd, Math.cos(a)), V.mul(side, Math.sin(a))), u = Math.min(0.9, edge(Math.cos(a)) + 0.16 + lift), q = V.add(p.head, V.mul(V.add(V.mul(d, Math.sqrt(1 - u * u)), [0, u, 0]), hr * 1.02));
if (V.dot(V.sub(q, p.head), B) < -0.6) continue; const e = proj(onHead(q)); put(Math.round(e[0] + ox - 0.5), Math.round(e[1] + oy - 0.5), O.rope, e[2] + 3, id);
}
}
if (cs === 'beanie' && O.pom)
capsule(V.add(p.head, [0, hr * 1.02, 0]), V.add(p.head, [0, hr * 1.02 + 0.3, 0]), 1.45, 1.45, O.brim || O.cap, 2.6, 2.0, (s, u, x, y) => [O.brim || O.cap, (x + y) & 1 ? -0.45 : 0.1]);
if (cs === 'tam') {
const side = [fwd[2], 0, -fwd[0]], ctr = V.add(p.head, V.add(V.mul(side, 0.8), [0, hr * 0.8, 0]));
for (let i = 0; i < 10; i++) {
const a = (i / 10) * Math.PI * 2, dir = V.add(V.mul(fwd, Math.cos(a)), V.mul(side, Math.sin(a)));
capsule(ctr, V.add(ctr, V.add(V.mul(dir, hr * 1.02), [0, -0.3 - 0.3 * Math.sin(a), 0])), 1.5, 0.95, O.cap, 2.3, 1.7);
}
capsule(V.add(ctr, [0, 1.2, 0]), V.add(ctr, [0, 1.4, 0]), 0.95, 0.95, O.toorie || TOORIE, 2.4, 1.6);
}
if (cs === 'bucket' && O.strawHat) {
const c0 = V.add(p.head, [0, hr * 0.42, 0]), sd = [fwd[2], 0, -fwd[0]], RR = 6.1;
for (let u = -RR; u <= RR; u += 0.4) for (let v = -RR; v <= RR; v += 0.4) { const q = Math.hypot(u, v); if (q > RR) continue;
const w = V.add(c0, V.add(V.add(V.mul(fwd, v), V.mul(sd, u)), [0, v * 0.3 - (q > 4.6 ? 0.35 : 0), 0])), e = proj(w), x = Math.round(e[0] + ox - 0.5), y = Math.round(e[1] + oy - 0.5);
put(x, y, pick(O.cap, (q > RR - 0.9 ? 1.5 : 2.6) + (v < -2 ? -0.5 : 0) + (q < 3.4 ? -0.9 : 0), x, y, 0.5), e[2] + (V.dot(V.sub(w, p.head), B) > 0 ? 3 : 0), id); }
}
if (cs === 'bucket') {
const side = [fwd[2], 0, -fwd[0]];
for (let i = 0; i < 14; i++) {
const a = (i / 14) * Math.PI * 2, dir = V.add(V.mul(fwd, Math.cos(a)), V.mul(side, Math.sin(a)));
const b0 = V.add(p.head, V.add(V.mul(dir, hr * 0.9), [0, hr * 0.16, 0]));
if (O.strawHat) break;
if (O.tidy) { const up$ = q => V.add(q, [0, V.dot(V.sub(q, p.head), B) * tilt * 0.9, 0]), b1 = V.add(b0, [0, hr * 0.34, 0]);
capsule(up$(b1), up$(V.add(b1, V.add(V.mul(dir, 1.25), [0, -0.55, 0]))), 0.8, 0.6, O.cap, 1.7, 1.2); continue; }
capsule(b0, V.add(b0, V.add(V.mul(dir, 1.1), [0, -0.5, 0])), 0.85, 0.65, O.cap, 1.9, 1.4);
}
}
if (O.longHair && (O.hairFix || O.tidy)) {
const fw = V.norm([face[0], 0, face[2]]), sd = [fw[2], 0, -fw[0]];
for (const u of [-0.62, 0, 0.62]) { const l0 = V.add(p.head, V.add(V.mul(sd, u * hr), V.add(V.mul(fw, -hr * (0.72 - Math.abs(u) * 0.2)), [0, 0.1, 0])));
capsule(l0, W(V.add(l0, V.add(V.mul(sd, -u * 0.6), V.add(V.mul(fw, -1.0), [0, u ? -5.6 : -7.4, 0]))), 2.6, 1.2), 1.45, 1.0, O.hair, u ? 2.0 : 2.4); }
} else if (O.longHair) {
const fwd = V.norm([face[0], 0, face[2]]), side = [fwd[2], 0, -fwd[0]];
for (const sgn of [-1, 1]) {
const l0 = V.add(p.head, V.add(V.mul(side, sgn * hr * 0.82), V.add(V.mul(fwd, -hr * 0.15), [0, -0.4, 0])));
capsule(l0, W(V.add(l0, V.add(V.mul(side, sgn * 0.5), [0, -3.6, 0])), 2.3, 1.0), 1.25, 0.95, O.hair, 2.1);
}
}
{
const hs = O.hairStyle, fw = V.norm([face[0], 0, face[2]]), sd = [fw[2], 0, -fw[0]], bk = V.mul(fw, -1), hat = cs && cs !== 'none' && cs !== 'headband' && cs !== 'visor';
if (hs === 'afro') { const c0 = V.add(p.head, V.add(V.mul(bk, hat ? 1.3 : O.tidy ? 2.0 : 1.0), [0, hat ? 0.2 : 1.5, 0])), af = O.tidy ? (hat ? 3.6 : 4.1) : hat ? 3.7 : 4.3;
capsule(c0, V.add(c0, [0, 0.3, 0]), af, af, O.hair, 2.0, 2.4, (s, u, x, y) => [O.hair, (x * 5 + y * 3) % 4 < 2 ? -0.55 : 0.3]); }
if (hs === 'locs') for (const a of [-1.6, -1.0, -0.45, 0, 0.45, 1.0, 1.6]) {
const dir = V.add(V.mul(bk, Math.cos(a)), V.mul(sd, Math.sin(a))), l0 = V.add(p.head, V.add(V.mul(dir, hr * 0.85), [0, 0.2, 0]));
capsule(l0, W(V.add(l0, V.add(V.mul(dir, 0.6), [0, -5.6 + Math.abs(a) * 0.6, 0])), 2.7, 1.3), 0.85, 0.75, O.hair, a % 0.9 ? 1.8 : 2.3, 2.0); }
if (hs === 'braids') for (const sgn of [-1, 1]) {
const b0 = V.add(p.head, V.add(V.mul(sd, sgn * hr * 0.8), V.add(V.mul(bk, 0.8), [0, -0.8, 0])));
capsule(b0, W(V.add(b0, V.add(V.mul(sd, sgn * 0.4), V.add(V.mul(fw, 1.2), [0, -5.2, 0]))), 2.4, 1.1), 0.95, 0.75, O.hair, 2.1, 2.0, s => [O.hair, (s % 1.6) < 0.8 ? -0.6 : 0.3]); }
if (hs === 'bob' && O.tidy) for (const sgn of [-1, 1]) {
const l0 = V.add(p.head, V.add(V.mul(sd, sgn * hr * 0.84), V.add(V.mul(bk, hr * 0.42), [0, -0.6, 0])));
capsule(l0, W(V.add(l0, V.add(V.mul(sd, sgn * 0.25), [0, -2.2, 0])), 0.8, 0.3), 1.2, 1.15, O.hair, 2.3); }
else if (hs === 'bob' && !O.hairFix) for (const sgn of [-1, 1]) {
const l0 = V.add(p.head, V.add(V.mul(sd, sgn * hr * 0.85), V.add(V.mul(bk, hr * 0.2), [0, 0.2, 0])));
capsule(l0, W(V.add(l0, [0, -2.4, 0]), 0.8, 0.3), 1.45, 1.35, O.hair, 2.1); }
}
if (O.headset) {
const side = [fwd[2], 0, -fwd[0]];
const HC = O.headsetC || GRIPR;
for (const sgn of [-1, 1]) capsule(V.add(p.head, V.mul(side, sgn * hr * 0.98)), V.add(p.head, V.add(V.mul(side, sgn * hr * 0.98), [0, -0.5, 0])), 1.15, 1.15, HC, 2.0, 1.4);
line(V.add(p.head, V.mul(side, -hr * 0.95)), V.add(p.head, [0, hr * 1.08, 0]), () => HC[1]); line(V.add(p.head, [0, hr * 1.08, 0]), V.add(p.head, V.mul(side, hr * 0.95)), () => HC[1]);
}
if (O.ponytail) {
const back = V.norm([-face[0], 0, -face[2]]);
const t0 = V.add(p.head, V.add(V.mul(back, hr * 0.9), [0, 0.4, 0]));
capsule(t0, W(V.add(t0, V.add(V.mul(back, 2), [0, -4.5, 0])), 3.2, 2.0), 1.3, 0.8, O.hair, 2.4);
}
const back = V.norm([-face[0], 0, -face[2]]), hatLow = cs === 'flat' || cs === 'beanie' || cs === 'bucket' || cs === 'tam';
if (O.hairStyle === 'bun') {
const at = hatLow ? [0.8, -0.2] : cs === 'ball' ? [0.95, 0.3] : [0.55, 0.85];
const b0 = V.add(p.head, V.add(V.mul(back, hr * at[0]), [0, hr * at[1], 0]));
capsule(b0, V.add(b0, V.add(V.mul(back, 0.5), [0, 0.3, 0])), 1.55, 1.45, O.hair, 2.3);
}
if (O.hairStyle === 'curly') {
const side = [back[2], 0, -back[0]], y0 = cs && cs !== 'none' && cs !== 'visor' ? -0.05 : 0.3;
for (const a of [-1.25, -0.6, 0, 0.6, 1.25]) {
const dir = V.add(V.mul(back, Math.cos(a)), V.mul(side, Math.sin(a)));
const c0 = V.add(p.head, V.add(V.mul(dir, hr * 0.85), [0, hr * (y0 - Math.abs(a) * 0.12), 0]));
capsule(c0, V.add(c0, [0, -0.6, 0]), 1.3, 1.15, O.hair, a % 1.2 ? 2.0 : 2.5, 2.6);
}
}
if (O.beard === 'full') {
const c0 = V.add(p.head, V.add(V.mul(fB, hr * 0.55), V.mul(bUp, -hr * 0.62))), j$ = pid;
capsule(c0, V.add(c0, V.add(V.mul(fB, 0.3), V.mul(bUp, -0.9))), 1.9, 1.3, O.hair, 1.9);
if (bearded) mark(face$, part, j$, 2);
}
}
if (eyes$) drawEyes();
const out$ = O.tidy && !O.dress && !O.boxy && !O.puffer && (O.untuck || O.coat || TT === 'rain');
if (out$ || tuck$) { const a = proj(V.lerp(pelvis, p.chest, 0.18)), b = proj(p.chest);
if (Math.abs(a[0] - b[0]) < 0.42 * Math.abs(a[1] - b[1])) hem(s.px, part, own$, O.coat || O.top, out$ || knitT || O.skirt ? null : O.belt || O.shoes, Math.ceil(a[1] + oy - 0.3), Wd, low0, arm0, out$); }
const gems = sd => { const L = [], up = V.norm(V.sub(p.chest, pelvis));
for (const [odd, h] of [[0, -3], [1, 2]]) for (let i = 0; i < 4; i++) { const a = (i + odd / 2) * Math.PI / 2, d = V.add(V.mul(fr$, Math.cos(a)), V.mul(sd, Math.sin(a))), see = V.dot(d, B);
if (see > 0.5) { const q = proj(V.add(V.add(p.chest, V.mul(up, h)), V.mul(d, Wb(3.4)))); L.push([Math.floor(q[0] + ox), Math.floor(q[1] + oy), see]); } }
return L.sort((a, b) => b[2] - a[2]); };
let on$ = null; if (O.tidy && (pat === 'stripes' || pat === 'argyle')) { const c = proj(p.chest), b = proj(pelvis), n = Math.hypot(c[0] - b[0], c[1] - b[1]) || 1;
on$ = pattern(s.px, part, own$, O.top, O.top2, pat, [Math.floor(c[0] + ox), Math.floor(c[1] + oy)], (c[0] - b[0]) / n, (c[1] - b[1]) / n, Wd, Hd, low0, arm0, slv$, pat === 'argyle' ? gems(V.norm(V.sub(p.shL, p.shR))) : null); }
const px = s.px.slice(), rod = new Uint8Array(pid + 1); for (const q of thin) rod[q] = 1;
if (O.tidy) { rod.fill(2, arm0, club0); rod.fill(3, hand0, hand1); }
if (O.beard) swap(face$, 2, 0); contour(s.px, px, part, depth, face$, rod, Wd, Hd, low0, arm0);
if (vest$ || open$ || (O.tidy && (camp || O.hood))) { seams(s.px, px, part, depth, own$, O.skin, Wd, low0, club0, camp || (O.hood && !vest$ && !open$)); specks(px, part, own$, O.skin, Wd, Hd, low0, club0); }
else if (O.tidy && !O.coat) specks(px, part, own$, O.skin, Wd, Hd, low0, club0);
if (O.tidy) slivers(px, part, own$, Wd, low0, arm0, club0);
if (col$ && !O.puffer && !O.boxy && O.collar !== O.top) {
const c = proj(V.lerp(p.chest, p.neck, 0.45)), f = proj(frontV), o = proj([0, 0, 0]), w = proj(pelvis);
collar(px, s.px, part, own$, O.collar, O.skin, O.top, c[0] + ox, c[1] + oy, f[2] - o[2], f[0] - o[0], Wd, low0, arm0, col$, Math.abs(c[0] - w[0]) < 4); }
if (on$) scraps(px, s.px, part, own$, O.top, on$, Wd, pat === 'argyle' ? 6 : 3);
if (zip$ >= 0) own$[zip$] = O.top;
if (O.tidy && !camp) glints(px, part, own$, O.skin, Wd, low0, club0);
s.px = px;
cupAir = cupAir && cupAir.filter(k => k >= 0 && !s.px[k]);
if (thin.size) {
const K = []; for (let k = 0; k < s.px.length; k++) if (s.px[k] && part[k] >= 0 && rod[part[k]]) { K.push([k, s.px[k]]); s.px[k] = null; }
const solid = s.px; s.outline(hex('#140d10'));
let x0 = 1e9, x1 = -1, y0 = 1e9, y1 = -1; for (const [k] of K) { const x = k % Wd, y = (k / Wd) | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
const flat = x1 - x0 > y1 - y0, on = new Set(K.map(q => q[0]));
for (const [k, c] of K) { const q = flat ? k + Wd : k + 1; if (!(flat ? k + Wd < s.px.length : (k + 1) % Wd) || on.has(q)) continue;
if (part[q] >= 0) { const o = s.px[q]; if (part[q] < arm0 && o) s.px[q] = O.tidy ? edge(o) : [o[0] * 0.55, o[1] * 0.52, o[2] * 0.6]; }
else if (!solid[q]) s.px[q] = [c[0] * 0.38, c[1] * 0.38, c[2] * 0.42]; }
for (const [k, c] of K) s.px[k] = c;
} else s.outline(hex('#140d10'));
if (cupAir) for (const k of cupAir) s.px[k] = null;
if (opt.parts) { s.face = face$; s.neck = part.map(q => (neck$.has(q) ? 1 : 0)); s.arm = part.map(q => (q >= arm0 ? 1 : 0));
s.body = part.map(q => (q < 0 ? 0 : q < low0 ? 1 : q < arm0 ? 2 : q < club0 ? 3 : q < hand0 ? 4 : q < hand1 ? 5 : q < headId ? 6 : 7)); }
return s;
};
})();
