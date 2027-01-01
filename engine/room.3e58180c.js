(function () {
const G = window.G, W = 240, H = 216, T = {
'edge': [0,0,240,216,0,0], 'shell.green': [241,0,240,216,0,0], 'shell.oak': [482,0,240,216,0,0], 'shell.plain': [0,217,240,216,0,0],
'glow': [241,217,98,123,142,51], 'case.dark': [340,217,61,123,26,39], 'case.oak': [402,217,61,123,26,39], 'win.oak': [464,217,83,93,79,15],
'win.oakred': [548,217,83,93,79,15], 'win.white': [632,217,83,93,79,15], 'lamp.cream': [0,434,25,74,187,100],
'lamp.cream.off': [26,434,25,74,187,100], 'lamp.green': [52,434,25,74,187,100], 'lamp.green.off': [78,434,25,74,187,100],
'bag': [104,434,28,71,185,103], 'view.tropic': [133,434,60,69,91,24], 'view.coast': [194,434,59,69,91,24], 'view.desert': [254,434,59,69,91,24],
'view.links': [314,434,59,69,91,24], 'view.park': [374,434,59,69,91,24], 'view.pines': [434,434,59,69,91,24],
'chairs.blue': [494,434,85,61,80,121], 'chairs.leather': [580,434,85,61,80,121], 'win.small': [666,434,55,61,93,31],
'royal.table': [0,509,69,33,87,123], 'day.big': [70,509,78,32,81,154], 'day.small': [149,509,56,32,92,154], 'shelf': [206,509,46,31,32,72],
'photo.brass': [253,509,44,31,166,67], 'photo.dark': [298,509,44,31,166,67], 'rug.blue': [343,509,123,30,61,158],
'rug.red': [467,509,123,30,61,158], 'card': [591,509,40,30,168,24], 'stool': [632,509,31,29,105,153], 'royal.cup': [664,509,29,24,107,99],
'sill': [694,509,11,22,124,63], 'pic.coast': [0,543,35,21,170,71], 'pic.desert': [36,543,35,21,170,71], 'pic.links': [72,543,35,21,170,71],
'pic.park': [108,543,35,21,170,71], 'pic.pines': [144,543,35,21,170,71], 'pic.tropic': [180,543,35,21,170,71],
'cup.season.gold': [216,543,13,20,14,11], 'mat': [230,543,123,17,62,190], 'cup.jug.gold': [354,543,10,15,16,16],
'cup.jug.silver': [365,543,10,15,16,16], 'cup.plate.gold': [376,543,11,14,15,17], 'cup.plate.silver': [388,543,11,14,15,17],
'cup.cup.gold': [400,543,11,13,15,18], 'cup.cup.silver': [412,543,11,13,15,18], 'cup.small.gold': [424,543,7,11,17,20],
'cup.small.silver': [432,543,7,11,17,20], 'tour.0': [440,543,7,10,169,54], 'tour.1': [448,543,7,10,177,54], 'tour.2': [456,543,7,10,185,54],
'tour.3': [464,543,7,10,193,54], 'tour.4': [472,543,7,10,201,54]
};
const PIECES = [['walls', 'Walls'], ['window', 'Window'], ['case', 'Trophy case'], ['photo', 'Photo'], ['chairs', 'Chairs'], ['rug', 'Rug'], ['lamp', 'Lamp'], ['mat', 'Putting mat']];
const NAME = Object.fromEntries(PIECES), grp = k => 'room-' + k;
const VIEW = { 'coastal': 'coast', 'whinmouth': 'links', twinburns: 'links', hollin: 'links', redgum: 'links', sandpine: 'pines', piedmont: 'pines', hinoki: 'pines', saguarowash: 'desert', kahiko: 'tropic' };
const SHELF = { x: 41, dx: 13, y: [71, 95], w: 3 }, CASE = { x: 42, dx: 13, y: [71, 98, 125], w: 3 }, FACE = [171, 31, 18, 18, 3, 2], CARD = [168, 24, 39, 28], ROYAL = [90, 122, [107, 97, 29, 27]];
let sheet = null, el = null, A = null, st = { k: null, id: null, story: null }, page = 0, scale = 2, D = null, ro = null, set1 = 0, wide2 = null;
const load = u => new Promise((yes, no) => { const i = new Image(); i.onload = () => yes(i); i.onerror = no; i.src = A.url(u); });
const other = {};
function draw(cv, o) {
const x = cv.getContext('2d'); if (cv.width !== W) { cv.width = W; cv.height = H; } x.imageSmoothingEnabled = false;
if (!o.ghost) scene(x, o);
else {
if (!other.cv) { other.cv = document.createElement('canvas'); other.cv.width = W; other.cv.height = H; } const y = other.cv.getContext('2d'), k = o.ghost, cups = o.cups; y.imageSmoothingEnabled = false;
const bare = k === 'case' ? { cups: [] } : {}; scene(x, { ...o, [k]: null, ...bare }); scene(y, { ...o, ...bare }); x.globalAlpha = o.a; x.drawImage(other.cv, 0, 0); x.globalAlpha = 1; if (k === 'case') trophies(x, { ...o, cups });
}
if (o.lift) { x.globalCompositeOperation = 'screen'; x.fillStyle = `rgba(255,214,150,${(o.lift * 0.2).toFixed(3)})`; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'source-over'; }
}
const putter = x => (k, dx = 0, dy = 0) => { const t = T[k]; if (t) x.drawImage(sheet, t[0], t[1], t[2], t[3], t[4] + dx, t[5] + dy, t[2], t[3]); };
function trophies(x, o) { const put = putter(x); (o.cups || []).forEach((c, i) => { const p = spot(o.case, i); if (p) put(`cup.${c.cup}`, p[0] - 20, p[1] - 30); }); }
let dyed = {};
function ownBag(b) {
const key = b.bag + b.bagTrim; if (dyed.key === key) return dyed.cv; const t = T.bag, cv = document.createElement('canvas'); cv.width = t[2]; cv.height = t[3]; const y = cv.getContext('2d'); y.drawImage(sheet, t[0], t[1], t[2], t[3], 0, 0, t[2], t[3]);
const im = y.getImageData(0, 0, t[2], t[3]), d = im.data, hex = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), cloth = hex(b.bag), trim = hex(b.bagTrim || b.bag), top = 121 - t[5], lum = (r, g, l) => (r * 3 + g * 6 + l) / 10;
for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 255 || i / 4 / t[2] < top) continue; const [r, g, l] = [d[i], d[i + 1], d[i + 2]], green = g > r * 1.25 && g > l, leather = r > g * 1.35 && g > l && r - l > 40; if (!green && !leather) continue;
const c = green ? cloth : trim, k = lum(r, g, l) / (green ? 76 : 88); for (let j = 0; j < 3; j++) d[i + j] = k < 1 ? c[j] * (0.3 + 0.7 * k) : c[j] + (255 - c[j]) * Math.min(0.45, (k - 1) * 0.5); }
y.putImageData(im, 0, 0); dyed = { key, cv }; return cv;
}
function scene(x, o) {
const put = putter(x), lay = (mode, a, k) => { x.globalCompositeOperation = mode; x.globalAlpha = a; put(k); x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; };
put('shell.' + (o.walls || 'plain'));
{ const b = o.window ? [91, 24, 59, 69] : [99, 34, 43, 49]; x.save(); x.beginPath(); x.rect(...b); x.clip(); put('view.' + (o.view || 'park')); x.restore(); }
put(!o.window ? 'win.small' : 'win.' + (o.window === 'oak' && o.walls === 'green' ? 'oakred' : o.window)); if (!o.window) put('sill');
put('card'); if (o.face) x.drawImage(o.face, FACE[4], FACE[5], FACE[2], FACE[3], ...FACE.slice(0, 4));
for (let i = 0; i < Math.min(5, o.cards || 0); i++) put('tour.' + i);
if (o.photo) { put('photo.' + o.photo); put('pic.' + (o.pic || 'park')); }
put(o.case ? 'case.' + o.case : 'shelf'); trophies(x, o);
if (o.rug) put('rug.' + o.rug);
lay('screen', 1, o.window ? 'day.big' : 'day.small');
if (o.royal) {
put('royal.table'); const f = o.royal.nat && G.Cast.flag(o.royal.nat); x.fillStyle = '#c99b3c'; x.fillRect(ROYAL[0] - 1, ROYAL[1], 3, 1); if (f) { x.fillStyle = '#e9c766'; x.fillRect(ROYAL[0], ROYAL[1] - 19, 1, 19); f.rows.forEach((r, j) => [...r].forEach((c, i) => { if (f.pal[c]) { x.fillStyle = f.pal[c]; x.fillRect(ROYAL[0] + 1 + i, ROYAL[1] - 18 + j, 1, 1); } })); }
put('royal.cup');
}
const lit = o.lamp && !o.off; if (o.lamp || !o.bag) put(o.lamp ? `lamp.${o.lamp}${lit ? '' : '.off'}` : 'bag'); else x.drawImage(ownBag(o.bag), T.bag[4], T.bag[5]);
put(o.chairs ? 'chairs.' + o.chairs : 'stool');
if (o.mat) put('mat');
if (!wide2) lay('source-over', lit ? 0.75 : 1, 'edge');
if (lit) lay('screen', 1, 'glow');
}
const spot = (cs, i) => { const s = cs ? CASE : SHELF, r = Math.floor(i / s.w); return r < s.y.length ? [s.x + s.dx * (i % s.w), s.y[r]] : null; };
const par = n => (n < 0 ? `${-n} under` : n > 0 ? `${n} over` : 'even par');
function cards(id, evk) {
const L = A.LR.history().filter(c => c.season && c.season.id === id && (c.season.evk ? c.season.evk === evk : c.season.ev === G.Names.event(evk)) && c.sum), n = new Map(); for (const c of L) if (!n.has(c.season.day)) n.set(c.season.day, c.sum);
if (!n.size) return ''; let s = 0, p = 0; for (const u of n.values()) { s += u.strokes; p += u.toPar; } return `${s}, ${par(p)}`;
}
function won() {
const SN = A.SN, s = SN.load(), past = SN.past(), out = new Map(), seasons = [];
if (s && !past.some(p => p.id === s.id)) seasons.push({ n: s.n, id: s.id, now: true, evs: s.log.filter(x => x.t === 'ev' && x.won && x.stop !== 'q').map(x => { const i = s.stops.findIndex(y => y.id === x.stop), r = i < 0 ? null : SN.stopInfo(s, i), me = r && (r.st.res || []).find(y => y.cid === 'me'); return r && { evk: r.evk, major: r.major, rt: r, tp: me && Number.isFinite(me.tp) ? me.tp : null }; }).filter(Boolean).reverse(), champ: false });
for (const p of past) { let plan = []; try { plan = SN.plan(p.n); } catch (e) { } seasons.push({ n: p.n, id: p.id, evs: (p.evw || []).map(k => { const r = plan.find(x => x.evk === k); return { evk: k, major: !!(r && r.major), rt: r, tp: null }; }).reverse(), champ: (p.won || []).includes('champion'), pts: p.me && p.me.pts }); }
seasons.forEach((q, a) => {
if (q.champ) out.set('champ' + q.n, { k: 'champ', t: `Season ${q.n} champion`, l: `1st on the points list${q.pts ? `, ${Math.round(q.pts).toLocaleString('en-US')} points` : ''}`, cup: 'season.gold', rank: 0, a });
for (const e of q.evs) { const had = out.get(e.evk); if (had) { had.n++; continue; }
const sc = cards(q.id, e.evk) || (e.tp !== null ? par(e.tp) : ''), d = e.rt && SN.dates(e.rt);
out.set(e.evk, { k: e.evk, n: 1, t: G.Names.event(e.evk), l: [`Season ${q.n}`, d, sc].filter(Boolean).join(' · '), cup: e.major ? 'jug.gold' : e.evk === 'final' ? 'plate.gold' : ['cup', 'plate', 'jug', 'small'][[...e.evk].reduce((v, c) => v + c.charCodeAt(0), 0) % 4] + '.silver', rank: e.major ? 1 : e.evk === 'final' ? 2 : 3, a }); } });
return [...out.values()].map(c => (c.n > 1 ? { ...c, l: `Won ${c.n} times · last: ${c.l}` } : c)).sort((x, y) => x.rank - y.rank || x.a - y.a);
}
function tourCards() {
const s = A.SN.load(), past = A.SN.past(), L = [];
if (s && !past.some(p => p.id === s.id) && s.me.status === 'card') L.push({ t: `Tour card, season ${s.n}`, l: s.me.skipQ ? 'Kept from the season before' : 'Won at the Qualifier' });
for (const p of past) if (p.me && p.me.status === 'card') L.push({ t: `Tour card, season ${p.n}`, l: `${p.me.rank ? `${A.ord(p.me.rank)} on the points list · ` : ''}${p.me.keep ? 'card kept' : 'card lost'}` });
return L.slice(0, 5).reverse();
}
function royal() {
const C = G.Cup; if (!C || !C.on) return null; const L = A.SN.past().filter(p => p.cup && p.cup.say === 'yes' && p.cup.won === p.cup.side); if (!L.length) return null;
const p = L[0], c = p.cup, me = ((A.SN.load() || {}).roster || {}).me || {}, f = C.fmt; return { nat: c.nat || me.nat || '', cup: c, n: p.n, t: L.length > 1 ? `${C.NAME}, won ${L.length === 2 ? 'twice' : `${L.length} times`}` : `${C.NAME}, season ${p.n}`, l: `${L.length > 1 ? `Last in season ${p.n}: ` : ''}USA ${f(c.us)}, International ${f(c.intl)}` };
}
function facts() {
const L = A.LR.history(), full = L.filter(r => A.LR.full(r)), std = full.filter(r => !r.relaxed), b = (std.length ? std : full).reduce((a, r) => (!a || r.sum.toPar < a.sum.toPar ? r : a), null), c = A.car() || {}, s = A.SN.load();
const when = r => { try { return new Date(r.finished).toLocaleDateString('en-US', { day: 'numeric', month: 'long', year: 'numeric' }); } catch (e) { return ''; } };
const best = b && { id: b.course, t: `${A.course(b.course)}: ${b.sum.strokes}, ${par(b.sum.toPar)}`, l: ['Your best round', b.season && b.season.evk ? G.Names.event(b.season.evk) : b.season && b.season.ev, when(b)].filter(Boolean).join(' · ') };
return { cups: won(), royal: royal(), tour: tourCards(), best, last: L[0] ? L[0].course : null, me: { t: A.name(), l: `${s && !s.done && s.me.status === 'card' ? `Tour player, season ${s.n}` : full.length ? 'Playing for a tour card' : 'Your card hangs here'}${b ? ` · best round ${b.sum.strokes}, ${par(b.sum.toPar)}` : ''}` }, money: Math.max(0, Math.floor(+c.money || 0)) };
}
const esc = s => A.esc(s), list = k => G.Goods.list(grp(k)), mine = k => list(k).some(x => G.Goods.has(A.car(), x.id)), used = k => G.Goods.inUse(A.car(), grp(k)), fin = x => (x ? x.id.split('.')[1] : null);
const FIXED = { walls: true, window: true }, holds = c => (c ? CASE : SHELF).w * (c ? CASE : SHELF).y.length;
const lastOf = k => { const L = ((A.car() || {}).goods || []).filter(id => G.Goods.byId[id] && G.Goods.byId[id].group === grp(k)); return L.length ? G.Goods.byId[L[L.length - 1]] : null; };
function look() {
const o = {}; for (const [k] of PIECES) o[k] = fin(st.k === k && st.id && (k === 'lamp' || !mine(k) || used(k)) ? G.Goods.byId[st.id] : used(k));
if (mine('lamp') && !used('lamp')) { o.off = true; if (!o.lamp) o.lamp = fin(lastOf('lamp')); }
const ob = !o.lamp && G.Goods.inUse(A.car(), 'bag'); if (ob && ob.looks && ob.looks.bag) o.bag = ob.looks;
const n = holds(o.case), pages = Math.max(1, Math.ceil(D.cups.length / n)); page = Math.min(page, pages - 1);
return { ...o, view: VIEW[D.last] || 'park', face: A.face, cards: D.tour.length, royal: D.royal, cups: D.cups.slice(page * n, page * n + n), n, pages, pic: VIEW[(D.best || {}).id || D.last] || 'park', ghost: st.k && !mine(st.k) ? st.k : null, a: 0.5 };
}
const still = () => (A.motion ? !A.motion() : matchMedia('(prefers-reduced-motion: reduce)').matches);
function settle(k) {
if (still()) return; const t0 = performance.now(), me = ++set1, c = el.querySelector('canvas');
const f = now => { if (me !== set1) return; const t = Math.min(1, Math.max(0, now - t0) / 520); if (t >= 1 || st.k !== k || !c.isConnected) { paint(); return; } const q = Math.min(1, t * 1.6); draw(c, { ...look(), ghost: k, a: 0.5 + 0.5 * q * (2 - q), lift: Math.sin(Math.PI * Math.sqrt(t)) }); requestAnimationFrame(f); }; f(t0); }
function paint() { if (sheet && el) { const c = el.querySelector('canvas'); draw(c, look()); wings(); hits(); } }
function wings() {
const P = el.querySelector('.rmp'), S = P.querySelector('.rms canvas'); let c = P.querySelector('.rmx'); if (!wide2) { if (c) c.remove(); S.style.clipPath = ''; return; }
if (!c) { c = document.createElement('canvas'); c.className = 'rmx'; c.setAttribute('aria-hidden', 'true'); P.append(c); }
const [k, x0, y0, w, h] = wide2, r = document.createElement('canvas'), q = r.getContext('2d', { willReadFrequently: true }), FL = 150, CE = 14; r.width = W; r.height = H; putter(q)('shell.' + (look().walls || 'plain'));
const l = Math.max(0, Math.ceil(x0 / k)), t = Math.max(0, Math.ceil(y0 / k)), g = c.getContext('2d'), cw = Math.ceil((w - x0) / k) + l, ch = Math.ceil((h - y0) / k) + t; c.width = cw; c.height = ch;
c.style.cssText = `left:${x0 - l * k}px;top:${y0 - t * k}px;width:${cw * k}px;height:${ch * k}px`; S.style.clipPath = t ? `inset(${CE / H * 100}% 0 0)` : '';
const a = q.getImageData(0, 0, W, H).data, out = g.createImageData(cw, ch), wide = y => 1 + (y - FL) / (H - FL) * 0.9, fold = (v, n) => { v = ((v % (2 * n)) + 2 * n) % (2 * n); return v < n ? v : 2 * n - 1 - v; };
for (let Y = 0, d = 0; Y < ch; Y++) for (let X = 0; X < cw; X++, d += 4) {
let x = X - l, y = Y - t; if (x >= 0 && x < W && y >= CE && y < H) continue;
if (y < FL) { x = fold(x, W); y = !t ? y : Y < CE ? Y : y < CE ? CE + fold(CE - 1 - y, FL - CE - 12) : y; }
else { let u = (x - W / 2 + 0.5) / wide(y); y = y < H ? y : H - 1 - fold(y - H, 40); const m = W / 2 / wide(y) - 1; if (Math.abs(u) > m) u -= Math.sign(u) * Math.ceil((Math.abs(u) - m) / 11) * 11; x = Math.max(0, Math.min(W - 1, Math.round(W / 2 - 0.5 + u * wide(y)))); }
const f = (y * W + x) * 4; out.data[d] = a[f]; out.data[d + 1] = a[f + 1]; out.data[d + 2] = a[f + 2]; out.data[d + 3] = 255;
}
g.putImageData(out, 0, 0);
}
function hits() {
let ring = null; const o = look(), B = [['me', CARD, `Your card: ${D.me.t}`]];
const tw = Math.max(8, Math.floor(24 / (D.tour.length || 1))); D.tour.forEach((c, i) => B.push(['tour' + i, [167 + i * tw, 51, tw, 16], c.t]));
if (o.royal) B.push(['royal', ROYAL[2], D.royal.t]);
if (o.photo) B.push(['photo', [166, 66, 43, 30], 'Photo: ' + (D.best ? D.best.t : 'no round yet')]);
if (o.cups.length && scale < 1.4) { const at = /^cup/.test(st.story || '') ? +st.story.slice(3) : -1, now = at >= 0 && next(st.story), k = now || 'cup' + page * o.n, top = o.case ? 44 : 48; B.push([k, [o.case ? 30 : 31, top, o.case ? 52 : 47, (o.case ? 128 : 100) - top], now ? 'Next trophy' : D.cups[page * o.n].t]); if (at >= 0) { const p = spot(o.case, at - page * o.n); if (p) ring = [p[0] - 7, p[1] - 23, 15, 25]; } }
else o.cups.forEach((c, i) => { const p = spot(o.case, i); B.push(['cup' + (page * o.n + i), [p[0] - 6 - (i % 3 ? 0 : 4), p[1] - 22, i % 3 === 1 ? 13 : 17, 26], c.t]); });
const h = B.map(([k, r, t]) => `<button type="button" data-st="${k}" aria-label="${esc(t)}" aria-pressed="${st.story === k}" style="left:${r[0] / W * 100}%;top:${r[1] / H * 100}%;width:${r[2] / W * 100}%;height:${r[3] / H * 100}%"></button>`).join('') + (ring ? `<i style="left:${ring[0] / W * 100}%;top:${ring[1] / H * 100}%;width:${ring[2] / W * 100}%;height:${ring[3] / H * 100}%"></i>` : '') + (o.pages > 1 ? `<button type="button" class="rmn" data-page aria-label="Trophies, page ${page + 1} of ${o.pages}. Turn the page" style="left:${(o.case ? 32 : 30) / W * 100}%;top:${(o.case ? 130 : 103) / H * 100}%;width:${49 / W * 100}%;height:${Math.min(38, Math.max(23, Math.ceil(45 / scale))) / H * 100}%"><span>${page + 1} of ${o.pages}</span></button>` : ''), q = el.querySelector('.rmh'); if (q._h !== h) { q._h = h; q.innerHTML = h; }
}
const tell = k => (k === 'me' ? D.me : k === 'royal' ? D.royal : k === 'photo' ? D.best || { t: 'Your photo', l: 'Your best round hangs here once you have signed for 18' } : k.startsWith('tour') ? D.tour[+k.slice(4)] : D.cups[+k.slice(3)]);
const next = k => { const m = /^(cup|tour)(\d+)$/.exec(k || ''), n = m ? (m[1] === 'cup' ? D.cups : D.tour).length : 0; return n > 1 ? m[1] + (+m[2] + 1) % n : null; };
const shy = (a, b) => (a.length + b.length > 15 ? `<span class="rms2">${a}<br>${b}</span>` : `${a} · ${b}`);
const turnTo = k => { if (k.startsWith('cup')) page = Math.floor(+k.slice(3) / look().n); };
function low() {
const c = A.car(), q = el.querySelector('.rmb'); let h;
if (st.story) { const s = tell(st.story); h = `<div class="rmo" role="status"><div class="rmt"><b>${esc(s.t)}</b><small>${esc(s.l)}</small></div><div class="rm2"><button class="b" type="button" data-x>Done</button>${st.story === 'royal' && A.again && D.royal.cup.mates ? '<button class="b" type="button" data-again>See it again</button>' : ''}${next(st.story) ? `<button class="b" type="button" data-next>${st.story.startsWith('cup') ? 'Next trophy' : 'Next card'}</button>` : ''}</div></div>`; }
else if (st.k) {
const L = list(st.k), own = mine(st.k), x = G.Goods.byId[st.id], short = !own && x.price > D.money, on = used(st.k);
h = `<div class="rmo"><div class="rmt rmf"><b>${NAME[st.k]}</b>${L.length > 1 ? `<span role="group" aria-label="Finish">${L.map(y => `<button class="b" type="button" data-f="${y.id}" aria-pressed="${y.id === st.id}">${esc(y.name)}</button>`).join('')}</span>` : ''}</div><div class="rm2">` +
(own ? `${FIXED[st.k] && on ? '' : `<button class="b" type="button" data-away>${st.k === 'lamp' ? (on ? 'Turn off' : 'Turn on') : on ? 'Put away' : 'Put it out'}</button>`}<button class="b" type="button" data-x>Done</button>` : `<button class="b" type="button" data-x>Not now</button><button class="b" type="button" data-buy${short ? ' disabled' : ''}>${short ? shy(A.money(x.price), `${A.money(x.price - D.money)} short`) : `Buy for ${A.money(x.price)}`}</button>`) + '</div></div>';
} else h = `<div class="rmg">${PIECES.map(([k, n]) => { const own = mine(k), u = used(k); return `<button class="b" type="button" data-k="${k}"><b>${n}</b><small${own ? '' : ' class="pr"'}>${own ? (u ? esc(u.name) : k === 'lamp' ? 'Off' : 'Put away') : A.money(list(k)[0].price)}</small></button>`; }).join('')}</div>`;
const line = !st.k && !st.story && !PIECES.some(([k]) => mine(k)); if (line) h = `<p class="rmw">Prize money pays for the room. Trophies fill the case.</p>` + h; q.classList.toggle('ln', line);
q.innerHTML = h; el.querySelector('.rmc').textContent = A.money(D.money); void c;
}
function set(o, f) { Object.assign(st, { k: null, id: null, story: null }, o); low(); paint(); const b = f && el.querySelector(f); if (b) b.focus({ preventScroll: true }); }
function pick(k) { const u = used(k) || (mine(k) && lastOf(k)) || list(k)[0]; set({ k, id: u.id }, '.rmo .b'); }
function tap(e) {
const b = e.target.closest('button'); if (!b) {
const c = e.target.closest('.rms'); if (!c) return; const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width * W, y = (e.clientY - r.top) / r.height * H, o = look();
const at = k => { const t = T[k === 'window' ? 'win.' + o.window : k === 'mat' ? 'mat' : k + '.' + o[k]]; return t && x >= t[4] && x < t[4] + t[2] && y >= t[5] && y < t[5] + t[3]; }, k = ['mat', 'chairs', 'lamp', 'rug', 'case', 'window'].find(k => mine(k) && o[k] && at(k));
if (k) { A.sfx('ui_select'); pick(k); } else if (st.k || st.story) set({}); return; }
const d = b.dataset, was = st.k;
if (d.st) { A.sfx('ui_select'); turnTo(d.st); set({ story: d.st }); }
else if ('page' in d) { A.sfx('ui_tick'); page = (page + 1) % look().pages; set(st.story && st.story.startsWith('cup') ? {} : { ...st }, '[data-page]'); }
else if ('again' in d) { A.sfx('ui_select'); A.again(D.royal.n, D.royal.cup); }
else if ('next' in d) { const k = next(st.story); turnTo(k); A.sfx('ui_tick'); set({ story: k }, '[data-next]'); }
else if (d.k) { A.sfx('ui_select'); pick(d.k); }
else if ('x' in d) { A.sfx('ui_back'); set({}, was ? `[data-k="${was}"]` : null); }
else if (d.f) { A.sfx('ui_tick'); if (mine(st.k)) A.use(grp(st.k), d.f); set({ k: st.k, id: d.f }, `[data-f="${d.f}"]`); }
else if ('buy' in d) { if (A.buy(st.id)) { A.sfx('ui_wood_knock'); D = facts(); set({ k: st.k, id: st.id }, '[data-x]'); settle(st.k); } }
else if ('away' in d) { const k = st.k, on = used(k); A.use(grp(k), on ? null : st.id); A.sfx(on ? 'ui_toggle_off' : 'ui_toggle_on'); if (on && k !== 'lamp') set({}, `[data-k="${k}"]`); else set({ k, id: st.id }, '[data-away]'); }
}
function size() {
if (!el || !el.clientWidth) return; const P = el.querySelector('.rmp'), S = el.querySelector('.rms'), dpr = window.devicePixelRatio || 1, wide = getComputedStyle(el).display === 'grid', desk = document.documentElement.classList.contains('dk2'); was2 = wide2; let k, w, h, top = 0, off = 0;
if (desk) {
w = innerWidth; h = innerHeight; const free = el.getBoundingClientRect().left; k = Math.max(1, Math.ceil(h * dpr / H - .12)); while (k > 1 && 183 * k / dpr > free) k--; top = (H * k / dpr - h) * (H * k / dpr < h ? .6 : .34); off = (w - free) / 2; }
else if (wide) { k = Math.max(1, Math.floor(Math.min((el.clientWidth - 270) / W, el.clientHeight / 206) * dpr)); w = W * k / dpr; h = Math.min(H * k / dpr, el.clientHeight); top = (H * k / dpr - h) / 2; }
else { const Q = el.querySelector('.rmb'); Q.classList.remove('over'); let free = el.clientHeight - parseFloat(getComputedStyle(Q).minHeight); w = el.clientWidth; const lo = Math.ceil(w * dpr / W - 0.01), hi = Math.max(lo, Math.floor(w * dpr / 188)); k = Math.min(hi, Math.max(lo, Math.floor(free * dpr / 206)));
h = H * k / dpr; if (Q.classList.contains('new') && h - free > 23 * k / dpr) { Q.classList.add('over'); free += 20; } const over = Math.max(0, h - free); top = Math.min(over, 14 * k / dpr); h = Math.floor(h - top - Math.min(over - top, 9 * k / dpr)); }
const was = scale; scale = k / dpr; if (D && was < 1.4 !== scale < 1.4) hits();
P.style.width = w + 'px'; P.style.height = h + 'px'; S.style.width = W * k / dpr + 'px'; S.style.height = H * k / dpr + 'px'; S.style.left = -Math.round((W * k - (w - off * 2) * dpr) / 2) / dpr + 'px'; S.style.top = -Math.round(top * dpr) / dpr + 'px';
wide2 = desk ? [k / dpr, parseFloat(S.style.left), parseFloat(S.style.top), w, h] : null; if (sheet && D && String(was2) !== String(wide2)) { if (!was2 !== !wide2) draw(S.querySelector('canvas'), look()); wings(); }
}
const CSS = `#room{position:relative;display:flex;flex-direction:column;flex:1;min-height:0;overflow:hidden auto;font-family:var(--px)}
.rmp{position:relative;flex:none;overflow:hidden;margin:0 auto;background:#12100e}.rms{position:absolute}.rms canvas{width:100%;height:100%;display:block;image-rendering:pixelated}
.rmh button{position:absolute;padding:0;border:0;background:none;cursor:pointer;-webkit-tap-highlight-color:transparent;border-radius:3px}.rmh button[aria-pressed=true]{box-shadow:0 0 0 2px var(--gold)}
.rmh i{position:absolute;border-radius:3px;box-shadow:0 0 0 2px var(--gold);pointer-events:none}.rmh .rmn{display:grid;place-items:center}.rmn span{font:400 14px/1 var(--px);color:#f3ecd6;background:rgba(18,14,10,.82);border:1px solid #c99b3c;border-radius:4px;padding:3px 7px 4px;white-space:nowrap}
.rmw{margin:0;text-align:center;font:400 12px/16px var(--px);color:var(--ink);white-space:nowrap}
.rms2{font-size:15px;line-height:17px;white-space:nowrap}
.rmc{position:absolute;left:10px;top:8px;z-index:1;font:400 17px/1 var(--px);color:#1a1408;background:var(--gold);border-radius:10px;padding:5px 9px}
.rmb{padding:4px 8px;min-height:102px;flex:1;display:grid;grid-template-rows:minmax(0,220px);align-content:center;box-sizing:border-box}.rmg{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:6px;height:100%;align-content:center;grid-auto-rows:minmax(44px,1fr)}.rmg .b{flex-direction:column;gap:4px;min-height:44px;padding:0 0 3px;justify-content:center}
.rmg b,.rmg small{font:400 14px/1 var(--px);white-space:nowrap}.rmg b{font-size:13px}.rmg small{color:var(--mute);font-size:14px}.rmg .pr{color:var(--gold)}
.rmo{display:grid;grid-template-rows:minmax(44px,64px) 46px;gap:4px;height:100%;align-content:center}.rmt{display:flex;flex-direction:column;justify-content:center;gap:5px;min-width:0}.rmt b{font:400 18px/1.05 var(--px);color:var(--ink)}.rmt small{font:400 14px/1.15 var(--px);color:var(--mute)}
.rmf{flex-direction:row;align-items:center;justify-content:space-between}.rmf span{display:flex;gap:6px}.rmf .b{min-height:44px;padding:0 12px 2px;font-size:15px}
.rm2{display:grid;grid-auto-flow:column;grid-auto-columns:minmax(0,1fr);gap:8px}.rm2 .b{min-height:44px;padding:0 6px 2px}
@media(min-width:380px){.rmg b{font-size:14px}}@media(min-width:404px){.rmg b{font-size:15px}}@media(min-height:700px){.rmb{min-height:124px;padding:8px 10px}.rmg{grid-auto-rows:minmax(44px,72px)}}
@media(min-width:641px),(max-height:560px) and (orientation:landscape){#room{display:grid;grid-template-columns:auto minmax(240px,320px);justify-content:center;align-content:center;align-items:center;gap:0 14px}.rmb{min-height:0!important;padding:0;display:block}.rmg{grid-template-columns:repeat(2,minmax(0,1fr));grid-auto-rows:minmax(44px,58px);height:auto;gap:8px}.rmg b{font-size:16px}.rmo{grid-template-rows:auto 48px;gap:14px}.rmf{flex-wrap:wrap}.rmt b{font-size:20px}.rmt small{font-size:16px}}
.rmb.new{min-height:122px}.rmb.ln{grid-template-rows:16px minmax(0,220px);row-gap:4px}@media(min-width:380px){.rmw{font-size:13px}}@media(min-height:700px){.rmb.new{min-height:132px}}.rmb.new.over{min-height:102px}.rmb.over.ln{grid-template-rows:minmax(0,220px)}.rmb.over .rmw{position:absolute;left:0;right:0;transform:translateY(-100%);margin-top:-4px;background:rgba(16,12,9,.72);padding:2px 0;z-index:1}@media(min-width:641px){.rmw{font-size:15px;line-height:19px;margin-bottom:12px;white-space:normal}}
@media(max-height:560px) and (orientation:landscape){#vRoom>.sg{position:relative;z-index:1;flex:none;box-sizing:border-box;height:50px;width:calc(100% - 290px);max-width:548px;margin:6px 10px 0 auto}#room{margin-top:-52px;padding:0 10px;grid-template-columns:auto minmax(0,548px);justify-content:space-between}.rmb{align-self:end;padding:60px 0 8px}.rmg{grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-rows:62px}.rmg b{font-size:15px}.rmc{padding:3px 7px;font-size:15px;left:6px;top:4px}.rmn span{font-size:12px;padding:2px 4px 3px}.rmw{margin-bottom:6px}}@media(max-width:700px) and (max-height:560px) and (orientation:landscape){.rmg b,.rmw{font-size:13px}}`;
async function open(e, api) {
A = api; el = e; page = 0; set1++; Object.assign(st, { k: null, id: null, story: null });
if (!document.getElementById('rmCss')) { const s = document.createElement('style'); s.id = 'rmCss'; s.textContent = CSS; document.head.append(s); }
if (!el.firstElementChild || !el.querySelector('.rmp')) { el.innerHTML = '<div class="rmp"><span class="rmc"></span><div class="rms"><canvas width="240" height="216" aria-hidden="true"></canvas><div class="rmh"></div></div></div><div class="rmb"></div>'; el.onclick = tap; if (ro) ro.disconnect(); if (window.ResizeObserver) { ro = new ResizeObserver(size); ro.observe(el); } }
D = facts(); el.querySelector('.rmb').classList.toggle('new', !PIECES.some(([k]) => mine(k))); low(); size(); paint();
if (!sheet) { sheet = await load('img/room/room.webp'); paint(); } return true;
}
G.Room = { open, draw, table: T, pieces: PIECES, won, facts: () => D };
})();
