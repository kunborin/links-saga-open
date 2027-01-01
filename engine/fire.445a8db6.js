(function (W) {
'use strict';
const CONF = { key: '', project: '', client: '' };
const T = W.__fireTest || null, C = T || CONF;
const AUTH = (T ? T.auth + '/' : 'https://') + 'identitytoolkit.googleapis.com/v1/accounts:', PASS = (T ? T.auth + '/' : 'https://') + 'securetoken.googleapis.com/v1/token';
const DOCS = `projects/${C.project}/databases/(default)/documents`, STORE = (T ? T.store : 'https://firestore.googleapis.com') + '/v1/' + DOCS;
const TRIP = 'links.trip', BACK = 'links.signin', V = 1, MAX = 460800, SHORT = 12e3, LONG = 40e3, APART = 5500;
const err = code => Object.assign(new Error(code), { code }), wait = ms => new Promise(r => setTimeout(r, ms));
const te = new TextEncoder(), sha = async s => new Uint8Array(await W.crypto.subtle.digest('SHA-256', te.encode(s))), hex = u8 => [...u8].map(b => b.toString(16).padStart(2, '0')).join('');
const rnd = n => W.crypto.getRandomValues(new Uint8Array(n));
const F = { ready: !!(C.key && C.project && W.crypto && W.crypto.subtle), google: !!C.client };
const WHY = { EMAIL_EXISTS: 'taken', EMAIL_NOT_FOUND: 'nocode', INVALID_PASSWORD: 'nocode', INVALID_LOGIN_CREDENTIALS: 'nocode', TOO_MANY_ATTEMPTS_TRY_LATER: 'many', QUOTA_EXCEEDED: 'many', CREDENTIAL_TOO_OLD_LOGIN_AGAIN: 'old', TOKEN_EXPIRED: 'gone', INVALID_ID_TOKEN: 'gone', USER_NOT_FOUND: 'gone', USER_DISABLED: 'gone', INVALID_REFRESH_TOKEN: 'gone', RESOURCE_EXHAUSTED: 'full', ABORTED: 'moved', ALREADY_EXISTS: 'moved', FAILED_PRECONDITION: 'moved', NOT_FOUND: 'moved', PERMISSION_DENIED: 'denied', UNAUTHENTICATED: 'pass' };
async function ask(url, body, o = {}) {
const A = new AbortController(), t = setTimeout(() => A.abort(), o.ms || SHORT), form = typeof body === 'string'; let r, j = null;
try {
const b = form ? body : JSON.stringify(body);
r = await W.fetch(url, { method: 'POST', signal: A.signal, credentials: 'omit', referrerPolicy: 'strict-origin-when-cross-origin', keepalive: !!o.last && b.length < 60000, headers: { 'Content-Type': form ? 'application/x-www-form-urlencoded' : 'application/json', ...(o.pass ? { Authorization: 'Bearer ' + o.pass } : {}) }, body: b });
j = await r.json();
} catch (e) { throw err(A.signal.aborted ? 'slow' : !r ? 'offline' : 'failed'); } finally { clearTimeout(t); }
if (r.ok) return j;
const e = (Array.isArray(j) ? j[0] && j[0].error : j && j.error) || {}, word = String(e.message || '').split(/[\s:]/)[0];
throw err((url.startsWith(STORE) ? '' : WHY[word]) || WHY[e.status] || (r.status === 429 ? 'full' : 'failed'));
}
let pass = null;
const claims = t => { try { const b = t.split('.')[1].replace(/-/g, '+').replace(/_/g, '/'); return JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(b), c => c.charCodeAt(0)))) || {}; } catch (e) { return {}; } };
const hold = (uid, id, secs) => { pass = { uid, id, till: Date.now() + (+secs || 3600) * 1000 - 60e3, born: (+claims(id).auth_time || 0) * 1000 }; return id; };
const ABC = '0123456789ABCDEFGHJKMNPQRSTVWXYZ', fresh = () => [...rnd(12)].map(b => ABC[b & 31]).join('');
F.tidy = s => { const c = String(s || '').toUpperCase().replace(/[^0-9A-Z]/g, '').replace(/[IL]/g, '1').replace(/O/g, '0').replace(/U/g, 'V'); return c.length === 12 ? c : ''; };
F.show = c => String(c || '').replace(/(.{4})(?=.)/g, '$1-');
const login = async c => ({ email: hex(await sha('links-saga.save-code.name.' + c)).slice(0, 40) + '@code.linkssaga.com', password: hex(await sha('links-saga.save-code.key.' + c)), returnSecureToken: true });
const enter = async (how, c) => { const r = await ask(`${AUTH}${how}?key=${C.key}`, await login(c)); hold(r.localId, r.idToken, r.expiresIn); return { uid: r.localId, kind: 'code', code: c, rt: r.refreshToken }; };
F.signIn = async (kind, x) => {
if (kind === 'new') for (let i = 0; ; i++) try { return await enter('signUp', fresh()); } catch (e) { if (e.code !== 'taken' || i > 2) throw e; }
if (kind === 'code') { const c = F.tidy(x); if (!c) throw err('nocode'); return enter('signInWithPassword', c); }
const q = new URLSearchParams({ id_token: x.token, providerId: 'google.com', nonce: x.nonce });
const r = await ask(`${AUTH}signInWithIdp?key=${C.key}`, { postBody: String(q), requestUri: W.location.origin, returnSecureToken: true, returnIdpCredential: false });
hold(r.localId, r.idToken, r.expiresIn); return { uid: r.localId, kind: 'google', email: r.email || '', rt: r.refreshToken, ...(r.isNewUser ? { fresh: 1 } : {}) };
};
F.prove = async (u, x) => { const n = await F.signIn('google', x); if (n.uid === u.uid) { u.rt = n.rt; W.LinksCloud.keep(u); return; } if (n.fresh) try { await ask(`${AUTH}delete?key=${C.key}`, { idToken: pass.id }); } catch (e) { } pass = null; throw err('other'); };
F.signOut = () => { pass = null; };
async function key(u, anew) {
if (!anew && pass && pass.uid === u.uid && Date.now() < pass.till) return pass.id;
try { const r = await ask(`${PASS}?key=${C.key}`, String(new URLSearchParams({ grant_type: 'refresh_token', refresh_token: u.rt }))); if (r.refresh_token && r.refresh_token !== u.rt) { u.rt = r.refresh_token; W.LinksCloud.keep(u); } return hold(u.uid, r.id_token, r.expires_in); }
catch (e) { if (e.code !== 'gone' || u.kind !== 'code') throw e; }
try { const n = await enter('signInWithPassword', u.code); if (n.uid !== u.uid) throw err('gone'); u.rt = n.rt; W.LinksCloud.keep(u); return pass.id; } catch (e) { throw e.code === 'nocode' ? err('gone') : e; }
}
F.sure = async u => { await ask(`${AUTH}lookup?key=${C.key}`, { idToken: await key(u, true) }); };
const at = (u, n) => `${DOCS}/careers/${u.uid}/slots/${n}`, stamps = {};
const store = async (u, what, body, o = {}) => { try { return await ask(`${STORE}:${what}`, body, { ...o, pass: await key(u) }); } catch (e) { if (e.code !== 'pass') throw e; return ask(`${STORE}:${what}`, body, { ...o, pass: await key(u, true) }); } };
const url64 = s => s.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''), std64 = s => { const t = s.replace(/-/g, '+').replace(/_/g, '/'); return t + '='.repeat((4 - t.length % 4) % 4); };
const got = d => { const f = d.fields || {}, r = { v: +(f.v || {}).integerValue || 0, count: +(f.count || {}).integerValue || 0, phone: (f.phone || {}).stringValue || '', at: Date.parse((f.at || {}).timestampValue) || 0 }; if (f.body) r.code = `${(f.head || {}).stringValue || ''}.${url64(f.body.bytesValue || '')}`; return r; };
const many = async (u, ns, mask) => { const list = await store(u, 'batchGet', { documents: ns.map(n => at(u, n)), ...(mask ? { mask: { fieldPaths: mask } } : {}) }, mask ? {} : { ms: LONG }), o = {}; for (const x of list) if (x.found) { const n = +x.found.name.split('/').pop(); o[n] = got(x.found); stamps[n] = x.found.updateTime; } return o; };
F.heads = u => many(u, [1, 2, 3], ['count', 'at']);
F.read = async (u, n) => (await many(u, [n]))[n] || null;
const last = {};
F.write = async (u, n, rec, was) => {
const name = at(u, n), only = was ? { updateTime: stamps[n] } : { exists: false }; let w;
if (!rec) w = { delete: name, currentDocument: only };
else {
const i = rec.code.lastIndexOf('.'), head = rec.code.slice(0, i), body = std64(rec.code.slice(i + 1)); if (body.length * 3 / 4 > MAX) throw err('big');
w = { update: { name, fields: { v: { integerValue: String(V) }, count: { integerValue: String(rec.count) }, phone: { stringValue: rec.phone }, head: { stringValue: head }, body: { bytesValue: body } } }, updateTransforms: [{ fieldPath: 'at', setToServerValue: 'REQUEST_TIME' }], currentDocument: only };
const since = Date.now() - (last[n] || 0); if (since < APART) await wait(APART - since);
}
for (let go = 0; ; go++) try { const r = await store(u, 'commit', { writes: [w] }, { ms: LONG, last: true }); last[n] = Date.now(); if (rec) stamps[n] = r.writeResults && r.writeResults[0] && r.writeResults[0].updateTime; else delete stamps[n]; return; }
catch (e) {
if (e.code !== 'denied') throw e; const h = (await F.heads(u))[n]; if ((h ? h.count : 0) !== was) throw err('moved'); if (go || !rec) throw err('failed'); await wait(APART);
}
};
F.erase = async u => {
if (u.kind === 'google') { await key(u); if (!F.recent(u)) throw err('old'); }
await store(u, 'commit', { writes: [1, 2, 3].map(n => ({ delete: at(u, n) })) });
if (u.kind === 'code') { pass = null; try { await enter('signInWithPassword', u.code); } catch (e) { throw e.code === 'nocode' ? err('gone') : e; } }
await ask(`${AUTH}delete?key=${C.key}`, { idToken: pass.id }); pass = null;
};
F.recent = u => !!pass && pass.uid === u.uid && Date.now() - pass.born < 4 * 60e3;
F.go = async why => {
const state = hex(rnd(16)), nonce = hex(rnd(16)), root = new URL('./', W.location.href);
W.sessionStorage.setItem(TRIP, JSON.stringify({ state, nonce, why, at: Date.now(), q: W.location.search }));
const q = new URLSearchParams({ client_id: C.client, redirect_uri: new URL('signin.html', root).href, response_type: 'id_token', scope: 'openid email', state, nonce: hex(await sha(nonce)), prompt: 'select_account' });
W.location.assign((T && T.google ? T.google : 'https://accounts.google.com/o/oauth2/v2/auth') + '?' + q);
};
F.back = async () => {
let t = null, h = null; try { t = JSON.parse(W.sessionStorage.getItem(TRIP) || 'null'); h = W.sessionStorage.getItem(BACK); W.sessionStorage.removeItem(TRIP); W.sessionStorage.removeItem(BACK); } catch (e) { return null; }
if (!t || h == null) return null; const q = new URLSearchParams(h.replace(/^#/, '')), no = say => ({ why: t.why, ok: false, say });
if (!(Date.now() - t.at < 15 * 60e3) || q.get('state') !== t.state) return no('failed'); if (q.get('error')) return no(q.get('error') === 'access_denied' ? 'cancel' : 'failed');
const token = q.get('id_token') || '', c = claims(token); if (c.aud !== C.client || c.nonce !== hex(await sha(t.nonce)) || !(c.exp * 1000 > Date.now())) return no('failed');
return { why: t.why, ok: true, token, nonce: t.nonce };
};
W.LinksFire = F;
})(window);
