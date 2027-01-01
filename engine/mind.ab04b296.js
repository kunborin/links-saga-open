(function () {
const G = window.G || (window.G = {});
const CAP = 3, R8 = v => Math.round(v * 8) / 8, clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const capV = v => clamp(R8(v), -CAP, CAP);
const M = { eagle: 2, birdie: 0.75, holeout: 1, longputt: 0.5, save: 0.5, bogey: -0.5, lipout: -0.5, double: -1, threeputt: -1, penalty: -1, drift: 0.5 };
const LONG_FT = 20, LIP_FT = 6, PRESS_K = 1.5, WINDY = 15, LONG_YDS = 175, PF_TOP = 2, PF_HIT = 0.25;
const TRAITS = [
{ id: 'closer', name: 'Closer', strength: 'Calmer on the last three holes and in a playoff.', flaw: 'Shakier on the first three holes.' },
{ id: 'frontrunner', name: 'Front-runner', strength: 'Calmer in the lead, or sharing it.', flaw: 'Shakier when 4 or more shots back.' },
{ id: 'grinder', name: 'Grinder', strength: 'Bad holes hurt half as much.', flaw: 'Good holes help half as much.' },
{ id: 'streaky', name: 'Streaky', strength: 'Good holes help a lot more.', flaw: 'Bad holes hurt a lot more.' },
{ id: 'bighitter', name: "Big hitter's nerve", strength: 'Tee shots and long approaches feel no pressure.', flaw: 'Shakier on pressure putts inside 6 ft.' },
{ id: 'softhands', name: 'Soft hands', strength: 'Calmer on every chip and putt.', flaw: 'Shakier full swings in rain or strong wind.' },
{ id: 'weatherproof', name: 'Weatherproof', strength: 'Calmer in rain, fog or strong wind.', flaw: 'Shakier on still days.' },
{ id: 'bigstage', name: 'Big stage', strength: 'Calmer on Sunday’s back nine and in a playoff.', flaw: 'Shakier on Saturday’s front nine and in practice.' },
{ id: 'shortmemory', name: 'Short memory', strength: 'Bad holes are forgotten twice as fast.', flaw: 'So are the good ones.' },
{ id: 'perfectionist', name: 'Perfectionist', strength: 'Calmer with every fairway and green hit.', flaw: 'Shakier with every green missed.' },
];
const TRAIT = Object.fromEntries(TRAITS.map(t => [t.id, t]));
const OPPOSITES = [['grinder', 'streaky']];
const opposed = (a, b) => OPPOSITES.some(([x, y]) => (a === x && b === y) || (a === y && b === x));
const valid = t => Array.isArray(t) && t.length === 2 && TRAIT[t[0]] && TRAIT[t[1]] && t[0] !== t[1] && !opposed(t[0], t[1]) ? true : false;
const CADDIE = {
moira: { text: 'A three-putt costs ½ step, not 1.', threeputt: -0.5 },
hamish: { text: '+½ step in wind over 15 mph or rain.', weather: 0.5 },
priya: { text: 'On pressure shots bad nerves count 1.25×, not 1.5×.', press: 1.25 },
callum: { text: 'Birdies lift an extra ½ step.', birdie: 0.5 },
dougie: { text: 'After a double or a penalty, ½ step back at the next tee.', settle: 0.5 },
agnes: { text: 'Composure never falls below Uneasy.', floor: -1.5 },
kwame: { text: '+½ step for the up-and-down after a missed green.', scramble: 0.5 },
mei: { text: '+½ step on the tee of a hole you have parred here before.', known: 0.5 },
rab: { text: 'A bogey after a missed fairway costs no composure.', rough: true },
isla: { text: 'Starts every round ½ step up.', start: 0.5 },
tomasz: { text: '+½ step on the last three holes.', late: 0.5 },
eilidh: { text: 'Drifts you back to Steady twice as fast after a bad hole.', calm: 1 },
};
const GALE = -1;
const GREY = 0.5;
const GREY_PRESS = 1.35, GREY_PRESS_AT = 20;
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const PAIRS = []; for (let a = 0; a < TRAITS.length; a++) for (let b = a + 1; b < TRAITS.length; b++) if (!opposed(TRAITS[a].id, TRAITS[b].id)) PAIRS.push([TRAITS[a].id, TRAITS[b].id]);
const proTraits = id => { const h = hash('mind:' + String(id)), p = PAIRS[h % PAIRS.length]; return (h >>> 16) & 1 ? [p[1], p[0]] : p.slice(); };
const fkOf = steps => 1 - 0.25 * clamp(Math.round(+steps || 0), 0, 3);
function make(traits, fk, caddie, extra) {
const conf = clamp(+(extra.conf || 0), -0.5, 0.5), base = capV((CADDIE[caddie] && CADDIE[caddie].base || 0) + (extra.grey ? GREY : 0) + (extra.gale ? GALE : 0) + conf);
const c = capV(base + (CADDIE[caddie] && CADDIE[caddie].start || 0));
const C = CADDIE[caddie] || {};
return { v: 1, c, base, traits, fk, caddie: CADDIE[caddie] ? caddie : null, conf, grey: !!extra.grey, fresh: 0, tp: 0, pens: 0,
...(extra.press ? { pk: extra.press } : {}), ...(C.known && Array.isArray(extra.known) ? { known: extra.known.filter(Number.isFinite) } : {}) };
}
function start(grow, opts) {
const g = grow && typeof grow === 'object' ? grow : {}, o = opts || {};
const traits = valid(g.traits) ? g.traits.slice() : [], fk = {};
for (const t of traits) fk[t] = fkOf(g.flaw && g.flaw[t]);
const c = g.coach, cid = c && String(c.id || '').replace(/^coach-/, '');
const grey = !!(cid === 'grey' && c.rounds != null && +c.rounds >= 10);
const press = cid === 'grey' && c.rounds != null && +c.rounds >= GREY_PRESS_AT ? GREY_PRESS : 0;
return make(traits, fk, g.caddie, { conf: o.conf, grey, press, known: g.known, gale: o.gale });
}
function startPro(id, opts) {
const traits = proTraits(id), fk = {}; for (const t of traits) fk[t] = 1;
return make(traits, fk, null, { conf: (opts || {}).conf, gale: (opts || {}).gale });
}
const has = (S, t) => S.traits.includes(t);
const flaw = (S, t) => (S.fk && S.fk[t] != null ? S.fk[t] : 1);
const cad = S => CADDIE[S.caddie] || {};
const floorV = (S, v) => { const f = cad(S).floor; return f != null && v < f ? f : v; };
const upK = S => (has(S, 'streaky') ? 1.5 : 1) * (has(S, 'grinder') ? 1 - 0.5 * flaw(S, 'grinder') : 1);
const downK = S => (has(S, 'grinder') ? 0.5 : 1) * (has(S, 'streaky') ? 1 + 0.5 * flaw(S, 'streaky') : 1);
function move(S, d) {
const c0 = S.c; S.c = floorV(S, capV(S.c + d)); const got = S.c - c0; S.fresh = R8(S.fresh + got); return got;
}
function at(S, kind, ctx) {
const x = ctx || {};
switch (kind) {
case 'holeout': return move(S, M.holeout);
case 'longputt': return x.ft == null || x.ft >= LONG_FT ? move(S, M.longputt) : 0;
case 'lipout': return x.ft == null || x.ft < LIP_FT ? move(S, M.lipout * downK(S)) : 0;
case 'threeputt': if (S.tp) return 0; S.tp = 1; return move(S, (cad(S).threeputt != null ? cad(S).threeputt : M.threeputt) * downK(S));
case 'penalty': S.pens = (S.pens || 0) + 1; return move(S, M.penalty * downK(S));
case 'fairway': case 'gir': {
if (!has(S, 'perfectionist') || S.c >= PF_TOP) return 0;
return move(S, Math.min(PF_HIT, PF_TOP - S.c));
}
case 'girmiss': return has(S, 'perfectionist') ? move(S, -0.5 * flaw(S, 'perfectionist')) : 0;
}
return 0;
}
function result(S, rec) {
const d = rec.score - rec.par, C = cad(S); let m = 0;
if (d <= -2) m = M.eagle * upK(S) + (C.birdie || 0);
else if (d === -1) m = M.birdie * upK(S) + (C.birdie || 0);
else if (d === 0) m = rec.gir === false ? M.save : 0;
else if (d === 1) m = C.rough && rec.fir === false ? 0 : M.bogey * downK(S);
else m = M.double * downK(S);
if (rec.gir === false && d <= 0 && C.scramble) m += C.scramble;
return m;
}
function hole(S, rec) {
const c0 = S.c, r = rec || {};
const before = R8(S.c - S.fresh);
const dev = before - S.base, C = cad(S);
let k = M.drift * (S.relaxed && dev < 0 ? 2 : 1);
if (dev < 0) k *= 1 + (has(S, 'shortmemory') ? 1 : 0) + (C.calm || 0);
else if (dev > 0 && has(S, 'shortmemory')) k *= 1 + flaw(S, 'shortmemory');
const drifted = dev > 0 ? Math.max(0, dev - k) : Math.min(0, dev + k);
let c = S.base + drifted + S.fresh + result(S, r);
if (C.settle && (r.score - r.par >= 2 || (r.pen || S.pens) > 0) && c < S.base) c = Math.min(S.base, c + C.settle);
S.c = floorV(S, capV(c)); S.fresh = 0; S.tp = 0; S.pens = 0;
return S.c - c0;
}
const MOMENT = Object.freeze({
playoff: Object.freeze({ label: 'Playoff', tier: 'red' }),
lead: Object.freeze({ label: 'For the lead', tier: 'red' }),
close: Object.freeze({ label: 'Close finish', tier: 'red' }),
qline: Object.freeze({ label: 'Qualifier line', tier: 'red' }),
carry: Object.freeze({ label: 'Carry over water', tier: 'amber' }),
best: Object.freeze({ label: 'Your best here', tier: 'amber' }),
first: Object.freeze({ label: 'First tee', tier: 'amber' }),
});
const MOMENTS = Object.freeze(Object.keys(MOMENT));
function pressure(x) {
if (!x) return false;
if (x.pressure != null) return x.pressure === true ? true : x.pressure ? String(x.pressure) : false;
const last3 = x.n >= 9 && x.i >= x.n - 3;
if (x.playoff) return 'playoff';
if (x.margin != null && x.kind === 'putt' && x.lastGreen && x.leadPutt) return 'lead';
if (x.margin != null && x.final && last3 && Math.abs(x.margin) <= 2) return 'close';
if (x.qline != null && x.final && last3 && Math.abs(x.qline) <= 1) return 'qline';
if (x.carry && (x.kind === 'tee' || x.kind === 'full')) return 'carry';
if (x.best != null && last3 && x.best <= 1) return 'best';
if (x.i === 0 && x.kind === 'tee' && x.final && x.margin != null && Math.abs(x.margin) <= 3) return 'first';
return false;
}
const LAYER = Object.freeze({ N: 1, soft: 0.25, min: 0.25, relax: 0.5 });
const windy = x => (x.wind || 0) > WINDY, rainy = x => x.wx === 'rain', foggy = x => x.wx === 'haar';
const late = x => !!x.playoff || (x.n >= 9 && x.i >= x.n - 3), early = x => !x.playoff && x.n >= 9 && x.i < 3;
function situ(S, x) {
let s = 0; const k = x.kind;
for (const t of S.traits) {
const f = flaw(S, t);
if (t === 'closer') s += late(x) ? 1 : early(x) ? -0.5 * f : 0;
else if (t === 'frontrunner') s += x.margin == null ? 0 : x.margin <= 0 ? 1 : x.margin >= 4 ? -0.5 * f : 0;
else if (t === 'softhands') s += k === 'chip' || k === 'putt' ? 0.5 : (k === 'tee' || k === 'full') && (windy(x) || rainy(x)) ? -0.5 * f : 0;
else if (t === 'weatherproof') s += rainy(x) || foggy(x) || windy(x) ? 1 : x.wx === 'still' ? -0.5 * f : 0;
else if (t === 'bigstage') s += x.playoff || (x.final && x.i >= 9) ? 1 : (x.day === 1 && x.i < 9) || x.practice || x.quick ? -0.5 * f : 0;
}
const C = cad(S);
if (C.weather && (windy(x) || rainy(x))) s += C.weather;
if (C.late && late(x)) s += C.late;
if (C.known && k === 'tee' && x.no != null && S.known && S.known.includes(x.no)) s += C.known;
return s;
}
const HOLE_MIX = [[{ kind: 'tee' }, 0.25], [{ kind: 'full', yds: 190 }, 0.06], [{ kind: 'full', yds: 120 }, 0.15], [{ kind: 'chip' }, 0.08], [{ kind: 'putt', ft: 15 }, 0.21], [{ kind: 'putt', ft: 3 }, 0.25]];
function effective(S, ctx) {
const x = ctx || {};
if (x.kind === 'hole') return R8(HOLE_MIX.reduce((a, [o, w]) => a + w * effective(S, { ...x, ...o, lastGreen: false }), 0));
let e = clamp(S.c + situ(S, x), -CAP, CAP);
if (pressure(x)) {
const big = has(S, 'bighitter'), ignore = big && (x.kind === 'tee' || (x.kind === 'full' && (x.yds || 0) >= LONG_YDS));
if (!ignore) {
const take = (e > 0 ? Math.max(LAYER.min, LAYER.N - LAYER.soft * e) : LAYER.N) * (S.relaxed ? LAYER.relax : 1);
e = e < 0 ? e * Math.min(cad(S).press || PRESS_K, S.pk || PRESS_K) - take : e - take;
}
if (big && x.kind === 'putt' && x.ft != null && x.ft < LIP_FT) e -= flaw(S, 'bighitter');
}
return floorV(S, capV(e));
}
const STATES = [
{ id: 'rattled', name: 'Rattled' }, { id: 'uneasy', name: 'Uneasy' }, { id: 'steady', name: 'Steady' },
{ id: 'confident', name: 'Confident' }, { id: 'zone', name: 'In the zone' },
].map((s, i) => ({ ...s, i }));
function state(e) {
const v = +e || 0, h = Math.sign(v) * Math.round(Math.abs(v) * 2 - 1e-9) / 2;
return STATES[h <= -2 ? 0 : h < 0 ? 1 : h === 0 ? 2 : h < 2 ? 3 : 4];
}
const UNITS = { spread: 30 * Math.log2(1 / 0.98), putting: 0.55 };
function units(e, o) {
const v = clamp(+e || 0, -CAP, CAP), s = (o && o.hands ? Math.max(0, v) : v) * UNITS.spread;
return { accuracy: s, control: s, short: s, putting: v * UNITS.putting };
}
const HANDS = Object.freeze({
zone: Object.freeze({ quick: 0, lo: 1.07, hi: 1.13, bpm: 48, still: 1.1 }),
confident: Object.freeze({ quick: 0, lo: 0.97, hi: 1.03, bpm: 60, still: 1 }),
steady: Object.freeze({ quick: 0, lo: 0.97, hi: 1.03, bpm: 60, still: 1 }),
uneasy: Object.freeze({ quick: 0.045, lo: 0.86, hi: 1, bpm: 92, still: 0.93 }),
rattled: Object.freeze({ quick: 0.09, lo: 0.7, hi: 1, bpm: 120, still: 0.85 }),
});
const HANDS_RELAXED = Object.freeze({
uneasy: Object.freeze({ quick: 0.02, lo: 0.93, hi: 1, bpm: 76, still: 0.965 }),
rattled: Object.freeze({ quick: 0.045, lo: 0.85, hi: 1, bpm: 90, still: 0.925 }),
});
const HANDS_PRESS = Object.freeze(Object.fromEntries(['zone', 'confident', 'steady'].map(id => [id, Object.freeze({ ...HANDS[id], bpm: HANDS.uneasy.bpm })])));
const hands = (e, relaxed, press) => { const id = state(e).id; return (press && HANDS_PRESS[id]) || (relaxed && HANDS_RELAXED[id]) || HANDS[id]; };
const SPH = 0.015;
function fieldShift(e, u) {
const p = Math.min(1, Math.abs(SPH * (+e || 0)));
return u < p ? (e > 0 ? -1 : 1) : 0;
}
function fieldHole(S, score, par, u) {
const d = score - par, gir = d < 0 ? true : d > 0 ? false : !(u < 0.27);
if (has(S, 'perfectionist')) { if (gir) { if (par >= 4) at(S, 'fairway'); at(S, 'gir'); } else at(S, 'girmiss'); }
return hole(S, { score, par, gir, pen: 0 });
}
const LINES = {
'up:confident': ["That's the swing. Keep it simple.", 'Good rhythm now. Same again.', "You're seeing it. Trust it."],
'up:zone': ["Don't think. Just keep doing that.", "Same breakfast tomorrow, please.", "I just carry the bag today."],
'up:steady': ['Better. Back to our game.', "That's settled you. One at a time.", 'There we go. Fresh start.'],
'up:uneasy': ['Easy now. That helps.', "Small steps. That's one.", "We're on our way back."],
'down:steady': ['Good. Stay patient.', 'Fine. Plenty of holes left.', 'Nothing lost. Same routine.'],
'down:confident': ['Still swinging well. One at a time.', "Forget it. You're playing nicely.", "Shake it off. The swing's there."],
'down:uneasy': ["Shake it off. Next shot.", 'Deep breath. Pick a small target.', "Let it go. We're fine."],
'down:rattled': ["Breathe. That one's gone.", 'Slow down. Walk slower.', "Look at the sky. Then we go."],
};
const PRESSURE = ['This one matters. Take your time.', 'Hands shaking? Let them. Commit.', 'Everyone feels this. Pick your spot.', 'Big moment. Small target.',
'One breath, then your usual routine.', 'Just this shot. Nothing after it.', 'You know this one. Just play it.', 'Slow walk. Slow breath. Now play.'];
function line(from, to, k) {
const a = STATES.find(s => s.id === from), b = STATES.find(s => s.id === to);
if (!a || !b || a.i === b.i) return '';
const L = LINES[(b.i > a.i ? 'up:' : 'down:') + b.id]; if (!L) return '';
return L[((Math.round(+k || 0) % L.length) + L.length) % L.length];
}
const pressureLine = k => PRESSURE[((Math.round(+k || 0) % PRESSURE.length) + PRESSURE.length) % PRESSURE.length];
G.Mind = { v: 1, CAP, GALE, M, TRAITS, TRAIT, OPPOSITES, CLASH: OPPOSITES, CADDIE, STATES, UNITS, HANDS, HANDS_RELAXED, HANDS_PRESS, MOMENT, MOMENTS, LAYER, SPH, LINES, valid, proTraits, start, startPro, at, hole, pressure, effective, state, units, hands, fieldShift, fieldHole, line, pressureLine, pressureLines: PRESSURE.length, fk: fkOf };
})();
