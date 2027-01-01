(function (W) {
'use strict';
const D = document;
const G = '<svg viewBox="0 0 48 48" aria-hidden="true"><path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5z"/><path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6c4.51-4.18 7.09-10.36 7.09-17.65z"/><path fill="#FBBC05" d="M10.53 28.59c-.48-1.45-.76-2.99-.76-4.59s.27-3.14.76-4.59l-7.98-6.19C.92 16.46 0 20.12 0 24c0 3.88.92 7.54 2.56 10.78l7.97-6.19z"/><path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.89-5.81l-7.73-6c-2.15 1.45-4.92 2.3-8.16 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48z"/></svg>';
const CSS = `dialog.svd{width:min(560px,100%);max-width:none;max-height:94%;margin:auto auto 0;padding:16px 14px calc(16px + env(safe-area-inset-bottom));box-sizing:border-box;overflow:auto;border:2px solid var(--gold2);border-bottom:0;border-radius:18px 18px 0 0;background:var(--panel);color:var(--ink);font:400 16px/1.3 var(--px)}
.svd[open]{display:grid;gap:10px;animation:up .16s ease-out}.svd h3{margin:0;font:400 20px/1.2 var(--px);color:var(--cream);outline:0}.svd p{margin:0;font-size:16px;line-height:1.35}.svd p.lo{color:var(--mute);font-size:15px}
.svd p.bad,.svo p.bad{color:#f0a07a}.svd p:empty,.svo p:empty{display:none}.svd .b{width:100%;min-height:48px}
.svm{display:grid;gap:8px}.sso{display:flex;align-items:center;justify-content:center;gap:10px;width:100%;min-height:48px;padding:0 12px;border:1px solid #747775;border-radius:10px;background:#fff;color:#1f1f1f;font:500 17px/1 system-ui,-apple-system,Roboto,"Segoe UI",Arial,sans-serif;cursor:pointer}
.sso svg{width:20px;height:20px;flex:none}.sso:disabled{opacity:.5}.sso:focus-visible{outline:3px solid var(--gold);outline-offset:2px}
.sv2{display:grid;grid-template-columns:1fr 1fr;gap:8px}.svc{display:grid;align-content:start;gap:3px;min-width:0;padding:10px;border:2px solid var(--edge2);border-radius:12px;background:var(--panel2);color:var(--ink);text-align:left;font:400 14px/1.3 var(--px);cursor:pointer}
.svc small{font-size:14px;color:var(--mute)}.svc em{font-style:normal;font-size:14px;color:var(--gold)}.svc b{font:400 17px/1.2 var(--px);color:var(--cream);overflow-wrap:anywhere}.svc[aria-checked=true]{border-color:var(--gold);box-shadow:0 0 0 2px var(--gold);background:var(--panel3)}
.svo{display:grid;gap:8px;padding:10px 0 12px}.svo p{margin:0;font-size:15px;line-height:1.35}.svo p.lo{color:var(--mute)}.svo .nm{font:400 17px/1.2 var(--px);color:var(--cream)}.svo .b{width:100%}.svr{display:grid;grid-template-columns:2fr 3fr;gap:8px}.svr .b{padding:0 6px;font-size:16px}
.svk{margin:2px 0;padding:14px 4px;border:2px solid var(--gold);border-radius:12px;background:var(--panel2);color:var(--cream);font:400 clamp(22px,7.2vw,30px)/1.1 var(--px);letter-spacing:.02em;text-align:center;white-space:nowrap;-webkit-user-select:all;user-select:all}
.svd label{display:grid;gap:6px;font:400 17px/1.2 var(--px);color:var(--cream)}.svd input{width:100%;min-height:48px;box-sizing:border-box;padding:0 12px;border:2px solid var(--edge2);border-radius:12px;background:var(--panel2);color:var(--cream);font:400 20px/1.2 var(--px);text-transform:uppercase}.svd input:focus{outline:3px solid var(--gold);outline-offset:1px}
#lost.sb{display:flex;align-items:center;justify-content:center;width:100%;min-height:48px;box-sizing:border-box;margin:8px 0 0;padding:0 14px;border:2px solid var(--edge2);border-radius:12px;background:var(--panel);color:var(--cream);font:400 18px/1.2 var(--px);text-decoration:none}#lost.sb[hidden]{display:none}
.svl{justify-self:start;min-height:44px;display:inline-flex;align-items:center;color:var(--mute);font-size:14px}.svs{display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:8px}`;
W.LinksSaveSheets = H => {
const C = W.LinksCloud, F = W.LinksFire, esc = H.esc, st = D.createElement('style'); st.textContent = CSS; D.head.append(st); C.sum = H.sum;
const ua = navigator.userAgent, icon = navigator.standalone === true || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches, inApp = /; wv\)|FBAN|FBAV|Instagram|Line\/|MicroMessenger|Snapchat|musical_ly|TikTok|Pinterest/.test(ua) || (/iPhone|iPad|iPod/.test(ua) && !/Safari\//.test(ua));
const google = F.google && !icon && !inApp && !H.nostore;
const d = D.createElement('dialog'); d.className = 'svd'; d.id = 'dSave'; d.setAttribute('aria-labelledby', 'svH'); D.body.append(d);
const s = { step: '', say: '', bad: false, busy: false, ask: null, side: '', at: 0, note: '', put: false, typed: '' };
const n = (v, w) => `${v} ${w}${v === 1 ? '' : 's'}`, day = t => { const x = new Date(t); x.setHours(0, 0, 0, 0); return +x; };
const when = t => { if (!t) return ''; const k = Math.round((day(Date.now()) - day(t)) / 864e5), x = new Date(t), h = x.toLocaleTimeString(undefined, { hour: 'numeric', minute: '2-digit' }); return k === 0 ? 'today ' + h : k === 1 ? 'yesterday ' + h : x.toLocaleDateString(undefined, { day: 'numeric', month: 'short' }); };
const B = (k, t, go, off) => `<button class="b${go ? ' go' : ''}" type="button" data-sv="${k}"${off ? ' disabled' : ''}>${t}</button>`;
const GO = off => (google ? `<button class="sso" type="button" data-sv="google"${off ? ' disabled' : ''}>${G}Continue with Google</button>` : '');
const PRIV = '<a class="svl" href="privacy.html" target="_blank" rel="noopener">How your data is kept</a>';
const WHY = { offline: "There's no signal. Try again when you're online.", slow: 'That took too long. Try again.', nocode: 'No career has this code. Check it and try again.', short: 'A save code has 12 letters and numbers.', many: 'Too many tries. Wait a few minutes, then try again.', full: 'Online saving is resting. Try again later.',
room: 'There is no room for this career on this device. Nothing was changed.', moved: 'Another device just saved this career. Try again.', big: 'This career is too large to save online.', other: "That's another Google account. Choose the one you saved with." };
const why = k => WHY[k] || "That didn't work. Try again.";
const list = (m, live) => m.empty || !m.name && !m.cards ? '<b>Empty</b><small>No golfer here.</small>' : `<b>${esc(m.name || 'Unnamed golfer')}${m.overall ? ' · ' + +m.overall : ''}</b>` + [m.season ? 'Season ' + +m.season : m.line, m.ev, n(+m.wins || 0, 'win'), n(+m.cards || 0, 'card') + ' signed', live ? 'A round under way' : '', m.at ? 'Played ' + when(m.at) : ''].filter(Boolean).map(t => `<small>${esc(t)}</small>`).join('');
const user = () => C.state().user || {}, code = () => F.show(user().code), CODE = () => `<div class="svk" id="svCode">${esc(code())}</div>`;
const COPY = () => B('copy', s.put === 'copy' ? 'Copied' : 'Copy', true), SH = x => (navigator.share ? `<div class="svs">${B('share', 'Share')}${x}</div>` : x);
const T = {
offer: () => `<p>Get it back if this browser clears it, or on another device.</p>${say()}<div class="svm">${GO(s.busy)}${B('new', 'Get a save code', !google, s.busy)}</div>${B('no', 'Not now')}${PRIV}`,
code: () => `${CODE()}<p>Type it on any device to get your career back.</p><p class="lo">We can't look it up for you, and anyone who has it can open your career.</p>${say()}${COPY()}${SH(C.state().kept ? B('close', 'Done') : B('wrote', 'I wrote it down'))}`,
back: () => `${GO(s.busy)}<label>Save code<input id="svIn" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="go" value="${esc(s.typed)}"${s.busy ? ' disabled' : ''}></label>${say()}${B('enter', 'Get it back', true, s.busy)}${B('close', 'Cancel')}`,
wait: () => `${say()}${B('close', 'Close')}`,
done: () => `${s.note ? `<p>${esc(s.note)}</p>` : ''}${B(s.re ? 'play' : 'close', s.re ? 'Play' : 'Done', true)}`,
ask: () => `<p class="lo">Career ${s.ask.n}. The other one can be brought back until you next open Links Saga.</p><div class="sv2" role="radiogroup" aria-labelledby="svH">` +
[['phone', 'This device', H.sum(s.ask.n), s.ask.L.live], ['cloud', 'Saved online', s.ask.R.sum, false]].map(([k, t, m, live]) => `<button class="svc" type="button" role="radio" aria-checked="${s.side === k}" data-side="${k}"${s.busy ? ' disabled' : ''}><em>${t}</em>${list(m, live)}</button>`).join('') +
`</div>${say()}${B('keep', 'Keep this career', true, !s.side || s.busy)}${B('later', 'Decide later', false, s.busy)}`,
out: () => `<p>You need your save code to get this career back.</p>${CODE()}${say()}${COPY()}${B('bye', 'Sign out')}${B('close', 'Stay signed in')}`,
erase: () => `<p>This deletes the careers saved online and your login. The careers on this device stay.</p>${say()}${B('erase', 'Delete', false, s.busy)}${B('close', 'Keep them', true, s.busy)}`,
again: () => `<p>Sign in with Google once more to show it's you. Then your saved data is deleted.</p>${say()}<div class="svm">${GO(s.busy)}</div>${B('close', 'Keep them', false, s.busy)}`,
};
const HEAD = { offer: 'Keep your career safe', code: 'Your save code', back: 'Get my career back', wait: 'Google', ask: 'Which career do you want to keep?', out: 'Sign out', erase: 'Delete my saved data', again: 'Delete my saved data', done: () => s.head };
const say = () => `<p id="svSay" class="${s.bad ? 'bad' : 'lo'}" role="status" aria-live="polite">${esc(s.say)}</p>`;
const paint = () => { const h = HEAD[s.step]; d.innerHTML = `<h3 id="svH" tabindex="-1">${esc(typeof h === 'function' ? h() : h)}</h3>${T[s.step]()}`; };
const go = (step, o = {}) => { Object.assign(s, { step, say: '', bad: false, busy: false, put: false, typed: '' }, o); paint(); if (!d.open) { d.showModal(); H.sfx('ui_sheet_open'); } D.getElementById('svH').focus({ preventScroll: true }); };
const wait = t => { Object.assign(s, { busy: true, say: t, bad: false }); if (d.open) paint(); draw(); };
const fail = k => { Object.assign(s, { busy: false, say: k === 'cancel' ? '' : why(k), bad: k !== 'cancel' }); if (k !== 'cancel') H.sfx('ui_back'); if (d.open) paint(); draw(); if (s.step === 'back' && d.open && k !== 'cancel') D.getElementById('svIn').focus({ preventScroll: true }); };
const shut = () => { if (d.open) d.close(); }, held = () => s.step === 'code' && !C.state().kept;
d.addEventListener('cancel', e => { if (held()) e.preventDefault(); });
d.addEventListener('close', () => { if (s.step === 'offer') C.offered(); if (s.step) s.say = ''; s.step = ''; s.typed = ''; H.sfx('ui_sheet_close'); if (W.LinksSave.hold) { H.reload(); return; } draw(); });
const more = a => { const l = +((H.sum(a.n) || {}).cards) || 0, r = +((a.R.sum || {}).cards) || 0; return l > r ? 'phone' : r > l ? 'cloud' : ''; };
const next = () => { const a = C.asks[0]; if (a) { go('ask', { ask: a, side: more(a) }); return true; } return false; };
const newer = r => (r.left ? 'One career online comes from a newer Links Saga. Close the game and open it again to use it.' : '');
async function newCode() {
if (s.busy) return; const open = d.open; H.sfx('ui_select'); wait('Making your code…');
const r = await C.signIn('new'); if (!r.ok) { fail(r.why); return; } s.busy = false; s.say = ''; draw(); check(); if (!open || d.open) go('code');
}
async function enter() {
const t = (D.getElementById('svIn') || {}).value || '', m = /(?:[0-9a-z]{4}[-\u2010-\u2015 ]){2}[0-9a-z]{4}(?![0-9a-z])/i.exec(t); if (s.busy) return; s.typed = t;
if (/LINKS-SAGA\.\d/i.test(t)) { const x = t; shut(); H.bring(x.trim()); return; }
if (!F.tidy(m ? m[0] : t)) { fail('short'); return; } H.sfx('ui_select'); wait('Looking for your career…'); await arrive(await C.signIn('code', m ? m[0] : t), 'back');
}
async function arrive(r, from) {
if (!r.ok) { fail(r.why); return; } wait('Looking for your careers…'); const kind = user().kind; r = await C.check(); s.busy = false; s.say = ''; draw(); H.redraw(); if (!d.open) return;
if (!r.ok) { go('done', { head: "You're signed in", note: r.why === 'full' ? 'Online saving is resting. Your careers come by themselves later.' : "Your careers come by themselves when there's a signal.", re: false }); return; }
if (r.ask.length) { next(); return; }
if (r.down.length) { H.sfx('ui_confirm'); const k = r.down.includes(W.LinksSave.slot) ? W.LinksSave.slot : r.down[0], m = H.sum(k), re = W.LinksSave.hold; go('done', { head: `${m.name || 'Your career'} is on this device`, note: r.down.length > 1 ? `${r.down.length} careers came with your login.` : re ? '' : `In Career ${k}. Switch to it in Options.`, re }); return; }
if (!r.found && !r.up.length && !r.left) { await C.leave(); draw(); go('done', { head: kind === 'google' ? 'No career is saved with this Google account' : 'No career is saved with this code', note: from === 'back' ? 'Try another one, or begin a new career.' : '', re: false }); return; }
H.sfx('ui_confirm'); go('done', { head: r.up.length || r.found ? 'Your career is saved' : "You're signed in", note: newer(r) || (from === 'offer' ? 'It saves by itself after every card you sign.' : ''), re: false });
}
async function toGoogle(from) { if (s.busy) return; H.sfx('ui_select'); wait('Opening Google…'); try { await F.go(from); setTimeout(() => { if (s.busy) fail('slow'); }, 12000); } catch (e) { fail('failed'); } }
async function back() {
const t = await F.back(); if (!t) return; if (!t.ok) { if (t.say === 'cancel') { if (t.why !== 'opts') go(t.why === 'erase' ? 'again' : t.why); return; } go(t.why === 'erase' ? 'again' : t.why === 'opts' ? 'wait' : t.why); fail(t.say); return; }
go(t.why === 'erase' ? 'again' : 'wait'); wait(t.why === 'erase' ? 'Deleting…' : 'Signing in…');
if (t.why === 'erase') { const p = await C.prove(t); if (p.ok) { s.busy = false; erase(); } else fail(p.why); return; } await arrive(await C.signIn('google', t), t.why);
}
async function check() {
if (s.busy || C.busy || !C.state().user) return; const r = await C.check({ left: () => !H.quiet() }); draw(); if (!r.ok) return;
if (r.later) s.later = true; if (r.down.length) { if (W.LinksSave.hold) { H.reload(); return; } H.redraw(); } if (r.ask.length) s.asks = true;
}
async function now() {
if (s.busy) return; H.sfx('ui_select'); wait('Saving…'); const r = await C.check({ now: true }); s.busy = false;
if (!r.ok) { if (C.state().user) { s.say = r.why === 'full' ? '' : why(r.why); s.bad = !!s.say; draw(); } else { s.say = 'Your saved data was deleted on another device.'; s.bad = false; draw(); } return; } s.say = newer(r) || (r.up.length ? 'Saved.' : r.ask.length || r.down.length || !r.found ? '' : 'Everything was already saved.'); s.bad = false; H.redraw(); draw(); if (r.ask.length) { next(); return; }
if (r.down.length) { go('done', { head: 'A longer career was online', note: 'It is on this device now.', re: W.LinksSave.hold }); return; } H.sfx('ui_confirm');
}
async function keep() {
if (!s.side || s.busy) return; const a = s.ask, side = s.side, me = H.sum(a.n); H.sfx('ui_confirm'); wait('Saving…');
const r = await C.answer(a, side, { phone: me.empty ? '' : me.name, cloud: (a.R.sum && a.R.sum.name) || '' }); s.busy = false; s.say = ''; if (!r.ok) { fail(r.why); return; }
H.redraw(); draw(); if (!next()) shut();
}
async function erase() {
if (s.busy) return; H.sfx('ui_select'); wait('Deleting…'); const r = await C.erase(); if (!r.ok) { if (r.why === 'old') go('again'); else fail(r.why); return; }
s.busy = false; draw(); go('done', { head: 'Your saved data is deleted', note: 'The careers on this device are still here.', re: false });
}
const words = () => `Links Saga save code: ${code()}\nGet your career back at linkssaga.com`;
async function copy() {
let ok = false; try { await navigator.clipboard.writeText(code()); ok = true; } catch (e) { const t = D.createElement('textarea'); t.value = code(); t.style.cssText = 'position:fixed;opacity:0'; t.readOnly = true; d.append(t); t.select(); try { ok = D.execCommand('copy'); } catch (x) { ok = false; } t.remove(); }
if (ok) { C.kept(); s.put = 'copy'; s.say = ''; H.sfx('ui_confirm'); } else { s.say = 'Press and hold the code to copy it.'; H.sfx('ui_select'); } s.bad = false; paint(); draw(); const b = d.querySelector('[data-sv="copy"]'); if (b) b.focus({ preventScroll: true });
}
async function share() { H.sfx('ui_select'); try { await navigator.share({ text: words() }); C.kept(); s.say = 'Shared.'; } catch (e) { s.say = ''; } s.bad = false; if (d.open) paint(); draw(); }
const act = (k, from) => { const X = { google: () => toGoogle(from === 'again' ? 'erase' : from), new: newCode, enter, copy, share, now, keep, erase, wrote: () => { C.kept(); H.sfx('ui_confirm'); shut(); }, choose: () => { H.sfx('ui_select'); next(); }, code: () => { H.sfx('ui_select'); go('code'); }, have: () => go('back'), del: () => { H.sfx('ui_select'); go('erase'); },
out: () => { if (user().kind === 'code') { H.sfx('ui_select'); go('out'); } else X.bye(); }, bye: () => { C.signOut(); H.sfx('ui_confirm'); s.step = ''; shut(); s.say = 'Signed out. Your careers are still on this device.'; s.bad = false; draw(); } }; (X[k] || shut)(); };
d.addEventListener('click', e => { const c = e.target.closest('[data-side]'); if (c && !s.busy) { s.side = c.dataset.side; H.sfx('ui_tick'); paint(); const x = d.querySelector(`[data-side="${s.side}"]`); if (x) x.focus({ preventScroll: true }); return; } const b = e.target.closest('[data-sv]'); if (b && !b.disabled) act(b.dataset.sv, s.step); });
d.addEventListener('keydown', e => { if (s.step === 'back' && e.key === 'Enter' && e.target.id === 'svIn') { e.preventDefault(); enter(); return; } if (s.step !== 'ask' || s.busy || !/^Arrow/.test(e.key)) return; e.preventDefault(); s.side = s.side === 'phone' ? 'cloud' : 'phone'; paint(); d.querySelector(`[data-side="${s.side}"]`).focus(); });
const LATE = { full: 'Online saving is resting. It goes on by itself later.', big: 'This career is too large to save online. Keep its code: Move this career, in Careers.' };
function draw() {
const c = C.state(), u = c.user, msg = d.open || !s.say ? '<p></p>' : `<p class="${s.bad ? 'bad' : 'lo'}" role="status">${esc(s.say)}</p>`;
H.drawn(); H.box.innerHTML = '<div class="svo">' + (!u ? `<span class="nm">Keep your career safe</span><p class="lo">${H.nostore ? "This browser won't keep your career when you close the page. A save code brings it back." : 'Your careers are saved on this device. A browser can clear them, so keep them online too.'}</p>${msg}<div class="svm">${GO(s.busy)}${B('new', 'Get a save code', false, s.busy)}${B('have', google ? 'Get my career back' : 'I have a save code', false, s.busy)}</div>`
: `<span class="nm">${c.wait ? 'Waiting to save' : c.saved ? `Saved online · ${esc(when(c.saved))}` : 'Signed in'}</span>${c.wait ? `<p class="lo">${LATE[c.wait] || "It saves by itself when there's a signal."}</p>` : ''}${u.kind === 'google' ? `<p class="lo" style="overflow-wrap:anywhere">Google${u.email ? ' · ' + esc(u.email) : ''}</p>` : ''}${msg}` +
(C.asks.length ? B('choose', 'Choose which career to keep', true, s.busy) : '') + (u.kind === 'code' ? B('code', 'Show my save code', !c.kept, s.busy) : '') + B('now', 'Save now', false, s.busy) + `<div class="svs">${B('out', 'Sign out', false, s.busy)}${B('del', 'Delete my saved data', false, s.busy)}</div>`) + PRIV + '</div>';
}
H.box.addEventListener('click', e => { const b = e.target.closest('[data-sv]'); if (b && !b.disabled) act(b.dataset.sv, 'opts'); });
const idle = W.requestIdleCallback ? f => W.requestIdleCallback(f, { timeout: 4000 }) : f => setTimeout(f, 300); let calm = 0;
const look = () => { s.at = Date.now(); if (!s.busy && !d.open && D.visibilityState === 'visible') idle(() => { if (C.due()) check(); }); };
setTimeout(look, 1200);
setInterval(() => {
if (Date.now() - s.at > 60e3) look();
calm = H.quiet() && !d.open && !s.busy ? calm + 1 : 0; if (calm < 4) return; const c = C.state();
if (c.user && c.user.kind === 'code' && !c.kept) { go('code'); return; }
if (s.asks && C.asks.length) { s.asks = false; next(); return; }
if (s.later) { s.later = false; look(); return; }
if (!c.user && !c.offered && H.card()) go('offer');
}, 400);
D.addEventListener('visibilitychange', () => { if (D.visibilityState === 'visible') look(); }); W.addEventListener('online', look); W.addEventListener('pageshow', e => { if (e.persisted) { s.busy = false; if (d.open) paint(); look(); } });
draw(); back();
return { draw, brought: k => { C.brought(k); s.at = 0; }, back: () => { H.sfx('ui_select'); go('back'); } };
};
})(window);
