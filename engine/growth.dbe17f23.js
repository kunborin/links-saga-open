(function () {
const W = typeof window !== 'undefined' ? window : globalThis;
const G = (W.G = W.G || {});
const KEY = 'links.growth.v1';
const SK = ['power', 'accuracy', 'control', 'short', 'putting', 'tempo'];
const SKN = { power: 'Power', accuracy: 'Accuracy', control: 'Control', short: 'Short game', putting: 'Putting', tempo: 'Tempo' };
const START = 60, POINTS = 30, START_MAX = 75, MAX = 95, MIN = 40;
const BONUS = { cap: 4, half: 95, stop: 95 };
const STEEP = { from: 88, at: 340, rate: 1.5 }, LIMIT_AVG = 92, LIMIT_SK = SK.filter(k => k !== 'tempo'), TOTAL = LIMIT_AVG * LIMIT_SK.length;
const XP = { card: 120, tier: { easy: 40, medium: 60, hard: 90, challenging: 130 }, courseGoal: 20, top20: 15, top10: 75, top3: 130, win: 250, playoff: 50, pb: 50, first: 25, eagle: 20, ace: 100 };
const EARLY = { plus: 3 };
const PRACTICE = { rate: 0.5, cap: 150 };
const RUST = { grace: 6, per: 4, floor: 5 };
const FLAW = [400, 800, 1200];
const BOOST = [[4, 1], [10, 2], [20, 3]];
const r5 = v => Math.round(v);
const TRAITS0 = [
['closer', 'Closer', 'Calmer on the last three holes and in a playoff.', 'Shakier on the first three holes.'],
['frontrunner', 'Front-runner', 'Calmer in the lead, or sharing it.', 'Shakier when 4 or more shots back.'],
['grinder', 'Grinder', 'Bad holes hurt half as much.', 'Good holes help half as much.'],
['streaky', 'Streaky', 'Good holes help a lot more.', 'Bad holes hurt a lot more.'],
['bighitter', "Big hitter's nerve", 'Tee shots and long approaches feel no pressure.', 'Shakier on pressure putts inside 6 ft.'],
['softhands', 'Soft hands', 'Calmer on every chip and putt.', 'Shakier full swings in rain or strong wind.'],
['weatherproof', 'Weatherproof', 'Calmer in rain, fog or strong wind.', 'Shakier on still days.'],
['bigstage', 'Big stage', 'Calmer on Sunday’s back nine and in a playoff.', 'Shakier on Saturday’s front nine and in practice.'],
['shortmemory', 'Short memory', 'Bad holes are forgotten twice as fast.', 'So are the good ones.'],
['perfectionist', 'Perfectionist', 'Calmer with every fairway and green hit.', 'Shakier with every green missed.'],
].map(([id, name, good, bad]) => ({ id, name, good, bad }));
const CLASH = [['grinder', 'streaky']];
const traits = () => {
const M = G.Mind && (G.Mind.TRAITS || G.Mind.traits);
const list = Array.isArray(M) ? M : M && typeof M === 'object' ? Object.values(M) : null;
return list && list.length ? list.map(t => ({ id: t.id, name: t.name || t.id, good: t.good || t.strength || '', bad: t.bad || t.flaw || '' })) : TRAITS0;
};
const clash = (a, b) => (G.Mind && G.Mind.CLASH ? G.Mind.CLASH : CLASH).some(([x, y]) => (a === x && b === y) || (a === y && b === x));
const CADDIE = {
moira: { skill: ['putting', 2], mind: 'A three-putt costs ½ step, not 1.', grow: 'Putting rusts at half rate.', rust: { putting: 0.5 } },
hamish: { skill: ['control', 2], mind: '+½ step in wind over 15 mph or rain.', grow: '+10% XP from course goals.', xp: { course: 0.1 } },
priya: { skill: ['accuracy', 2], mind: 'On pressure shots bad nerves count 1.25×, not 1.5×.', grow: 'Accuracy rusts at half rate.', rust: { accuracy: 0.5 } },
callum: { skill: ['power', 2], mind: 'Birdies lift an extra ½ step.', grow: '+10% XP from everything: you learn together.', xp: { all: 0.1 } },
dougie: { skill: ['control', 1], mind: 'After a double or a penalty, ½ step back at the next tee.', grow: 'Control rusts at half rate.', rust: { control: 0.5 } },
agnes: { skill: ['accuracy', 1], mind: 'Composure never falls below Uneasy.', grow: 'Every skill rusts at three-quarter rate.', rust: { '*': 0.75 } },
kwame: { skill: ['short', 2], mind: '+½ step for the up-and-down after a missed green.', grow: 'Short game rusts at half rate.', rust: { short: 0.5 } },
mei: { skill: ['control', 1], mind: '+½ step on the tee of a hole you have parred here before.', grow: '+15% XP from goals met.', xp: { goals: 0.15 }, known: true },
rab: { skill: ['power', 1], mind: 'A bogey after a missed fairway costs no composure.', grow: 'Power rusts at half rate.', rust: { power: 0.5 } },
isla: { skill: ['short', 1], mind: 'Starts every round ½ step up.', grow: '+10% XP for signing a card.', xp: { card: 0.1 } },
tomasz: { skill: ['putting', 1], mind: '+½ step on the last three holes.', grow: '+15% XP from final rounds.', xp: { final: 0.15 } },
eilidh: { skill: ['putting', 1], mind: 'Drifts you back to steady twice as fast after a bad hole.', grow: '+20% XP from practice rounds.', xp: { practice: 0.2 } },
};
const cad = id => CADDIE[id] || null;
const COACH = {
lindqvist: { name: 'Bea Lindqvist', area: 'Swing: power and tempo', skills: ['power', 'tempo'], disc: 0.2, steps: BOOST, top: 3 },
ode: { name: 'Marcus Ode', area: 'Ball-striking: accuracy and control', skills: ['accuracy', 'control'], disc: 0.2, steps: BOOST, top: 3 },
galvan: { name: 'Rosa Galván', area: 'Around the green: short game and putting', skills: ['short', 'putting'], disc: 0.2, steps: BOOST, top: 3 },
aoki: { name: 'Ken Aoki', area: 'Putting only', skills: ['putting'], disc: 0.3, steps: [[4, 1], [10, 2], [20, 4]], top: 4 },
rourke: { name: 'Sandy Rourke', area: 'All-around', skills: SK.slice(), disc: 0.08, steps: [[8, 1], [20, 2]], top: 2, low: 2 },
grey: { name: 'Dr Hollis Grey', area: 'The mind', skills: [], disc: 0, flawDisc: 0.25, steps: [[10, 1], [20, 2]], top: 2, mind: true },
};
const coachId = id => { const k = String(id || '').replace(/^coach-/, ''); return COACH[k] ? k : null; };
const boostOf = c => { if (!c || !COACH[c.id]) return 0; let b = 0; for (const [n, v] of COACH[c.id].steps) if ((c.n || 0) >= n) b = v; return b; };
const nextStep = c => { if (!c || !COACH[c.id]) return null; for (const [n, v] of COACH[c.id].steps) if ((c.n || 0) < n) return { at: n, left: n - (c.n || 0), boost: v }; return null; };
const S = { KEY, SK, SKN, START, POINTS, START_MAX, MAX, STEEP, LIMIT_AVG, LIMIT_SK, TOTAL, BONUS, XP, EARLY, PRACTICE, RUST, FLAW, CADDIE, COACH, traits, clash, cad, coachId, boostOf, nextStep };
const LS = () => (W.LinksSave ? W.LinksSave.store : W.localStorage);
const store = {
get() { try { return JSON.parse(LS().getItem(KEY) || 'null'); } catch (e) { return null; } },
set(v) { try { LS().setItem(KEY, JSON.stringify(v)); return true; } catch (e) { return false; } },
};
S.load = () => { const s = store.get(); return s && s.v === 1 && Array.isArray(s.traits) && (s.traits.length === 2 || (s.traits.length === 0 && s.due === true)) ? s : null; };
S.save = st => store.set(st);
S.reset = () => { try { LS().removeItem(KEY); } catch (e) { } };
S.check = (alloc, tr, o = {}) => {
const used = SK.reduce((a, k) => a + (alloc[k] || 0), 0);
if (SK.some(k => (alloc[k] || 0) < 0 || START + (alloc[k] || 0) > START_MAX)) return 'No skill can start above 75.';
if (used !== POINTS) return used < POINTS ? `${POINTS - used} point${POINTS - used === 1 ? '' : 's'} left to place.` : `${used - POINTS} too many points placed.`;
if (o.defer && Array.isArray(tr) && !tr.length) return null;
if (!Array.isArray(tr) || tr.length !== 2 || tr[0] === tr[1]) return 'Pick two traits.';
const ids = traits().map(t => t.id); if (!tr.every(t => ids.includes(t))) return 'Pick two traits.';
if (clash(tr[0], tr[1])) return `${traits().find(t => t.id === tr[0]).name} and ${traits().find(t => t.id === tr[1]).name} can't go together.`;
return null;
};
S.make = (alloc, tr, o = {}) => {
const err = S.check(alloc, tr, o); if (err) throw new Error(err);
const r = {}; for (const k of SK) r[k] = START + (alloc[k] || 0);
const st = {
v: 1, made: o.now || Date.now(), traits: tr.slice(), ...(tr.length ? {} : { due: true }), flaw: {}, xp: 0, earned: 0, spent: 0, sc: 0,
last: Object.fromEntries(SK.map(k => [k, 0])), rust: Object.fromEntries(SK.map(k => [k, 0])), best: { ...r },
coach: null, coachSeason: null, paid: {}, ev: {}, pw: {}, log: [], news: [],
};
for (const c of o.cards || []) st.paid[c.id] = 0;
for (const k of evKeys(o.season)) st.ev[k] = 0;
return { st, rate: r };
};
S.baseCost = r => Math.round(r < STEEP.from ? 10 * Math.pow(1.06, r - MIN) : STEEP.at * Math.pow(STEEP.rate, r - STEEP.from));
S.total = rate => LIMIT_SK.reduce((a, k) => a + (rate[k] || 0), 0);
S.room = rate => TOTAL - S.total(rate);
S.limited = k => LIMIT_SK.includes(k);
S.blocked = (st, rate, k) => { const c = S.cost(st, k, rate[k]); return c == null ? 'top' : S.limited(k) && S.room(rate) <= 0 ? 'limit' : st.xp < c ? 'xp' : null; };
S.clampRate = (rate, st) => {
let n = 0;
for (const k of SK) {
if (rate && Number.isFinite(rate[k]) && rate[k] > MAX) { rate[k] = MAX; n++; }
if (st && st.best && Number.isFinite(st.best[k]) && st.best[k] > MAX) { st.best[k] = MAX; n++; }
}
return n;
};
S.disc = (st, k) => { const c = st && st.coach && COACH[st.coach.id]; return c && c.skills.includes(k) ? c.disc : 0; };
S.again = (st, k, r) => !!(st && st.best && r < (st.best[k] || 0));
S.cost = (st, k, r) => (r >= MAX ? null : Math.round((S.again(st, k, r) ? Math.round(10 * Math.pow(1.06, r - MIN)) : S.baseCost(r)) * (1 - S.disc(st, k))));
S.buy = (st, rate, k) => {
const c = S.cost(st, k, rate[k]); if (c == null || st.xp < c || (S.limited(k) && S.room(rate) <= 0)) return null;
st.xp -= c; st.spent += c; rate[k] += 1;
st.best[k] = Math.max(st.best[k] || 0, rate[k]); st.rust[k] = 0; st.last[k] = st.sc;
return c;
};
S.flawCost = (st, t) => { const n = st.flaw[t] || 0; if (n >= FLAW.length) return null; const c = st.coach && COACH[st.coach.id]; return Math.round(FLAW[n] * (1 - ((c && c.flawDisc) || 0))); };
S.flawStep = (st, t) => { if (!st.traits.includes(t)) return null; const c = S.flawCost(st, t); if (c == null || st.xp < c) return null; st.xp -= c; st.spent += c; st.flaw[t] = (st.flaw[t] || 0) + 1; return c; };
S.flawLeft = (st, t) => [1, 0.75, 0.5, 0.25][Math.min(3, st.flaw[t] || 0)];
S.canHire = (st, seasonN) => !st.coach || st.coachSeason !== seasonN;
S.hire = (st, id, seasonN) => {
const k = coachId(id); if (!k) return false;
if (st.coach && st.coach.id === k) return false;
if (!S.canHire(st, seasonN)) return false;
st.coach = { id: k, n: 0 }; st.coachSeason = seasonN; return true;
};
S.bonus = (r, plus, minus = 0) => {
let left = Math.min(Math.max(0, plus || 0), BONUS.cap), got = 0;
const full = Math.max(0, Math.min(left, BONUS.half - r)); got += full; left -= full;
if (left > 0 && r + got < BONUS.stop) got += Math.min(left * 0.5, BONUS.stop - (r + got));
return got + Math.min(0, minus || 0);
};
S.lowest = (rate, n) => SK.filter(k => k !== 'tempo').map((k, i) => [k, rate[k] || 0, i]).sort((x, y) => x[1] - y[1] || x[2] - y[2]).slice(0, n).map(x => x[0]);
S.coachAdds = (st, rate) => {
const a = SK.map(() => 0), c = st && st.coach && COACH[st.coach.id];
if (!c || c.mind) return a;
const got = c.steps.filter(([n]) => (st.coach.n || 0) >= n).map(x => x[1]), b = got.length ? got[got.length - 1] : 0;
if (!b) return a;
const prev = got.length > 1 ? got[got.length - 2] : 0, lows = c.low && got.length > 1 ? (rate ? S.lowest(rate, c.low) : []) : null;
for (const k of c.skills) a[SK.indexOf(k)] += lows && !lows.includes(k) ? prev : b;
return a;
};
S.adds = (st, caddieId, rate, offered, early) => {
const a = S.coachAdds(st, rate), cd = cad(caddieId);
if (cd && cd.skill) a[SK.indexOf(cd.skill[0])] += cd.skill[1];
if (early) for (const k of LIMIT_SK) a[SK.indexOf(k)] += EARLY.plus;
return rate && !offered ? a.map((v, i) => S.bonus(rate[SK[i]] || 0, v)) : a;
};
S.bonusWhy = (r, plus) => {
const b = S.bonus(r, plus); if (!(plus > 0) || b >= plus) return null;
if (r + b >= BONUS.stop) return 'stop';
return plus > BONUS.cap && b >= S.bonus(r, BONUS.cap) && r + BONUS.cap <= BONUS.half ? 'cap' : r + Math.min(plus, BONUS.cap) > BONUS.half ? 'half' : 'cap';
};
S.pairErr = tr => {
if (!Array.isArray(tr) || tr.length !== 2 || tr[0] === tr[1]) return 'Pick two traits.';
const ids = traits().map(x => x.id); if (!tr.every(x => ids.includes(x))) return 'Pick two traits.';
return clash(tr[0], tr[1]) ? `${traits().find(x => x.id === tr[0]).name} and ${traits().find(x => x.id === tr[1]).name} can't go together.` : null;
};
S.setTraits = (st, tr) => { if (!st || !st.due || S.pairErr(tr)) return false; st.traits = tr.slice(); delete st.due; return true; };
S.known = (cards, course) => {
const out = new Set();
for (const c of cards || []) if (c && !c.cup && c.course === course) for (const h of c.holes || []) if (h && !h.pu && Number.isFinite(h.s) && Number.isFinite(h.par) && h.s <= h.par) out.add(h.no);
return [...out].sort((a, b) => a - b);
};
S.early = (key, s) => {
const p = s && !s.done && s.at && s.at.d === 0 && s.stops ? s.stops[s.at.s] : null;
return !!(p && p.id !== 'q' && key && key === `${String(s.id).slice(0, 24)}:${p.id}`);
};
S.forLaunch = (st, caddieId, rate, ctx) => (st ? {
traits: st.traits.slice(), flaw: { ...st.flaw }, caddie: caddieId || null,
...((cad(caddieId) || {}).known && ctx && ctx.course ? { known: S.known(ctx.cards, ctx.course) } : {}),
coach: st.coach ? { id: st.coach.id, rounds: st.coach.n || 0, boost: boostOf(st.coach) } : null,
...(ctx && ctx.early ? { early: true } : {}),
add: S.adds(st, caddieId, rate, false, ctx && ctx.early),
} : null);
const full = c => !!(c && c.sum && !c.quit && c.sum.holes >= Math.max(9, c.nHoles || 18));
const share = c => Math.min(1, c.sum.holes / 18);
const fin = c => c.finished || c.updated || 0;
const finalCard = c => !!(c && c.season && (c.season.day === 'final' || (c.season.q && c.season.q.round >= c.season.q.of)));
function evKeys(s) { const out = []; if (s) for (const st of s.stops) if (st.done && st.entrants && st.entrants.includes('me')) out.push(`${s.id}:${st.id}`); return out; }
function stopEnds(s, cards) {
const ends = [];
if (!s) return ends;
for (const st of s.stops) {
if (!st.done || !st.entrants || !st.entrants.includes('me')) continue;
const mine = cards.filter(c => c.season && c.season.id === s.id && c.season.stop === st.id);
ends.push({ stop: st.id, at: mine.length ? Math.max(...mine.map(fin)) : 0 });
}
return ends;
}
const dayKey = t => { const d = new Date(t); return `day:${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`; };
S.window = (card, cards, s) => {
const t = fin(card);
if (s && t >= (s.started || 0) && (!s.done || !s.ended || t <= s.ended)) return `${s.id}:${stopEnds(s, cards).filter(e => e.at && e.at < t).length}`;
return dayKey(t);
};
const gname = p => p.title || (G.Goals && G.Goals.CATALOG && G.Goals.CATALOG[p.family] && G.Goals.CATALOG[p.family].title) || 'Goal met';
const bag = id => `${(G.Cast && G.Cast.caddies && (G.Cast.caddies.find(c => c.id === id) || {}).name) || 'Your caddie'} on the bag`;
function cupEarn(card, ctx) {
const e = G.Cup ? G.Cup.earn(card) : { xp: 0, lines: [] }, up = r5(e.xp * (((cad(ctx.caddie) || {}).xp || {}).all || 0));
return up ? { ...e, xp: e.xp + up, lines: [...e.lines, [bag(ctx.caddie), up, 'caddie']] } : e;
}
S.earn = (st, card, ctx = {}) => {
if (card && card.cup) return cupEarn(card, ctx);
if (!full(card)) return { xp: 0, lines: [], why: 'Only a signed card earns XP.' };
const sh = share(card);
const season = !!card.season, cards = ctx.cards || [], cd = cad(ctx.caddie), bx = (cd && cd.xp) || {};
const lines = [];
const picks = (card.goals && card.goals.picks) || [];
const prev = cards.filter(c => c.id !== card.id && !c.cup && c.course === card.course && full(c) && fin(c) < fin(card));
if (season) {
lines.push(['Signed card', XP.card, 'card']);
for (const p of picks) if (p.met) { lines.push([gname(p), XP.tier[p.tier] || XP.tier.easy, p.course ? 'cgoal' : 'goal']); if (p.course) lines.push(['The course goal', XP.courseGoal, 'course']); }
if (!prev.length) lines.push([`First round at ${card.courseShort || card.courseName || card.course}`, XP.first, 'first']);
else if ((b => b.length && card.sum.toPar < Math.min(...b.map(c => c.sum.toPar)))(prev.filter(c => !!c.relaxed === !!card.relaxed))) lines.push([`Personal best at ${card.courseShort || card.courseName || card.course}`, XP.pb, 'pb']);
const H = card.holes || [], aces = H.filter(h => h.s === 1).length, eagles = H.filter(h => h.s !== 1 && h.s - h.par <= -2).length;
if (eagles) lines.push([eagles > 1 ? `${eagles} eagles` : 'An eagle', XP.eagle * eagles, 'eagle']);
if (aces) lines.push([aces > 1 ? `${aces} holes in one` : 'A hole in one', XP.ace * aces, 'ace']);
} else {
const key = S.window(card, cards, ctx.season), used = st.pw[key];
if (used && used !== card.id) return { xp: 0, lines: [], why: 'practice-used', key };
lines.push([sh < 1 ? `Practice card, ${card.sum.holes} holes` : 'Practice card', XP.card * PRACTICE.rate, 'card']);
for (const p of picks) if (p.met) { lines.push([gname(p), (XP.tier[p.tier] || XP.tier.easy) * PRACTICE.rate, p.course ? 'cgoal' : 'goal']); if (p.course) lines.push(['The course goal', XP.courseGoal * PRACTICE.rate, 'course']); }
ctx.key = key;
}
const part = kind => lines.filter(l => l[2] === kind).reduce((a, l) => a + l[1], 0);
let extra = 0;
if (bx.all) extra += lines.reduce((a, l) => a + l[1], 0) * bx.all;
if (bx.goals) extra += (part('goal') + part('cgoal') + part('course')) * bx.goals;
if (bx.course) extra += (part('cgoal') + part('course')) * bx.course;
if (bx.card) extra += part('card') * bx.card;
if (bx.final && finalCard(card)) extra += lines.reduce((a, l) => a + l[1], 0) * bx.final;
if (bx.practice && !season) extra += lines.reduce((a, l) => a + l[1], 0) * bx.practice;
if (extra >= 1) lines.push([bag(ctx.caddie), extra, 'caddie']);
let out = lines.map(([t, v, k]) => [t, r5(v * sh), k]), xp = out.reduce((a, l) => a + l[1], 0);
const cap = r5(PRACTICE.cap * (1 + (bx.practice || 0)) * sh);
if (!season && xp > cap) { out.push(['Practice limit', cap - xp, 'cap']); xp = cap; }
return { xp, lines: out, season, key: ctx.key, ...(sh < 1 ? { share: sh } : {}) };
};
S.earnEvent = (s, st) => {
const res = st.res || [], m = res.find(x => x.cid === 'me'); if (!m) return { xp: 0, lines: [] };
const won = res[0] && res[0].cid === 'me' && !m.tied, lines = [];
if (won) lines.push(['Winner', XP.win]); else if (m.pos <= 3) lines.push([`${m.tied ? 'T' : ''}${m.pos}${['', 'st', 'nd', 'rd'][m.pos] || 'th'}`, XP.top3]); else if (m.pos <= 10) lines.push([`Top ten: ${m.tied ? 'T' : ''}${m.pos}th`, XP.top10]); else if (m.pos <= 20) lines.push([`Top twenty: ${m.tied ? 'T' : ''}${m.pos}th`, XP.top20]);
if (won && st.playoff && st.playoff.winner === 'me') lines.push(['Won the playoff', XP.playoff]);
return { xp: lines.reduce((a, l) => a + l[1], 0), lines };
};
S.rustRate = (k, caddieId) => { const r = (cad(caddieId) || {}).rust || {}; return (r[k] != null ? r[k] : 1) * (r['*'] != null ? r['*'] : 1); };
function afterSeasonCard(st, rate, caddieId, news) {
st.sc += 1;
if (st.coach) { const b0 = boostOf(st.coach); st.coach.n = (st.coach.n || 0) + 1; const b1 = boostOf(st.coach); if (b1 > b0) news.push({ t: 'coach', id: st.coach.id, boost: b1 }); }
for (const k of SK) {
if (st.sc - (st.last[k] || 0) <= RUST.grace) continue;
st.rust[k] = Math.round(((st.rust[k] || 0) + S.rustRate(k, caddieId)) * 100) / 100;
while (st.rust[k] >= RUST.per) {
st.rust[k] = Math.round((st.rust[k] - RUST.per) * 100) / 100;
if (rate[k] > Math.max(MIN, (st.best[k] || rate[k]) - RUST.floor)) { rate[k] -= 1; news.push({ t: 'rust', k, to: rate[k] }); }
}
}
}
S.sync = (st, rate, ctx = {}) => {
const cards = (ctx.cards || []).slice().sort((a, b) => fin(a) - fin(b)), news = [];
let changed = false;
for (const c of cards) {
if (c.id in st.paid) continue;
if (fin(c) < st.made) { st.paid[c.id] = 0; changed = true; continue; }
const cd = c.caddie === 'mentor' ? null : (c.caddie && CADDIE[c.caddie] && c.caddie) || ctx.caddie, cx = { cards, season: ctx.season, caddie: cd }, e = S.earn(st, c, cx);
st.paid[c.id] = e.xp; changed = true;
if (!c.season && full(c)) {
if (e.why === 'practice-used') news.push({ t: 'practice-used', card: c.id, course: c.course });
else if (e.key) st.pw[e.key] = c.id;
}
if (e.xp) { st.xp += e.xp; st.earned += e.xp; const n = { t: 'card', card: c.id, course: c.course, season: !!c.season, ...(c.cup ? { cup: c.cup.day } : {}), xp: e.xp, lines: e.lines, at: fin(c) }; st.log.unshift(n); news.push(n); }
if (c.season && !c.cup && full(c)) afterSeasonCard(st, rate, cd, news);
}
const s = ctx.season;
if (s) for (const stp of s.stops) {
const key = `${s.id}:${stp.id}`;
if (key in st.ev || !stp.done || !stp.entrants || !stp.entrants.includes('me')) continue;
const e = S.earnEvent(s, stp); st.ev[key] = e.xp; changed = true;
if (e.xp) { st.xp += e.xp; st.earned += e.xp; const n = { t: 'event', stop: stp.id, ...(stp.rt && stp.rt.evk ? { evk: stp.rt.evk } : {}), xp: e.xp, lines: e.lines.map(l => [l[0], l[1], 'event']), at: Date.now() }; st.log.unshift(n); news.push(n); }
}
if (st.log.length > 80) st.log.length = 80;
if (news.length) st.news = [...(st.news || []), ...news].slice(-20);
return { news, changed };
};
S.practiceReady = (st, cards, s, now = Date.now()) => !st.pw[S.window({ finished: now }, cards || [], s)];
S.paidFor = (st, id) => (st && id in st.paid ? st.paid[id] : null);
G.Growth = S;
})();
