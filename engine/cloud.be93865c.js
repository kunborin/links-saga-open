(function (W) {
'use strict';
const KEY = 'linkscloud.v1', V = 1, SV = W.LinksSave, SLOTS = SV.SLOTS;
const HOLD = 'links.hold.v1', PHONE = new Set(['links.round.v1', 'links.shot.v1', 'links.launch.v1', HOLD]);
const PROF = 'linkssaga.profile.v1', SETTINGS = ['sound', 'captions', 'vol', 'motion', 'tapLag', 'post', 'dev'], CARDS = 'links.rounds.v1', CAREER = 'links.career.v1';
const C = { KEY, back: null, asks: [], busy: false };
const parse = t => { try { return JSON.parse(t || 'null'); } catch (e) { return null; } };
let mem = null;
const load = () => { let m = mem; try { m = parse(W.localStorage.getItem(KEY)) || mem; } catch (e) { } m = m && typeof m === 'object' ? m : {}; if (!m.phone) m.phone = Date.now().toString(36) + Math.random().toString(36).slice(2, 10); if (!m.seen) m.seen = {}; return m; };
const set = o => { const m = mem = Object.assign(load(), o); try { W.localStorage.setItem(KEY, JSON.stringify(m)); } catch (e) { } return m; };
C.use = b => { C.back = b; };
C.state = () => { const m = load(), u = m.user; return { user: u ? { kind: u.kind, email: u.email || '', code: u.code || '' } : null, kept: !!m.kept, offered: !!m.offered, saved: +m.saved || 0, wait: m.wait || '' }; };
C.offered = () => { set({ offered: true }); };
C.kept = () => { set({ kept: true }); };
const hash = (keys, all) => { let a = 0x811c9dc5, b = 5381; for (const k of Object.keys(keys).sort()) { if (k === PROF && !all) continue; const s = k + '\u0001' + keys[k] + '\u0002'; for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 16777619); b = (Math.imul(b, 33) + c) | 0; } } return (a >>> 0).toString(36) + '.' + (b >>> 0).toString(36); };
const facts = keys => {
const list = parse(keys[CARDS]), car = parse(keys[CAREER]) || {};
const ids = (Array.isArray(list) ? list : []).filter(r => r && r.id).map(r => r.id);
return { made: +car.made || 0, sig: ids.length + '.' + hash({ ids: ids.join() }), cards: new Map((Array.isArray(list) ? list : []).filter(r => r && r.id).map(r => [r.id, +r.finished || 0])), golfer: !!parse(keys['linksgolfer.look.v2']), hash: hash(keys), all: hash(keys, true) };
};
C.local = n => {
const all = {}, keys = {}; for (const name of SV.keys(n)) { let t = null; try { t = W.localStorage.getItem(SV.key(name, n)); } catch (e) { } if (t != null) { all[name] = t; if (!PHONE.has(name)) keys[name] = t; } }
{ const p = parse(keys[PROF]); if (p) { for (const k of SETTINGS) delete p[k]; keys[PROF] = JSON.stringify(p); } }
const f = facts(keys), r = parse(all['links.round.v1']), live = !!(r && !r.done && ((r.holes && r.holes.length) || all['links.shot.v1']));
return { ...f, keys, live, blank: !f.cards.size && !f.golfer && !live };
};
const lacks = (a, b) => { const from = b.size >= 200 ? Math.min(...b.values()) : 0; let n = 0; for (const [id, at] of a) if (!b.has(id) && at >= from) n++; return n; };
C.decide = (L, R, seen) => {
if (!R) return L.blank ? 'same' : 'up';
if (L.blank) return seen ? 'ask' : 'down';
if (L.hash === R.hash) return 'same';
if (seen && seen.mine && seen.count === R.count) return 'up';
if (L.made !== R.made) return 'ask';
const mine = lacks(L.cards, R.cards), theirs = lacks(R.cards, L.cards);
if (mine && theirs) return 'ask';
if (mine) return 'up';
if (theirs) return L.live ? 'ask' : 'down';
return seen && seen.hash === L.hash && !L.live ? 'down' : 'keep';
};
C.sum = () => null;
const LOOK = 30 * 60e3, FULL = 60 * 60e3;
const open = async rec => { if (!rec || !rec.code) return null; const u = await SV.unpack(rec.code); return u.ok ? { ...facts(u.data.keys), data: u.data, count: +rec.count || 0, at: +rec.at || 0, sum: u.data.sum || {} } : { bad: u.why }; };
const settle = (n, count, F) => { const seen = { ...load().seen }; if (count) seen[n] = { count, hash: F.hash, all: F.all, sig: F.sig, made: F.made }; else delete seen[n]; set({ seen }); };
const put = async (user, n, L, was) => {
const at = Date.now(), code = await SV.pack(n, { build: (W.__VER && W.__VER.b) || '', sum: C.sum(n), at, keys: L.keys });
await C.back.write(user, n, { v: V, code, count: was + 1, phone: load().phone, at }, was); settle(n, was + 1, L);
};
const take = (n, R, name, quiet) => {
const raw = k => { try { return W.localStorage.getItem(k); } catch (e) { return null; } }, mine = parse(raw(SV.key(PROF, n))), theirs = parse(R.data.keys[PROF]) || {}, was = raw('links.undo.v1'), held = raw(SV.key(HOLD, n));
if (mine) for (const k of SETTINGS) { if (k in mine) theirs[k] = mine[k]; else delete theirs[k]; }
if (!SV.bring({ ...R.data, keys: { ...R.data.keys, [PROF]: JSON.stringify(theirs) } }, n, { name: name || '' })) return false;
if (held != null) try { W.localStorage.setItem(SV.key(HOLD, n), held); } catch (e) { }
if (quiet) try { if (was) W.localStorage.setItem('links.undo.v1', was); else W.localStorage.removeItem('links.undo.v1'); } catch (e) { }
settle(n, R.count, R); return true;
};
C.brought = n => { const seen = { ...load().seen }; if (seen[n]) { seen[n] = { ...seen[n], mine: 1 }; set({ seen }); } };
const why = e => (e && e.code) || 'failed';
const out = () => { C.asks = []; set({ user: null, kept: false, seen: {}, saved: 0, look: 0, wait: '', rest: 0 }); };
C.due = () => {
const m = load(); if (!m.user || C.busy || Date.now() < (+m.rest || 0)) return false; if (m.wait || !(Date.now() - (+m.look || 0) < LOOK)) return true;
for (let n = 1; n <= SLOTS; n++) { const s = m.seen[n]; let list = null, car = null; try { list = parse(W.localStorage.getItem(SV.key(CARDS, n))); car = parse(W.localStorage.getItem(SV.key(CAREER, n))); } catch (e) { return false; } const f = facts({ [CARDS]: JSON.stringify(list), [CAREER]: JSON.stringify(car) }); if (s ? s.mine || s.sig !== f.sig || s.made !== f.made : f.cards.size) return true; }
return false;
};
C.check = async (o = {}) => {
const u = load().user; if (!u || !C.back) return { ok: false, why: 'out' }; if (C.busy) return { ok: false, why: 'busy' };
C.busy = true; let r;
try {
for (let go = 0; ; go++) try {
const heads = await C.back.heads(u), seen = load().seen; r = { ok: true, down: [], up: [], ask: [], found: 0, left: 0, at: 0 };
if (Object.keys(seen).some(n => !heads[n])) await C.back.sure(u);
for (let n = 1; n <= SLOTS; n++) {
const H = heads[n], s = seen[n] || null, L = C.local(n); let R = null, d;
if (H && s && s.count === H.count && !L.blank && (s.mine || s.made === L.made)) { r.found++; r.at = Math.max(r.at, H.at); d = L.hash === s.hash ? 'same' : s.mine || L.sig !== s.sig ? 'up' : 'keep'; R = { ...s, count: H.count }; }
else { R = H ? await open(await C.back.read(u, n)) : null; if (R && R.bad) { r.left++; continue; } if (R) { r.found++; r.at = Math.max(r.at, R.at); } d = C.decide(L, R, s); }
if (d === 'same' && o.now && R && !L.blank && L.all !== R.all) d = 'keep';
if (d === 'same') { if (R) settle(n, R.count, R.data ? R : L); }
else if (d === 'up' || (d === 'keep' && o.now)) { await put(u, n, L, R ? R.count : 0); r.up.push(n); r.at = Date.now(); }
else if ((d === 'down' || d === 'ask') && o.left && o.left()) r.later = true;
else if (d === 'down') { if (take(n, R, '', true)) r.down.push(n); else r.room = true; }
else if (d === 'ask') r.ask.push({ n, L, R });
}
break;
} catch (e) { if (why(e) !== 'moved' || go > 1) throw e; }
C.asks = r.ask; set({ wait: '', rest: 0, saved: r.at || load().saved || 0, look: r.later ? 0 : Date.now() }); return r;
} catch (e) { const w = why(e); if (w === 'gone') { out(); return { ok: false, why: w }; } set({ wait: w, rest: w === 'full' ? Date.now() + FULL : 0 }); return { ok: false, why: w }; } finally { C.busy = false; }
};
C.answer = async (a, side, names = {}) => {
const u = load().user; if (!u) return { ok: false, why: 'out' };
if (side === 'cloud') { if (!take(a.n, a.R, names.phone)) return { ok: false, why: 'room' }; }
else {
const L = C.local(a.n);
try { if (L.blank) { await C.back.write(u, a.n, null, a.R.count); settle(a.n, 0); } else await put(u, a.n, L, a.R.count); } catch (e) { return { ok: false, why: why(e) }; }
SV.keepUndo(a.n, a.R.data.keys, names.cloud); set({ saved: Date.now() });
}
C.asks = C.asks.filter(x => x !== a); return { ok: true };
};
C.signIn = async (kind, x) => { try { const u = await C.back.signIn(kind, x); set({ user: u, kept: kind === 'code', offered: true, seen: {}, saved: 0, look: 0, wait: '', rest: 0 }); return { ok: true }; } catch (e) { return { ok: false, why: why(e) }; } };
C.keep = u => { const m = load(); if (m.user && m.user.uid === u.uid) set({ user: u }); };
C.prove = async x => { const u = load().user; if (!u) return { ok: false, why: 'out' }; try { await C.back.prove(u, x); return { ok: true }; } catch (e) { return { ok: false, why: why(e) }; } };
C.leave = async () => { const u = load().user; if (u && u.fresh) { try { await C.back.erase(u); } catch (e) { } } C.signOut(); };
C.signOut = () => { C.back.signOut(); out(); };
C.erase = async () => { const u = load().user; if (!u) return { ok: false, why: 'out' }; try { await C.back.erase(u); } catch (e) { if (why(e) !== 'gone') return { ok: false, why: why(e) }; } out(); return { ok: true }; };
W.LinksCloud = C;
})(window);
