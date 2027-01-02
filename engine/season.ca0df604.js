(function () {
const G = (window.G = window.G || {});
const KEY = { season: 'links.season.v1', past: 'links.seasons.v1', careers: 'links.careers.v1', roster: 'links.roster.v1', ladder: 'links.sgoals.v1' };
const LS = () => (typeof LinksSave !== 'undefined' ? LinksSave.store : localStorage);
const get = k => { try { return JSON.parse(LS().getItem(k) || 'null'); } catch (e) { return null; } };
let DRY = false;
const set = (k, v) => { if (DRY) return true; try { LS().setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; } };
const del = k => { if (DRY) return; try { LS().removeItem(k); } catch (e) { } };
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, k) => a + (b - a) * k;
const r1 = v => Math.round(v * 10) / 10;
const seeded = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); let x = ((h >>> 0) % 2147483646) + 1; return () => (x = (x * 16807) % 2147483647) / 2147483647; };
const gauss = r => (r() + r() + r() + r() - 2) * 1.73;
const avg6 = r => (r[0] + r[1] + r[2] + r[3] + r[4]) / 5;
const NM = k => (G.Names ? G.Names.event(k) : k);
const EV = (n, course, evk, o = {}) => ({ id: o.k === 'f' ? 'final' : 'e' + n, k: o.k === 'f' ? 'f' : 'e', n, course, evk, ev: NM(evk), short: 'Event ' + n, mult: 1, cut: null, playoff: true, days: 2, ...o });
const QSTOP = course => ({ id: 'q', k: 'q', n: 0, course, evk: 'q', ev: NM('q'), short: 'Qualifier', mult: 0, cut: null, playoff: false, days: 2 });
const ROUTE = [
QSTOP('sandpine'),
EV(1, 'coastal', 'pacific'), EV(2, 'saltmarsh', 'stadium'), EV(3, 'sandpine', 'wiregrassopen'), EV(4, 'ironvale', 'foundrycup'),
EV(5, 'piedmont', 'spring', { mult: 1.5, major: true }),
EV(6, 'coastal', 'coastcup'), EV(7, 'saltmarsh', 'herontide'), EV(8, 'ironvale', 'keystone'), EV(9, 'sandpine', 'pinesouth'),
EV(10, 'twinburns', 'final', { k: 'f', mult: 2, major: true }),
];
const SLOTS10 = [
{ n: 1, c: 'coastal', ev: 'pacific', date: [2, 14], ground: 'soft', wx: [8, 34, 31, 4, 18, 5] },
{ n: 2, c: 'saltmarsh', ev: 'stadium', date: [3, 14], ground: 'normal', wx: [16, 38, 28, 0, 14, 4] },
{ n: 3, c: ['twinburns', 'sandpine'], ev: ['northsea', 'wiregrassopen'], date: [3, 28], ground: ['normal', 'soft'], wx: [18, 35, 28, 0, 16, 3] },
{ n: 4, c: ['ironvale', 'twinburns'], ev: ['foundrycup', 'northsea'], date: [4, 4], ground: ['soft', 'normal'], wx: [13, 32, 36, 0, 15, 4] },
{ n: 5, c: 'piedmont', ev: 'spring', date: [4, 11], ground: 'normal', wx: [24, 37, 23, 0, 13, 3], mult: 1.5, major: true },
{ n: 6, c: ['ironvale', 'sandpine'], ev: 'natopen', date: [6, 20], ground: 'firm', wx: [30, 44, 13, 0, 11, 2], mult: 1.5, major: true },
{ n: 7, c: 'saltmarsh', ev: 'herontide', date: [7, 18], ground: 'firm', wx: [40, 36, 10, 0, 13, 1] },
{ n: 8, c: 'coastal', ev: 'coastcup', date: [8, 15], ground: 'firm', wx: [24, 40, 12, 18, 4, 2] },
{ n: 9, c: 'piedmont', ev: 'autumn', date: [9, 12], ground: 'normal', wx: [36, 40, 14, 0, 8, 2] },
{ n: 10, c: 'twinburns', ev: 'final', date: [10, 3], ground: 'normal', wx: [6, 31, 30, 5, 17, 11], mult: 2, major: true, k: 'f' },
];
const SLOTS = [
{ n: 1, c: 'kahiko', ev: 'island', date: [1, 10], ground: 'normal', wx: [14, 36, 24, 0, 22, 4] },
{ n: 2, c: ['redgum', 'thornveld'], ev: 'southern', date: [1, 31], ground: 'firm', wx: [32, 29, 19, 0, 9, 11] },
{ n: 3, c: 'saguarowash', ev: 'saguaro', date: [2, 14], ground: 'firm', wx: [47, 30, 15, 0, 5, 3] },
{ n: 4, c: 'saltmarsh', ev: 'stadium', date: [3, 14], ground: 'normal', wx: [12, 26, 22, 14, 18, 8] },
{ n: 5, c: 'piedmont', ev: 'spring', date: [4, 11], ground: 'normal', wx: [22, 28, 20, 10, 17, 3], mult: 1.5, major: true },
{ n: 6, rot: ['whinmouth', 'twinburns', 'kilbrannagh'], ev: 'northsea', date: [5, 2], ground: 'normal', wx: [10, 30, 30, 12, 11, 7] },
{ n: 7, c: ['sandpine', 'hemlock'], ev: 'classic', date: [5, 30], ground: 'soft', wx: [34, 26, 14, 0, 23, 3] },
{ n: 8, c: 'coastal', ev: 'natopen', date: [6, 20], ground: 'firm', wx: [22, 38, 14, 18, 6, 2], mult: 1.5, major: true },
{ n: 9, c: ['hollin', 'altmatten'], ev: 'inland', date: [7, 18], ground: 'firm', wx: [38, 42, 10, 0, 9, 1] },
{ n: 10, rot: ['twinburns', 'kilbrannagh', 'whinmouth'], ev: 'links', date: [8, 15], ground: 'firm', wx: [10, 30, 24, 18, 10, 8], mult: 1.5, major: true },
{ n: 11, c: ['hinoki', 'lotuslakes'], ev: 'asia', date: [9, 12], ground: 'soft', wx: [18, 34, 22, 0, 20, 6] },
{ n: 12, c: 'ironvale', ev: 'final', date: [10, 3], ground: 'soft', wx: [8, 34, 36, 0, 16, 6], mult: 2, major: true, k: 'f' },
];
const LOCALWX = { on: true, again: 0.2, q: [40, 11, 38, 0, 11, 0], was: { 1: [6, 54, 22, 0, 16, 2], 2: [20, 50, 12, 0, 12, 6], 3: [40, 50, 6, 0, 3, 1], 4: [14, 36, 26, 0, 18, 6], 5: [24, 37, 23, 0, 13, 3], 7: [30, 36, 14, 0, 17, 3] } };
try { if (/[?&]localwx=old(?!\w)/.test(String(location))) { LOCALWX.on = false; for (const x of SLOTS) if (LOCALWX.was[x.n]) x.wx = LOCALWX.was[x.n]; } } catch (e) { }
const CAL = 3;
const PAPER = { thornveld: true, hemlock: true, altmatten: true, lotuslakes: true, kilbrannagh: true };
const QDATE = [1, 3], QCOURSES = ['sandpine', 'saguarowash'], BLOCKED = [];
const GROUND = { soft: 0.3, normal: 0, firm: -0.3 };
const DOY0 = [0, 31, 59, 90, 120, 151, 181, 212, 243, 273, 304, 334], doyOf = d => DOY0[d[0] - 1] + d[1];
const alt = (v, odd) => (Array.isArray(v) ? v[odd ? 0 : 1] : v);
const ok = c => !PAPER[c] && !BLOCKED.includes(c);
const pickOf = n => {
const odd = n % 2 === 1, out = {}, used = new Set();
for (const x of SLOTS) if (!x.rot) {
const want = alt(x.c, odd), first = alt(x.c, true), fam = Array.isArray(x.c) ? x.c : [x.c];
out[x.n] = ok(want) ? want : fam.find(ok) || (PAPER[first] && !BLOCKED.includes(first) ? first : null);
}
const R = SLOTS.filter(x => x.rot);
for (const x of R) { const want = x.rot[(n - 1) % x.rot.length]; if (ok(want)) { out[x.n] = want; used.add(want); } }
for (const x of R) if (!(x.n in out)) { const c = x.rot.find(c => ok(c) && !used.has(c)); out[x.n] = c || x.rot[(n - 1) % x.rot.length]; if (c) used.add(c); }
return out;
};
const plan = n => {
const odd = n % 2 === 1, at = pickOf(n);
const ev = SLOTS.filter(x => at[x.n]).map(x => EV(x.n, at[x.n], alt(x.ev, odd), { mult: x.mult || 1, ...(x.major ? { major: true } : {}), ...(x.k ? { k: x.k } : {}), date: x.date, ground: alt(x.ground, odd), wxm: x.n, cal: CAL, ...(PAPER[at[x.n]] ? { fill: 'sim' } : {}) }));
const q = QCOURSES.find(ok) || QCOURSES[0];
return [{ ...QSTOP(q), date: QDATE, ground: 'soft', wxm: 0, cal: CAL }, ...ev].map(x => ({ ...x, doy: doyOf(x.date) }));
};
const WXK = ['still', 'clear', 'overcast', 'haar', 'rain', 'gale'];
const mixOf = (wxm, cal) => { const x = (cal >= 3 ? SLOTS : SLOTS10).find(sl => sl.n === wxm); return x ? WXK.map((k, i) => [k, x.wx[i]]).filter(e => e[1] > 0) : null; };
const WITH = { friend: [1, 7], rival: [4, 'f'] };
const DAYS = ['r1', 'r2', 'r3', 'final'];
const DAYN = { r1: 'Saturday', r2: 'Sunday', r3: 'Saturday', final: 'Sunday' };
const ROUNDN = { r1: 'Round 1', r2: 'Round 2', r3: 'Round 3', final: 'Final round' };
const POINTS = [500, 300, 190, 135, 110, 100, 90, 85, 80, 75, 70, 65, 60, 57, 54, 51, 48, 45, 43, 41, 39, 37, 35, 33, 31, 29, 27, 25, 23, 21];
const ptsAt = i => (i < POINTS.length ? POINTS[i] : Math.max(1, 20 - (i - POINTS.length)));
const CARDS = 45, QCARDS = 5, MINR = 12;
const QLINE = 24, QBAND = 3;
const daysOf = st => st.days || 2, lastDay = st => daysOf(st) - 1, shortQ = st => st.id === 'q' && daysOf(st) <= 2;
const dayId = (st, d) => (st.id === 'q' ? DAYS[d] : d >= lastDay(st) ? 'final' : DAYS[d]);
const liveCard = (LR, s, st, d) => { const r = LR && LR.current(); return st && r && !r.done && r.sday && r.sday.id === s.id && r.sday.stop === st.id && r.sday.day === dayId(st, d) && (r.holes.length || (LR.mid && LR.mid(r))) ? r : null; };
const RELAX = 'links.relaxed.v1';
let RELAXQ = true; try { RELAXQ = !/[?&]relaxrow=0(?!\d)/.test(String(location)); } catch (e) { }
const PARS = {
'sandpine': [4, 3, 4, 4, 5, 3, 5, 4, 4, 5, 4, 4, 4, 3, 4, 4, 3, 5],
'coastal': [4, 5, 4, 3, 5, 4, 4, 3, 4, 4, 5, 3, 4, 4, 4, 3, 4, 4],
'saltmarsh': [4, 5, 3, 4, 4, 4, 4, 3, 5, 4, 5, 4, 3, 4, 4, 5, 3, 4],
'piedmont': [4, 5, 4, 3, 4, 3, 4, 5, 4, 4, 4, 3, 5, 4, 5, 3, 4, 4],
'ironvale': [4, 4, 4, 5, 4, 3, 4, 3, 4, 4, 4, 5, 3, 4, 4, 3, 4, 4],
'whinmouth': [4, 4, 4, 4, 5, 4, 4, 3, 4, 4, 3, 4, 4, 5, 4, 4, 4, 4],
'twinburns': [4, 4, 4, 4, 4, 5, 4, 3, 4, 4, 4, 4, 3, 5, 4, 3, 4, 4],
'kahiko': [4, 3, 4, 4, 5, 4, 4, 3, 5, 4, 3, 4, 4, 4, 5, 4, 4, 5],
'hinoki': [5, 4, 3, 4, 5, 4, 4, 3, 4, 4, 5, 4, 3, 4, 3, 4, 5, 4],
'saguarowash': [4, 4, 5, 3, 4, 4, 3, 4, 4, 4, 4, 3, 5, 4, 5, 3, 4, 4],
'redgum': [4, 4, 3, 5, 4, 4, 3, 4, 5, 4, 4, 3, 4, 5, 4, 3, 4, 5],
'thornveld': [4, 4, 5, 3, 4, 4, 4, 3, 5, 4, 5, 4, 3, 4, 4, 5, 3, 4],
'hemlock': [4, 4, 3, 4, 5, 4, 3, 4, 4, 4, 4, 3, 4, 4, 5, 4, 3, 4],
'hollin': [4, 5, 4, 3, 4, 4, 5, 3, 4, 4, 3, 4, 5, 4, 4, 3, 5, 4],
'altmatten': [4, 5, 3, 4, 4, 5, 4, 3, 4, 4, 3, 5, 4, 4, 3, 4, 5, 4],
'lotuslakes': [4, 4, 5, 3, 4, 4, 4, 3, 5, 4, 4, 3, 5, 4, 4, 3, 4, 5],
'kilbrannagh': [4, 4, 4, 3, 5, 4, 4, 3, 4, 4, 4, 3, 4, 5, 4, 4, 3, 5],
};
const FIELD_HOLE = {
'piedmont': [0.1, -0.26, 0.1, 0.41, 0.28, 0.25, 0.16, -0.29, 0.32, 0.29, 0.47, 0.18, -0.35, 0.27, -0.41, 0.11, 0.48, 0.37],
'ironvale': [0.38, 0.31, 0.28, 0.1, -0.01, 0.07, 0.17, 0.37, 0.13, 0.42, 0.11, 0.33, 0.05, -0.11, 0.63, 0.42, 0.19, 0.5],
'whinmouth': [0.01, 0.13, 0.06, 0.24, -0.5, 0.1, 0.25, 0.06, -0.17, 0.16, 0.19, 0.03, 0.04, -0.21, 0.08, 0.23, 0.16, 0.33],
'coastal': [0.15, -0.43, -0.03, 0.78, -0.25, 0.2, -0.15, 0.15, -0.33, 0.27, -0.34, 0.36, 0.25, 0.16, 0.13, 0.33, -0.05, 0.09],
'sandpine': [-0.2, 0.03, 0.11, -0.06, -0.49, 0.22, -0.46, 0.07, -0.1, -0.39, 0.05, 0.13, -0.27, 0.2, -0.08, 0.14, 0.07, -0.77],
'saltmarsh': [0.33, -0.03, 0.56, 0.37, 0.36, 0.16, 0.4, 0.53, -0.18, 0.19, -0.14, -0.04, 0.4, 0.39, 0.46, -0.56, 0.49, 0.42],
'saguarowash': [0.01, 0.14, -0.43, 0.17, 0.29, 0.24, 0.22, 0.16, 0.02, 0.11, 0.56, 0.21, -0.27, 0.36, -0.36, 0.21, 0.04, 0.47],
'kahiko': [0.56, 0.39, 0.24, 0.05, -0.64, 0.01, 0.61, 0.46, -0.22, 0.4, 0.18, 0.09, 0.0, -0.04, -0.5, 0.1, 0.58, -0.02],
'hollin': [0.05, -0.4, 0.08, 0.33, 0.13, 0.1, -0.45, 0.23, 0.17, 0.14, 0.25, 0.3, -0.45, 0.47, -0.18, 0.1, -0.31, 0.25],
'hinoki': [-0.74, 0.27, 0.27, 0.04, -0.45, -0.12, -0.14, 0.19, 0.1, 0.12, -0.66, -0.07, 0.11, 0.23, 0.28, 0.13, -0.2, -0.07],
'redgum': [-0.06, -0.04, 0.29, -0.33, 0.09, 0.21, 0.48, 0.11, -0.09, 0.01, 0.3, 0.04, -0.24, -0.03, 0.15, 0.18, 0.07, 0.07],
'twinburns': [0, 0.17, -0.01, 0.23, 0.1, -0.28, 0.23, 0.1, 0.4, 0.16, -0.12, 0.24, 0.1, -0.34, 0.35, 0.43, 0.31, 0.36],
};
const FIELD_PAR = { 3: 0.45, 4: 0.2, 5: -0.25 };
const rowOf = course => FIELD_HOLE[course] || PARS[course].map(p => FIELD_PAR[p] || 0.2);
const FIELD_WX = { still: -2.1, clear: 0, overcast: 1.1, haar: -1.4, rain: 2.5, gale: 5.6 };
const GALE_WAS = 6.3;
try { if (/[?&]galenerves=0(?!\d)/.test(String(location))) FIELD_WX.gale = GALE_WAS; } catch (e) { }
const FIELD_SKILL = [[40, 3.9], [50, 1.5], [60, 0.7], [75, 0], [85, -1.07], [90, -2.0], [99, -7.2]];
const fieldSkill = v => { const T = FIELD_SKILL; if (v <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (v <= T[i][0]) return lerp(T[i - 1][1], T[i][1], (v - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); return T[T.length - 1][1]; };
const parOf = course => PARS[course].reduce((a, b) => a + b, 0);
const WXW = { still: [0, 3], clear: [6, 16], overcast: [8, 18], haar: [2, 7], rain: [10, 19], gale: [22, 31] };
const WIND = { twinburns: { from: 225, drift: 35, k: 1.05 }, kahiko: { from: 45, drift: 10, k: 1.2 } };
const windCost = w => 0.119 * w + 0.00769 * w * w;
const windMph = (course, wx) => { const R = WXW[wx] || WXW.clear, k = (WIND[course] || {}).k || 1; return [Math.min(R[0] * k, 32), Math.min(R[1] * k, 32)]; };
const LIVE = { level: 'medium', of: { light: 0.4, medium: 1, strong: 1.8 }, ramp: [4, 12], mph: 0.04 };
try { const q = /[?&]livewind=(off|light|medium|strong)(?!\w)/.exec(String(location)); if (q) LIVE.level = q[1]; } catch (e) { }
const liveCost = w => (LIVE.of[LIVE.level] || 0) * LIVE.mph * w * clamp((w - LIVE.ramp[0]) / (LIVE.ramp[1] - LIVE.ramp[0]), 0, 1);
const windField = (course, wx, calm) => { const W = WIND[course], R = WXW[wx]; if (!R) return 0; const m = (R[0] + R[1]) / 2, k = (W && W.k) || 1; return (k === 1 ? 0 : windCost(Math.min(k * m, 32)) - windCost(m)) + (calm ? 0 : liveCost(Math.min(k * m, 32))); };
const overOf = course => { const mu = rowOf(course); return PARS[course].reduce((a, p, i) => a + p + mu[i], 0) - parOf(course); };
const expect = (course, wx) => { const mu = rowOf(course); return r1(PARS[course].reduce((a, p, i) => a + p + mu[i], 0) + (FIELD_WX[wx] || 0) + windField(course, wx)); };
const WXP = { twinburns: [['still', 10], ['clear', 33], ['overcast', 27], ['rain', 13], ['haar', 9], ['gale', 8]], 'coastal': [['still', 10], ['clear', 39], ['overcast', 26], ['haar', 10], ['rain', 11], ['gale', 4]] };
WXP.kahiko = [['still', 4], ['clear', 52], ['overcast', 22], ['rain', 20], ['gale', 2]];
const WXD = [['still', 25], ['clear', 37], ['overcast', 24], ['rain', 11], ['gale', 3]];
const CALM = [3, 5], calmDay = (stop, d) => d === 0 && stop.id === 'q';
const firstMorning = (s, st) => !!(LOCALWX.on && st.id === 'e1' && st.rt && st.rt.cal >= 3 && s.me && (s.me.first || s.n === 1));
function weathers(sid, stop, clear1) {
const r = seeded(`${sid}:${stop.id}:wx`), out = [], nu = LOCALWX.on && !!stop.rt && stop.rt.cal >= 3, nq = nu && stop.id === 'q', first = clear1 ? 1 : 0;
for (let d = 0; d < 4; d++) {
if (d === 0 && (clear1 || calmDay(stop, 0))) { r(); out.push('clear'); continue; }
const L = ((nq ? WXK.map((k, i) => [k, LOCALWX.q[i]]) : stop.rt ? mixOf(stop.rt.wxm, stop.rt.cal) : WXP[stop.course]) || WXD).filter(([k]) => k !== 'gale' || !out.includes('gale')).map(([k, v]) => [k, nu && !nq && d > first && k === out[d - 1] ? v * LOCALWX.again : v]), t = L.reduce((a, [, w]) => a + w, 0);
let x = r() * t, w = 'clear'; for (const [k, v] of L) { if ((x -= v) < 0) { w = k; break; } } out.push(w);
}
return out;
}
const FIELD_SD = [0.7, 0.8, 0.6];
const QFIELD = { top: 13, curve: [[0, -0.45, 0], [12, 0.15, 0], [19, 1.2, 1], [28, 3.1, 1]], rival: [-1.2, 0], friend: -0.4, sdTop: [0.3, 0.4, 0.25], sdRest: FIELD_SD, year: 2.1, cap: 8, first: { on: true, retry: true, m: 2.4, was: 2.2, from: 8, full: 14 } };
try { const q = String(location); if (/[?&]firstq=old(?!\w)/.test(q)) QFIELD.first.on = false; if (/[?&]firstq=once(?!\w)/.test(q)) QFIELD.first.retry = false; } catch (e) { }
const TNEW = { curve: [[0, -2.8, 0.1, 0.35, 0.45, 0.3], [2, -2.6, 0.1, 0.35, 0.45, 0.3], [3, -2.2, 0.15, 0.4, 0.5, 0.35], [9, -1.5, 0.35, 0.5, 0.6, 0.42], [10, -1.2, 0.6, 0.6, 0.7, 0.5], [19, -1.1, 0.85, 0.65, 0.75, 0.55], [24, -0.7, 0.95, 0.7, 0.8, 0.6]], floor: 2, rest: 0.1, low: [25, 34, 1.85] };
const TAD = { on: true, curve: [[0, -0.5], [2, -0.5], [3, -0.65], [11, -0.65], [12, -0.5], [19, -0.5], [27, 0]] };
try { if (/[?&]fieldtad=old(?!\w)/.test(String(location))) TAD.on = false; } catch (e) { }
const tadOf = k => { const C = TAD.curve; if (!TAD.on || k < 0 || k >= C[C.length - 1][0]) return 0; let i = 1; while (k > C[i][0]) i++; return lerp(C[i - 1][1], C[i][1], (k - C[i - 1][0]) / (C[i][0] - C[i - 1][0])); };
const TFIELD = { top: 2, curve: [[0, -2.8, 0.1], [1, -2.5, 0.1]], sdTop: [0.3, 0.4, 0.25], rest: -0.04 };
const begun = st => !!(st.done || st.sim || st.b9 || (st.groups && st.groups.q0) || Object.keys(st.R || {}).length);
const freshAt = s => { const k = Array.isArray(s.stops) ? s.stops.findIndex(st => !begun(st)) : 0; return k < 0 ? s.stops.length : k; };
const tfOf = s => (s.tf != null ? s.tf : freshAt(s));
const tgOf = s => (s.tg != null ? s.tg : freshAt(s));
const gwOf = s => (s.gw != null ? s.gw : freshAt(s));
const stampTour = s => {
if (s.tf == null) s.tf = tfOf(s); if (s.ff == null) s.ff = freshAt(s); if (s.tg == null) s.tg = tgOf(s);
if (s.gw == null) { s.gw = gwOf(s); const st = (s.stops || [])[s.gw]; if (st && st.wx && st.E) st.E = st.wx.map(w => expect(st.course, w)); }
};
const FRIENDUP = { on: true, at: [[65, -1.25], [75, -0.88], [80, -0.33], [90, -0.35]], ok: (w, l) => w >= 2 && w >= 2 * l };
function friendLed(s, wk) {
let w = 0, l = 0;
for (const st of s.stops.slice(0, wk)) {
const R = st.R || {}, out = st.st || {}; if (st.id === 'q' || !st.done || st.sim || !R.me || !R.friend || out.me || out.friend) continue;
R.me.forEach((a, d) => { const b = R.friend[d]; if (typeof a === 'number' && typeof b === 'number') { if (a < b) w++; else if (a > b) l++; } });
}
return !!FRIENDUP.ok(w, l);
}
try { if (/[?&]friendrow=old\b/.test(String(location))) FRIENDUP.on = false; } catch (e) { }
const friendUp = (r, on) => { const A = FRIENDUP.at; if (!FRIENDUP.on || !on) return 0; if (r <= A[0][0]) return A[0][1]; for (let i = 1; i < A.length; i++) if (r <= A[i][0]) return lerp(A[i - 1][1], A[i][1], (r - A[i - 1][0]) / (A[i][0] - A[i - 1][0])); return A[A.length - 1][1]; };
function qOf(s, st) {
if (!shortQ(st)) return tOf(s, st);
const F = QFIELD, over = overOf(st.course), m = (a, b) => a + (b - 1) * over;
const yr = gauss(seeded(`${s.id}:q:year`)) * F.year, ovr = c => avg6(s.roster[c].r), wk = s.stops.indexOf(st), f1 = s.me && s.me.first && F.first.on ? F.first : null, weaker = f1 ? (wk < tfOf(s) ? f1.was : f1.m) : 0;
const pros = st.entrants.filter(c => c !== 'me' && c !== 'friend' && c !== 'rival' && s.roster[c]).map((c, i) => [c, i]).sort((x, y) => ovr(y[0]) - ovr(x[0]) || x[1] - y[1]).map(x => x[0]);
const at = x => { const C = F.curve; if (x <= C[0][0]) return C[0]; for (let i = 1; i < C.length; i++) if (x <= C[i][0]) { const k = (x - C[i - 1][0]) / (C[i][0] - C[i - 1][0]); return [x, lerp(C[i - 1][1], C[i][1], k), lerp(C[i - 1][2], C[i][2], k)]; } return C[C.length - 1]; };
return cid => {
if (cid === 'me' || !s.roster[cid]) return null;
if (cid === 'rival') return { m: m(...F.rival), sd: F.sdTop, cap: F.cap };
if (cid === 'friend') return { m: fieldSkill(avg6(rAt(s, s.roster.friend, wk))) + F.friend + yr + weaker, sd: F.sdRest, cap: F.cap };
const k = pros.indexOf(cid), [, a, b] = at(k < 0 ? pros.length : k), form = k >= 0 && k < F.top;
const w1 = f1 ? weaker * (k < 0 ? 1 : clamp((k - f1.from) / (f1.full - f1.from), 0, 1)) : 0;
return { m: m(a, b) + (form ? 0 : yr) + w1, sd: form ? F.sdTop : F.sdRest };
};
}
function tOf(s, st) {
if (!st || st.id === 'q' || !Array.isArray(st.entrants)) return () => null;
const over = overOf(st.course), wk = s.stops.indexOf(st), memo = {};
const ovr = c => (c in memo ? memo[c] : (memo[c] = avg6(rAt(s, s.roster[c], wk))));
if (wk >= tfOf(s)) {
const N = TNEW, C = N.curve, end = C[C.length - 1][0];
const seeds = st.entrants.filter(c => c !== 'me' && s.roster[c]).map((c, i) => [c, i]).sort((x, y) => ovr(y[0]) - ovr(x[0]) || x[1] - y[1]).map(x => x[0]);
const on = k => { let i = 1; while (i < C.length - 1 && k > C[i][0]) i++; const p = C[i - 1], q = C[i], t = (k - p[0]) / (q[0] - p[0]); return p.map((v, j) => lerp(v, q[j], t)); };
const tad = wk >= tgOf(s) ? tadOf : () => 0;
return cid => {
const k = seeds.indexOf(cid); if (k < 0) return null;
const up = cid === 'friend' ? friendUp(ovr(cid), wk >= (s.ff != null ? s.ff : freshAt(s)) && friendLed(s, wk)) : tad(k);
if (k <= end) { const [, a, b, ...sd] = on(k); return { m: a + (b - 1) * Math.max(over, N.floor) + up, sd }; }
return { m: fieldSkill(ovr(cid)) + up + N.rest + N.low[2] * clamp((k - N.low[0]) / (N.low[1] - N.low[0]), 0, 1), sd: FIELD_SD };
};
}
const F = TFIELD;
const pros = st.entrants.filter(c => c !== 'me' && c !== 'friend' && c !== 'rival' && s.roster[c]).map((c, i) => [c, i]).sort((x, y) => ovr(y[0]) - ovr(x[0]) || x[1] - y[1]).map(x => x[0]);
return cid => {
const k = pros.indexOf(cid); if (k < 0) return null;
if (k < F.top) { const c = F.curve[Math.min(k, F.curve.length - 1)]; return { m: c[1] + (c[2] - 1) * over, sd: F.sdTop }; }
return { m: fieldSkill(ovr(cid)) + F.rest, sd: FIELD_SD };
};
}
const ratingsOf = (who, when, career) => G.Tour.ratingsOf(who, when, career);
const careerNow = () => (typeof S.career === 'function' ? S.career() : null);
const whenAt = (s, i) => ({ season: s.n, week: i, stops: Array.isArray(s.stops) ? s.stops.length : 0, ...(i < tfOf(s) ? { old: true } : {}), ...(s.lt ? { lt: s.lt, list: [...(s.cards || []), ...((s.q && s.q.cards) || [])] } : {}) });
const rAt = (s, p, i) => G.Tour.ratingsOf(p, whenAt(s, i), careerNow());
function simHoles(sid, stop, d, p, wx, r6 = p.r, q = null, was = false) {
const sd = q ? q.sd : FIELD_SD;
const fr = seeded(`${sid}:${stop.id}:form:${p.id}`), form = gauss(fr) * sd[0];
const r = seeded(`${sid}:${stop.id}:${d}:${p.id}`), mu = rowOf(stop.course), P = PARS[stop.course];
const day = (was && wx === 'gale' ? GALE_WAS : FIELD_WX[wx] || 0) + windField(stop.course, wx, calmDay(stop, d)) + (q ? q.m : fieldSkill(avg6(r6))) + form + gauss(r) * sd[1];
const H = P.map((par, i) => clamp(par + Math.round(mu[i] + day / 18 + gauss(r) * sd[2]), 1, par + 5));
if (q && q.cap != null) for (let over = H.reduce((a, b, i) => a + b - P[i], 0) - q.cap; over > 0; over--) { let w = 0; for (let i = 1; i < H.length; i++) if (H[i] - P[i] > H[w] - P[w]) w = i; H[w]--; }
return H;
}
const SGW = { ott: 0.15, app: 0.35, arg: 0.2, putt: 0.3 }, SGS = { ott: 0.5, app: 0.8, arg: 0.6, putt: 0.8 };
function sgSplit(seed, r, total) {
const [pw, ac, co, sh, pu, te] = r.map(v => v - 75);
const m = { ott: 0.025 * pw + 0.007 * ac, app: 0.018 * ac + 0.015 * co + 0.004 * te, arg: 0.014 * sh, putt: 0.024 * pu };
const want = -fieldSkill(avg6(r)), sm = m.ott + m.app + m.arg + m.putt;
for (const k in m) m[k] += (want - sm) / 4;
const rr = seeded(seed), e = {}; let se = 0; for (const k in m) { e[k] = gauss(rr) * SGS[k]; se += e[k]; }
const res = total - (want);
const out = {}; for (const k in m) out[k] = r1(m[k] + res * SGW[k] + e[k] - se * SGW[k]);
const fix = r1(total - (out.ott + out.app + out.arg + out.putt)); out.putt = r1(out.putt + fix);
return out;
}
function statSim(seed, r, sg, course) {
const rr = seeded(seed + ':st'), P = PARS[course], drives = P.filter(p => p > 3).length;
const bin = (n, p) => { let k = 0; for (let i = 0; i < n; i++) if (rr() < p) k++; return k; };
const dd = Math.round(285 + (r[0] - 75) * 1.6 + gauss(rr) * 6);
const fir = bin(drives, clamp(0.58 + (r[1] - 75) * 0.005 + sg.ott * 0.03, 0.25, 0.9));
const gir = bin(18, clamp(0.62 + (sg.app + sg.ott) * 0.035, 0.25, 0.92));
const chances = 18 - gir, saves = bin(chances, clamp(0.58 + sg.arg * 0.07, 0.2, 0.9));
const putts = Math.round(29.2 - sg.putt * 0.95 + (gir - 11) * 0.2 + gauss(rr) * 0.6);
return { dd: [dd, 1], fir: [fir, drives], gir: [gir, 18], putts: [putts, 1], scr: [saves, chances] };
}
function cardStats(card) {
const st = { dd: [0, 0], fir: [0, 0], gir: [0, 0], putts: [0, 1], scr: [0, 0] };
for (const h of card.holes) {
if (h.drv != null) { st.dd[0] += h.drv; st.dd[1]++; }
if (h.fir != null) { st.fir[1]++; if (h.fir) st.fir[0]++; }
st.gir[1]++; if (h.gir) st.gir[0]++;
st.putts[0] += h.putts || 0;
if (h.ud != null) { st.scr[1]++; if (h.ud) st.scr[0]++; }
}
st.dd = st.dd[1] ? [Math.round(st.dd[0] / st.dd[1]), 1] : [0, 0];
return st;
}
function shotSplit(holes, pick) {
const SG = G.SG; if (!SG) return null;
const out = { ott: 0, app: 0, arg: 0, putt: 0 }, n = { ott: 0, app: 0, arg: 0, putt: 0 }; let any = 0;
for (const h of holes) {
if (h.pu) continue; const shots = pick(h); if (!shots) continue;
const one = SG.hole(shots, h.par); if (!one) continue; any++;
for (const k in out) { out[k] += one[k]; n[k] += one.n[k]; }
}
return any >= 12 ? { out, n } : null;
}
function scaleSplit(raw, total, fallback) {
if (!raw) return fallback();
const { out, n } = raw, N = n.ott + n.app + n.arg + n.putt || 1, sum = out.ott + out.app + out.arg + out.putt, gap = total - sum, res = {};
for (const k in out) res[k] = r1(out[k] + gap * n[k] / N);
res.putt = r1(res.putt + r1(total - (res.ott + res.app + res.arg + res.putt)));
return res;
}
const blankStat = () => ({ rds: 0, str: 0, rel: 0, sg: { ott: 0, app: 0, arg: 0, putt: 0 }, dd: [0, 0], fir: [0, 0], gir: [0, 0], putts: [0, 0], scr: [0, 0], ev: 0, cuts: 0, wins: 0, t10: 0, t25: 0, sun: 0, best: null });
const S = {};
S.career = null;
S.relaxQ = () => RELAXQ;
S.ratingsAt = (s, cid, i = Math.min(s.at.s, s.stops.length - 1)) => (s.roster[cid] ? rAt(s, s.roster[cid], i) : null);
S.formAt = (s, cid, i = Math.min(s.at.s, s.stops.length - 1)) => { const A = s.lt && G.Tour.tourAt ? G.Tour.tourAt(whenAt(s, i), careerNow()) : null, f = A && A.form[cid]; return f ? { ...f } : null; };
S.winter = s => {
const c = careerNow(), at = n => (s.lt && n >= s.lt && G.Tour.tourAt ? G.Tour.tourAt({ season: n, week: 0, lt: s.lt }, c) : null), a = at(s.n - 1), b = at(s.n); if (!a || !b) return null;
const top = (A, k) => Object.keys(A.year).sort((x, y) => A.year[x] - A.year[y]).slice(0, k), was = top(a, 10), now = top(b, 10), rv = k => (G.Companion ? Math.round(G.Companion.overall('rival', { season: k, week: 0, lt: s.lt }, c)) : 0);
return { up: now.filter(x => !was.includes(x)), down: was.filter(x => !now.includes(x)), first: now[0] !== was[0] ? now[0] : null, rival: rv(s.n) > rv(s.n - 1) ? rv(s.n) : null };
};
const pros = () => (G.Cast && G.Cast.competitors) || [];
const castNow = s => { if (s.roster) for (const c of pros()) { const p = s.roster[c.id]; if (p && p.kind === 'pro') { p.name = c.name; p.nat = c.from; } } return s; };
S.load = () => { const s = get(KEY.season); return s && s.v === 2 && Array.isArray(s.stops) ? castNow(s) : null; };
S.relaxedNow = () => { const v = get(RELAX); return !!(v && v.on); };
S.setRelaxed = on => set(RELAX, { on: !!on, at: Date.now() });
S.save = s => set(KEY.season, s);
S.past = () => {
const P = get(KEY.past) || [], C = P.length ? S.careers() : {};
for (const x of P) { if (!Array.isArray(x.champion) || x.champion.length !== 1) continue;
const top = Object.keys(C).filter(k => Array.isArray(C[k]) && C[k].some(l => l.s === x.n && l.rank === 1)), c = top.length === 1 && pros().find(q => q.id === top[0]); if (c) x.champion = [c.name]; }
return P;
};
S.careers = () => get(KEY.careers) || {};
S.ladder = () => Object.assign({ points: 1, contend: 0, sundays: 1, sg: 1 }, get(KEY.ladder) || {});
S.active = () => { const s = S.load(); return !!(s && !s.done); };
S.abandon = () => del(KEY.season);
S.reset = () => { for (const k of Object.values(KEY)) del(k); };
S.begin = (me, people = []) => {
const past = S.past(), ros = get(KEY.roster) || { n: 0, extra: {}, cards: null, ever: [], meCard: false };
const n = (ros.n || 0) + 1, id = `s${n}-${Date.now().toString(36)}`;
const roster = {}, lt = !(G.Tour.LIVING && G.Tour.LIVING.on) ? null : ros.lt || (n === 1 ? 1 : n - 1), w0 = { season: n, week: 0, ...(lt ? { lt } : {}) };
for (const c of (G.Cast && G.Cast.competitors) || []) roster[c.id] = { id: c.id, name: c.name, nat: c.from, kind: 'pro', r: ratingsOf(c.id, w0, careerNow()) };
const ovr = cid => avg6(roster[cid].r);
const pros = Object.keys(roster), best = (L, k) => L.slice().sort((a, b) => ovr(b) - ovr(a)).slice(0, k);
const own = [];
for (const p of people) if (p && (p.id === 'friend' || p.id === 'rival') && Array.isArray(p.r) && !roster[p.id]) {
roster[p.id] = { id: p.id, name: p.name, nat: me.nat || null, kind: p.id, r: p.r.slice(0, 6), seed: p.seed || p.id, custom: { look: p.look, hand: p.hand === 'left' ? 'left' : 'right' } };
own.push(p.id);
}
let cards = Array.isArray(ros.cards) ? ros.cards.filter(c => roster[c]) : best(pros, CARDS);
if (cards.length < CARDS) cards = [...cards, ...best(pros.filter(c => !cards.includes(c)), CARDS - cards.length)];
const meCard = !!ros.meCard, qDays = ros.missed ? 1 : 2;
const qField = best(pros.filter(c => !cards.includes(c)), pros.length);
roster.me = { id: 'me', name: me.name, nat: me.nat || null, kind: 'you', r: me.r.slice(), look: true };
const ever = new Set([...(ros.ever || []), ...cards]);
const s = {
v: 2, n, id, started: Date.now(), done: false, roster, cards: meCard ? [...cards, 'me'] : cards, ever: [...ever],
me: { status: meCard ? 'card' : 'q', rookie: !meCard && !(ros.ever || []).includes('me'), again: !!ros.missed, ...(!meCard && (QFIELD.first.retry ? !(ros.ever || []).includes('me') : n === 1 && !ros.missed) ? { first: true } : {}) },
stops: plan(n).map(x => ({ id: x.id, course: x.course, rt: { k: x.k, n: x.n, evk: x.evk, mult: x.mult, ...(x.major ? { major: true } : {}), date: x.date, ground: x.ground, wxm: x.wxm, ...(x.cal ? { cal: x.cal } : {}), ...(x.fill ? { fill: x.fill } : {}) }, days: x.k === 'q' ? qDays : x.days || 2, entrants: null, wx: null, E: null, R: {}, st: {}, sg: {}, groups: {}, done: false, res: null, playoff: null })),
at: { s: 0, d: 0 }, tf: 0, ff: 0, tg: 0, gw: 0, ...(lt ? { lt } : {}), pts: {}, stats: {}, q: null, goals: null, awards: null, log: [],
};
s.stops[0].entrants = [...(meCard ? [] : ['me']), ...own.filter(c => !cards.includes(c)), ...qField];
if (meCard) s.me.skipQ = true;
void past;
if (lt && careerNow()) for (const c of own) roster[c].r = rAt(s, roster[c], 0);
prep(s, 0);
S.save(s); return s;
};
function prep(s, i) {
const st = s.stops[i]; if (st.wx) return;
st.wx = weathers(s.id, st, firstMorning(s, st)); st.E = st.wx.map(w => expect(st.course, w));
}
const routeOf = st => (st.rt ? { ...(st.rt.k === 'q' ? QSTOP(st.course) : EV(st.rt.n, st.course, st.rt.evk, { k: st.rt.k })), ...st.rt, ev: NM(st.rt.evk), doy: doyOf(st.rt.date) } : ROUTE.find(x => x.id === st.id));
const playing = (st, d) => st.entrants.filter(c => !st.st[c] && (d < 2 || !st.cutOut || !st.cutOut.includes(c)));
const meIn = (s, i, d) => { const st = s.stops[i]; return !!(st.entrants && st.entrants.includes('me') && !st.st.me && !(d >= 2 && st.cutOut && st.cutOut.includes('me'))); };
const PARWAS = { 'sandpine': 70 };
const parDay = (st, d) => (st.par && st.par[d] != null ? st.par[d] : PARWAS[st.course] || parOf(st.course));
const before = (st, cid, d) => { let t = 0; for (let k = 0; k < d; k++) { const v = st.R[cid] && st.R[cid][k]; if (v != null) t += v - parDay(st, k); } return t; };
const strokesSoFar = (st, cid) => (st.R[cid] || []).reduce((a, v) => a + (v || 0), 0);
const roundsSoFar = (st, cid) => (st.R[cid] || []).filter(v => v != null).length;
const toParSoFar = (st, cid) => before(st, cid, (st.R[cid] || []).length);
function groupFor(s, i, d) {
const st = s.stops[i];
if (shortQ(st)) {
const key = 'q' + d; if (st.groups[key]) return st.groups[key];
const r = seeded(`${s.id}:${st.id}:group:${d}`), pool = st.entrants.filter(c => c !== 'me' && c !== 'friend' && c !== 'rival');
const mine = (d === lastDay(st) ? ['friend', 'rival'] : ['friend']).filter(c => st.entrants.includes(c) && !st.st[c]);
while (mine.length < 2 && pool.length) mine.push(pool.splice(Math.floor(r() * pool.length), 1)[0]);
return (st.groups[key] = mine);
}
return d === 0 ? satGroup(s, i) : sunGroup(s, i);
}
function satGroup(s, i) {
const st = s.stops[i], rt = routeOf(st); if (st.groups.sat) return st.groups.sat;
const r = seeded(`${s.id}:${st.id}:sat`), live = c => st.entrants.includes(c) && !st.st[c];
const mine = ['friend', 'rival'].filter(c => (WITH[c].includes(rt.n) || WITH[c].includes(rt.k)) && live(c)), recent = new Set();
for (let k = i - 1, n = 0; k >= 1 && n < 2; k--) { const g = s.stops[k].groups && s.stops[k].groups.sat; if (g) { g.forEach(c => recent.add(c)); n++; } }
const pool = st.entrants.filter(c => c !== 'me' && !mine.includes(c) && !st.st[c]), fresh = pool.filter(c => !recent.has(c) || c === 'friend' || c === 'rival');
const from = fresh.length >= 2 - mine.length ? fresh : pool;
while (mine.length < 2 && from.length) mine.push(from.splice(Math.floor(r() * from.length), 1)[0]);
return (st.groups.sat = mine);
}
const threes = L => {
const out = [], n = L.length, twos = n % 3 === 0 ? 0 : n % 3 === 2 ? 1 : 2, nThree = Math.max(0, (n - 2 * twos) / 3); let k = 0;
for (let g = 0; g < nThree; g++, k += 3) out.push(L.slice(k, k + 3));
for (let g = 0; g < twos; g++, k += 2) out.push(L.slice(k, k + 2));
return out.filter(x => x.length);
};
function sunOrder(s, i) {
const st = s.stops[i], r = seeded(`${s.id}:${st.id}:sun`), live = playing(st, 1), tie = new Map(live.map(c => [c, r()]));
const sat = c => (st.R[c] && st.R[c][0] != null ? st.R[c][0] : 999), b9 = c => (st.b9 && st.b9[c] != null ? st.b9[c] : 99);
return live.slice().sort((a, b) => sat(a) - sat(b) || b9(a) - b9(b) || tie.get(a) - tie.get(b));
}
function sunGroup(s, i) {
const st = s.stops[i]; if (st.groups.sun) return st.groups.sun;
const worst = sunOrder(s, i).reverse(), G3 = threes(worst), gi = G3.findIndex(g => g.includes('me'));
st.sun = { pos: worst.length - worst.indexOf('me'), of: worst.length, group: gi + 1, groups: G3.length, last: gi === G3.length - 1 };
return (st.groups.sun = gi < 0 ? [] : G3[gi].filter(c => c !== 'me'));
}
S.sync = (s, LR) => {
if (!s) return null;
stampTour(s);
for (let guard = 0; guard < 40 && !s.done; guard++) {
if (s.me.status === 'playoff') { S.save(s); return { s, need: 'playoff' }; }
const i = s.at.s, d = s.at.d, st = s.stops[i];
if (!st.entrants) entrantsFor(s, i);
prep(s, i);
if (meIn(s, i, d) && st.sim) { foldDay(s, i, d, null); continue; }
if (meIn(s, i, d)) {
if (st.rt && st.rt.fill === 'sim') { S.save(s); return { s, need: 'sim' }; }
const card = LR && findCard(LR, s, i, d);
if (card) { foldDay(s, i, d, card); continue; }
const live = liveCard(LR, s, st, d); if (live) { S.save(s); return { s, need: 'live', live }; }
S.save(s); return { s, need: 'play' };
}
foldDay(s, i, d, null);
}
S.save(s); return { s, need: s.done ? 'done' : 'play' };
};
function findCard(LR, s, i, d) {
const st = s.stops[i];
return LR.history().find(c => c.season && c.season.id === s.id && c.season.stop === st.id && c.season.day === dayId(st, d)) || null;
}
function foldDay(s, i, d, card) {
const st = s.stops[i], rt = routeOf(st), wx = st.wx[d], E = st.E[d], tour = rt.k !== 'q', qs = qOf(s, st);
const full = card && card.sum && card.sum.holes >= 18 && !card.quit;
const board = full && card.field && Array.isArray(card.field.board) ? new Map(card.field.board.map(b => [b[0], b[3]])) : null;
const group = card && Array.isArray(card.group) ? card.group.map(g => g.cid) : [];
if (card && !full) { st.st.me = 'wd'; s.log.push({ t: 'wd', stop: st.id, d }); }
if (card && (d === 0 || (qs && RELAXQ && card.relaxed))) st.relaxed = !!card.relaxed;
if (st.relaxed && card && tour) s.relaxed = true;
const b9 = tour && d === 0 ? (st.b9 = st.b9 || {}) : null, back = (L, f) => L.filter(h => h.no >= 10).reduce((a, h) => a + f(h), 0);
(st.par = st.par || [])[d] = full ? card.holes.reduce((a, h) => a + h.par, 0) : parOf(st.course);
for (const cid of playing(st, d)) {
const p = s.roster[cid], r6 = rAt(s, p, i); let strokes, split = null, stats = null;
if (cid === 'me' && !card) {
const holes = simHoles(s.id, st, d, p, wx, st.simR || r6, null, i < gwOf(s));
strokes = holes.reduce((a, b) => a + b, 0); if (b9) b9.me = holes.slice(9).reduce((a, b) => a + b, 0);
const total = r1(E - strokes), seed = `${s.id}:${st.id}:${d}:me:sg`;
split = sgSplit(seed, st.simR || r6, total); stats = statSim(seed, st.simR || r6, split, st.course);
} else if (cid === 'me') {
strokes = card.holes.reduce((a, h) => a + h.s, 0); if (b9 && full) b9.me = back(card.holes, h => h.s);
const total = r1(E - strokes);
split = scaleSplit(shotSplit(card.holes, h => h.shots), total, () => sgSplit(`${s.id}:${st.id}:${d}:me:sg`, r6, total));
stats = cardStats(card);
st.conf = card.field && card.field.mind && Number.isFinite(card.field.mind.conf) ? card.field.mind.conf : 0;
} else {
const gi = group.indexOf(cid);
if (full && gi >= 0) strokes = card.holes.reduce((a, h) => a + (h.g && h.g[gi] != null ? h.g[gi] : h.par), 0);
else if (board && board.has(cid)) strokes = board.get(cid);
else strokes = simHoles(s.id, st, d, p, wx, r6, qs(cid), i < gwOf(s)).reduce((a, b) => a + b, 0);
if (b9 && full && gi >= 0) b9[cid] = back(card.holes, h => (h.g && h.g[gi] != null ? h.g[gi] : h.par));
const total = r1(E - strokes), seed = `${s.id}:${st.id}:${d}:${cid}:sg`;
split = gi >= 0 && full ? scaleSplit(shotSplit(card.holes, h => (h.gs && h.gs[gi]) || null), total, () => sgSplit(seed, r6, total)) : sgSplit(seed, r6, total);
stats = statSim(seed, r6, split, st.course);
}
(st.R[cid] = st.R[cid] || [null, null, null, null])[d] = strokes;
const sg = (st.sg[cid] = st.sg[cid] || [0, 0, 0, 0]);
['ott', 'app', 'arg', 'putt'].forEach((k, j) => (sg[j] = r1(sg[j] + split[k])));
if (tour) addStats(s, cid, strokes, E, split, stats);
}
const mine = st.R.me && !st.st.me && !st.sim ? st.R.me[d] : null;
if (mine != null) for (const k of ['friend', 'rival']) {
const v = st.R[k] && !st.st[k] ? st.R[k][d] : null; if (v == null) continue;
const h = ((s.vs = s.vs || {})[k] = s.vs[k] || { r: 0, w: 0, l: 0, t: 0 });
h.r++; if (mine < v) h.w++; else if (mine > v) h.l++; else h.t++;
const m = card && card.side && card.side[k]; if (m === 'w' || m === 'l' || m === 't') h['m' + m] = (h['m' + m] || 0) + 1;
}
const last = lastDay(st);
if (tour && d === 0 && last > 0 && st.entrants.includes('me') && !st.st.me) { sunGroup(s, i); s.log.push({ t: 'sat', stop: st.id, n: rt.n, pos: st.sun.pos, of: st.sun.of, group: st.sun.group, groups: st.sun.groups, last: st.sun.last }); }
if (d === last) finishStop(s, i, card);
s.at = d === last ? { s: i + 1, d: 0 } : { s: i, d: d + 1 };
if (s.at.s >= s.stops.length) endSeason(s);
}
function addStats(s, cid, strokes, E, split, stats) {
const t = (s.stats[cid] = s.stats[cid] || blankStat());
t.rds++; t.str += strokes; t.rel = r1(t.rel + strokes - E);
for (const k in t.sg) t.sg[k] = r1(t.sg[k] + split[k]);
for (const k of ['dd', 'fir', 'gir', 'putts', 'scr']) { t[k][0] += stats[k][0]; t[k][1] += stats[k][1]; }
}
function rank(list, score) {
const sorted = list.slice().sort((a, b) => score(a) - score(b));
return sorted.map(c => ({ cid: c, v: score(c), pos: 1 + sorted.filter(x => score(x) < score(c)).length, tied: sorted.filter(x => score(x) === score(c)).length > 1 }));
}
function finishStop(s, i, card) {
const st = s.stops[i], rt = routeOf(st);
const made = st.entrants.filter(c => !st.st[c]);
const rows = rank(made, c => toParSoFar(st, c));
const top = rows.filter(r => r.pos === 1);
if (rt.playoff && top.length > 1) {
const fromCard = card && card.field && card.field.playoff && card.field.playoff.winner;
const cids = top.map(r => r.cid);
const winner = fromCard && cids.includes(fromCard === 'me' ? 'me' : fromCard) ? fromCard : playoff(s, st, cids);
st.playoff = { cids, winner, holes: (card && card.field && card.field.playoff && card.field.playoff.holes) || st.poHoles || 1 };
for (const r of rows) if (r.pos === 1 && r.cid !== winner) { r.pos = 2; r.tied = top.length > 2; }
rows.sort((a, b) => a.pos - b.pos);
const w = rows.find(r => r.cid === winner); w.tied = false;
}
if (rt.mult) {
const counted = {}; for (const r of rows) { const n = rows.filter(x => x.pos === r.pos).length; let sum = 0; for (let k = 0; k < n; k++) sum += ptsAt(r.pos - 1 + k); counted[r.cid] = r1((sum / n) * rt.mult); }
for (const r of rows) { r.pts = counted[r.cid]; s.pts[r.cid] = r1((s.pts[r.cid] || 0) + r.pts); }
if (G.Gear) { s.money = s.money || {}; for (const r of rows) { r.prize = G.Gear.prize(r.pos, rows.filter(x => x.pos === r.pos).length, rt.mult); s.money[r.cid] = (s.money[r.cid] || 0) + r.prize; } }
for (const c of st.entrants) {
const t = (s.stats[c] = s.stats[c] || blankStat()); t.ev++;
const r = rows.find(x => x.cid === c); if (!r) continue;
t.cuts++; { const R = st.R[c]; if (R && R[0] != null && R[1] != null && R[1] < R[0]) t.sun = (t.sun || 0) + 1; } if (r.pos === 1) t.wins++; if (r.pos <= 10) t.t10++; if (r.pos <= 25) t.t25++; if (t.best == null || r.pos < t.best) t.best = r.pos;
}
}
st.res = rows.map(r => ({ cid: r.cid, pos: r.pos, tied: r.tied, tp: r.v, pts: r.pts || 0, ...(r.prize ? { prize: r.prize } : {}) }));
st.done = true;
if (st.entrants.includes('me')) { const m = st.res.find(x => x.cid === 'me'); s.log.push({ t: 'ev', stop: st.id, pos: m ? m.pos : null, tied: m ? m.tied : false, pts: m ? m.pts : 0, prize: (m && m.prize) || 0, st: st.st.me || '', won: !!m && st.res[0].cid === 'me', n: rt.n, major: !!rt.major, last: !!(st.sun && st.sun.last), relaxed: !!st.relaxed, ...(st.sim ? { sim: true } : {}) }); }
if (rt.k === 'q' && !shortQ(st)) {
const cut = rows.length >= QCARDS ? rows[QCARDS - 1].v : Infinity;
s.q = { cards: rows.filter(r => r.v <= cut).map(r => r.cid), medal: rows.filter(r => r.pos === 1).map(r => r.cid) };
if (st.entrants.includes('me')) s.me.status = s.q.cards.includes('me') ? 'card' : 'out';
s.log.push({ t: 'q', me: s.me.status });
} else if (rt.k === 'q') {
const line = rows.length >= QLINE ? rows[QLINE - 1].v : Infinity, mine = ['me', 'friend', 'rival'], pros = rows.filter(r => !mine.includes(r.cid)).slice(0, QCARDS);
const five = pros.length ? pros[pros.length - 1].v : Infinity, others = [...pros, ...rows.filter(r => r.cid !== 'me' && mine.includes(r.cid) && r.v <= five)];
const me = rows.find(r => r.cid === 'me'), rv = rows.find(r => r.cid === 'rival'), miss = me ? Math.max(0, me.v - line) : null;
s.q = { cards: others.map(r => r.cid), medal: rows.filter(r => r.pos === 1).map(r => r.cid), short: true, ...(st.relaxed ? { relaxed: true } : {}),
line: line === Infinity ? null : line, made: rows.filter(r => r.v <= line).map(r => r.cid), miss,
script: me && rv ? (me.v < rv.v ? 'beaten' : rv.pos === 1 ? 'held' : 'open') : null };
const po = card && card.field && card.field.playoff, played = !!(po && Array.isArray(po.cids) && po.cids.includes('me') && po.winner);
if (me) {
if (miss === 0) { s.me.status = 'card'; s.q.cards.push('me'); }
else if (miss <= QBAND && played) {
const won = po.winner === 'me'; s.me.status = won ? 'card' : 'out';
s.q.po = { won, holes: po.holes || 3, with: po.cids.filter(c => c !== 'me') };
if (won) { s.q.cards.push('me'); s.q.made.push('me'); }
} else s.me.status = miss <= QBAND ? 'playoff' : 'out';
}
s.log.push({ t: 'q', me: s.me.status, pos: me ? me.pos : null, tied: me ? me.tied : false, miss, script: s.q.script, po: s.q.po ? s.q.po.won : null });
}
}
function playoff(s, st, cids) {
const r = seeded(`${s.id}:${st.id}:playoff`), wk = s.stops.indexOf(st);
let alive = cids.slice();
for (let h = 1; h <= 9; h++) {
const sc = alive.map(c => [c, 4 + Math.round(gauss(r) * 0.6 + fieldSkill(avg6(rAt(s, s.roster[c], wk))) / 18)]);
const best = Math.min(...sc.map(x => x[1])); alive = sc.filter(x => x[1] === best).map(x => x[0]);
if (alive.length === 1) { st.poHoles = h; return alive[0]; }
}
st.poHoles = 9; return alive[Math.floor(r() * alive.length)];
}
function entrantsFor(s, i) {
const st = s.stops[i];
const qc = (s.q && s.q.cards) || [];
st.entrants = [...new Set([...s.cards, ...qc])];
if (s.me.status !== 'card') st.entrants = st.entrants.filter(c => c !== 'me');
if (st.entrants.includes('me')) for (const c of ['friend', 'rival']) if (s.roster[c] && !st.entrants.includes(c)) st.entrants.push(c);
}
S.standings = s => {
const r = seeded(`${s.id}:order`), tb = {};
const ids = Object.keys(s.stats).filter(c => (s.stats[c].ev || 0) > 0 || s.pts[c]);
for (const c of ids) tb[c] = r();
const sorted = ids.sort((a, b) => (s.pts[b] || 0) - (s.pts[a] || 0) || (s.stats[b].wins - s.stats[a].wins) || ((s.stats[a].best || 99) - (s.stats[b].best || 99)) || tb[a] - tb[b]);
return sorted.map((c, k) => ({ cid: c, rank: 1 + sorted.filter(x => (s.pts[x] || 0) > (s.pts[c] || 0)).length, place: k + 1, pts: s.pts[c] || 0 }));
};
function endSeason(s) {
s.done = true; s.ended = Date.now();
const table = S.standings(s), rankOf = c => { const x = table.find(t => t.cid === c); return x ? x.place : null; };
const winners = s.stops.filter(st => routeOf(st).k !== 'q' && st.res).map(st => st.res[0].cid);
const keep = new Set([...table.slice(0, CARDS).map(t => t.cid), ...winners]);
const ros = get(KEY.roster) || { n: 0, extra: {}, ever: [] };
const extra = {};
const nextCards = [...keep].filter(c => c !== 'me');
set(KEY.roster, { n: s.n, ...(s.lt ? { lt: s.lt } : ros.lt ? { lt: ros.lt } : {}), extra, cards: nextCards, meCard: keep.has('me'), missed: s.me.status === 'out' && !!(s.q && s.q.short), ever: [...new Set([...(ros.ever || []), ...s.ever, ...((s.q && s.q.cards) || [])])] });
s.me.keep = keep.has('me'); s.me.rank = rankOf('me');
s.awards = awards(s, table);
s.goalsEnd = S.goals(s).map(g => ({ fam: g.fam, tier: g.tier, met: g.met }));
if (s.goals) { const L = S.ladder(); for (const g of s.goalsEnd) if (g.met != null) L[g.fam] = clamp(g.tier + (g.met ? 1 : -1), 0, 3); set(KEY.ladder, L); }
const C = S.careers();
for (const c of Object.keys(s.roster)) {
const t = s.stats[c], q = s.stops[0].res && s.stops[0].res.find(x => x.cid === c);
if (!t && !q) continue;
const line = { s: s.n, ev: t ? t.ev : 0, cuts: t ? t.cuts : 0, wins: t ? t.wins : 0, t10: t ? t.t10 : 0, best: t ? t.best : null, pts: s.pts[c] || 0, rank: rankOf(c), rds: t ? t.rds : 0,
avg: t && t.rds ? r1(t.str / t.rds) : null, sg: t && t.rds ? r1((t.sg.ott + t.sg.app + t.sg.arg + t.sg.putt) / t.rds) : null,
q: q ? (q.tied ? 'T' : '') + q.pos : null, card: keep.has(c) ? (s.cards.includes(c) ? 'kept' : 'earned') : s.cards.includes(c) ? 'lost' : (s.q && s.q.cards.includes(c)) ? 'lost' : '—', ...(c === 'me' && s.relaxed ? { relaxed: true } : {}) };
(C[c] = (C[c] || []).filter(x => x.s !== s.n)).push(line);
}
set(KEY.careers, C);
const P = S.past().filter(x => x.id !== s.id);
const nm = c => (s.roster[c] ? s.roster[c].name : c);
P.unshift({ n: s.n, id: s.id, ended: s.ended, ...(s.relaxed ? { relaxed: true } : {}), champion: s.awards.champion.map(nm), me: { rank: s.me.rank, pts: s.pts.me || 0, wins: s.stats.me ? s.stats.me.wins : 0, keep: s.me.keep, status: s.me.status }, evw: s.log.filter(x => x.t === 'ev' && x.won && x.stop !== 'q').map(x => { const t = s.stops.find(y => y.id === x.stop); return t ? routeOf(t).evk : null; }).filter(Boolean),
won: Object.entries(s.awards).filter(([, v]) => Array.isArray(v) ? v.includes('me') : v && v.cid === 'me').map(([k]) => k) });
set(KEY.past, P.slice(0, 50));
s.log.push({ t: 'end', rank: s.me.rank, keep: s.me.keep, kept: { friend: keep.has('friend'), rival: keep.has('rival') }, at: { friend: rankOf('friend'), rival: rankOf('rival') } });
}
const LEAD = [
['sgTot', 'Strokes gained: total', t => (t.sg.ott + t.sg.app + t.sg.arg + t.sg.putt) / t.rds, -1, 2],
['ott', 'Strokes gained: off the tee', t => t.sg.ott / t.rds, -1, 2],
['app', 'Strokes gained: approach', t => t.sg.app / t.rds, -1, 2],
['arg', 'Strokes gained: around the green', t => t.sg.arg / t.rds, -1, 2],
['putt', 'Strokes gained: putting', t => t.sg.putt / t.rds, -1, 2],
['avg', 'Scoring average', t => t.str / t.rds, 1, 2],
['dd', 'Driving distance', t => (t.dd[1] ? t.dd[0] / t.dd[1] : 0), -1, 1],
['gir', 'Greens in regulation', t => (t.gir[1] ? (100 * t.gir[0]) / t.gir[1] : 0), -1, 1],
['fir', 'Fairways hit', t => (t.fir[1] ? (100 * t.fir[0]) / t.fir[1] : 0), -1, 1],
['putts', 'Putts per round', t => t.putts[0] / t.rds, 1, 2],
['scr', 'Scrambling', t => (t.scr[1] ? (100 * t.scr[0]) / t.scr[1] : 0), -1, 1],
];
S.leaders = (s, key, o = {}) => {
const L = LEAD.find(x => x[0] === key); if (!L) return [];
const ids = Object.keys(s.stats).filter(c => s.stats[c].rds > 0);
const most = Math.max(0, ...ids.map(c => s.stats[c].rds)), min = o.min != null ? o.min : s.done ? MINR : Math.max(1, Math.ceil(most * 0.6));
const rows = ids.filter(c => s.stats[c].rds >= min).map(c => ({ cid: c, v: L[2](s.stats[c]), rds: s.stats[c].rds }));
rows.sort((a, b) => (a.v - b.v) * L[3]);
rows.forEach((r, k) => { r.rank = 1 + rows.filter(x => (x.v - r.v) * L[3] < -1e-9).length; r.place = k + 1; });
return rows;
};
S.LEAD = LEAD.map(([k, n, , dir, dp]) => ({ k, n, dir, dp }));
function awards(s, table) {
const st = c => s.stats[c] || blankStat();
const top = (key, minR = MINR) => { const L = S.leaders(s, key, { min: minR }); return L.length ? { cid: L[0].cid, v: L[0].v } : null; };
const tour = table.map(t => t.cid);
const poy = tour.slice().sort((a, b) => st(b).wins - st(a).wins || (s.pts[b] || 0) - (s.pts[a] || 0))[0];
const rookies = tour.filter(c => s.q && s.q.cards.includes(c) && !s.ever.includes(c));
return {
champion: table.length ? [table[0].cid] : [],
poy: poy ? { cid: poy, v: st(poy).wins } : null,
rookie: rookies.length ? { cid: rookies[0], v: s.pts[rookies[0]] || 0 } : null,
medalist: (s.q && s.q.medal) || [],
scoring: top('avg'), sgTot: top('sgTot'), ott: top('ott'), app: top('app'), arg: top('arg'), putt: top('putt'), dd: top('dd'), gir: top('gir'),
};
}
S.AWARDS = [['champion', 'Season Champion', 'The points leader after The Final'], ['poy', 'Player of the Year', 'Most wins, then most points'],
['rookie', 'Rookie of the Year', 'Most points among first-season card holders'], ['medalist', 'Qualifying Medalist', 'The Qualifier\'s winner'],
['scoring', 'Scoring leader', 'Lowest scoring average, 12 rounds or more'], ['sgTot', 'Strokes gained leader', 'Total, per round'],
['ott', 'Off the tee', 'Strokes gained per round'], ['app', 'Approach', 'Strokes gained per round'], ['arg', 'Around the green', 'Strokes gained per round'],
['putt', 'Putting', 'Strokes gained per round'], ['dd', 'Driving distance', 'Yards per drive'], ['gir', 'Greens in regulation', 'Percent of greens']];
const TIERS = ['Easy', 'Medium', 'Hard', 'Challenging'];
const GOALS = {
points: { name: 'The points list', want: ['Keep your card: top 45', 'Finish in the top 30', 'Finish in the top 15', 'Finish in the top 5'], n: [45, 30, 15, 5] },
contend: { name: 'Contend', want: ['A top-ten finish', 'Two top-ten finishes', 'Three top-ten finishes', 'Four top-ten finishes'], n: [1, 2, 3, 4], first: { want: 'Two top-20 finishes', n: 2 } },
sundays: { name: 'Sundays', want: ['Beat your Saturday score three times', 'Beat your Saturday score five times', 'Beat your Saturday score six times', 'Beat your Saturday score seven times'], n: [3, 5, 6, 7] },
sg: { name: 'Strokes gained', want: ['Gain strokes on the field over the season', 'Top 20 in strokes gained', 'Top 10 in strokes gained', 'Top 3 in strokes gained'], n: [0, 20, 10, 3] },
};
S.goals = s => {
const nth = k => `${k}${['th', 'st', 'nd', 'rd'][k % 10 > 3 || [11, 12, 13].includes(k % 100) ? 0 : k % 10]}`;
if (!s || ['q', 'out', 'playoff'].includes(s.me.status)) {
if (!s || s.me.status === 'card') return [];
const line = s.q && !s.q.short ? QCARDS : QLINE, out = s.me.status === 'out'; let pos = null, of = null, days = 0, span = 2;
try { const B = S.board(s, 0), me = B.rows.find(r => r.cid === 'me'); days = B.days || 0; span = daysOf(s.stops[0]); of = B.rows.length || null; if (me && me.pos && days > 0) pos = me.pos; } catch (e) { }
return [{ fam: 'card', tier: null, name: 'Earn your card', want: s.q && !s.q.short ? 'Top five and ties at the Qualifier' : `Top ${QLINE} and ties at the Qualifier`, met: out ? false : null, prog: out ? 'Missed' : s.me.status === 'playoff' ? 'Three holes for the last card' : 'At the Qualifier',
m: { kind: 'place', value: pos, target: line, of, status: out ? 'lost' : 'live', done: Math.min(days, span), span }, short: pos ? `${nth(pos)} · line ${nth(line)}` : 'Decided when you sign' }];
}
if (!s.goals) {
const L = S.ladder(), r = seeded(`${s.id}:goals`), third = r() < 0.5 ? 'sundays' : 'sg';
s.goals = ['points', 'contend', third].map(f => ({ fam: f, tier: L[f], ...(f === 'contend' && L[f] === 0 ? { top: 20 } : {}) })); S.save(s);
}
const t = s.stats.me || blankStat(), table = S.standings(s), place = (table.find(x => x.cid === 'me') || {}).place || null;
const tourStops = s.stops.filter(st => routeOf(st).k !== 'q'), evDone = tourStops.filter(st => st.done).length, evLeft = tourStops.length - evDone;
return s.goals.map(g => {
const D = GOALS[g.fam], n = D.n[g.tier]; let want = D.want[g.tier], met = null, prog = '', m = { kind: 'none' }, short = '';
if (g.fam === 'points') { prog = place ? `${place}${['th', 'st', 'nd', 'rd'][place % 10 > 3 || [11, 12, 13].includes(place % 100) ? 0 : place % 10]} on the list` : 'Not on the list yet'; if (s.done) met = !!place && place <= n; m = { kind: 'place', value: place, target: n, of: table.length || null }; short = place ? `${nth(place)} · line ${nth(n)}` : 'Not on the list yet'; }
if (g.fam === 'contend') {
const top = g.top ? D.first : null, n1 = top ? top.n : n; if (top) want = top.want;
const k = top ? s.stops.filter(st => st.id !== 'q' && (st.res || []).some(x => x.cid === 'me' && x.pos <= g.top)).length : t.t10;
prog = short = `${k} of ${n1}`; m = { kind: 'reach', value: k, target: n1 }; if (k >= n1) met = true; else if (s.done || k + evLeft < n1) met = s.done ? false : null;
}
if (g.fam === 'sundays') { const k = t.sun || 0; prog = short = `${k} of ${n}`; m = { kind: 'reach', value: k, target: n }; if (k >= n) met = true; else if (s.done || k + evLeft < n) met = false; }
if (g.fam === 'sg') {
const tot = t.rds ? (t.sg.ott + t.sg.app + t.sg.arg + t.sg.putt) / t.rds : null;
const L = S.leaders(s, 'sgTot', { min: Math.min(8, Math.max(1, t.rds)) }), me = L.find(x => x.cid === 'me');
prog = tot == null ? 'No tour rounds yet' : g.tier === 0 ? `${tot >= 0 ? '+' : '−'}${Math.abs(tot).toFixed(2)} a round` : me ? `${me.place}${me.place === 1 ? 'st' : me.place === 2 ? 'nd' : me.place === 3 ? 'rd' : 'th'} on the tour` : 'Too few rounds';
if (s.done) met = g.tier === 0 ? tot != null && tot > 0 : !!me && t.rds >= 8 && me.place <= n;
if (g.tier === 0) { m = tot == null ? { kind: 'none' } : { kind: 'par5', value: -Math.round(tot * 10) / 10, target: 0 }; short = tot == null ? 'No tour rounds yet' : `${tot >= 0 ? '+' : '−'}${Math.abs(tot).toFixed(2)} a round`; }
else { m = { kind: 'place', value: me ? me.place : null, target: n, of: L.length || null }; short = me ? `${nth(me.place)} · line ${nth(n)}` : 'Not on the list yet'; }
}
return { fam: g.fam, tier: g.tier, tierName: TIERS[g.tier], name: D.name, want, met, prog, m: { ...m, status: met === true ? 'met' : met === false ? 'lost' : 'live', done: evDone, span: tourStops.length }, short };
});
};
S.stopInfo = (s, i) => { const st = s.stops[i], rt = routeOf(st); return { ...rt, st, i, par: parOf(st.course) }; };
S.board = (s, i) => {
const st = s.stops[i]; if (!st.entrants) return { rows: [], days: 0 };
const days = Math.max(0, ...st.entrants.map(c => roundsSoFar(st, c)));
if (st.done && st.res) {
const rows = st.res.map(r => ({ ...r, rounds: st.R[r.cid], tot: strokesSoFar(st, r.cid), st: '' }));
const out = st.entrants.filter(c => st.st[c]).map(c => ({ cid: c, pos: null, tp: toParSoFar(st, c), rounds: st.R[c] || [], tot: strokesSoFar(st, c), st: st.st[c], pts: 0 }));
out.sort((a, b) => (a.st === b.st ? 0 : a.st === 'mc' ? -1 : 1) || a.tp - b.tp);
return { rows: [...rows, ...out], days, done: true, cutLine: st.cutLine, playoff: st.playoff };
}
const live = st.entrants.filter(c => !st.st[c]), ranked = rank(live, c => toParSoFar(st, c));
const rows = ranked.map(r => ({ cid: r.cid, pos: r.pos, tied: r.tied, tp: r.v, rounds: st.R[r.cid] || [], tot: strokesSoFar(st, r.cid), st: '' }));
const out = st.entrants.filter(c => st.st[c]).map(c => ({ cid: c, pos: null, tp: toParSoFar(st, c), rounds: st.R[c] || [], tot: strokesSoFar(st, c), st: st.st[c] }));
return { rows: [...rows, ...out], days, done: false, cutLine: st.cutLine };
};
S.name = (s, cid) => (s.roster[cid] ? s.roster[cid].name : cid);
S.player = (s, cid) => {
const p = s.roster[cid]; if (!p) return null;
const t = s.stats[cid] || null, table = S.standings(s), row = table.find(x => x.cid === cid);
const evs = s.stops.filter(st => st.entrants && st.entrants.includes(cid) && (st.done || roundsSoFar(st, cid))).map(st => {
const r = st.res && st.res.find(x => x.cid === cid);
return { id: st.id, ev: routeOf(st).ev, course: st.course, rounds: st.R[cid] || [], pos: r ? r.pos : null, tied: r ? r.tied : false, pts: r ? r.pts : 0, st: st.st[cid] || '', done: st.done };
});
return { ...p, stats: t, place: row ? row.place : null, pts: s.pts[cid] || 0, events: evs, card: s.cards.includes(cid) ? 'Card holder' : s.q && s.q.cards.includes(cid) ? 'Qualified' : p.kind === 'hopeful' ? 'Hopeful' : p.custom ? 'Plays where you play' : 'No card', vs: (s.vs && s.vs[cid]) || null, career: (S.careers()[cid] || []).slice().sort((a, b) => b.s - a.s) };
};
S.story = (s, i) => {
if (!s || !Array.isArray(s.stops)) return null;
const at = Number.isInteger(i) ? i : s.at.s, st = s.stops[at], rt = st ? routeOf(st) : {}, kOf = id => { const x = s.stops.find(y => y.id === id); return x ? routeOf(x) : {}; };
const fin = (s.log || []).filter(x => x.t === 'ev' && x.stop !== 'q').map(x => { const r = kOf(x.stop); return { n: x.n != null ? x.n : r.n, pos: x.pos, tied: !!x.tied, ...(x.major || r.major ? { major: true } : {}), ...(r.k === 'f' ? { final: true } : {}), ...(x.sim ? { sim: true } : {}) }; });
const wins = (s.log || []).filter(x => x.t === 'ev' && x.stop !== 'q' && x.won).length;
const before = (get(KEY.past) || []).filter(p => p && p.id !== s.id && p.n < (s.n || 1)).reduce((a, p) => a + ((p.me && p.me.wins) || 0), 0);
const cal = s.stops.reduce((a, x) => Math.max(a, (x.rt && +x.rt.cal) || 0), 0) || 2;
return { n: s.n || 1, wins, careerWins: before + wins, fin, week: rt.k === 'f' ? 'final' : rt.major ? 'major' : null, cal };
};
S.launch = s => {
stampTour(s);
const i = s.at.s, d = s.at.d, st = s.stops[i], rt = routeOf(st); if (!meIn(s, i, d) || st.sim || rt.fill === 'sim') return null;
const grp = groupFor(s, i, d), par = parOf(st.course);
const pre = c => before(st, c, d);
const qs = qOf(s, st), holesOf = c => simHoles(s.id, st, d, s.roster[c], st.wx[d], rAt(s, s.roster[c], i), qs(c), i < gwOf(s));
const lvl = c => (s.lt ? { o: Math.round(avg6(rAt(s, s.roster[c], i)) * 10) / 10 } : {});
const G3 = d > 0 && !shortQ(st) && st.sun ? threes(sunOrder(s, i).reverse()) : null;
const field = playing(st, d).filter(c => c !== 'me' && !grp.includes(c)).map(c => { const p = s.roster[c]; return { cid: c, name: p.name, nat: p.nat, pre: pre(c), ...lvl(c), ...(G3 ? { g: G3.findIndex(x => x.includes(c)) } : {}), holes: holesOf(c) }; });
const last = lastDay(st), sq = shortQ(st);
const want = sq ? Object.fromEntries(grp.filter(c => qs(c)).map(c => [c, pre(c) + holesOf(c).reduce((a, b) => a + b, 0) - par])) : null;
const script = want && Object.keys(want).length ? { want } : null;
if (!sq && d === 0) st.b9 = Object.fromEntries(field.map(f => [f.cid, f.holes.slice(9).reduce((a, b) => a + b, 0)]));
S.save(s);
void par;
const evs = s.log.filter(n => n.t === 'ev' && n.stop !== 'q'), metN = k => s.stops.slice(0, i).filter(x => routeOf(x).k !== 'q' && x.groups && ['sat', 'sun'].some(g => Array.isArray(x.groups[g]) && x.groups[g].includes(k))).length;
const theyWon = (k, q) => s.stops.slice(0, i).some(x => (q || routeOf(x).k !== 'q') && x.done && x.res && x.res[0] && x.res[0].cid === k && x.entrants && x.entrants.includes('me'));
const story = { n: s.n || 1, met: { friend: metN('friend'), rival: metN('rival') }, won: evs.some(n => n.won), theyWon: { rival: theyWon('rival', true), friend: theyWon('friend') }, ...S.story(s, i) };
return {
id: s.id, ...(i >= tgOf(s) ? { pp: 1 } : {}), story, stop: st.id, day: dayId(st, d), n: rt.n, ev: rt.ev, ...(rt.evk ? { evk: rt.evk } : {}), major: !!rt.major, first: (s.stops.slice(0, i).reverse().find(x => x.course === st.course && x.entrants && x.entrants.includes('me')) || {}).id || null, relaxed: d > 0 && st.relaxed != null && !(sq && RELAXQ) ? st.relaxed : S.relaxedNow(), ...(d > 0 && !sq && st.sun ? { sun: st.sun } : {}), wx: st.wx[d], ...(rt.date ? { doy: rt.doy + d, ground: rt.ground, date: rt.date } : {}), ...(calmDay(st, d) ? { wind: CALM } : {}), cut: d === 1 && rt.cut ? rt.cut : sq && d === last ? QLINE : null, playoff: d === last && !!rt.playoff && !sq,
...(sq ? { q: { round: d + 1, of: daysOf(st), line: QLINE, band: QBAND }, cutLabel: 'The cards: top ' + QLINE + ' and ties' } : {}), ...(script ? { script } : {}),
me: { pre: pre('me'), conf: d > 0 ? st.conf || 0 : 0 },
group: grp.map(c => { const p = s.roster[c]; return { cid: c, pre: pre(c), r: rAt(s, p, i), ...(!sq && c !== 'friend' && qs(c) ? { m: Math.round(qs(c).m * 100) / 100 } : {}), ...(p.kind !== 'pro' || !(G.Cast && G.Cast.find(c)) ? { hopeful: { name: p.name, nat: p.nat, seed: p.seed || c } } : {}), ...(p.custom ? { custom: { look: p.custom.look, hand: p.custom.hand } } : {}) }; }),
field,
};
};
S.lastCard = (s, won, how) => {
if (!s || s.me.status !== 'playoff') return s;
s.me.status = won ? 'card' : 'out'; s.q.po = { won: !!won, ...(how || {}) };
if (won && !s.q.cards.includes('me')) { s.q.cards.push('me'); if (!s.q.made.includes('me')) s.q.made.push('me'); }
s.log.push({ t: 'qpo', won: !!won }); S.save(s); return s;
};
S.simulate = (s, LR, r6) => {
if (!s || s.done || s.me.status === 'playoff') return null;
const i = s.at.s, d = s.at.d, st = s.stops[i]; if (!st || d !== 0 || st.sim) return null;
if (!st.entrants) entrantsFor(s, i);
if (!meIn(s, i, d) || routeOf(st).k === 'q') return null;
if (LR && findCard(LR, s, i, d)) return null;
const live = LR && LR.current();
if (live && !live.done && live.sday && live.sday.id === s.id && live.sday.stop === st.id) return null;
st.sim = true; if (Array.isArray(r6) && r6.length === 6 && r6.every(Number.isFinite)) st.simR = r6.slice();
s.log.push({ t: 'sim', stop: st.id, n: routeOf(st).n, fill: !!(st.rt && st.rt.fill) });
return S.sync(s, LR);
};
S.simOf = (s, i = s && s.at.s) => { const st = s && s.stops[i]; return st ? (st.sim ? 'done' : st.rt && st.rt.fill === 'sim' ? 'must' : null) : null; };
S.peek = (s, LR) => { if (!s) return null; DRY = true; try { return S.sync(JSON.parse(JSON.stringify(s)), LR); } catch (e) { return null; } finally { DRY = false; } };
S.sheet = (id, stop, day) => { const s = S.load(); if (!s || s.id !== id) return false; s.sheet = { stop, day, tell: 1 }; return S.save(s); };
S.news = s => { const n = s.log.slice(s.seen || 0); s.seen = s.log.length; S.save(s); return n; };
S.where = s => { const i = Math.min(s.at.s, s.stops.length - 1); return { i, d: s.at.d, day: dayId(s.stops[i], s.at.d), stop: S.stopInfo(s, i) }; };
S.live = (s, LR) => (s && !s.done ? liveCard(LR, s, s.stops[s.at.s], s.at.d) : null);
S.dayId = (s, i, d) => dayId(s.stops[i], d);
S.plan = plan;
S.nextN = () => ((get(KEY.roster) || {}).n || 0) + 1;
S.route = s => (s && Array.isArray(s.stops) ? s.stops.map(routeOf) : plan(S.nextN()));
S.rt = (s, id) => { const st = s && Array.isArray(s.stops) ? s.stops.find(x => x.id === id) : null; return (st ? routeOf(st) : ROUTE.find(x => x.id === id)) || null; };
const MDAYS = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31], dayAt = (date, d) => { let m = date[0], x = date[1] + (d || 0); while (x > MDAYS[m - 1]) { x -= MDAYS[m - 1]; m++; } return [m, x]; };
const MN = m => (G.Names ? G.Names.month(m) : m);
S.dates = rt => { if (!rt || !rt.date) return ''; const [m2, x2] = dayAt(rt.date, 1); return m2 === rt.date[0] ? `${rt.date[1]} and ${x2} ${MN(m2)}` : `${rt.date[1]} ${MN(rt.date[0])} and ${x2} ${MN(m2)}`; };
S.dayOf = (rt, d) => { if (!rt || !rt.date) return ''; const [m, x] = dayAt(rt.date, d); return `${x} ${MN(m)}`; };
S.month = rt => (rt && rt.date && G.Names ? G.Names.month(rt.date[0]) : '');
S.visit = course => {
const s = S.load(), live = s && !s.done, R = S.route(live ? s : null), at = live ? s.at.s : 0;
const rt = R.slice(at).find(x => x.course === course) || R.find(x => x.course === course);
if (!rt) return null;
return rt.date ? { stop: rt.id, date: rt.date, ground: rt.ground, mix: mixOf(rt.wxm, rt.cal) || WXD.map(e => e.slice()) } : { stop: rt.id, ground: 'normal', mix: (WXP[course] || WXD).map(e => e.slice()) };
};
Object.assign(S, { STOPS: plan(1).length, CAL, SLOTS10, PAPER, BLOCKED, QCOURSES, plan, rowOf, overOf });
Object.assign(S, { KEY, ROUTE, SLOTS, GROUND, mixOf, DAYS, DAYN, ROUNDN, POINTS, ptsAt, CARDS, QCARDS, QLINE, QBAND, QFIELD, TFIELD, TNEW, TAD, tfOf, tgOf, gwOf, GALE_WAS, qOf, tOf, daysOf, WITH, MINR, TIERS, GOALS, PARS, parOf, expect, ratingsOf, simHoles, seeded, meIn, toParSoFar });
S.FRIENDUP = FRIENDUP; S.weathers = weathers; S.FIELD_WX = FIELD_WX; Object.assign(S, { WIND, WXW, windCost, windMph, windField, liveCost, LIVE, overOf });
G.Season = S;
})();
