(function () {
const G = window.G || (window.G = {});
const MIN = 40, AVG = 75, MAX = 99;
const KEYS = ['power', 'accuracy', 'control', 'short', 'putting', 'tempo'];
const MAPS = {
power: [[40, 30], [50, 43], [60, 45.8], [75, 50], [90, 61.7], [99, 72]],
accuracy: [[40, 45.8], [50, 48.3], [60, 49], [75, 50], [90, 53.8], [99, 57.8]],
control: [[40, 38.8], [50, 45.6], [60, 47.3], [75, 50], [90, 62.3], [99, 74.9]],
short: [[40, 43.2], [50, 47.3], [60, 48.4], [75, 50], [90, 53.7], [99, 57.4]],
putting: [[40, 47.1], [50, 48.8], [60, 49.3], [75, 50], [90, 51.6], [99, 53.1]],
tempo: [[40, 38.8], [50, 45.6], [60, 47.3], [75, 50], [90, 67.6], [99, 85.6]],
window: [[40, 46], [50, 48], [75, 50], [90, 52.75], [99, 55.5]],
};
const num = v => (typeof v === 'number' && isFinite(v) ? v : null);
const clamp = r => { const v = num(r); return v == null ? AVG : Math.max(MIN, Math.min(MAX, Math.round(v))); };
function along(T, x, from, to) {
if (x <= T[0][from]) return T[0][to];
for (let i = 1; i < T.length; i++) if (x <= T[i][from]) { const a = T[i - 1], b = T[i]; return a[to] + ((b[to] - a[to]) * (x - a[from])) / (b[from] - a[from]); }
return T[T.length - 1][to];
}
const PRO_POWER = { on: true, row: [[40, 30], [50, 43], [60, 45.8], [75, 50], [80, 57.1], [85, 66.5], [90, 77.2], [95, 87.8], [99, 94.9]] };
try { if (new URLSearchParams(location.search).get('propower') === 'old') PRO_POWER.on = false; } catch (e) { }
const base = (v, key) => along(MAPS[key] || MAPS.accuracy, v == null ? AVG : Math.max(MIN, Math.min(MAX, v)), 0, 1);
function internal(r, key, was) {
if (r && typeof r === 'object') { const o = {}; for (const k of KEYS) o[k] = internal(r[k], k, was); return o; }
const v = num(r);
return key === 'power' && PRO_POWER.on && !was && v != null ? along(PRO_POWER.row, Math.max(MIN, Math.min(MAX, v)), 0, 1) : base(v, key);
}
const STRETCH = { from: 88, k: 3.6, top: 95, keys: ['power', 'accuracy', 'control', 'short', 'putting'] };
const PUTT_SKILL = { on: true, row: [[40, 45], [50, 47.7], [60, 48.6], [75, 50], [90, 54.45], [99, 56.2]] };
try { const q = new URLSearchParams(location.search).get('puttskill'); if (q) PUTT_SKILL.on = q !== 'old'; } catch (e) { }
const yours = (v, key) => (key === 'putting' && PUTT_SKILL.on ? along(PUTT_SKILL.row, v == null ? AVG : Math.max(MIN, Math.min(MAX, v)), 0, 1) : base(v, key));
function mine(r, key) {
if (r && typeof r === 'object') { const o = {}; for (const k of KEYS) o[k] = mine(r[k], k); return o; }
const v = num(r);
if (!STRETCH.keys.includes(key) || v == null || v <= STRETCH.from) return yours(v, key);
const b = yours(STRETCH.from, key);
return b + STRETCH.k * (yours(Math.min(v, STRETCH.top), key) - b);
}
const tour = (v, key) => along(MAPS[key] || MAPS.accuracy, num(v) == null ? 50 : v, 1, 0);
function migrate(v1) {
const o = {};
for (const k of KEYS) o[k] = v1 && num(v1[k]) != null ? clamp(tour(v1[k], k)) : AVG;
return o;
}
const seeded = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); let x = ((h >>> 0) % 2147483646) + 1; return () => (x = (x * 16807) % 2147483647) / 2147483647; };
function sheet0(id) {
const r = seeded('form:' + id), lv = (r() - 0.5) * 34, sty = r() - 0.5, n = () => (r() + r() + r() - 1.5) * 9.6;
return [lv + n() + sty * 19, lv + n() - sty * 14, lv + n() - sty * 7, lv + n(), lv + n(), lv + n()].map(v => Math.round(Math.max(50, Math.min(95, 76.5 + v))));
}
const RANK = [[0, 95], [1, 94], [2, 93], [3, 92], [4, 92], [5, 91], [6, 91], [7, 90], [8, 90], [9, 87], [18, 80], [19, 79], [26, 75.5], [32, 74], [45, 71], [49, 70], [73, 70]];
let ranks = null;
const placed = k => { let i = 1; while (i < RANK.length - 1 && k > RANK[i][0]) i++; const a = RANK[i - 1], b = RANK[i]; return a[1] + ((b[1] - a[1]) * (k - a[0])) / (b[0] - a[0]); };
function sheet(id) {
if (!ranks) {
const L = ((G.Cast && G.Cast.competitors) || []).map(c => c.id); if (!L.length) return sheet0(id);
const o = {}; for (const c of L) o[c] = overall(sheet0(c));
ranks = {}; L.sort((a, b) => o[b] - o[a] || (a < b ? -1 : 1)).forEach((c, i) => { ranks[c] = i; });
}
const r = sheet0(id); if (!(id in ranks)) return r;
const want = placed(ranks[id]), mid = overall(r), k = Math.min(1, ...r.map(v => (v > mid ? (MAX - want) / (v - mid) : 1)));
const f = r.map(v => want + (v - mid) * k), out = f.map(Math.floor), left = Math.round(want * KEYS.length) - out.reduce((a, b) => a + b, 0);
f.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, Math.max(0, left)).forEach(([, i]) => out[i]++);
return out;
}
const LIVING = { on: true, veterans: ['rennie', 'claes'], age: [20, 42], step: [[20, 5], [24, 4], [27, 1.5], [30, 0], [34, 0], [37, -2.5], [42, -5]], run: 2.2, hold: 0.6, sd: 2.6,
near: [[0, 0.2], [3, 0.35], [10, 0.6], [22, 1], [73, 1]], new3: 1, new10: 2, start: 0.115, len: [2, 4], rest: 2, peak: [8, 15], ease: { 2: [0.75, 0.75], 3: [0.6, 1, 0.6], 4: [0.5, 1, 1, 0.5] } };
try { if (/[?&]livingtour=old(?!\w)/.test(String(location))) LIVING.on = false; } catch (e) { }
const seedOf = c => (!c ? null : c.seed != null ? String(c.seed) : c.made != null ? String(c.made) : null);
const norm = r => (r() + r() + r() + r() - 2) * 1.732;
const years = {};
function yearOrder(seed, y) {
const L = LIVING, O = years[seed] || (years[seed] = [Object.keys(ranks).sort((a, b) => ranks[a] - ranks[b])]);
while (O.length <= y) {
const n = O.length, was = O[n - 1], to = {};
was.forEach((id, k) => {
const r0 = seeded(`${seed}:years:${id}`), age = (L.veterans.includes(id) ? L.age[1] : L.age[0] + r0() * (L.age[1] - L.age[0])) + n;
let run = 0; for (let j = 1; j <= n; j++) run = run * L.hold + norm(seeded(`${seed}:run:${id}:${j}`)) * L.run;
to[id] = k - (along(L.step, Math.min(age, L.step[L.step.length - 1][0]), 0, 1) + run + norm(seeded(`${seed}:move:${id}:${n}`)) * L.sd) * along(L.near, k, 0, 1);
});
const now = was.slice().sort((a, b) => to[a] - to[b] || was.indexOf(a) - was.indexOf(b));
for (const [top, most] of [[3, L.new3], [10, L.new10]]) {
const old = was.slice(0, top), fresh = () => now.slice(0, top).filter(c => !old.includes(c));
while (fresh().length > most) { const a = now.indexOf(fresh().pop()), b = now.findIndex((c, i) => i >= top && old.includes(c)); [now[a], now[b]] = [now[b], now[a]]; }
}
O.push(now);
}
return O[y];
}
function streak(seed, season, week, id) {
const L = LIVING, r = seeded(`${seed}:form:${season}:${id}`); if (!(week >= 1)) return null;
for (let w = -8; w <= week;) {
if (r() >= L.start) { w++; continue; }
const of = L.len[0] + Math.floor(r() * (L.len[1] - L.len[0] + 1)), dir = r() < 0.5 ? 1 : -1, peak = L.peak[0] + r() * (L.peak[1] - L.peak[0]);
if (week < w + of) return { dir, at: week - w + 1, of, by: dir * peak * L.ease[of][week - w] };
w += of + L.rest;
}
return null;
}
let living = {}, kept = 0;
function tourAt(when, career) {
const seed = seedOf(career), n = when && +when.season, lt = when && +when.lt; if (!LIVING.on || !(lt >= 1) || !(n >= lt) || seed == null || when.old) return null;
if (!ranks) sheet(''); if (!ranks) return null;
const week = Math.floor(+when.week || 0), list = Array.isArray(when.list) ? when.list : null, key = [seed, lt, n, week, list ? list.join() : ''].join('|');
if (living[key]) return living[key];
const order = yearOrder(seed, n - lt), year = {}, form = {}; order.forEach((id, k) => { year[id] = k; });
const on = order.filter(id => !list || list.includes(id)), to = {};
on.forEach((id, k) => { const f = streak(seed, n, week, id); to[id] = k - (f ? f.by : 0); if (f) form[id] = { dir: f.dir, at: f.at, of: f.of }; });
const place = { ...year }; on.slice().sort((a, b) => to[a] - to[b] || year[a] - year[b]).forEach((id, k) => { place[id] = year[on[k]]; });
if (++kept > 60) { living = {}; kept = 1; }
return (living[key] = { place, year, form });
}
function shaped(id, want, power) {
const r = sheet0(id), n = KEYS.length, whole = Math.round(want * n), fit = (v, mid, to) => { const k = Math.min(1, ...v.map(x => (x > mid ? (MAX - to) / (x - mid) : 1)), ...v.map(x => (x < mid ? (to - MIN) / (mid - x) : 1))); return v.map(x => to + (x - mid) * k); };
const f = power == null ? fit(r, overall(r), want) : [power, ...fit(r.slice(1), overall(r.slice(1)), (want * n - power) / (n - 1))];
const out = f.map(Math.floor), left = whole - out.reduce((a, b) => a + b, 0);
f.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]).slice(0, Math.max(0, left)).forEach(([, i]) => out[i]++);
return out;
}
function sheetAt(id, year, week = year) {
if (!ranks) sheet(''); if (!ranks || !(id in ranks)) return sheet(id);
const base = year === ranks[id] ? sheet(id) : shaped(id, placed(year)); if (week === year) return base;
const want = placed(week), n = KEYS.length, gap = 3; if (Math.round(want * n) === base.reduce((a, b) => a + b, 0)) return base;
const low = want * n - (n - 1) * (want + gap), high = want * n - (n - 1) * (want - gap);
const p = want > overall(base) ? Math.max(base[0], Math.min(low, base[0] + want - overall(base))) : Math.min(base[0], Math.max(high, base[0] + want - overall(base)));
return shaped(id, want, Math.round(p));
}
const own = p => (Array.isArray(p.r) && p.r.length === KEYS.length ? p.r.slice() : KEYS.map(() => AVG));
const PER = 6;
function model(when, career) {
const n = +(when && when.stops) || +G.Tour.stops || PER, k = PER / n; if (k === 1) return { when: when || null, career };
const w = v => Math.max(0, +v || 0) * k;
return { when: when ? { ...when, week: w(when.week) } : null,
career: career && Array.isArray(career.history) ? { ...career, history: career.history.map(e => (e && Number.isFinite(+e.week) ? { ...e, week: w(e.week) } : e)) } : career };
}
function ratingsOf(who, when, career) {
const p = typeof who === 'string' ? { id: who, kind: 'pro' } : who || {};
if (p.kind === 'friend' || p.kind === 'rival') {
const C = G.Companion, m = model(when, career), r = C && typeof C.ratings === 'function' && career ? C.ratings(p.kind, m.when, m.career, p) : null;
return Array.isArray(r) && r.length === KEYS.length ? r.map(clamp) : own(p);
}
const pro = p.kind === 'pro' || (p.kind == null && !Array.isArray(p.r));
if (!pro) return own(p);
if (when && when.old) return sheet0(p.id);
const A = tourAt(when, career);
return A && p.id in A.place ? sheetAt(p.id, A.year[p.id], A.place[p.id]) : sheet(p.id);
}
const overall = r => r.reduce((a, b) => a + b, 0) / r.length;
G.Tour = { MIN, AVG, MAX, KEYS, MAPS, STRETCH, PUTT_SKILL, PRO_POWER, internal, mine, tour, clamp, migrate, seeded, sheet, sheet0, sheetAt, tourAt, LIVING, RANK, ratingsOf, overall, model, stops: PER };
})();
