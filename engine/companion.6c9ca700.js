(function () {
const W = typeof window !== 'undefined' ? window : globalThis;
const G = (W.G = W.G || {});
const KEYS = ['power', 'accuracy', 'control', 'short', 'putting', 'tempo'];
const MIN = 40, MAX = 99, PER = 6;
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const rng = s => { let x = (hash(s) % 2147483646) + 1; return () => (x = (x * 16807) % 2147483647) / 2147483647; };
const avg = r => r.reduce((a, b) => a + b, 0) / r.length;
const six = r => Array.isArray(r) && r.length === KEYS.length && r.every(v => typeof v === 'number' && isFinite(v));
const wk = when => (when && isFinite(when.season) && isFinite(when.week) ? (Math.max(1, +when.season) - 1) * PER + Math.max(0, +when.week) : 0);
const NORMAL = [66.67, 69.33, 71.83, 73.83, 75.67, 77.5, 79, 80.33, 81.67, 82.83, 84, 85, 86, 87, 87.83,
88.44, 88.89, 89.33, 89.72, 89.94, 90.33, 90.56, 90.78, 91, 91.06, 91.28, 91.5, 91.56, 91.78, 92];
const RIVAL = 90, GROW = { a: 1, to: 95 };
const rivalAt = when => (when && +when.lt >= 1 && +when.season >= +when.lt && !(G.Tour && G.Tour.LIVING && !G.Tour.LIVING.on) ? Math.min(GROW.to, RIVAL + GROW.a * (Math.floor(+when.season) - when.lt)) : RIVAL);
const normalAt = w => { if (w <= 0) return NORMAL[0]; if (w >= NORMAL.length - 1) return NORMAL[NORMAL.length - 1]; const i = Math.floor(w); return NORMAL[i] + (NORMAL[i + 1] - NORMAL[i]) * (w - i); };
const seedOf = (career, kind) => String(!career ? '' : career.seed != null ? career.seed : career.made != null ? career.made : '') + ':' + kind;
const startSix = career => (career && six(career.start) ? career.start.slice() : null);
const startOverall = career => { const s = career && career.start; return six(s) ? avg(s) : isFinite(s) ? +s : NORMAL[0]; };
const entryOverall = e => (e && six(e.r) ? avg(e.r) : e && isFinite(e.overall) ? +e.overall : null);
function you(when, career) {
const w = typeof when === 'number' ? when : wk(when), H = (career && Array.isArray(career.history)) ? career.history : [];
let o = startOverall(career), best = -Infinity;
for (const e of H) { const ew = wk(e), v = entryOverall(e); if (v != null && ew <= w && ew >= best) { best = ew; o = v; } }
return o;
}
function style(kind, career) {
if (kind === 'rival') return 'all-round';
if (kind !== 'friend') return null;
let s = startSix(career);
if (!s && career && Array.isArray(career.history)) { const e = career.history.find(x => x && six(x.r)); if (e) s = e.r; }
if (s) { const lean = (s[0] + s[1] + s[2]) / 3 - (s[3] + s[4]) / 2; if (Math.abs(lean) >= 1) return lean > 0 ? 'touch' : 'long'; }
return rng(seedOf(career, 'friend:style'))() < 0.5 ? 'touch' : 'long';
}
const params = (kind, career) => {
const r = rng(seedOf(career, kind + ':level'));
if (kind === 'friend') return { lag: 2 + Math.floor(r() * 3), off: Math.round((r() * 2 - 1) * 4) / 4 };
const gap = 8 + Math.round(r() * 8) / 4, meet = 12 + Math.floor(r() * 4);
const s0 = startOverall(career), share = 1 - gap / Math.max(1, normalAt(meet) - NORMAL[0]);
return { gap, meet, share: Math.max(0.2, Math.min(0.8, share)), s0 };
};
function overall(kind, when, career) {
if (kind !== 'friend' && kind !== 'rival') return null;
const w = wk(when), now = you(w, career), pf = params('friend', career), pr = params('rival', career);
const rival = when && when.old ? pr.s0 + pr.gap + pr.share * (normalAt(w) - NORMAL[0]) : rivalAt(when);
const friend = Math.max(now - 2, Math.min(now + 2, you(w - pf.lag, career) + pf.off, rival - 0.5));
return kind === 'friend' ? friend : Math.max(rival, friend + 0.5);
}
const SHAPE = {
touch: [-4, -3, -2, 5, 5, -1],
long: [5, 3, 2, -4, -4, -2],
'all-round': [0, 0, 0, 0, 0, 0],
};
function shapeOf(kind, career) {
const st = style(kind, career), r = rng(seedOf(career, kind + ':shape')), j = kind === 'rival' ? 1.5 : 1;
const v = SHAPE[st].map(x => x + (r() * 2 - 1) * j), m = avg(v);
return v.map(x => x - m);
}
function ratings(kind, when, career) {
if (kind !== 'friend' && kind !== 'rival') return null;
const o = overall(kind, when, career), sh = shapeOf(kind, career);
const raw = sh.map(x => Math.max(MIN, Math.min(MAX, o + x)));
const out = raw.map(Math.floor), want = Math.round(raw.reduce((a, b) => a + b, 0)) - out.reduce((a, b) => a + b, 0);
raw.map((v, i) => [v - Math.floor(v), i]).sort((a, b) => b[0] - a[0]).slice(0, Math.max(0, want)).forEach(([, i]) => { if (out[i] < MAX) out[i]++; });
return out;
}
function traits(kind, career) {
const M = G.Mind, T = M && M.TRAITS ? M.TRAITS.map(t => t.id) : ['closer', 'frontrunner', 'grinder', 'streaky', 'bighitter', 'softhands', 'weatherproof', 'bigstage', 'shortmemory', 'perfectionist'];
const ok = p => (M && M.valid ? M.valid(p) : !(p.includes('grinder') && p.includes('streaky')));
const pick = (k, avoid) => { const r = rng(seedOf(career, k + ':mind'));
for (let n = 0; n < 200; n++) { const a = T[Math.floor(r() * T.length)], b = T[Math.floor(r() * T.length)], p = [a, b]; if (a !== b && ok(p) && !p.some(t => avoid.includes(t))) return p; }
return null; };
const f = pick('friend', []);
if (kind === 'friend') return f;
if (kind === 'rival') return pick('rival', f || []);
return null;
}
G.Companion = { KEYS, NORMAL, RIVAL, GROW, ratings: (kind, when, career) => ratings(kind, when, career), overall, traits, style, you };
})();
