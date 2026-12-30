(function (W) {
'use strict';
const G = W.G = W.G || {};
const KEY = 'links.career.v1', VERSION = 1;
const SV = () => W.LinksSave;
const KINDS = ['friend', 'rival'];
const REC = ['r', 'w', 'l', 't', 'mw', 'ml', 'mt'];
const GOCC = ['win', 'final', 'major', 'bad'];
const zero = () => ({ r: 0, w: 0, l: 0, t: 0, mw: 0, ml: 0, mt: 0 });
const parkFrom = (firsts, had) => { const has = k => Array.isArray(firsts) && firsts.some(f => f && f.k === k), o = new Set(Array.isArray(had) ? had.filter(n => n === 1 || n === 2 || n === 3) : []);
if (has('major')) { o.add(1); o.add(2); o.add(3); } if (has('win')) { o.add(2); o.add(3); } if (has('kept')) o.add(3);
return [...o].sort((a, b) => b - a); };
const fresh = now => ({ v: VERSION, made: now || Date.now(), who: false, flash: { done: false, at: 0, rec: null }, friend: null, rival: null, ground: { done: false, at: 0 }, taught: [], beats: [], park: { cl: [] }, firsts: [], letters: [], h2h: { friend: zero(), rival: zero() }, live: null, lv: null, start: null, history: [], nat: 'United States', mac: null, handed: false, money: 0, owned: [], bag: {}, paid: [] });
const six = r => Array.isArray(r) && r.length === 6 && r.every(v => Number.isFinite(+v));
const tidy = c => {
const d = fresh(c && c.made);
if (!c || typeof c !== 'object') return d;
d.who = !!c.who;
if (c.flash && typeof c.flash === 'object') d.flash = { done: ['played', 'skipped', 'before'].includes(c.flash.done) ? c.flash.done : false, at: +c.flash.at || 0, rec: c.flash.rec && typeof c.flash.rec === 'object' ? c.flash.rec : null };
if (c.ground && typeof c.ground === 'object') d.ground = { done: ['played', 'skipped'].includes(c.ground.done) ? c.ground.done : false, at: +c.ground.at || 0 };
for (const k of KINDS) {
const p = c[k];
if (p && typeof p === 'object' && p.look && typeof p.look === 'object') d[k] = { name: String(p.name || p.look.name || '').slice(0, 18), look: G.Look ? G.Look.clean(p.look) : p.look, hand: p.hand === 'left' ? 'left' : 'right', seed: String(p.seed || k) };
const h = c.h2h && c.h2h[k]; if (h) for (const f of REC) d.h2h[k][f] = Math.max(0, Math.floor(+h[f] || 0));
}
const rec = h => { const o = zero(); if (h && typeof h === 'object') for (const f of REC) o[f] = Math.max(0, Math.floor(+h[f] || 0)); return o; };
if (c.live && typeof c.live === 'object' && c.live.id) d.live = { id: String(c.live.id), friend: rec(c.live.friend), rival: rec(c.live.rival) };
if (c.lv && Number.isFinite(+c.lv.me0)) d.lv = { n0: Math.max(1, Math.floor(+c.lv.n0 || 1)), me0: +c.lv.me0 };
if (Array.isArray(c.firsts)) d.firsts = c.firsts.filter(f => f && typeof f.k === 'string').map(f => ({ k: f.k.slice(0, 24), at: +f.at || 0, season: Math.max(1, Math.floor(+f.season || 1)), stop: String(f.stop || '').slice(0, 12), ...(f.relaxed ? { relaxed: true } : {}) })).slice(0, 64);
if (Array.isArray(c.spl)) d.spl = c.spl.filter(l => l && (l.tier === 2 || l.tier === 3)).map(l => ({ tier: l.tier, n: Math.max(1, Math.floor(+l.n || 1)), at: +l.at || 0, when: String(l.when || '').slice(0, 80), body: String(l.body || '').slice(0, 200), from: String(l.from || '').slice(0, 40) })).slice(-12);
if (Array.isArray(c.letters)) d.letters = c.letters.filter(l => l && /^L\d$/.test(l.id)).map(l => ({ id: l.id, at: +l.at || 0, season: Math.max(1, Math.floor(+l.season || 1)), stop: String(l.stop || '').slice(0, 12), read: !!l.read })).slice(0, 12);
if (Array.isArray(c.taught)) d.taught = c.taught.filter(x => typeof x === 'string').slice(0, 64);
if (Array.isArray(c.beats)) d.beats = [...new Set(c.beats.filter(x => typeof x === 'string' && x.length <= 8))].slice(0, 400);
if (c.greet && typeof c.greet === 'object' && typeof c.greet.id === 'string' && c.greet.id.length <= 40 && c.greet.shown && typeof c.greet.shown === 'object') {
const o = {}; for (const [k, L] of Object.entries(c.greet.shown)) if (/^[a-z]{2,12}$/.test(k) && Array.isArray(L)) { const v = [...new Set(L.filter(q => GOCC.includes(q)))]; if (v.length) o[k] = v; }
d.greet = { id: c.greet.id, shown: o };
}
if (c.compCur && typeof c.compCur === 'object') { const o = {}; for (const [k, i] of Object.entries(c.compCur)) if (/^(rattled|zone)\.(warm|dry|chatty|precise)$/.test(k) && Number.isInteger(i) && i >= 0 && i < 6) o[k] = i; if (Object.keys(o).length) d.compCur = o; }
d.park = { cl: parkFrom(d.firsts, c.park && c.park.cl) };
d.handed = !!c.handed;
if (['light', 'medium', 'dark'].includes(c.mac)) d.mac = c.mac;
d.nat = typeof c.nat === 'string' ? c.nat.slice(0, 32) : '';
if (six(c.start)) d.start = c.start.map(Number);
d.money = Math.max(0, Math.floor(+c.money || 0));
const GG = G.Gear, known = id => typeof id === 'string' && (GG ? !!GG.byId[id] : /^[a-z]+\.[a-z]+(\.[123])?$/.test(id));
if (Array.isArray(c.owned)) d.owned = [...new Set(c.owned.filter(known))].slice(0, 64);
if (c.bag && typeof c.bag === 'object') for (const [k, id] of Object.entries(c.bag)) if (known(id) && d.owned.includes(id) && (!GG || GG.byId[id].slot === k)) d.bag[k] = id;
if (c.pair === true) d.pair = true;
if (typeof c.early === 'string' && /^[^:]{1,24}:[^:]{1,24}$/.test(c.early)) d.early = c.early;
{ const id = x => typeof x === 'string' && x.length <= 40 && /^[a-z][a-z0-9-]*(\.[a-z0-9-]+){1,3}$/.test(x), L = Array.isArray(c.goods) ? [...new Set(c.goods.filter(id))].slice(0, 400) : [], w = {}; if (L.length) d.goods = L;
if (c.wear && typeof c.wear === 'object' && !Array.isArray(c.wear)) for (const [g, x] of Object.entries(c.wear)) if (L.includes(x) && x.split('.')[0] === g) w[g] = x;
if (Object.keys(w).length) d.wear = w; }
if (Array.isArray(c.paid)) d.paid = [...new Set(c.paid.filter(x => typeof x === 'string' && x.length <= 24))].slice(-120);
{ const t = x => Number.isInteger(x) && x >= 0 && x <= 3, sp = c.sp, one = p => (typeof p.one === 'string' && p.one.length <= 24 ? p.one : ((d.paid || []).filter(x => x.startsWith(p.at + ':')).pop() || '').slice(p.at.length + 1));
d.sp = sp && typeof sp === 'object' && typeof sp.at === 'string' && sp.at.length >= 1 && sp.at.length <= 24 && t(sp.t0) ? { at: sp.at, t0: sp.t0, end: t(sp.end) ? sp.end : null, keep: sp.keep === true, skip: Number.isInteger(sp.skip) && sp.skip > 0 && sp.skip <= 60 ? sp.skip : 0, seen: t(sp.seen) ? sp.seen : 0, one: one(sp) } : null; }
if (Array.isArray(c.history)) d.history = c.history.filter(e => e && Number.isFinite(+e.season) && Number.isFinite(+e.week) && six(e.r)).map(e => ({ season: Math.max(1, Math.floor(+e.season)), week: Math.max(0, Math.floor(+e.week)), r: e.r.map(Number) })).slice(-600);
return d;
};
const S = { KEY, VERSION, KINDS };
S.fresh = fresh;
S.tidy = tidy;
S.load = () => tidy(SV() ? SV().get(KEY) : null);
S.save = c => (SV() ? SV().set(KEY, tidy(c)) : false);
S.reset = () => { if (SV()) SV().del(KEY); };
S.exists = () => !!(SV() && SV().get(KEY));
S.step = (c, env = {}) => (!c.who ? 'who' : !c.flash.done && !env.noFlash ? 'flash' : !env.golfer ? 'today' : !c.friend ? 'friend' : !c.rival ? 'rival' : !c.ground.done && !env.noGround ? 'ground' : null);
S.adopt = (c, env = {}) => { if (env.golfer || env.played) { c.who = true; if (!c.flash.done) c.flash = { done: 'before', at: 0, rec: null }; } return c; };
const FIRST = ['Alex', 'Sam', 'Robin', 'Jordan', 'Casey', 'Morgan', 'Jamie', 'Rowan', 'Kit', 'Noor', 'Dara', 'Ellis', 'Remy', 'Sasha', 'Tomas', 'Ines', 'Kofi', 'Mei', 'Anders', 'Lucia', 'Idris', 'Freya', 'Hugo', 'Priya', 'Callum', 'Aiko', 'Mateo', 'Zara', 'Finn', 'Nia'];
const LAST = ['Hartley', 'Okafor', 'Lindqvist', 'Moreau', 'Castellan', 'Whitlock', 'Nakamura', 'Brennan', 'Varga', 'Ashdown', 'Delgado', 'Kerr', 'Mbeki', 'Sorensen', 'Fairweather', 'Quill', 'Tanaka', 'Rossi', 'Holloway', 'Achebe', 'Lund', 'Marsh', 'Oyelaran', 'Pryce', 'Sandoval', 'Thackeray', 'Ueda', 'Vance', 'Wren', 'Yoon'];
const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
const rnd = seed => { let a = hash(String(seed)) || 1; return () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; };
S.rnd = rnd;
S.suggest = (kind, seed, taken = []) => {
const r = rnd(kind + ':' + seed), low = taken.map(t => String(t).toLowerCase());
const C = G.Cast || {}, used = new Set([...(C.competitors || []), ...(C.caddies || []), ...(C.coaches || [])].flatMap(c => String(c.name || '').toLowerCase().split(/\s+/)));
for (let i = 0; i < 60; i++) {
const fn = FIRST[Math.floor(r() * FIRST.length)], ln = LAST[Math.floor(r() * LAST.length)], n = fn + ' ' + ln;
if (used.has(fn.toLowerCase()) || used.has(ln.toLowerCase())) continue;
if (n.length <= 18 && !low.includes(n.toLowerCase()) && !low.some(t => t.split(' ').pop() === ln.toLowerCase())) return n;
}
return kind === 'rival' ? 'Vance Quill' : 'Sam Hartley';
};
S.person = (kind, seed, mine) => {
const L = G.Look, r = rnd(kind + ':look:' + seed), pick = a => a[Math.floor(r() * a.length)];
const vals = k => { const it = L.item(k); return it ? it.choices.filter(c => !c.unlock).map(c => c.v) : []; };
let look = { ...L.DEF };
for (const k of ['skin', 'hair', 'hairC', 'build', 'height']) { const v = vals(k); if (v.length) look[k] = pick(v); }
if (vals('beard').length) look.beard = r() < 0.2 ? pick(vals('beard')) : 'none';
look = L.shuffle(look, r, []);
const taken = [mine && mine.name].filter(Boolean);
look.name = S.suggest(kind, seed, taken);
look = L.clean(look);
return { name: look.name, look, hand: r() < 0.1 ? 'left' : 'right', seed: String(seed) };
};
S.ratings = (kind, c, meR, n = 1) => {
const avg = meR.reduce((a, b) => a + b, 0) / meR.length;
if (!c.lv) c.lv = { n0: n, me0: avg };
const p = c[kind] || {}, r = rnd('skills:' + kind + ':' + (p.seed || kind) + ':' + c.made);
const shape = meR.map(() => (r() + r() - 1) * 6), mid = shape.reduce((a, b) => a + b, 0) / shape.length;
const pace = rnd('pace:' + kind + ':' + c.made + ':' + n);
const base = kind === 'rival' ? 90 : avg + (pace() - 0.5) * 3;
return shape.map(v => Math.round(Math.min(95, Math.max(40, base + v - mid))));
};
const add = (a, b) => { for (const f of REC) a[f] += (b && b[f]) || 0; return a; };
S.vsLive = (c, sid, vs) => {
if (c.live && c.live.id !== sid) { for (const k of KINDS) add(c.h2h[k], c.live[k]); c.live = null; }
if (sid) c.live = { id: String(sid), friend: add(zero(), vs && vs.friend), rival: add(zero(), vs && vs.rival) };
return c;
};
S.record = (c, kind) => add(add(zero(), c.h2h[kind]), c.live && c.live[kind]);
S.traitsFrom = rec => {
const r = rec && typeof rec === 'object' ? rec : {}, sw = Array.isArray(r.swings) ? r.swings : [], pu = Array.isArray(r.putts) ? r.putts : [], out = [];
const add = (id, why) => { if (out.length < 2 && !out.some(o => o.id === id) && !(out[0] && G.Growth && G.Growth.clash && G.Growth.clash(out[0].id, id))) out.push({ id, why }); };
if (sw.length && +r.tries === 0) add('bigstage', 'You found the strike on the first try.');
if (+r.tries >= 3) add('grinder', 'It took a few tries, and you kept at it.');
if (pu.length === 1 && pu[0].holed) add('softhands', 'You rolled the putt in at the first look.');
if (r.aim && (+r.aim.moves >= 4 || +r.aim.ms > 9000)) add('perfectionist', 'You took your time over the line.');
if (+r.tries >= 1 && +r.tries < 3) add('shortmemory', 'A miss, then the one. You let the miss go.');
if (pu.length >= 3) add('closer', 'The putt took a while. You finished it.');
if (sw.length && sw.every(x => +x.top >= 0.98)) add('bighitter', 'You took it all the way back, every time.');
add('shortmemory', 'You did not dwell on anything that evening.'); add('closer', 'You saw the hole out.');
return out;
};
S.letter = (c, id, o = {}) => { c.letters = c.letters || []; if (c.letters.some(l => l.id === id)) return false; c.letters.push({ id, at: Date.now(), season: o.season || 1, stop: o.stop || '', read: false }); return true; };
S.park = c => { const cl = parkFrom(c && c.firsts, c && c.park && c.park.cl); if (c) c.park = { cl }; return cl; };
S.first = (c, k, o = {}) => { c.firsts = c.firsts || []; if (c.firsts.some(f => f.k === k)) return false; c.firsts.push({ k, at: +o.at || Date.now(), season: o.season || 1, stop: o.stop || '', ...(o.relaxed ? { relaxed: true } : {}) }); return true; };
S.learn = (c, id) => { if (c.taught.includes(id)) return false; c.taught.push(id); return true; };
S.greet = (c, o) => {
const GR = G.Greet; o = o || {}; if (!GR || !c || !o.id) return null;
const v = { c: o.c, n: o.name, light: o.light };
if (o.occ !== false && typeof o.season === 'string' && o.season) {
if (!c.greet || c.greet.id !== o.season) c.greet = { id: o.season, shown: {} };
const had = c.greet.shown[o.id] || [], occ = GR.occasion(o.x, had), t = occ && GR.line(o.id, occ, Math.max(0, (+o.n || 1) - 1));
if (t) { c.greet.shown[o.id] = [...had, occ]; return { occ, text: GR.fill(t, v) }; }
}
const L = GR.ORDINARY && GR.ORDINARY[o.id]; if (!L) return null;
return { occ: null, text: GR.fill(o.name ? L.named : L.line, v) };
};
S.spend = (c, ids) => { if (!Array.isArray(c.beats)) c.beats = []; let any = false; for (const id of [].concat(ids || [])) if (typeof id === 'string' && !c.beats.includes(id)) { c.beats.push(id); any = true; } return any; };
S.summary = slot => {
const sv = SV(); if (!sv) return { empty: true };
const pk = n => { try { return sv.peek(slot, n); } catch (e) { return null; } };
const look = pk('linksgolfer.look.v2'), grow = pk('links.growth.v1'), pl = pk('linksgolfer.player.v2'), rounds = pk('links.rounds.v1'), season = pk('links.season.v1'), car = pk(KEY);
const n = Array.isArray(rounds) ? rounds.length : 0;
if (!look && !grow && !pl && !n && !season && !car) return { empty: true, slot };
const vals = pl && typeof pl === 'object' ? Object.values(pl).filter(Number.isFinite) : [];
const overall = vals.length ? Math.round(vals.reduce((a, b) => a + b, 0) / vals.length) : null;
let line = grow ? 'Career under way' : 'No golfer made yet';
if (season && typeof season === 'object' && season.n) line = `Season ${season.n}${season.done ? ', finished' : ''}`;
const at = Math.max(0, ...(Array.isArray(rounds) ? rounds.map(r => +r.finished || 0) : []), (car && +car.made) || 0);
return { empty: false, slot, name: (look && look.name) || 'Unnamed golfer', overall, line, cards: n, at, friend: car && car.friend ? car.friend.name : null, rival: car && car.rival ? car.rival.name : null };
};
S.start = (c, r) => { if (c.start || !six(r)) return false; c.start = r.map(Number); return true; };
S.mark = (c, season, week, r) => {
if (!six(r)) return false; if (!Array.isArray(c.history)) c.history = [];
const n = Math.max(1, Math.floor(+season || 1)), w = Math.max(0, Math.floor(+week || 0));
if (c.history.some(e => e.season === n && e.week === w)) return false;
c.history.push({ season: n, week: w, r: r.map(Number) }); if (c.history.length > 600) c.history.splice(0, c.history.length - 600); return true;
};
G.Career = S;
})(typeof window !== 'undefined' ? window : globalThis);
