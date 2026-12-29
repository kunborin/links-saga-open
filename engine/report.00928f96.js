(function (W) {
'use strict';
const q = W.location ? W.location.search : '', R = {}, get = k => { try { return JSON.parse(W.LinksSave.store.getItem(k) || 'null'); } catch (e) { return null; } };
const DESK = !/[?&]desk=0(?!\d)/.test(q);
R.more = !/[?&]fbmore=0(&|$)/.test(q); R.swings = !/[?&]swingcount=0(&|$)/.test(q); R.loads = R.more && !/[?&]fbloads=0(&|$)/.test(q);
let hi = null; try { const u = W.navigator.userAgentData; if (R.more && u && u.getHighEntropyValues) u.getHighEntropyValues(['model', 'platformVersion']).then(v => { hi = v; }, () => {}); } catch (e) { }
R.phone = (ua, h, touch) => {
const m = re => { const x = re.exec(ua); return x ? x[1].replace(/_/g, '.') : ''; }, v = s => String(s || '').split('.').slice(0, 2).join('.').replace(/\.0$/, '');
const pad = /iPad/.test(ua) || (/Macintosh/.test(ua) && touch > 1), ios = /iPhone|iPod/.test(ua) || pad;
let dev = 'Computer', os = '';
if (ios) { dev = pad ? 'iPad' : 'iPhone'; os = 'iOS ' + (v(m(/OS (\d[\d_]*) like/)) || v(m(/Version\/(\d[\d.]*)/)) || '?'); }
else if (/Android/.test(ua)) { const old = m(/Android [\d.]+; ([^;)]+?)(?: Build[^;)]*)?[;)]/); dev = (h && h.model) || (old && old !== 'K' ? old : 'Android phone'); os = 'Android ' + (v(h && h.platformVersion) || v(m(/Android (\d[\d.]*)/)) || '?'); }
else os = /Windows/.test(ua) ? 'Windows' : /CrOS/.test(ua) ? 'ChromeOS' : /Macintosh/.test(ua) ? 'macOS' : /Linux/.test(ua) ? 'Linux' : 'unknown system';
const n = s => s.split('.')[0], br = m(/EdgA?\/([\d.]+)/) ? 'Edge ' + n(m(/EdgA?\/([\d.]+)/)) : m(/SamsungBrowser\/([\d.]+)/) ? 'Samsung Internet ' + n(m(/SamsungBrowser\/([\d.]+)/)) : m(/(?:Firefox|FxiOS)\/([\d.]+)/) ? 'Firefox ' + n(m(/(?:Firefox|FxiOS)\/([\d.]+)/))
: m(/(?:Chrome|CriOS)\/([\d.]+)/) ? (/; wv\)/.test(ua) ? 'inside an app, Chrome ' : 'Chrome ') + n(m(/(?:Chrome|CriOS)\/([\d.]+)/)) : /Safari\//.test(ua) ? 'Safari' : ios ? 'inside an app' : 'unknown browser';
return `${dev}, ${os}, ${br}`;
};
const LIE = { 0: 'in the hole', 1: 'tee', 2: 'fairway', 3: 'fringe', 4: 'green', 5: 'rough', 6: 'deep grass', 7: 'bushes', 8: 'bunker', 9: 'road', 10: 'path', 11: 'wall', 12: 'out of bounds', 13: 'water', 14: 'bare ground' };
const CLUB = ['Driver', '3 Wood', '5 Wood', '4 Iron', '5 Iron', '6 Iron', '7 Iron', '8 Iron', '9 Iron', 'Pitching Wedge', 'Gap Wedge', 'Sand Wedge', 'Lob Wedge', 'Putter'];
R.shot = x => {
const club = CLUB[x.ci] || 'Club', putt = x.ci === CLUB.length - 1, to = x.l1 == null || x.l1 < 0 ? 'still moving' : LIE[x.l1] || 'unknown';
const far = putt ? (x.d0 > 0 ? `from ${Math.max(1, Math.round(x.d0 * 3))} ft` : '') : x.yds >= 0 && x.l1 != null && x.l1 >= 0 ? `${Math.round(x.yds)} yd` : '';
return `${club}${far ? ' ' + far : ''}, ${LIE[x.l0] || 'unknown'} to ${to}${x.pen ? ', penalty' : ''}`;
};
R.shots = (hole, hist) => (hist && hist.length ? `${hole ? `hole ${hole}: ` : ''}${hist.slice(-5).map(R.shot).join('; ')}` : 'none yet');
R.where = at => {
if (at) return { course: at.course, hole: at.hole, shots: R.shots(at.hole, at.hist) };
const L = W.LinksRounds, cur = L.current(), r = cur && !cur.done ? cur : L.history()[0], open = r === cur && r ? L.shot(r) : null, log = get('links.homelog'), h0 = Array.isArray(log) && log.length ? log[log.length - 1] : null;
if (!r) return { course: null, hole: null, shots: 'none yet' };
const live = open && open.st && Array.isArray(open.st.hist) ? open.st.hist : [], hs = r.holes || [], last = hs[hs.length - 1];
const old = last && Array.isArray(last.shots) ? last.shots.map(a => ({ ci: a[0], l0: a[1], l1: a[2], yds: a[3], d0: a[4], pen: a[5] })) : [];
return { course: r.course, hole: open ? open.hole : r === cur ? L.next(r) || null : h0 ? h0.h : null, shots: live.length ? R.shots(open.hole, live) : R.shots(last && last.no, old) };
};
R.qual = (s, car) => {
const L = W.LinksRounds, SN = W.G.Season, st = s && Array.isArray(s.stops) ? s.stops.find(x => x.id === 'q') : null, q = s && s.q, cur = L.current();
if (q && st && Array.isArray(st.entrants) && st.entrants.includes('me')) {
const po = q.po && !q.po.off;
if ((q.cards || []).includes('me')) return po ? 'card won over three more holes' : 'card won';
return po ? 'no card, lost over three more holes' : q.miss > 0 ? `no card, ${q.miss} shot${q.miss > 1 ? 's' : ''} short` : 'no card';
}
if (car && Array.isArray(car.firsts) && car.firsts.some(f => f.k === 'card')) return 'card won';
if ((cur && !cur.done && cur.sday && cur.sday.stop === 'q') || (st && s.at && s.stops[s.at.s] === st && s.at.d > 0)) return 'under way';
return ((SN.careers().me) || []).some(x => x && x.q) ? 'no card so far' : 'not played yet';
};
R.swing = (s, car) => {
const r = get('links.swings.v1') || {}, c = k => (Number.isFinite(r[k]) && r[k] > 0 ? Math.round(r[k]) : 0), n = c('n'), no = c('no');
const sw = `${n ? `${n} timed, average ${Math.round(c('ms') / n)} ms off, ${c('in')} in the window` : 'none timed yet'}${no ? `, ${no} with no tap` : ''}`;
const P = (Array.isArray(r.pr) ? r.pr.filter(Number.isFinite) : []).sort((a, b) => a - b), k = P.length, md = k ? Math.round((P[(k - 1) >> 1] + P[k >> 1]) / 2) : 0;
const pu = k ? `${k > 98 ? 'last ' : ''}${k} let go, median ${md ? `${Math.abs(md)} ms ${md > 0 ? 'late' : 'early'}` : '0 ms off'}` : 'none yet';
return `Swings: ${sw}. Putts: ${pu}. Relaxed: ${W.G.Season.relaxedNow() ? 'on' : 'off'}. Qualifier: ${R.qual(s, car)}`;
};
R.load = () => {
let A = null; try { A = JSON.parse(W.localStorage.getItem('links.loadlog')); } catch (e) { }
const s = v => (Math.max(0, v) / 1000).toFixed(1); let c0 = '';
const L = (Array.isArray(A) ? A : []).filter(x => x && x.h && x.ms > 0).slice(-4).map(x => {
const T = Array.isArray(x.t) && x.t.length === 6 ? x.t : null, c = x.c && x.c !== c0 ? x.c + ' ' : ''; if (x.c) c0 = x.c;
return `${c}hole ${x.h} ${s(x.ms)} s${T ? `${T[2] >= 1000 ? `, start ${s(T[2])}` : ''}, ${/^(held|store)$/.test(x.ph) ? 'stored' : 'download'} ${s(T[3] - T[2])}, build ${s(T[5] - T[3])}` : ''}${x.nf ? ', no frame' : ''}`;
});
return `Loads: ${L.join('; ') || 'none yet'}`;
};
R.text = o => {
const safe = (f, or) => { try { return f(); } catch (e) { return or; } }, w = safe(() => R.where(o.at), { shots: 'could not be read' }), err = get('links.err'), dpr = Math.round((W.devicePixelRatio || 1) * 100) / 100;
return ['Links Saga feedback', `Build: ${(W.__VER && W.__VER.b) || 'unknown'}`,
...(R.more ? [`Phone: ${safe(() => R.phone(W.navigator.userAgent, hi, W.navigator.maxTouchPoints), 'unknown')}${W.__noStore ? '. Saving is blocked' : ''}`.replace(DESK ? 'Phone: Computer, ' : /$^/, 'Computer: ')] : []),
`Course: ${w.course ? safe(() => o.name(w.course), w.course) : 'none yet'}${w.course && w.hole ? `, hole ${w.hole}` : ''}`, `Screen: ${W.innerWidth} x ${W.innerHeight}, scale ${dpr}`,
...(R.more ? [`Last shots: ${w.shots}`] : []), ...(R.swings ? [safe(() => R.swing(o.season, o.career), 'Swings: could not be read')] : []),
`Last error: ${err && err.m ? String(err.m).slice(0, 200) : 'none'}`, ...(R.loads ? [safe(R.load, 'Loads: could not be read')] : []), '', 'What happened: '].join('\n');
};
R.WORDS = { before: R.more ? 'Copies the build, your ' + (G.tapw && G.tapw('tap') !== 'tap' ? 'computer' : 'phone') + ' and screen, course and hole, last shots,' + (R.loads ? ' load times,' : '') + (R.swings ? ' how your swings and putts were timed, how the Qualifier went' : '') + ' and the last error. No name.'
: R.swings ? 'Copies the build, course, hole, screen size, last error, how your swings and putts were timed and how the Qualifier went. No name.' : 'Copies the build, course, hole, screen size and last error. No name, no scores.',
after: 'Copied. Send it to whoever shared the game with you.', box: 'Your phone said no to copying. Hold the text, choose Copy, and send it to whoever shared the game with you.' };
R.copy = async (t, out) => {
out.value = t; out.hidden = false;
try { await W.navigator.clipboard.writeText(t); out.blur(); return true; } catch (e) { }
out.focus({ preventScroll: true }); out.select(); try { out.setSelectionRange(0, t.length); } catch (e) { }
try { if (W.document.execCommand('copy')) { out.blur(); return true; } } catch (e) { }
return false;
};
R.canShare = !/[?&]fbshare=0(&|$)/.test(q) && typeof W.navigator.share === 'function';
R.share = async t => { try { await W.navigator.share({ title: 'Links Saga feedback', text: t }); return 'shared'; } catch (e) { return e && e.name === 'AbortError' ? '' : false; } };
R.WORDS.shared = 'Shared. Thank you.';
W.LinksReport = R;
})(window);
