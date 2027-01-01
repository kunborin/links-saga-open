(function () {
const KEY = { launch: 'links.launch.v1', round: 'links.round.v1', rounds: 'links.rounds.v1', shot: 'links.shot.v1' };
const L = { TEE: 1, FAIR: 2, FRINGE: 3, GREEN: 4, SAND: 8, WATER: 13 };
const LS = () => (typeof LinksSave !== 'undefined' ? LinksSave.store : localStorage);
const get = k => { try { return JSON.parse(LS().getItem(k) || 'null'); } catch (e) { return null; } };
const set = (k, v) => { try { LS().setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const del = k => { try { LS().removeItem(k); } catch (e) { } };
const R = { KEY };
R.launch = () => {
let q; try { q = new URLSearchParams(location.search); } catch (e) { q = new URLSearchParams(); }
const l = get(KEY.launch) || {}, num = v => Math.round(+v) || 0;
const course = String(q.get('course') || l.course || 'municipal').replace(/[^a-z0-9-]/g, ''), fresh = q.has('course') ? q.get('new') === '1' : !!l.fresh;
return {
course, hole: Math.max(1, Math.min(18, num(q.get('hole') || l.hole) || 1)),
mode: (m => (m === 'hole' || m === 'tutorial' || m === 'ground' ? m : 'round'))(q.get('mode') || l.mode),
st: (v => v[0] === 'L' ? 'L' : v.replace(/[^1-6]/g, '').slice(0, 6))(String((q.has('course') ? q.get('st') : l.st) || '')),
pin: q.get('pin') || l.pin || null, tee: q.get('tee') || l.tee || null, fresh,
told: q.get('told') === '1',
season: fresh && l.season && l.season.day && l.course === course ? l.season : null,
grow: l.grow && typeof l.grow === 'object' ? l.grow : null,
co: fresh && l.mode === 'ground' && l.co && typeof l.co.id === 'string' && l.course === course ? { id: l.co.id.slice(0, 40), n: Math.max(1, Math.min(3, num(l.co.n))) } : null,
};
};
R.url = (course, hole, mode = 'round', o = {}) => {
const q = new URLSearchParams({ course, hole: String(hole), mode });
if (o.fresh) q.set('new', '1'); if (o.pin) q.set('pin', o.pin); if (o.tee) q.set('tee', o.tee); if (o.st) q.set('st', o.st); if (o.told) q.set('told', '1');
try { if (window.__VER && window.__VER.b) q.set('v', window.__VER.b); } catch (e) { }
return (R.shell() ? 'round.html?' : 'play.html?') + q;
};
R.shell = () => {
try {
if (window.__noStore) return false;
if (window.__shell || /(play|round)\.html$/.test(location.pathname)) return false;
const off = +localStorage.getItem('links.shell.off') || 0;
if (off && Date.now() - off < 600000) return false;
return !navigator.webdriver || localStorage.getItem('links.shell.force') === '1';
} catch (e) { return false; }
};
R.go = (course, hole, mode = 'round', o = {}) => {
set(KEY.launch, { course, hole, mode, fresh: !!o.fresh, pin: o.pin || null, tee: o.tee || null, grow: o.grow || null, at: Date.now() });
try { localStorage.setItem('links.at', JSON.stringify({ h: hole, st: 'load', why: '', t: Date.now() })); } catch (e) { }
R.leave(R.url(course, hole, mode, o));
};
R.WAY = {
css: '.way,.way *{box-sizing:border-box;min-width:0}.way{position:fixed;inset:0;z-index:99;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;outline:0;overflow:hidden;background:#0d1612;color:#fff0c0;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}.way[hidden]{display:none}.way .ws{position:absolute;top:72px;left:max(16px,50% - 640px);right:max(16px,50% - 640px);aspect-ratio:16/9;background:#000;border-radius:8px;outline:1px solid #2c3d33;overflow:hidden;container-type:size}.way .wh{position:absolute;inset:0;display:grid;place-items:center;font:clamp(13px,min(1.45cqw,2.6cqh),21px)/1.2 LoadPx,DotGothic16,ui-monospace,monospace}.way .wc{font-size:1.3em;text-align:center;padding:1.2em 2em;background:rgba(10,16,12,.66);border-radius:10px;border:1px solid rgba(255,240,192,.2)}.way .wb{width:16em;height:.5em;background:rgba(255,240,192,.15);margin:.6em auto 0;border-radius:3px}.way .wt{margin-top:.2em}.way.pic{image-rendering:pixelated}.way.pic .ws{background:none;outline:0}.way.pic .wh{place-items:end center;padding-bottom:max(8px,var(--wf,0px) - 44px)}.way.pic .wc{display:flex;align-items:center;gap:.8em;padding:.35em .9em}.way.pic .wb{margin:0;width:6em;height:.4em}.way.pic .wt{display:none}@media (orientation:landscape) and (max-height:540px){.way.pic .wh{place-items:end;padding-right:12px}.way.pic .wb{width:4em}}@media (orientation:landscape) and (min-height:541px) and (min-aspect-ratio:13/10){.dk .way .ws{inset:0;width:min(100%,220vh);margin:0 auto;aspect-ratio:auto;border-radius:0;outline:0}}@media (orientation:landscape) and (max-height:540px){.way .ws{inset:0;aspect-ratio:auto;border-radius:0;outline:0}.way .wh{left:env(safe-area-inset-left);right:env(safe-area-inset-right);bottom:env(safe-area-inset-bottom)}}@media (orientation:portrait) and (max-width:600px){.way .ws{inset:0;aspect-ratio:auto;border-radius:0;outline:0}.way .wh{top:env(safe-area-inset-top);bottom:env(safe-area-inset-bottom);font-size:clamp(12px,3.3cqw,16px)}}',
html: '<div class="ws"><div class="wh"><div class="wc">Walking out to the tee…<div class="wb"></div><div class="wt">&nbsp;</div></div></div></div>',
};
let W = null;
const wayPlace = el => {
const s = document.querySelector('.stage'), h = s && s.querySelector('.hud'), a = el.querySelector('.ws').style, b = el.querySelector('.wh').style; a.cssText = b.cssText = '';
if (!h) return; const p = s.getBoundingClientRect(), q = h.getBoundingClientRect(); if (!p.width || !q.width) return;
const at = (x, y, w, z) => `inset:auto;left:${x}px;top:${y}px;width:${w}px;height:${z}px;aspect-ratio:auto`;
a.cssText = at(p.left, p.top, p.width, p.height); b.cssText = at(q.left - p.left, q.top - p.top, q.width, q.height);
};
const quiet = on => { try { if (!/[?&]hush=0(&|$)/.test(location.search) && !(parent !== window && parent.__linksShell) && window.GolfAudio && GolfAudio.away) GolfAudio.away(on); } catch (e) { } };
const wayBack = () => {
const w = W; if (!w) return; W = null; clearTimeout(w.t); quiet(false);
try { if (w.c) w.c.off(); if (w.d) { w.d.close(); w.d.remove(); } } catch (e) { }
document.querySelectorAll('.hold.done').forEach(e => e.classList.remove('done'));
if (w.back) try { w.back(); } catch (e) { }
};
const PIC = 'links.waypic', wayOf = u => { const q = new URLSearchParams(String(u).split('?')[1] || ''); return ['course', 'hole', 'mode'].map(k => q.get(k)).join(); };
R.picOf = cv => {
try {
const r = cv.getBoundingClientRect(), px = v => Math.round(v * 10) / 10 + 'px'; if (/[?&]waypic=0(&|$)/.test(location.search) || !r.width || !r.height || r.bottom <= 0 || r.top >= innerHeight) return null;
return `#0d1612 url(${cv.toDataURL()}) left ${Math.abs(r.left + r.right - innerWidth) <= 2 ? '50%' : px(r.left)} bottom ${px(innerHeight - r.bottom)} / ${px(r.width)} ${px(r.height)} no-repeat`;
} catch (e) { return null; }
};
R.leave = (u, o = {}) => {
const go = () => { if (o.replace) location.replace(u); else location.href = u; };
if (W) return false;
if (document.body.classList.contains('boot')) { go(); return true; }
const day = !!(window.__today && window.__today.up);
const w = W = { t: setTimeout(wayBack, day ? 20000 : 8000), back: o.back || null, c: null, d: null };
try { if (parent !== window && parent.__linksWay) { w.c = parent.__linksWay; wayPlace(w.c.el); w.c.on(); } } catch (e) { w.c = null; }
try { if (o.pic && !day) sessionStorage.setItem(PIC, JSON.stringify({ t: Date.now(), u: wayOf(u), bg: o.pic })); else sessionStorage.removeItem(PIC); } catch (e) { }
if (!w.c && !day) try {
if (!document.getElementById('wayCss')) { const s = document.createElement('style'); s.id = 'wayCss'; s.textContent = R.WAY.css; document.head.appendChild(s); }
const d = w.d = document.createElement('dialog'); d.className = 'way'; d.setAttribute('aria-label', 'Loading the hole'); d.innerHTML = R.WAY.html; wayPlace(d); if (o.pic) { d.classList.add('pic'); d.style.background = o.pic; d.style.setProperty('--wf', (/bottom (\S+) \//.exec(o.pic) || [])[1] || '0px'); }
d.addEventListener('cancel', e => e.preventDefault()); d.addEventListener('close', () => { if (W === w) wayBack(); });
document.body.appendChild(d); d.showModal();
} catch (e) { }
const bar = v => { const b = w.d && w.d.querySelector('.wb'); if (!b) return; if (!b.firstChild) b.appendChild(document.createElement('div')).style.cssText = 'height:100%;background:#f2c14e;border-radius:3px'; b.firstChild.style.width = Math.round(v * 100) + '%'; };
const h = R.hold ? R.hold(u, bar) : null; if (h) clearTimeout(w.t);
let gone = false; const ask = () => { if (gone || W !== w) return; gone = true; quiet(true); if (h) w.t = setTimeout(wayBack, day ? 20000 : 8000); go(); }, once = () => { if (h) h.then(ask); else ask(); };
requestAnimationFrame(() => requestAnimationFrame(() => requestAnimationFrame(() => setTimeout(once, 0)))); setTimeout(once, 250);
return true;
};
addEventListener('pageshow', e => { if (e.persisted) wayBack(); });
addEventListener('click', e => {
const a = !e.defaultPrevented && !e.button && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey && e.target.closest && e.target.closest('a[href]');
if (a && !a.target && /\/(play|round)\.html$/.test(a.pathname) && a.origin === location.origin) { e.preventDefault(); R.leave(a.href); }
});
R.again = (l, r, o = {}) => {
const a = get(KEY.launch); if (!l || !l.fresh || !r || r.done || !a || a.course !== r.course || l.course !== r.course || a.mode !== l.mode) return false;
return a.fresh ? !!a.at && a.hole === l.hole && r.started >= a.at : !!(o.shell || r.holes.length || R.mid(r));
};
R.over = (l, r) => {
const a = get(KEY.launch), h = !r && l && l.mode === 'round' ? R.history()[0] : null;
return h && !h.quit && h.finished && h.course === l.course && a && a.course === h.course && a.mode === 'round' && a.at && a.at < h.finished ? h : null;
};
R.remember = (course, hole, mode = 'round', o = {}) => set(KEY.launch, { course, hole, mode, fresh: !!o.fresh, pin: o.pin || null, tee: o.tee || null, grow: o.grow || null, at: Date.now() });
R.current = () => { const r = get(KEY.round); return r && r.course && Array.isArray(r.holes) ? r : null; };
R.save = r => { r.updated = Date.now(); set(KEY.round, r); return r; };
R.create = (course, o = {}) => R.save({
v: 1, id: 'r' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36),
course, courseName: o.courseName || course, courseShort: o.courseShort || o.courseName || course,
started: Date.now(), updated: Date.now(), finished: null, done: false,
startHole: o.startHole || 1, nHoles: o.nHoles || 18, par: o.par || null,
day: o.day || 'r1', wx: o.wx || 'clear', pins: o.pins || [], meStart: 0, group: null, holes: [],
...(o.relaxed ? { relaxed: true } : {}),
});
R.abandon = () => { del(KEY.round); del(KEY.shot); };
const cupOf = r => (r && r.cup && window.G && window.G.Cup) || null;
const poOf = r => { const c = cupOf(r); if (c) return c.extra(r); const P = r && r.playoff; return P && P.live && Array.isArray(P.played) ? P.played.length : -1; };
R.po = poOf;
let shotTxt = null, shotRec = null;
R.shot = r => {
if (!r || r.done || !r.id || !Array.isArray(r.holes)) return null;
let t = null; try { t = LS().getItem(KEY.shot); } catch (e) { return null; }
if (!t) return null;
if (t !== shotTxt) { shotTxt = t; shotRec = null; try { shotRec = JSON.parse(t); } catch (e) { } }
const m = shotRec, po = poOf(r);
if (!m || typeof m !== 'object' || m.v !== 1 || m.id !== r.id || m.t !== r.started || m.course !== r.course || m.n !== r.holes.length || m.po !== po) return null;
return Number.isInteger(m.hole) && Number.isInteger(m.shot) && m.st && typeof m.st === 'object' && (po >= 0 || m.hole === R.next(r)) ? m : null;
};
R.mid = r => { const m = R.shot(r); if (!m || !m.go) return null;
if (m.kind === 'fly' || m.kind === 'down') return { hole: m.hole, shot: (m.st.strokes | 0) + (m.kind === 'down' ? 1 : 0), play: 1 };
return m.shot >= 2 ? { hole: m.hole, shot: m.shot, ...(m.in ? { in: 1 } : {}) } : null; };
R.shotCount = (r, no) => {
let t = null, m = null; try { t = LS().getItem(KEY.shot); const h = /^(\{.*?"shot":\d+)[,}]/.exec(t || ''); m = h && JSON.parse(h[1] + '}'); } catch (e) { return 0; }
const po = poOf(r);
if (!m || !r || m.id !== r.id || m.t !== r.started || m.course !== r.course || m.n !== r.holes.length || m.po !== po || m.hole !== no) return 0;
return Math.max(0, Math.min(9, (m.shot | 0) - 1));
};
R.putShot = text => { try { LS().setItem(KEY.shot, text); return true; } catch (e) { return false; } };
R.clearShot = () => del(KEY.shot);
R.next = r => {
if (!r) return 0;
const c = cupOf(r); if (c) return c.next(r);
for (let k = 0; k < r.nHoles; k++) { const no = ((r.startHole - 1 + k) % r.nHoles) + 1; if (!r.holes.some(h => h.no === no)) return no; }
return 0;
};
R.toPar = r => r.holes.reduce((a, h) => a + h.s - h.par, 0);
R.scoreHole = ({ no, par, yards, strokes, picked, hist, partners }) => {
const h = { no, par, y: yards, s: strokes, pu: !!picked, putts: 0, fir: null, gir: false, pen: 0, sand: 0, ss: null, ud: null, drv: null, fp: null, lp: null, shots: [] };
let firstSand = -1;
hist.forEach((x, k) => {
if (x.l0 === L.GREEN) h.putts++;
if (x.pen) h.pen++;
if (x.l0 === L.SAND) { h.sand++; if (firstSand < 0 && x.d0 < 45) firstSand = k; }
const after = x.n + (x.pen ? 1 : 0);
if (!h.gir && (x.l1 === L.GREEN || x.l1 === 0) && after <= par - 2) h.gir = true;
h.shots.push([x.ci, x.l0, x.l1, Math.round(x.yds || 0), Math.round((x.d0 || 0) * 10) / 10, x.pen ? 1 : 0]);
if (x.p0 && x.p1) h.shots[h.shots.length - 1].push(x.p0[0] | 0, x.p0[1] | 0, x.p1[0] | 0, x.p1[1] | 0, x.top | 0);
});
const t = hist[0];
if (par > 3 && t) { h.fir = [L.FAIR, L.FRINGE, L.GREEN, 0].includes(t.l1) && !t.pen && !t.off; if (t.ci <= 2 && !t.pen) h.drv = Math.round(t.yds); }
const firstPutt = hist.find(x => x.l0 === L.GREEN); if (firstPutt) h.fp = Math.round(firstPutt.d0 * 3);
const last = hist[hist.length - 1]; if (last && last.l1 === 0 && last.l0 === L.GREEN) h.lp = Math.round(last.d0 * 3);
if (last && last.l1 === 0 && last.l0 !== L.GREEN && hist.length > 1) h.chipIn = Math.round(last.d0);
if (firstSand >= 0 && !picked) h.ss = hist.length - firstSand <= 2 && last.l1 === 0;
if (!h.gir && !picked) h.ud = strokes <= par;
if (partners) h.g = partners;
return h;
};
R.addHole = (r, h) => { r.holes = r.holes.filter(x => x.no !== h.no); r.holes.push(h); r.holes.sort((a, b) => order(r, a.no) - order(r, b.no)); return R.save(r); };
const order = (r, no) => (no - r.startHole + r.nHoles) % r.nHoles;
R.summary = r => {
const H = r.holes, sum = f => H.reduce((a, h) => a + (f(h) || 0), 0), cnt = f => H.filter(f).length;
const fw = H.filter(h => h.fir !== null), drives = H.map(h => h.drv).filter(Boolean);
return {
holes: H.length, strokes: sum(h => h.s), par: sum(h => h.par), toPar: sum(h => h.s - h.par),
out: H.filter(h => h.no <= 9).reduce((a, h) => a + h.s, 0), in: H.filter(h => h.no > 9).reduce((a, h) => a + h.s, 0),
putts: sum(h => h.putts), fir: cnt(h => h.fir), firOf: fw.length, gir: cnt(h => h.gir), pen: sum(h => h.pen),
eagles: cnt(h => h.s - h.par <= -2), birdies: cnt(h => h.s - h.par === -1), pars: cnt(h => h.s === h.par), bogeys: cnt(h => h.s - h.par === 1), worse: cnt(h => h.s - h.par >= 2),
threePutts: cnt(h => h.putts >= 3), longDrive: drives.length ? Math.max(...drives) : 0, longPutt: Math.max(0, ...H.map(h => h.lp || 0)),
};
};
R.finish = r => {
r.done = true; r.finished = Date.now(); r.sum = R.summary(r);
const list = R.history().filter(x => x.id !== r.id); list.unshift(r);
set(KEY.rounds, list.slice(0, 200)); del(KEY.round); del(KEY.shot);
return r;
};
R.history = () => { const l = get(KEY.rounds); return Array.isArray(l) ? l.filter(x => x && x.course && x.sum) : []; };
R.forget = id => set(KEY.rounds, R.history().filter(x => x.id !== id));
R.full = r => !!(r.sum && r.sum.holes >= 18 && !r.quit && !r.cup);
R.whole = r => !!(r && r.sum && !r.quit && !r.cup && r.sum.holes >= Math.max(9, r.nHoles || 18));
R.short = r => !!r && (r.nHoles || 18) < 18;
R.stats = (rounds, course, o) => {
const rs = rounds.filter(r => (!course || r.course === course) && !r.cup), full = rs.filter(o && o.nine ? r => R.whole(r) && R.short(r) : R.full);
const H = rs.flatMap(r => r.holes), sum = f => H.reduce((a, h) => a + (f(h) || 0), 0), cnt = f => H.filter(f).length;
const pct = (a, b) => (b ? Math.round((a / b) * 100) : null), avg = (a, b, d = 1) => (b ? Math.round((a / b) * 10 ** d) / 10 ** d : null);
const fw = H.filter(h => h.fir !== null), sd = H.filter(h => h.ss !== null), miss = H.filter(h => h.ud !== null), drives = H.map(h => h.drv).filter(Boolean);
const byPar = p => { const q = H.filter(h => h.par === p); return avg(q.reduce((a, h) => a + h.s, 0), q.length, 2); };
const low = L => (L.length ? L.reduce((a, r) => (r.sum.strokes - r.sum.par < a.sum.strokes - a.sum.par ? r : a)) : null);
const best = low(full.filter(r => !r.relaxed)), bestRelaxed = low(full.filter(r => r.relaxed));
return {
rounds: rs.length, full: full.length, holes: H.length,
scoring: full.length ? avg(full.reduce((a, r) => a + r.sum.strokes, 0), full.length) : null,
toPar: full.length ? avg(full.reduce((a, r) => a + r.sum.toPar, 0), full.length) : null,
best, bestRelaxed, perHole: avg(sum(h => h.s - h.par), H.length, 2),
fir: pct(fw.filter(h => h.fir).length, fw.length), gir: pct(cnt(h => h.gir), H.length),
putts: avg(sum(h => h.putts), H.length / 18), puttsGir: avg(H.filter(h => h.gir).reduce((a, h) => a + h.putts, 0), cnt(h => h.gir), 2),
scramble: pct(miss.filter(h => h.ud).length, miss.length), sandSave: pct(sd.filter(h => h.ss).length, sd.length),
drive: drives.length ? Math.round(drives.reduce((a, b) => a + b, 0) / drives.length) : null, longDrive: drives.length ? Math.max(...drives) : null,
longPutt: Math.max(0, ...H.map(h => h.lp || 0)) || null, threePutts: avg(cnt(h => h.putts >= 3), H.length / 18),
par3: byPar(3), par4: byPar(4), par5: byPar(5),
eagles: cnt(h => h.s - h.par <= -2), birdies: cnt(h => h.s - h.par === -1), pars: cnt(h => h.s === h.par), bogeys: cnt(h => h.s - h.par === 1), worse: cnt(h => h.s - h.par >= 2),
aces: cnt(h => h.s === 1), pen: avg(sum(h => h.pen), H.length / 18),
};
};
R.bestHoles = (rounds, course) => {
const b = {};
const own = rounds.filter(r => r.course === course && !r.cup), std = own.filter(r => !r.relaxed), use = std.length ? std : own;
for (const r of use) for (const h of r.holes) if (!(h.no in b) || h.s < b[h.no]) b[h.no] = h.s;
return b;
};
R.fmtPar = v => (v == null ? '—' : v === 0 ? 'E' : v > 0 ? '+' + v : '−' + -v);
window.LinksRounds = R;
})();
