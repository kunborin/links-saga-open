(function (W) {
'use strict';
const G = W.G = W.G || {}, WD = 200, HT = 92, SKY = 52, CX = 100, FOOT = 76, TOP = 66;
const FLAG = [120, 28], BACK = -1.35, FACE = 1.25;
const DEG = [-1.35, -1.05, -0.5, 0.1, 0.6, 0.95, 1.25];
const BAG = ['#24345e', '#d9a33c'], SLUNG = [[-3.6, 12.5, -4.4], [3.6, 25.5, -4.2]];
const LIT = { dir: [-0.8, -0.35, 0.45], soft: 0.15 };
function mount(host, o = {}) {
const R = G.Rig, L = G.Look, C = G.Cast, P = () => Object.assign({}, G.React && G.React.poses, R.poses);
if (!host || !R || !L || !W.document) return null;
const cv = document.createElement('canvas'), x = cv.getContext && cv.getContext('2d'); if (!x) return null;
cv.width = WD; cv.height = HT + SKY; cv.className = 'px'; cv.setAttribute('aria-hidden', 'true');
let full = false, eve = false;
let OX = 0, live = false;
const wide = (n, ox) => { if (cv.width === n && OX === ox) return; cv.width = n; OX = ox; if (live) paint(true); };
const fit = () => { const h = host.clientHeight, w = host.clientWidth, sd = !full && o.side ? o.side() : 0;
if (sd > 0) { const k = Math.max(3, Math.min(Math.floor(h / 88), Math.floor((w - sd) / 44))), n = Math.ceil(w / k); wide(n, Math.round((w - sd) / 2 / k) - CX - 7); cv.style.cssText = `position:absolute;bottom:0;left:0;width:${n * k}px;height:${(HT + SKY) * k}px;image-rendering:pixelated`; return; }
wide(WD, 0); const k = full ? Math.max(3, Math.ceil(w / WD), Math.ceil(h / (HT + SKY)), eve && w > h ? 3 : Math.min(Math.floor(w / 55), Math.floor(h / 88))) : Math.max(3, Math.min(5, Math.floor((h - TOP) / 48)), h >= 560 ? Math.floor(h / 112) : 0, Math.ceil(w / WD)), cut = full ? (eve && w > h ? Math.max(0, Math.min(13, Math.ceil((125 - h) / k) + 76)) : 0) : Math.max(0, Math.min(8, Math.ceil((TOP + 56 * k - h) / k))); cv.style.cssText = `position:absolute;bottom:${-cut * k}px;left:50%;width:${WD * k}px;height:${(HT + SKY) * k}px;margin-left:${-WD * k / 2}px;image-rendering:pixelated`; };
host.append(cv); fit();
const grade = G.makeGrade(G.GOLDEN.grade), SUN = G.GOLDEN.light.sunTint, still = !!o.still, cue = o.cues || (() => {});
const bg = new Image(); let ready = false, dead = false, who = [], act = null, flagAt = 0, glow = 0, seen = '', raf = 0, tm = 0; live = true;
bg.onload = () => { ready = true; paint(true); }; bg.src = o.src;
const kept = new Map();
function fig(p, pose, ang, club) {
const key = p.key + '|' + (club ? club.join() : pose) + '|' + ang + (p.carry ? '|b' : ''); let f = kept.get(key); if (f) return f;
const O = p.carry ? Object.assign({}, p.O, { bag: L.rampFrom(BAG[0]), bagTrim: L.rampFrom(BAG[1]), bagStyle: 'pencil' }) : p.O, F = [Math.cos(ang), (O.lefty ? 1 : -1) * Math.sin(ang)], q0 = club ? R.swing(club[0], club[1], club[2]) : P()[pose] || R.poses.watch, q = p.carry ? Object.assign({}, q0, { bag: SLUNG }) : club || ang < 0.9 ? q0 : Object.assign({}, q0, { mouth: 'smile' });
const s = R.render(q, O, { F, tilt: 0.25 }, { w: club ? 84 : 60, h: club ? 72 : 60, anchor: club ? [0, 0, -9] : [0, 0, 0], light: LIT });
const c = document.createElement('canvas'); c.width = s.w; c.height = s.h; const g = c.getContext('2d'), im = g.createImageData(s.w, s.h), d = im.data, sh = [];
const on = (a, b) => { const v = a >= 0 && b >= 0 && a < s.w && b < s.h && s.px[b * s.w + a]; return v && !(v.length === 4 && v[3] < 0.5); };
for (let b = 0; b < s.h; b++) for (let a = 0; a < s.w; a++) if (on(a, b)) {
const v = s.px[b * s.w + a], t = grade(v[0] * SUN[0], v[1] * SUN[1], v[2] * SUN[2]), i = (b * s.w + a) * 4, rim = !on(a - 1, b) && !on(a - 1, b - 1) ? 0.55 : !on(a, b - 1) ? 0.18 : 0;
d[i] = t[0] + (255 - t[0]) * rim; d[i + 1] = t[1] + (200 - t[1]) * rim; d[i + 2] = t[2] + (118 - t[2]) * rim; d[i + 3] = 255;
const z = s.ay - b + 0.5; if (z >= 0) sh.push([Math.round(a - s.ax + z * 0.75), Math.round(z * 0.32)]);
}
g.putImageData(im, 0, 0); f = { c, ax: s.ax, ay: s.ay, sh }; if (kept.size > 90) kept.clear(); kept.set(key, f); return f;
}
function person(q, i) {
const lk = q.look, child = q.as === 'child', mac = q.as === 'mac', O = q.who ? C.outfit(q.who) : mac ? C.outfit(C.mentor(lk, { tone: q.tone })) : child ? C.childOutfit(lk) : L.build(lk);
return { O, key: [q.as || 'you', q.tone || '', q.who ? q.who.id : JSON.stringify(lk)].join('|'), look: lk, as: q.as || 'you', tone: q.tone, there: q.there, x: q.x == null ? 0 : q.x, y: q.y || 0, bag: q.bag, pose: 'watch', ang: FACE, club: null, i };
}
const bagOf = b => (G.Kit && (G.Kit.standBag || G.Kit.bagStand)) ? (G.Kit.standBag || G.Kit.bagStand)(b[0], b[1]) : null;
let bagC = null, bagK = '';
const YW = 60, YN = 80, MATS = 'mbhtwnogiskrajcve', HEADS = ['short', 'buzz', 'curly', 'afro', 'bob', 'long', 'ponytail', 'bun', 'braids', 'cornrows', 'locs', 'slick', 'lowbun'];
const YL = { mac: [0, 0, 86, 74, 42, 56], jeans: [42, 0, 71, 78, 24, 56], shorts: [66, 0, 71, 78, 24, 56], hat: [90, 0, 94, 64, 24, 20], hand: [114, 0, 84, 95, 10, 10], cap: [60, 88, 75, 80, 20, 32] };
HEADS.forEach((h, n) => { YL['h:' + h] = [n % 10 * 20, 56 + (n / 10 | 0) * 32, 75, 80, 20, 32]; });
let yp = null, yd = null, yr = null;
function yearsLoad() { if (yp) return; yp = new Image(); yp.onload = () => { try { const c = document.createElement('canvas'), h = yp.height - HT - SKY; c.width = WD; c.height = h; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(yp, 0, -HT - SKY); yd = g.getImageData(0, 0, WD, h).data; } catch (e) { yd = null; } }; yp.src = o.years || (W.__v ? W.__v('img/years.webp') : 'img/years.webp'); }
function yearsFig(col, parts) {
const N = YN * YN, mt = new Uint8Array(N), lv = new Uint8Array(N), ed = new Uint8Array(N);
for (const [k, dx, dy] of parts) { const [u, v, X, Y, w, h] = YL[k]; for (let b = 0; b < h; b++) for (let a = 0; a < w; a++) { const i = ((v + b) * WD + u + a) * 4; if (yd[i + 3] < 128) continue; const j = (Y + b + (dy || 0) - YW) * YN + X + a + (dx || 0) - YW; mt[j] = 1 + Math.round((yd[i] - 8) / 12); lv[j] = Math.round(yd[i + 1] / 50); ed[j] = yd[i + 2] > 127 ? 1 : 0; } }
const c = document.createElement('canvas'); c.width = c.height = YN; const g = c.getContext('2d'), im = g.createImageData(YN, YN), SX = 94 - YW, SY = 86 - YW, on = (a, b) => a >= 0 && b >= 0 && a < YN && b < YN && mt[b * YN + a];
const RIM = [null, [201, 121, 63, 0.5], [255, 181, 78, 0.78], [255, 240, 186, 0.86]], LV = [0.34, 0.43, 0.53, 0.63, 0.9], COOL = [34, 30, 62], TINT = [1.04, 0.93, 0.96];
for (let b = 0; b < YN; b++) for (let a = 0; a < YN; a++) { const j = b * YN + a; if (!mt[j]) continue;
const m = MATS[mt[j] - 1], base = col[m], k = LV[lv[j]]; let r = 0;
if (ed[j]) { const vx = SX - a, vy = SY - b, d = Math.hypot(vx, vy), s = Math.sign(vx);
if (!on(a + s, b)) r = Math.abs(vx) > 2 || b > SY ? 3 : 2; if (!on(a, b - 1)) r = Math.max(r, d < 26 ? 3 : 2); if (!on(a - s, b)) r = Math.max(r, 1); if (r === 3 && d > 34) r = 2; if (r === 2 && d > 50) r = 1; }
const q = RIM[r]; for (let z = 0; z < 3; z++) { let v = m === 's' && lv[j] === 4 ? [255, 230, 166][z] : base[z] * k * TINT[z] + COOL[z] * (1 - k) * 0.55; if (r === 1) v = v * 0.5 + q[z] * 0.5; else if (r) v = q[z] * q[3] + base[z] * (1 - q[3]); im.data[j * 4 + z] = v; } im.data[j * 4 + 3] = 255; }
g.putImageData(im, 0, 0); return c;
}
const hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), mid = (r, d) => { const v = r && r[Math.min(2, r.length - 1)]; return !v ? hex(d) : typeof v === 'string' ? hex(v) : v; };
function years(lk, tone) {
if (!yd) { yearsLoad(); return show([{ look: lk, as: 'child', x: -9 }, { look: lk, as: 'mac', tone, x: 9, y: -2 }], 'gold'); }
const kid = C.childOf(lk), O = C.childOutfit(lk), M = C.outfit(C.mentor(lk, { tone })), cap = kid.look.hat !== 'none', h = kid.look.hair === 'bun' && cap ? 'lowbun' : HEADS.includes(kid.look.hair) ? kid.look.hair : 'short';
const col = { m: mid(M.skin, '#d9a47c'), b: hex('#b9552a'), h: mid(M.cap, '#7fa391'), t: hex('#94805f'), w: hex('#e6ddc8'), n: hex('#38456b'), o: hex('#6b4227'), g: hex('#4d3a2a'), i: hex('#efe3c4'), s: hex('#6a6472'), k: mid(O.skin, '#a66d48'), r: mid(O.hair, '#3a2a20'), a: mid(O.top, '#2c6f69'), j: mid(O.legs, '#3d5a87'), c: mid(O.cap, '#2e3d6b'), v: hex('#f0ece0'), e: hex('#2b2b30') };
const at = (m, k) => yearsFig(col, [['mac'], ['hat', -m, m], [kid.extra.child], ['h:' + h, k]].concat(cap ? [['cap', k]] : [], [['hand']]));
eve = true; fit(); who = []; act = null; yr = { f: [at(0, 0), at(1, 0), at(1, 1)], t: performance.now() }; glow = still ? 0 : 0.8; paint(true);
if (!still) run([0.7, 0.56, 0.42, 0.28, 0.14, 0].map(v => [70, () => { glow = v; }]), null);
}
function yearsPaint(wave, step) {
x.setTransform(1, 0, 0, 1, 0, 0); x.drawImage(yp, 0, 0, WD, HT + SKY, 0, 0, WD, HT + SKY);
for (let c = 0; c < 4; c++) { const y = 86 + (c > 1 ? [0, 0, 1, 1][(wave + c) % 4] : 0), n = c < 3 ? 4 : 3; x.fillStyle = '#ef5645'; x.fillRect(124 + c, y, 1, n); x.fillStyle = '#aa3030'; x.fillRect(124 + c, y + n - 1, 1, 1); }
for (let i = 0; i < 11; i++) { const r = n => { const v = Math.sin((i + 1) * n) * 4375.85; return v - Math.floor(v); }, p = (r(12.9) + step * (0.011 + r(7.3) * 0.012)) % 1; x.fillStyle = '#fff0ba'; x.globalAlpha = 0.75 * Math.sin(Math.PI * p); x.fillRect(Math.round(70 + r(3.7) * 58 + Math.sin(step * 0.21 + i) * 1.6), Math.round(132 - p * 46 - r(5.1) * 10), 1, 1); } x.globalAlpha = 1;
const t = performance.now() - yr.t; x.drawImage(yr.f[still || t > 1150 ? 2 : t > 800 ? 1 : 0], YW, YW);
}
function paint(force) {
if (dead || !ready) return;
const step = still ? 9 : Math.floor(performance.now() / 210), wave = still ? 0 : step % 4, sig = [yr ? step : wave, glow.toFixed(2), ...who.map(p => [p.key, p.pose, p.ang, p.club, p.x, p.y, p.bag].join())].join(); if (!force && sig === seen) return; seen = sig;
x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; if (yr) { yearsPaint(wave, step); shine(); return; }
if (OX || cv.width > WD) for (const X of [0, 2 * WD]) { x.setTransform(-1, 0, 0, 1, OX + X, SKY); x.drawImage(bg, 0, HT - bg.height); }
x.setTransform(1, 0, 0, 1, OX, SKY); x.drawImage(bg, 0, HT - bg.height);
for (let c = 0; c < 8; c++) { const h = c < 6 ? 5 : c < 7 ? 3 : 1, dy = [0, 0, 1, 1][(wave + (c >> 1)) % 4] * (c > 1 ? 1 : 0); x.fillStyle = '#ef5645'; x.fillRect(FLAG[0] + 1 + c, FLAG[1] + dy, 1, h); x.fillStyle = '#c23a30'; x.fillRect(FLAG[0] + 1 + c, FLAG[1] + dy + h - 1, 1, 1); }
const list = who.slice().sort((a, b) => a.y - b.y);
const F = list.map(p => [p, fig(p, p.pose, p.ang, p.club)]);
x.fillStyle = 'rgba(16,38,44,.42)'; const done = new Set();
const dot = (X, Y) => { const k = X + Y * WD; if (done.has(k) || X < 0 || Y < 58 || X >= WD || Y >= HT) return; done.add(k); x.fillRect(X, Y, 1, 1); };
for (const [p, f] of F) for (const [a, b] of f.sh) dot(CX + p.x + a, FOOT + p.y + b);
const me = who[0]; const bk = me && me.bag ? (me.bag === true ? BAG : me.bag) : null; if (bk && (!bagC || bagK !== bk.join())) { bagK = bk.join(); const s = bagOf(bk); if (s) { const c = document.createElement('canvas'); c.width = s.w; c.height = s.h; const g = c.getContext('2d'), im = g.createImageData(s.w, s.h); for (let i = 0; i < s.w * s.h; i++) { const v = s.px[i]; if (!v) continue; const t = grade(v[0] * SUN[0], v[1] * SUN[1], v[2] * SUN[2]); im.data.set([t[0], t[1], t[2], 255], i * 4); } g.putImageData(im, 0, 0); bagC = { c, ax: s.ax, ay: s.ay, w: s.w, h: s.h, s }; } }
const bag = me && me.bag && bagC ? bagC : null, BX = CX + 17, BY = FOOT - 2;
if (bag) for (let b = 0; b < bag.h; b++) for (let a = 0; a < bag.w; a++) if (bag.s.px[b * bag.w + a]) { const z = bag.ay - b + 0.5; if (z >= 0) dot(Math.round(BX + a - bag.ax + z * 0.75), Math.round(BY + z * 0.32)); }
if (bag) x.drawImage(bag.c, BX - bag.ax, BY - bag.ay);
for (const [p, f] of F) x.drawImage(f.c, CX + p.x - f.ax, FOOT + p.y - f.ay);
shine();
}
const shine = () => { if (!(glow > 0)) return; x.setTransform(1, 0, 0, 1, 0, 0); x.globalCompositeOperation = 'overlay'; x.globalAlpha = Math.min(1, glow); x.fillStyle = '#ffc35c'; x.fillRect(0, 0, cv.width, HT + SKY); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; };
const TURN = DEG.map((a, i) => [i ? 62 : 420, p => { p.pose = 'watch'; p.ang = a; }]);
const NOD = [[120, p => { p.pose = 'watch'; p.ang = FACE; }], [170, p => { p.pose = 'thumbDown'; }], [170, p => { p.pose = 'thumbUp'; }], [160, p => { p.pose = 'thumbDown'; }], [0, p => { p.pose = 'watch'; }]];
const SIDE = [[70, p => { p.ang = 0.95; }], [70, p => { p.ang = 0.6; }], [420, p => { p.ang = 0.25; }], [70, p => { p.ang = 0.6; }], [70, p => { p.ang = 0.95; }], [0, p => { p.ang = FACE; }]].map(([m, f]) => [m, p => { p.pose = 'watch'; f(p); }]);
const UP = [[260, p => { p.pose = 'lookL'; }], [0, p => { p.pose = 'watch'; }]].map(([m, f]) => [m, p => { p.ang = FACE; f(p); }]);
const TIP = [[200, p => { p.pose = 'hatReach'; }], [240, p => { p.pose = 'hatReach'; }], [0, p => { p.pose = 'watch'; }]].map(([m, f]) => [m, p => { p.ang = FACE; f(p); }]);
const SW = [[220, 'back', 0], [55, 'back', 0.2], [55, 'back', 0.4], [55, 'back', 0.6], [95, 'back', 0.75]].concat([0.4, 0.75].map(t => [34, 'down', t]), [0.05, 0.25, 0.5, 0.75].map(t => [38, 'through', t]), [[520, 'through', 1]]).map(([m, s, t]) => [m, p => { p.ang = FACE; p.club = [s, t, 0.8]; }]).concat([[0, p => { p.club = null; p.pose = 'watch'; }]]);
const OFF = [[60, p => { p.ang = 0.6; }], [60, p => { p.ang = -0.3; p.bag = false; p.carry = true; }], [60, p => { p.ang = BACK; }]].concat([0, 1, 2, 3, 4, 5].map(i => [105, p => { p.pose = ['strideL', 'strideMid', 'strideR', 'strideMid'][i % 4]; p.ang = BACK; p.y -= 2; glow = Math.max(0, i - 1) * 0.2; }]));
function run(list, p, end) { act = { list, p, i: 0, at: performance.now(), end }; list[0][1](p); if (still) { for (const m of list) m[1](p); act = null; paint(); if (end) end(); return; } go(); }
function tick(now) {
raf = 0; if (dead) return;
if (act) { const a = act; let n = 0; while (act === a && now - a.at >= a.list[a.i][0] && n++ < 4) { a.at += a.list[a.i][0]; a.i++; if (a.i >= a.list.length) { act = null; if (a.end) a.end(); break; } a.list[a.i][1](a.p); if (now - a.at > 250) a.at = now; } }
paint(); go();
}
let idle = performance.now() + 7000;
function go() {
if (dead || still) return;
if (act) { clearTimeout(tm); tm = 0; if (!raf) raf = requestAnimationFrame(tick); return; }
if (!tm) tm = setTimeout(() => { tm = 0; if (dead || !cv.isConnected) return stop(); if (document.hidden || !cv.offsetParent) return go();
const now = performance.now(); if (now > idle && who[0]) { idle = now + 8000 + Math.random() * 5000; const p = who[Math.random() * who.length | 0]; if (p.pose === 'watch' || p.as === 'mac') { const back = p.pose; return run([[900, q => { q.pose = Math.random() < 0.5 ? 'shift' : 'lookR'; }], [0, q => { q.pose = back; }]], p); } }
paint(); go(); }, 210);
}
function show(people, how = 'cut') { who = people.map(person); yr = null; if (eve) { eve = false; fit(); } if (how === 'turn') yearsLoad(); glow = 0; act = null; const p = who[0]; if (!p) return paint(true);
if (how === 'turn' && !still) { p.ang = BACK; paint(true); cue('turn'); run(TURN.concat(NOD), p); } else if (how === 'all' && !still) { const P = who.filter(q => !q.there); for (const q of P) q.ang = BACK; paint(true); cue('turn'); run(nods(P), p); } else if (how === 'gold' && !still) { glow = 0.8; paint(true); run([0.7, 0.56, 0.42, 0.28, 0.14, 0].map(v => [70, () => { glow = v; }]), p); } else { paint(true); go(); } }
const nods = (P, d = 3) => { const n = DEG.length + (P.length - 1) * d; return Array.from({ length: n }, (_, t) => [t ? 62 : 420, () => P.forEach((p, i) => { p.pose = 'watch'; p.ang = DEG[Math.max(0, Math.min(DEG.length - 1, t - i * d))]; })]).concat(NOD.map(([m, f]) => [m, () => P.forEach(f)])); };
function swap(i, q) { if (!who[i]) return; act = null; for (const p of who) { p.pose = 'watch'; p.ang = FACE; p.club = null; } const p = who[i] = person(q, i); idle = performance.now() + 8000; if (still) return paint(true); p.ang = BACK; paint(true); cue('turn'); run(TURN.map(([m, f], j) => [j ? m : 140, f]).concat(NOD), p); }
function wear(lk, key) { const p = who[0]; if (!p) return; const n = person({ ...p, look: lk }, 0); Object.assign(p, { O: n.O, key: n.key, look: lk, club: null, pose: 'watch', ang: FACE }); idle = performance.now() + 8000;
const m = still ? null : { hair: SIDE, hairC: SIDE, hand: SW, skin: UP, name: lk.hat && lk.hat !== 'none' ? TIP : NOD }[key]; if (key === 'hand' && m) cue('swing'); act = null; if (m) run(m, p); else paint(true); }
const leave = () => new Promise(done => { const p = who[0]; if (!p || still) return done(); cue('walk'); const P = who.slice(); if (P.length > 1) act = null; run(P.length > 1 ? OFF.map(([m, f]) => [m, () => P.forEach(f)]) : OFF, p, done); });
function stop() { dead = true; cancelAnimationFrame(raf); clearTimeout(tm); act = null; W.removeEventListener('resize', fit); }
W.addEventListener('resize', fit);
return { el: cv, show, swap, people: () => who.map(q => ({ as: q.as, x: OX + CX + q.x, front: q.ang === FACE })), years, wear, leave, stop, fit, full: on => { full = !!on; fit(); }, at: f => { act = null; f(who); paint(true); } };
}
G.Meet = { mount, W: WD, H: HT };
})(typeof window !== 'undefined' ? window : globalThis);
