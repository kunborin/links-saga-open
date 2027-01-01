(function (W) {
'use strict';
const META = 'links.save.v1', VERSION = 3, SLOTS = 3, CLEARED = 'links.cleared.v1';
const DEVICE = new Set(['linksgolfer.sound.v1', 'linkssaga.miniboard.v1', CLEARED, 'links.undo.v1', 'links.icon.v1']);
const HERE = new Set(['links.hold.v1']);
const LOGS = /^links\.(homelog|loadlog|store|at|paint\.v1)$/;
const OURS = /^(links|linkssaga|linksgolfer)\./;
const okSlot = n => Number.isInteger(n) && n >= 1 && n <= SLOTS;
const key = (name, slot) => { const n = slot || S.slot; return n === 1 || DEVICE.has(name) || name === META ? name : 's' + n + ':' + name; };
const readMeta = () => {
let m = null; try { m = JSON.parse(W.localStorage.getItem(META) || 'null'); } catch (e) { }
if (!m || typeof m !== 'object') m = { v: VERSION, slot: 1, fresh: true };
if (!okSlot(m.slot)) m.slot = 1;
return m;
};
const writeMeta = m => { try { W.localStorage.setItem(META, JSON.stringify({ v: m.v, slot: m.slot })); return true; } catch (e) { return false; } };
const S = { VERSION, SLOTS, META, DEVICE, CLEARED, slot: 1, key };
const meta = readMeta(); S.slot = meta.slot; S.version = meta.v;
if (meta.fresh) writeMeta(meta);
S.store = {
getItem: name => W.localStorage.getItem(key(name)),
setItem: (name, text) => { if (!S.hold) W.localStorage.setItem(key(name), text); },
removeItem: name => { if (!S.hold) W.localStorage.removeItem(key(name)); },
};
S.get = name => { try { return JSON.parse(S.store.getItem(name) || 'null'); } catch (e) { return null; } };
S.set = (name, v) => { try { S.store.setItem(name, JSON.stringify(v)); return true; } catch (e) { return false; } };
S.del = name => { try { S.store.removeItem(name); } catch (e) { } };
S.name = k => {
if (typeof k !== 'string' || k === META) return null;
if (DEVICE.has(k)) return k;
if (S.slot === 1) return OURS.test(k) ? k : null;
const pre = 's' + S.slot + ':'; return k.startsWith(pre) ? k.slice(pre.length) : null;
};
S.keys = n => {
const out = []; if (!okSlot(n)) return out;
try {
const ls = W.localStorage, pre = 's' + n + ':';
for (let i = 0; i < ls.length; i++) {
const k = ls.key(i);
if (n === 1) { if (OURS.test(k) && k !== META && !DEVICE.has(k) && !LOGS.test(k)) out.push(k); } else if (k.startsWith(pre)) out.push(k.slice(pre.length));
}
} catch (e) { }
return out.sort();
};
S.peek = (n, name) => { try { return okSlot(n) ? JSON.parse(W.localStorage.getItem(key(name, n)) || 'null') : null; } catch (e) { return null; } };
S.wipe = n => { const names = S.keys(n); try { for (const name of names) W.localStorage.removeItem(key(name, n)); } catch (e) { return false; } return true; };
S.copy = (from, to) => {
if (!okSlot(from) || !okSlot(to) || from === to) return false;
try {
const ls = W.localStorage, held = S.keys(from).map(name => [name, ls.getItem(key(name, from))]);
S.wipe(to); for (const [name, text] of held) if (text != null) ls.setItem(key(name, to), text);
} catch (e) { return false; }
return true;
};
if (!(meta.v >= VERSION)) {
let had = false; for (let n = 1; n <= SLOTS; n++) { if (S.keys(n).length) had = true; S.wipe(n); }
meta.v = VERSION; meta.slot = 1; S.slot = 1; S.version = VERSION; writeMeta(meta);
if (had) try { W.localStorage.setItem(CLEARED, JSON.stringify({ v: VERSION, at: Date.now() })); } catch (e) { }
}
const XF = 1, XTAG = 'LINKS-SAGA', UNDO = 'links.undo.v1', SESS = 'links.session.v1';
const crc = s => { let c, r = -1; for (let i = 0; i < s.length; i++) { c = (r ^ s.charCodeAt(i)) & 255; for (let k = 0; k < 8; k++) c = c & 1 ? (c >>> 1) ^ 0xEDB88320 : c >>> 1; r = (r >>> 8) ^ c; } return ((r ^ -1) >>> 0).toString(16).padStart(8, '0'); };
const b64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return W.btoa(s).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); };
const unb64 = s => { const b = W.atob(s.replace(/-/g, '+').replace(/_/g, '/')), u8 = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u8[i] = b.charCodeAt(i); return u8; };
const pipe = async (u8, T) => new Uint8Array(await new W.Response(new W.Blob([u8]).stream().pipeThrough(new T('gzip'))).arrayBuffer());
S.XF = XF;
S.pack = async (n, o = {}) => {
if (!okSlot(n)) return null;
const keys = o.keys || {}; if (!o.keys) for (const name of S.keys(n)) if (!HERE.has(name)) { const text = W.localStorage.getItem(key(name, n)); if (text != null) keys[name] = text; }
if (!Object.keys(keys).length) return null;
const raw = new W.TextEncoder().encode(JSON.stringify({ g: 'links-saga', f: XF, v: S.version, build: o.build || '', at: o.at || Date.now(), sum: o.sum || null, keys }));
let kind = 'r', body = raw;
if (W.CompressionStream && !o.raw) try { body = await pipe(raw, W.CompressionStream); kind = 'z'; } catch (e) { body = raw; }
const text = b64(body); return [XTAG, XF, kind, crc(text), text].join('.');
};
S.unpack = async code => {
const s = String(code || '').replace(/\s+/g, ''); if (!s) return { ok: false, why: 'empty' };
const at = s.indexOf(XTAG + '.'); if (at < 0) return { ok: false, why: 'not' };
const m = /^LINKS-SAGA\.(\d+)\.([a-z])\.([0-9a-f]{8})\.([A-Za-z0-9_-]+)/.exec(s.slice(at)); if (!m) return { ok: false, why: 'damaged' };
if (+m[1] > XF) return { ok: false, why: 'newer' };
if (crc(m[4]) !== m[3] || (m[2] !== 'z' && m[2] !== 'r')) return { ok: false, why: 'damaged' };
let d;
try {
let u8 = unb64(m[4]);
if (m[2] === 'z') { if (!W.DecompressionStream) return { ok: false, why: 'device' }; u8 = await pipe(u8, W.DecompressionStream); }
d = JSON.parse(new W.TextDecoder().decode(u8));
} catch (e) { return { ok: false, why: 'damaged' }; }
if (!d || d.g !== 'links-saga' || !d.keys || typeof d.keys !== 'object') return { ok: false, why: 'damaged' };
if (+d.f > XF || +d.v > VERSION) return { ok: false, why: 'newer' };
const keys = {}; for (const [name, text] of Object.entries(d.keys)) if (OURS.test(name) && name !== META && !LOGS.test(name) && !DEVICE.has(name) && !HERE.has(name) && typeof text === 'string') keys[name] = text;
if (!Object.keys(keys).length) return { ok: false, why: 'damaged' };
return { ok: true, data: { f: +d.f, v: +d.v, build: String(d.build || ''), at: +d.at || 0, sum: d.sum && typeof d.sum === 'object' ? d.sum : null, keys } };
};
S.undo = () => { try { const u = JSON.parse(W.localStorage.getItem(UNDO) || 'null'); return u && okSlot(u.slot) && u.keys ? u : null; } catch (e) { return null; } };
const session = () => { try { let id = W.sessionStorage.getItem(SESS); if (!id) { id = Date.now().toString(36) + Math.random().toString(36).slice(2, 8); W.sessionStorage.setItem(SESS, id); } return id; } catch (e) { return null; } };
S.bring = (data, n, o = {}) => {
if (!data || !data.keys || !okSlot(n)) return false;
const ls = W.localStorage, old = {};
try {
for (const name of S.keys(n)) { const text = ls.getItem(key(name, n)); if (text != null) old[name] = text; }
ls.removeItem(UNDO);
if (Object.keys(old).length) ls.setItem(UNDO, JSON.stringify({ slot: n, at: Date.now(), name: o.name || '', seen: [session()], ...(n === S.slot ? { re: 1 } : {}), keys: old }));
} catch (e) { return false; }
try { S.wipe(n); for (const [name, text] of Object.entries(data.keys)) ls.setItem(key(name, n), text); }
catch (e) {
try { S.wipe(n); for (const [name, text] of Object.entries(old)) ls.setItem(key(name, n), text); ls.removeItem(UNDO); } catch (e2) { }
return false;
}
if (n === S.slot) S.hold = true;
return true;
};
S.keepUndo = (n, keys, name) => { if (!okSlot(n) || !keys) return false; try { W.localStorage.setItem(UNDO, JSON.stringify({ slot: n, at: Date.now(), name: name || '', seen: [session()], keys })); return true; } catch (e) { return false; } };
S.unbring = () => {
const u = S.undo(); if (!u) return 0;
try { const ls = W.localStorage; S.wipe(u.slot); for (const [name, text] of Object.entries(u.keys)) if (typeof text === 'string') ls.setItem(key(name, u.slot), text); ls.removeItem(UNDO); } catch (e) { return 0; }
if (u.slot === S.slot) S.hold = true;
return u.slot;
};
{
const u = S.undo();
if (u) try {
const id = session(), seen = Array.isArray(u.seen) ? u.seen.filter(Boolean) : [];
if (u.re && Date.now() - u.at < 6e4) { delete u.re; u.seen = id ? [id] : seen; W.localStorage.setItem(UNDO, JSON.stringify(u)); }
else if (!(Date.now() - u.at < 2 * 864e5) || (id && seen.length >= 1 && !seen.includes(id))) W.localStorage.removeItem(UNDO);
else if (id && !seen.includes(id)) { u.seen = [...seen, id]; W.localStorage.setItem(UNDO, JSON.stringify(u)); }
} catch (e) { }
}
S.use = n => { if (!okSlot(n)) return false; S.slot = n; return writeMeta({ v: S.version, slot: n }); };
W.LinksSave = S;
})(typeof window !== 'undefined' ? window : globalThis);
