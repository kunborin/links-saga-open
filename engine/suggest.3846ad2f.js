(function () {
const W = typeof window !== 'undefined' ? window : globalThis;
const G = (W.G = W.G || {});
const IDS0 = ['closer', 'frontrunner', 'grinder', 'streaky', 'bighitter', 'softhands', 'weatherproof', 'bigstage', 'shortmemory', 'perfectionist'];
const CLASH0 = [['grinder', 'streaky']];
const PURE_MS = 45, GOLD_MS = 90;
const JITTER = 0.2, CLAIM = 0.35, MAXN = 60;
const CAL = {
la: [1.57, 0.73], lm: [0.97, 0.53], top: [0.875, 0.08], sd: [4.0, 0.8], mixed: [0.14, 0.35], off: [0.085, 0.19],
trend: [0.2, 0.7], lead: [-0.1, 0.75], pace: [0, 0.145], abs: [0.146, 0.104], hole1: [0.16, 0.37], bounce: [1.13, 0.63],
};
const WTS = {
perfectionist: { la: 1, lm: 1 },
bigstage: { la: -1, lm: -1 },
bighitter: { top: 1 },
weatherproof: { top: -1 },
streaky: { sd: 1, mixed: 0.5 },
grinder: { sd: -1, off: -0.5 },
closer: { trend: 1 },
frontrunner: { lead: 1, pace: 0.6 },
softhands: { abs: -1, hole1: 0.5 },
shortmemory: { bounce: 1 },
};
const TSD = { perfectionist: 1.69, bigstage: 1.69, bighitter: 1.02, weatherproof: 1.02, streaky: 1.31, grinder: 1.38, closer: 1.01, frontrunner: 1.16, softhands: 1.29, shortmemory: 0.75 };
const WHY = {
perfectionist: { la: 'You took your time over every shot.', lm: 'You set up your aim again and again before each shot.', _: 'A good place to start if you like every shot just so.' },
bigstage: { la: 'You stepped up and swung without a second look.', lm: 'You picked a target and trusted it.', _: 'A good place to start if you like a crowd watching.' },
bighitter: { top: 'You took the club a long way back on your full swings.', _: 'A good place to start if you like to hit it hard.' },
weatherproof: { top: 'You swung within yourself, the kind of swing that holds up in wind.', _: 'A good place to start if bad weather doesn’t bother you.' },
streaky: { sd: 'Your timing changed a lot from swing to swing.', mixed: 'Your swings went from pure to wild and back again.', _: 'A good place to start if you like to go on a run.' },
grinder: { sd: 'Your misses stayed small.', off: 'You never let a swing get away from you.', _: 'A good place to start if you hate giving shots away.' },
closer: { trend: 'Your swings got better as the hole went on.', _: 'A good place to start if you like to finish strong.' },
frontrunner: { lead: 'Your first swing was your best.', pace: 'You gave your putts a chance and sent them past the hole.', _: 'A good place to start if you like to set the pace.' },
softhands: { abs: 'Your putts finished close to the hole.', hole1: 'You holed your first putt.', _: 'A good place to start if you like the short game.' },
shortmemory: { bounce: 'After a bad swing, you bounced straight back.', _: 'A good place to start if you move on quickly.' },
};
const TRUE = {
'grinder.off': f => f.off === 0, 'softhands.hole1': f => f.hole1 === 1, 'softhands.abs': f => f.abs <= 0.2,
'frontrunner.lead': f => f.lead > 0, 'frontrunner.pace': f => f.pace > 0, 'streaky.mixed': f => f.mixed === 1,
'closer.trend': f => f.trend > 0, 'shortmemory.bounce': f => f.bounce >= 1, 'bighitter.top': f => f.top >= 0.92,
};
const num = (v, lo, hi) => (typeof v === 'number' && isFinite(v) ? Math.max(lo, Math.min(hi, v)) : null);
const mean = a => (a.length ? a.reduce((s, v) => s + v, 0) / a.length : null);
const sdev = a => { if (a.length < 2) return null; const m = mean(a); return Math.sqrt(a.reduce((s, v) => s + (v - m) * (v - m), 0) / (a.length - 1)); };
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const clean = rec => {
const r = rec && typeof rec === 'object' ? rec : {};
const aim = r.aim && typeof r.aim === 'object' ? r.aim : {};
const sw = (Array.isArray(r.swings) ? r.swings : []).slice(0, MAXN).filter(s => s && typeof s === 'object').map(s => {
const tap = num(s.tap, -2000, 2000), top = num(s.top, 0, 1);
let band = s.band === 'pure' || s.band === 'gold' || s.band === 'off' ? s.band : null;
if (!band && tap !== null) band = Math.abs(tap) <= PURE_MS ? 'pure' : Math.abs(tap) <= GOLD_MS ? 'gold' : 'off';
return { top, tap, band };
});
const pu = (Array.isArray(r.putts) ? r.putts : []).slice(0, MAXN).filter(p => p && typeof p === 'object').map(p => ({ pace: num(p.pace, -3, 3), holed: p.holed === true }));
return { ms: num(r.ms, 0, 1e8), aimMs: num(aim.ms, 0, 1e8), moves: num(aim.moves, 0, 1e5), sw, pu };
};
const key = c => [c.ms, c.aimMs, c.moves, c.sw.map(s => [s.top, s.tap, s.band].join(',')).join(';'), c.pu.map(p => [p.pace, p.holed ? 1 : 0].join(',')).join(';')].join('|');
const features = rec => {
const c = clean(rec), f = {};
const shots = c.sw.length + c.pu.length;
if (c.aimMs !== null && c.aimMs > 0 && shots) f.la = Math.log(Math.max(0.25, Math.min(120, c.aimMs / shots / 1000)));
if (c.moves !== null && shots) f.lm = Math.log(1 + c.moves / shots);
const full = c.sw.map(s => s.top).filter(t => t !== null && t >= 0.6);
if (full.length) f.top = mean(full);
const taps = c.sw.map(s => s.tap).filter(t => t !== null);
const sd = sdev(taps); if (sd !== null) f.sd = Math.log(10 + sd);
const q = c.sw.map(s => (s.band === 'pure' ? 2 : s.band === 'gold' ? 1 : s.band === 'off' ? 0 : null)).filter(v => v !== null);
if (q.length >= 2) {
const h = Math.floor(q.length / 2);
f.trend = mean(q.slice(q.length - h)) - mean(q.slice(0, h));
f.lead = q[0] - mean(q.slice(1));
f.mixed = q.includes(2) && q.includes(0) ? 1 : 0;
f.off = q.filter(v => v === 0).length / q.length;
}
const nb = []; for (let i = 0; i + 1 < c.sw.length; i++) if (c.sw[i].band === 'off' && c.sw[i + 1].band) nb.push(c.sw[i + 1].band === 'pure' ? 2 : c.sw[i + 1].band === 'gold' ? 1 : 0);
if (nb.length) f.bounce = mean(nb);
const paces = c.pu.map(p => p.pace).filter(p => p !== null);
if (paces.length) { f.pace = mean(paces); f.abs = mean(paces.map(Math.abs)); }
if (c.pu.length) f.hole1 = c.pu[0].holed ? 1 : 0;
return { f, c };
};
const list = () => {
const M = G.Mind && Array.isArray(G.Mind.TRAITS) ? G.Mind.TRAITS.map(t => t && t.id).filter(Boolean) : null;
return M && M.length >= 2 ? M : IDS0;
};
const clashes = () => (G.Mind && Array.isArray(G.Mind.CLASH) ? G.Mind.CLASH : CLASH0);
const scores = rec => {
const { f, c } = features(rec), k = key(c), ids = list();
return ids.map((id, i) => {
const w = WTS[id] || {}, by = {}; let s = 0;
for (const n in w) {
if (f[n] === undefined) continue;
const v = (w[n] * (f[n] - CAL[n][0])) / CAL[n][1];
s += v; by[n] = v;
}
s /= TSD[id] || 1;
const j = ((hash(k + '#' + id) % 10007) / 10006 - 0.5) * 2 * JITTER;
return { id, i, ev: s, by, f, score: s + j };
});
};
const pick = (sc, whyOf) => {
sc.sort((a, b) => b.score - a.score || a.i - b.i); const C = clashes();
const clash = (a, b) => C.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
const one = sc[0], two = sc.find(t => t.id !== one.id && !clash(one.id, t.id)) || sc.find(t => t.id !== one.id);
return [{ id: one.id, why: whyOf(one) }, { id: two.id, why: whyOf(two) }];
};
const whyFrom = (WHYT, TRUET) => t => {
const W2 = WHYT[t.id]; if (!W2) return 'A good place to start.';
if (t.ev < CLAIM) return W2._;
const ok = Object.keys(t.by).filter(n => t.by[n] > 0 && W2[n] && (!TRUET[t.id + '.' + n] || TRUET[t.id + '.' + n](t.f))).sort((a, b) => t.by[b] - t.by[a]);
return ok.length ? W2[ok[0]] : W2._;
};
const suggest1 = rec => pick(scores(rec), whyFrom(WHY, TRUE));
const PURE2 = 20, GOLD2 = 44;
const MAXN2 = 160, MAXH2 = 44;
const CAL2 = {
la: [1.74, 0.71], lm: [0.93, 0.47], top2: [1.0, 0.025], sd: [3.73, 0.31], off: [0.19, 0.14], ac: [0, 0.12],
trendq: [0, 0.2], bounce: [1.27, 0.36], pace: [0, 0.054], abs: [0.123, 0.046], mk8: [0.82, 0.08],
late: [0, 0.45], early: [0, 0.45], vol: [0.98, 0.16], dbl: [0.13, 0.09], after: [-0.03, 0.21],
};
const WTS2 = {
perfectionist: { la: 1, lm: 1 },
bigstage: { la: -1, lm: -1 },
bighitter: { top2: 1 },
weatherproof: { top2: -1 },
streaky: { ac: 1, vol: 0.6 },
grinder: { sd: -1, dbl: -0.6 },
closer: { late: 1, trendq: 0.4 },
frontrunner: { early: 1, pace: 0.5 },
softhands: { abs: -1, mk8: 0.6 },
shortmemory: { bounce: 1, after: -0.6 },
};
const TSD2 = { perfectionist: 1.73, bigstage: 1.73, bighitter: 1.01, weatherproof: 1.01, streaky: 1.22, grinder: 1.4, closer: 1.16, frontrunner: 1.12, softhands: 1.28, shortmemory: 1.2 };
const WHY2 = {
perfectionist: { la: 'You took your time over every shot of the Qualifier.', lm: 'You set your aim again and again before each shot.', _: 'A good place to start if you like every shot just so.' },
bigstage: { la: 'You stepped up and played without a second look.', lm: 'You picked a target and trusted it.', _: 'A good place to start if you like a crowd watching.' },
bighitter: { top2: 'You went after your full swings, through the mark you set.', _: 'A good place to start if you like to hit it hard.' },
weatherproof: { top2: 'You swung within yourself, the kind of swing that holds up in wind.', _: 'A good place to start if bad weather doesn’t bother you.' },
streaky: { ac: 'Your golf came in waves, hot stretches and cold ones.', vol: 'Your card swung between birdies and bogeys.', _: 'A good place to start if you like to go on a run.' },
grinder: { sd: 'Your misses stayed small, all the way through the Qualifier.', dbl: 'You kept the big numbers off your card.', _: 'A good place to start if you hate giving shots away.' },
closer: { late: 'You played your best golf over the closing holes.', trendq: 'Your swings got better the longer you played.', _: 'A good place to start if you like to finish strong.' },
frontrunner: { early: 'You came out of the gate with your best golf.', pace: 'You gave your putts a chance, never leaving one short.', _: 'A good place to start if you like to set the pace.' },
softhands: { abs: 'Your putts died at the cup.', mk8: 'From eight feet and in, you holed them.', _: 'A good place to start if you like the short game.' },
shortmemory: { bounce: 'After a bad swing, you bounced straight back.', after: 'A dropped shot never turned into two.', _: 'A good place to start if you move on quickly.' },
};
const TRUE2 = {
'bighitter.top2': f => f.top2 >= 1.015, 'weatherproof.top2': f => f.top2 <= 0.99,
'streaky.ac': f => f.ac > 0, 'streaky.vol': f => f.bb === 1,
'grinder.sd': f => f.off !== undefined && f.off <= 0.06, 'grinder.dbl': f => f.dbl === 0,
'closer.late': f => f.late > 0, 'closer.trendq': f => f.trendq > 0,
'frontrunner.early': f => f.early > 0, 'frontrunner.pace': f => f.pace > 0,
'softhands.abs': f => f.abs <= 0.12, 'softhands.mk8': f => f.mk8 >= 0.85,
'shortmemory.bounce': f => f.bounce >= 1, 'shortmemory.after': f => f.after < 0,
};
const clean2 = rec => {
const r = rec && typeof rec === 'object' ? rec : {};
const aim = r.aim && typeof r.aim === 'object' ? r.aim : {};
const sw = (Array.isArray(r.swings) ? r.swings : []).slice(0, MAXN2).filter(s => s && typeof s === 'object').map(s => {
const tap = num(s.tap, -2000, 2000), top = num(s.top, 0.3, 2);
let band = s.band === 'pure' || s.band === 'gold' || s.band === 'off' ? s.band : null;
if (!band && tap !== null) band = Math.abs(tap) <= PURE2 ? 'pure' : Math.abs(tap) <= GOLD2 ? 'gold' : 'off';
return { top, tap, band };
});
const pu = (Array.isArray(r.putts) ? r.putts : []).slice(0, MAXN2).filter(p => p && typeof p === 'object')
.map(p => ({ ft: num(p.ft, 0, 150), pace: num(p.pace, -3, 3), holed: p.holed === true }));
const ho = (Array.isArray(r.holes) ? r.holes : []).slice(0, MAXH2).filter(h => h && typeof h === 'object')
.map(h => ({ par: num(h.par, 3, 6), s: num(h.s, 1, 15) })).filter(h => h.par !== null && h.s !== null);
return { rounds: r.rounds === 1 ? 1 : 2, aimMs: num(aim.ms, 0, 1e8), moves: num(aim.moves, 0, 1e5), shots: num(aim.shots, 0, 1e4), sw, pu, ho };
};
const key2 = c => ['2', c.rounds, c.aimMs, c.moves, c.shots, c.sw.map(s => [s.top, s.tap, s.band].join(',')).join(';'),
c.pu.map(p => [p.ft, p.pace, p.holed ? 1 : 0].join(',')).join(';'), c.ho.map(h => [h.par, h.s].join(',')).join(';')].join('|');
const features2 = rec => {
const c = clean2(rec), f = {};
const shots = c.shots !== null && c.shots > 0 ? c.shots : c.sw.length + c.pu.length;
if (c.aimMs !== null && c.aimMs > 0 && shots) f.la = Math.log(Math.max(0.25, Math.min(120, c.aimMs / shots / 1000)));
if (c.moves !== null && shots) f.lm = Math.log(1 + c.moves / shots);
const tops = c.sw.map(s => s.top).filter(t => t !== null);
if (tops.length >= 3) f.top2 = mean(tops);
const taps = c.sw.map(s => s.tap).filter(t => t !== null);
if (taps.length >= 5) f.sd = Math.log(10 + sdev(taps));
const q = c.sw.map(s => (s.band === 'pure' ? 2 : s.band === 'gold' ? 1 : s.band === 'off' ? 0 : null)).filter(v => v !== null);
if (q.length >= 5) f.off = q.filter(v => v === 0).length / q.length;
if (q.length >= 6) { const h = Math.floor(q.length / 2); f.trendq = mean(q.slice(q.length - h)) - mean(q.slice(0, h)); }
if (q.length >= 10) {
const a = q.slice(0, -1), b = q.slice(1), ma = mean(a), mb = mean(b);
let sab = 0, sa = 0, sb = 0;
for (let i = 0; i < a.length; i++) { sab += (a[i] - ma) * (b[i] - mb); sa += (a[i] - ma) ** 2; sb += (b[i] - mb) ** 2; }
if (sa > 0 && sb > 0) f.ac = sab / Math.sqrt(sa * sb);
}
const nb = []; for (let i = 0; i + 1 < c.sw.length; i++) if (c.sw[i].band === 'off' && c.sw[i + 1].band) nb.push(c.sw[i + 1].band === 'pure' ? 2 : c.sw[i + 1].band === 'gold' ? 1 : 0);
if (nb.length) f.bounce = mean(nb);
const paces = c.pu.map(p => p.pace).filter(p => p !== null);
if (paces.length >= 5) { f.pace = mean(paces); f.abs = mean(paces.map(Math.abs)); }
const sh = c.pu.filter(p => p.ft !== null && p.ft <= 8);
if (sh.length >= 4) f.mk8 = sh.filter(p => p.holed).length / sh.length;
if (c.ho.length >= 12) {
const tp = c.ho.map(h => h.s - h.par), n = tp.length;
const last6 = tp.slice(n - 6), first6 = tp.slice(0, 6);
f.late = mean(tp.slice(0, n - 6)) - mean(last6);
f.early = mean(tp.slice(6)) - mean(first6);
f.vol = sdev(tp);
f.dbl = tp.filter(v => v >= 2).length / n;
f.bb = Math.min(...tp) <= -1 && Math.max(...tp) >= 1 ? 1 : 0;
const aft = []; for (let i = 1; i < n; i++) if (tp[i - 1] >= 1) aft.push(tp[i]);
if (aft.length >= 3) f.after = mean(aft) - mean(tp);
}
return { f, c };
};
const scores2 = rec => {
const { f, c } = features2(rec), k = key2(c), ids = list();
return ids.map((id, i) => {
const w = WTS2[id] || {}, by = {}; let s = 0;
for (const n in w) {
if (f[n] === undefined) continue;
const v = (w[n] * (f[n] - CAL2[n][0])) / CAL2[n][1];
s += v; by[n] = v;
}
s /= TSD2[id] || 1;
const j = ((hash(k + '#' + id) % 10007) / 10006 - 0.5) * 2 * JITTER;
return { id, i, ev: s, by, f, score: s + j };
});
};
const suggest2 = rec => pick(scores2(rec), whyFrom(WHY2, TRUE2));
const suggest = rec => (rec && typeof rec === 'object' && rec.v === 2 ? suggest2(rec) : suggest1(rec));
const api = { v: 2, suggest, features: rec => features(rec).f, scores, CAL, WTS, TSD,
features2: rec => features2(rec).f, scores2, CAL2, WTS2, TSD2 };
G.Suggest = api;
if (G.Growth) G.Growth.suggest = suggest;
})();
