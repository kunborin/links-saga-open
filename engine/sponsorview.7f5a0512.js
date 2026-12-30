(function () {
const W = typeof window !== 'undefined' ? window : globalThis;
const G = (W.G = W.G || {});
const SP = () => G.Sponsor, ART = () => G.Sponsors;
const esc = t => String(t).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
const money = n => (G.Gear && G.Gear.money ? G.Gear.money(n) : '$' + n);
const KEY = [null, 'backer', 'brand', 'headline'];
const LABEL = [null, 'Backer', 'Brand deal', 'Headline sponsor'];
const WEAR = [null, 'cap', 'bag', 'shirt'];
const SAID = { corvane: 'People noticed.', pellwater: 'Good, steady golf.', orvale: 'That moved us.', tallisk: 'We know a sound investment.' };
const HEARD = { mossgate: 'heard about the card.', pipkin: 'put your score in the window.' };
const hash = t => { let h = 2166136261; for (const ch of String(t)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; };
const mark = (c, tier) => { const A = ART(), L = A ? A.MARKS.filter(m => m.tier === tier) : []; return L.length ? L[hash(`${(c && c.made) || 0}:${tier}`) % L.length] : null; };
const name = (c, tier) => { const m = mark(c, tier); return m ? m.name : LABEL[tier] || ''; };
const URL = {};
const img = (pix, k, px, cls) => { if (!pix || typeof document === 'undefined') return ''; const key = pix.rows.join('') + k;
if (!URL[key]) { try { URL[key] = ART().canvas(pix, k).toDataURL(); } catch (e) { return ''; } }
return `<img class="px ${cls || ''}" alt="" width="${px || pix.w * k}" height="${px ? Math.round(px * pix.h / pix.w) : pix.h * k}" src="${URL[key]}">`; };
const badge = (tier, px, bare) => { const A = ART(); return A && KEY[tier] ? img(A.badge(KEY[tier], bare ? {} : { cell: 16 }), 2, px, 'spb') : ''; };
const markImg = (c, tier, form, px) => { const A = ART(), m = mark(c, tier); return A && m ? img(A.mark(m.id, form), 2, px, 'spm') : ''; };
const card = s => !!(s && s.me && s.me.status === 'card');
function of(c, s) {
const R = SP(); if (!R || !s || !Array.isArray(s.log)) return null;
const id = typeof s.id === 'string' ? s.id.slice(0, 24) : '', evs = R.events(s);
if (!evs.length && !card(s)) return null;
const sp = c && c.sp, t0 = sp && sp.at === id ? sp.t0 : R.start(sp, true);
if (!t0) return null;
const w = R.walk(t0, evs), mine = sp && sp.at === id ? sp : null;
if (mine) w.rows = R.paidAt(w.rows, mine.one);
return { t0, evs, w, tier: w.tier, sp: mine };
}
const T = n => SP().TIERS[n];
const terms = (tier, sep = ' · ') => { const t = T(tier); if (!t) return ''; if (tier === 1) return `${money(t.ret)} an event played`;
return [`${money(t.ret)} an event`, t.top10 ? `+${money(t.top10)} a top 10` : '', t.top5 ? `+${money(t.top5)} a top 5` : '', t.win ? `+${money(t.win)} a win` : ''].filter(Boolean).join(sep); };
const keepWords = tier => (tier === 2 ? `${T(2).goal.top10} top 10s this season` : tier === 3 ? `a win or ${T(3).goal.top5} top 5s this season` : 'Yours while you hold a card');
function goalOf(w, tier) {
if (tier === 2) { const m = T(2).goal.top10, n = Math.min(w.top10, m); return { n, m, met: w.top10 >= m, what: 'top 10s', count: `${n} of ${m} top 10s` }; }
if (tier === 3) { const m = T(3).goal.top5, n = Math.min(w.top5, m), win = w.wins >= T(3).goal.win; return { n, m, met: win || w.top5 >= m, win, what: 'top 5s', count: win ? 'a win' : `${n} of ${m} top 5s` }; }
return null;
}
function goal(c, s) {
const o = of(c, s); if (!o) return null; const g = goalOf(o.w, o.tier); if (!g) return null;
return { ...g, tier: o.tier, name: name(c, o.tier), want: keepWords(o.tier), short: g.met ? (g.win ? 'Met · a win' : `${g.n} of ${g.m}`) : `${g.n} of ${g.m}` };
}
const feat = (tier, e) => (tier === 3 ? (e && e.won ? 'a win' : 'three top 5s') : 'two top 10s');
const sumOf = (tier, e, paid) => { const t = T(tier); if (tier === 1) return 'for playing';
const p = [money(t.ret + paid - SP().pay(tier, e))]; if (t.top10 && e.pos <= 10) p.push(`${money(t.top10)} top 10`); if (t.top5 && e.pos <= 5) p.push(`${money(t.top5)} top 5`); if (t.win && e.won) p.push(`${money(t.win)} win`);
return p.length > 1 ? p.join(' + ') : `${p[0]} an event`; };
const why = (w, from, to) => { const p = []; if (from === 3) { const g = goalOf(w, 3); p.push('no win', g.count); } if (to < 2) p.push(goalOf(w, 2).count); return p.join(', '); };
function reviewOf(o) {
const R = SP(), rows = o.w.rows, last = rows[rows.length - 1], r = R.review(o.w);
if (last && last.up && r.tier === o.w.tier) return { from: last.tier, to: r.tier, up: true };
return { from: last && last.up ? last.tier : o.w.tier, to: r.tier, up: false };
}
function sheet(c, s, stop) {
const o = of(c, s), C = []; if (!o) return C;
const i = o.w.rows.findIndex(r => r.stop === stop); if (i < 0) return C;
const row = o.w.rows[i], e = o.evs[i], R = SP();
if (row.pay > 0) C.push({ at: 'pay', gold: true, t: `${esc(name(c, row.tier))}: <b>${money(row.pay)}</b> · ${sumOf(row.tier, e, row.pay)}` });
const done = !!s.done && i === o.w.rows.length - 1, rv = done ? reviewOf(o) : null;
if (row.up && (!done || rv.up)) C.push({ at: 'new', gold: true, t: `${badge(row.up, 16)}New sponsor: <b>${esc(name(c, row.up))}</b> · for ${feat(row.up, e)}` });
else if (!done && row.tier >= 2) {
const before = goalOf(R.walk(o.t0, o.evs.slice(0, i)), row.tier), now = goalOf(R.walk(o.t0, o.evs.slice(0, i + 1)), row.tier);
if (!before.met && (now.n > before.n || now.met)) C.push({ at: 'goal', gold: true, t: `${badge(row.tier, 16)}${esc(name(c, row.tier))} goal: <b>${now.met ? 'Met' : `${now.n} of ${now.m}`}</b> · ${now.met ? now.count : now.what}` });
}
if (done && !rv.up) {
if (s.me && s.me.keep === false) C.push({ at: 'review', gold: false, t: `${badge(rv.from, 16)}Sponsor: <b>Gone</b> · no card` });
else if (rv.from >= 2 && rv.to === rv.from) C.push({ at: 'review', gold: true, t: `${badge(rv.to, 16)}Sponsor: <b>Kept</b> · ${esc(name(c, rv.to))}, ${goalOf(o.w, rv.to).count}` });
else if (rv.to < rv.from) C.push({ at: 'review', gold: false, t: `${badge(rv.to, 16)}Sponsor: <b>Down to ${esc(name(c, rv.to))}</b> · ${why(o.w, rv.from, rv.to)}` });
}
return C;
}
function strip(c, s) {
const o = of(c, s); if (!o) return ''; const t = o.tier, g = goalOf(o.w, t);
return `<div class="spn" id="spStrip" data-tier="${t}">${badge(t, 32)}<span class="spx"><span><b>${esc(name(c, t))}</b> · on your ${WEAR[t]}</span><small>${terms(t)}</small>` +
`<small>${g ? `Keep it: ${keepWords(t).replace(' this season', '')} · ${g.met ? 'met' : `${g.n} of ${g.m}`}` : keepWords(t)}</small></span>${markImg(c, t, 'square', 32)}</div>`;
}
function pays(c, s) {
const o = of(c, s), P = {}; if (!o) return P; const skip = o.sp ? o.sp.skip || 0 : 0;
o.w.rows.forEach((r, i) => { P[r.stop] = i < skip || !(r.pay > 0) ? null : r.pay; }); return P;
}
const evName = (s, stop) => { const rt = G.Season && G.Season.rt ? G.Season.rt(s, stop) : null; return (rt && rt.ev) || ''; };
const the = ev => (/^the /i.test(ev) ? ev : 'the ' + ev);
function letters(c, s) { const o = of(c, s); return o ? o.w.rows.filter(r => r.up >= 2).map(r => ({ tier: r.up, stop: r.stop })) : []; }
function letter(c, s, tier) {
const o = of(c, s); if (!o) return null; const i = o.w.rows.findIndex(r => r.up === tier); if (i < 0) return null;
const stop = o.w.rows[i].stop, tour = (s.stops || []).filter(st => st && st.id !== 'q' && !(st.rt && st.rt.k === 'q')), at = tour.findIndex(st => st.id === stop), nx = at >= 0 && tour[at + 1] ? evName(s, tour[at + 1].id) : '';
const f = feat(tier, o.evs[i]), nm = name(c, tier), mk = mark(c, tier), said = (mk && SAID[mk.id]) || SAID.corvane, ev = evName(s, stop);
return { tier, stop, name: nm, title: `A letter from ${nm}`, when: `${ev ? `After ${the(ev)}` : 'After the event'} · Season ${s.n || 1}`,
body: `${f[0].toUpperCase() + f.slice(1)}. ${said} We would like our name on your ${WEAR[tier]}, from ${nx ? the(nx) : 'next season'} on.`,
label: LABEL[tier], of: `tier ${tier} of 3`, pays: terms(tier, ', '), from: nx || 'Next season', keep: keepWords(tier), head: markImg(c, tier, 'lockup', 96), badge: badge(tier, 32) };
}
function year(c, s) {
const o = of(c, s); if (!o || !s.done) return ''; const R = SP(), lost = s.me && s.me.keep === false, to = lost ? 0 : R.review(o.w).tier, a = name(c, o.t0);
let t;
if (lost) t = `${esc(a)}, gone · no card`;
else if (to === o.t0) t = to >= 2 ? `${esc(a)}, kept · ${goalOf(o.w, to).count}` : `${esc(a)} · yours while you hold a card`;
else if (to > o.t0) { const i = o.w.rows.findIndex(r => r.up === to); t = `${esc(a)} → ${esc(name(c, to))} · ${feat(to, o.evs[i])}`; }
else t = `${esc(a)} → ${esc(name(c, to))} · ${why(o.w, o.t0, to)}`;
return `<div class="w" id="spYear"><dt>Sponsor</dt><dd>${badge(lost ? o.t0 : to, 16)}${t}</dd></div>`;
}
function beat(c) { const m = mark(c, 1); if (!m || !HEARD[m.id]) return null;
return { at: 'beat', gold: false, t: `${badge(1, 16)}<b>${esc(m.name)}</b> ${HEARD[m.id]} Their name on your cap: <b>${money(T(1).ret)}</b> for every event you play. Yours while you hold a card.` }; }
function kept(c, l) { if (!l || !(l.tier >= 2)) return null; const nm = name(c, l.tier);
return { tier: l.tier, name: nm, title: `A letter from ${nm}`, when: l.when, body: l.body, label: LABEL[l.tier], of: `tier ${l.tier} of 3`, pays: terms(l.tier, ', '), from: l.from, keep: keepWords(l.tier), head: markImg(c, l.tier, 'lockup', 96), badge: badge(l.tier, 32) }; }
G.SponsorView = { kept, of, name, mark, sheet, strip, goal, pays, letters, letter, year, badge, terms, keepWords, beat, LABEL };
})();
