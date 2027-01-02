(function () {
const G = window.G || (window.G = {});
const TIERS = ['easy', 'medium', 'hard', 'challenging'];
const TIER_NAME = { easy: 'Easy', medium: 'Medium', hard: 'Hard', challenging: 'Challenging' };
const L = { TEE: 1, FAIR: 2, FRINGE: 3, GREEN: 4, SAND: 8, OB: 12, WATER: 13 };
const LIE_OF = { water: L.WATER, sand: L.SAND, ob: L.OB };
const APPROACH_MIN = 30, CLOSE_YD = 5;
const RECENT_AVOID = 2, RECENT_KEEP = 6;
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng = seed => { let a = hash(String(seed)) || 1; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
const shuffle = (a, r) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ord = n => { const s = ['th', 'st', 'nd', 'rd'], v = n % 100; return n + (s[(v - 20) % 10] || s[v] || s[0]); };
const plural = (n, one, many) => `${n} ${n === 1 ? one : many || one + 's'}`;
const fmtPar = v => (v === 0 ? 'E' : v > 0 ? `+${v}` : `−${-v}`);
const CATALOG = {
fairways: { title: 'Fairways', kind: 'least', share: true, noun: ['fairway', 'fairways'], tiers: [40, 55, 60, 75],
text: (t, of) => `Hit ${t} of ${of} fairways` },
greens: { title: 'Greens', kind: 'least', noun: ['green', 'greens'], tiers: [8, 10, 13, 16],
text: t => `Hit ${t} greens in regulation` },
putts: { title: 'Putting', kind: 'most', putting: true, noun: ['putt', 'putts'], tiers: [32, 30, 28, 26],
text: t => `${t} putts or fewer` },
threeputt: { title: 'Three-putts', kind: 'most', putting: true, noun: ['three-putt', 'three-putts'], tiers: [3, 2, 1, 0],
text: t => (t === 0 ? 'No three-putts' : `No more than ${plural(t, 'three-putt')}`) },
birdies: { title: 'Birdies', kind: 'least', noun: ['birdie', 'birdies'], tiers: [2, 3, 5, 6],
text: t => (t === 1 ? 'Make a birdie or better' : `Make ${t} birdies or better`) },
bogeys: { title: 'Bogeys', kind: 'most', noun: ['bogey', 'bogeys'], tiers: [6, 5, 3, 2],
text: t => (t === 0 ? 'No bogeys or worse' : `No more than ${plural(t, 'bogey', 'bogeys')} or worse`) },
scramble: { title: 'Scrambling', kind: 'least', noun: ['save', 'saves'], tiers: [3, 4, 6, 7],
text: t => `Save par ${t === 1 ? 'once' : t + ' times'} from off the green` },
sand: { title: 'Bunkers', kind: 'most', noun: ['bunker', 'bunkers'], tiers: [3, 2, 1, 0],
text: t => (t === 0 ? 'Stay out of the bunkers' : `Find ${plural(t, 'bunker')} or fewer`) },
penalty: { title: 'Penalties', kind: 'most', calibratedOnly: true, noun: ['penalty stroke', 'penalty strokes'], tiers: [3, 2, 1, 0],
text: t => (t === 0 ? 'No penalty strokes' : `${plural(t, 'penalty stroke')} or fewer`) },
close: { title: 'Approaches', kind: 'least', noun: ['approach inside 15 ft', 'approaches inside 15 ft'], tiers: [3, 4, 6, 7],
text: t => (t === 1 ? 'Hit an approach inside 15 ft' : `Hit ${t} approaches inside 15 ft`) },
longputt: { title: 'Long putt', kind: 'best', putting: true, tiers: [12, 18, 25, 35],
text: t => `Hole ${t === 11 || t === 18 || String(t)[0] === '8' ? 'an' : 'a'} ${t} ft+ putt` },
par5s: { title: 'Par 5s', kind: 'par5', tiers: [0, -1, -2, -3], needs: c => c.holes.filter(h => h.par === 5).length >= 2,
text: t => (t === 0 ? 'Play the par 5s in even par or better' : `Play the par 5s in ${-t} under or better`) },
position: { title: 'The field', kind: 'place', tiers: [35, 23, 11, 5], needs: (c, o) => !!(o && o.field),
text: t => `Top ${t} on today's scores` },
};
for (const [id, f] of Object.entries(CATALOG)) f.id = id;
const COURSE_TIERS = {
'piedmont': { fairways: [45, 60, 65, 75], greens: [9, 10, 11, 12], putts: [33, 31, 29, 27], birdies: [2, 3, 4, 5], bogeys: [7, 6, 4, 3], scramble: [3, 4, 5, 6], penalty: [3, 2, 1, 0], close: [3, 4, 5, 6], longputt: [15, 20, 25, 35] },
'ironvale': { fairways: [30, 40, 55, 60], greens: [8, 10, 11, 12], putts: [32, 30, 29, 27], birdies: [1, 2, 3, 4], bogeys: [6, 5, 4, 3], scramble: [3, 5, 6, 7], sand: [4, 3, 2, 1], penalty: null, close: [3, 5, 6, 7], longputt: [15, 20, 25, 35], par5s: null },
'whinmouth': { fairways: [65, 70, 80, 85], greens: [15, 16, 17, 18], putts: [36, 34, 32, 30], birdies: [3, 4, 5, 6], bogeys: [5, 3, 2, 1], scramble: [1, 2, 3, 4], sand: null, penalty: null, close: [4, 5, 6, 7], longputt: [15, 20, 30, 40] },
'coastal': { fairways: [45, 55, 60, 65], greens: [10, 11, 12, 14], putts: [29, 28, 26, 25], threeputt: null, birdies: [4, 5, 6, 7], bogeys: [4, 3, 2, 1], penalty: null, close: [3, 5, 6, 7], longputt: [12, 18, 25, 30], par5s: [-2, -3, -4, -5] },
'sandpine': { fairways: [70, 75, 85, 90], greens: [11, 12, 14, 15], putts: [32, 31, 29, 28], threeputt: null, birdies: [2, 3, 4, 5], bogeys: [4, 3, 2, 1], scramble: [3, 4, 5, 6], sand: null, penalty: null, close: [3, 5, 6, 7], longputt: [9, 14, 19, 25], par5s: [-1, -2, -3, -4] },
'saltmarsh': { penalty: [3, 2, 1, 0], fairways: [30, 45, 55, 60], greens: [8, 10, 11, 12], putts: [31, 29, 28, 26], threeputt: null, birdies: [2, 3, 4, 5], bogeys: [6, 5, 4, 3], close: [3, 4, 5, 6], longputt: [12, 18, 25, 30], par5s: [0, -2, -3, -4] },
};
const SCALE_NAME = { greens: 'gir', threeputt: 'threePutts' };
const BETTER = { least: 'more', best: 'more', most: 'fewer', par5: 'fewer' };
function scaled(fam, course) {
const s = course && typeof course === 'object' && course.goals && course.goals.scaling, f = CATALOG[fam];
if (!s || typeof s !== 'object' || s.estimated === true || !f) return undefined;
const x = s[SCALE_NAME[fam] || fam];
if (!x || typeof x !== 'object' || !x.tiers || x.better !== BETTER[f.kind]) return undefined;
const t = TIERS.map(k => x.tiers[k]), has = a => Array.isArray(a) && Number.isFinite(a[0]);
let n = 0; while (n < 4 && has(t[n])) n++;
if (!n || t.slice(n).some(a => a != null)) return undefined;
const top = t[n - 1];
if (Number.isFinite(t[0][1]) && Number.isFinite(top[1]) && (t[0][1] < 60 || top[1] > 30)) return null;
const v = t.slice(0, n).map(a => a[0]), up = x.better === 'more';
for (let i = 1; i < n; i++) if (up ? !(v[i] > v[i - 1]) : !(v[i] < v[i - 1])) return undefined;
while (v.length < 4) v.push(v[n - 1]);
return { v };
}
const driving = holes => holes.filter(h => h.par > 3);
const nDriving = course => (course && typeof course === 'object' && Array.isArray(course.holes) ? driving(course.holes).length : 0) || (course && course.goals && course.goals.scaling && course.goals.scaling.fairwayHoles) || 14;
function tiersFor(fam, course) {
const sc = scaled(fam, course);
if (sc === null) return null;
if (sc) return fam === 'fairways' ? sc.v.map(n => (100 * n) / nDriving(course)) : sc.v;
const o = COURSE_TIERS[course && typeof course === 'object' ? course.id : course];
if (o && Object.prototype.hasOwnProperty.call(o, fam)) return o[fam];
return CATALOG[fam].calibratedOnly ? null : CATALOG[fam].tiers;
}
function targetsFor(fam, course) {
const sc = scaled(fam, course), T = tiersFor(fam, course);
if (!T) return null;
if (fam !== 'fairways') return T.slice();
return sc ? sc.v.slice() : T.map(v => Math.ceil((v / 100) * nDriving(course) - 1e-9));
}
function targetFor(fam, tier, course) {
const target = targetsFor(fam, course)[TIERS.indexOf(tier)];
return fam === 'fairways' ? { target, of: nDriving(course) } : { target };
}
const ladder = {
KEY: 'linkssaga.goals.v1',
parse(raw) {
let o = raw; if (typeof raw === 'string') { try { o = JSON.parse(raw); } catch (e) { o = null; } }
const tier = {}, recent = [];
if (o && typeof o.tier === 'object' && o.tier) for (const [k, v] of Object.entries(o.tier)) if (TIERS.includes(v)) tier[k] = v;
if (o && Array.isArray(o.recent)) for (const r of o.recent) if (Array.isArray(r) && Array.isArray(r[1])) recent.push([String(r[0]), r[1].map(String)]);
return { v: 1, tier, recent: recent.slice(0, RECENT_KEEP) };
},
tierOf: (l, id) => (l && l.tier && TIERS.includes(l.tier[id]) ? l.tier[id] : 'medium'),
step(l, results, roundId) {
const L0 = ladder.parse(l), out = { v: 1, tier: { ...L0.tier }, recent: L0.recent.slice() };
for (const r of results || []) {
if (r.met == null) continue;
const i = TIERS.indexOf(ladder.tierOf(L0, r.id));
out.tier[r.id] = TIERS[Math.max(0, Math.min(TIERS.length - 1, i + (r.met ? 1 : -1)))];
}
if (roundId != null) { out.recent = out.recent.filter(x => x[0] !== String(roundId)); out.recent.unshift([String(roundId), (results || []).map(r => r.id)]); out.recent = out.recent.slice(0, RECENT_KEEP); }
return out;
},
moves(before, after, picks) {
return (picks || []).map(p => {
const from = ladder.tierOf(before, p.id), to = ladder.tierOf(after, p.id);
const text = from === to ? `${p.title}: stays ${TIER_NAME[to]}` : `${p.title}: ${TIER_NAME[to]} next time`;
return { id: p.id, title: p.title, from, to, text };
});
},
};
function subjects(p, course, T) {
const all = course.holes.map(h => h.no), of = a => a.slice().sort((x, y) => x - y).join(','), line = (w, a, n) => `${w}|${of(a)}|${n}`;
if (p) {
const m = { par5s: ['total', course.holes.filter(h => h.par === 5).map(h => h.no)], fairways: ['fairway', course.holes.filter(h => h.par > 3).map(h => h.no)], greens: ['gir', all],
birdies: ['birdie', all], penalty: ['pen', all], threeputt: ['threeputt', all], bogeys: ['over', all] }[p.family];
return m && p.target != null ? [line(m[0], m[1], p.target)] : [];
}
const H = T.holes === 'all' || !T.holes ? all : T.holes, out = [];
if (T.totalOverPar != null) out.push(line('total', H, T.totalOverPar));
if (T.teeShot === 'fairway') out.push(line('fairway', H, T.minHit || H.length));
if (T.gir) out.push(line('gir', H, T.gir));
if (T.birdies) out.push(line('birdie', H, T.birdies));
if (T.noPenalty) out.push(line('pen', H, 0));
if (T.maxThreePutts != null) out.push(line('threeputt', H, T.maxThreePutts));
if (T.maxOverPar === 0) out.push(line('over', H, 0));
return out;
}
function pick(roundId, course, lad, recent, opts) {
const r = rng('goals:' + roundId), L0 = ladder.parse(lad), rec = (recent || L0.recent || []).slice(0, RECENT_AVOID);
const used = new Set(rec.flatMap(x => x[1] || []));
const fams = Object.values(CATALOG).filter(f => (!f.needs || f.needs(course, opts)) && tiersFor(f.id, course));
const order = shuffle(fams, r).sort((a, b) => used.has(a.id) - used.has(b.id));
const picks = [];
const add = f => {
const tier = ladder.tierOf(L0, f.id), t = targetFor(f.id, tier, course);
picks.push({ id: f.id, family: f.id, course: null, tier, ...t, title: f.title, text: f.text(t.target, t.of) });
};
const tierOfG = g => g.tiers[ladder.tierOf(L0, `${course.id}:${g.id}`)] || g.tiers.medium;
const cg = course.goals && Array.isArray(course.goals.goals) ? course.goals.goals.filter(g => g && g.id && g.tiers && usable(tierOfG(g), course.goals)) : [];
const nGeneral = cg.length ? 2 : 3;
for (const f of order) {
if (picks.length >= nGeneral) break;
if (f.putting && picks.some(p => CATALOG[p.family].putting)) continue;
add(f);
}
if (cg.length) {
const ids = cg.map(g => `${course.id}:${g.id}`);
const co = shuffle(cg.map((g, i) => ({ g, id: ids[i] })), r).sort((a, b) => used.has(a.id) - used.has(b.id));
const { g, id } = co[0], tier = ladder.tierOf(L0, id), T = tierOfG(g);
const key = s => String(s).trim().toLowerCase(), words = key(T.text || describe(T, course.goals, course)), about = subjects(null, course, T);
const same = q => key(q.text) === words || subjects(q, course).some(x => about.includes(x)), twin = picks.findIndex(same);
if (twin >= 0) {
const gone = picks.splice(twin, 1)[0].family;
for (const f of order) {
if (picks.length >= nGeneral) break;
if (f.id === gone || picks.some(q => q.family === f.id) || (f.putting && picks.some(q => CATALOG[q.family].putting))) continue;
add(f); if (same(picks[picks.length - 1])) picks.pop();
}
}
picks.push({ id, family: null, course: course.id, goal: g.id, tier, target: null, title: g.title || g.id, blurb: g.blurb || '', text: T.text || describe(T, course.goals, course) });
}
return picks;
}
function holeStats(evs, par, rec) {
const h = { par, s: 0, holed: false, pu: false, fir: null, gir: false, putts: 0, pen: 0, sand: 0, ud: null, lp: null, close: 0, tee: null, rests: [] };
evs.forEach((x, k) => {
if (x.l0 === L.GREEN) h.putts++;
if (x.pen) h.pen++;
if (x.l0 === L.SAND) h.sand++;
const after = x.n + (x.pen ? 1 : 0);
if (!h.gir && (x.l1 === L.GREEN || x.l1 === 0) && after <= par - 2) h.gir = true;
if (!x.putt && x.l0 !== L.GREEN && x.d0 >= APPROACH_MIN && (x.l1 === 0 || (x.l1 === L.GREEN && x.d1 != null && x.d1 <= CLOSE_YD))) h.close = 1;
if (x.l1 === 0) { h.holed = true; if (x.l0 === L.GREEN) h.lp = Math.round(x.d0 * 3); }
h.s = after;
if (k === 0) h.tee = x.pen || x.off ? -1 : x.l1;
h.rests.push([x.at ? +x.at[0] : null, x.at ? +x.at[1] : null, x.l1]);
});
if (par > 3 && evs.length) h.fir = [L.FAIR, L.FRINGE, L.GREEN, 0].includes(evs[0].l1) && !evs[0].pen && !evs[0].off;
if (rec) {
for (const k of ['putts', 'pen', 'sand', 'gir', 'fir', 'lp']) if (rec[k] !== undefined) h[k] = rec[k];
h.s = rec.s; h.pu = !!rec.pu; h.holed = !rec.pu; h.ud = rec.ud ?? (!h.gir && !h.pu ? h.s <= par : null);
} else if (h.holed) h.ud = !h.gir ? h.s <= par : null;
return h;
}
const done = h => h && (h.holed || h.pu);
function start(picks, course, opts) {
const holes = {}; for (const h of course.holes) holes[h.no] = h.par;
const order = (opts && opts.order) || course.holes.map(h => h.no);
return { v: 1, course: course.id, picks: picks.map(p => ({ ...p })), par: holes, order, holes: {}, cur: null, said: picks.map(() => null), goals: course.goals ? { features: course.goals.features || {}, goals: course.goals.goals || [] } : null };
}
function refill(state, roundId, course, lad) {
const out = []; if (!state || !Array.isArray(state.picks) || !course || !view(state).left.length) return out;
const cg = course.goals && Array.isArray(course.goals.goals) ? course.goals.goals.filter(g => g && g.id && g.tiers) : [], had = state.goals || {}, L1 = ladder.parse(lad), row = (g, id) => { const tier = ladder.tierOf(L1, id), T = g.tiers[tier] || g.tiers.medium; return usable(T, course.goals) && { id, family: null, course: course.id, goal: g.id, tier, target: null, title: g.title || g.id, blurb: g.blurb || '', text: T.text || describe(T, course.goals, course) }; };
const sig = (g, F) => g && JSON.stringify([g.tiers, Object.values(g.tiers).flatMap(T => (T && T.avoid) || []).map(k => (F || {})[k])]), today = { features: (course.goals && course.goals.features) || {}, goals: cg };
if (cg.length) state.picks.forEach((p, i) => {
if (p.family || !p.goal || evaluate(state)[i].status === 'met') return;
const g = cg.find(x => x.id === p.goal); if (g && sig(g, today.features) === sig((had.goals || []).find(x => x && x.id === p.goal), had.features)) return;
const L = (g ? [g] : shuffle(cg, rng('goals:' + roundId + ':' + p.id))).map(x => row(x, `${course.id}:${x.id}`)).filter(Boolean), rank = q => ['live', 'met', 'lost'].indexOf(evaluate({ ...state, goals: today, picks: [q] })[0].status);
const best = L.sort((a, b) => rank(a) - rank(b))[0]; if (!best) return;
state.picks[i] = g ? { ...best, tier: p.tier, text: (g.tiers[p.tier] || g.tiers.medium).text || best.text } : best; state.goals = today; if (state.said) state.said[i] = null; if (state.on) state.on[i] = null; out.push(i);
});
state.picks.forEach((p, i) => {
if (!p.family || !CATALOG[p.family] || tiersFor(p.family, course) || evaluate(state)[i].status === 'met') return;
const L0 = ladder.parse(lad), have = new Set(state.picks.map(q => q.family)), putting = state.picks.some((q, k) => k !== i && q.family && CATALOG[q.family] && CATALOG[q.family].putting);
const fams = Object.values(CATALOG).filter(f => f.kind !== 'place' && !have.has(f.id) && !(f.putting && putting) && (!f.needs || f.needs(course)) && tiersFor(f.id, course));
const as = f => { const tier = ladder.tierOf(L0, f.id), t = targetFor(f.id, tier, course); return { id: f.id, family: f.id, course: null, tier, ...t, title: f.title, text: f.text(t.target, t.of) }; };
const rank = q => ['live', 'met', 'lost'].indexOf(evaluate({ ...state, picks: [q] })[0].status);
const best = shuffle(fams, rng('goals:' + roundId + ':' + p.family)).map(as).sort((a, b) => rank(a) - rank(b))[0]; if (!best) return;
state.picks[i] = best; if (state.said) state.said[i] = null; if (state.on) state.on[i] = null; out.push(i);
});
return out;
}
const changes = (state, before, no) => {
const now = evaluate(state), out = [];
now.forEach((g, i) => {
if ((g.status === 'met' || g.status === 'lost') && before[i].status !== g.status && state.said[i] !== g.status) {
state.said[i] = g.status; (state.on = state.on || state.picks.map(() => null))[i] = no;
out.push({ i, id: g.id, status: g.status, text: `${g.status === 'met' ? 'Goal met' : 'Goal out of reach'}: ${state.picks[i].text}` });
}
});
return out;
};
function track(state, ev) {
const before = evaluate(state);
if (!state.cur || state.cur.hole !== ev.hole) state.cur = { hole: ev.hole, evs: [] };
state.cur.evs.push({ n: ev.n, putt: !!ev.putt, l0: ev.l0, l1: ev.l1, d0: +ev.d0 || 0, d1: ev.d1 == null ? null : +ev.d1, at: ev.at || null, pen: ev.pen ? 1 : 0, ...(ev.off ? { off: 1 } : {}) });
return changes(state, before, ev.hole);
}
function hole(state, rec) {
const before = evaluate(state), no = rec.no, par = rec.par || state.par[no];
const evs = state.cur && state.cur.hole === no ? state.cur.evs : [];
const h = holeStats(evs, par, rec);
state.holes[no] = { no, par, s: h.s, holed: !h.pu, pu: h.pu, fir: h.fir, gir: h.gir, putts: h.putts, pen: h.pen, sand: h.sand, ud: h.ud, lp: h.lp, close: h.close, tee: h.tee, rests: h.rests };
state.cur = null;
return changes(state, before, no);
}
function onCard(state, card) {
if (!state || !Array.isArray(card)) return state;
const holes = {};
for (const rec of card) {
if (!rec || rec.s == null || !state.par[rec.no]) continue;
const par = rec.par || state.par[rec.no], pu = !!rec.pu, was = state.holes[rec.no];
const h = was ? { ...was } : { no: rec.no, par, s: rec.s, holed: !pu, pu, fir: null, gir: false, putts: 0, pen: 0, sand: 0, ud: null, lp: null, close: 0, tee: null, rests: [] };
for (const k of ['putts', 'pen', 'sand', 'gir', 'fir', 'lp']) if (rec[k] !== undefined) h[k] = rec[k];
h.s = rec.s; h.pu = pu; h.holed = !pu; h.ud = rec.ud ?? (!h.gir && !pu ? h.s <= par : null);
holes[rec.no] = h;
}
return { ...state, holes, cur: null };
}
function view(state) {
const fin = state.order.filter(no => state.holes[no]).map(no => state.holes[no]);
let cur = null;
if (state.cur && !state.holes[state.cur.hole] && state.cur.evs.length) cur = { no: state.cur.hole, ...holeStats(state.cur.evs, state.par[state.cur.hole]) };
const left = state.order.filter(no => !state.holes[no]);
return { fin, cur, left };
}
function evaluate(state, opts) {
const final = !!(opts && opts.final), V = view(state);
return state.picks.map((p, i) => {
const r = p.family ? general(p, V, state, opts) : courseGoal(p, V, state);
const M = meterData(p, r), strip = { done: V.fin.length, span: state.order.length };
let status = r.status;
if (r.untracked) return { id: p.id, family: p.family, course: p.course, tier: p.tier, target: p.target, of: p.of, value: null, status: 'live', met: null, line: p.text, progress: r.progress, m: { kind: 'none', status: 'live', ...strip }, short: 'Not tracked' };
if (final && status === 'live') status = r.ok ? 'met' : 'missed';
if (final && status === 'lost') status = 'missed';
return { id: p.id, family: p.family, course: p.course, tier: p.tier, target: p.target, of: p.of, value: r.value, status, met: status === 'met' ? true : status === 'missed' || status === 'lost' ? false : null, line: p.text, progress: r.progress, m: { ...M.m, status, ...strip }, short: M.short };
});
}
const MKIND = { least: 'reach', most: 'limit', best: 'best', par5: 'par5', place: 'place' };
function meterData(p, r) {
if (!p.family && r.cnt) { const t = r.cnt.t, v = Math.min(r.cnt.v, t); return { m: { kind: 'reach', value: v, target: t }, short: `${v} of ${plural(t, r.cnt.w)}` }; }
if (!p.family) return { m: { kind: 'reach', value: r.nFin || 0, target: r.nAll || 1 }, short: `${r.nFin || 0} of ${plural(r.nAll || 1, 'hole')}` };
const kind = MKIND[CATALOG[p.family].kind], v = r.value, t = p.target;
const short = kind === 'reach' ? `${v} of ${t}` : kind === 'limit' ? (v > t ? `Over: ${v}, limit ${t}` : t === 0 ? 'None' : `${v} of ${t}`) : kind === 'best' ? (v ? `${v} ft · need ${t}` : `Need ${t} ft`)
: kind === 'par5' ? (Number.isFinite(v) ? `${fmtPar(v)} · need ${fmtPar(t)}` : `Need ${fmtPar(t)}`) : v != null ? `${ord(v)} · line ${ord(t)}` : 'Decided when you sign';
return { m: { kind, value: v, target: t, ...(kind === 'place' ? { of: r.of || null } : {}) }, short };
}
function general(p, V, state, opts) {
const f = CATALOG[p.family], t = p.target, all = V.cur ? [...V.fin, V.cur] : V.fin;
const sum = fn => all.reduce((a, h) => a + fn(h), 0);
const nLeft = V.left.length, holesLeft = plural(nLeft, 'hole') + ' left';
if (f.kind === 'least') {
let value, room;
if (p.family === 'fairways') {
value = sum(h => (h.fir ? 1 : 0));
room = V.left.filter(no => state.par[no] > 3).length - (V.cur && V.cur.fir !== null ? 1 : 0);
} else {
const per = { greens: h => (h.gir ? 1 : 0), birdies: h => (done(h) && !h.pu && h.s <= h.par - 1 ? 1 : 0), scramble: h => (h.ud ? 1 : 0), close: h => h.close }[p.family];
value = sum(per);
room = nLeft - (V.cur && per(V.cur) ? 1 : 0);
}
if (value >= t) return { value, status: 'met', ok: true, progress: `Done: ${f.noun ? plural(value, f.noun[0], f.noun[1]) : value}` };
if (value + Math.max(0, room) < t) return { value, status: 'lost', ok: false, progress: `${value} of ${t}: out of reach` };
return { value, status: 'live', ok: false, progress: `${value} of ${t} · ${holesLeft}` };
}
if (f.kind === 'most') {
const per = { putts: h => h.putts, threeputt: h => (h.putts >= 3 ? 1 : 0), sand: h => h.sand, penalty: h => h.pen,
bogeys: h => (done(h) ? (h.s >= h.par + 1 ? 1 : 0) : h.s >= h.par ? 1 : 0) }[p.family];
const value = sum(per), nn = f.noun ? plural(value, f.noun[0], f.noun[1]) : String(value);
if (value > t) return { value, status: 'lost', ok: false, progress: `${nn}: over the limit of ${t}` };
if (!nLeft && !V.cur) return { value, status: 'met', ok: true, progress: `${nn}` };
return { value, status: 'live', ok: true, progress: `${nn} · ${holesLeft}` };
}
if (f.kind === 'best') {
const value = Math.max(0, ...all.map(h => (done(h) || h.holed ? h.lp || 0 : 0)));
if (value >= t) return { value, status: 'met', ok: true, progress: `Done: holed from ${value} ft` };
if (!nLeft) return { value, status: 'lost', ok: false, progress: value ? `Longest holed: ${value} ft` : 'No long putt' };
return { value, status: 'live', ok: false, progress: `${value ? `Longest so far ${value} ft` : 'Not yet'} · ${holesLeft}` };
}
if (f.kind === 'par5') {
const p5 = h => h.par === 5, fin5 = V.fin.filter(p5), cur5 = V.cur && V.cur.par === 5 ? V.cur : null;
const value = fin5.reduce((a, h) => a + h.s - h.par, 0) + (cur5 && cur5.holed ? cur5.s - 5 : 0);
const toPlay = V.left.filter(no => state.par[no] === 5).length - (cur5 && cur5.holed ? 1 : 0);
const lb = value + (cur5 && !cur5.holed ? cur5.s + 1 - 5 : 0) - 3 * (toPlay - (cur5 && !cur5.holed ? 1 : 0));
if (!toPlay) return value <= t ? { value, status: 'met', ok: true, progress: `${fmtPar(value)} on the par 5s` } : { value, status: 'lost', ok: false, progress: `${fmtPar(value)} on the par 5s` };
if (lb > t) return { value, status: 'lost', ok: false, progress: `${fmtPar(value)} on the par 5s: out of reach` };
return { value, status: 'live', ok: value <= t, progress: `${fmtPar(value)} on the par 5s · ${plural(toPlay, 'to play', 'to play')}` };
}
const F = opts && opts.field;
if (!F || !Array.isArray(F.board)) return { value: null, status: 'live', ok: false, progress: 'Decided when you sign' };
const me = F.board.find(b => b[0] === 'me'), value = me ? 1 + F.board.filter(b => b[0] !== 'me' && b[2] < me[2]).length : null;
const ok = value != null && value <= t;
return { value, of: F.board.length, status: nLeft || V.cur ? 'live' : ok ? 'met' : 'lost', ok, progress: value != null ? `${ord(value)} on today's scores` : 'Decided when you sign' };
}
function inside(pt, f) {
if (!pt || pt[0] == null) return false;
if (Array.isArray(f.poly) && f.poly.length >= 3) {
let c = false; const P = f.poly;
for (let i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > pt[1]) !== (P[j][1] > pt[1]) && pt[0] < ((P[j][0] - P[i][0]) * (pt[1] - P[i][1])) / (P[j][1] - P[i][1]) + P[i][0]) c = !c;
return c;
}
return Array.isArray(f.at) && Math.hypot(pt[0] - f.at[0], pt[1] - f.at[1]) <= (f.r || 0);
}
const PRED = ['maxOverPar', 'totalOverPar', 'avoid', 'avoidLie', 'teeShot', 'noPenalty', 'birdies', 'gir', 'maxThreePutts'];
const MOD = ['holes', 'text', 'maxCount', 'minHit'];
function usable(T, gj) {
if (!T || typeof T !== 'object') return false;
const keys = Object.keys(T);
if (!keys.some(k => PRED.includes(k)) || keys.some(k => !PRED.includes(k) && !MOD.includes(k))) return false;
if (T.avoid && (!Array.isArray(T.avoid) || !T.avoid.length || !T.avoid.every(id => gj && gj.features && gj.features[id] && (Array.isArray(gj.features[id].poly) || Array.isArray(gj.features[id].at))))) return false;
if (T.avoidLie && !LIE_OF[T.avoidLie]) return false;
if (T.teeShot && T.teeShot !== 'green' && T.teeShot !== 'fairway') return false;
return true;
}
const SCORE = { '-3': 'an albatross', '-2': 'an eagle', '-1': 'a birdie', 0: 'par', 1: 'bogey', 2: 'double bogey', 3: 'triple bogey' };
const andList = a => (a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`);
function placeOf(holes, course) {
if (!holes) return null;
const h = holes.slice().sort((x, y) => x - y), run = h.every((n, i) => !i || n === h[i - 1] + 1);
if (h.length === 1) return `The ${ord(h[0])}`;
const all = course && Array.isArray(course.holes) ? course.holes : null, big = all ? all.filter(x => x.par > 3).map(x => x.no).sort((x, y) => x - y) : [];
if (big.length >= 3 && big.length < all.length && big.length === h.length && big.every((n, i) => n === h[i])) return all.some(x => x.par > 4) ? 'The par 4s and 5s' : 'The par 4s';
if (run && h.length === 9 && h[0] === 1) return 'The front nine';
if (run && h.length === 9 && h[0] === 10) return 'The back nine';
if (run && h.length >= 3) return `Holes ${h[0]} to ${h[h.length - 1]}`;
if (h.length >= 12 && h[h.length - 1] <= 18) { const not = []; for (let i = 1; i <= 18; i++) if (!h.includes(i)) not.push(String(i)); return `All holes but ${andList(not)}`; }
return `Holes ${andList(holes.map(String))}`;
}
function describe(T, gj, course) {
if (T.text) return T.text;
const holes = T.holes === 'all' || !T.holes ? null : T.holes, one = !!holes && holes.length === 1, n = holes ? holes.length : 18;
const bits = [];
if (T.maxOverPar != null) {
const k = T.maxOverPar, name = SCORE[k] || fmtPar(k);
bits.push(k <= 0 ? `${name} or better${one ? '' : ' on each'}` : `no worse than ${name}${one ? '' : ' on any'}`);
}
if (T.totalOverPar != null) bits.push(`${T.totalOverPar === 0 ? 'even par' : fmtPar(T.totalOverPar)} or better${holes ? (one ? '' : ' in total') : ' for the round'}`);
if (T.teeShot) {
const k = T.minHit || n;
bits.push(one ? `the tee shot on the ${T.teeShot}` : k >= n && holes ? `every tee shot on the ${T.teeShot}` : k === 1 ? `a tee shot on the ${T.teeShot}` : `${k} tee shots on the ${T.teeShot}`);
}
if (T.birdies) bits.push(T.birdies === 1 ? 'a birdie' : `${T.birdies} birdies`);
if (T.gir) bits.push(one ? 'the green in regulation' : holes && T.gir >= n ? 'every green in regulation' : T.gir === 1 ? 'a green in regulation' : `${T.gir} greens in regulation`);
if (T.maxThreePutts != null) bits.push(T.maxThreePutts === 0 ? 'no three-putts' : `no more than ${plural(T.maxThreePutts, 'three-putt')}`);
if (T.avoid) bits.push(`stay out of ${andList([...new Set(T.avoid.map(id => (gj && gj.features && gj.features[id] && gj.features[id].name) || id.replace(/-/g, ' ')))])}`);
if (T.avoidLie) bits.push(T.maxCount ? `${T.avoidLie === 'ob' ? 'out of bounds' : T.avoidLie} no more than ${T.maxCount === 1 ? 'once' : T.maxCount + ' times'}` : `no ${T.avoidLie === 'ob' ? 'out of bounds' : T.avoidLie}`);
if (T.noPenalty) bits.push('no penalty strokes');
if (!bits.length) return 'Play it well';
const place = placeOf(holes, course), s = bits.join(', ');
return place ? `${place}: ${s}` : s[0].toUpperCase() + s.slice(1);
}
function courseGoal(p, V, state) {
const gj = state.goals || {}, g = (gj.goals || []).find(x => x.id === p.goal), T = (g && g.tiers && (g.tiers[p.tier] || g.tiers.medium)) || {};
if (!usable(T, gj)) return { value: null, status: 'live', ok: false, untracked: true, progress: 'Not tracked' };
const listed = T.holes === 'all' || !T.holes ? state.order.slice() : T.holes.filter(no => state.par[no]);
const got = no => (state.holes[no] ? { ...state.holes[no], fin: true } : V.cur && V.cur.no === no ? { ...V.cur, fin: false } : null);
const H = listed.map(got), finAll = H.every(h => h && h.fin);
const res = [], cnt = [];
if (T.maxOverPar != null) res.push(H.some(h => h && (h.fin ? h.s - h.par > T.maxOverPar : !h.holed && h.s >= h.par + T.maxOverPar)) ? 'fail' : finAll ? 'ok' : 'pending');
if (T.totalOverPar != null) {
const sumFin = H.reduce((a, h) => a + (h && h.fin ? h.s - h.par : 0), 0), cur = H.find(h => h && !h.fin);
const best = sumFin + (cur ? (cur.holed ? cur.s - cur.par : cur.s + 1 - cur.par) : 0) + listed.reduce((a, no, k) => a + (H[k] ? 0 : 1 - state.par[no]), 0);
res.push(best > T.totalOverPar ? 'fail' : finAll ? 'ok' : 'pending');
}
if (T.avoid) {
const feats = T.avoid.map(id => gj.features && gj.features[id]).filter(Boolean);
const hit = feats.some(f => { const h = got(f.hole); return h && h.rests.some(pt => inside(pt, f)); });
res.push(hit ? 'fail' : feats.every(f => state.holes[f.hole]) ? 'ok' : 'pending');
}
if (T.avoidLie) {
const lie = LIE_OF[T.avoidLie], n = H.reduce((a, h) => a + (h ? h.rests.filter(r => r[2] === lie).length : 0), 0);
res.push(n > (T.maxCount || 0) ? 'fail' : finAll ? 'ok' : 'pending');
}
if (T.teeShot) {
const good = h => h.tee != null && (T.teeShot === 'green' ? h.tee === L.GREEN || h.tee === 0 : [L.FAIR, L.FRINGE, L.GREEN, 0].includes(h.tee));
const need = T.minHit || listed.length, decided = H.filter(h => h && h.tee != null), hits = decided.filter(good).length;
res.push(hits >= need ? 'ok' : decided.length - hits > listed.length - need ? 'fail' : 'pending'); cnt.push({ v: hits, t: need, w: T.teeShot === 'green' ? 'green' : 'fairway' });
}
if (T.noPenalty) res.push(H.some(h => h && h.pen) ? 'fail' : finAll ? 'ok' : 'pending');
if (T.birdies) {
const b = H.filter(h => h && h.fin && !h.pu && h.s <= h.par - 1).length, open = H.filter(h => !h || !h.fin).length;
res.push(b >= T.birdies ? 'ok' : b + open < T.birdies ? 'fail' : 'pending'); cnt.push({ v: b, t: T.birdies, w: 'birdie' });
}
if (T.gir) {
const hits = H.filter(h => h && h.gir).length, open = H.filter((h, k) => !h || (!h.fin && !h.gir && h.s < state.par[listed[k]] - 2)).length;
res.push(hits >= T.gir ? 'ok' : hits + open < T.gir ? 'fail' : 'pending'); cnt.push({ v: hits, t: T.gir, w: 'green' });
}
if (T.maxThreePutts != null) {
const n = H.filter(h => h && h.putts >= 3).length;
res.push(n > T.maxThreePutts ? 'fail' : finAll ? 'ok' : 'pending');
}
const status = res.includes('fail') ? 'lost' : res.every(x => x === 'ok') ? 'met' : 'live';
const nFin = H.filter(h => h && h.fin).length;
const progress = status === 'met' ? 'Done' : status === 'lost' ? 'Out of reach' : listed.length === 1 ? (nFin ? 'Done' : H[0] ? `On the ${ord(listed[0])}` : `The ${ord(listed[0])} is still to come`) : `${nFin} of ${listed.length} holes played`;
return { value: status === 'met' ? 1 : 0, status, ok: status !== 'lost' && !res.includes('fail'), progress, nFin, nAll: listed.length, res, cnts: cnt, H, listed, ...(res.length === 1 && cnt.length === 1 && listed.length > 1 ? { cnt: cnt[0] } : {}) };
}
const tierOfPick = (p, gj) => { const g = ((gj && gj.goals) || []).find(x => x && x.id === p.goal); return (g && g.tiers && (g.tiers[p.tier] || g.tiers.medium)) || null; };
const ruleOf = T => (T ? JSON.stringify(Object.keys(T).filter(k => k !== 'text').sort().map(k => [k, T[k]])) : '');
function say(p, gj, then) {
if (p.family === 'fairways') return `Hit ${plural(p.target, 'fairway')}`;
if (p.family) return p.text;
const T = tierOfPick(p, gj), T0 = then ? tierOfPick(p, then) : T;
return T && T.text && ruleOf(T) === ruleOf(T0) ? T.text : p.text;
}
const atBest = h => `${HOLE_NAME[h.s + 1 - h.par] || `${h.s + 1 - h.par} over`} at best`;
const overWords = v => (v === 0 ? 'even par' : v > 0 ? `${v} over` : `${-v} under`);
const times = n => (n === 1 ? '' : n === 2 ? ' twice' : ` ${n} times`);
const HOLE_NAME = { '-1': 'birdie', 0: 'par', 1: 'bogey', 2: 'double bogey', 3: 'triple bogey' };
const LIE_SAY = { water: 'in the water', sand: 'in the sand', ob: 'out of bounds' };
function upTo(state, at) {
const k = state.order.indexOf(at); if (at == null || k < 0) return state;
const in_ = new Set(state.order.slice(0, k + 1)), holes = {};
for (const no of Object.keys(state.holes)) if (in_.has(+no)) holes[no] = state.holes[no];
return { ...state, holes, cur: state.cur && in_.has(state.cur.hole) ? state.cur : null };
}
const starts = (state, holes, opts) => {
const first = state.order.find(no => holes.includes(no));
if (first == null || first === state.order[0] || holes.some(no => state.holes[no] || (state.cur && state.cur.hole === no && state.cur.evs.length))) return '';
return opts && opts.at === first ? 'Starts on this hole' : `Starts on hole ${first}`;
};
function tell(state, i, status, opts) {
const p = state.picks[i], at = state.on ? state.on[i] : null, over = status === 'lost' || status === 'missed', S0 = over ? upTo(state, at) : state, V = view(S0);
const missed = why => ({ red: at ? `Missed on ${at}` : 'Missed', text: why || '' }), when = at ? `Done on ${at}` : 'Done';
if (p.family) {
const f = CATALOG[p.family], t = p.target, r = general(p, V, S0, opts), v = r.value;
if (f.kind === 'least') { const n = Math.min(v, t), k = t > 1 ? { k: 'got', v: n, t } : { v: n, t }; return over ? missed(`${n} of ${t}`) : { ...k, text: status === 'met' ? when : `${n} of ${t}` }; }
if (f.kind === 'most') return over ? missed(v === 1 ? (p.family === 'sand' ? 'in the sand' : f.noun[0]) : plural(v, f.noun[0], f.noun[1])) : status === 'met' ? { text: 'Done', v, t } : t ? { k: 'use', v, t, text: `${v} of ${t} used` } : null;
if (f.kind === 'best') return over ? missed(v ? `longest ${v} ft` : 'no long putt') : { v: v || 0, text: status === 'met' ? `${when} · ${v} ft` : v ? `Longest ${v} ft` : 'None yet' };
if (f.kind === 'par5') {
const h5 = state.order.filter(no => state.par[no] === 5), left = h5.filter(no => !S0.holes[no]).length, wait = starts(S0, h5, opts);
return over ? missed(overWords(v)) : status === 'met' ? { text: when, sum: v } : wait ? { text: wait } : { sum: v, text: `Now ${fmtPar(v)}${left ? ` · ${left} to play` : ''}` };
}
return over ? missed(v ? ord(v) : '') : { v, text: status === 'met' ? `Done${v ? ` · ${ord(v)}` : ''}` : 'Decided when you sign' };
}
const gj = state.goals || {}, T = tierOfPick(p, gj) || {}, r = courseGoal(p, V, S0);
if (r.untracked) return { text: 'Not tracked' };
const keys = ['maxOverPar', 'totalOverPar', 'avoid', 'avoidLie', 'teeShot', 'noPenalty', 'birdies', 'gir', 'maxThreePutts'].filter(k => (k === 'maxOverPar' || k === 'totalOverPar' || k === 'maxThreePutts' ? T[k] != null : T[k]));
const { H, listed } = r, fin = H.filter(h => h && h.fin), sum = fin.reduce((a, h) => a + h.s - h.par, 0), one = listed.length === 1;
const counts = r.cnts.map(c => ({ ...c, v: Math.min(c.v, c.t) })), limit = T.maxCount || T.maxThreePutts || 0;
const lies = T.avoidLie ? H.reduce((a, h) => a + (h ? h.rests.filter(x => x[2] === LIE_OF[T.avoidLie]).length : 0), 0) : 0, threes = H.filter(h => h && h.putts >= 3).length;
if (over) {
const failed = keys.filter((k, j) => r.res[j] === 'fail'), k = ['avoidLie', 'noPenalty', 'avoid', 'maxThreePutts', 'maxOverPar', 'totalOverPar', 'teeShot', 'gir', 'birdies'].find(x => failed.includes(x)) || (T.totalOverPar != null ? 'totalOverPar' : ''), h = at ? H[listed.indexOf(at)] : null;
if (k === 'avoidLie') return missed(LIE_SAY[T.avoidLie] + times(lies));
if (k === 'noPenalty') { const l = h && ['water', 'ob'].find(x => h.rests.some(q => q[2] === LIE_OF[x])); return missed(l ? LIE_SAY[l] : 'penalty stroke'); }
if (k === 'avoid') { const f = T.avoid.map(id => gj.features[id]).find(x => { const q = H[listed.indexOf(x.hole)] || S0.holes[x.hole]; return q && q.rests.some(pt => inside(pt, x)); }); return missed(f ? `${/ road$/.test(f.name) ? 'on' : 'in'} ${f.name}` : ''); }
if (k === 'maxThreePutts') return missed(threes > 1 ? `${threes} three-putts` : 'three-putt');
if (k === 'maxOverPar') return missed(!h ? '' : h.fin ? (h.pu ? 'picked up' : HOLE_NAME[h.s - h.par] || `${h.s - h.par} over`) : atBest(h));
if (k === 'totalOverPar') return missed(h && !h.fin ? (one ? atBest(h) : fin.length === listed.length - 1 ? `${overWords(sum + h.s + 1 - h.par)} at best` : `already ${overWords(sum + h.s + 1 - h.par)}`) : one && h ? HOLE_NAME[h.s - h.par] || overWords(sum) : overWords(sum));
const c = counts[['teeShot', 'birdies', 'gir'].filter(x => T[x]).indexOf(k)];
return missed(!c ? '' : c.t === 1 ? `no ${c.w}` : keys.length > 1 ? `${c.v} of ${plural(c.t, c.w)}` : `${c.v} of ${c.t}`);
}
const solo = counts.length === 1 && counts[0].t > 1 && T.totalOverPar == null ? { k: 'got', v: counts[0].v, t: counts[0].t } : null;
if (status === 'met') return { ...solo, text: counts.length || T.totalOverPar != null || one ? when : 'Done', sum };
const wait = starts(S0, listed, opts); if (wait) return { text: wait };
if (one) return H[0] ? { text: 'On this hole', v: counts.reduce((a, c) => a + c.v, 0) } : opts && opts.at === listed[0] ? { text: 'Starts on this hole' } : { text: `Starts on hole ${listed[0]}` };
const open = counts.filter(c => c.v < c.t), used = T.maxCount ? lies : T.maxThreePutts ? threes : 0, use = limit ? (T.maxCount ? `${used} of ${limit} ${LIE_SAY[T.avoidLie]}` : `${used} of ${plural(limit, 'three-putt')}`) : '';
const left = listed.length - fin.length, score = T.totalOverPar != null;
const base = { v: counts.reduce((a, c) => a + c.v, 0) + used, sum: score ? sum : null };
if (open.length === 1 && !score && !used) { const c = open[0]; return c.t > 1 ? { k: 'got', v: c.v, t: c.t, text: `${c.v} of ${c.t}` + (counts.length > 1 ? ` ${c.w}s` : '') } : { ...base, text: `No ${c.w} yet` }; }
const bits = open.map(c => (c.t > 1 ? `${c.v} of ${plural(c.t, c.w)}` : `no ${c.w} yet`));
if (score) bits.push(`now ${fmtPar(sum)}${open.length || used ? '' : ` · ${left} to play`}`);
if (limit && (used || !bits.length)) { if (!bits.length && T.maxOverPar == null) return { ...base, k: 'use', v: used, t: limit, text: `${used} of ${limit} used` }; if (used) bits.push(use); }
if (bits.length) { const x = bits.join(' · '); return { ...base, text: x[0].toUpperCase() + x.slice(1) }; }
if (T.maxOverPar != null) return { ...base, k: 'got', v: fin.length, t: listed.length, text: `${fin.length} of ${listed.length} holes` };
return null;
}
const GPIX = { live: 'M3 0h5v1H3zM2 1h1v1H2zM8 1h1v1H8zM1 2h1v1H1zM9 2h1v1H9zM0 3h1v5H0zM10 3h1v5h-1zM1 8h1v1H1zM9 8h1v1H9zM2 9h1v1H2zM8 9h1v1H8zM3 10h5v1H3z', met: 'M9 1h2v2H9zM8 3h2v2H8zM6 5h2v2H6zM0 5h2v2H0zM1 6h2v2H1zM5 7h2v1H5zM2 7h4v2H2zM3 9h2v1H3z', lost: 'M0 1h3v2H0zM8 1h3v2H8zM2 3h3v2H2zM6 3h3v2H6zM4 5h3v1H4zM2 6h3v2H2zM6 6h3v2H6zM0 8h3v2H0zM8 8h3v2H8z' };
const esc = x => String(x).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
function row(o) {
const s = o.status === 'met' ? 'met' : o.status === 'lost' || o.status === 'missed' ? 'lost' : 'live', n = o.now;
const box = n && n.k && n.t ? (n.t <= 14 ? `<span class="gbx">${Array.from({ length: n.t }, (_, k) => `<u${k < n.v ? ' class="on"' : ''}></u>`).join('')}</span>` : `<span class="gbr"><u style="width:${pc(n.v / n.t)}"></u></span>`) : '';
const under = o.bare || !n || !(n.red || n.text || box) ? '' : `<span class="gc${n.k === 'use' ? ' use' : ''}">${box}<span>${n.red ? `<b>${esc(n.red)}</b>${n.text ? ` · ${esc(n.text)}` : ''}` : esc(n.text || '')}</span></span>`;
return `<li class="g1 g-${s}${o.fresh ? ' new' : ''}">${o.bare ? '' : `<svg class="gk" viewBox="0 0 11 11" role="img" aria-label="${s === 'met' ? 'Done' : s === 'lost' ? 'Missed' : 'Still open'}"><path d="${GPIX[s]}"/></svg>`}<span class="gs${String(o.say).length > 76 ? ' lg xl' : String(o.say).length > 60 ? ' lg' : ''}">${esc(o.say)}</span>${under}</li>`;
}
const ROW_CSS = 'li.g1.g1{display:grid;grid-template-columns:auto minmax(0,1fr);gap:.12em .6em;align-items:start;text-align:left}li.g1 .gk{width:11px;height:11px;margin-top:.28em;fill:#b3bda6;shape-rendering:crispEdges}li.g1 .gs{grid-column:2;line-height:1.3;text-wrap:pretty}li.g1 .gs.lg{font-size:max(12px,.87em)}li.g1 .gs.xl{font-size:max(12px,.8em)}'
+ 'li.g1 .gc{grid-column:2;display:flex;align-items:center;flex-wrap:wrap;gap:.1em .6em;line-height:1.3}li.g1 .gc b{font-weight:400;color:#e58a76}'
+ 'li.g1 .gbx{display:flex;gap:2px}li.g1 .gbx u{display:block;width:8px;height:8px;box-sizing:border-box;border:1px solid #6d7a63}li.g1 .gbx u.on{background:#f2c14e;border-color:#f2c14e}'
+ 'li.g1 .gbr{width:96px;height:8px;box-sizing:border-box;border:1px solid #6d7a63}li.g1 .gbr u{display:block;height:100%;background:#f2c14e}li.g1 .use .gbx u.on{background:#d98a3d;border-color:#d98a3d}li.g1 .use .gbr u{background:#d98a3d}'
+ 'li.g1.g-met .gk{fill:#f2c14e}li.g1.g-met .gc{color:#f2c14e}li.g1.g-lost .gk{fill:#e58a76}li.g1.g-lost .gs,li.g1.g-lost .gc{color:#98a38d}';
function record(results, picks, before, after, state, opts) {
const words = i => (state ? { say: say(picks[i], opts && opts.goals, state.goals), ...(state.on && state.on[i] ? { on: state.on[i] } : {}), now: tell(state, i, results[i].status, opts) } : {});
const ids = picks.map(p => p.id), pickT = L0 => Object.fromEntries(ids.map(id => [id, ladder.tierOf(L0, id)]));
return { v: 1, picks: results.map((r, i) => ({ id: r.id, family: r.family, course: r.course, tier: r.tier, target: r.target, ...(r.of != null ? { of: r.of } : {}), value: r.value, met: r.met === true, title: picks[i].title, text: picks[i].text, ...(r.m ? { m: { kind: r.m.kind, value: r.m.value, target: r.m.target, ...(r.m.of != null ? { of: r.m.of } : {}) }, short: r.short } : {}), ...words(i) })), ladder: { before: pickT(before), after: pickT(after) } };
}
const pc = v => `${Math.round(Math.max(0, Math.min(1, v)) * 1000) / 10}%`;
function meter(m) {
if (!m || !m.kind) return '';
const st = m.status === 'met' ? 'met' : m.status === 'lost' || m.status === 'missed' ? 'lost' : 'live', v = Number.isFinite(m.value) ? m.value : null, t = Number.isFinite(m.target) ? m.target : 0;
const pips = (n, on) => `<div class="pp">${Array.from({ length: n }, (_, k) => `<u${k < on ? ' class="on"' : ''}></u>`).join('')}</div>`;
const bar = (fill, notch, mark, zone) => `<div class="br">${zone != null ? `<u class="zn" style="left:${pc(zone)}"></u>` : ''}${fill != null ? `<u class="fl" style="width:${pc(fill)}"></u>` : ''}${notch != null ? `<s style="left:${pc(notch)}"></s>` : ''}${mark != null ? `<em style="left:${pc(Math.max(0.015, Math.min(0.985, mark)))}"></em>` : ''}</div>`;
let body, over = false, inside = false;
if (m.kind === 'reach') body = t <= 10 ? pips(Math.max(1, t), Math.min(v || 0, t)) : bar((v || 0) / t);
else if (m.kind === 'limit') { over = v > t; body = (t <= 10 ? pips(Math.max(1, t), over ? 0 : t === 0 ? 1 : t - v) : bar(over ? 0 : (t - v) / t)) + (over ? '<strong class="ov">Over</strong>' : ''); }
else if (m.kind === 'best') { const S = Math.max(t, v || 0) * 1.2 || 1; body = bar((v || 0) / S, t / S); }
else if (m.kind === 'par5') { const w = v == null ? t : v, lo = Math.max(t + 3, w + 1), hi = Math.min(t - 2, w - 1), x = k => (lo - k) / (lo - hi); inside = v != null && v <= t; body = bar(null, x(t), v == null ? null : x(v), x(t)); }
else if (m.kind === 'place') { const N = Math.max(m.of || 50, t + 1, v || 0), x = k => (N - k) / (N - 1); inside = !!v && v <= t; body = bar(null, x(t), v ? x(v) : null, v ? x(t) : null); }
else body = bar(null);
const strip = m.span ? `<div class="sp"><u style="width:${pc((m.done || 0) / m.span)}"></u></div>` : '';
return `<div class="gmt k-${m.kind} s-${st}${over ? ' over' : ''}${inside ? ' in' : ''}" aria-hidden="true"><div class="bd">${body}</div>${strip}</div>`;
}
const tierMark = tier => { const k = typeof tier === 'number' ? tier : TIERS.indexOf(tier); if (!(k >= 0 && k < 4)) return ''; return `<em class="gtd" role="img" aria-label="${TIER_NAME[TIERS[k]]}: tier ${k + 1} of 4">${[0, 1, 2, 3].map(i => `<u${i <= k ? ' class="on"' : ''}></u>`).join('')}</em>`; };
const CSS = '.gmt{display:flex;flex-direction:column;gap:2px;flex:1 1 auto;min-width:0}.gmt u,.gmt s,.gmt em{display:block;text-decoration:none;font-style:normal}'
+ '.gmt .bd{display:flex;align-items:center;gap:6px;min-height:10px}'
+ '.gmt .pp{display:flex;gap:2px}.gmt .pp u{width:8px;height:8px;box-sizing:border-box;border:1px solid rgba(255,240,192,.6);background:rgba(255,240,192,.14);transition:background-color .15s}'
+ '.gmt .pp u.on{background:#f2c14e;border-color:#f2c14e}'
+ '.gmt .br{position:relative;flex:1 1 auto;min-width:48px;height:8px;box-sizing:border-box;border:1px solid rgba(255,240,192,.6);background:rgba(255,240,192,.14)}'
+ '.gmt .br .fl{position:absolute;left:0;top:0;bottom:0;background:#f2c14e;transition:width .15s}.gmt .br .zn{position:absolute;right:0;top:0;bottom:0;background:rgba(242,193,78,.3)}'
+ '.gmt .br s{position:absolute;top:-3px;bottom:-3px;width:2px;margin-left:-1px;background:#fff0c0}'
+ '.gmt .br em{position:absolute;top:-2px;width:6px;height:10px;margin-left:-3px;background:#fff0c0;box-shadow:0 0 0 1px rgba(0,0,0,.45);transition:left .15s}.gmt.in .br em{background:#f2c14e}'
+ '.gmt .sp{height:2px;background:rgba(255,240,192,.14)}.gmt .sp u{height:2px;background:rgba(255,240,192,.62);transition:width .15s}'
+ '.gmt.s-met .pp u.on,.gmt.s-met .br .fl,.gmt.s-met .br em{background:#9bd89b;border-color:#9bd89b}.gmt.s-met .br .zn{background:rgba(155,216,155,.3)}'
+ '.gmt.s-lost .pp u,.gmt.s-lost .br{border-color:#e58a76}.gmt.s-lost .pp u.on,.gmt.s-lost .br .fl,.gmt.s-lost .br em{background:#e58a76;border-color:#e58a76}.gmt.s-lost .br .zn{background:rgba(229,138,118,.18)}'
+ '.gmt.k-none .br{opacity:.4}.gmt .ov{font-weight:400;font-size:.86em;line-height:1;color:#e58a76;text-transform:uppercase;letter-spacing:.06em}'
+ '.gtd{display:inline-flex;gap:3px;align-items:center;vertical-align:middle;flex:none;font-style:normal;padding:0 2px}'
+ '.gtd u{display:block;width:5px;height:5px;box-sizing:border-box;border:1px solid rgba(242,193,78,.8);transform:rotate(45deg);text-decoration:none}.gtd u.on{background:#f2c14e}' + ROW_CSS;
G.Goals = { v: 1, TIERS, TIER_NAME, CATALOG, COURSE_TIERS, tiersFor, targetsFor, usable, pick, start, refill, track, hole, onCard, subjects, evaluate, record, ladder, holeStats, describe, say, tell, row, meter, tierMark, CSS };
})();
