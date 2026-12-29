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
const DRIFT = null;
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
const r = (when && when.old ? sheet0 : sheet)(p.id), d = DRIFT ? DRIFT(p.id, when || null) : null;
return d ? r.map((v, i) => Math.max(MIN, Math.min(MAX, v + (+d[i] || 0)))) : r;
}
const overall = r => r.reduce((a, b) => a + b, 0) / r.length;
G.Tour = { MIN, AVG, MAX, KEYS, MAPS, STRETCH, PUTT_SKILL, PRO_POWER, internal, mine, tour, clamp, migrate, seeded, sheet, sheet0, RANK, ratingsOf, overall, model, stops: PER };
})();
