(() => {
const G = (window.G = window.G || {}), C = {}, S = () => G.Season;
C.NAME = 'Royal Cup';
C.on = (() => { try { return /[?&]cup=1(&|$)/.test(location.search) || (window.LinksSave ? window.LinksSave.store : localStorage).getItem('links.cup.test') === '1'; } catch (e) { return false; } })();
C.SIDES = ['us', 'intl']; C.SIDE = { us: 'USA', intl: 'International' };
C.TEAM = 12; C.PAIRS = 6; C.POINTS = C.PAIRS + C.TEAM; C.HOLES = 18;
C.LEAD1 = 2;
C.GAP = 0.8;
C.TWOPUTT = 40;
C.IN = 99;
C.UNDER = 3;
C.DATE = [10, 17];
C.XP = { rate: 1.5, round: 200, match: 75, cup: 130 };
const other = side => (side === 'us' ? 'intl' : 'us');
C.other = other;
C.side = nat => (!nat ? null : nat === 'United States' ? 'us' : 'intl');
C.score = (w, of = C.HOLES) => {
let up = 0, n = 0; for (const c of String(w || '')) { n++; up += c === '+' ? 1 : c === '-' ? -1 : 0; if (n <= of && Math.abs(up) > of - n) break; if (n > of && up) break; }
const left = Math.max(0, of - n), over = Math.abs(up) > left && (n > 0), extra = Math.max(0, n - of);
return { n, up, left, over, extra, level: n >= of && !up, dormie: !over && !!up && Math.abs(up) === left && left > 0 };
};
C.txt = (w, of = C.HOLES) => {
const m = C.score(w, of), a = Math.abs(m.up);
if (m.level) return 'tied'; if (!m.over) return ''; if (m.extra) return `at the ${m.n}${th(m.n)}`;
return m.left ? `${a}&${m.left}` : `${a} up`;
};
const th = n => (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
C.flip = w => String(w || '').replace(/[+-]/g, c => (c === '+' ? '-' : '+'));
C.tie = cup => !!cup && (cup.day === 1 || !!cup.half);
const winner = (w, half) => { const u = C.score(w).up; return u > 0 ? 'us' : u < 0 ? 'intl' : half ? 'half' : null; };
C.hole = (me, op) => {
const a = me.out ? 99 : me.n, b = op.out ? 99 : op.n, mi = me.in || me.out, oi = op.in || op.out;
if (mi && oi) return a < b ? '+' : a > b ? '-' : '0';
if (mi) return a === 99 ? null : b + 1 > a ? '+' : null;
if (oi) return b === 99 ? null : a + 1 > b ? '-' : null;
return null;
};
C.gives = (me, op) => !me.in && !me.out && !!me.green && me.ft <= C.TWOPUTT && me.n + 2 < (op.out ? 99 : op.in ? op.n : op.n + 1);
const natOf = (s, c) => (c === 'me' || c === 'friend' || c === 'rival' ? (s.cup && s.cup.nat) || (s.roster.me && s.roster.me.nat) || '' : (s.roster[c] && s.roster[c].nat) || '');
C.needNat = s => !(s && s.roster && s.roster.me && s.roster.me.nat);
C.list = (s, side) => S().standings(s).filter(x => s.roster[x.cid] && (C.side(natOf(s, x.cid)) || 'intl') === side).map((x, i) => ({ cid: x.cid, pts: x.pts, place: x.place, n: i + 1 }));
C.teams = s => {
const T = {};
for (const side of C.SIDES) {
const L = C.list(s, side), T12 = L.slice(0, C.TEAM).map(x => x.cid);
if (T12.length < C.TEAM) {
const avg = c => { const r = S().ratingsAt(s, c) || [0]; return r.reduce((a, b) => a + b, 0) / r.length; };
const rest = Object.keys(s.roster).filter(c => c !== 'me' && !T12.includes(c) && (C.side(natOf(s, c)) || 'intl') === side).sort((a, b) => avg(b) - avg(a));
while (T12.length < C.TEAM && rest.length) T12.push(rest.shift());
}
T[side] = T12;
}
return T;
};
C.me = s => {
const side = C.side(natOf(s, 'me')) || 'intl', L = C.list(s, side), m = L.find(x => x.cid === 'me'), last = L[C.TEAM - 1];
const inn = !!m && m.n <= C.TEAM;
return { side, in: inn, n: m ? m.n : null, pts: m ? m.pts : 0, line: last ? last.pts : 0, short: inn || !last ? 0 : Math.max(0, last.pts - (m ? m.pts : 0)) };
};
C.ABROAD = ['redgum', 'thornveld', 'whinmouth', 'twinburns', 'kilbrannagh', 'hollin', 'altmatten', 'hinoki', 'lotuslakes'];
C.home = course => (C.ABROAD.includes(course) ? 'intl' : 'us');
C.course = s => {
const st = s.stops.filter(x => x.id !== 'q' && x.done && S().PARS[x.course] && S().PARS[x.course].length === 18 && !(x.rt && x.rt.fill === 'sim'));
const pool = st.length ? st : s.stops.filter(x => S().PARS[x.course] && S().PARS[x.course].length === 18), want = (s.n || 1) % 2 ? 'us' : 'intl';
let L = pool.filter(x => C.home(x.course) === want); if (!L.length) L = pool;
const was = S().past().filter(p => p && p.id !== s.id && p.cup).map(p => p.cup.course)[0], N = L.filter(x => x.course !== was); if (N.length) L = N;
return L[Math.floor(S().seeded(`${s.id}:cup:course`)() * L.length)];
};
const strength = s => {
const k = s.stops.findIndex(x => x.id !== 'q' && x.course === s.cup.course && Array.isArray(x.entrants)); if (k < 0) return () => null;
const L = s.stops.slice(), T = s.cup.teams; L[k] = { ...L[k], entrants: [...new Set([...L[k].entrants, ...T.us, ...T.intl])] };
const f = S().tOf({ ...s, stops: L }, L[k]); return c => f(c) || null;
};
const pair = (s, q, ids) => {
const Q = ids.map(c => q(c)), ok = Q.every(Boolean), r6 = ids.map(c => S().ratingsAt(s, c)).reduce((a, b) => a.map((v, i) => (v + b[i]) / 2));
return { r6, q: ok ? { m: (Q[0].m + Q[1].m) / 2, sd: Q[0].sd } : null };
};
function play(s, stop, wx, d, us, intl, q, key) {
const card = ids => {
if (ids.length === 1) { const x = q(ids[0]); return S().simHoles(`${s.id}:cup:${key}`, stop, d, s.roster[ids[0]], wx, S().ratingsAt(s, ids[0]), x && { m: x.m, sd: x.sd }); }
const p = pair(s, q, ids); return S().simHoles(`${s.id}:cup:${key}`, stop, d, { id: ids.join('+'), r: p.r6 }, wx, p.r6, p.q);
};
const A = card(us), B = card(intl); let w = '';
for (let i = 0; i < C.HOLES; i++) { w += A[i] < B[i] ? '+' : A[i] > B[i] ? '-' : '0'; if (C.score(w).over) break; }
return w;
}
const pts = (L, side) => L.reduce((a, m) => a + (m.won === side ? 1 : m.won === 'half' ? 0.5 : 0), 0);
function draw(s, cup, d, list, ok, goal) {
const q = strength(s), stop = { id: 'cup', course: cup.course }, wx = cup.wx[d], L = list.filter(m => !m.me);
const once = (m, key) => { const w = play(s, stop, wx, d, m.us, m.intl, q, key); return { w, won: winner(w, true) }; };
let R = null;
for (let k = 0; k < 400; k++) { R = L.map((m, i) => once(m, `${d}:${k}:${i}`)); if (!ok || ok(pts(R, 'us'))) break; }
if (ok) for (let k = 0; k < 4000 && !ok(pts(R, 'us')); k++) {
const gap = goal - pts(R, 'us'), i = k % L.length, n = once(L[i], `${d}:x${k}:${i}`), v = x => (x.won === 'us' ? 1 : x.won === 'half' ? 0.5 : 0), step = v(n) - v(R[i]);
if (step * gap > 0 && Math.abs(step) <= Math.abs(gap)) R[i] = n;
}
L.forEach((m, i) => Object.assign(m, R[i]));
return list;
}
C.PATHS = ['back', 'slip', 'level'];
C.path = s => { const was = S().past().filter(p => p && p.id !== s.id && p.cup && p.cup.path).map(p => p.cup.path)[0], L = C.PATHS.filter(x => x !== was); return L[Math.floor(S().seeded(`${s.id}:cup:path`)() * L.length)]; };
C.lead = (L, side, from) => {
const E = L.map((m, i) => ({ m, t: m.w.length - (L.length - i) * C.GAP })).sort((a, b) => a.t - b.t); let v = from;
return E.map(({ m }) => (v += m.won === 'half' ? 0 : m.won === side ? 1 : -1));
};
function order(s, cup, list) {
const r = S().seeded(`${s.id}:cup:order`), mine = list[list.length - 1], L = list.slice(0, -1), from = pts(cup.d1, cup.side) - pts(cup.d1, other(cup.side));
const cost = A => {
const v = C.lead(A, cup.side, from), lo = Math.min(...v), hi = Math.max(...v), n = v.length, at = v.indexOf(cup.path === 'back' ? lo : hi); let run = 0, long = 0, was = 0;
v.forEach((x, i) => { const d = x - (i ? v[i - 1] : from); run = d && d === was ? run + 1 : d ? 1 : 0; was = d; long = Math.max(long, run); });
const mid = at < 3 ? 3 - at : at > n - 3 ? at - n + 3 : 0, over = Math.max(0, long - 3) * 4;
if (cup.path === 'back') return over + Math.abs(lo + 3) * 2 + Math.max(0, hi - Math.max(1, from)) + mid;
if (cup.path === 'slip') return over + Math.abs(hi - 3) * 2 + Math.max(0, Math.min(-1, from) - lo) + mid;
return over + v.slice(3).reduce((a, x) => a + Math.max(0, Math.abs(x) - 1), 0) * 2 + (hi - lo) / 4;
};
let best = L, c = cost(L); for (let k = 0; k < 600 && c > 0; k++) { const A = shuffle(L, r), x = cost(A); if (x < c) { best = A; c = x; } }
return [...best, mine];
}
const shuffle = (L, r) => { const A = L.slice(); for (let i = A.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [A[i], A[j]] = [A[j], A[i]]; } return A; };
C.partner = s => {
const T = s.cup.teams[s.cup.side].filter(c => c !== 'me'), two = (s.n || 1) % 2 ? ['friend', 'rival'] : ['rival', 'friend'];
return two.find(c => T.includes(c)) || T[0];
};
function pairings(s, mine) {
const cup = s.cup, r = S().seeded(`${s.id}:cup:pairs`), L = [];
let A = cup.teams.us, B = cup.teams.intl, last = null;
if (mine) {
const side = cup.side, opp = other(side), P = C.partner(s), own = cup.teams[side].filter(c => c !== 'me' && c !== P), them = cup.teams[opp];
const two = shuffle(them.slice(1), r).slice(0, 2), rest = them.filter(c => !two.includes(c));
last = { [side]: ['me', P], [opp]: two, me: true };
A = side === 'us' ? own : rest; B = side === 'us' ? rest : own;
}
A = shuffle(A, r); B = shuffle(B, r);
for (let i = 0; i + 1 < A.length; i += 2) L.push({ us: [A[i], A[i + 1]], intl: [B[i], B[i + 1]] });
if (last) L.push(last);
return L;
}
function singles(s, mine) {
const cup = s.cup, r = S().seeded(`${s.id}:cup:singles`);
let A = cup.teams.us, B = cup.teams.intl, last = null;
if (mine) {
const side = cup.side, opp = other(side), best = cup.teams[opp][0];
last = { [side]: ['me'], [opp]: [best], me: true };
const own = cup.teams[side].filter(c => c !== 'me'), rest = cup.teams[opp].slice(1); A = side === 'us' ? own : rest; B = side === 'us' ? rest : own;
}
A = shuffle(A, r); B = shuffle(B, r);
const L = A.map((c, i) => ({ us: [c], intl: [B[i]] })); if (last) L.push(last);
return L;
}
C.stage = s => {
if (!C.on || !s || !s.done) return null; const c = s.cup;
if (!c) return C.needNat(s) ? 'nat' : null;
return c.done ? 'done' : !c.say ? 'invite' : !c.d1.some(m => m.me && m.won) ? 'r1' : 'r2';
};
C.open = (s, o = {}) => {
if (!C.on || !s || !s.done || s.cup) return s && s.cup; if (C.needNat(s) && o.nat == null) return null;
const cup = (s.cup = { v: 1, nat: o.nat || (s.roster.me && s.roster.me.nat) || '' }), me = C.me(s), st = C.course(s);
Object.assign(cup, { side: me.side, me, course: st.course, teams: C.teams(s), say: null, d1: null, d2: null, done: false });
cup.wx = S().weathers(s.id, { id: 'cup', course: st.course, ...(st.rt ? { rt: st.rt } : {}) }).slice(0, 2);
if (!me.in) without(s, 'out');
S().save(s); return cup;
};
C.answer = (s, yes) => {
const cup = s && s.cup; if (!cup || cup.say || cup.done) return cup;
if (!yes) { without(s, 'no'); S().save(s); return cup; }
cup.say = 'yes'; cup.d1 = draw(s, cup, 0, pairings(s, true), p => Math.abs(2 * p - (C.PAIRS - 1)) <= C.LEAD1, (C.PAIRS - 1) / 2);
S().save(s); return cup;
};
function without(s, say) {
const cup = s.cup; cup.say = say; if (say === 'no') { const L = C.list(s, cup.side).filter(x => x.cid !== 'me').map(x => x.cid); cup.teams[cup.side] = L.slice(0, C.TEAM); }
cup.d1 = draw(s, cup, 0, pairings(s, false)); cup.d2 = draw(s, cup, 1, singles(s, false)); finish(s);
}
function finish(s) {
const cup = s.cup, all = [...cup.d1, ...cup.d2], us = pts(all, 'us'), intl = pts(all, 'intl');
cup.pts = { us, intl };
if (us === intl && cup.half && cup.say === 'yes') { cup.last = true; cup.won = cup.d2.find(m => m.me).won; }
else if (us === intl) { const q = strength(s), st = { id: 'cup', course: cup.course }, A = cup.teams.us[0], B = cup.teams.intl[0]; let w = '0'; for (let k = 0; k < 40 && !C.score(w).up; k++) w = play(s, st, cup.wx[1], 1, [A], [B], q, `po:${k}`); cup.po = { us: A, intl: B }; cup.won = C.score(w).up < 0 ? 'intl' : 'us'; }
else cup.won = us > intl ? 'us' : 'intl';
cup.done = true;
const P = S().past(), e = P.find(p => p.id === s.id), mine = L => { const m = (L || []).find(x => x.me); return m ? (m.won === 'half' ? 'half' : m.won === cup.side ? 'won' : 'lost') : null; };
if (e) { e.cup = { course: cup.course, side: cup.side, us, intl, won: cup.won, say: cup.say, ...(cup.path ? { path: cup.path } : {}), ...(cup.say === 'yes' ? { my: [mine(cup.d1), mine(cup.d2)] } : {}), ...(cup.last ? { last: true } : {}), ...(cup.say === 'yes' && cup.won === cup.side ? won12(s) : {}) }; put(S().KEY.past, P); }
s.log.push({ t: 'cup', won: cup.won === cup.side, say: cup.say, us, intl });
}
const won12 = s => { const cup = s.cup, P = (cup.d1.find(m => m.me) || {})[cup.side].find(c => c !== 'me'), L = cup.teams[cup.side].filter(c => c !== 'me' && c !== P); return { n: s.n || 1, nat: natOf(s, 'me'), mates: [P, ...L].map(c => person(s, c)) }; };
const LS = () => (window.LinksSave ? window.LinksSave.store : localStorage);
const put = (k, v) => { try { LS().setItem(k, JSON.stringify(v)); } catch (e) { } };
const overall = r => Math.round(r.reduce((a, b) => a + b, 0) / r.length);
const rated = (s, c) => {
if (c === 'me') try { const p = JSON.parse(LS().getItem('linksgolfer.player.v2')), r = G.Tour.KEYS.map(k => +p[k]); if (r.every(isFinite)) return overall(r); } catch (e) { }
return overall(S().ratingsAt(s, c));
};
C.result = (s, d, w, gone) => {
const cup = s && s.cup; if (!cup || cup.done || cup.say !== 'yes') return cup;
const L = d === 0 ? cup.d1 : cup.d2, m = L && L.find(x => x.me); if (!m || m.won || (d === 1 && !cup.d2)) return cup;
const u = cup.side === 'us' ? w : C.flip(w), sc = C.score(u), won = gone ? other(cup.side) : sc.over || sc.level ? winner(u, d === 0 || cup.half) : null;
if (!won) return cup;
m.w = u; m.won = won; if (gone) m.gone = true;
if (d === 0) {
if (rated(s, cup.teams[other(cup.side)][0]) - rated(s, 'me') >= C.UNDER) cup.half = true;
const goal = (C.POINTS - 1) / 2 + (cup.half ? (cup.side === 'us' ? 0.5 : -0.5) : 0) - pts(cup.d1, 'us');
cup.path = C.path(s); cup.d2 = order(s, cup, draw(s, cup, 1, singles(s, true), p => p === goal, goal));
} else finish(s);
S().save(s); return cup;
};
C.sync = (s, LR) => {
if (!C.on || !s || !s.done) return null;
const cup = s.cup; if (cup && cup.say === 'yes' && !cup.done && LR) for (const d of [0, 1]) {
const c = LR.history().find(x => x.cup && x.season && x.season.id === s.id && x.season.stop === 'cup' && x.season.day === C.dayId(d));
if (c) C.result(s, d, c.cup.w, !!c.quit);
}
return C.stage(s);
};
C.dayId = d => `cup${d + 1}`;
C.live = (s, LR) => { const r = LR && LR.current(), d = C.stage(s) === 'r1' ? 0 : C.stage(s) === 'r2' ? 1 : -1; return r && !r.done && d >= 0 && r.sday && r.sday.id === s.id && r.sday.stop === 'cup' && r.sday.day === C.dayId(d) ? r : null; };
C.launch = s => {
const at = C.stage(s), d = at === 'r1' ? 0 : at === 'r2' ? 1 : -1; if (d < 0) return null;
const cup = s.cup, m = (d ? cup.d2 : cup.d1).find(x => x.me), opp = other(cup.side), wk = s.stops.length - 1, st = s.stops.find(x => x.course === cup.course && x.id !== 'q') || s.stops[wk], rt = S().rt(s, st.id) || {};
const mates = m[cup.side].filter(c => c !== 'me'), names = { us: m.us.map(c => nm(s, c)), intl: m.intl.map(c => nm(s, c)) }, grp = [...mates, ...m[opp]];
return {
id: s.id, stop: 'cup', day: C.dayId(d), n: 0, ev: C.NAME, evk: 'cup', major: false, first: st.id, relaxed: S().relaxedNow(), wx: cup.wx[d],
doy: 290 + d, date: C.DATE, ground: rt.ground || 'normal', cut: null, playoff: false, cutLabel: '', me: { pre: 0, conf: 0 }, field: [],
group: grp.map(c => { const p = s.roster[c]; return { cid: c, pre: 0, r: S().ratingsAt(s, c, wk), ...(p.kind !== 'pro' || !(G.Cast && G.Cast.find(c)) ? { hopeful: { name: p.name, nat: natOf(s, c), seed: p.seed || c } } : {}), ...(p.custom ? { custom: { look: p.custom.look, hand: p.custom.hand } } : {}) }; }),
cup: { v: 1, day: d + 1, side: cup.side, ...(d && cup.half ? { half: true } : {}), mates, names, pts: before(cup, d), rest: (d ? cup.d2 : cup.d1).map((x, i, L) => (x.me ? null : { us: x.us.map(c => nm(s, c)), intl: x.intl.map(c => nm(s, c)), w: x.w, at: cup.half && d ? C.IN : L.length - 1 - i })).filter(Boolean) },
};
};
const nm = (s, c) => (s.roster[c] ? s.roster[c].name : c);
const before = (cup, d) => (d ? { us: pts(cup.d1, 'us'), intl: pts(cup.d1, 'intl') } : { us: 0, intl: 0 });
const row = (us, intl, w, thru, me) => { const x = w.slice(0, thru), sc = C.score(x), done = sc.over || sc.n >= C.HOLES && thru >= w.length && (!me || me === 'half'); return { us, intl, up: sc.up, thru: sc.n, done, won: done ? winner(x, true) : null, res: done ? C.txt(x) : '', ...(me ? { me: true } : {}) }; };
C.board = (cup, k, end) => {
const B = { us: cup.pts.us, intl: cup.pts.intl, out: 0, rows: [] }, m = cup.names;
for (const x of cup.rest) B.rows.push(row(x.us, x.intl, x.w, end ? x.w.length : Math.min(x.w.length, Math.max(0, Math.floor(k + x.at * C.GAP)))));
if (m) { const w = cup.side === 'us' ? cup.w || '' : C.flip(cup.w || ''); B.rows.push(row(m.us, m.intl, w, w.length, C.tie(cup) ? 'half' : true)); }
for (const r of B.rows) if (!r.done) B.out++; else if (r.won === 'half') { B.us += 0.5; B.intl += 0.5; } else B[r.won]++;
return B;
};
C.fmt = v => (v % 1 ? `${Math.floor(v) || ''}½` : String(v));
C.next = card => {
const cup = card.cup, sc = C.score(cup.w); if (sc.over) return 0;
if (sc.n >= C.HOLES) return C.tie(cup) ? 0 : cup.then[(sc.n - C.HOLES) % cup.then.length];
for (let k = 0; k < card.nHoles; k++) { const n = (card.startHole - 1 + k) % 18 + 1; if (!card.holes.some(h => h.no === n)) return n; }
return 0;
};
C.extra = card => { const n = String((card.cup || {}).w || '').length; return n >= C.HOLES && !(card.cup.half && n === C.HOLES) && !C.score(card.cup.w).over ? n - C.HOLES : -1; };
const person = (s, c) => { const p = s.roster[c] || { name: c }, x = p.custom || {}; return { cid: c, name: p.name, nat: natOf(s, c), kind: p.kind, ...(x.look ? { look: x.look, hand: x.hand } : {}) }; };
C.view = (s, LR) => {
const cup = s && s.cup, at = C.stage(s); if (!cup) return at === 'nat' ? { name: C.NAME, year: s.n || 1, stage: at } : null;
const who = c => person(s, c);
const cur = C.live(s, LR), d = cup.d2 ? 1 : 0;
const rows = (L, day) => { if (!L) return []; const mine = L.find(m => m.me), open = !!mine && !mine.won; if (open && cur) return C.board(cur.cup, cur.cup.w.length).rows;
return L.map(m => { const x = row(m.us.map(c => nm(s, c)), m.intl.map(c => nm(s, c)), m.w || '', open && !(day && cup.half) ? 0 : (m.w || '').length, m.me ? (day && !cup.half ? true : 'half') : false); return m.gone ? { ...x, done: true, won: m.won, res: '', gone: true } : x; }); };
const sum = R => { const t = { us: 0, intl: 0 }; for (const x of R) if (x.won === 'half') { t.us += 0.5; t.intl += 0.5; } else if (x.won) t[x.won]++; return t; }, r1 = rows(cup.d1, 0), r2 = rows(cup.d2, 1), p1 = sum(r1), p2 = sum(r2);
const my = L => { const m = (L || []).find(x => x.me); return m && m.won ? { won: m.won === 'half' ? 'half' : m.won === cup.side, res: m.gone ? '' : C.txt(m.w), gone: !!m.gone } : null; };
return {
name: C.NAME, year: s.n || 1, stage: at, course: cup.course, side: cup.side, say: cup.say, you: who('me'),
in: cup.me.in, place: cup.me.n, of: C.TEAM, pts: Math.round(cup.me.pts), line: Math.round(cup.me.line), short: Math.ceil(cup.me.short),
partner: cup.say === 'no' || !cup.me.in ? null : cup.d1 ? (cup.d1.find(m => m.me) || { [cup.side]: [] })[cup.side].find(c => c !== 'me') || null : C.partner(s),
teams: { us: cup.teams.us.map(who), intl: cup.teams.intl.map(who) }, foes: ((d ? cup.d2 : cup.d1) || []).filter(m => m.me).flatMap(m => m[other(cup.side)]),
day: cup.d1 ? d + 1 : 0, after1: p1, score: cup.pts || { us: p1.us + p2.us, intl: p1.intl + p2.intl }, rows1: r1, rows2: r2, my: [my(cup.d1), my(cup.d2)],
won: cup.done ? cup.won : null, playoff: cup.po ? { us: nm(s, cup.po.us), intl: nm(s, cup.po.intl) } : null, path: cup.path || null, live: !!cur,
half: !!cup.half, last: !!cup.last,
};
};
const r5 = v => Math.round(v / 5) * 5;
C.earn = card => {
if (!card || !card.cup || card.quit || !card.done) return { xp: 0, lines: [], why: 'Only a finished match earns XP.' };
const k = C.XP, sc = C.score(card.cup.w), two = card.cup.day === 2, lines = [[`${C.NAME}, ${two ? 'singles' : 'pairs'}`, r5(k.round * k.rate), 'card']];
if (sc.up > 0) { lines.push(['You won your match', r5(k.match * k.rate), 'event']); } if (two && (sc.up > 0 || card.cup.half && sc.level)) lines.push([`${C.NAME} won`, r5(k.cup * k.rate), 'event']);
return { xp: lines.reduce((a, l) => a + l[1], 0), lines, season: true };
};
G.Cup = C;
})();
