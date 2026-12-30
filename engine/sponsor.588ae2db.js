(function () {
const W = typeof window !== 'undefined' ? window : globalThis;
const G = (W.G = W.G || {});
const TIERS = [
null,
{ n: 1, ret: 2, top10: 0, top5: 0, win: 0 },
{ n: 2, ret: 3, top10: 2, top5: 0, win: 0, earn: { top10: 2, of: 4 }, goal: { top10: 3 } },
{ n: 3, ret: 4, top10: 0, top5: 3, win: 5, earn: { top5: 3, win: 1 }, goal: { top5: 4, win: 1 } },
];
const fin = e => !!e && Number.isFinite(e.pos) && e.pos >= 1;
const t10 = e => fin(e) && e.pos <= 10, t5 = e => fin(e) && e.pos <= 5, won = e => fin(e) && !!e.won;
const pay = (n, e) => { const T = TIERS[n]; if (!T || !fin(e)) return 0; return T.ret + (t10(e) ? T.top10 : 0) + (t5(e) ? T.top5 : 0) + (won(e) ? T.win : 0); };
const events = s => (s && Array.isArray(s.log) ? s.log : []).filter(x => x && x.t === 'ev' && x.stop !== 'q').map(x => ({ stop: x.stop, pos: Number.isFinite(x.pos) ? x.pos : null, won: !!x.won }));
function walk(t0, evs) {
let tier = t0 | 0, n10 = 0, n5 = 0, nw = 0; const last = [], rows = [];
for (const e of evs) {
const p = pay(tier, e); rows.push({ stop: e.stop, tier, pay: p });
if (t10(e)) n10++; if (t5(e)) n5++; if (won(e)) nw++;
last.push(t10(e)); if (last.length > TIERS[2].earn.of) last.shift();
if (tier >= 1) {
if (tier < 3 && (won(e) || n5 >= TIERS[3].earn.top5)) { tier = 3; rows[rows.length - 1].up = 3; }
else if (tier < 2 && last.filter(Boolean).length >= TIERS[2].earn.top10) { tier = 2; rows[rows.length - 1].up = 2; }
}
}
return { rows, tier, top10: n10, top5: n5, wins: nw, total: rows.reduce((a, r) => a + r.pay, 0) };
}
const paidAt = (rows, one) => { const k = one ? rows.findIndex(r => r.stop === one) : -1; return k < 0 ? rows : rows.map((r, i) => (i <= k && r.tier && r.pay > 0 ? { ...r, pay: r.pay - 1 } : r)); };
function review(w) {
const last = w.rows && w.rows.length ? w.rows[w.rows.length - 1] : null;
if (last && last.up) return { held: w.tier, tier: w.tier, met: null, carried: true };
let tier = w.tier; const held = tier; let met = null;
if (tier === 3) { met = w.wins >= TIERS[3].goal.win || w.top5 >= TIERS[3].goal.top5; if (!met) tier = 2; }
if (tier === 2) { const m2 = w.top10 >= TIERS[2].goal.top10; if (held === 2) met = m2; if (!m2) tier = 1; }
return { held, tier, met };
}
const start = (sp, card) => (!card ? 0 : sp && sp.keep && sp.end >= 1 ? sp.end : 1);
const payAt = (t0, s, stop, skip) => { const w = walk(t0, events(s)).rows, i = w.findIndex(x => x.stop === stop); return i >= (skip || 0) ? w[i].pay : 0; };
const open = (prev, id, s, card) => (s.done && !prev ? null : { at: id, t0: start(prev, card), end: null, keep: false, skip: events(s).length, seen: 0, one: '' });
G.Sponsor = { TIERS, pay, events, walk, paidAt, review, start, payAt, open };
})();
