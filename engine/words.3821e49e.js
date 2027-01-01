(function () {
const W = typeof window !== 'undefined' ? window : globalThis, G = (W.G = W.G || {});
const HAZARD = {
N1: '{you} won at {course}. I had predicted otherwise, in print. The print stands. So does the win.',
N2: '{you} finished {pos} at {course}. Tidy. Nobody frames tidy, but it pays.',
N3: '{you} led on Saturday night and finished {pos}. Some players are built for Saturday.',
N4: '{you} finished {pos}. The less said the better, so I have said it in one line.',
N5: 'Three quiet weeks for {you}. The swing looks the same. Nobody has told the scores.',
N6: 'Three top tens running for {you}. This column does not do excitement. It is, however, watching.',
N7: '{you} kept a card at the first attempt. Most do not. I checked.',
N8: '{rival} won by {n}. It was never close and nobody pretended it was.',
N9: '{rival} signed for {score} on Sunday. Even the polished ones get rained on.',
N10: '{a1} leads {a2} {a} rounds to {b} when they share a field. One of them keeps count. Possibly both.',
N11: '{you} beat {rival} by {n} this week. {rival} had no comment, which is a comment.',
N12: '{friend} finished {pos}, a career best, and apologized to the scorer for the trouble.',
N13: '{friend} finished {pos}. Still the best company on tour. The tour does not pay for company.',
N14: '{friend} sits {pos} on the points list with {k} events left. It will be a long month.',
N15: '{friend} won. I have checked the card twice. It is real.',
N16: 'A name from the small tour: {rookie}, who won by {n} last week. Remember it. I am told I will have to.',
N17: '{rookie} again. A second win down there. The name keeps climbing whether I print it or not.',
N18: '{rookie} has a card for next season. The veterans say they are not worried. They said it twice.',
N19: 'Next, {course}. {ask}',
N20: 'A major next week at {course}. The field has stopped pretending it is just another one.',
N21: '{winner} is a major champion. The rest of us are a week older.',
N22: 'Two events to the Final. The top forty-five keep their cards. {you} is {pos}. Arithmetic is undefeated.',
N23: 'Wind forecast for {course}. The scoring average will rise. So will the excuses.',
N24: 'Nothing happened this week that will be remembered. That is most weeks. Golf is honest that way.',
N25: '{you} finished {pos} at {course}. Neither a story nor a problem. I have filed it under golf.',
N26: '{pos} for {you}. The middle of the field is a crowded place and, I am told, a living.',
N27: '{you}, {pos}. A check was issued. No further questions were asked.',
N28: 'Another top ten for {you}, {pos} this time. I have run out of ways to say tidy, so I have said it again.',
N29: '{you} was {pos} at {course}. People have started to ask me about it. I have started to answer.',
N30: '{you} finished {pos} at {course}. The course has been asked for its side of the story and is quite satisfied.',
N31: '{pos} for {you}. There is always next week. That is both the comfort and the trouble.',
N32: '{you} won again, at {course}. Once is a week. Twice is a habit. I do not predict habits.',
N33: '{you} was {n} better on Sunday than on Saturday. Most of the field manages it the other way around.',
N34: '{you} went out last on Sunday and came in {pos}. The view from the last group is good. It is also brief.',
N35: '{rival} finished {pos}. No fuss, no errors, no expression. It adds up, annoyingly.',
N36: '{rival} finished {n} ahead of {you}. Neither mentioned it. One of them did not need to.',
N37: '{rival} finished {pos} and described the week as acceptable. It was the longest quote I got.',
N38: '{friend} finished {pos}. Asked how, {friend} credited the weather, the bounce and the playing partners, in that order.',
N39: '{friend} finished {pos}. Signed every autograph asked for. There were four.',
N40: '{friend} finished ahead of {you} this week and has promised not to bring it up. I give it until Thursday.',
N41: 'The Final next, at {course}. Double points, the whole field, and nowhere left to hide a bad month.',
N42: 'A quiet week. The grass grew. Somebody won. I was there and can confirm both.',
};
const TOUR = {
F1: '{name} has the ball on a string. {n} weeks running now.',
F2: 'Whatever {name} had for breakfast, order two.',
F3: '{name} is making this look easy. It is not easy.',
C1: '{name} is looking for something. So far, mostly golf balls.',
C2: 'A quiet few weeks for {name}. It happens to all of them.',
C3: '{name} and the hole are not on speaking terms.',
B1: 'Remember the name: {name} starts the year among the ten best.',
B2: '{name} spent the winter on the range. It shows.',
D1: '{name} slips out of the top ten. The swing is still a lovely thing to watch.',
D2: 'Fewer cameras on {name} this year. Do not look away for long.',
T1: 'There is a new name at the top: {name}.',
R1: '{rival} did not take the winter off.',
R2: 'Word from the range: {rival} is a little better than last year. Again.',
R3: '{rival} is as good as anyone out here now.',
};
const LETTERS = {
L1: { when: 'Your first card', text: "They called the pro shop to tell me. I already knew. I watched every shot on the little TV behind the register. Your card's in a frame by the door. Fix your divot and one more." },
L2: { when: 'Your first win', text: "Watched it back home with the whole clubhouse. Nobody got a word out of me until you'd signed the card. Same again tomorrow?" },
L3: { when: 'A quiet spell', text: "Saw the scores. Come to the park, hit a bucket badly and laugh about it. Don't fix anything this week. Except your divot. And one more." },
L4: { when: 'The night before the last group', text: "Last group out tomorrow. Shine your shoes. They'll put you on TV." },
L5: { when: "Season's end", text: "A whole year out there and you're still you. That's rarer than a win." },
};
const CARD_LINE = 45, WEIGHT = { N8: 3, N15: 3, N11: 2, N36: 2, N12: 2, N14: 2, N9: 1, N13: 1, N10: 1, N40: 1, N35: 0, N37: 0, N38: 0, N39: 0 };
const NUM = ['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten'];
const ord = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const posf = r => (r.tied ? 'T' + r.pos : ord(r.pos));
const fill = (t, o) => t.replace(/\{(\w+)\}/g, (m, k) => (o[k] != null ? o[k] : m));
const surname = n => { const p = String(n || '').trim().split(/\s+/); return p[p.length - 1] || 'The newcomer'; };
function column(s, i, o = {}) {
const S = G.Season, st = s.stops[i]; if (!st || !st.done || !st.res || i === 0) return null;
const H = (s.hazard = s.hazard || { used: [], cols: {}, last: null, n: 0 });
if (H.cols[st.id]) return { stop: st.id, lines: H.cols[st.id] };
const RT = S.route(s), rt = RT[i], nm = c => S.name(s, c), cn = id => (o.course ? o.course(id) : id);
const row = c => st.res.find(r => r.cid === c) || null, me = row('me'), rv = row('rival'), fr = row('friend');
const tour = s.stops.map((x, k) => ({ x, k })).filter(e => RT[e.k].k !== 'q'), at = tour.findIndex(e => e.k === i), left = tour.length - 1 - at;
const before = tour.slice(0, at).map(e => e.x), mine = c => before.map(x => x.res && x.res.find(r => r.cid === c)).filter(Boolean);
const next = at + 1 < tour.length ? tour[at + 1] : null, nrt = next ? RT[next.k] : null;
const table = S.standings(s), place = c => (table.find(t => t.cid === c) || {}).place || null;
const slots = { you: surname(o.you || nm('me')), rival: nm('rival'), friend: nm('friend'), rookie: o.rookie || '', course: cn(st.course) };
const free = id => !H.used.includes(id), ago = id => H.used.lastIndexOf(id), out = [];
const put = (id, extra, key) => { out.push({ id, text: fill(HAZARD[id], { ...slots, ...extra }) }); H.used.push(key || id); };
const turn = L => L.find(c => free(c[2] || c[0])) || L.slice().sort((a, b) => ago(a[2] || a[0]) - ago(b[2] || b[0]))[0] || null;
if (me) {
const sat = c => (st.R[c] ? st.R[c][0] : null), led = sat('me') != null && sat('me') === Math.min(...st.entrants.map(sat).filter(v => v != null));
const last3 = [...mine('me').slice(-2), me], run = f => last3.length === 3 && last3.every(f), pos = { pos: posf(me) };
const R2 = st.R.me || [], up = R2[0] != null && R2[1] != null ? R2[0] - R2[1] : 0;
if (me.pos === 1) put(turn([...(mine('me').some(r => r.pos === 1) ? [['N32']] : []), ['N1']])[0], pos);
else {
const place = me.pos <= 10 ? ['N2', 'N28', 'N29'] : me.pos <= 30 ? ['N25', 'N26', 'N27'] : ['N4', 'N30', 'N31'];
const form = turn([['N7', !next && s.n === 1 && !!s.me.keep], ['N3', led], ['N34', !led && !!(st.sun && st.sun.last)], ['N6', run(r => r.pos <= 10)], ['N5', run(r => r.pos > 30)],
['N33', up >= 3, { n: NUM[up] || up }], ...place.map(id => [id, true])].filter(c => c[1]).map(([id, , x]) => [id, { ...pos, ...x }]));
if (form) put(form[0], form[1]);
}
}
{
const second = st.res.find(r => r.pos > 1), R = [], F = [];
if (rv) {
if (rv.pos === 1 && !st.playoff && second && second.tp - rv.tp >= 1) R.push(['N8', { n: NUM[second.tp - rv.tp] || second.tp - rv.tp }]);
if (me && rv.tp - me.tp >= 3) R.push(['N11', { n: NUM[rv.tp - me.tp] || rv.tp - me.tp }]);
if (me && me.tp - rv.tp >= 3 && rv.pos > 1) R.push(['N36', { n: NUM[me.tp - rv.tp] || me.tp - rv.tp }]);
if (rv.pos > 1 && rv.pos <= 10) R.push(['N35', { pos: posf(rv) }]);
if (rv.pos > 10 && rv.pos <= 30) R.push(['N37', { pos: posf(rv) }]);
if (rv.pos > 30 && st.R.rival && st.R.rival[1] != null) R.push(['N9', { score: st.R.rival[1] }]);
const v = s.vs && s.vs.rival; if (me && v && v.w !== v.l) R.push(['N10', v.l > v.w ? { a1: slots.rival, a2: slots.you, a: v.l, b: v.w } : { a1: slots.you, a2: slots.rival, a: v.w, b: v.l }]);
}
if (fr) {
const earlier = mine('friend').map(r => r.pos), best = Math.min(o.friendBest || 999, ...earlier);
if (fr.pos === 1) F.push(['N15', {}]);
const isBest = fr.pos > 1 && fr.pos <= 30 && (earlier.length || o.friendBest) && fr.pos < best;
if (isBest) F.push(['N12', { pos: posf(fr) }]);
if (fr.pos > 1 && fr.pos <= 10 && !isBest) F.push(['N38', { pos: posf(fr) }]);
if (fr.pos > 10 && fr.pos <= 30) F.push(['N39', { pos: posf(fr) }]);
if (me && fr.pos > 1 && fr.tp < me.tp) F.push(['N40', {}]);
if (left === 3 && place('friend') && Math.abs(place('friend') - CARD_LINE) <= 5) F.push(['N14', { pos: ord(place('friend')), k: NUM[left] }]);
if (fr.pos > 30) F.push(['N13', { pos: posf(fr) }]);
}
const rank = c => (WEIGHT[c[0]] === 3 ? 1e6 : free(c[0]) ? 1000 + WEIGHT[c[0]] : -ago(c[0])), top = L => L.slice().sort((a, b) => rank(b) - rank(a))[0] || null, r = top(R), f = top(F);
const pick = r && f ? (rank(r) !== rank(f) && (rank(r) >= 1000 || rank(f) >= 1000) ? (rank(r) > rank(f) ? 'r' : 'f') : H.last === 'r' ? 'f' : 'r') : r ? 'r' : f ? 'f' : null;
if (pick) { const [id, x] = pick === 'r' ? r : f; put(id, x); H.last = pick; }
}
if (o.rookie && s.n >= 2 && (H.n - (H.rk == null ? -3 : H.rk)) >= 3 && !(rt.major && rt.k === 'e' && next)) {
const id = ['N16', 'N17'].find(free); if (id) { put(id, { n: NUM[2 + (s.n + at) % 3] }); H.rk = H.n; }
}
if (S.formAt && s.lt && out.length < 3 && !(rt.major && rt.k === 'e') && (H.fm == null || H.n - H.fm >= 2)) {
const said = H.fw || [], turned = k => [0, 1, 2].map(j => k + (1 + (j + s.n) % 3)).find(free), on = st.res.filter(r => (s.roster[r.cid] || {}).kind === 'pro' && !said.includes(r.cid)).map(r => ({ r, f: S.formAt(s, r.cid, i) })).filter(e => e.f && e.f.at >= 2 && e.f.at <= at + 1);
const hot = on.filter(e => e.f.dir > 0 && e.r.pos <= 10).sort((a, b) => a.r.pos - b.r.pos)[0], cold = on.filter(e => e.f.dir < 0 && e.r.pos > 30).sort((a, b) => (place(a.r.cid) || 999) - (place(b.r.cid) || 999))[0];
const c = [[hot, turned('F')], [cold, turned('C')]].filter(e => e[0] && e[1]).sort((a, b) => (a[1][0] === H.fk ? 1 : 0) - (b[1][0] === H.fk ? 1 : 0))[0];
if (c) { const [e, id] = c, n = NUM[e.f.at]; out.push({ id, text: fill(TOUR[id], { name: nm(e.r.cid), n: n[0].toUpperCase() + n.slice(1) }) }); H.used.push(id); H.fm = H.n; H.fk = id[0]; H.fw = [...said, e.r.cid]; }
}
{
const major = rt.major && rt.k === 'e', winner = st.res[0] ? nm(st.res[0].cid) : '';
const wind = next && Array.isArray(next.x.wx) && next.x.wx.slice(0, S.daysOf(next.x)).includes('gale');
const nk = id => id + ':' + (next ? next.x.course : ''), nc = next ? cn(next.x.course) : '';
if (major) put('N21', { winner });
if (next) {
const nx = turn([['N41', left === 1], ['N20', nrt.major && nrt.k === 'e', nk('N20')], ['N22', left === 2 && !!me, null, { pos: ord(place('me') || table.length) }], ['N23', wind],
['N19', true, nk('N19'), { ask: o.ask ? o.ask(next.x.course) || '' : '' }]].filter(c => c[1]).map(([id, , key, x]) => [id, { course: nc, ...x }, key || id]));
if (nx) put(nx[0], nx[1], nx[2]);
}
}
if (!out.length) put(turn([['N24'], ['N42']])[0], {});
for (const l of out) l.text = l.text.replace(/\s+$/, '');
H.cols[st.id] = out; H.n++;
return { stop: st.id, lines: out };
}
function winter(s) {
const S = G.Season, H = s.hazard || { used: [], cols: {}, last: null, n: 0 }, w = H.winter ? null : S.winter && s.lt ? S.winter(s) : null;
if (H.winter) return { stop: 'winter', lines: H.winter }; if (!w) return null;
const out = [], put = (id, o) => out.push({ id, text: fill(TOUR[id], o) }), by = k => (s.n + k) % 2 + 1, up = w.up.filter(c => c !== w.first);
if (w.first) put('T1', { name: S.name(s, w.first) });
up.slice(0, 2).forEach((c, k) => put('B' + by(k), { name: S.name(s, c) }));
if (w.down.length && out.length < (w.rival ? 3 : 4)) put('D' + by(0), { name: S.name(s, w.down[0]) });
if (w.rival) put(w.rival === 95 ? 'R3' : (s.n - s.lt) % 2 ? 'R1' : 'R2', { rival: S.name(s, 'rival') });
if (!out.length) return null;
s.hazard = H; H.winter = out; return { stop: 'winter', lines: out };
}
function letters(s, has = () => false) {
const due = [], add = (id, stop) => { if (!has(id) && !due.some(d => d.id === id)) due.push({ id, stop: stop || '' }); };
const evs = s.log.filter(n => n.t === 'ev' && n.stop !== 'q' && n.pos);
if (s.me.status === 'card' && s.q && s.q.cards.includes('me')) add('L1', 'q');
const win = evs.find(n => n.won); if (win) add('L2', win.stop);
for (let k = 4; k < evs.length; k++) if (evs.slice(k - 4, k + 1).every(n => n.pos > 30)) { add('L3', evs[k].stop); break; }
const sat = s.log.find(n => n.t === 'sat' && n.last); if (sat) add('L4', sat.stop);
if (s.done && s.me.keep && evs.length) add('L5', 'final');
return due;
}
G.Words = { HAZARD, TOUR, LETTERS, column, winter, letters, surname };
})();
