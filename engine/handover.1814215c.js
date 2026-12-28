(function (W) {
'use strict';
const G = W.G = W.G || {}, WD = 240, HT = 210, DOOR = [120, 158], DARK = '#0a0f1a';
const YOU = 94, MID = 120, CAD = 147, FOOT = 197, WAIT = [150, 188], BAG = [138, 199], UP = 27, SIZES = [1, 0.87, 0.74, 0.6], SHOE = 3;
const FACE = 1.25, BACK = -1.35, TURN = [0.7, 0, -0.7, BACK];
const LIT = { dir: [-0.45, -0.35, 0.7], soft: 0.35 }, HUE = [[0.95, 6], [0.875, 5], [0.86, 12]], WARM = [255, 206, 128];
const HOLD = 300;
let TX = 'var(--px,monospace)'; try { if (/[?&]onefont=0(?!\d)/.test(location.search)) TX = 'var(--tx,system-ui,sans-serif)'; } catch (e) { }
const CSS = `dialog.hov{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:${DARK};color:#f6edd4;overflow:hidden;box-shadow:none;border-radius:0}
dialog.hov::backdrop{background:${DARK}}
.hov h2{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);margin:0}
.hovP{position:absolute;left:0;right:0;top:0;bottom:calc(186px + env(safe-area-inset-bottom,0px));overflow:hidden}
.hovP canvas{position:absolute;bottom:0;image-rendering:pixelated}
.hovP canvas.soft{-webkit-mask-image:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent);mask-image:linear-gradient(90deg,transparent,#000 9%,#000 91%,transparent)}
.hovW{position:absolute;left:0;right:0;bottom:0;height:calc(186px + env(safe-area-inset-bottom,0px));background:#14201b;box-sizing:border-box}
.hovW::before{content:"";position:absolute;left:0;right:0;top:0;height:2px;background:#2f463c}
.hovN{position:absolute;top:-8px;left:0;width:18px;height:10px;margin-left:-9px;background:#2f463c;clip-path:polygon(50% 0,100% 100%,0 100%)}
.hovN::after{content:"";position:absolute;inset:0;background:#14201b;clip-path:polygon(50% 3px,calc(100% - 3px) 100%,3px 100%)}
.hovI{position:relative;box-sizing:border-box;height:186px;max-width:560px;margin:0 auto;padding:12px max(16px,env(safe-area-inset-right,0px)) 14px max(16px,env(safe-area-inset-left,0px))}
.hovI b{display:block;font:400 16px/18px var(--px,monospace);color:var(--gold,#f2c14e)}
.hovI p{margin:4px 0 0;font:400 18px/23px ${TX};text-wrap:pretty}
.hovI small{position:absolute;left:16px;right:16px;bottom:82px;font:400 14px/17px ${TX};color:var(--mute,#b7b09c)}
.hovI button{position:absolute;left:max(16px,env(safe-area-inset-left,0px));right:max(16px,env(safe-area-inset-right,0px));bottom:14px;height:52px;border:0;border-radius:10px;background:var(--gold,#f2c14e);color:#1a1408;font:400 19px/1 var(--px,monospace);box-shadow:inset 0 -4px 0 var(--gold2,#b98a1f);cursor:pointer;touch-action:manipulation;user-select:none;-webkit-user-select:none}
.hovI button:active{box-shadow:inset 0 3px 0 var(--gold2,#b98a1f)}
.hovI button:focus-visible{outline:2px solid #fff0c0;outline-offset:2px}
dialog.hov.pc .hovP{bottom:0}.hov.pc .hovN{display:none}.hov.pc .hovW{left:auto;right:clamp(28px,3.4vw,64px);bottom:clamp(28px,7vh,84px);width:clamp(380px,31vw,560px);height:auto;border:2px solid #2f463c;border-radius:14px;box-shadow:0 8px 0 rgba(8,14,11,.4)}.hov.pc .hovW::before{display:none}
.hov.pc .hovI{height:clamp(236px,17vw,310px);max-width:none;padding:clamp(18px,1.6vw,28px)}.hov.pc .hovI b{font-size:clamp(18px,1.4vw,25px);line-height:1.2}.hov.pc .hovI p{margin-top:8px;font-size:clamp(21px,1.7vw,30px);line-height:1.35}.hov.pc .hovI small{left:clamp(18px,1.6vw,28px);right:clamp(18px,1.6vw,28px);bottom:calc(clamp(18px,1.6vw,28px) + 70px);font-size:16px;line-height:1.2}.hov.pc .hovI button{left:clamp(18px,1.6vw,28px);right:clamp(18px,1.6vw,28px);bottom:clamp(18px,1.6vw,28px);height:clamp(54px,3.6vw,64px);font-size:clamp(20px,1.5vw,26px)}
@media (min-width:1600px) and (min-height:900px){.hov.pc .hovW{width:640px}.hov.pc .hovI{height:352px}.hov.pc .hovI b{font-size:29px}.hov.pc .hovI p{font-size:35px}.hov.pc .hovI small{font-size:20px;bottom:104px}.hov.pc .hovI button{height:68px;font-size:29px}}
@media(max-height:460px){.hovP{bottom:calc(150px + env(safe-area-inset-bottom,0px))}.hovW{height:calc(150px + env(safe-area-inset-bottom,0px))}.hovI{height:150px;padding-top:8px}.hovI p{margin-top:2px;line-height:22px}.hovI button{height:44px;bottom:10px}.hovI small{bottom:68px}}`;
let S = null;
const el = (t, c, p) => { const e = document.createElement(t); if (c) e.className = c; if (p) p.append(e); return e; };
function css() { if (!document.getElementById('hovCss')) { const s = el('style', '', document.head); s.id = 'hovCss'; s.textContent = CSS; } }
function lit(sp, side) {
const c = document.createElement('canvas'); c.width = sp.w; c.height = sp.h; const g = c.getContext('2d'), im = g.createImageData(sp.w, sp.h), pts = [];
const on = (a, b) => { const v = a >= 0 && b >= 0 && a < sp.w && b < sp.h && sp.px[b * sp.w + a]; return v && !(v.length === 4 && v[3] < 0.5); };
const kL = side < 0 ? 0.06 : side > 0 ? 0.42 : 0.32, kR = side < 0 ? 0.42 : side > 0 ? 0.06 : 0.32;
for (let b = 0; b < sp.h; b++) for (let a = 0; a < sp.w; a++) if (on(a, b)) {
const v = sp.px[b * sp.w + a], i = (b * sp.w + a) * 4, z = sp.ay - b;
const rim = Math.max(on(a - 1, b) ? 0 : kL, on(a + 1, b) ? 0 : kR, on(a, b - 1) ? 0 : 0.22) * (0.35 + 0.65 * Math.max(0, Math.min(1, z / 40)));
for (let q = 0; q < 3; q++) im.data[i + q] = (v[q] * HUE[q][0] + HUE[q][1]) * (1 - rim) + WARM[q] * rim;
im.data[i + 3] = 255; if (z >= 0) pts.push(a - sp.ax, z);
}
g.putImageData(im, 0, 0); return { c, ax: sp.ax, ay: sp.ay, pts };
}
function smaller(sp, k) {
if (k === 1) return sp; const w = Math.ceil(sp.w * k) + 2, h = Math.ceil(sp.h * k) + 4, ax = Math.round(sp.ax * k) + 1, ay = Math.round(sp.ay * k) + 3, px = new Array(w * h).fill(null), N = 6;
for (let Y = 0; Y < h; Y++) for (let X = 0; X < w; X++) {
const V = [], C = []; let on = 0;
for (let j = 0; j < N; j++) { const d = ay + 1 - Y - (j + 0.5) / N, b = Math.floor(sp.ay + 1 - (d < SHOE ? d : SHOE + (d - SHOE) / k)); if (b < 0 || b >= sp.h) continue;
for (let i = 0; i < N; i++) { const a = Math.floor(sp.ax + 0.5 + (X - ax - 0.5 + (i + 0.5) / N) / k); if (a < 0 || a >= sp.w) continue; const v = sp.px[b * sp.w + a]; if (!v || (v.length === 4 && v[3] < 0.5)) continue; on++;
let q = 0; while (q < V.length && V[q] !== v && (V[q][0] !== v[0] || V[q][1] !== v[1] || V[q][2] !== v[2])) q++; if (q === V.length) { V.push(v); C.push(1); } else C[q]++; } }
if (on * 2 >= N * N) { let q = 0; for (let z = 1; z < C.length; z++) if (C[z] > C[q]) q = z; px[Y * w + X] = V[q]; }
}
return { w, h, ax, ay, px };
}
function heels(sp, C) {
if (!C || C.length < 2) return sp; const at = (x, y) => x >= 0 && x < sp.w && sp.px[y * sp.w + x];
const px = sp.px.slice(); for (let x = 0; x < sp.w; x++) for (let y = sp.ay + 1; y > sp.ay - 4; y--) if (y < sp.h && at(x, y)) { if (at(x - 1, y - 1) && at(x + 1, y - 1)) { for (let i = 0; i < 2; i++) px[(y - i) * sp.w + x] = C[Math.min(1 + i, C.length - 1)]; } break; }
return { w: sp.w, h: sp.h, ax: sp.ax, ay: sp.ay, px };
}
const sideOf = x => (x < DOOR[0] - 8 ? -1 : x > DOOR[0] + 8 ? 1 : 0);
function figure(s, who, pose, ang, x, size = 1) {
const side = sideOf(x), key = who + '|' + pose + '|' + ang + '|' + side + '|' + size; let f = s.kept.get(key); if (f) return f;
if (who === 'bag') f = lit(G.Kit.standBag(), side);
else {
const R = G.Rig, P = Object.assign({}, G.React && G.React.poses, R.poses), p = s.cast[who], O = p.fit(pose), lefty = O.lefty ? 1 : -1;
let sp = smaller(R.render(p.stance(pose, P), O, { F: [Math.cos(ang), lefty * Math.sin(ang)], tilt: 0.4 }, { w: 64, h: 60, anchor: [0, 0, 0], light: LIT }), size); if (ang === BACK) sp = heels(sp, O.shoes); f = lit(sp, side);
}
s.kept.set(key, f); return f;
}
function people(o) {
const C = G.Cast, L = G.Look, mac = o.mid.extra || {};
const one = (who, bag) => ({
fit: pose => C.outfit({ ...who, pose, extra: { ...who.extra, bag: undefined, bagTrim: undefined, bagStyle: undefined, ...(pose === 'bag' ? bag : null) } }),
stance: (pose, P) => (pose === 'bag' || pose === 'stand' ? C.pose({ pose }) : P[pose]) });
const plain = look => ({ fit: () => L.build(look), stance: (pose, P) => P.watch });
const own = w => { const x = w.extra || {}; return { bag: x.bag, bagTrim: x.bagTrim, bagStyle: x.bagStyle }; };
return { you: plain(o.you), mid: o.leaves ? one(o.mid, own(o.mid)) : o.mid.extra ? one(o.mid, own(o.mid)) : plain(o.mid.look), cad: one(o.cad, o.leaves ? { bag: mac.bag, bagTrim: mac.bagTrim, bagStyle: mac.bagStyle } : own(o.cad)) };
}
function paint(s) {
const g = s.g; g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
if (s.ready) g.drawImage(s.bg, 0, 0); else { const q = g.createLinearGradient(0, 0, 0, HT); q.addColorStop(0, '#39406b'); q.addColorStop(0.6, '#c98a63'); q.addColorStop(0.7, '#3c5a3c'); q.addColorStop(1, '#2f4a34'); g.fillStyle = q; g.fillRect(0, 0, WD, HT); }
const list = Object.entries(s.at).filter(e => e[1]).map(([who, p]) => ({ ...p, f: figure(s, who, p.pose, p.ang, p.x, p.size) })).sort((a, b) => a.y - b.y);
const m = s.mask, md = m.getContext('2d'), im = md.createImageData(WD, HT);
for (const p of list) { const dx = p.x - DOOR[0], dy = Math.max(6, p.y - DOOR[1]), n = Math.hypot(dx, dy), ux = dx / n * 0.8, uy = dy / n * 0.62, q = p.f.pts;
for (let i = 0; i < q.length; i += 2) for (let t = q[i + 1]; t < q[i + 1] + 1; t += 0.5) { const X = Math.round(p.x + q[i] + ux * t), Y = Math.round(p.y + uy * t); if (X >= 0 && Y >= 0 && X < WD && Y < HT) { const k = (Y * WD + X) * 4; im.data[k] = 122; im.data[k + 1] = 138; im.data[k + 2] = 179; im.data[k + 3] = 255; } } }
md.putImageData(im, 0, 0); g.globalCompositeOperation = 'multiply'; g.drawImage(m, 0, 0); g.globalCompositeOperation = 'source-over';
for (const p of list) g.drawImage(p.f.c, p.x - p.f.ax, p.y - p.f.ay - (p.bob || 0));
if (s.dark > 0) { g.globalAlpha = Math.min(1, s.dark); g.fillStyle = DARK; g.fillRect(0, 0, WD, HT); g.globalAlpha = 1; }
}
function fit(s) {
const pc = document.documentElement.classList.contains('dk2'); s.d.classList.toggle('pc', pc);
const w = s.pic.clientWidth, h = s.pic.clientHeight; let k = Math.max(4, Math.ceil(h / HT)); while (k > 2 && h / k < 70) k--;
s.up = Math.max(4, Math.min(UP, Math.floor(h / k) - 40));
if (k > 4 && w / k < 90) k = Math.max(4, Math.floor(w / 90));
if (pc) { k = Math.max(Math.ceil(w * 1.1 / WD), Math.ceil(h / HT)); while (h / k < 105 && WD * (k - 1) >= w) k--; }
s.k = k; s.left = pc ? w - WD * k : Math.round(w / 2) - 120 * k; s.cv.style.width = WD * k + 'px'; s.cv.style.height = HT * k + 'px'; s.cv.style.left = s.left + 'px'; s.cv.classList.toggle('soft', w > WD * k); notch(s);
}
function notch(s) { const b = s.o.beats[s.i], p = b && s.at[role(s, b[0])]; if (p) s.nt.style.left = Math.round(s.left + (p.goX == null ? p.x : p.goX) * s.k + s.k / 2) + 'px'; }
const role = (s, who) => (who === s.o.cad || who.id === s.o.cad.id ? 'cad' : who === s.o.mid || who.id === s.o.mid.id ? 'mid' : 'you');
function move(s, ms, at, end) {
finish(s); const m = { t: performance.now(), ms, at, end, id: 0, tm: 0 }; s.mv = m;
if (s.o.still || document.hidden) return finish(s);
const tick = () => { if (s.mv !== m) return; const k = (performance.now() - m.t) / ms; if (k >= 1) return finish(s); at(k); paint(s); m.id = requestAnimationFrame(tick); };
m.tm = setTimeout(() => { if (s.mv === m) finish(s); }, ms + 250);
at(0); paint(s); m.id = requestAnimationFrame(tick);
}
function finish(s) { const m = s.mv; if (!m) return; s.mv = null; cancelAnimationFrame(m.id); clearTimeout(m.tm); m.at(1); if (S === s) paint(s); if (m.end) m.end(); }
const step = (k, n) => Math.min(n, Math.floor(k * n + 1e-6));
const STRIDE = ['strideL', 'strideMid', 'strideR', 'strideMid'], walking = (s, n) => (G.React && G.React.poses && G.React.poses.strideL ? STRIDE[(n >> 1) % 4] : 'stand');
const far = n => SIZES[Math.min(3, Math.floor(n / UP * 3 + 1e-6))];
function place(s, i) {
const o = s.o, A = s.at; s.dark = 0; A.you = { x: YOU, y: FOOT, pose: 'watch', ang: FACE };
if (!o.leaves) { A.mid = { x: MID, y: FOOT, pose: 'watch', ang: FACE }; A.cad = { x: CAD, y: FOOT, pose: 'bag', ang: FACE }; A.bag = null; return; }
A.mid = i < 2 ? { x: MID, y: FOOT, pose: 'bag', ang: FACE } : i < 4 ? { x: MID, y: FOOT, pose: 'stand', ang: FACE } : { x: MID, y: FOOT - s.up, pose: 'stand', ang: BACK, size: far(s.up) };
A.cad = i < 3 ? { x: WAIT[0], y: WAIT[1], pose: 'stand', ang: FACE } : { x: CAD, y: FOOT, pose: 'bag', ang: FACE };
A.bag = i === 2 ? { x: BAG[0], y: BAG[1] } : null;
}
function line(s, i) {
const o = s.o, [who, text] = o.beats[i], last = i === o.beats.length - 1; finish(s); s.i = i; s.t = performance.now();
s.nm.textContent = who.name; s.tx.textContent = text; s.nt.hidden = false; s.nx.textContent = last ? 'Carry on' : 'Next'; s.sm.hidden = !(last && o.note); s.sm.textContent = o.note || ''; s.pic.style.cursor = last ? '' : 'pointer';
if (o.line) o.line(i, who, text);
const A = s.at; if (i) place(s, i - 1); else place(s, 0);
if (i === 0) move(s, 300, k => { s.dark = 1 - k; });
else if (!o.leaves) paint(s);
else if (i === 2) { A.mid.pose = 'stand'; move(s, 400, k => { A.bag = { x: Math.round(MID - 8 + (BAG[0] - MID + 8) * k), y: Math.round(BAG[1] - 7 * Math.sin(Math.PI * k)) }; }); }
else if (i === 3) { A.cad.goX = CAD; move(s, 600, k => { const n = step(Math.min(1, k / 0.8), 9); A.cad = { x: WAIT[0] - Math.round(3 * n / 9), y: WAIT[1] + n, goX: CAD, pose: n < 9 ? walking(s, n) : k < 1 ? 'stand' : 'bag', ang: FACE, bob: n % 2 && n < 9 ? 1 : 0 }; if (k === 1) A.bag = null; }, () => { if (o.take) o.take(); }); }
else if (i === 4) move(s, 1500, k => { const t = Math.min(1, k / 0.12), n = step(Math.max(0, (k - 0.12) / 0.88), s.up); A.mid = { x: MID, y: FOOT - n, size: far(n), pose: k > 0.12 && n < s.up ? walking(s, n) : 'stand', ang: k < 0.12 ? TURN[Math.min(3, Math.floor(t * 4))] : BACK, bob: n % 2 && n < s.up ? 1 : 0 }; });
else { place(s, i); paint(s); }
notch(s);
}
function next(s, fromPic) {
if (S !== s || s.out) return; const last = s.i === s.o.beats.length - 1;
if ((fromPic && last) || performance.now() - s.t < HOLD) return;
finish(s); if (s.o.tap) s.o.tap(last);
if (!last) return line(s, s.i + 1);
s.out = true; const p = s.at.mid, y0 = p.y;
move(s, 500, k => { s.dark = k; if (s.o.leaves) { const n = step(k, 4); s.at.mid = { ...p, y: y0 - n, pose: walking(s, n), bob: n % 2 }; } s.wd.style.opacity = s.o.still ? '' : String(1 - k); }, () => over(s));
}
function over(s) { if (S !== s) return; close(); if (s.o.done) s.o.done(); }
function close() {
const s = S; if (!s) return; S = null; const m = s.mv; if (m) { s.mv = null; cancelAnimationFrame(m.id); clearTimeout(m.tm); }
W.removeEventListener('resize', s.fit); try { if (s.d.open) s.d.close(); } catch (e) { } s.d.remove();
}
function open(o) {
if (S || !on || !o || !Array.isArray(o.beats) || !o.beats.length || !o.mid || !o.cad || !o.you) return false;
if (!G.Rig || !G.Look || !G.Cast || (o.leaves && !(G.Kit && G.Kit.standBag && o.beats.length === 5))) return false;
let d = null;
try {
css(); d = el('dialog', 'hov'); d.setAttribute('aria-labelledby', 'hovH'); if (!d.showModal) return false;
const h = el('h2', '', d); h.id = 'hovH'; h.textContent = o.title || ''; const pic = el('div', 'hovP', d), cv = el('canvas', '', pic); cv.width = WD; cv.height = HT; cv.setAttribute('aria-hidden', 'true');
const wd = el('div', 'hovW', d), nt = el('i', 'hovN', wd), box = el('div', 'hovI', wd), nm = el('b', '', box), tx = el('p', '', box), sm = el('small', '', box), nx = el('button', '', box); tx.setAttribute('aria-live', 'polite'); nx.type = 'button'; nt.setAttribute('aria-hidden', 'true');
const mask = document.createElement('canvas'); mask.width = WD; mask.height = HT;
const s = { o, d, pic, cv, g: cv.getContext('2d'), mask, wd, nt, nm, tx, sm, nx, kept: new Map(), at: {}, cast: people(o), i: 0, t: 0, dark: 1, mv: null, out: false, ready: false, bg: new Image(), k: 4, left: 0, up: UP };
for (const [who, pose, x] of [['you', 'watch', YOU], ['mid', o.leaves ? 'bag' : 'watch', MID], ['mid', 'stand', MID], ['cad', 'stand', WAIT[0]], ['cad', 'bag', CAD]]) if (who !== 'mid' || pose !== 'stand' || o.leaves) figure(s, who, pose, FACE, x);
s.fit = () => { fit(s); }; s.bg.onload = () => { s.ready = true; if (S === s) paint(s); }; s.bg.src = o.src || 'img/handover.webp';
nx.onclick = e => { e.stopPropagation(); next(s, false); }; pic.onclick = () => next(s, true);
d.addEventListener('cancel', e => { e.preventDefault(); over(s); });
document.body.append(d); d.showModal(); S = s; W.addEventListener('resize', s.fit); place(s, 0); fit(s); line(s, 0); nx.focus({ preventScroll: true }); return true;
} catch (e) { S = null; G.Handover.why = String(e && e.stack || e); if (d) { try { d.close(); } catch (_) { } d.remove(); } return false; }
}
let on = true; try { on = new URLSearchParams(W.location.search).get('handover') !== '1'; } catch (e) { }
G.Handover = { open, close, on, get state() { return S && { i: S.i, moving: !!S.mv, out: S.out, at: JSON.parse(JSON.stringify(S.at)), k: S.k }; } };
})(typeof window !== 'undefined' ? window : globalThis);
