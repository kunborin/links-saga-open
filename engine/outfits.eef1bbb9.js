(function () {
const W = typeof window !== 'undefined' ? window : globalThis, G = W.G, L = G.Look;
const KEY = 'links.outfits.v1', DAYS = ['practice', 'r1', 'final'];
const NAMES = { practice: 'Practice', r1: 'Saturday', final: 'Sunday' }, SAME = { r2: 'final', r3: 'r1' };
const KEYS = [...new Set(L.PRESETS.flatMap(p => Object.keys(p.look)))].filter(k => k in L.DEF && k !== 'name');
const LS = () => (W.LinksSave ? W.LinksSave.store : W.localStorage);
const dayOf = d => (DAYS.includes(d) ? d : SAME[d] || 'practice');
const pick = look => { const o = {}; for (const k of KEYS) if (look && L.valid(k, look[k])) o[k] = look[k]; return o; };
const tidy = sets => { const o = {}; if (sets && typeof sets === 'object') for (const d of DAYS) if (sets[d] && typeof sets[d] === 'object') { const s = pick(sets[d]); if (Object.keys(s).length) o[d] = s; } return o; };
const load = () => { try { const s = JSON.parse(LS().getItem(KEY) || 'null'); return s && s.v === 1 ? tidy(s.sets) : {}; } catch (e) { return {}; } };
const save = sets => { try { LS().setItem(KEY, JSON.stringify({ v: 1, sets: tidy(sets) })); return true; } catch (e) { return false; } };
const lookFor = (look, day, sets = load()) => { const s = sets && sets[dayOf(day)]; return s ? L.clean({ ...look, ...(s.fit ? null : L.PLAIN), ...pick(s) }) : look; };
const put = (sets, day, look) => ({ ...tidy(sets), [dayOf(day)]: pick(look) });
const drop = (sets, day) => { const o = tidy(sets); delete o[dayOf(day)]; return o; };
G.Outfits = { KEY, DAYS, NAMES, KEYS, load, save, pick, lookFor, put, drop, dayOf };
})();
(function () {
const W = typeof window !== 'undefined' ? window : globalThis, G = W.G, L = G.Look, KEY = 'links.wardrobe.v1', MAX = 8;
const ON = (() => { try { return !/[?&]saved=0\b/.test(W.location.search); } catch (e) { return true; } })();
const DAYS = [['practice', 'Practice', 'a practice round'], ['r1', 'Saturday', 'Saturday'], ['final', 'Sunday', 'Sunday']];
const WXS = [['clear', 'Clear', 'clear weather'], ['overcast', 'Overcast', 'overcast weather'], ['haar', 'Fog', 'fog'], ['rain', 'Showers', 'showers'], ['gale', 'Gale', 'a gale']];
const KEYS = L.CATS.filter(c => ['hat', 'shirt', 'legs', 'shoes'].includes(c.id)).flatMap(c => c.items.map(i => i.key)).filter(k => k in L.DEF), ALL = [...new Set([...KEYS, ...Object.keys(L.PLAIN || {})])].filter(k => k in L.DEF && !['stance', 'swing', 'habit', 'hand', 'name'].includes(k));
const LS = () => (W.LinksSave ? W.LinksSave.store : W.localStorage), has = (T, v) => T.some(t => t[0] === v);
const pick = q => { const o = {}; for (const k of ALL) if (q && L.valid(k, q[k])) o[k] = q[k]; return o; };
const whole = q => ALL.every(k => q[k] === undefined || L.valid(k, q[k]));
const dayOf = d => (d === 'r2' ? 'final' : d === 'r3' ? 'r1' : has(DAYS, d) ? d : 'practice'), wxOf = w => (w === 'still' ? 'clear' : has(WXS, w) ? w : null);
const nameOf = (s, n) => (typeof s === 'string' && s.replace(/\s+/g, ' ').trim().slice(0, 16).trim()) || `Outfit ${n}`;
const isO = o => !!o && typeof o === 'object' && !Array.isArray(o);
function load() {
const out = { v: 1, list: [], worn: null }; if (!ON) return out; let s = null; try { s = JSON.parse(LS().getItem(KEY) || 'null'); } catch (e) { }
if (!isO(s) || s.v !== 1) return out; const ids = new Set();
for (const o of Array.isArray(s.list) ? s.list : []) { if (!isO(o) || !isO(o.set) || typeof o.id !== 'string' || ids.has(o.id) || out.list.length >= MAX) continue; const set = pick(o.set), bad = o.bad === true || !whole(o.set); if (!Object.keys(set).length) continue;
ids.add(o.id); out.list.push({ id: o.id, name: nameOf(o.name, out.list.length + 1), day: has(DAYS, o.day) ? o.day : null, wx: has(WXS, o.wx) ? o.wx : null, at: Number.isFinite(o.at) ? o.at : 0, set, ...(bad ? { bad } : null) }); }
if (isO(s.worn) && typeof s.worn.card === 'string') out.worn = { card: s.worn.card, id: typeof s.worn.id === 'string' ? s.worn.id : null, had: String(s.worn.had || ''), set: isO(s.worn.set) ? pick(s.worn.set) : null, ...(s.worn.by ? { by: 1 } : null) };
return out;
}
const save = r => { if (!ON) return false; try { LS().setItem(KEY, JSON.stringify(r)); return true; } catch (e) { return false; } };
function put({ id, name, day, wx, look }) {
const r = load(), i = r.list.findIndex(o => o.id === id); if (i < 0 && r.list.length >= MAX) return null; let n = i < 0 ? r.list.length + 1 : i + 1; if (i < 0) while (r.list.some(o => o.name === `Outfit ${n}`)) n++;
const at = Math.max(Date.now(), ...r.list.map(o => o.at + 1)), o = { id: i < 0 ? 'o' + at.toString(36) : id, name: nameOf(name, n), day: has(DAYS, day) ? day : null, wx: has(WXS, wx) ? wx : null, at, set: pick(look) };
if (i < 0) r.list.push(o); else r.list[i] = o; return save(r) ? o : null;
}
const drop = id => { const r = load(); r.list = r.list.filter(o => o.id !== id); return save(r); };
const same = (a, b) => ALL.every(k => a[k] === b[k]), on = look => { const q = pick(L.clean(look)); return load().list.find(o => same(pick(L.clean({ ...look, ...o.set })), q)) || null; };
const fits = (look, o, owned) => { if (!o || o.bad) return false; const q = { ...look, ...o.set }; return same(pick(L.clean(q, owned)), pick(L.clean(q))); };
const match = (day, wx, look = L.DEF, owned) => { const d = dayOf(day), w = wxOf(wx), rank = o => (o.day && o.wx ? (o.day === d && o.wx === w ? 3 : 0) : o.wx ? (o.wx === w ? 2 : 0) : o.day === d ? 1 : 0); return load().list.filter(o => rank(o) && fits(look, o, owned)).sort((a, b) => rank(b) - rank(a) || b.at - a.at)[0] || null; };
const dress = (look, set, owned) => { const q = L.clean({ ...look, ...set }, owned); for (const k in L.DEF) if (!ALL.includes(k)) q[k] = look[k]; return q; };
const had = look => JSON.stringify(pick(look));
const wear = (card, look, o, by) => { const r = load(); r.worn = { card, id: o ? o.id || null : null, had: had(look), set: o ? pick(o.set) : null, ...(by ? { by: 1 } : null) }; return save(r); };
const worn = (card, look) => { const w = load().worn; return w && card && w.card === card && w.had === had(look) ? w : null; };
const why = (day, wx) => { const d = DAYS.find(t => t[0] === day), w = WXS.find(t => t[0] === wx); return d && w ? `${d[2]} in ${w[2]}` : d ? d[2] : w ? w[2] : ''; };
const tag = (day, wx) => { const d = DAYS.find(t => t[0] === day), w = WXS.find(t => t[0] === wx); return d && w ? `${d[1]}, ${w[1].toLowerCase()}` : d ? d[1] : w ? w[1] : ''; };
G.Wardrobe = { ON, KEY, MAX, DAYS, WXS, KEYS: ALL, load, list: () => load().list, put, drop, on, fits, match, dress, wear, worn, why, tag, pick, dayOf, wxOf };
})();
