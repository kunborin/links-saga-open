{
const $ = id => document.getElementById(id);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const ownDrag = (el, sel) => { let x = 0, y = 0, on = false;
el.addEventListener('touchstart', e => { on = !sel || !!e.target.closest(sel); x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
el.addEventListener('touchmove', e => { const t = e.touches[0]; if (on && e.cancelable && Math.abs(t.clientX - x) >= Math.abs(t.clientY - y)) e.preventDefault(); }, { passive: false }); };
const ord = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const L = G.Look, R = G.Rig, C = G.Cast, LR = window.LinksRounds, fmtPar = LR.fmtPar;
const reduceMq = matchMedia('(prefers-reduced-motion: reduce)');
const LOCK = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4"/></svg>';
const CUP = '<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h10v5a5 5 0 0 1-10 0zM7 5H3v2a4 4 0 0 0 4 4M17 5h4v2a4 4 0 0 1-4 4M12 13v5M8 21h8"/></svg>';
const NM = G.Names;
const TOUR = [
{ id: 'coastal', n: NM.course('coastal'), at: NM.place('coastal'), land: 'Clifftop by the sea', st: 'open', mat: NM.marks('coastal'), mech: 'Carries over the sea, and greens on the cliffs',
bg: 'linear-gradient(#2f6f9e 0 30%,#e8f1f2 30% 36%,#7a6a5a 36% 58%,#6fae4f 58%)' },
{ id: 'sandpine', n: NM.course('sandpine'), at: NM.place('sandpine'), land: 'Sand and pine', st: 'open', mat: NM.marks('sandpine'), mech: 'Crowned greens that shed anything short or long',
bg: 'linear-gradient(#2f4a2c 0 30%,#d9c08a 30% 62%,#a07a4a 62% 70%,#7fb04a 70%)' },
{ id: 'saltmarsh', n: NM.course('saltmarsh'), at: NM.place('saltmarsh'), land: 'Lakes', st: 'open', mat: NM.marks('saltmarsh'), mech: 'Water on almost every hole: carry it or lay up',
bg: 'linear-gradient(#7fbf4a 0 24%,#6b4a2a 24% 30%,#2b6f8f 30% 76%,#6b4a2a 76% 82%,#8fcf5a 82%)' },
{ id: 'ironvale', n: NM.course('ironvale'), at: NM.place('ironvale'), land: 'Parkland', st: 'open', mat: NM.marks('ironvale'), mech: 'The fastest greens in the game',
bg: 'linear-gradient(#8fa86a 0 22%,#e3d6a8 22% 34%,#5f8f3f 34% 70%,#e3d6a8 70% 76%,#6f9f4a 76%)' },
{ id: 'piedmont', n: NM.course('piedmont'), at: NM.place('piedmont'), land: 'Parkland', st: 'open', mat: NM.marks('piedmont'), mech: 'Slick, sloping greens',
bg: 'linear-gradient(#24432a 0 30%,#d4607a 30% 40%,#3f8a3a 40%)' },
{ id: 'saguarowash', n: NM.course('saguarowash'), at: NM.place('saguarowash'), land: 'Desert', st: 'open', mat: NM.marks('saguarowash'), mech: 'Narrow grass, cactus on both sides',
bg: 'linear-gradient(#e0b27a 0 30%,#b5653a 30% 46%,#d9b98a 46% 66%,#79b04a 66%)' },
{ id: 'kahiko', n: NM.course('kahiko'), at: NM.place('kahiko'), land: 'Tropical volcanic', st: 'open', mat: NM.marks('kahiko'), mech: 'Big hills, wind and long downhill par 5s',
bg: 'linear-gradient(#1f6f8f 0 26%,#2b2b30 26% 44%,#4fae4a 44%)' },
{ id: 'whinmouth', n: NM.course('whinmouth'), at: NM.place('whinmouth'), land: 'Links', st: 'open', mat: NM.marks('whinmouth'), mech: 'Firm ground and wind: run it in low',
bg: 'linear-gradient(#d8c596 0 16%,#c9a24a 16% 38%,#8fbf4a 38% 70%,#3f8fbf 70% 78%,#6fa84a 78%)' },
{ id: 'twinburns', n: NM.course('twinburns'), at: NM.place('twinburns'), land: 'A second links', st: 'open', mat: NM.marks('twinburns'), mech: 'Two burns to cross and a south-west wind',
bg: 'linear-gradient(#b5a07a 0 22%,#3f8fbf 22% 30%,#8fbf4a 30% 64%,#c9a24a 64%)' },
{ id: 'hinoki', n: NM.course('hinoki'), at: NM.place('hinoki'), land: 'Mountain valley', st: 'open', mat: NM.marks('hinoki'), mech: 'Fairways that bend around ponds, pines and bamboo',
bg: 'linear-gradient(#24402c 0 30%,#a9b4b0 30% 36%,#3f7f9f 36% 42%,#5f9f45 42% 86%,#b5432a 86%)' },
{ id: 'redgum', n: NM.course('redgum'), at: NM.place('redgum'), land: 'Heathland', st: 'open', mat: NM.marks('redgum'), mech: 'Firm sand that runs, and heath to carry off the tee',
bg: 'linear-gradient(#4e5230 0 26%,#9c8090 26% 34%,#c98a4e 34% 42%,#8fb84e 42% 84%,#b4552e 84%)' },
{ id: 'hollin', n: NM.course('hollin'), at: NM.place('hollin'), land: 'Heather', st: 'open', mat: NM.marks('hollin'), mech: 'Firm turf that runs, heather that grabs',
bg: 'linear-gradient(#5a3e58 0 24%,#e8e6de 24% 28%,#1f3a28 28% 38%,#e2d6ae 38% 44%,#5f8a3a 44% 84%,#9a6a8c 84%)' },
];
const OPEN = TOUR.filter(c => c.st === 'open');
const tourOf = id => TOUR.find(c => c.id === id) || TOUR[0];
const LOCAL = [{ id: 'municipal', n: NM.course('municipal'), at: NM.place('municipal'), holes: 9 }];
const nineAt = id => LOCAL.some(c => c.id === id);
const cname = id => { const c = TOUR.find(x => x.id === id) || LOCAL.find(x => x.id === id); return c ? c.n : NM.course(id) || TOUR[0].n; };
const spoke = id => cname(id).replace(/ Municipal$/, '');
const CD = {}, HJ = {};
const DAY = { practice: 'Practice round', r1: 'Saturday', r2: 'Sunday', r3: 'Saturday', final: 'Sunday' };
const WXN = (wx, course) => ({ still: 'Still', clear: 'Clear', overcast: 'Overcast', haar: course === 'twinburns' ? 'Haar' : 'Fog', rain: 'Showers', gale: 'Gale' })[wx] || '';
const WALKFIX = !/[?&]walkfix=0(?!\d)/.test(location.search);
const CLEARER = !/[?&]clearer=0(?!\d)/.test(location.search);
const skyWord = (s, stop, day, wx) => { const L = CLEARER && G.Skies ? G.Skies.of(stop.course, wx, `${s.id}:${stop.id}:${day}`, 0, day === 'r1') : null; return (L && L.name) || WXN(wx, stop.course); };
const qLine = (n, v) => (CLEARER ? `Top ${n} go on tour: ${fmtPar(v)}` : `Last card ${fmtPar(v)}`);
const qGap = (n, g) => (CLEARER ? (g ? `${Math.abs(g)} shot${Math.abs(g) === 1 ? '' : 's'} ${g > 0 ? 'inside' : 'outside'} the top ${n}` : `Just inside the top ${n}`) : g > 0 ? `${g} inside the line` : g < 0 ? `${-g} outside the line` : 'On the line');
const ATTRS = [
['power', 'Power', 'How far each club carries'], ['accuracy', 'Accuracy', 'Left to right spread of a pure full swing'],
['control', 'Distance control', 'Long to short spread of a pure full swing'], ['short', 'Short game', 'Spread on chips, pitches and bunker shots'],
['putting', 'Putting', 'How likely your putts are to drop'], ['tempo', 'Tempo', 'Width of the impact window'],
];
const HOLE8 = [[40, 45.2], [50, 48.4], [60, 49.6], [70, 50.6], [80, 52.1], [90, 54.6], [95, 58.6], [99, 58.7]];
const HOLE8UP = [[40, 41.9], [50, 46.7], [60, 48.5], [70, 50.3], [75, 51.2], [80, 53.4], [88, 56.9], [90, 59.6], [95, 63.5], [99, 63.5]];
const make8 = t => { if (SCR && G.puttOdds) return Math.round(G.puttOdds(t, G.Tour.mine ? G.Tour.mine(t, 'putting') : G.Tour.internal(t, 'putting')) * 1000) / 10; const T8 = G.Tour.PUTT_SKILL && G.Tour.PUTT_SKILL.on ? HOLE8UP : HOLE8; let i = 1; while (i < T8.length - 1 && t > T8[i][0]) i++; const [a, pa] = T8[i - 1], [b, pb] = T8[i]; return Math.round((pa + (pb - pa) * Math.min(1, Math.max(0, (t - a) / (b - a)))) * 10) / 10; };
const LINES = {
moira: (n, c) => `Evening, ${n}. Light wind tonight. ${c} is ready when you are.`,
hamish: (n, c) => `Forty years I've carried, ${n}. ${c}? I know every hollow of it. Shall we?`,
priya: (n, c) => `Firm fairways at ${c} tonight, ${n}: plan on fifteen yards of roll. Card's ready.`,
callum: (n, c) => `Ready when you are, ${n}! ${c}, then. Wind's off the left, I reckon. Probably.`,
dougie: (n, c) => `No rush, ${n}. ${c} will still be there when you've had your tea.`,
agnes: (n, c) => `Good evening, ${n}. ${c} tonight. Shoulders square, and do write neatly on the card.`,
kwame: (n, c) => `${c} tonight, ${n}. Trust the read, and the second putt takes care of itself.`,
mei: (n, c) => `I have ${c} in three colors of ink, ${n}. Blue says we're ready.`,
rab: (n, c) => `${n}. ${c}. Let's go.`,
isla: (n, c) => `I've played ${c} in my head twice already, ${n}. Your turn.`,
tomasz: (n, c) => `${c}, ${n}. You hit it, I'll find it. I know where every hollow is.`,
eilidh: (n, c) => `Oh, ${c} tonight, ${n}! Lovely. I'll talk you all the way around. Not over the putts, mind.`,
};
const LINES0 = {
moira: c => `Evening. Light wind tonight. ${c} is ready when you are.`,
hamish: c => `Forty years I've carried. ${c}? I know every hollow of it. Shall we?`,
priya: c => `Firm fairways at ${c} tonight: plan on fifteen yards of roll. Card's ready.`,
callum: c => `Ready when you are! ${c}, then. Wind's off the left, I reckon. Probably.`,
dougie: c => `No rush. ${c} will still be there when you've had your tea.`,
agnes: c => `Good evening. ${c} tonight. Shoulders square, and do write neatly on the card.`,
kwame: c => `${c} tonight. Trust the read, and the second putt takes care of itself.`,
mei: c => `I have ${c} in three colors of ink. Blue says we're ready.`,
rab: c => `${c}. Let's go.`,
isla: c => `I've played ${c} in my head twice already. Your turn.`,
tomasz: c => `${c}. You hit it, I'll find it. I know where every hollow is.`,
eilidh: c => `Oh, ${c} tonight! Lovely. I'll talk you all the way around. Not over the putts, mind.`,
};
const FIRSTV = {
moira: () => "So you're the one. Mac says you ask too many questions. Good. I'm Moira.",
hamish: n => `${n}, is it? Forty years I've carried. Mac I've known for thirty of them.`,
priya: n => `${n}. I've read your Qualifier card twice. We'll start with your misses.`,
callum: n => `${n}! Brilliant. I'm Callum. I know these courses. Most of them. Some.`,
dougie: n => `No rush, ${n}. Mac said you'd be along. Tea first, then golf.`,
agnes: n => `Good day, ${n}. Mac taught you manners, I hope. Stand up straight.`,
kwame: n => `${n}. Mac says you can putt. We'll find out together, calmly.`,
mei: n => `${n}. I've started your yardage book already. Three colors. You'll learn them.`,
rab: () => "Rab. Bag's mine now.",
isla: n => `You're ${n}! I watched your whole Qualifier. I've got notes. Lots of notes.`,
tomasz: n => `${n}. Tomasz. Mac says you hit it, so I'll find it.`,
eilidh: () => "Mac's told me everything. Well, he said four words. I filled in the rest.",
};
const MACL = {
flash: 'There you are. Remember that evening at the municipal?',
today: "That was a long time ago. Let's see who you are today.",
friend: 'You never learned this game alone. Who was always there with you?',
rival: 'And the one you could never stand losing to. Who was that?',
};
const VOX = { moira: 'moira', hamish: 'elder', priya: 'rival', callum: 'august', dougie: 'elder', agnes: 'moira', kwame: 'elder', mei: 'rival', rab: 'elder', isla: 'kid', tomasz: 'august', eilidh: 'moira' };
const FEAT = { run: 3, pair: 2, yards: 15, bogeys: 1, leave: 0.5, tee: 4, wide: 4, putt: 35 };
const HOW = {
tartan: 'Hole a shot from fairway or rough, 15 yards or more out', check: 'Make three birdies in a row, or two in a row and an eagle',
clubtie: 'Play a full 18 with one bogey at most, nothing worse', hickory: 'Leave a greenside bunker shot inside 18 inches, or hole it',
award: 'Stop a par-3 tee shot inside 4 feet, or hole it', patchwork: 'Miss four fairways at most in a full 18',
leaf: 'Hole a putt of 35 feet or more', vest: 'Make par or better on a hole with a penalty stroke',
};
const PRIZE = { course: 'twinburns', hole: 15 };
const PDOC = 'prizes', PKEY = 'links.prizes.v1';
const SAVE = LinksSave.store;
const KEYS = { look: 'linksgolfer.look.v2', lookOld: 'linksgolfer.look.v1', player: 'linksgolfer.player.v2', playerOld: 'linksgolfer.player.v1', profile: 'linkssaga.profile.v1' };
const TS = G.Tour;
const store = {
get(k) { try { return JSON.parse(SAVE.getItem(k) || 'null'); } catch (e) { return null; } },
set(k, v) { try { SAVE.setItem(k, JSON.stringify(v)); } catch (e) { } },
del(k) { try { SAVE.removeItem(k); } catch (e) { } },
};
const DEFP = () => ({ caddie: 'moira', sound: true, captions: 'off', vol: { music: 0.8, effects: 0.8, amb: 0.7 }, motion: null, course: 'municipal', post: true, seen: [], gone: [] });
let look, rate, prof, owned = new Set();
function load() {
look = L.clean(store.get(KEYS.look) || store.get(KEYS.lookOld));
rate = {}; for (const [k] of ATTRS) rate[k] = TS.AVG;
let sv = store.get(KEYS.player);
if (!sv) { const v1 = store.get(KEYS.playerOld); if (v1) { sv = TS.migrate(v1); store.set(KEYS.player, sv); } }
for (const [k] of ATTRS) if (sv && Number.isFinite(sv[k])) rate[k] = TS.clamp(sv[k]);
if (G.Growth && G.Growth.clampRate && sv && G.Growth.clampRate(rate)) store.set(KEYS.player, { ...sv, ...rate });
const p = store.get(KEYS.profile) || {};
prof = Object.assign(DEFP(), p, { vol: Object.assign(DEFP().vol, p.vol || {}) });
if (!C.caddies.some(c => c.id === prof.caddie)) prof.caddie = 'moira';
if (!OPEN.some(c => c.id === prof.course) && !nineAt(prof.course)) prof.course = LOCAL[0].id;
if (!Array.isArray(prof.seen)) prof.seen = []; if (!Array.isArray(prof.gone)) prof.gone = [];
owned = earned();
if (!Array.isArray(prof.pzSeen)) { prof.pzSeen = [...owned]; store.set(KEYS.profile, prof); }
}
const saveProf = () => store.set(KEYS.profile, prof);
const caddie = () => C.caddies.find(c => c.id === prof.caddie) || C.caddies[0];
const motionOn = () => (prof.motion == null ? !reduceMq.matches : prof.motion);
const fullName = () => look.name.trim() || L.DEF.name;
const first = () => fullName().split(/\s+/)[0];
const avg = () => Math.round(ATTRS.reduce((a, [k]) => a + rate[k], 0) / ATTRS.length);
const cards = () => LR.history();
function oldPrizes(all) {
const got = new Set();
for (const r of all) {
if (r.course === PRIZE.course) for (const h of r.holes || []) if (h.no === PRIZE.hole) {
if (h.s <= h.par && !h.pu) got.add('tartan');
if (h.gir) got.add('check');
const last = h.shots && h.shots[h.shots.length - 1];
if (last && last[1] === 8 && last[2] === 0) got.add('hickory');
}
if (LR.full(r) && r.sum.toPar < 0) got.add('clubtie');
}
return got;
}
function feats(all) {
const got = new Set();
for (const r of all) {
if (r.cup) continue;
const n = r.nHoles || 18, at = h => (h.no - (r.startHole || 1) + n) % n, H = [...(r.holes || [])].sort((a, b) => at(a) - at(b));
let run = 0, best = 0, prev = null, eagle = false, bogeys = 0, clean = true, fw = 0, wide = 0;
for (const h of H) {
const under = !h.pu && h.s < h.par;
run = under ? (prev != null && at(h) === prev + 1 ? run + 1 : 1) : 0; prev = at(h); best = Math.max(best, run);
if (!h.pu && h.s <= h.par - 2) eagle = true;
if (h.pu || h.s > h.par + 1) clean = false; else if (h.s > h.par) bogeys++;
const sh = (!h.pu && h.shots) || [], last = sh[sh.length - 1];
if (last && last[2] === 0 && (last[1] === 2 || last[1] === 5) && last.length >= 5 && last[4] >= FEAT.yards) got.add('tartan');
const tee = sh[0], two = sh[1], far = x => (x && x.length >= 5 && Number.isFinite(x[4]) ? x[4] * 3 : null);
if (h.par === 3 && tee && !tee[5] && (tee[2] === 0 || (far(two) != null && far(two) <= FEAT.tee))) got.add('award');
if (last && last[2] === 0 && last[1] === 4 && far(last) != null && Math.round(far(last)) >= FEAT.putt) got.add('leaf');
if (!h.pu && h.pen > 0 && h.s <= h.par) got.add('vest');
if (h.fir != null) { fw++; if (!h.fir) wide++; }
sh.forEach((x, i) => {
if (x[1] !== 8) return;
const nx = sh[i + 1];
if (x[2] === 0 ? i === sh.length - 1 : nx && nx.length >= 5 && Number.isFinite(nx[4]) && nx[4] <= FEAT.leave) got.add('hickory');
});
}
if (best >= FEAT.run || (best >= FEAT.pair && eagle)) got.add('check');
if (clean && bogeys <= FEAT.bogeys && LR.full(r) && H.length >= 18) got.add('clubtie');
if (LR.full(r) && H.length >= 18 && fw && wide <= FEAT.wide) got.add('patchwork');
}
return got;
}
const prizeRec = () => { const p = store.get(PKEY); return p && Array.isArray(p.got) && Number.isFinite(p.old) ? p : null; };
const prizeIds = ids => [...new Set(ids)].filter(id => L.UNLOCKS.some(u => u.id === id));
function earned() {
const cur = LR.current(), all = cur ? [cur, ...cards()] : cards();
let rec = prizeRec(), dirty = false;
if (!rec) { rec = { v: 1, got: prizeIds([...oldPrizes(all)]), old: Date.now() }; dirty = true; }
const got = new Set(prizeIds(rec.got));
for (const id of feats(all)) if (!got.has(id)) { got.add(id); dirty = true; }
if (dirty) { store.set(PKEY, { ...rec, v: 1, got: [...got] }); prizePush(); }
return got;
}
load();
const GA = window.GolfAudio;
let seaH = null, roomH = null, roomId = null;
let aReady = false, started = false, seaOn = false, gearOn = false, want = 'mus_title', unlockAt = -1e9, tuneLate = false;
const slowLine = () => { try { let n = 0, t = 0, to = 0; for (const e of performance.getEntriesByType('resource').filter(e => e.transferSize > 0 && e.responseEnd).sort((a, b) => a.requestStart - b.requestStart)) { n += e.encodedBodySize; t += Math.max(0, e.responseEnd - Math.max(to, e.requestStart)); to = Math.max(to, e.responseEnd); } return n < 2e5 || n * 8 / t < 4000; } catch (e) { return true; } };
const tuneWait = () => { if (tuneLate || !slowLine()) return; tuneLate = true; setTimeout(tuneNow, 20000); }, tuneNow = () => { if (tuneLate) { tuneLate = false; wake(); } };
const BUSES = { music: ['music', 'stinger'], effects: ['sfx', 'ui', 'voice'], amb: ['amb', 'crowd'] };
const live = () => aReady && started && prof.sound;
function mix() {
if (!aReady || !started) return;
const base = GA.manifest().buses;
for (const [k, list] of Object.entries(BUSES)) for (const b of list) GA.setVolume(b, base[b] * prof.vol[k]);
GA.mute(!prof.sound);
}
function music(id) { want = id; if (live() && !tuneLate && GA.currentMusic() !== id) GA.music(id, { fade: 1.6 }); }
function wake() {
if (!aReady || !started) return;
mix();
if (!gearOn && GA.GROUPS && GA.GROUPS.gear) { gearOn = true; GA.load(GA.GROUPS.gear.filter(id => GA.manifest().sounds[id])); }
if (!prof.sound) return;
if (!tuneLate && GA.currentMusic() !== want) GA.music(want, { fade: 2 });
if (!seaOn && !tuneLate) { seaOn = true; seaH = GA.play('amb_ocean_cliffs', { volume: 0.4, fadeIn: 4 }); }
room();
seasonJingle(); seasonPaper(); letterRing();
}
const ROOMS = { locker: 'amb_clubhouse_room', player: 'amb_clubhouse_room', caddie: 'amb_clubhouse_room', results: 'amb_fireside', room: 'amb_clubhouse_room' };
function room() {
if (!live()) return;
const id = ROOMS[view] || null; if (id === roomId) return;
if (roomH) { roomH.stop(1.2); roomH = null; }
roomId = id; if (id) roomH = GA.play(id, { volume: 0.55, fadeIn: 1.5 });
if (seaH && seaH.setVolume) seaH.setVolume(id ? 0.06 : 0.4, 1.2);
}
const sfx = (id, o) => { if (live()) GA.play(id, o); };
if (GA) GA.init({ base: '', manifest: 'audio/manifest.json' }).then(() => { aReady = true; wake(); }).catch(() => {});
function firstTouch(e) { if (!aheadDone && e.target && e.target.closest && e.target.closest('[data-go="who"]')) tuneWait(); started = true; unlockAt = performance.now(); if (GA && GA.unlock) GA.unlock(); $('bSound').classList.remove('nudge'); wake(); }
addEventListener('pointerdown', firstTouch, { once: true, capture: true });
addEventListener('keydown', firstTouch, { once: true, capture: true });
const grade = G.makeGrade(G.GOLDEN.grade), SUN = G.GOLDEN.light.sunTint, SDX = 1.487, SDY = 0.625, LAMP = 1.12;
function bake(sp, plain) {
const w = sp.w, h = sp.h, img = document.createElement('canvas'); img.width = w; img.height = h;
const ic = img.getContext('2d'), id = ic.createImageData(w, h), d = id.data, pts = [];
let l = w, t = h, r = -1, b = -1;
for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
const c = sp.px[y * w + x]; if (!c || (c.length === 4 && c[3] < 0.5)) continue;
const q = plain ? [c[0] * LAMP, c[1] * LAMP, c[2] * LAMP] : grade(c[0] * SUN[0], c[1] * SUN[1], c[2] * SUN[2]), k = (y * w + x) * 4;
d[k] = q[0]; d[k + 1] = q[1]; d[k + 2] = q[2]; d[k + 3] = 255;
if (x < l) l = x; if (x > r) r = x; if (y < t) t = y; if (y > b) b = y;
const z = sp.ay - y + 0.5; if (z >= 0) pts.push(x, z);
}
ic.putImageData(id, 0, 0);
let sh = null;
return { img, get sh() { return sh || (sh = castShadow(pts, w, sp.ay)); }, ax: sp.ax, ay: sp.ay, ox: 2, box: r < 0 ? [0, 0, w - 1, h - 1] : [l, t, r, b] };
}
function castShadow(pts, w, ay) {
const zm = ay + 1, ox = 2, sw = w + Math.ceil(SDX * zm) + 4, shh = Math.ceil(SDY * zm) + 4;
const sh = document.createElement('canvas'); sh.width = sw; sh.height = shh;
const sc = sh.getContext('2d'), sd = sc.createImageData(sw, shh);
for (let i = 0; i < pts.length; i += 2) for (let q = 0; q < 2; q++) {
const zz = pts[i + 1] + q * 0.5, X = Math.round(pts[i] + SDX * zz) + ox, Y = Math.round(SDY * zz) + 1;
if (X < 0 || Y < 0 || X >= sw || Y >= shh) continue;
const k = (Y * sw + X) * 4; sd.data[k] = 128; sd.data[k + 1] = 135; sd.data[k + 2] = 217; sd.data[k + 3] = 255;
}
sc.putImageData(sd, 0, 0);
return sh;
}
const shadow = (ctx, s, X, Y) => { ctx.globalCompositeOperation = 'multiply'; ctx.drawImage(s.sh, X - s.ax - s.ox, Y - 1); ctx.globalCompositeOperation = 'source-over'; };
const body = (ctx, s, X, Y) => ctx.drawImage(s.img, X - s.ax, Y - s.ay);
const FRONT = [Math.cos(1.25), -Math.sin(1.25)];
const FEET = [0, 0, 0];
const mirF = (o, F) => (o.lefty ? [F[0], -F[1]] : F);
const golfer = (pose, lk = look, F = FRONT, anchor, plain, as) => { let o = L.build(lk); if (as) o = G.React.dress(as, o); return bake(R.render(pose, o, { F: o.toUs ? F : mirF(o, F) }, anchor ? { w: 60, h: 56, anchor } : { w: 60, h: 56 }), plain); };
const castBaked = (who, F = FRONT) => { const o = C.outfit(who); return bake(R.render(C.pose(who), o, { F: mirF(o, F) }, { w: 60, h: 56, anchor: [0, 0, 0] })); };
function crop(s, frame, scale) {
const [l, t, r, b] = s.box, cx = Math.round((l + r) / 2);
const f = { head: [cx - 8, t - 1, 16, 15, 3], torso: [cx - 11, t + 8, 22, 20, 2], legs: [cx - 11, b - 21, 22, 23, 2] }[frame] || [l - 2, t - 2, r - l + 5, b - t + 5, 2];
const c = document.createElement('canvas'); c.width = f[2]; c.height = f[3]; c.className = 'px';
c.getContext('2d').drawImage(s.img, -f[0], -f[1]);
const k = scale || f[4]; c.style.width = f[2] * k + 'px'; c.style.height = f[3] * k + 'px';
return c;
}
function face(cv, who, bg) {
const p = C.portrait(who), x = cv.getContext('2d');
x.fillStyle = bg || '#0d1612'; x.fillRect(0, 0, 24, 24);
p.rows.forEach((row, y) => [...row].forEach((ch, i) => { const col = p.pal[ch]; if (col) { x.fillStyle = col; x.fillRect(i, y, 1, 1); } }));
}
const CLOTH = ['#7c7a74', '#a8a49a', '#d4d0c4', '#f1eee6', '#ffffff'].map(G.hex);
function flagSprite(f) {
const w = 10, h = 20, px = new Array(w * h).fill(null), set = (x, y, c) => { px[y * w + x] = c; };
for (let y = 2; y < 19; y++) set(1, y, y < 5 ? [250, 248, 240] : [226, 222, 210]);
for (let y = 2; y < 6; y++) for (let x = 2; x < 9; x++) {
const wave = f ? (x > 5 && y === 2 ? -1 : 0) : (x > 4 && x < 7 && y === 5 ? 1 : 0);
if (wave < 0) continue;
set(x, y + wave, CLOTH[clamp(4 - (y - 2) - (x > 6 ? 1 : 0) + (f && x % 3 === 0 ? -1 : 0), 0, 4)]);
}
return bake({ w, h, px, ax: 1, ay: 18 });
}
const FLAGS = [flagSprite(0), flagSprite(1)];
const cv = $('scene'), ctx = cv.getContext('2d'), game = $('top');
const VQ = u => (window.__v ? window.__v(u) : u);
const world = new Image();
const OLDT = /[?&]title=old(&|$)/.test(location.search);
const FLY = OLDT ? { course: 'coastal', hole: 8, img: 'img/flyover.webp', sea: 'img/flyover-sea.webp', ball: [486, 1056], pin: [430, 336], face: [1, 0], gx: [0.46, 0.52, 0.6], shot: [114, 28, 117, 119.5], gulls: [[560, 790, 84, 60, 19, 0.1, 13], [606, 900, 60, 88, 25, 0.5, 10], [520, 610, 150, 60, 33, 0.8, 16]] }
: { course: 'coastal', hole: 18, img: 'img/title.webp', sea: 'img/title-sea.webp', ball: [564, 730], pin: null, aim: [-0.37, -0.93], face: [1, 0], gx: [0.77, 0.72, 0.66], shot: [136, 32, 139, 142], gulls: [[330, 560, 84, 70, 19, 0.1, 13], [430, 640, 60, 88, 25, 0.5, 10], [250, 380, 150, 60, 33, 0.8, 16]] };
const BALL = FLY.ball, GOLF = [BALL[0] - 9, BALL[1]], CADP = [GOLF[0] - 26, GOLF[1] + 24], PIN = FLY.pin;
const GOLF_F = FLY.face, CAD_F = (() => { const l = Math.hypot(0.6, 0.75); return [0.6 / l, 0.75 / l]; })();
const SW = { W: 0, H: 0, s: 2, gx: 0.5, gy: 0.6, t0: performance.now(), last: 0, vis: true, fx: {} };
const CUPP = [BALL[0] + 17, BALL[1] + 7]; let cupS = null; const cupBake = () => cupS || (G.Kit && G.Kit.trophy ? (cupS = bake(G.Kit.trophy())) : null);
const gCache = new Map(); let cadS = null;
function gSprite(key, poseFn) { let s = gCache.get(key); if (!s) { if (gCache.size > 160) gCache.clear(); s = golfer(poseFn(), look, GOLF_F); gCache.set(key, s); } return s; }
function fit() {
const r = game.getBoundingClientRect();
SW.s = Math.max(r.width / 744, (r.width < 1480 ? 2 : 3) * 0.625);
SW.W = Math.ceil(r.width / SW.s); SW.H = Math.ceil(r.height / SW.s);
if (!$('vHome').hidden) {
const top = document.querySelector('.logo').getBoundingClientRect().bottom - r.top;
const bot = Math.min(...[$('say'), document.querySelector('.plays')].map(el => el.getBoundingClientRect()).filter(q => q.height > 0).map(q => q.top)) - r.top;
SW.gy = clamp(Math.min(top + 0.78 * Math.max(0, bot - top), bot - PAD * SW.s - 11) / r.height, 0.2, 0.85);
}
SW.gx = FLY.gx[r.width >= 1100 ? 2 : r.width < 700 ? 0 : 1];
cv.width = SW.W; cv.height = SW.H; ctx.imageSmoothingEnabled = false; draw(performance.now(), true);
}
const ease = t => t * t * (3 - 2 * t);
const lerp = (a, b, k) => a + (b - a) * k;
const PAD = 36;
const UNDER = 300;
function camFor(fx, fy, gx, gy) {
const ww = world.naturalWidth || 744, wh = world.naturalHeight || 3660;
return [Math.round(clamp(fx - SW.W * gx, 0, Math.max(0, ww - SW.W))), Math.round(clamp(fy - SW.H * gy, 0, Math.max(0, wh - SW.H) + UNDER))];
}
const YD = 6, [CARRY, APEX, HOP, ROLL] = FLY.shot;
const AIM = FLY.aim || (() => { const dx = PIN[0] + 9 - BALL[0], dy = PIN[1] + 4 - BALL[1], l = Math.hypot(dx, dy); return [dx / l, dy / l]; })();
const T = { addr: 3.2, back: 4.2, imp: 4.5, fly: 3.6, hop: 0.4, roll: 1.3, next: 12.4, drop: 0.35, end: 13.6 };
T.land = T.imp + T.fly;
function ballAt(t) {
let d = 0, z = 0;
if (t >= T.next) { const v = Math.min(1, (t - T.next) / T.drop); return { x: BALL[0], y: BALL[1], z: 1.4 * (1 - v * v) }; }
if (t > T.imp) {
const u = Math.min(1, (t - T.imp) / T.fly);
d = CARRY * (1 - Math.pow(1 - u, 1.6)); z = APEX * Math.sin(Math.PI * Math.pow(u, 0.9));
if (t > T.land) { const v = Math.min(1, (t - T.land) / T.hop); d = lerp(CARRY, HOP, v); z = 1.2 * 4 * v * (1 - v); }
if (t > T.land + T.hop) { const w = Math.min(1, (t - T.land - T.hop) / T.roll); d = lerp(HOP, ROLL, 1 - (1 - w) * (1 - w)); z = 0; }
}
return { x: BALL[0] + AIM[0] * d * YD, y: BALL[1] + AIM[1] * d * YD, z: Math.max(0, z) };
}
const BALL_S = G.ascii(['wW', 'Ws'], { w: '#ffffff', W: '#f3f1ea', s: '#b8b8c2' }, 1, 1);
const BALL_BIG = G.ascii(['.wWw.', 'wWWWW', 'WWWWs', 'WWWss', '.sss.'], { w: '#ffffff', W: '#f3f1ea', s: '#b8b8c2' }, 2, 4);
const plainPx = sp => { const c = document.createElement('canvas'); c.width = sp.w; c.height = sp.h; const x = c.getContext('2d'), im = x.createImageData(sp.w, sp.h);
sp.px.forEach((p, i) => { if (p) { im.data.set([p[0], p[1], p[2], 255], i * 4); } }); x.putImageData(im, 0, 0); return { c, ax: sp.ax, ay: sp.ay }; };
const BALLS = [plainPx(BALL_S), plainPx(BALL_BIG)];
function plan(now) {
const tee = camFor(BALL[0], BALL[1], SW.gx, SW.gy);
if (!motionOn()) return { cam: tee, t: 0, still: true, ball: ballAt(0) };
let t = (now - SW.t0) / 1000;
if (t >= T.end) { SW.t0 += Math.floor(t / T.end) * T.end * 1000; SW.fx = {}; t = (now - SW.t0) / 1000; }
return { cam: tee, t, ball: ballAt(t) };
}
function swingNow(t, still) {
if (still || t < T.addr || t > T.next + T.drop + 0.25) return ['a', () => R.swing('back', 0)];
const q = v => Math.round(clamp(v, 0, 1) * 20) / 20;
if (t < T.back) { const p = q((t - T.addr) / (T.back - T.addr)); return ['b' + p, () => R.swing('back', p)]; }
if (t < T.imp) { const d = q((t - T.back) / (T.imp - T.back)); return ['d' + d, () => R.swing('down', d, 1)]; }
if (t < T.imp + 0.6) { const f = q((t - T.imp) / 0.6); return ['t' + f, () => R.swing('thru', f, 1)]; }
if (t < T.imp + 3.2) return ['t1', () => R.swing('thru', 1, 1)];
return ['w', () => R.poses.watch];
}
function cue(id, at, t, o) { if (t >= at && !SW.fx[id]) { SW.fx[id] = 1; if (t - at < 0.3) sfx(id, o); } }
const SWELL = { every: 80, beat: 7600, cv: null, last: -1e9, key: '' };
function* swellReady() {
const w = seaPic.naturalWidth, h = seaPic.naturalHeight, c = document.createElement('canvas'); c.width = w; c.height = h;
const x = c.getContext('2d', { willReadFrequently: true }), n = w * h, at = new Uint16Array(n), src = new Uint32Array(n), part = Math.ceil(h / 6);
x.drawImage(seaPic, 0, 0); yield;
for (let y = 0; y < h; y += part) { const k = Math.min(part, h - y), d = x.getImageData(0, y, w, k).data, o = y * w; for (let i = 0; i < w * k; i++) at[o + i] = d[i * 4] ? d[i * 4] << 5 | d[i * 4 + 1] >> 3 : 0; yield; }
x.drawImage(world, 0, 0); yield;
for (let y = 0; y < h; y += part) { const k = Math.min(part, h - y); src.set(new Uint32Array(x.getImageData(0, y, w, k).data.buffer), y * w); yield; }
const noise = yield* surfNoise(); yield;
x.clearRect(0, 0, w, h); const im = x.createImageData(w, h);
Object.assign(SWELL, { ctx: x, im, px: new Uint32Array(im.data.buffer), at, src, noise, w, h, go: new Int32Array(256 * 32), cut: new Uint8Array(256), cv: c });
}
function swell(now, cx, cy) {
const S = SWELL; if (!S.cv) return; const y0 = Math.max(0, cy), y1 = Math.min(S.h, cy + SW.H), x0 = Math.max(0, cx), x1 = Math.min(S.w, cx + SW.W), key = [x0, x1, y0, y1].join();
if (now - S.last >= S.every || key !== S.key) {
S.last = now; S.key = key; const { at, src, px, go, cut, noise, w } = S, t = now / S.beat * Math.PI * 2, wash = 2.4 + 2 * Math.sin(t - 0.9);
for (let d = 1; d < 256; d++) {
const q = Math.min(6, Math.max(0, d - 7) * 0.4) * Math.sin(t - d / 34); cut[d] = d <= wash ? 150 * (1 - d / (wash + 2)) + 40 : 0;
for (let a = 0; a < 32; a++) go[d << 5 | a] = Math.round(Math.cos(a * Math.PI / 16) * q) + Math.round(Math.sin(a * Math.PI / 16) * q) * w;
}
const dx = Math.floor(now / 420), dy = Math.floor(now / 700), n = px.length;
for (let y = y0; y < y1; y++) for (let p = y * w + x0, e = y * w + x1, x = x0; p < e; p++, x++) {
const v = at[p]; if (!v) continue;
const q = p + go[v], c = cut[v >> 5];
px[p] = c && noise[(y + dy & 127) << 7 | (x + dx & 127)] < c ? 0xffe4ecd6 : src[q >= 0 && q < n && at[q] ? q : p];
}
S.ctx.putImageData(S.im, 0, 0, x0, y0, x1 - x0, y1 - y0);
}
ctx.drawImage(S.cv, x0, y0, x1 - x0, y1 - y0, x0 - cx, y0 - cy, x1 - x0, y1 - y0);
}
const SURF = { x: 290, y: 440, every: 80, beat: 9000, on: !/[?&]surf=0/.test(location.search), cv: null, last: 0 };
const NT = 128;
function* surfNoise() {
let a = new Float32Array(NT * NT), s = 24; for (let i = 0; i < a.length; i++) { s = (s * 1103515245 + 12345) & 0x7fffffff; a[i] = s / 0x7fffffff; }
const blur = (dx, dy, r) => { const o = new Float32Array(a.length); for (let y = 0; y < NT; y++) for (let x = 0; x < NT; x++) { let v = 0; for (let k = -r; k <= r; k++) v += a[((y + dy * k) & 127) * NT + ((x + dx * k) & 127)]; o[y * NT + x] = v; } a = o; };
for (let n = 0; n < 3; n++) { blur(1, 0, 3); yield; blur(0, 1, 2); yield; }
const by = a.slice().sort(), out = new Uint8Array(a.length); yield;
for (let i = 0; i < a.length; i++) { let lo = 0, hi = by.length - 1; while (lo < hi) { const m = (lo + hi) >> 1; if (by[m] < a[i]) lo = m + 1; else hi = m; } out[i] = (lo / a.length) * 256; }
return out;
}
function* surfReady() {
const w = seaPic.naturalWidth, h = seaPic.naturalHeight, c = document.createElement('canvas'); c.width = w; c.height = h;
const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(seaPic, 0, 0); yield; const d = x.getImageData(0, 0, w, h).data; yield;
const at = [], far = [], own = [], row = new Int32Array(h + 1), rgb = (q, k) => (255 << 24 | Math.round(q[2] * k[2]) << 16 | Math.round(q[1] * k[1]) << 8 | Math.round(q[0] * k[0])) >>> 0, part = Math.ceil(h / 6);
for (let y = 0, i = 0; y < h; y++) { if (y && y % part === 0) yield; row[y] = at.length; for (let n = 0; n < w; n++, i++) if (d[i * 4]) { at.push(i); far.push(d[i * 4]); own.push(Math.round(d[i * 4 + 1] / 12)); } }
row[h] = at.length; yield;
const LIT = [1, 1, 1], SEA = [[168, 218, 206], [118, 192, 186], [78, 164, 168], [50, 136, 150], [36, 112, 134], [28, 92, 118], [22, 74, 102], [18, 60, 88]], FOAM = [[250, 250, 242], [214, 236, 228], [164, 214, 208]];
const pal = new Uint32Array(32); SEA.forEach((q, i) => { pal[i] = rgb(q, LIT); pal[8 + i] = rgb(q, [0.74, 0.82, 0.9]); }); FOAM.forEach((q, i) => { pal[16 + i] = rgb(q, LIT); pal[24 + i] = rgb(q, [0.86, 0.92, 0.97]); });
const noise = yield* surfNoise(); yield;
x.clearRect(0, 0, w, h); const im = x.createImageData(w, h);
const set = { cv: c, ctx: x, im, px: new Uint32Array(im.data.buffer), w, h, row, at: Int32Array.from(at), far: Uint8Array.from(far), own: Uint8Array.from(own), pal, noise, cut: [new Uint8Array(64), new Uint8Array(64), new Uint8Array(64)], last: 0 };
yield; Object.assign(SURF, set);
}
function surfCuts(t) {
const [A, B, C] = SURF.cut, bell = v => Math.exp(-(((v - 0.1) / 0.16) ** 2)), f = v => v - Math.floor(v);
const wash = 3.2 + 5.5 * Math.max(...[0, 0.5].map(a => { const u = f(t + a); return Math.max(bell(u), bell(u - 1)); }));
for (let x = 0; x < 64; x++) {
let p = x <= wash * 0.45 ? 0.9 : 0, q = x <= wash ? 0.66 : 0, r = x <= wash * 1.6 ? 0.42 : 0;
for (const a of [0, 0.5]) { const u = f(t + a), c = 46 * Math.pow(1 - u, 1.1), k = clamp(u * 1.5, 0.12, 1), b = 1 + 1.1 * k, g = Math.abs(x - c);
if (g <= b * 0.8) p = Math.max(p, 0.55 * k); if (g <= b * 1.5) q = Math.max(q, 0.62 * k); if (x > c && x < c + 10) r = Math.max(r, 0.26 * k); }
A[x] = p * 255; B[x] = q * 255; C[x] = r * 255;
}
}
function surf(now, cx, cy) {
const S = SURF, y0 = Math.max(0, cy - S.y), y1 = Math.min(S.h, cy + SW.H - S.y); if (!S.cv || y1 <= y0) return;
if (now - S.last >= S.every || y0 < S.y0 || y1 > S.y1) {
S.last = now; S.y0 = y0; S.y1 = y1; surfCuts(now / S.beat + 0.62);
const { at, far, own, px, pal, noise, w } = S, [A, B, C] = S.cut, dx = Math.floor(now / 420), dy = Math.floor(now / 700);
for (let i = S.row[y0], n = S.row[y1]; i < n; i++) {
const p = at[i], q = far[i], f = noise[((((p / w) | 0) + dy & 127) << 7) | ((p % w) + dx & 127)], sh = own[i] & 8;
px[p] = pal[f < A[q] ? 16 + sh : f < B[q] ? 17 + sh : f < C[q] ? 18 + sh : own[i]];
}
S.ctx.putImageData(S.im, 0, 0, 0, y0, w, y1 - y0);
}
ctx.drawImage(S.cv, 0, y0, S.w, y1 - y0, S.x - cx, S.y + y0 - cy, S.w, y1 - y0);
}
const seaPic = new Image(); seaPic.onload = () => { const job = OLDT ? surfReady() : swellReady(), go = () => { try { if (!job.next().done) setTimeout(go, 12); } catch (e) { SURF.cv = SWELL.cv = null; } }; setTimeout(go, 0); };
const GULLS = FLY.gulls;
const gullS = new Map();
function gull(dir, up) {
const key = dir * 3 + up; let c = gullS.get(key); if (c) return c;
const N = 27, m = 13, ca = Math.cos((dir * Math.PI) / 8), sa = Math.sin((dir * Math.PI) / 8), fold = [1, 0.62, 0.8][up];
c = document.createElement('canvas'); c.width = c.height = N; const x = c.getContext('2d'), im = x.createImageData(N, N);
for (let i = 0; i < N * N; i++) {
const X = (i % N) - m, Y = (((i / N) | 0) - m) / 0.86, u = X * ca + Y * sa, v = Math.abs(Y * ca - X * sa) / fold, lead = v < 5 ? 1.6 + v * 0.16 : 2.4 - (v - 5) * 0.62, w = 3.4 - v * 0.2;
let q = null;
if (v < 12 && u < lead && u > lead - w) q = v > 9.3 ? [38, 40, 48] : u > lead - 1 ? [236, 240, 242] : [170, 178, 190];
if (v < 1.5 && u > -5.2 && u < 5) q = u < -3.4 ? [226, 230, 232] : [250, 250, 246];
if (v < 0.8 && u >= 5 && u < 6.6) q = [232, 182, 48];
if (q) im.data.set([q[0], q[1], q[2], 255], i * 4);
}
x.putImageData(im, 0, 0); gullS.set(key, c); return c;
}
function gulls(now, cx, cy) {
for (const [mx, my, rx, ry, lap, st, up] of GULLS) {
const a = (now / 1000 / lap + st) * Math.PI * 2, z = Math.round(up * YD * (1 + 0.15 * Math.sin(a * 3))), x = Math.round(mx + Math.cos(a) * rx - cx), y = Math.round(my + Math.sin(a) * ry - cy);
if (x < -60 || x > SW.W + 60 || y - z > SW.H + 20 || y + 40 < 0) continue;
const beat = (now / 1000 + st * 9) % 6, up3 = beat < 1.6 ? [0, 2, 1, 2][Math.floor(beat / 0.1) % 4] : 0;
const dir = Math.round((Math.atan2(Math.cos(a) * ry, -Math.sin(a) * rx) * 8) / Math.PI) & 15;
ctx.fillStyle = 'rgba(12,24,34,.30)'; ctx.fillRect(x + Math.round(z * 0.35), y, 9, 1); ctx.fillRect(x + Math.round(z * 0.35) + 2, y + 1, 4, 1);
ctx.drawImage(gull(dir, up3), x - 13, y - z - 13);
}
}
function cadBake() { const w = speaker(); if (!cadS || cadS.who !== w.id) { cadS = castBaked(w, CAD_F); cadS.who = w.id; } }
const CREW = { on: false, n: 0 };
function crew() {
const n = CREW.n++; if (n === 1) gSprite('a', () => R.swing('back', 0)); else if (n === 2) cadBake(); else if (n > 2) { CREW.on = true; draw(performance.now(), true); }
}
function draw(now, force) {
if (!world.complete || !world.naturalWidth || !SW.W) { ctx.clearRect(0, 0, cv.width, cv.height); return; }
if (!force && now - SW.last < (motionOn() ? 33 : 1000)) return; SW.last = now;
const p = plan(now), [cx, cy] = p.cam, b = p.ball, t = p.t;
const over = Math.min(SW.H, Math.max(0, cy + SW.H - world.naturalHeight));
ctx.drawImage(world, cx, cy, SW.W, SW.H - over, 0, 0, SW.W, SW.H - over);
if (over) { const y0 = SW.H - over; ctx.setTransform(1, 0, 0, -1, 0, 2 * y0); ctx.drawImage(world, cx, world.naturalHeight - over, SW.W, over, 0, y0 - over, SW.W, over); ctx.setTransform(1, 0, 0, 1, 0, 0); }
if (SURF.on && !p.still) (OLDT ? surf : swell)(now, cx, cy);
const inView = (x, y, m = 70) => x > cx - m && x < cx + SW.W + m && y > cy - m && y < cy + SW.H + m;
if (PIN && inView(PIN[0], PIN[1])) {
const f = FLAGS[Math.floor(now / 420) % 2], X = PIN[0] - cx, Y = PIN[1] - cy;
shadow(ctx, f, X, Y); ctx.fillStyle = '#1a2010'; ctx.fillRect(X - 1, Y, 3, 1); body(ctx, f, X, Y);
}
if (!p.still) { cue('sfx_swing_whoosh_full', T.back, t, { volume: 0.3 }); cue('sfx_hit_iron', T.imp, t, { volume: 0.55 }); }
const BX = Math.round(b.x - cx), BY = Math.round(b.y - cy), lift = Math.round(b.z * YD), air = b.z > 0.15;
const ballSprite = (X, Y) => { const s = BALLS[b.z > 2.5 ? 1 : 0]; ctx.drawImage(s.c, X - s.ax, Y - s.ay); };
if (!air) ballSprite(BX, BY);
if (CREW.on && inView(BALL[0], BALL[1])) {
const [key, fn] = swingNow(t, p.still), g = gSprite(key, fn);
cadBake();
const gx = GOLF[0] - cx, gy = GOLF[1] - cy, kx = CADP[0] - cx, ky = CADP[1] - cy;
const wc = SW.cup ? cupBake() : null, wx = CUPP[0] - cx, wy = CUPP[1] - cy;
shadow(ctx, g, gx, gy); shadow(ctx, cadS, kx, ky); if (wc) shadow(ctx, wc, wx, wy);
body(ctx, g, gx, gy); if (wc) body(ctx, wc, wx, wy); body(ctx, cadS, kx, ky);
}
if (air) {
const a = clamp(0.75 - b.z * 0.012, 0.35, 0.7), dot = (x, y, k) => { ctx.fillStyle = `rgba(20,16,12,${a * k})`; ctx.fillRect(x, y, 1, 1); };
dot(BX - 1, BY, 0.6); dot(BX, BY, 1); dot(BX + 1, BY, 1); dot(BX + 2, BY, 0.6); dot(BX, BY + 1, 0.5); dot(BX + 1, BY + 1, 0.5);
let prev = null;
for (let i = 26; i >= 0; i--) {
const tt = t - i / 40, q = ballAt(tt); if (tt < T.imp || tt >= T.next || q.z < 0.3) { prev = null; continue; }
const P = [q.x - cx, q.y - cy - q.z * YD], al = (1 - i / 27) * 0.8;
if (prev) {
const n = Math.max(1, Math.ceil(Math.max(Math.abs(P[0] - prev[0]), Math.abs(P[1] - prev[1]))));
ctx.fillStyle = `rgba(255,248,230,${al})`;
for (let j = 0; j < n; j++) ctx.fillRect(Math.round(lerp(prev[0], P[0], j / n)), Math.round(lerp(prev[1], P[1], j / n)), 1, 1);
}
prev = P;
}
ballSprite(BX, BY - lift);
}
if (SURF.on && !p.still) gulls(now, cx, cy);
}
let view = 'home';
const PICK = { on: false };
const WHO = { on: false, off: false, m: null, n: 0 };
function loop(now) { if (SW.vis && !document.hidden && view === 'home' && !WHO.on && !$('dOpts').open) { draw(now); if (!CREW.on) crew(); } requestAnimationFrame(loop); }
world.onload = () => { SW.t0 = performance.now(); fit(); requestAnimationFrame(loop); if (SURF.on) seaPic.src = VQ(FLY.sea); };
world.src = VQ(FLY.img);
cv.setAttribute('aria-label', `The ${ord(FLY.hole)} at ${NM.course(FLY.course)}: your golfer drives over the cove beside your caddie`);
const gameRO = new ResizeObserver(fit); for (const el of [game, $('say'), document.querySelector('.plays')]) gameRO.observe(el);
window.__title = at => { if (at != null) SW.t0 = performance.now() - at; const p = plan(performance.now()); return { cam: p.cam, s: SW.s, W: SW.W, H: SW.H, gx: SW.gx, gy: SW.gy, golf: GOLF, who: cadS && cadS.who, cup: !!SW.cup, cupAt: SW.cup ? (r => [(CUPP[0] - 8 - p.cam[0]) * SW.s + r.left, (CUPP[1] - p.cam[1]) * SW.s + r.top, (CUPP[0] + 8 - p.cam[0]) * SW.s + r.left])(cv.getBoundingClientRect()) : null }; };
const redraw = () => draw(performance.now(), true);
function teeOff() {
const cur = LR.current();
if (seasonCard(cur)) return { go: 'season', l: 'Practice round', s: 'After your season round' };
if (openCard()) {
const n = openHole(cur);
return { course: cur.course, hole: n, mode: 'round', fresh: false, l: 'Continue practice', s: `${cname(cur.course)} · ${ord(n)} tee · ${fmtPar(LR.toPar(cur))}` };
}
const nine = nineAt(prof.course), c = nine ? LOCAL.find(x => x.id === prof.course) : tourOf(prof.course);
const ready = GR && GW.practiceReady(GR, cards(), SN.load());
return { course: c.id, hole: 1, mode: 'round', fresh: true, l: 'Practice round', s: `${c.n} · ${nine ? 9 : 18} holes${ready ? (nine ? ' · half XP ready' : ' · XP ready') : ''}` };
}
function nineOff() {
const cur = LR.current(), c = LOCAL[0];
if (seasonCard(cur) || openCard() || prof.course === c.id) return null;
const ready = GR && GW.practiceReady(GR, cards(), SN.load());
return { course: c.id, hole: 1, mode: 'round', fresh: true, l: 'Quick nine', s: `${c.n.replace(/ Municipal$/, '')} · 9 holes${ready ? ' · half XP ready' : ''}` };
}
const launchAttrs = o => `href="${esc(LR.url(o.course, o.hole, o.mode, o))}" data-course="${esc(o.course)}" data-hole="${o.hole}" data-mode="${o.mode}" data-fresh="${o.fresh ? 1 : ''}"`;
const HUD = { n: 0 };
function hud() {
HUD.n++;
const them = OWNPAIR && view === 'locker' && lk.who !== 'me' ? lk.who : null; HUD.who = them;
face($('meFace'), { look: them ? LK() : look }); face($('sayFace'), speaker());
$('meName').textContent = them ? KIND[them][0] : fullName();
$('meSub').textContent = them ? LK().name : 'Caddie: ' + speaker().name; game.classList.toggle('them', !!them);
$('meOvr').textContent = avg(); $('meOvr').parentElement.hidden = !GR || !!them;
if (GR && !them) { $('meXpBox').hidden = false; $('meXpBox').setAttribute('aria-label', `${fmtN(GR.xp)} XP to spend`); if (!xp.busy) { $('meXp').textContent = fmtN(GR.xp); xp.shown = GR.xp; } } else $('meXpBox').hidden = true;
$('sayWho').textContent = speaker().name;
const b = $('bSound'); b.setAttribute('aria-pressed', String(prof.sound)); b.setAttribute('aria-label', prof.sound ? 'Sound on' : 'Sound off');
b.classList.toggle('nudge', prof.sound && !started);
const o = teeOff(), m = $('mPlay');
{ let intro = true; try { intro = !!CAR.flash.done || !FLASH.ready; } catch (e) { }
m.hidden = !intro; const nb = document.querySelector('.nav [data-go="courses"]'); if (nb) nb.hidden = !intro; }
lockNav();
if (o.go) { m.href = '#' + o.go; m.dataset.go = o.go; for (const k of ['course', 'hole', 'mode', 'fresh']) delete m.dataset[k]; }
else { delete m.dataset.go; m.href = LR.url(o.course, o.hole, o.mode, o); Object.assign(m.dataset, { course: o.course, hole: o.hole, mode: o.mode, fresh: o.fresh ? '1' : '' }); }
$('mPlayL').textContent = o.l; $('mPlaySub').textContent = o.s;
{ const q = nineOff(), a = $('mNine'); a.hidden = m.hidden || !q;
if (q) { a.href = LR.url(q.course, q.hole, q.mode, q); Object.assign(a.dataset, { course: q.course, hole: q.hole, mode: q.mode, fresh: '1' }); $('mNineL').textContent = q.l; $('mNineSub').textContent = q.s; }
const f = $('mPark'); f.hidden = a.hidden || !PLAY2; if (!f.hidden) f.href = flyUrl(LOCAL[0].id); $('nineRow').hidden = a.hidden; }
seasonHome(); spendDot(); { const w = weekWon(), was = SW.cup; SW.cup = !!w; if (was !== undefined && was !== SW.cup) redraw(); }
}
const say = { timer: 0, fold: 0, voice: null, last: null, alt: false, first: false };
const hand = { on: false, i: 0, beats: [], voice: null, after: null };
function speaker() { try { if (macFirst()) return Object.assign(C.mentor(look, { tone: CAR.mac || undefined }), { vox: 'elder' }); } catch (e) { } return caddie(); }
document.documentElement.classList.toggle('onefont', !/[?&]onefont=0(?!\d)/.test(location.search));
const ROUND2 = !/[?&]round2=0(?!\d)/.test(location.search);
const SPENDDOT = !/[?&]spenddot=0(?!\d)/.test(location.search);
const canSpend = () => { try { return !!(SPENDDOT && GR && !making() && !skillDue() && ATTRS.some(([k]) => GW.blocked(GR, rate, k) === null)); } catch (e) { return false; } };
function spendDot() {
const on = canSpend(); document.documentElement.classList.toggle('xpdot', on);
for (const b of document.querySelectorAll('.nav [data-go=golfer],.sg [data-go=player]')) { if (on) b.setAttribute('aria-label', `${b.textContent}, XP to spend`); else b.removeAttribute('aria-label'); }
}
const WINCUP = !/[?&]wincup=0(?!\d)/.test(location.search), WINSAY = "Mac's written to you about the win. Take a look.";
function weekWon() {
if (!WINCUP) return null;
try { const s = SN.load(), ev = s ? (s.log || []).filter(q => q.t === 'ev' && q.stop !== 'q') : [], w = ev[ev.length - 1];
return w && w.won && (s.done || (!seasonCard(LR.current()) && SN.where(s).d === 0)) ? { key: `${s.id}:${w.stop}`, stop: w.stop, n: s.n } : null; } catch (e) { return null; }
}
function winLetter(again) {
const w = weekWon(); if (!w || (!again && prof.winSaid === w.key) || PICK.on || hand.on || making()) return null;
try { lettersSync(SN.load()); const l = (CAR.letters || []).find(x => x.id === 'L2'); return l && !l.read && l.stop === w.stop && l.season === w.n ? w : null; } catch (e) { return null; }
}
function winSay(again) { const w = winLetter(again); if (!w) return false; if (prof.winSaid !== w.key) { prof.winSaid = w.key; saveProf(); } speak(WINSAY, true); return true; }
function bubGo(text) {
const b = $('sayTxt').parentElement, lt = text === WINSAY, on = lt || (SPENDDOT && / Spend it on your skills\.$/.test(text || '')); b.classList.toggle('togo', on); b.classList.toggle('tolt', lt);
if (lt) b.dataset.letter = 'L2'; else delete b.dataset.letter;
if (on) { if (lt) delete b.dataset.go; else b.dataset.go = 'player'; b.setAttribute('role', 'link'); b.tabIndex = 0; b.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); b.click(); } }; }
else { delete b.dataset.go; b.removeAttribute('role'); b.removeAttribute('tabindex'); b.onkeydown = null; }
}
function speak(text, voice = true) {
if (PICK.on) { PICK.say = text; return; }
const el = $('say'), tx = $('sayTxt');
if (hand.on) { hand.after = text; return; }
clearInterval(say.timer); clearTimeout(say.fold); if (say.voice) say.voice.stop();
bubGo(text); say.last = text; el.hidden = !text; if (!text) return;
el.classList.remove('min'); $('sayFull').textContent = text;
if (voice && live()) { const sp = speaker(); say.voice = GA.say(sp.vox || VOX[sp.id] || 'moira', text); }
if (reduceMq.matches) tx.textContent = text;
else { let i = 0; tx.textContent = ''; say.timer = setInterval(() => { i += 2; tx.textContent = text.slice(0, i); if (i >= text.length) clearInterval(say.timer); }, 52); }
say.fold = setTimeout(() => el.classList.add('min'), 9000 + text.length * 26);
}
const midLine = (r, n) => `Your ball's where you left it${n ? ', ' + n : ''}: the ${ord(midOf(r).hole)} at ${spoke(r.course)}${midOf(r).in ? '' : `, shot ${midOf(r).shot}`}.`;
function macLine(step) {
if (step && step !== 'ground') return MACL[step] || '';
const cur = LR.current(), s = SN.load();
if (openCard() && midOf(cur)) return midLine(cur, '') + ' No rush.';
if (cur && cur.holes.length && !cur.done) { const to = LR.toPar(cur), where = to === 0 ? 'even par' : to < 0 ? `${-to} under` : `${to} over`; return `We're through ${cur.holes.length} at ${spoke(cur.course)}, ${where}. The ${ord(LR.next(cur) || 1)} tee's waiting. No rush.`; }
if (s && !s.done) { const W = SN.where(s); if (W.stop.id === 'q' && W.d > 0 && GR && (GR.pick || GR.due) && CAR.friend && say.up && (say.friend || !(CAR.taught || []).includes('friendlook'))) { if (!say.friend) { say.friend = true; CR.learn(CAR, 'friendlook'); saveCar(); } return `${CAR.friend.name.split(' ')[0]} is on your Career page if you'd like to change how they look.`; }
if (W.stop.id === 'q' && W.d > 0) return "Round one's done. Eat something. I'll have the bag ready."; }
return say.alt && !$('mPlay').hidden && !$('mPlay').dataset.go ? 'How about a quiet round first? No card. Just us.' : "The Qualifier's next. I'll carry. You just play.";
}
function greeting() {
const cur = LR.current(), n = first();
let named = true; { const mk0 = making(); if (mk0 === 'who' || mk0 === 'traits') return ''; if (macFirst()) return macLine(mk0); try { named = !!CAR.who; } catch (e) { } }
if (say.first) { say.first = false; return (FIRSTV[caddie().id] || FIRSTV.moira)(n); }
if (openCard() && midOf(cur)) return midLine(cur, named ? n : '');
if (cur && cur.holes.length && !cur.done) {
const to = LR.toPar(cur), where = to === 0 ? 'even par' : to < 0 ? `${-to} under` : `${to} over`;
return `We're through ${cur.holes.length} at ${spoke(cur.course)}, ${named ? n + ', ' : ''}${where}. The ${ord(LR.next(cur) || 1)} tee is waiting.`;
}
const occ = greetPick(named ? n : '', true); if (occ) return occ;
const last = cards()[0];
if (last && Date.now() - (last.finished || 0) < 6 * 3600e3 && LR.full(last)) {
const p = last.sum.toPar;
const cn = named ? ', ' + n : '';
let good = ''; if (p > 0 && last.season) { try { const s = SN.load(), sd = last.season, st = s && s.id === sd.id && Array.isArray(s.stops) ? s.stops[Math.min(s.at.s, s.stops.length - 1)] : null, e = st ? (s.log || []).filter(q => q.t === 'ev' && q.stop === sd.stop).pop() : null;
if (st && sd.stop === 'q' && s.me && s.me.status === 'card' && !s.done && st.id !== 'q') good = `You've got your card${cn}. ${spoke(st.course).replace(/ (Ridge|Golf Club|Country Club|Links|Sands|Wash|Pines)$/, '')}'s next.`;
else if (e && sd.stop !== 'q' && (e.won || (e.pos != null && e.pos <= 10))) good = 'top'; } catch (e) { } }
if (good && good !== 'top') return good;
if (!good) return p < 0 ? `${last.sum.strokes} at ${spoke(last.course)}${cn}! ${-p} under. That card's going on the wall.` : p === 0 ? `Even par at ${spoke(last.course)}${cn}. Nobody beats that by accident.` : `${last.sum.strokes} at ${spoke(last.course)}. We'll get them next time${cn}.`;
}
const g = greetPick(named ? n : ''); if (g) return g;
return named ? (LINES[caddie().id] || LINES.moira)(n, spoke(prof.course)) : (LINES0[caddie().id] || LINES0.moira)(spoke(prof.course));
}
const lightNow = () => { const h = new Date().getHours(); return h >= 5 && h < 12 ? 'morning' : h >= 12 && h < 18 ? 'afternoon' : 'evening'; };
function greetPick(name, occOnly) {
let car = null, C = null; try { C = CR; car = CAR; } catch (e) { return null; }
if (!G.Greet || !C || !C.greet || !car) return null;
const id = caddie().id, s = car.handed ? SN.load() : null, live = !!(s && !s.done && Array.isArray(s.stops) && s.me && s.me.status === 'card');
const so = live && SN.story ? SN.story(s) : null, ev = live ? (s.log || []).filter(q => q.t === 'ev' && q.stop !== 'q') : [], last = ev[ev.length - 1];
const st = live ? s.stops[s.at.s] : null;
const x = { won: !!(last && last.won), bad: !!(last && last.pos != null && last.pos > 30), week: so ? so.week : null };
const r = C.greet(car, { season: live ? s.id : '', n: live ? s.n : 1, id, x, occ: live && !!so, c: cname(st && x.week ? st.course : prof.course), name, light: lightNow() });
if (r && r.occ) C.save(car);
return r && (r.occ || !occOnly) ? r.text : null;
}
const greet = voice => speak(greeting(), voice);
$('bFace').onclick = () => { if ($('say').classList.contains('min')) { say.alt = !say.alt; if (!winSay(true)) greet(true); } else { clearTimeout(say.fold); $('say').classList.add('min'); } };
$('bSound').onclick = () => {
if (prof.sound && performance.now() - unlockAt < 700) { hud(); return; }
prof.sound = !prof.sound; saveProf(); started = true; wake(); if (aReady) GA.mute(!prof.sound); hud(); opts(); sfx(prof.sound ? 'ui_toggle_on' : 'ui_toggle_off');
};
const VIEWS = {
home: { el: 'vHome' },
season: { el: 'vSeason', render: () => season(), tune: 'mus_clubhouse' },
courses: { el: 'vCourse', render: () => courses() },
results: { el: 'vResults', render: () => results(), tune: 'mus_results' },
locker: { el: 'vLook', render: () => (LOOK2 ? look2() : locker()), tune: 'mus_clubhouse' },
player: { el: 'vPlayer', render: () => player(), tune: 'mus_clubhouse' },
caddie: { el: 'vCaddie', render: () => caddies(), tune: 'mus_clubhouse' },
career: { el: 'vCareer', render: () => career(), tune: 'mus_clubhouse' },
team: { el: 'vTeam', render: () => team(), tune: 'mus_clubhouse' },
coach: { el: 'vPlayer', render: () => player(), tune: 'mus_clubhouse' },
bag: { el: 'vBag', render: () => bagView(), tune: 'mus_clubhouse' },
shop: { el: 'vShop', render: () => shopView(), tune: 'mus_clubhouse' },
};
const ROOM = !/[?&]room=0(?!\d)/.test(location.search); if (ROOM) VIEWS.room = { el: 'vRoom', render: () => roomPage(), tune: 'mus_clubhouse' };
const ALIAS = { proshop: 'shop', gear: 'bag', course: 'courses', look: 'locker', caddies: 'caddie', play: 'courses', skills: 'player', record: 'results', clubhouse: 'room' };
const GROUP = { locker: 'golfer', player: 'golfer', team: 'golfer', bag: 'golfer', shop: 'golfer', coach: 'golfer', caddie: 'golfer', season: 'tour', results: 'tour', room: 'tour' };
document.documentElement.classList.toggle('s27', !/[?&]small=0(?!\d)/.test(location.search));
const DESK = !/[?&]desk=0(?!\d)/.test(location.search); document.documentElement.classList.toggle('dk', DESK);
const DESKM = DESK && !/[?&]deskmore=0(?!\d)/.test(location.search), WIDEQ = matchMedia('(min-height:561px) and (min-width:900px),(min-height:561px) and (min-width:760px) and (orientation:landscape)'), WIDE = () => DESKM && WIDEQ.matches;
const deskSet = () => document.documentElement.classList.toggle('dk2', WIDE()); deskSet(); WIDEQ.addEventListener('change', () => { deskSet(); if (DESKM && VIEWS[view].render && !making()) VIEWS[view].render(); deskScene(); teeScene(); dispatchEvent(new Event('resize')); });
const SCR = !/[?&]screens=0(?!\d)/.test(location.search); document.documentElement.classList.toggle('sc1', SCR);
const placeW = t => (SCR ? String(t).replace(/\bT(\d+)(?:st|nd|rd|th)\b/, 'T$1') : t), upW = t => (SCR ? t.charAt(0).toUpperCase() + t.slice(1) : t);
const GTABS = !/[?&]bagtab=0(?!\d)/.test(location.search); document.documentElement.classList.toggle('gt1', GTABS);
const SEGS = { golfer: [['locker', 'Look'], ['player', 'Skills'], ['team', 'Team'], ['bag', 'Bag']], tour: [['season', 'Season'], ['results', 'Record'], ...(ROOM ? [['room', 'Clubhouse']] : [])] };
const SEGOF = { coach: 'team', caddie: 'team', shop: 'bag' }, tabAt = { golfer: 'locker', tour: 'season' };
function segs(v) {
const g = GROUP[v], off = !!making() || (v === 'locker' && lk.who !== 'me'), here = $(VIEWS[v].el);
for (const el of document.querySelectorAll('.sg')) el.innerHTML = !off && g && el.dataset.sg === g && el.closest('.view') === here
? SEGS[g].map(([k, l]) => `<button class="b" type="button" role="tab" data-go="${k}" aria-selected="${(SEGOF[v] || v) === k}">${l}</button>`).join('') : '';
spendDot();
}
function show(v, o = {}) {
v = ALIAS[v] || v; if (tabAt[v]) v = tabAt[v]; if (!VIEWS[v]) v = 'home';
if (FAST && v !== 'home' && ['who', 'flash'].includes(making())) { show('home', { quiet: true }); whoOpen(); return; }
if (l2.flush) l2.flush();
if ((v !== 'home' || (view === 'locker' && !o.quiet)) && !(v === 'locker' && (lk.next || view === 'locker')) && pairDue()) { const back = view === 'locker'; show('home', { quiet: true }); pairOpen({ here: back, back }); return; }
if (v !== 'home') whoShut();
if (v !== 'career' && MEET) { if (MEET.m) MEET.m.stop(); MEET = null; }
{
const mk0 = making();
if (mk0 && v !== 'home') { const ok = mk0 === 'traits' ? ['player'] : mk0 === 'today' ? ['career', 'locker', 'player'] : mk0 === 'who' || mk0 === 'flash' ? ['career'] : ['career', ...(lk.next || view === 'locker' ? ['locker'] : [])]; if (!ok.includes(v)) v = mk0 === 'traits' ? 'player' : 'career'; }
else if (!mk0 && v === 'caddie' && macFirst()) v = 'team';
else if (!mk0 && v === 'coach' && !(GR && coachOpen())) v = 'team';
}
if (v === 'player' && skillDue()) { pickOpen(); return; }
const changed = v !== view, was = view; if (changed) l2.base = null; if (changed && v !== 'courses') P2.on = false; if (changed) { se.stop = null; se.ask = null; Object.assign(c2, { at: { caddie: null, coach: null }, ask: false }); ASKB.on = false; Object.assign(R3, { id: null, back: false, from: null, say: false }); }
{ const who = v === 'locker' && lk.next ? lk.next : 'me'; if (who !== lk.who) { lk.who = who; lk.undo = []; lk.note = ''; if (who !== 'me') lk.tab = 'looks'; } lk.next = null; }
view = v; game.dataset.view = v; hideTip(); if (v !== 'home' && !(v === 'season' && aheadHome.tour)) aheadDrop();
for (const el of new Set(Object.values(VIEWS).map(d => d.el))) $(el).hidden = el !== VIEWS[v].el;
{ const tab = GROUP[v] || v; if (GROUP[v]) tabAt[GROUP[v]] = SEGOF[v] || v;
for (const b of document.querySelectorAll('.nav [data-go]')) { if (b.dataset.go === tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); } }
if (VIEWS[v].render) VIEWS[v].render();
segs(v); deskScene(); teeScene();
music(VIEWS[v].tune || 'mus_title'); room();
if (v === 'home') { hud(); fit(); homeSay(); } else { lockNav(); if ((HUD.who || 'me') !== lk.who) hud(); }
const want = v === 'home' ? '' : '#' + v;
if (location.hash !== want && !(want === '' && location.hash === '#')) {
let put = false; if (want && was && was !== 'home' && location.hash.length > 1) { try { history.replaceState(history.state, '', want); put = true; } catch (e) { } }
if (!put) { try { location.hash = want; } catch (e) { } } }
if (changed && !o.quiet) { sfx(v === 'home' ? 'ui_back' : 'ui_select'); if (v !== 'home') $(VIEWS[v].el).querySelector('h2').focus({ preventScroll: true }); }
}
const fromHash = () => (location.hash || '').replace(/^#/, '');
addEventListener('hashchange', () => { const h = fromHash() || 'home'; if ((ALIAS[h] || h) !== view) show(h); });
const nav = document.querySelector('.nav');
nav.addEventListener('keydown', e => {
if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
const bs = [...nav.querySelectorAll('.b')], i = bs.indexOf(document.activeElement); if (i < 0) return;
e.preventDefault(); bs[(i + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length].focus(); sfx('ui_tick');
});
const ASKB = { on: false, open() {}, free() {} };
{ const hold = () => { try { history.pushState({ ls: 1 }, ''); } catch (e) { } };
try { history.replaceState({ ls: 0 }, ''); } catch (e) { } hold();
const sheets = []; let skip = 0;
const sm = HTMLDialogElement.prototype.showModal;
HTMLDialogElement.prototype.showModal = function () { const was = this.open; sm.apply(this, arguments); if (was || !this.open) return;
const d = this; let own = false; try { history.pushState({ ls: 2 }, ''); own = true; } catch (e) { }
sheets.push(d);
d.addEventListener('close', () => { const i = sheets.lastIndexOf(d); if (i < 0) return; sheets.splice(i, 1);
if (own && history.state && history.state.ls === 2) { skip++; history.back(); } }, { once: true }); };
ASKB.open = () => { if (ASKB.on) return; try { history.pushState({ ls: 2 }, ''); ASKB.on = true; } catch (e) { } };
ASKB.free = () => { if (ASKB.on && history.state && history.state.ls === 2) { skip++; history.back(); } ASKB.on = false; };
addEventListener('popstate', e => { if (skip) { skip--; return; }
if (ASKB.on && !sheets.length) { ASKB.on = false; if (seAskOff() || c2Off()) return; }
let d = sheets.pop(); while (d && !d.open) d = sheets.pop();
if (d) { if (d.id === 'dHand' || d.classList.contains('hov')) d.dispatchEvent(new Event('cancel', { cancelable: true })); else d.close(); return; }
if (!e.state || !('ls' in e.state) || e.state.ls === 2) return;
const o = document.querySelector('dialog[open]');
if (o) { o.close(); hold(); } else if (TEAM2 && (view === 'caddie' || view === 'coach')) show('team'); else if (view !== 'home') { show(view === 'locker' && pairDue() ? 'career' : 'home'); hold(); } else if (whoShut()) hold(); else history.back(); });
const first = () => { removeEventListener('pointerdown', first, true); if (!document.querySelector('dialog[open]')) hold(); }; addEventListener('pointerdown', first, true); }
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !document.querySelector('dialog[open]') && (seAskOff() || c2Off())) { ASKB.free(); return; } if (e.key === 'Escape' && !document.querySelector('dialog[open]') && whoShut()) return; if (e.key === 'Escape' && TEAM2 && (view === 'caddie' || view === 'coach') && !document.querySelector('dialog[open]')) { show('team'); return; } if (e.key === 'Escape' && view === 'locker' && pairDue() && !document.querySelector('dialog[open]')) { show('career'); return; } if (e.key === 'Escape' && view !== 'home' && !document.querySelector('dialog[open]')) { show('home'); nav.querySelector('[data-go="home"]').focus(); } });
document.addEventListener('click', e => {
const g = e.target.closest('[data-go]');
if (g && (g.dataset.go === 'who' || g.dataset.go === 'tee')) { e.preventDefault(); if (g.dataset.go === 'who') whoOpen(); else if (pairDue()) pairOpen(); else firstTee(); return; }
if (g && g.dataset.go === 'round') { e.preventDefault(); roundTwo(); return; }
if (g) { deskGo(g.dataset.go, e); return; }
const c = e.target.closest('[data-close]'); if (c) { c.closest('dialog').close(); return; }
const o = e.target.closest('[data-open]'); if (o) { const d = $(o.dataset.open); if (!d.open) { opts(); if (o.dataset.open === 'dHow') howDraw(); d.showModal(); sfx('ui_sheet_open'); } return; }
const a = e.target.closest('a[data-course]');
if (a) { const d = a.dataset; LR.remember(d.course, +d.hole || 1, d.mode, { fresh: !!d.fresh, grow: growLaunch(d.course, !d.fresh && d.mode === 'round' && seasonCard(LR.current()) && rested()) }); if (d.mode === 'round' && OPEN.some(c => c.id === d.course)) { prof.course = d.course; delete prof.pick; saveProf(); } sfx('ui_confirm'); }
});
const REALNAME = /[?&]realname=1(&|$)/.test(location.search);
const NOSTORE = window.__noStore ? { home: 'Your browser won\u2019t save this game. Play on, but it\u2019s gone when you close the page.', set: 'Your browser won\u2019t let the game save here, so this career is gone when you close the page. To keep it, copy its code in Careers before you go.' } : null;
const LOST = !/[?&]lost=0(&|$)/.test(location.search), lostMaybe = () => !NOSTORE && Array.from({ length: LinksSave.SLOTS }, (_, i) => CR.summary(i + 1)).every(s => s.empty);
$('lost').onclick = () => { if (cloudUI) { cloudUI.back(); return; } opts(); if (!$('dOpts').open) $('dOpts').showModal(); xferOpen('bring', 0, true); $('carX').scrollIntoView({ block: 'center' }); };
let cloudUI = null, cloudAsk = /[?&]saves=1(?!\d)/.test(location.search);
const FB = LinksReport.WORDS, fbText = () => LinksReport.text({ name: cname, season: SEASON, career: CAR });
$('fbSay').textContent = FB.before;
async function fbCopy() {
const b = $('fbGo'), say = $('fbSay'), out = $('fbOut'), t = fbText();
out.value = t; out.hidden = false; out.style.height = ''; if (out.scrollHeight > out.clientHeight) out.style.height = `${out.scrollHeight + out.offsetHeight - out.clientHeight}px`;
clearTimeout(b.t);
if (await LinksReport.copy(t, out)) { say.textContent = FB.after; b.textContent = 'Copied'; b.t = setTimeout(() => { b.textContent = 'Copy'; }, 2500); sfx('ui_confirm'); }
else { b.textContent = 'Copy'; say.textContent = FB.box; sfx('ui_select'); }
}
$('fbGo').onclick = fbCopy;
$('fbSh').hidden = !LinksReport.canShare;
$('fbSh').onclick = async () => { sfx('ui_select'); const r = await LinksReport.share(fbText()); if (r === false) fbCopy(); else $('fbSay').textContent = r ? FB.shared : FB.before; };
const ICON = (() => { const ua = navigator.userAgent, off = /[?&]homeline=0(&|$)/.test(location.search) || !document.querySelector('link[rel="manifest"]') || navigator.standalone === true || matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches;
const ios = /iPhone|iPod|iPad/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1); if (off || NOSTORE) return '';
return ios ? (/Safari\//.test(ua) && !/CriOS|FxiOS|EdgiOS|OPiOS|OPT\/|GSA|DuckDuckGo|YaBrowser/.test(ua) ? 'safari' : 'ios') : /Android/.test(ua) && !/; wv\)/.test(ua) ? 'android' : ''; })(), ICON_KEY = 'links.icon.v1';
if (ICON) { $('opIcon').hidden = false; $('oIconNote').textContent = ICON === 'android' ? 'To put Links Saga on your Home Screen, open your browser\u2019s menu and choose Add to Home screen.' : 'To put Links Saga on your Home Screen, tap Share, then Add to Home Screen. The icon keeps its own careers, so bring yours with its code: Move this career, in Careers.'; }
function iconLine() {
let on = false; if (ICON === 'safari' && !cloudUI && !cloudAsk) { const n = cards().length, s = LinksSave.get(ICON_KEY); if (n && !s) LinksSave.set(ICON_KEY, { n }); on = n > 0 && (!s || (!s.x && s.n === n)); }
$('iconL').hidden = !on;
}
$('iconX').onclick = () => { LinksSave.set(ICON_KEY, { x: 1 }); $('iconL').hidden = true; sfx('ui_sheet_close'); fitHome(); };
$('iconC').onclick = () => { opts(); if (!$('dOpts').open) $('dOpts').showModal(); xferOpen('move', LinksSave.slot, true); $('carX').scrollIntoView({ block: 'center' }); };
{ const D = $('dAbout'); D.addEventListener('click', e => { if (e.target === D) D.close(); }); D.addEventListener('close', () => sfx('ui_sheet_close')); }
$('dOpts').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
$('dOpts').addEventListener('close', () => { $('fbOut').hidden = true; $('fbSay').textContent = FB.before; sfx('ui_sheet_close'); });
const PAGES = [
{ p: 'ground', h: 'Read the ground', alt: 'A fairway that tilts: bright on the left, dark on the right', t: ['The bright side of a fairway is the high side. The ball runs to the dark side.', 'The small white marks slide downhill.', 'On a slope the ball flies to the low side too. Aim a little to the high side.', 'Long grass and sand take distance off the shot.'] },
{ p: 'swing', h: 'Swing and putt', alt: 'The golfer at the top of the swing, and the dial with its needle by the mark', t: ['Drag anywhere to aim.', 'Hold to swing back. Let go at the mark.', G.tapw('Tap when the needle reaches IMPACT. Too early or too late and the ball goes off to one side.'), 'To putt, hold, then let go on the target. Green drops. Gold stops close. 3\u00a0ft or less goes in by itself.'] },
{ p: 'tee', h: 'Caddie: from the tee', alt: 'A tee beside a creek', l: ['ring', 'wind', 'layup', 'shape'] },
{ p: 'trouble', h: 'Caddie: in trouble', alt: 'The golfer in the sand beside a green', l: ['rough', 'sand', 'shortside'] },
{ p: 'green', h: 'Caddie: putts and nerves', alt: 'A putt on a sloping green', l: ['lag', 'pace', 'breathe'] }];
let hwAt = 0;
function howDraw() {
const g = PAGES[hwAt], L = (G.Steps && G.Steps.LESSONS) || [], src = i => VQ(`img/howto/${PAGES[i].p}.webp`);
$('hwP').dataset.p = g.p; $('hwI').src = src(hwAt); $('hwI').alt = g.alt; $('hwN').textContent = `${hwAt + 1} of ${PAGES.length}`;
$('hwT').innerHTML = `<h3>${g.h}</h3>` + (g.t ? g.t.map(s => `<p>${s}</p>`) : g.l.map(id => L.find(x => x.id === id)).filter(Boolean).map(x => `<p><b>${esc(x.key)}</b>${esc(x.line)}</p>`)).join('');
$('hwBack').hidden = !hwAt; $('hwNext').textContent = hwAt < PAGES.length - 1 ? 'Next' : 'Done';
if (hwAt < PAGES.length - 1) new Image().src = src(hwAt + 1);
}
$('hwBack').onclick = () => { hwAt--; howDraw(); if (!hwAt) $('hwNext').focus({ preventScroll: true }); sfx('ui_tick'); };
$('hwNext').onclick = () => { if (hwAt < PAGES.length - 1) { hwAt++; howDraw(); sfx('ui_tick'); } else $('dHow').close(); };
$('dHow').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
$('dHow').addEventListener('close', () => { hwAt = 0; sfx('ui_sheet_close'); });
if (/[?&]oldhelp\b/.test(location.search)) $('opHow').hidden = true;
const DRAWN = { crOsm: [/openstreetmap/i, ['municipal', 'sandpine', 'redgum', 'saltmarsh']], crUsgs: [/3dep/i, ['municipal', 'sandpine', 'piedmont', 'kahiko']], crNaip: [/naip/i, ['sandpine']], crScot: [/scottish remote sensing/i, ['whinmouth']], crCop: [/copernicus/i, ['hinoki', 'twinburns']] };
function creditsDraw() {
for (const id in DRAWN) {
const [re, L] = DRAWN[id], n = [...LOCAL, ...OPEN].filter(c => (CD[c.id] ? re.test(CD[c.id].credit || '') : L.includes(c.id))).map(c => cname(c.id)), el = $(id);
el.textContent = n.length > 1 ? `${n.slice(0, -1).join(', ')} and ${n[n.length - 1]}` : n[0] || ''; el.closest('p').hidden = !n.length;
if (id === 'crOsm') { $('crOsmUse').textContent = n.length > 1 ? 'use' : 'uses'; el.closest('p').previousElementSibling.hidden = !n.length; }
}
}
creditsDraw();
const tip = $('tip');
function showTip(el, text) {
tip.textContent = text; tip.hidden = false;
const r = el.getBoundingClientRect(), w = tip.offsetWidth, h = tip.offsetHeight;
tip.style.left = clamp(r.left + r.width / 2 - w / 2, 8, innerWidth - w - 8) + 'px';
tip.style.top = (r.top - h - 8 < 8 ? r.bottom + 8 : r.top - h - 8) + 'px';
}
function hideTip() { tip.hidden = true; }
document.addEventListener('pointerover', e => { const t = e.target.closest('[data-tip]'); if (t) showTip(t, t.dataset.tip); });
document.addEventListener('pointerout', e => { if (e.target.closest('[data-tip]') && e.pointerType === 'mouse') hideTip(); });
document.addEventListener('focusin', e => { const t = e.target.closest('[data-tip]'); if (t) showTip(t, t.dataset.tip); else hideTip(); });
document.addEventListener('pointerdown', e => { const t = e.target.closest('[data-tip]'); if (t) showTip(t, t.dataset.tip); else hideTip(); });
addEventListener('scroll', hideTip, true);
const loadCourses = Promise.all([...OPEN, ...LOCAL].map(c => fetch(VQ(`courses/${c.id}/course.json`)).then(r => r.json()).then(j => { CD[c.id] = j; }).catch(() => {})))
.then(() => { creditsDraw(); if (view === 'courses' || view === 'results' || view === 'season') VIEWS[view].render(); });
const pad2 = n => String(n).padStart(2, '0');
const holeDir = (id, no) => `courses/${id}/holes/${pad2(no)}/`;
function holeJson(id, no) {
const k = id + no; if (HJ[k]) return HJ[k];
const ch = CD[id] && CD[id].holes.find(x => x.no === no);
HJ[k] = ch && (ch.file || CD[id].notes) ? Promise.resolve({ caddie: { intro: ch.intro } }) : fetch(VQ(holeDir(id, no) + 'hole.json')).then(r => r.json()).catch(() => null);
return HJ[k];
}
const parOf = (id, no, r) => { const h = r && r.holes.find(x => x.no === no); if (h) return h.par; const c = CD[id] && CD[id].holes.find(x => x.no === no); return c ? c.par : 4; };
const diffCls = d => (d <= -2 ? 'ea' : d === -1 ? 'bi' : d === 0 ? 'pa' : d === 1 ? 'bo' : 'db');
const MIXC = { ea: 'var(--s-ea)', bi: 'var(--s-bi)', pa: 'var(--s-pa)', bo: 'var(--s-bo)', db: 'var(--s-db)' };
const MIXN = { ea: 'Eagle or better', bi: 'Birdie', pa: 'Par', bo: 'Bogey', db: 'Double or worse' };
let cSel = Math.max(0, TOUR.findIndex(c => c.id === prof.course)), cAsk = false, cTab = 'about';
const CTABS = [['about', 'About'], ['card', 'Card']];
function record(id) {
const rs = cards().filter(r => r.course === id && LR.full(r));
if (!rs.length) return null;
const low = L => (L.length ? L.reduce((a, r) => (r.sum.strokes < a.sum.strokes ? r : a)) : null), std = rs.filter(r => !r.relaxed);
const best = low(std) || low(rs);
return { n: rs.length, best, relaxed: !std.length, avg: rs.reduce((a, r) => a + r.sum.strokes, 0) / rs.length };
}
function strip() {
$('strip').innerHTML = TOUR.map((c, i) => {
const d = CD[c.id], rec = c.st === 'open' ? record(c.id) : null;
const sub = c.st === 'open' ? esc(c.at || c.land) : c.st === 'design' ? 'In design' : 'Planned'; void rec;
const th = d && d.thumb;
const art = th ? `<span class="art"><img src="${artSrc(th.src)}" alt="" decoding="async"></span>` : `<span class="art art0">${c.st === 'open' ? '' : LOCK}</span>`;
return `<button type="button" class="cc${c.st === 'open' ? '' : ' lock'}" data-c="${i}" aria-pressed="${i === cSel}">${art}<span class="t"><b>${esc(c.n)}</b><span>${sub}</span></span></button>`;
}).join('');
fitNames();
}
function fitNames() {
for (const b of $('strip').querySelectorAll('.cc b')) {
b.style.fontSize = ''; b.style.whiteSpace = '';
if (!b.clientWidth) continue;
let px = 16; while (b.scrollWidth > b.clientWidth && px > 13) b.style.fontSize = --px + 'px';
if (b.scrollWidth > b.clientWidth) b.style.whiteSpace = 'normal';
}
}
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => $('strip') && fitNames());
addEventListener('resize', () => $('strip') && fitNames());
const TRIM = new Map(), artSrc = src => TRIM.get(src) || src;
function trimArt(im) {
const src = im.getAttribute('src'); if (!src || im.dataset.trim) return; im.dataset.trim = 1;
let out = TRIM.get(src);
if (out === undefined) {
out = null;
try {
const w = im.naturalWidth, h = im.naturalHeight, c = document.createElement('canvas'); c.width = w; c.height = h;
const x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, w, h).data;
const drawn = y => { let n = 0; for (let i = 0; i < w; i += 3) { const q = (y * w + i) * 4; if (d[q] + d[q + 1] + d[q + 2] > 48) n++; } return n > 3; };
let top = 0, bot = h; while (top < h - 16 && !drawn(top)) top++; while (bot > top + 16 && !drawn(bot - 1)) bot--;
if (top > 1 || bot < h - 1) { const o = document.createElement('canvas'); o.width = w; o.height = bot - top; o.getContext('2d').drawImage(c, 0, -top); out = o.toDataURL('image/webp', 0.92); }
} catch (e) { out = null; }
TRIM.set(src, out);
}
if (out) im.src = out;
}
document.addEventListener('load', e => { const im = e.target; if (im && im.tagName === 'IMG' && im.parentNode && im.parentNode.classList && im.parentNode.classList.contains('art')) trimArt(im); }, true);
function courseBody() {
const c = TOUR[cSel], box = $('courseBody');
if (c.st !== 'open') {
const [tl, tc, note] = c.st === 'design' ? ['In design', 't-next', 'Being built now, hole by hole, with the same course kit as the courses that are open.'] : ['Planned', 't-plan', 'On the plan, after the six most famous courses.'];
box.innerHTML = `<div class="locked"><span class="art art0">${LOCK}</span><div><h3>${esc(c.n)}</h3><p class="where">${esc(c.at || c.land)}</p>` +
`<p>${esc(c.mat)}.</p><p>Tests: ${esc(c.mech)}.</p><p><span class="tag ${tc}">${tl}</span> ${note}</p></div></div>`;
courseBar(); return;
}
const d = CD[c.id];
if (!d) { box.innerHTML = '<div class="empty">Walking out to the course…</div>'; courseBar(); return; }
const rec = record(c.id), cur = LR.current(), mine = cur && !cur.done && cur.course === c.id && cur.holes.length ? cur : null;
const best = LR.bestHoles(mine ? [mine, ...cards()] : cards(), c.id);
const tiles = `<div class="ctiles"><span><b>${d.par}</b>Par</span><span><b>${d.yards.toLocaleString('en-US')}</b>Yards</span>` +
`<span><b>${rec ? rec.best.sum.strokes : '–'}</b>${rec ? `Your best${rec.relaxed ? ', Relaxed' : ''} (${fmtPar(rec.best.sum.toPar)})` : 'No card yet'}</span></div>`;
const prog = mine ? `<div class="inprog"><div class="pick"><b>Your card: ${fmtPar(LR.toPar(mine))} thru ${mine.holes.length}</b><span>${esc(DAY[mine.day] || '')} · ${esc(WXN(mine.wx, mine.course))} · the ${ord(LR.next(mine) || 1)} is next</span></div>` +
`<a class="b go" ${launchAttrs({ course: c.id, hole: LR.next(mine) || 1, mode: 'round' })}>Continue</a></div>` : '';
const tabs = `<div class="seg" role="tablist" aria-label="${esc(c.n)}" id="cTabs">` + CTABS.map(([k, l]) => `<button class="b" type="button" role="tab" data-ct="${k}" id="ctab-${k}" aria-controls="cPane" aria-selected="${k === cTab}" tabindex="${k === cTab ? 0 : -1}">${l}</button>`).join('') + '</div>';
const pane = cTab === 'card' ? courseCard(c, d, best) : about(c, d, rec);
box.innerHTML = `<div class="cbody"><section aria-labelledby="hCrs"><div class="chd"><h3 id="hCrs">${esc(c.n)}</h3><span>${esc(c.at)}</span><div class="tourx"><a class="b tourb" href="${esc(LR.url(c.id, 1, 'hole') + '&fly=1')}">Tour</a>${LOCAL.map(l => `<a class="b tourb loc" href="${esc(LR.url(l.id, 1, 'hole') + '&fly=1')}" aria-label="Tour ${esc(l.n)}"><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 1 3 8h3l-3 4h4v3h2v-3h4l-3-4h3z"/></svg><span class="tw">Tour ${esc(l.n)}</span><span class="tn">Greenwood</span></a>`).join('')}</div></div>${tiles}${prog}${tabs}` +
`<div id="cPane" role="tabpanel" aria-labelledby="ctab-${cTab}">${pane}</div></section>` +
`</div>`;
courseBar();
}
function about(c, d, rec) {
const row = (k, v, s) => (v ? `<div${s ? ' class="s"' : ''}><dt>${k}</dt><dd>${v}</dd></div>` : '');
return (c.mech ? `<p class="clead">${esc(c.mech)}.</p>` : '') + `<dl class="cabout">${row('Ground', esc(c.land), 1)}${row('Look out for', c.mat && esc(c.mat), 1)}` +
row('Your record', rec ? `Average ${rec.avg.toFixed(1)} over ${rec.n} signed card${rec.n > 1 ? 's' : ''}` : '', 1) +
row('Map data', d.credit && esc(d.credit), 1) + '</dl>';
}
function courseTab(k, focus) { cTab = k; courseBody(); sfx('ui_tick'); const b = focus && $('courseBody').querySelector(`[data-ct="${k}"]`); if (b) b.focus(); }
$('courseBody').addEventListener('click', e => {
const tb = e.target.closest('[data-ct]');
if (tb && tb.dataset.ct !== cTab) courseTab(tb.dataset.ct, true);
});
$('courseBody').addEventListener('keydown', e => {
const tb = e.target.closest && e.target.closest('[data-ct]');
if (tb && ['ArrowLeft', 'ArrowRight'].includes(e.key)) { const i = CTABS.findIndex(t => t[0] === cTab); e.preventDefault(); courseTab(CTABS[(i + (e.key === 'ArrowRight' ? 1 : CTABS.length - 1)) % CTABS.length][0], true); }
});
function courseCard(c, d, best) {
const nine = (a, b, label) => {
const hs = d.holes.filter(h => h.no >= a && h.no <= b); if (!hs.length) return '';
const sum = f => hs.reduce((t, h) => t + f(h), 0), mine = hs.filter(h => best[h.no] != null);
return `<div class="scw"><table class="sc"><tr><th scope="col">Hole</th>${hs.map(h => `<th scope="col">${h.no}</th>`).join('')}<th scope="col">${label}</th></tr>` +
`<tr class="par"><td>Yards</td>${hs.map(h => `<td>${h.yards}</td>`).join('')}<td>${sum(h => h.yards).toLocaleString('en-US')}</td></tr>` +
`<tr class="par"><td>Par</td>${hs.map(h => `<td>${h.par}</td>`).join('')}<td>${sum(h => h.par)}</td></tr>` +
(mine.length ? `<tr class="you"><td>Your best</td>${hs.map(h => { const b = best[h.no]; if (b == null) return '<td></td>'; const k = b - h.par; return `<td class="${k <= -2 ? 'ea' : k === -1 ? 'bi' : k === 1 ? 'bo' : k >= 2 ? 'db' : ''}">${b}</td>`; }).join('')}<td>${mine.length === hs.length ? sum(h => best[h.no]) : ''}</td></tr>` : '') +
'</table></div>';
};
return `<div class="ccard" aria-label="The card at ${esc(c.n)}">${nine(1, 9, 'Out')}${nine(10, 18, 'In')}</div>`;
}
function courseBar() {
const c = TOUR[cSel], bar = $('courseBar');
if (c.st !== 'open') { bar.innerHTML = `<div class="pick"><b>${esc(c.n)}</b><span>${esc(c.at || c.land)}</span></div><button class="b" type="button" disabled>${LOCK}${c.st === 'design' ? 'In design' : 'Planned'}</button>`; return; }
const d = CD[c.id];
const cur = openCard(), here = cur && cur.course === c.id, other = cur && cur.course !== c.id;
const pick = `<div class="pick"><b>${esc(c.n)}</b><span>18 holes</span></div>`;
if (other && seasonCard(cur)) { bar.innerHTML = `${pick}<span class="sp">Your season round at ${esc(cname(cur.course))} is open: finish it first.</span><button class="b go" type="button" data-go="season">Season</button>`; return; }
if (cAsk && other) {
bar.innerHTML = `<span class="ask">Start a new round at ${esc(c.n)}? Your card at ${esc(cname(cur.course))} ${cur.holes.length ? `(${fmtPar(LR.toPar(cur))} thru ${cur.holes.length}) goes in your results as unfinished.` : 'won’t be kept: no hole on it is finished.'}</span>` +
`<button class="b go" type="button" id="cStart">Start</button><button class="b" type="button" id="cKeep">Keep my card</button>`;
$('cStart').onclick = () => { endCard(openCard()); prof.course = c.id; saveProf(); sfx('ui_confirm'); LR.go(c.id, 1, 'round', { fresh: true }); };
$('cKeep').onclick = () => { cAsk = false; courseBar(); sfx('ui_back'); $('cPlay').focus(); };
$('cStart').focus(); return;
}
const main = here ? `<a class="b go" ${launchAttrs({ course: c.id, hole: openHole(cur), mode: 'round' })}>Continue round</a>`
: other ? '<button class="b go" type="button" id="cPlay">Play 18</button>' : `<a class="b go" id="cPlay" ${launchAttrs({ course: c.id, hole: 1, mode: 'round', fresh: true })}>Play 18</a>`;
bar.innerHTML = pick + main;
if (other) $('cPlay').onclick = () => { cAsk = true; courseBar(); sfx('ui_select'); };
}
function courses() { if (PLAY2) { play2(); return; } groundBox(); cAsk = false; cTab = 'about'; $('courseSum').textContent = `${OPEN.length} of ${TOUR.length} courses open`; strip(); courseBody(); }
$('strip').addEventListener('click', e => { const b = e.target.closest('[data-c]'); if (!b) return; cSel = +b.dataset.c; cAsk = false; cTab = 'about'; for (const x of $('strip').children) x.setAttribute('aria-pressed', String(x === b)); courseBody(); sfx('ui_tick'); });
const PLAY2 = !/[?&]oldplay\b/.test(location.search);
const flyUrl = id => LR.url(id, 1, 'hole') + '&fly=1';
const shortCourse = id => cname(id).replace(/ (Links|Golf Club|Country Club|Pines|Wash|Ridge|Vale|Sands|Heath)$/, '');
const parWords = d => (d === 0 ? 'even' : `${Math.abs(d)} ${d > 0 ? 'over' : 'under'}`);
const playPic = id => VQ(`img/play/${id}.webp`);
const PLAY_ORDER = [['sandpine', '#5f7a3c'], ['kahiko', '#2f7a4a'], ['redgum', '#7a7440'], ['saguarowash', '#8a6a3e'], ['saltmarsh', '#2f6b52'], ['piedmont', '#2f6f3a'], ['whinmouth', '#76803f'], ['coastal', '#3f7358'], ['hollin', '#6a5a4a'], ['twinburns', '#5d7a48'], ['hinoki', '#2c5f4c'], ['ironvale', '#4c7238']];
const POLISHING = [], POLISH = !/[?&]polish=0(&|$)/.test(location.search), polishing = id => POLISH && POLISHING.includes(id);
const PL = PLAY_ORDER.map(([id]) => OPEN.find(c => c.id === id)).filter(Boolean).concat(OPEN.filter(c => !PLAY_ORDER.some(([id]) => id === c.id)));
const NOPIC = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const PICY = { municipal: 40, redgum: 32, hinoki: 2, kahiko: 2, twinburns: 8, 'coastal': 16, 'whinmouth': 24, saltmarsh: 28, sandpine: 32, saguarowash: 32, hollin: 43, piedmont: 48 };
const playImg = (id, now) => `<img src="${id === 'municipal' || PLAY_ORDER.some(x => x[0] === id) ? playPic(id) : NOPIC}" style="background:${(PLAY_ORDER.find(x => x[0] === id) || [0, '#4a6b3c'])[1]};--py:${PICY[id] || 30}%" alt="" decoding="${now ? 'sync' : 'async'}" draggable="false" onerror="this.onerror=null;this.src='${NOPIC}'">`;
const DSK = { at: null, im: {}, go: 0 };
function deskCourse(v = view) {
if (v === 'season') return (v === view && S2.course) || nextCourse(); if (v === 'results') { const r = v === view && R3.list[r3at()]; return r ? r.course : nextCourse(); }
if (v === 'courses' && PLAY2) return P2.on ? PL[P2.i].id : prof.pick || prof.course || nextCourse(); return null;
}
const deskPic = id => DSK.im[id] || (DSK.im[id] = new Promise(done => { const im = new Image(); im.alt = ''; im.draggable = false; im.decoding = 'sync'; im.onerror = () => { delete DSK.im[id]; done(null); }; im.onload = () => { const ok = () => { DSK.im[id].im = im; done(im); }; im.decode ? im.decode().then(ok, ok) : ok(); }; im.src = VQ(`img/desk/${id}.webp`); }));
function deskScene() {
const D = $('desk'), id = WIDE() ? deskCourse() : null; if (!id) { D.hidden = true; DSK.at = null; D.innerHTML = ''; if (view === 'home') deskSoon(); return; }
if (DSK.at === id) return; const from = DSK.at, q = deskPic(id); DSK.at = id; D.hidden = false; D.style.backgroundColor = (PLAY_ORDER.find(x => x[0] === id) || [0, '#2c4a30'])[1];
const put = im => { if (!im || DSK.at !== id) return; const old = [...D.children].filter(o => o !== im), done = () => old.forEach(o => o.remove()); im.className = ''; im.style.transition = ''; D.append(im);
if (!from || reduceMq.matches) { im.style.transition = 'none'; im.className = 'on'; done(); } else { void im.offsetWidth; im.className = 'on'; setTimeout(done, 320); } };
if (q.im) put(q.im); else q.then(put);
}
const TEE = { m: null, el: null, k: '' };
const teeSide = () => { const e = $(VIEWS[view].el), r = e.getBoundingClientRect(); return Math.max(1, game.getBoundingClientRect().right - r.left); };
function teeWho() {
const yb = yUse('bag'), co0 = !macFirst() && C.outfit(yCad()), bag = yb ? [yb.looks.bag, yb.looks.bagTrim] : co0 ? [co0.bag || '#5b3a2a', co0.bagTrim || '#c9a03a'] : true, me = { look, bag };
if (view === 'bag' || view === 'shop') return [me];
if (view === 'player') return [me];
if (view === 'career') return document.body.classList.contains('meeting') || !CAR || !CAR.friend || !CAR.rival || carStep() ? null : (game.clientWidth - teeSide()) / Math.floor(game.clientHeight / 88) > 72 ? [me, { look: CAR.friend.look, as: 'other', x: 29 }, { look: CAR.rival.look, as: 'other', x: -21 }] : [{ look }, { look: CAR.friend.look, as: 'other', x: 15 }, { look: CAR.rival.look, as: 'other', x: 30 }];
if (view === 'team') { const X = (game.clientWidth - teeSide()) / Math.floor(game.clientHeight / 88) > 80 ? 34 : 27, m = macFirst(), co = GR && GR.coach && C.coach(GR.coach.id), mac = { look, as: 'mac', tone: CAR && CAR.mac || undefined }; return [me, m ? { ...mac, x: X } : { who: caddie(), as: 'caddie', look, x: X }, ...(co ? [{ who: co, as: 'coach', look, x: -19 }] : m ? [] : [{ ...mac, x: -19 }])]; }
if (TEAM2 && (view === 'caddie' || view === 'coach')) { const id = c2.at[c2Kind()] || c2Own() || c2Ids()[0]; return [{ who: c2Who(id), as: view, look, bag: view === 'caddie' && id === prof.caddie && bag }]; }
return null;
}
function teeScene() {
const who = WIDE() && G.Meet && !making() && !lk.next ? teeWho() : null; if (!who) { if (TEE.m) { TEE.m.stop(); TEE.el.remove(); TEE.m = TEE.el = null; TEE.k = ''; } return; }
const k = JSON.stringify(who.map(p => [p.who ? p.who.id : p.look, p.as, p.x, p.bag])); if (TEE.m && k === TEE.k) { TEE.m.fit(); return; } TEE.k = k;
if (!TEE.m) { const d = TEE.el = document.createElement('div'); d.className = 'dsk tee'; d.setAttribute('aria-hidden', 'true'); $('desk').after(d); TEE.m = G.Meet.mount(d, { src: meetSrc(), still: !motionOn(), side: teeSide }); if (!TEE.m) { d.remove(); TEE.k = ''; return; } }
TEE.m.show(who, 'cut');
}
const deskSoon = () => { if (WIDE() && !making()) setTimeout(() => { if (view === 'home' && WIDE()) deskPic(nextCourse()); }, 1200); };
function deskGo(v, e) {
const t = ALIAS[v] || v, w = tabAt[t] || t, n = ++DSK.go, id = WIDE() && w !== view && !making() ? deskCourse(w) : null, q = id && deskPic(id); if (!q || q.im) { show(v); return; }
e.preventDefault(); let k = 0; const was = view, go = () => { if (!k++ && n === DSK.go && was === view) show(v); }; q.then(go); setTimeout(go, 700);
}
const nextCourse = () => { const s = SN.load(), st = s && !s.done && s.stops[Math.min(s.at.s, s.stops.length - 1)]; return st ? st.course : 'coastal'; };
const P2 = { i: 0, back: false, both: false, built: false, drag: null };
const openCard = () => { const r = LR.current(); return r && !r.done && (r.holes.length || midOf(r)) ? r : null; };
const openHole = r => poHole(r) || LR.next(r) || 1;
const endWords = r => (r.holes.length ? 'An ended card stays in Record as unfinished.' : 'You have not finished a hole on this card, so nothing is kept.');
const openWords = r => (r.holes.length ? `${parWords(LR.toPar(r))} after ${r.holes.length} hole${r.holes.length > 1 ? 's' : ''}` : 'on your first hole');
const bestWords = (rec, long) => (rec ? `${rec.relaxed ? (long ? 'Relaxed best' : 'Relaxed') : long ? 'Your best' : 'Best'}${long ? ':' : ''} ${rec.best.sum.strokes}, ${parWords(rec.best.sum.toPar)}` : long ? 'No full round yet' : '');
function play2() {
const cur = openCard(), at = cur && PL.findIndex(c => c.id === cur.course), box = $('play2');
$('vCourse').classList.add('p2'); box.hidden = false;
if (!P2.built) { P2.built = true; p2Build(box); }
if (!P2.on) { P2.on = true; P2.back = false; const ix = id => PL.findIndex(c => c.id === id), was = ix(prof.pick || prof.course); P2.i = at >= 0 && cur ? at : was >= 0 ? was : Math.max(0, ix(nextCourse())); }
p2Tiles(); p2Card(); p2Size();
}
const p2Cols = () => getComputedStyle($('p2Tiles')).gridTemplateColumns.split(' ').length;
function p2Build(box) {
box.innerHTML = '<div class="p2c" id="p2Card"></div><div class="p2t" id="p2Tiles" role="group" aria-label="Courses"></div><div class="p2b" id="p2Bar"></div>';
const T = $('p2Tiles'), K = $('p2Card');
const near = e => { let b = 0, bd = 1e9; [...T.children].forEach((t, i) => { const q = t.getBoundingClientRect(), dx = Math.max(q.left - e.clientX, 0, e.clientX - q.right), dy = Math.max(q.top - e.clientY, 0, e.clientY - q.bottom), d = dx * dx + dy * dy; if (d < bd) { bd = d; b = i; } }); return b; };
let on = false;
ownDrag(T); ownDrag(K);
T.addEventListener('pointerdown', e => { if (e.button) return; on = true; try { T.setPointerCapture(e.pointerId); } catch (er) { } p2Pick(near(e)); });
T.addEventListener('pointermove', e => { if (on) p2Pick(near(e)); });
const up = () => { if (on) { on = false; p2Keep(); } };
T.addEventListener('pointerup', up); T.addEventListener('pointercancel', up);
T.addEventListener('click', e => { const t = e.target.closest('[data-p]'); if (t && !e.detail) { p2Pick(+t.dataset.p); p2Keep(); } });
T.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -p2Cols(), ArrowDown: p2Cols() }[e.key], i = [...T.children].indexOf(document.activeElement); if (!d || i < 0) return;
e.preventDefault(); const n = i + d; if (n >= 0 && n < T.children.length) { T.children[n].focus(); p2Pick(n); p2Keep(); } });
K.addEventListener('pointerdown', e => { if (e.button) return; P2.drag = { x: e.clientX, y: e.clientY }; try { K.setPointerCapture(e.pointerId); } catch (er) { } });
K.addEventListener('pointermove', e => { if (P2.drag && !reduceMq.matches) K.style.transform = `translateX(${clamp((e.clientX - P2.drag.x) * 0.5, -60, 60)}px)`; });
K.addEventListener('pointercancel', () => { P2.drag = null; K.style.transform = ''; });
K.addEventListener('pointerup', e => { const d = P2.drag; if (!d) return; P2.drag = null; K.style.transform = '';
const dx = e.clientX - d.x, dy = e.clientY - d.y;
if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) { const k = dx < 0 ? 1 : -1; p2Pick((P2.i + k + PL.length) % PL.length); p2Keep(); p2Move([{ transform: `translateX(${k * 44}px)`, opacity: .3 }, { transform: 'none', opacity: 1 }], 160); }
else if (Math.abs(dx) < 10 && Math.abs(dy) < 10 && !P2.both) p2Turn(); });
$('p2Bar').addEventListener('click', e => {
if (e.target.closest('#p2Turn')) p2Turn();
else if (e.target.closest('#p2Ask')) p2Ask();
});
}
const p2Move = (k, ms) => { if (!reduceMq.matches && $('p2Card').animate) $('p2Card').animate(k, { duration: ms, easing: 'ease-out' }); };
function p2Turn() { P2.back = !P2.back; p2Card(); p2Move([{ transform: 'scaleX(.04)' }, { transform: 'none' }], 170); sfx('ui_select'); const b = $('p2Turn'); if (b && document.activeElement === document.body) b.focus({ preventScroll: true }); }
function p2Pick(i) { if (i === P2.i) return; P2.i = i; [...$('p2Tiles').children].forEach((t, k) => t.setAttribute('aria-pressed', String(k === i))); p2Card(); clearTimeout(P2.t); P2.t = setTimeout(deskScene, 140); sfx('ui_tick'); }
function p2Keep() { const id = PL[P2.i].id; if ((prof.pick || prof.course) !== id) { prof.pick = id; saveProf(); } }
function p2Tiles() {
const cur = openCard();
$('p2Tiles').innerHTML = PL.map((c, i) => {
const rec = record(c.id), open = cur && cur.course === c.id;
return `<button type="button" class="p2i" data-p="${i}" aria-pressed="${i === P2.i}" aria-label="${esc(c.n)}, ${open ? 'your card is open' : rec ? `your ${rec.relaxed ? 'Relaxed ' : ''}best ${rec.best.sum.strokes}` : 'no full round yet'}">` +
`${playImg(c.id)}${open ? '<i class="live">Open</i>' : ''}<b>${esc(shortCourse(c.id))}</b></button>`;
}).join('');
}
function p2Card() {
const c = PL[P2.i], d = CD[c.id], rec = record(c.id), cur = openCard(), here = cur && cur.course === c.id, tour = cur && !here && seasonCard(cur);
const mid = here ? midOf(cur) : null, over = mid && !seasonCard(cur);
const say = mid ? `You stopped on the ${ord(mid.hole)}, shot ${mid.shot}, ${cur.holes.length ? openWords(cur) : 'your first hole'}.` : here ? (poHole(cur) ? `A playoff is under way. The ${ord(openHole(cur))} is next.` : `You are ${openWords(cur)}.${LR.next(cur) ? ` The ${ord(LR.next(cur))} is next.` : ''}`)
: tour ? `Your Tour round at ${shortCourse(cur.course)} is open. Finish it before you play here.` : `${c.mech}.`;
const front = `<div class="p2p">${playImg(c.id, true)}${here ? '<i>Your card is open</i>' : ''}<div class="p2n"><h3>${esc(c.n)}</h3><p>${esc(c.at)}</p></div></div>` +
`<div class="p2w"><p>${esc(say)}</p>${polishing(c.id) ? '<p class="p2r">Still being polished.</p>' : ''}<div class="p2f"><span>${d ? `Par ${d.par}, ${d.yards.toLocaleString('en-US')} yd` : ''}</span><span>${bestWords(rec, true)}</span></div></div>`;
const nines = d ? p2Nines(c, d, here ? cur : null) : '';
const K = $('p2Card'), side = P2.both ? 'both' : P2.back ? 'back' : 'front'; K.className = 'p2c ' + side;
K.innerHTML = P2.both ? front + `<div class="p2s">${nines}</div>` : P2.back
? `<div class="p2h"><h3>${esc(c.n)}</h3><span>${bestWords(rec)}</span></div><div class="p2s">${nines}</div><p class="p2q">${nines.includes('class="you"') ? '“You” is your lowest score on each hole.' : 'Your lowest score on each hole goes here.'}</p>` : front;
const gold = here ? `<a class="b go" id="cPlay" ${launchAttrs({ course: c.id, hole: openHole(cur), mode: 'round' })}><span>${mid ? `Resume<small>${midWords(mid)}</small>` : LR.next(cur) || poHole(cur) ? `To the ${ord(openHole(cur))} tee` : 'Back to your card'}</span></a>`
: tour ? '<button class="b go" type="button" data-go="season"><span>Go to Tour</span></button>'
: cur ? '<button class="b go" type="button" id="p2Ask"><span>Play 18<small>practice round</small></span></button>'
: `<a class="b go" id="cPlay" ${launchAttrs({ course: c.id, hole: 1, mode: 'round', fresh: true })}><span>Play 18<small>practice round</small></span></a>`;
$('p2Bar').innerHTML = `${over ? '<button class="b" type="button" data-over>Start over</button>' : `<a class="b" id="p2Fly" href="${esc(flyUrl(c.id))}">Fly over</a>`}${P2.both ? '' : `<button class="b" type="button" id="p2Turn">${P2.back ? 'Picture' : 'Card'}</button>`}${gold}`;
}
function p2Nines(c, d, mine) {
const best = LR.bestHoles(mine ? [mine, ...cards()] : cards(), c.id);
return [[1, 9, 'Out'], [10, 18, 'In']].map(([a, b, label]) => {
const hs = d.holes.filter(h => h.no >= a && h.no <= b), sum = f => hs.reduce((t, h) => t + f(h), 0), all = hs.every(h => best[h.no] != null);
const row = (n, f, t, k = '') => `<tr${k}><th scope="row">${n}</th>${hs.map(f).join('')}<td>${t}</td></tr>`;
return `<table class="p2x"><tr><td></td>${hs.map(h => `<th scope="col">${h.no}</th>`).join('')}<th scope="col">${label}</th></tr>` +
row('Yd', h => `<td>${h.yards}</td>`, sum(h => h.yards)) + row('Par', h => `<td>${h.par}</td>`, sum(h => h.par)) +
(!hs.some(h => best[h.no] != null) ? '' : row('You', h => { const v = best[h.no]; return v == null ? '<td></td>' : `<td class="${diffCls(v - h.par)}"><span>${v}</span></td>`; }, all ? sum(h => best[h.no]) : '', ' class="you"')) + '</table>';
}).join('');
}
function p2Size() {
if (!P2.built || view !== 'courses') return;
const both = WIDE() || $('p2Card').clientHeight >= 390; if (both !== P2.both) { P2.both = both; p2Card(); }
}
addEventListener('resize', p2Size);
const HOLD_END = 1000;
function holder(H, ms, fire, o = {}) {
let t = 0, runs = 0;
const run = () => { t = setTimeout(() => { t = 0; runs++; if (fire() && H.isConnected && (!o.can || o.can())) run(); else H.classList.remove('on'); }, ms); if (o.on) o.on(true); };
const off = () => { if (!t) return false; clearTimeout(t); t = 0; H.classList.remove('on'); if (o.on) o.on(false); return !runs; };
const start = () => { if (t) return; if (o.can && !o.can()) { sfx('ui_error'); return; } runs = 0; H.classList.add('on'); sfx('ui_select'); run(); };
const up = () => { if (off() && o.tap) o.tap(); };
H.onpointerdown = e => { if (!e.button) start(); };
H.onpointermove = e => { const q = H.getBoundingClientRect(); if (e.clientX < q.left || e.clientX > q.right || e.clientY < q.top || e.clientY > q.bottom) off(); };
H.onpointerup = up; H.onpointercancel = H.onpointerleave = H.onblur = off; H.oncontextmenu = e => e.preventDefault();
H.onkeydown = e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); if (!e.repeat) start(); } }; H.onkeyup = up;
return off;
}
function endCard(r) { if (!r) return; delete r.mid; if (LR.clearShot) LR.clearShot(); if (r.holes.length) { r.quit = true; LR.finish(r); } }
function overAsk() {
const cur = openCard(), m = midOf(cur); if (!m || seasonCard(cur)) return;
const D = $('dOpen'), at = nineAt(cur.course) ? 'the park' : shortCourse(cur.course);
D.innerHTML = `<h2 id="dOpenH" tabindex="-1">Start over at ${esc(at)}?</h2><div class="p2o">${playImg(cur.course)}<div><b>${esc(cname(cur.course))}</b><span>${openWords(cur)}</span></div></div>` +
`<a class="b go" ${launchAttrs({ course: cur.course, hole: m.hole, mode: 'round' })}>Resume ${midWords(m)}</a><button class="b" type="button" id="overYes">Start over from the first tee</button>` +
`<p>${cur.holes.length ? 'This card stays in Record as unfinished.' : 'You have not finished a hole on this card, so nothing is kept.'}</p>`;
$('overYes').onclick = () => { const id = cur.course; endCard(openCard()); prof.course = id; delete prof.pick; saveProf(); sfx('ui_confirm'); LR.go(id, 1, 'round', { fresh: true, grow: growLaunch(id) }); };
D.onclose = () => sfx('ui_sheet_close'); D.onclick = e => { if (e.target === D) D.close(); };
D.className = ''; D.showModal(); sfx('ui_sheet_open'); $('dOpenH').focus();
}
document.addEventListener('click', e => { if (e.target.closest('[data-over]')) overAsk(); });
function p2Ask() {
const cur = openCard(), c = PL[P2.i]; if (!cur) { play2(); return; }
const D = $('dOpen'), n = openHole(cur);
D.innerHTML = `<h2 id="dOpenH" tabindex="-1">You have a card open</h2><div class="p2o">${playImg(cur.course)}<div><b>${esc(cname(cur.course))}</b><span>${openWords(cur)}</span></div></div>` +
`<a class="b go" ${launchAttrs({ course: cur.course, hole: n, mode: 'round' })}>${midOf(cur) ? 'Resume ' + midWords(midOf(cur)) : `To the ${ord(n)} tee, ${esc(nineAt(cur.course) ? 'the park' : shortCourse(cur.course))}`}</a>` +
`<button class="b hold" type="button" id="p2End"><span class="hl">Hold to end it and play ${esc(shortCourse(c.id))}</span></button><p>${endWords(cur)}</p>`;
const H = $('p2End');
const off = holder(H, HOLD_END, () => { endCard(openCard()); prof.course = c.id; delete prof.pick; saveProf(); sfx('ui_confirm'); H.classList.add('done'); LR.go(c.id, 1, 'round', { fresh: true, grow: growLaunch(c.id) }); });
D.onclose = () => { off(); sfx('ui_sheet_close'); }; D.onclick = e => { if (e.target === D) D.close(); };
D.showModal(); sfx('ui_sheet_open'); $('dOpenH').focus({ preventScroll: true });
}
const rs = { tab: 'rounds', course: '', board: OPEN.some(c => c.id === prof.course) ? prof.course : OPEN[0].id, open: null, ask: null };
const when = t => new Date(t || Date.now()).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: new Date(t).getFullYear() === new Date().getFullYear() ? undefined : 'numeric' });
const meNat = () => { try { return (CAR && CAR.nat) || null; } catch (e) { return null; } };
let SHORTS = null, SHORT_KEY = '';
const shortOf = c => {
if (!c || !c.name) return '—';
if (!SHORTS || SHORT_KEY !== fullName()) { SHORT_KEY = fullName(); SHORTS = G.Names.shortMap([{ name: fullName(), from: meNat() }, ...C.competitors]); }
return SHORTS.get(String(c.name).trim()) || G.Names.surnameOf(c);
};
const surname = cid => shortOf(C.competitors.find(x => x.id === cid));
const myShort = () => shortOf({ name: fullName(), from: meNat() });
const proName = cid => { const c = C.competitors.find(x => x.id === cid); return c ? c.name : 'Tour player'; };
function scorecard(r) {
const d = CD[r.course], nos = d ? d.holes.map(h => h.no) : [...new Set([...Array(18)].map((_, i) => i + 1))];
const byNo = no => r.holes.find(h => h.no === no), grp = r.group || [];
const cell = (s, par) => (s == null ? '<td></td>' : `<td class="${s - par <= -2 ? 'ea' : s - par === -1 ? 'bi' : s - par === 1 ? 'bo' : s - par >= 2 ? 'db' : ''}">${s}</td>`);
const nine = (a, b, label) => {
const hs = nos.filter(n => n >= a && n <= b); if (!hs.length) return '';
const tot = f => { let t = 0, any = false; for (const n of hs) { const p = byNo(n), v = p ? f(p) : null; if (v != null) { t += v; any = true; } } return any ? t : ''; };
return `<table class="sc"><tr><th scope="col">Hole</th>${hs.map(n => `<th scope="col">${n}</th>`).join('')}<th scope="col">${label}</th></tr>` +
`<tr class="par"><td>Par</td>${hs.map(n => `<td>${parOf(r.course, n, r)}</td>`).join('')}<td>${hs.reduce((x, n) => x + parOf(r.course, n, r), 0)}</td></tr>` +
`<tr class="you"><td>${esc(myShort())}</td>${hs.map(n => { const p = byNo(n); return cell(p && p.s, parOf(r.course, n, r)); }).join('')}<td>${tot(p => p.s)}</td></tr>` +
grp.map((m, i) => `<tr><td>${esc(surname(m.cid))}</td>${hs.map(n => { const p = byNo(n); return cell(p && p.g ? p.g[i] : null, parOf(r.course, n, r)); }).join('')}<td>${tot(p => (p.g ? p.g[i] : null))}</td></tr>`).join('') + '</table>';
};
return `<div class="scw">${nine(1, 9, 'Out')}</div><div class="scw">${nine(10, 18, 'In')}</div>`;
}
function factsOf(r) {
const S = r.sum || LR.summary(r);
return `<div class="facts"><span><b>${S.putts}</b> putts</span><span><b>${S.fir}/${S.firOf}</b> fairways</span><span><b>${S.gir}/${S.holes}</b> greens</span>${S.birdies + S.eagles ? `<span><b>${S.birdies + S.eagles}</b> under par</span>` : ''}${S.pen ? `<span><b>${S.pen}</b> penalt${S.pen > 1 ? 'ies' : 'y'}</span>` : ''}${S.longDrive ? `<span>Longest drive <b>${S.longDrive}</b> yd</span>` : ''}</div>`;
}
function resChips() {
const cur = LR.current(), nines = LOCAL.filter(c => (cur && cur.course === c.id) || cards().some(r => r.course === c.id));
const list = rs.tab === 'board' ? OPEN.map(c => [c.id, c.n]) : [['', 'All courses'], ...OPEN.map(c => [c.id, c.n]), ...nines.map(c => [c.id, c.n])];
const on = rs.tab === 'board' ? rs.board : rs.course;
$('resChips').innerHTML = list.map(([id, n]) => `<button class="b" type="button" data-rc="${id}" aria-pressed="${id === on}">${esc(n)}</button>`).join('');
}
function results() {
if (RECORD2) { rec2(); return; }
const n = cards().length; $('resSum').textContent = n ? `${n} card${n > 1 ? 's' : ''}` : '';
for (const b of $('resTabs').children) { const on = b.dataset.rt === rs.tab; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; }
$('resBody').setAttribute('aria-labelledby', 'rtab-' + rs.tab);
resChips();
if (holeRO) { holeRO.disconnect(); holeRO = null; }
{ const none = !n && !LR.current(); $('resTabs').hidden = none; $('resChips').hidden = none || $('resChips').hidden;
if (none) { $('resBody').innerHTML = '<div class="empty" id="resNone">No cards yet. Your first signed card appears here.</div>'; return; } }
$('resBody').innerHTML = rs.tab === 'rounds' ? cardsTab() : rs.tab === 'stats' ? statsTab() : rs.tab === 'goals' ? goalsTab() : boardTab();
if (rs.tab === 'stats') drawHoles();
}
const GLS = () => (window.G && G.Goals) || null;
(() => { const Gg = GLS(); if (!Gg || !Gg.CSS || document.getElementById('gmtCss')) return; const st = document.createElement('style'); st.id = 'gmtCss'; st.textContent = Gg.CSS; document.head.appendChild(st); })();
const ICO = new Map();
function ico(key, pix) {
if (!pix || !window.G || !G.Icons) return '';
if (!ICO.has(key)) { const c = G.Icons.canvas(pix, 2); ICO.set(key, c ? c.toDataURL() : ''); }
const u = ICO.get(key); return u ? `<img class="gi" src="${u}" width="${pix.w * 2}" height="${pix.h * 2}" alt="">` : '';
}
const famIco = f => (window.G && G.Icons ? ico('f' + f, G.Icons.goal(f === 'close' ? 'approaches' : f)) : '');
const starIco = () => (window.G && G.Icons ? ico('star', G.Icons.course()) : '');
function goalList(r) {
const g = r.goals; if (!g || !Array.isArray(g.picks) || !g.picks.length) return '';
return `<ul class="glist">${g.picks.map(p => `<li><i class="${p.met ? 'ok' : 'no'}" aria-label="${p.met ? 'Met' : 'Missed'}">${p.met ? '✓' : '✗'}</i>${p.course ? starIco() : famIco(p.family)}<span class="gx">` + (p.m
? `<span class="g1"><b>${esc(p.title || p.text || p.id)}</b>${tierMk(p.tier)}</span>${meterRow({ ...p.m, status: p.met ? 'met' : 'missed' }, p.short)}${p.course ? `<span>${esc(p.text || p.id)}</span>` : ''}`
: `${p.course ? `<b>${esc(p.title || '')}</b> · ` : ''}${esc(p.text || p.id)}`) + `</span></li>`).join('')}</ul>`;
}
const tierMk = t => { const Gg = GLS(); return Gg && Gg.tierMark ? Gg.tierMark(t) : ''; };
const meterRow = (m, short) => { const Gg = GLS(), mt = m && Gg && Gg.meter ? Gg.meter(m) : ''; return mt || short ? `<span class="gmr">${mt}<small>${esc(short || '')}</small></span>` : ''; };
const goalCount = r => (r.goals && Array.isArray(r.goals.picks) && r.goals.picks.length ? ` · ${r.goals.picks.filter(p => p.met).length} of ${r.goals.picks.length} goals` : '');
function goalsTab() {
const Gg = GLS(); if (!Gg) return `<div class="empty"><b>No goals here</b>The goals didn't load. Try reloading the clubhouse.</div>`;
let raw = null; try { raw = SAVE.getItem(Gg.ladder.KEY); } catch (e) { }
const L = Gg.ladder.parse(raw), c = rs.course, all = cards().filter(r => r.goals && Array.isArray(r.goals.picks)), signed = all.filter(r => !c || r.course === c);
const titles = {}; for (const r of all) for (const p of r.goals.picks) if (p.course) titles[p.id] = p.title || p.id;
const row = f => {
const t = Gg.ladder.tierOf(L, f.id), k = Gg.TIERS.indexOf(t); let what = '', next = '';
if (c) {
const d = CD[c], measured = !!(d && Gg.targetsFor), T = measured ? Gg.targetsFor(f.id, { ...d, id: c }) : null, tiers = measured ? T : Gg.tiersFor(f.id, c);
const of = f.id === 'fairways' && d ? d.holes.filter(h => h.par > 3).length : null;
const say = v => (of ? f.text(T ? v : Math.ceil((v / 100) * of - 1e-9), of) : f.id === 'fairways' ? `Hit ${v}% of the fairways` : f.text(v));
if (!tiers || (f.needs && d && f.id === 'par5s' && !f.needs({ holes: d.holes }))) what = 'Not offered at this course';
else { what = say(tiers[k]); if (k < 3 && tiers[k + 1] != null && tiers[k + 1] !== tiers[k]) next = say(tiers[k + 1]); }
}
return `<li>${famIco(f.id)}<span class="gx"><span class="g1"><b>${esc(f.title)}</b>${tierMk(t)}</span>${what ? `<span>${esc(what)}</span>` : ''}${next ? `<span class="nx">Next: ${esc(next)}</span>` : ''}</span></li>`;
};
const cg = c && CD[c] && CD[c].goals && Array.isArray(CD[c].goals.goals) ? CD[c].goals : null;
const ownRows = cg ? cg.goals.map(g => {
const t = Gg.ladder.tierOf(L, `${c}:${g.id}`), T = g.tiers && (g.tiers[t] || g.tiers.medium), up = g.tiers && g.tiers[Gg.TIERS[Gg.TIERS.indexOf(t) + 1]];
if (!T || (Gg.usable && !Gg.usable(T, cg))) return '';
const say = X => X.text || Gg.describe(X, cg, { ...CD[c], id: c }), next = up && (!Gg.usable || Gg.usable(up, cg)) && say(up) !== say(T) ? say(up) : '';
return `<li>${starIco()}<span class="gx"><span class="g1"><b>${esc(g.title || g.id)}</b>${tierMk(g.tiers[t] ? t : 'medium')}</span><span>${esc(say(T))}</span>${next ? `<span class="nx">Next: ${esc(next)}</span>` : ''}</span></li>`;
}).join('') : null;
const courseRows = ownRows != null ? ownRows : Object.keys(L.tier).filter(k => k.includes(':') && (!c || k.startsWith(c + ':'))).map(k => `<li>${starIco()}<span class="gx"><span class="g1"><b>${esc(titles[k] || k.slice(k.indexOf(':') + 1).replace(/-/g, ' '))}</b>${tierMk(L.tier[k])}</span><span>${esc(cname(k.slice(0, k.indexOf(':'))))}</span></span></li>`).join('');
const met = signed.reduce((a, r) => a + r.goals.picks.filter(p => p.met).length, 0), tot = signed.reduce((a, r) => a + r.goals.picks.length, 0);
const intro = `<p class="gnote">Every round of an event sets three goals: two for your game and one for the course.${c ? '' : ' Pick a course to see what each goal asks there.'}</p>`;
const recent = signed.slice(0, 8).map(r => `<div class="grd"><div class="grh"><b>${esc(cname(r.course))}</b><span>${esc(when(r.finished))} · ${esc(DAY[r.day] || '')} · ${r.goals.picks.filter(p => p.met).length} of ${r.goals.picks.length} met</span></div>${goalList(r)}</div>`).join('');
return intro + `<h3 class="sub">${c ? 'What each goal asks here' : 'Your goals'}${tot ? `<span>${met} of ${tot} met</span>` : ''}</h3><ul class="glist ladder">${Object.values(Gg.CATALOG).map(row).join('')}${courseRows}</ul>` +
(recent ? `<h3 class="sub">Recent rounds</h3>${recent}` : `<div class="empty"><b>No goals signed yet</b>Play 18 in an event and sign your card: your goals, and how they went, land here.</div>`);
}
function cardsTab() {
const cur = LR.current(), live = cur && !cur.done && cur.holes.length && (!rs.course || cur.course === rs.course) ? cur : null;
const list = cards().filter(r => !rs.course || r.course === rs.course);
if (!live && !list.length) return `<div class="empty"><b>No cards yet</b>${rs.course ? `Nothing signed at ${esc(cname(rs.course))} yet.` : 'Play 18 and sign your card on the last green: it lands here, with your stats.'}<br><button class="b go" type="button" data-go="courses">Pick a course</button></div>`;
const row = (r, isLive) => {
const S = r.sum || LR.summary(r), open = rs.open === r.id || isLive, full = LR.whole(r);
const evn = (r.season || r.sday) ? (evOf(r.season || r.sday, SEASON) || '') + ' · ' : r.day === 'practice' ? '' : 'Practice · ';
const xp = isLive || !GR ? null : GW.paidFor(GR, r.id);
const sub = isLive ? `In progress · thru ${r.holes.length} · ${evn}${DAY[r.day] || ''}` : `${when(r.finished)} · ${evn}${DAY[r.day] || ''} · ${WXN(r.wx, r.course)}${r.field && r.field.pos ? ` · ${r.field.tied ? 'T' : ''}${r.field.pos} of ${r.field.n}` : ''}${goalCount(r)}${xp ? ` · +${fmtN(xp)} XP` : ''}${r.relaxed ? ' · Relaxed' : ''}${r.quit || !full ? ` · unfinished, thru ${S.holes}` : LR.short(r) ? ` · ${S.holes} holes` : ''}`;
const big = full ? `${S.strokes}<small>${fmtPar(S.toPar)}</small>` : `${fmtPar(S.toPar)}<small>thru ${S.holes}</small>`;
const acts = isLive ? `<div class="acts"><a class="b go" ${launchAttrs({ course: r.course, hole: LR.next(r) || 1, mode: 'round' })}>Continue</a>${rs.ask === 'end' ? `<span class="ask">${seasonCard(r) ? `Withdraw from ${esc(theEv(evOf(r.sday, SEASON)))}? The card stays in your results, and the season goes on without you this week.` : 'File this card as unfinished? It stays in your results.'}</span><button class="b" type="button" data-ra="endYes">End round</button><button class="b" type="button" data-ra="no">Keep playing</button>` : '<button class="b" type="button" data-ra="end">End round</button>'}</div>`
: `<div class="acts">${rs.ask === r.id ? `<span class="ask">Remove this card from your results${SYNC.uid ? ' on every device' : ''}? Stats and bests are worked out again without it.</span><button class="b" type="button" data-ra="delYes" data-id="${esc(r.id)}">Remove</button><button class="b" type="button" data-ra="no">Keep</button>` : `<button class="b" type="button" data-ra="del" data-id="${esc(r.id)}">Remove card</button>`}</div>`;
return `<div class="rd${isLive ? ' live' : ''}">${isLive ? `<div class="rh" role="group" aria-label="Card in progress">` : `<button class="rh" type="button" data-rid="${esc(r.id)}" aria-expanded="${open}">`}<span class="w"><b>${esc(cname(r.course))}</b><span>${esc(sub)}</span></span><span class="k">${big}</span>${isLive ? '</div>' : '</button>'}` +
(open ? `<div class="more">${factsOf(r)}${isLive ? '' : goalList(r) + xpLines(r)}${scorecard(r)}${acts}</div>` : '') + '</div>';
};
return `<div class="rl">${live ? row(live, true) : ''}${list.map(r => row(r, false)).join('')}</div>`;
}
function xpLines(r) {
if (!GR) return '';
const n = GR.log.find(x => x.t === 'card' && x.card === r.id);
if (n) return `<p class="xpc"><b>+${fmtN(n.xp)} XP</b>${n.lines.map(l => `${esc(placeW(l[0]))} ${l[1] >= 0 ? '+' : '−'}${fmtN(Math.abs(l[1]))}`).join(' · ')}</p>`;
const p = GW.paidFor(GR, r.id);
if (p === 0 && LR.whole(r) && !r.season && (r.finished || 0) >= GR.made) return '<p class="xpc">No XP: practice pays for one card between season events.</p>';
return '';
}
function spark(vals) {
if (vals.length < 2) return '';
const W = 150, H = 56, lo = Math.min(...vals), hi = Math.max(...vals), sp = Math.max(1, hi - lo), x = i => 4 + (i / (vals.length - 1)) * (W - 8), y = v => 6 + (1 - (v - lo) / sp) * (H - 12);
const pts = vals.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' '), n = vals.length - 1;
return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="To par over your last ${vals.length} full rounds: ${vals.map(fmtPar).join(', ')}"><polyline points="${pts}" fill="none" stroke="#8b8573" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/><circle cx="${x(n)}" cy="${y(vals[n])}" r="4" fill="var(--gold)" stroke="var(--panel2)" stroke-width="2"/></svg>`;
}
const pct = v => (v == null ? '—' : v + '%');
const num = (v, d = 1) => (v == null ? '—' : (+v).toFixed(d));
function statsTab() {
const nine = nineAt(rs.course), all = cards(), S = LR.stats(rs.course ? all : all.filter(r => !LR.short(r)), rs.course || undefined, { nine });
if (!S.holes) return `<div class="empty"><b>No stats yet</b>Every hole you play in a round counts, even on a card you don't finish.<br><button class="b go" type="button" data-go="courses">Pick a course</button></div>`;
const fulls = all.filter(r => (nine ? LR.whole(r) && LR.short(r) : LR.full(r)) && (!rs.course || r.course === rs.course)).slice(0, 12).reverse();
const hero = S.full ? `<div class="hero"><div><div class="l">Scoring average</div><div class="v">${num(S.scoring)}</div><div class="d">${fmtPar(S.toPar)} a round over ${S.full} ${nine ? 'nine' : 'full round'}${S.full > 1 ? 's' : ''}</div></div>${spark(fulls.map(r => r.sum.toPar))}</div>`
: `<div class="hero"><div><div class="l">To par, a hole</div><div class="v">${S.perHole > 0 ? '+' : S.perHole < 0 ? '−' : ''}${Math.abs(S.perHole).toFixed(2)}</div><div class="d">${S.holes} holes played. Sign for ${nine ? 'nine' : '18'} to get a scoring average.</div></div></div>`;
const b = S.best, T = (l, v, d) => `<div class="st"><div class="l">${l}</div><div class="v">${v}</div>${d ? `<div class="d">${d}</div>` : ''}</div>`;
const par = (p, v) => T(`Par ${p}s`, num(v, 2), v == null ? 'None played' : `${fmtPar(Math.round((v - p) * 100) / 100)} each`);
const tiles = [
T(nine ? 'Best nine' : 'Best round', b ? b.sum.strokes : '—', b ? `${fmtPar(b.sum.toPar)} · ${esc(cname(b.course))} · ${when(b.finished)}` : nine ? 'Sign for nine holes' : 'Sign for 18 holes'),
T('Fairways hit', pct(S.fir), 'Tee shots on par 4s and 5s'),
T('Greens in regulation', pct(S.gir), 'On in par minus two'),
T('Putts a round', num(S.putts), S.puttsGir != null ? `${num(S.puttsGir, 2)} on greens hit in regulation` : ''),
T('Scrambling', pct(S.scramble), 'Par or better after missing the green'),
T('Sand saves', pct(S.sandSave), 'Up and down from a greenside bunker'),
T('Average drive', S.drive ? S.drive + ' yd' : '—', S.longDrive ? `Longest ${S.longDrive} yd` : 'Driver and woods off the tee'),
T('Longest putt holed', S.longPutt ? S.longPutt + ' ft' : '—', ''),
T('Three-putts a round', num(S.threePutts), ''),
T('Penalties a round', num(S.pen), ''),
par(3, S.par3), par(4, S.par4), par(5, S.par5),
...(S.aces ? [T('Holes in one', S.aces, 'Framed in the clubhouse')] : []),
].join('');
const parts = [['ea', S.eagles], ['bi', S.birdies], ['pa', S.pars], ['bo', S.bogeys], ['db', S.worse]], tot = parts.reduce((a, p) => a + p[1], 0) || 1;
const mix = `<div class="subr"><h3 class="sub">Every hole, by score<span>${S.holes} holes</span></h3>${svSeg('mix')}</div><div data-svp="mix:chart"${sview.mix === 'chart' ? '' : ' hidden'}>` +
`<div class="mix" role="img" aria-label="${parts.map(([k, v]) => `${MIXN[k]} ${v} (${Math.round(v / tot * 100)}%)`).join(', ')}">${parts.filter(p => p[1]).map(([k, v]) => { const s = Math.round(v / tot * 100); return `<span class="m-${k}" style="flex:${v} 1 0" tabindex="0" data-tip="${MIXN[k]}: ${v} of ${tot} (${s}%)">${v / tot >= 0.09 ? s + '%' : ''}</span>`; }).join('')}</div>` +
`<div class="legend">${parts.map(([k]) => `<span><i style="background:${MIXC[k]};border-radius:3px"></i>${MIXN[k]}</span>`).join('')}</div></div>` +
`<div class="svt" data-svp="mix:table"${sview.mix === 'table' ? '' : ' hidden'}><table class="tb"><tr><th scope="col">Score</th><th scope="col">Holes</th><th scope="col">Share</th></tr>${parts.map(([k, v]) => `<tr><td>${MIXN[k]}</td><td>${v}</td><td>${Math.round(v / tot * 100)}%</td></tr>`).join('')}</table></div>`;
const holes = rs.course ? holeRows(rs.course) : null;
const byHole = holes && holes.some(h => h.n) ? `<div class="subr"><h3 class="sub">How each hole plays for you<span>average to par</span></h3>${svSeg('hole')}</div><div class="fig" id="holeFig" data-svp="hole:chart"${sview.hole === 'chart' ? '' : ' hidden'}></div>` +
`<div class="svt" data-svp="hole:table"${sview.hole === 'table' ? '' : ' hidden'}><table class="tb"><tr><th scope="col">Hole</th><th scope="col">Par</th><th scope="col">Played</th><th scope="col">Average</th><th scope="col">Best</th></tr>${holes.map(h => `<tr><td>${h.no}</td><td>${h.par}</td><td>${h.n}</td><td>${h.n ? (h.par + h.avg).toFixed(2) : '—'}</td><td>${h.n ? h.best : '—'}</td></tr>`).join('')}</table></div>`
: rs.course ? '' : '<p class="lbnote">Pick a course above to see how each of its holes plays for you.</p>';
return hero + `<div class="tiles">${tiles}</div>` + mix + byHole + awardsHtml();
}
const sview = { mix: 'chart', hole: 'chart' };
const svSeg = k => `<div class="seg2" role="group" aria-label="Show as">${[['chart', 'Chart'], ['table', 'Table']].map(([v, n]) => `<button type="button" class="b" data-sv="${k}:${v}" aria-pressed="${sview[k] === v}">${n}</button>`).join('')}</div>`;
document.addEventListener('click', e => {
const b = e.target.closest('[data-sv]'); if (!b) return;
const [k, v] = b.dataset.sv.split(':'); if (sview[k] === v) return; sview[k] = v; sfx('ui_select');
for (const x of document.querySelectorAll(`[data-sv^="${k}:"]`)) x.setAttribute('aria-pressed', String(x.dataset.sv === k + ':' + v));
for (const x of document.querySelectorAll(`[data-svp^="${k}:"]`)) x.hidden = x.dataset.svp !== k + ':' + v;
if (k === 'hole' && v === 'chart') drawHoles();
});
function holeRows(id) {
const d = CD[id]; if (!d) return null;
const H = cards().filter(r => r.course === id && !r.cup).flatMap(r => r.holes);
return d.holes.map(h => { const q = H.filter(x => x.no === h.no); return { no: h.no, par: h.par, n: q.length, avg: q.length ? q.reduce((a, x) => a + x.s - x.par, 0) / q.length : 0, best: q.length ? Math.min(...q.map(x => x.s)) : null }; });
}
let holeRO = null;
function drawHoles() {
const el = $('holeFig'); if (!el) return;
const rows = holeRows(rs.course), draw = () => {
const W = el.clientWidth, H = el.clientHeight; if (!W) return;
const ml = 34, mr = 6, mt = 20, mb = 24, pw = W - ml - mr, ph = H - mt - mb, slot = pw / rows.length, bw = Math.min(24, slot * 0.62);
const m = Math.max(1, Math.ceil(Math.max(...rows.map(r => Math.abs(r.avg))) * 2) / 2), y = v => mt + ph / 2 - (v / m) * (ph / 2), y0 = y(0);
const fmt = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(2);
const played = rows.filter(r => r.n), hi = played.reduce((a, r) => (r.avg > a.avg ? r : a), played[0]), lo = played.reduce((a, r) => (r.avg < a.avg ? r : a), played[0]);
let s = `<line x1="${ml}" x2="${W - mr}" y1="${y(m)}" y2="${y(m)}" stroke="#24382c"/><line x1="${ml}" x2="${W - mr}" y1="${y(-m)}" y2="${y(-m)}" stroke="#24382c"/>` +
`<text x="${ml - 6}" y="${y(m) + 4}" text-anchor="end">+${m}</text><text x="${ml - 6}" y="${y(-m) + 4}" text-anchor="end">−${m}</text><text x="${ml - 6}" y="${y0 + 4}" text-anchor="end">Par</text>`;
rows.forEach((r, i) => {
const cx = ml + slot * (i + 0.5), x = cx - bw / 2;
if (r.n && Math.abs(r.avg) >= 0.01) {
const top = y(r.avg), up = r.avg > 0, h = Math.abs(top - y0), rr = Math.min(4, h);
const d = up ? `M${x},${y0}V${top + rr}Q${x},${top} ${x + rr},${top}H${x + bw - rr}Q${x + bw},${top} ${x + bw},${top + rr}V${y0}Z` : `M${x},${y0}V${top - rr}Q${x},${top} ${x + rr},${top}H${x + bw - rr}Q${x + bw},${top} ${x + bw},${top - rr}V${y0}Z`;
s += `<path class="bar" d="${d}" fill="${up ? 'var(--s-bo)' : 'var(--s-bi)'}"/>`;
if ((r === hi && r.avg > 0) || (r === lo && r.avg < 0)) s += `<text x="${cx}" y="${up ? top - 6 : top + 15}" text-anchor="middle" style="fill:var(--cream)">${fmt(r.avg)}</text>`;
} else if (r.n) s += `<rect x="${x}" y="${y0 - 1.5}" width="${bw}" height="3" rx="1.5" fill="#8b8573"/>`;
if (slot >= 17 || i % 2 === 0) s += `<text x="${cx}" y="${H - 6}" text-anchor="middle">${r.no}</text>`;
s += `<rect class="hit" x="${ml + slot * i}" y="${mt - 14}" width="${slot}" height="${ph + 28}" tabindex="0" data-tip="Hole ${r.no}, par ${r.par}: ${r.n ? `average ${(r.par + r.avg).toFixed(2)} (${fmt(r.avg)}), best ${r.best}, played ${r.n}` : 'not played yet'}"/>`;
});
s += `<line x1="${ml}" x2="${W - mr}" y1="${y0}" y2="${y0}" stroke="#58705f"/>`;
el.innerHTML = `<svg role="img" aria-label="Average score to par on each hole of ${esc(cname(rs.course))}; the table below has every value">${s}</svg>`;
};
holeRO = new ResizeObserver(draw); holeRO.observe(el);
}
function awardsHtml() {
return `<h3 class="sub">Locker prizes<span>${owned.size} of ${L.UNLOCKS.length} won</span></h3><div class="awards">${L.UNLOCKS.map(u => { const got = owned.has(u.id);
return `<div class="aw${got ? ' got' : ''}">${got ? CUP : LOCK}<div><b>${esc(u.label)}</b><span>${got ? 'Won: in your locker' : esc(HOW[u.id] || u.suggest)}</span></div></div>`; }).join('')}</div>`;
}
const BOARD_FROM = /[?&]boardfrom=0(&|$)/.test(location.search) ? 0 : Date.UTC(2027, 0, 4, 6, 0), onBoard = at => !BOARD_FROM || at >= BOARD_FROM;
function boardRows(id) {
const par = (CD[id] && CD[id].par) || 72, rows = [], mine = cards().filter(r => r.course === id && LR.full(r) && onBoard(r.finished));
if (mine.length) { const b = mine.reduce((a, r) => (r.sum.strokes < a.sum.strokes ? r : a)); rows.push({ who: 'you', name: fullName(), sub: `You · ${when(b.finished)} · ${DAY[b.day] || ''}`, s: b.sum.strokes, at: b.finished }); }
const pros = {};
for (const r of mine) (r.group || []).forEach((m, i) => {
const g = r.holes.map(h => (h.g ? h.g[i] : null)); if (g.length < 18 || g.some(v => v == null)) return;
const s = g.reduce((a, v) => a + v, 0); if (!pros[m.cid] || s < pros[m.cid].s) pros[m.cid] = { s, at: r.finished, day: r.day };
});
for (const [cid, p] of Object.entries(pros)) { const c = C.competitors.find(x => x.id === cid); rows.push({ who: 'tour', cid, name: proName(cid), sub: `Tour${c && c.from ? ' · ' + c.from : ''} · ${when(p.at)}`, s: p.s, at: p.at }); }
for (const b of SYNC.boards) {
if (b.id === SYNC.uid) continue;
const e = b.best && b.best[id]; if (!e || !Number.isFinite(e.s) || e.s < 18 || e.s > 250 || !onBoard(e.at)) continue;
const golfer = typeof b.golfer === 'string' && b.golfer.trim() ? b.golfer.trim().slice(0, 24) : 'A golfer', real = REALNAME && SYNC.names[b.id];
rows.push({ who: 'club', name: golfer, sub: `${real ? real + ' · ' : ''}${Number.isFinite(e.at) ? when(e.at) : ''}`, s: Math.round(e.s), at: e.at || 0 });
}
rows.forEach(r => { r.p = r.s - par; });
rows.sort((a, b) => a.s - b.s || (a.who === 'you' ? -1 : b.who === 'you' ? 1 : 0) || a.at - b.at);
rows.forEach((r, i) => { const tied = rows.filter(x => x.s === r.s).length > 1, at = rows.findIndex(x => x.s === r.s) + 1; r.rank = (tied ? 'T' : '') + at; });
return rows;
}
function boardTab() {
const id = rs.board, rows = boardRows(id).slice(0, 40);
const note = 'This board shows you and the tour players you were drawn with.';
const wait = SYNC.uid && !SYNC.boardsIn ? '<p class="lbnote">Fetching the clubhouse board…</p>' : SYNC.boardErr ? '<p class="lbnote">The clubhouse board can’t be reached right now; showing what this device knows.</p>' : '';
const cur = openCard(), gold = cur ? `<a class="b go" ${launchAttrs({ course: cur.course, hole: openHole(cur), mode: 'round' })}>${midOf(cur) ? 'Resume ' + midWords(midOf(cur)) : 'Back to your card'}</a>` : `<a class="b go" ${launchAttrs({ course: id, hole: 1, mode: 'round', fresh: true })}>Play ${esc(cname(id))}</a>`;
if (!rows.length) return `<div class="empty"><b>No cards at ${esc(cname(id))} yet</b>Sign for 18 here and you're on the board, with the players from your group.<br>${gold}</div>${wait}<p class="lbnote">${note}</p>`;
return `<div class="lb" role="list" aria-label="Leaderboard, ${esc(cname(id))}">${rows.map(r => `<div class="lr${r.who === 'you' ? ' me' : ''}" role="listitem"><span class="n">${r.rank}</span><span class="w"><b>${esc(r.name)}</b><span>${esc(r.sub)}</span></span><span class="s">${r.s}</span><span class="p">${fmtPar(r.p)}</span></div>`).join('')}</div>${wait}<p class="lbnote">${note}</p>`;
}
$('resTabs').addEventListener('click', e => { const b = e.target.closest('[data-rt]'); if (!b || b.dataset.rt === rs.tab) return; rs.tab = b.dataset.rt; rs.ask = null; results(); sfx('ui_tick'); b.focus(); });
$('resTabs').addEventListener('keydown', e => {
if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
const bs = [...$('resTabs').children], i = bs.findIndex(b => b.dataset.rt === rs.tab), n = bs[(i + (e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length];
e.preventDefault(); rs.tab = n.dataset.rt; rs.ask = null; results(); sfx('ui_tick'); $('resTabs').querySelector(`[data-rt="${rs.tab}"]`).focus();
});
$('resChips').addEventListener('click', e => { const b = e.target.closest('[data-rc]'); if (!b) return; if (rs.tab === 'board') rs.board = b.dataset.rc; else rs.course = b.dataset.rc; rs.ask = null; results(); sfx('ui_tick'); $('resChips').querySelector(`[data-rc="${b.dataset.rc}"]`).focus(); });
$('resBody').addEventListener('click', e => {
const h = e.target.closest('[data-rid]');
if (h) { rs.open = rs.open === h.dataset.rid ? null : h.dataset.rid; rs.ask = null; results(); sfx(rs.open ? 'ui_sheet_open' : 'ui_sheet_close'); const again = $('resBody').querySelector(`[data-rid="${CSS.escape(h.dataset.rid)}"]`); if (again) again.focus(); return; }
const a = e.target.closest('[data-ra]'); if (!a) return;
const k = a.dataset.ra, focusBack = sel => { const el = $('resBody').querySelector(sel); if (el) el.focus(); };
if (k === 'end') { rs.ask = 'end'; results(); focusBack('[data-ra="endYes"]'); sfx('ui_select'); }
else if (k === 'endYes') { const r = LR.current(); if (r && r.holes.length) { r.quit = true; LR.finish(r); rs.open = r.id; } rs.ask = null; afterCards(); sfx('ui_confirm'); }
else if (k === 'del') { rs.ask = a.dataset.id; results(); focusBack('[data-ra="delYes"]'); sfx('ui_select'); }
else if (k === 'delYes') { forgetCard(a.dataset.id); rs.ask = null; rs.open = null; afterCards(); sfx('ui_back'); }
else if (k === 'no') { rs.ask = null; results(); sfx('ui_back'); }
});
function afterCards() { owned = earned(); growSync(); results(); hud(); syncPush(); }
function forgetCard(id) {
LR.forget(id); prof.gone = [id, ...prof.gone.filter(x => x !== id)].slice(0, 300); saveProf();
if (SYNC.db) SYNC.q = SYNC.q.then(() => SYNC.db.collection('data/users/' + SYNC.uid).doc(id).delete()).catch(() => {});
}
const RECORD2 = !/[?&]oldrecord\b/.test(location.search);
const R3 = { id: null, back: false, from: null, touch: false, say: false, built: false, list: [], best: null, course: null, hole: null };
const RPAGE = 30, YDS = n => `${fmtN(Math.round(n))} yd`;
const r3sum = r => r.sum || LR.summary(r);
const r3day = r => { const e = (r.season || r.sday) ? evOf(r.season || r.sday, SEASON) : ''; return e ? `${e} · ${DAY[r.day] || ''}` : 'Practice'; };
const r3line = r => { const d = r3day(r); return d === 'Practice' && r.finished ? `Practice · ${when(r.finished)}` : d; };
const r3best = L => { let b = null; for (const r of L) if (LR.full(r) && !r.relaxed && (!b || r.sum.toPar <= b.sum.toPar)) b = r; if (!b) for (const r of L) if (LR.full(r) && (!b || r.sum.toPar <= b.sum.toPar)) b = r; return b; };
const r3live = r => !!r && !r.done && !r.finished;
const r3cup = r => {
const C = r && r.cup && G.Cup, w = C && r.cup.w; if (!w) return null; const x = C.score(w), u = Math.abs(x.up); if (r3live(r)) return [u ? `${u} ${x.up > 0 ? 'up' : 'down'}` : 'Tied', `after ${x.n}`];
const t = C.txt(w); return t ? (u ? [x.up > 0 ? 'Won' : 'Lost', t] : ['Tied', '']) : null;
};
const r3Score = r => { const m = r3cup(r), S = m ? null : r3sum(r); return m ? m.filter(Boolean).join(' ') : r.holes.length ? `${S.strokes}, ${S.toPar ? parWords(S.toPar) : 'even par'}` : 'no hole finished'; };
const r3avg = L => { const F = L.filter(r => LR.full(r)); if (!F.length) return 'Sign for 18 holes to see your average'; const m = f => F.reduce((a, r) => a + f(r.sum), 0) / F.length, p = Math.round(m(x => x.toPar) * 10) / 10; return `You average ${m(x => x.strokes).toFixed(1)}, ${p ? `${Math.abs(p).toFixed(1)} ${p > 0 ? 'over' : 'under'} par` : 'even par'}`; };
function rec2() {
seasonSync(); const V = $('vResults'), box = $('rec2'), L = [...cards()].reverse(), cur = openCard(); V.classList.add('r3'); box.hidden = false;
if (cur) L.push(cur); R3.list = L; R3.best = r3best(L);
if (!R3.built) { R3.built = true; r3Build(box); }
if (!L.some(r => r.id === R3.id)) { R3.id = cur ? cur.id : R3.best ? R3.best.id : L.length ? L[L.length - 1].id : null; R3.back = false; R3.from = null; R3.say = false; }
$('r3Strip').hidden = $('r3Tabs').hidden = !L.length;
const n = L.length ? null : nextStep(), tee = n && SEASON && !SEASON.done && n.go === 'season' && !n.launch && SNEED && SNEED.need === 'play', m = midOf(cur);
$('r3Gold').innerHTML = cur ? `<a class="b go" ${launchAttrs({ course: cur.course, hole: openHole(cur), mode: 'round' })}>${m ? 'Resume ' + midWords(m) : poHole(cur) ? 'Play on: the playoff' : LR.next(cur) ? `Play on from the ${ord(openHole(cur))}` : 'Back to your card'}</a>`
: n ? `<button class="b go" type="button" ${tee ? 'id="r3Tee"' : `data-go="${n.go}"`}>${tee ? `Tee off: ${SN.DAYN[SN.where(SEASON).day]}` : esc(n.l)}</button>` : '';
$('r3Gold').hidden = !cur && !n;
r3Draw(); r3Turn0(); r3Size();
}
const r3at = () => R3.list.findIndex(r => r.id === R3.id);
function r3win() {
const n = R3.list.length, i = r3at(); if (R3.from != null && (R3.from < 0 || R3.from >= n)) R3.from = null;
if (R3.from == null) { const k = Math.floor((n - 1 - Math.max(0, i)) / RPAGE); R3.from = Math.max(0, n - RPAGE * (k + 1)); }
return [R3.from, Math.min(n, R3.from + RPAGE)];
}
function r3Nines(r, id) {
const d = CD[id], H = r ? r.holes : [], P = d ? d.holes.map(h => h.no) : [...Array(r && r.nHoles === 9 ? 9 : 18)].map((_, i) => i + 1), one = P.length <= 9;
return [[1, 9, one ? 'All' : 'Out'], [10, 18, 'In']].map(([a, b, l]) => { const N = P.filter(n => n >= a && n <= b); if (!N.length) return ''; const at = n => H.find(h => h.no === n), any = N.some(at);
return `<table class="r3x"><tr>${N.map(n => `<th scope="col">${n}</th>`).join('')}<th scope="col">${l}</th></tr><tr>${N.map(n => { const h = at(n); return h ? `<td class="${diffCls(h.s - h.par)}"><span>${h.s}</span></td>` : '<td><span></span></td>'; }).join('')}<td>${any ? N.reduce((t, n) => t + (at(n) ? at(n).s : 0), 0) : ''}</td></tr></table>`; }).join('');
}
function r3Head(r, sub) {
const S = r3sum(r), n = r.holes.length, m = r3cup(r); if (m) return `<div class="r3h"><div><h3>${esc(cname(r.course))}</h3><p>${esc(sub)}</p></div><b>${m[0]}</b>${m[1] ? `<span>${m[1].replace(/^(at the|after) /, '$1<br>')}</span>` : ''}</div>`;
return `<div class="r3h"><div><h3>${esc(cname(r.course))}</h3><p>${esc(sub)}</p></div>${n ? `<b>${S.strokes}</b><span>${S.toPar ? `${Math.abs(S.toPar)}<br>${S.toPar > 0 ? 'over' : 'under'}` : 'even<br>par'}</span>` : ''}</div>`;
}
function r3Front() {
const r = R3.list[r3at()];
if (!r) return `<div class="r3p">${playImg(nextCourse(), true)}</div><div class="r3h"><div><h3>Your first card goes here</h3><p>Play 18 holes and sign it.</p></div></div><div class="r3n">${r3Nines(null, nextCourse())}</div>`;
const S = r3sum(r), live = r3live(r), whole = live || !!r3cup(r) || LR.whole(r), tag = live ? 'Playing now' : r === R3.best ? 'Your best round' : !whole ? 'Unfinished' : '', f = (a, b, w) => (b ? `<span><b>${a} of ${b}</b> ${w}</span>` : '');
return `<div class="r3p">${playImg(r.course, true)}${tag ? `<em>${tag}</em>` : ''}</div>${r3Head(r, (SCR ? r3line(r) : r3day(r)) + (!live && !whole ? ` · ${S.holes} hole${S.holes > 1 ? 's' : ''}` : ''))}<div class="r3n">${r3Nines(r, r.course)}</div>` +
`<div class="r3f">${r.holes.length ? f(S.fir, S.firOf, 'fairways') + f(S.gir, S.holes, 'greens') + `<span><b>${S.putts}</b> putt${S.putts === 1 ? '' : 's'}</span>` : '<span>Your first hole is not finished yet.</span>'}</div>`;
}
const r3Goal = p => {
const Gg = GLS(), t = p.say || p.text || p.title || p.id, st = p.met === true ? 'met' : p.met === false ? 'missed' : 'on'; if (Gg && Gg.row) return Gg.row({ status: st, say: t, now: p.now });
return `<li><i role="img" aria-label="${st === 'met' ? 'Done' : st === 'missed' ? 'Missed' : 'Still open'}">${st === 'met' ? '✓' : st === 'missed' ? '✗' : '·'}</i><span>${esc(t)}</span></li>`; };
function r3Back() {
const r = R3.list[r3at()], live = r3live(r), xp = live || !GR ? null : GW.paidFor(GR, r.id), F = r.field && r.field.pos ? r.field : null, G3 = (r.goals && Array.isArray(r.goals.picks) ? r.goals.picks : []).slice(0, 3);
const L1 = [F ? `${F.tied ? 'Tied ' : ''}${ord(F.pos)} of ${F.n} that day` : '', xp ? `+${fmtN(xp)} XP` : '', r.relaxed ? 'Relaxed' : ''].filter(Boolean).join(' · '), nm3 = g => (SEASON && SEASON.roster[g.cid] ? sName(g.cid) : proName(g.cid)), real = n => n && n !== 'Tour player', who = (r.group || []).filter(g => !r.cup || (r.cup.mates || []).includes(g.cid)).map(nm3).filter(real), foe = r.cup ? (r.group || []).filter(g => !(r.cup.mates || []).includes(g.cid)).map(nm3).filter(real) : [];
const d = r3day(r), sub = SCR ? r3line(r) : (d === 'Practice' ? d : d.replace(/ · \S+$/, '')) + (r.finished ? ` · ${when(r.finished)}` : '');
return `${r3Head(r, sub)}<div class="r3i">${L1 ? `<p>${esc(L1)}</p>` : ''}${who.length ? `<p>With ${esc(andList(who))}</p>` : ''}${foe.length ? `<p>Against ${esc(andList(foe))}</p>` : ''}</div>${G3.length ? `<ul class="r3q">${G3.map(r3Goal).join('')}</ul>` : '<i class="r3q"></i>'}` +
`<button class="r3t${live ? ' hold' : ''}" type="button" id="r3Tear"><span class="hl">${live ? (seasonCard(r) ? 'Hold to withdraw' : 'Hold to end this round') : 'Hold to tear up this card'}</span></button>`;
}
function r3Draw() { if (R3.late) { cancelAnimationFrame(R3.late); R3.late = 0; } r3Card(); r3Strip(); }
function r3Card() {
deskScene();
const K = $('r3Card'), r = R3.list[r3at()]; K.className = `r3c ${R3.back ? 'back' : 'front'}${r ? '' : ' none'}`; K.innerHTML = R3.back && r ? r3Back() : r3Front();
if (r) K.setAttribute('aria-label', `${cname(r.course)}, ${r3day(r)}, ${r3Score(r)}`);
$('r3Turn').hidden = !r; $('r3Turn').textContent = R3.back ? 'Turn the card to its front' : 'Turn the card over';
for (const [q, z] of [['h3', [17, 16, 15]], ['.r3h p', [13]], ['.r3i p', [15, 14]], ['.r3f', [14, 13]]]) for (const e of K.querySelectorAll(q)) for (const s of z) { if (e.scrollWidth <= e.clientWidth) break; e.style.fontSize = s + 'px'; }
const T = $('r3Tear'); if (T) r3Tear(T, r);
}
function r3Strip() {
const L = R3.list, cv = $('r3Cv'); if (!L.length) return;
const [a, b] = r3win(), i = r3at(), r = L[i], S = r3sum(r), P = $('r3Line'), named = R3.touch || R3.say;
P.textContent = named ? r3line(r) : r3avg(L); P.className = named ? 'on' : '';
$('r3Old').hidden = a === 0; $('r3New').hidden = b === L.length; $('r3Strip').classList.toggle('more', L.length > RPAGE);
cv.setAttribute('aria-valuemax', L.length); cv.setAttribute('aria-valuenow', i + 1);
cv.setAttribute('aria-valuetext', `Round ${i + 1} of ${L.length}, ${cname(r.course)}, ${r3Score(r)}${r === R3.best ? ', your best round' : ''}`);
if (!cv.clientWidth) return;
const V = L.slice(a, b).map(x => (x.holes.length && !x.cup ? -r3sum(x).toPar : 0)), y0 = barStrip(cv, V, { at: i - a, flag: R3.best ? L.indexOf(R3.best) - a : -1, min: 12 }); $('r3Par').style.top = y0 + 'px';
}
function barStrip(cv, V, o = {}) {
const w = cv.width = Math.round(cv.clientWidth / 2), h = cv.height = Math.round(cv.clientHeight / 2), x = cv.getContext('2d'), n = Math.max(o.min || 1, V.length), sl = w / n, p = (c, a, b, ww, hh) => { x.fillStyle = c; x.fillRect(a, b, ww, hh); };
p('#0f1b15', 0, 0, w, h); for (let j = 1; j < h; j += 4) for (let i = (j >> 2) % 2 ? 1 : 4; i < w; i += 6) p('#1a2a21', i, j, 1, 1);
const N = V.filter(v => v != null), up = Math.max(o.lo || 4, ...N), dn = Math.max(o.lo || 4, ...N.map(v => -v)), top = o.flag != null ? 7 : 2, u = Math.min(4, (h - top - 3) / (up + dn)), y0 = Math.round(top + up * u + ((h - top - 3) - (up + dn) * u) / 2), bw = clamp(Math.round(sl * .66), 3, 8), X = i => Math.round(i * sl + (sl - bw) / 2);
for (let i = 0; i < w; i += 3) p('#5c7a68', i, y0, 2, 1);
if (o.at >= 0 && V[o.at] != null) { const a = Math.max(0, X(o.at) - 2), ww = Math.min(w - a, bw + 4); p('#fff0c0', a, 0, ww, h); p('#4a554b', a + 1, 1, ww - 2, h - 2); }
V.forEach((v, i) => { const a = X(i), k = Math.max(2, Math.round(Math.abs(v || 0) * u)); if (v == null) return;
if (Math.abs(v) < .005) p('#efe8d4', a, y0, bw, 1); else if (v > 0) { p('#3f8f3a', a, y0 - k, bw, k); p('#7fd06a', a, y0 - k, bw, 1); p('#5fb04c', a, y0 - k + 1, 1, k - 1); } else { p('#b98f52', a, y0 + 1, bw, k); p('#d8b67c', a, y0 + 1, bw, 1); }
if (i === o.flag) { const t = Math.max(0, y0 - (v > 0 ? k : 0) - 7), c = a + (bw >> 1); p('#fff0c0', c, t, 1, y0 - (v > 0 ? k : 0) - t); p('#f2c14e', c + 1, t, 4, 3); p('#f2c14e', c + 5, t, 1, 1); } });
return (y0 + .5) * 2;
}
function r3Pick(i, o = {}) {
i = clamp(i, 0, R3.list.length - 1); const was = R3.id; if (R3.list[i].id === was) { if (o.touch) r3Strip(); return false; }
R3.id = R3.list[i].id; R3.back = false; const [a, b] = r3win(); if (i < a || i >= b) R3.from = null;
R3.say = !(R3.best && R3.id === R3.best.id); if (o.touch) { r3Strip(); if (!R3.late) R3.late = requestAnimationFrame(() => { R3.late = 0; r3Card(); }); } else r3Draw(); sfx('ui_tick'); return true;
}
const r3Move = (k, ms) => { const K = $('r3Card'); if (!reduceMq.matches && K.animate) K.animate(k, { duration: ms, easing: 'ease-out' }); };
const r3Turn0 = () => { $('r3Card').style.transform = ''; };
function r3Turn() { if (r3at() < 0) return; R3.back = !R3.back; r3Draw(); r3Move([{ transform: 'scaleX(.04)' }, { transform: 'none' }], 170); sfx('ui_select'); }
function r3Step(k) { const i = r3at() + k; if (i < 0 || i >= R3.list.length) return; r3Pick(i); r3Move([{ transform: `translateX(${k * 44}px)`, opacity: .3 }, { transform: 'none', opacity: 1 }], 160); }
function r3Page(k) { const n = R3.list.length, a = clamp(r3win()[0] + k * RPAGE, 0, n - 1), i = r3at(); R3.from = k > 0 ? Math.min(a, Math.max(0, n - RPAGE)) : Math.max(0, r3win()[0] - RPAGE);
const [p, q] = r3win(); if (i < p || i >= q) { R3.id = R3.list[k > 0 ? p : q - 1].id; R3.back = false; R3.say = !(R3.best && R3.id === R3.best.id); } r3Draw(); sfx('ui_tick'); }
function r3Tear(T, r) {
const K = $('r3Card'), live = r3live(r);
T.onclick = e => e.stopPropagation();
if (live) { holder(T, HOLD_END, () => { endCard(openCard()); T.classList.add('done'); R3.back = false; sfx('ui_confirm'); afterCards(); }); return; }
K.insertAdjacentHTML('beforeend', '<svg class="r3z" viewBox="0 0 340 14" preserveAspectRatio="none" aria-hidden="true"><path fill="#14201a" d="M0 5l14-2 10 5 16-4 12 5 18-6 13 5 15-3 11 5 17-6 14 5 16-4 12 5 15-5 13 4 18-5 11 6 15-4 14 4 16-5 12 4 14-3 12 3v3l-12-2-14 3-12-4-16 5-14-4-15 4-11-6-18 5-13-4-15 5-12-5-16 4-14-5-17 6-11-5-15 3-13-5-18 6-12-5-16 4-10-5-14 2z"/></svg>');
holder(T, HOLD_END, () => {
const i = r3at(), box = $('rec2'), at = K.offsetTop;
const halves = reduceMq.matches || !K.animate ? [] : [0, 1].map(k => { const c = K.cloneNode(true); c.removeAttribute('id'); for (const e of c.querySelectorAll('[id]')) e.removeAttribute('id'); c.setAttribute('aria-hidden', 'true'); c.inert = true; c.classList.add('r3y'); Object.assign(c.style, { top: at + 'px', left: K.offsetLeft + 'px', width: K.offsetWidth + 'px', height: K.offsetHeight + 'px', clipPath: k ? 'inset(46% 0 0 0)' : 'inset(0 0 54% 0)' }); return c; });
const nx = R3.list[i + 1] || R3.list[i - 1]; K.classList.remove('tearing'); sfx(hasSnd('ui_paper') ? 'ui_paper' : 'ui_back');
forgetCard(r.id); R3.id = nx ? nx.id : null; R3.back = false; R3.from = null; R3.say = !!nx; afterCards(); if (R3.best && R3.id === R3.best.id) { R3.say = false; r3Strip(); }
halves.forEach((c, k) => { box.appendChild(c); c.animate([{ transform: 'none', opacity: 1 }, { transform: k ? 'translate(10px,70px) rotate(3deg)' : 'translate(-10px,-46px) rotate(-3deg)', opacity: 0 }], { duration: 340, easing: 'ease-in' }).onfinish = () => c.remove(); });
}, { on: v => K.classList.toggle('tearing', v) });
}
function r3Size() {
const B = $('rec2'), K = $('r3Card'); if (!B || B.hidden || !B.clientHeight) return;
const wide = innerHeight <= 560 && innerWidth > innerHeight, none = !R3.list.length, set = (k, v) => B.style.setProperty(k, Math.round(v) + 'px'), back = R3.back; R3.h = B.clientHeight;
if (back) { R3.back = false; r3Draw(); }
K.style.height = ''; set('--pic', 0); set('--ex', 0); set('--gh', 64);
const T = K.querySelectorAll('.r3x'), nine = T.length === 1 ? T[0].offsetHeight : 0, need = [...B.children].filter(e => !e.hidden && !e.classList.contains('r3y') && getComputedStyle(e).position !== 'absolute').reduce((a, e) => a + e.offsetHeight + 8, -8) + nine;
let sp = wide ? B.clientHeight - K.offsetHeight - nine : B.clientHeight - need;
$('vResults').classList.toggle('fitp', none && WIDE()); if (none && WIDE()) set('--ex', 60);
else if (WIDE()) { const ex = clamp(sp * .66, 0, 240), gh = clamp(64 + sp - ex, 40, 230); set('--ex', ex); set('--gh', gh); const left = B.clientHeight - nine - [...B.children].filter(e => !e.hidden && !e.classList.contains('r3y') && getComputedStyle(e).position !== 'absolute').reduce((a, e) => a + e.offsetHeight + parseFloat(getComputedStyle(B).rowGap), -parseFloat(getComputedStyle(B).rowGap)); if (Math.abs(left) > 1) set('--gh', clamp(gh + left, 28, 300)); K.style.height = K.offsetHeight + nine + 'px'; }
else if (wide) { set('--pic', clamp(sp, 0, 170)); B.classList.toggle('r3big', SCR && sp >= 44); K.style.height = B.clientHeight + 'px'; const o = [...B.children].filter(e => e !== K && !e.hidden && getComputedStyle(e).position !== 'absolute').reduce((a, e) => a + e.offsetHeight + 8, 42); set('--gh', clamp(64 + B.clientHeight - o, 26, 170)); }
else { let pic = none ? clamp(sp, 0, 340) : clamp(sp, 0, 170); const short = !none && pic < 44 ? Math.min(16, 44 - pic) : 0; pic += short; const rest = Math.max(0, sp - pic), ex = none ? rest : Math.min(rest * .45, 100), gh = none ? 64 : clamp(64 + rest - ex, 40, 200); if (!none) pic += Math.max(0, rest - ex - (gh - 64)); if (sp < 0) set('--gh', Math.max(36, 64 + sp)); else set('--gh', gh - short);
set('--pic', pic); set('--ex', ex);
const left = B.clientHeight - nine - [...B.children].filter(e => !e.hidden && !e.classList.contains('r3y') && getComputedStyle(e).position !== 'absolute').reduce((a, e) => a + e.offsetHeight + 8, -8); if (left > 0) set('--pic', pic + left);
K.style.height = K.offsetHeight + nine + 'px'; }
R3.back = back; if (back) r3Draw(); else r3Strip();
}
function r3Build(box) {
box.innerHTML = '<div class="r3c" id="r3Card" role="group"></div><button class="r3v" type="button" id="r3Turn"></button><div class="r3s" id="r3Strip"><p id="r3Line"></p><div class="r3g"><button type="button" id="r3Old" aria-label="Older rounds"></button><i id="r3Par">Par</i><canvas id="r3Cv" class="px" role="slider" tabindex="0" aria-label="Your rounds" aria-valuemin="1"></canvas><button type="button" id="r3New" aria-label="Newer rounds"></button></div></div>' +
'<div class="r3b" id="r3Tabs"><button class="b" type="button" id="r3Game">Your game</button><button class="b" type="button" id="r3Cour">Courses</button></div><div class="r3b" id="r3Gold"></div>';
$('r3Old').innerHTML = $('r3New').innerHTML = CHEV;
slide($('r3Cv'), { n: () => Math.max(12, r3win()[1] - r3win()[0]), pick: k => { const [a, b] = r3win(); r3Pick(Math.min(a + k, b - 1), { touch: true }); }, on: v => { R3.touch = v; r3Strip(); }, step: d => r3Pick(r3at() + d) });
const K = $('r3Card'); let d = null; ownDrag(K);
K.addEventListener('pointerdown', e => { if (e.button || e.target.closest('#r3Tear') || !R3.list.length) return; d = { x: e.clientX, y: e.clientY }; try { K.setPointerCapture(e.pointerId); } catch (er) { } });
K.addEventListener('pointermove', e => { if (d && !reduceMq.matches) K.style.transform = `translateX(${clamp((e.clientX - d.x) * .5, -60, 60)}px)`; });
K.addEventListener('pointercancel', () => { d = null; K.style.transform = ''; });
K.addEventListener('pointerup', e => { if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; d = null; K.style.transform = '';
if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) r3Step(dx < 0 ? 1 : -1); else if (Math.abs(dx) < 10 && Math.abs(dy) < 10) r3Turn(); });
box.addEventListener('click', e => { const t = e.target.closest('button'); if (!t) return;
if (t.id === 'r3Turn') r3Turn(); else if (t.id === 'r3Old') r3Page(-1); else if (t.id === 'r3New') r3Page(1); else if (t.id === 'r3Game') gameSheet(); else if (t.id === 'r3Cour') courSheet(); else if (t.id === 'r3Tee') seasonGo(); });
addEventListener('resize', () => { if (view === 'results') r3Size(); });
if (window.ResizeObserver) new ResizeObserver(() => { if (view === 'results' && Math.abs(box.clientHeight - (R3.h || 0)) > 2) r3Size(); }).observe(box);
if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (view === 'results') r3Size(); });
}
function slide(cv, o) {
ownDrag(cv);
let on = false, last = -1; const at = e => { const q = cv.getBoundingClientRect(); return clamp(Math.floor((e.clientX - q.left) / q.width * o.n()), 0, o.n() - 1); }, go = e => { const k = at(e); if (k !== last) { last = k; o.pick(k); } }, up = () => { if (on) { on = false; if (o.on) o.on(false); } };
cv.addEventListener('pointerdown', e => { if (e.button) return; on = true; last = -1; try { cv.setPointerCapture(e.pointerId); } catch (er) { } if (o.on) o.on(true); go(e); });
cv.addEventListener('pointermove', e => { if (on) go(e); }); cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up);
cv.addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: 1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); o.step(d); } });
}
function gameSheet() {
const F = cards().filter(r => LR.full(r)), A = F.slice(0, 10), Z = F.slice(10, 20), all = LR.stats(cards());
if (!A.length) { sheet3('game', 'Your game', none4('Sign for 18 holes and your game shows here.'), { from: '#r3Game' }); return; }
const H = L => L.flatMap(r => r.holes), av = L => { const h = H(L), n = L.length, dr = h.map(x => x.drv).filter(Boolean), fw = h.filter(x => x.fir !== null && x.fir !== undefined), ms = h.filter(x => x.ud !== null && x.ud !== undefined), rd = (a, b) => (b ? Math.round(a / b) : null);
return { dd: rd(dr.reduce((a, b) => a + b, 0), dr.length), fir: rd(fw.filter(x => x.fir).length * 14, fw.length), gir: rd(h.filter(x => x.gir).length, n), ud: ms.length ? Math.round(ms.filter(x => x.ud).length / ms.length * 10) : null, pu: rd(h.reduce((a, x) => a + (x.putts || 0), 0), n) }; };
const a = av(A), z = Z.length === 10 ? av(Z) : null;
const box = (l, v, k, u, low) => { if (a[k] == null) return ''; const d = z && z[k] != null ? a[k] - z[k] : null; return `<div class="r3e"><small>${l}</small><b>${v}</b>${d == null ? '' : `<em${d && (low ? d < 0 : d > 0) ? ' class="au"' : ''}>${d ? `${d > 0 ? 'up' : 'down'} from ${u(z[k])}` : 'no change'}</em>`}</div>`; };
const h = H(A), B = [['ea', 'eagle', x => x <= -2], ['bi', 'birdie', x => x === -1], ['pa', 'par', x => x === 0], ['bo', 'bogey', x => x === 1], ['db', 'double or worse', x => x >= 2]].map(([c, w, f]) => { const v = h.filter(x => f(x.s - x.par)).length / h.length * 18; return { c, w, v, n: Math.floor(v) }; });
for (let k = 18 - B.reduce((t, x) => t + x.n, 0); k > 0; k--) B.reduce((m, x) => (x.v - x.n > m.v - m.n ? x : m)).n++;
const say = B.filter(x => x.n).map(x => `${x.n} ${x.n === 1 || x.c === 'db' ? x.w : x.w + 's'}`).map(t => t.replace(/^(\d+) double or worse$/, (m, n) => (n === '1' ? '1 double or worse' : `${n} doubles or worse`))).join(', ');
const top = [all.longDrive ? ['Longest drive', YDS(all.longDrive)] : 0, all.longPutt ? ['Longest putt', `${all.longPutt} ft`] : 0, all.aces ? [all.aces > 1 ? 'Holes in one' : 'Hole in one', String(all.aces)] : 0].filter(Boolean);
sheet3('game', 'Your game', `<h3 class="r3l">${A.length > 1 ? `Your last ${A.length} rounds` : 'Your last round'}</h3>` + box('Driving distance', `${a.dd} yd a drive`, 'dd', v => v + ' yd') + box('Fairways hit', `${a.fir} of 14`, 'fir', v => v) + box('Greens hit', `${a.gir} of 18`, 'gir', v => v) + box('Pars saved after a missed green', `${a.ud} in 10`, 'ud', v => v + ' in 10') + box('Putts', `${a.pu} a round`, 'pu', v => v, true) +
`<h3 class="r3l">Your usual 18 holes</h3><div class="r3m" aria-hidden="true">${B.map(x => `<i class="${x.c}"></i>`.repeat(x.n)).join('')}</div><p class="r3o">${say}</p><div class="r3a">${top.map(([l, v]) => `<div class="r3e"><small>${l}</small><b>${v}</b></div>`).join('')}</div>`, { from: '#r3Game' });
}
const r3Rounds = id => { const W = cards().filter(r => r.course === id && LR.whole(r)); return { W, best: W.length ? (W.some(r => !r.relaxed) ? W.filter(r => !r.relaxed) : W).reduce((a, r) => (r.sum.strokes < a.sum.strokes ? r : a)) : null, any: cards().some(r => r.course === id) }; };
function courSheet() {
const L = [...LOCAL, ...PL], S = L.map(c => r3Rounds(c.id)), n = S.filter(q => q.any).length;
sheet3('cour', 'Courses', `<h3 class="r3l">You have played ${n} of ${L.length}</h3><div class="r3j">${L.map((c, i) => `<button type="button" class="${S[i].any ? '' : 'off'}" data-r3c="${c.id}" aria-label="${esc(c.n)}, ${S[i].best ? `your best ${S[i].best.sum.strokes}` : S[i].any ? 'no full round yet' : 'not played yet'}">${playImg(c.id)}${S[i].best ? `<em>${S[i].best.sum.strokes}</em>` : ''}<b>${esc(nineAt(c.id) ? cname(c.id).replace(/ (Park|Municipal)$/, '') : shortCourse(c.id))}</b></button>`).join('')}</div>`, { from: '#r3Cour' });
}
function r3Hole() {
const Q = (holeRows(R3.course) || []), cv = $('r3Hv'); if (!cv || !Q.length) return; let k = R3.hole; const w = Q.reduce((a, h, i) => (h.n && h.avg > .005 && (a < 0 || h.avg > Q[a].avg) ? i : a), -1); if (k == null) k = w;
const h = Q[k], v = h && h.n ? h.par + h.avg : 0; $('r3Hl').textContent = R3.hole == null ? (h ? `The ${ord(h.no)} costs you most` : 'No hole here beats you') : h.n ? `The ${ord(h.no)}: ${Number.isInteger(Math.round(v * 10) / 10) ? Math.round(v) : v.toFixed(1)} on a par ${h.par}` : `The ${ord(h.no)}: not played yet`;
cv.setAttribute('aria-valuenow', k + 1); cv.setAttribute('aria-valuetext', $('r3Hl').textContent); if (cv.clientWidth) barStrip(cv, Q.map(x => (x.n ? -x.avg : null)), { at: k, lo: 1 });
}
function courOne(id) {
const c = [...LOCAL, ...PL].find(x => x.id === id); if (!c) return; if (R3.course !== id) R3.hole = null; R3.course = id;
const Q = r3Rounds(id), rows = boardRows(id), me = rows.findIndex(r => r.who === 'you'), cur = openCard(), here = cur && cur.course === id, m = here && midOf(cur);
const K = me < 0 ? (BOARD_FROM ? rows.slice(0, 4) : []) : pickRows(4, rows.length, me).map(i => rows[i]), note = SYNC.uid && !prof.post ? 'Your rounds aren’t on this list. Settings turns that on.' : SYNC.uid && (SYNC.boardErr || !SYNC.boardsIn) ? (SYNC.boardErr ? 'Other players’ rounds can’t be reached right now.' : 'Looking for other players’ rounds…') : '';
const gold = here ? `<a class="b go" ${launchAttrs({ course: id, hole: openHole(cur), mode: 'round' })}>${m ? 'Resume ' + midWords(m) : LR.next(cur) || poHole(cur) ? `To the ${ord(openHole(cur))} tee` : 'Back to your card'}</a>` : cur && seasonCard(cur) ? '<p class="r3o">Finish your Tour round before you practice.</p>' : cur ? `<button class="b go" type="button" data-r3p="${id}">Practice here</button>` : `<a class="b go" ${launchAttrs({ course: id, hole: 1, mode: 'round', fresh: true })}>Practice here</a>`;
sheet3('cone', cname(id), `<div class="r3d${Q.any ? '' : ' big'}">${playImg(id, true)}</div>` + (!Q.any ? '' : `<div class="r3e"><small>Your best</small><b>${Q.best ? `${Q.best.sum.strokes}, ${Q.best.sum.toPar ? parWords(Q.best.sum.toPar) : 'even par'}` : 'No full round yet'}</b>${Q.W.length ? `<em>${Q.W.length} round${Q.W.length > 1 ? 's' : ''}</em>` : ''}</div>` +
`<h3 class="r3l" id="r3Hl"></h3><div class="r3w"><canvas id="r3Hv" class="px" role="slider" tabindex="0" aria-label="How each hole plays for you" aria-valuemin="1" aria-valuemax="${(CD[id] || { holes: [] }).holes.length}"></canvas></div>` +
(K.length ? `<h3 class="r3l">Best rounds here</h3><button type="button" class="r3r" data-r3b="${id}">${K.map(r3Row).join('')}</button>${note ? `<p class="r3o">${note}</p>` : ''}` : BOARD_FROM && !nineAt(id) ? `<h3 class="r3l">Best rounds here</h3><p class="r3o">${note || 'No rounds posted yet. The first one leads.'}</p>` : '')) + `<div class="r3k">${gold}</div>`, { back: courSheet, from: '#r3Cour' });
const cv = $('r3Hv'), n = CD[id] ? CD[id].holes.length : 18; if (cv) { slide(cv, { n: () => n, pick: k => { if (k !== R3.hole) { R3.hole = k; r3Hole(); sfx('ui_tick'); } }, step: d => { const at = +cv.getAttribute('aria-valuenow') - 1; R3.hole = clamp(at + d, 0, n - 1); r3Hole(); sfx('ui_tick'); } }); r3Hole(); }
}
const r3Row = r => `<span class="br${r.who === 'you' ? ' me' : ''}"><i class="n">${r.rank}</i>${r.who === 'you' ? faceImg('me') : r.cid ? faceImg(r.cid) : '<i class="sf"></i>'}<span class="w"><b>${r.who === 'you' ? 'You' : esc(r.cid && SEASON && SEASON.roster[r.cid] ? sName(r.cid) : r.name)}</b>${r.cid && rel(r.cid) ? `<small> ${rel(r.cid)}</small>` : ''}</span><i class="v">${r.s}</i></span>`;
function r3Board(id) { sheet3('cbrd', 'Best rounds here', `<div class="r3r all">${boardRows(id).slice(0, 60).map(r3Row).join('')}</div>`, { back: () => courOne(id), to: '.br.me', from: '#r3Cour' }); }
function r3Ask(id) {
const cur = openCard(); if (!cur) { courOne(id); return; }
sheet3('cask', 'You have a card open', `<div class="p2o">${playImg(cur.course, true)}<div><b>${esc(cname(cur.course))}</b><span>${openWords(cur)}</span></div></div><div class="r3k"><a class="b go" ${launchAttrs({ course: cur.course, hole: openHole(cur), mode: 'round' })}>${midOf(cur) ? 'Resume ' + midWords(midOf(cur)) : `To the ${ord(openHole(cur))} tee`}</a><button class="b hold" type="button" id="r3End"><span class="hl">Hold to end it and play ${esc(shortCourse(id))}</span></button></div><p class="r3o">${endWords(cur)}</p>`, { back: () => courOne(id), from: '#r3Cour' });
const H = $('r3End'); holder(H, HOLD_END, () => { if (!H.isConnected || !$('dOpen').open) return; endCard(openCard()); prof.course = id; delete prof.pick; saveProf(); sfx('ui_confirm'); H.classList.add('done'); LR.go(id, 1, 'round', { fresh: true, grow: growLaunch(id) }); });
}
function r3Tap(e) { const q = c => e.target.closest(c); let t; if ((t = q('[data-r3c]'))) { sfx('ui_select'); courOne(t.dataset.r3c); } else if ((t = q('[data-r3b]'))) { sfx('ui_select'); r3Board(t.dataset.r3b); } else if ((t = q('[data-r3p]'))) { sfx('ui_select'); r3Ask(t.dataset.r3p); } else return false; return true; }
const r3Sync = () => { if (RECORD2 && view === 'results' && $('dOpen').open && S2.sheet === 'cone') { const at = document.activeElement && document.activeElement.id; courOne(R3.course); if (at && $(at)) $(at).focus({ preventScroll: true }); } };
const choiceOf = k => { const it = L.item(k); return it && it.choices.find(c => c.v === LK()[k]); };
const presetOf = () => L.PRESETS.find(p => Object.entries(p.look).every(([k, v]) => LK()[k] === v));
const lk = { tab: 'looks', pose: 'stand', ang: 0, undo: [], note: '', zoom: 0, who: 'me', next: null };
const LK = () => (lk.who === 'me' ? look : draftOf(lk.who).look);
function headAt(pose, lk0, Fv) {
const o = L.build(lk0), bh = (o.build && o.build.h) || 1, hd = pose.head, z = o.lefty ? -hd[2] : hd[2];
Fv = mirF(o, Fv); const n = Math.hypot(Fv[0], Fv[1]) || 1, f0 = Fv[0] / n, f1 = Fv[1] / n;
return [30 + (-hd[0] * f1 + z * f0), 53 - hd[1] * bh + (-hd[0] * f0 - z * f1) * 0.55];
}
const faceTab = () => (L.CATS.find(c => c.id === lk.tab) || {}).frame === 'head';
function zoomTo() {
const to = faceTab() ? 1 : 0, from = lk.zoom; cancelAnimationFrame(lk.zf);
if (from === to) return preview();
if (reduceMq.matches) { lk.zoom = to; return preview(); }
const t0 = performance.now(), step = t => { const u = Math.min(1, (t - t0) / 200); lk.zoom = from + (to - from) * (u * (2 - u)); preview(); if (u < 1) lk.zf = requestAnimationFrame(step); };
lk.zf = requestAnimationFrame(step);
}
const ANGS = [1.25, 0.45, -0.35, -1.2, -1.9, 3.6, 2.8, 2.05];
const POSES = { stand: () => R.poses.watch, address: () => R.swing('back', 0), top: () => R.swing('back', 1), finish: () => R.swing('thru', 1, 1) };
const isLocked = u => !!u && !owned.has(u);
const lockLine = u => { const x = L.UNLOCKS.find(q => q.id === u); return `${x ? x.label : 'This'} is won on the course: ${(HOW[u] || (x && x.suggest) || 'keep playing').replace(/^./, c => c.toLowerCase())}.`; };
function preview() {
const c = $('pvCv'), x = c.getContext('2d'), w = c.width, h = c.height, im = x.createImageData(w, h);
for (let y = 0; y < h; y++) for (let xx = 0; xx < w; xx++) { const n = (xx * 7 + y * 13) % 5, m = (xx * 3 + y * 5) % 7, k = (y * w + xx) * 4; im.data[k] = 86 + n * 2; im.data[k + 1] = 118 + m * 2; im.data[k + 2] = 58; im.data[k + 3] = 255; }
x.putImageData(im, 0, 0);
const a = ANGS[lk.ang], F = [Math.cos(a), -Math.sin(a)], pose = POSES[lk.pose](), s = golfer(pose, LK(), F, FEET);
const z = lk.zoom, k = 1 + 3 * z, hd = headAt(pose, LK(), F), P = [36 - s.ax + hd[0], h - 8 - s.ay + hd[1] - 1];
x.imageSmoothingEnabled = false;
x.setTransform(k, 0, 0, k, (P[0] + (w / 2 - P[0]) * z) - k * P[0], (P[1] + (h / 2 + 2 - P[1]) * z) - k * P[1]);
shadow(x, s, 36, h - 8); body(x, s, 36, h - 8);
x.setTransform(1, 0, 0, 1, 0, 0);
for (const b of document.querySelectorAll('[data-pose]')) b.setAttribute('aria-pressed', String(b.dataset.pose === lk.pose));
}
function setLook(next, o = {}) {
const was = LK(), n = L.clean(next); if (JSON.stringify(n) === JSON.stringify(was)) return;
const renamed = n.name !== was.name;
if (!o.noUndo) { lk.undo.push(JSON.stringify(was)); if (lk.undo.length > 40) lk.undo.shift(); }
if (lk.who === 'me') { look = n; store.set(KEYS.look, look); }
else { const d = draftOf(lk.who); d.look = n; d.name = n.name; d.hand = n.hand === 'left' ? 'left' : 'right'; if (CAR[lk.who]) { CAR[lk.who] = JSON.parse(JSON.stringify(d)); saveCar(); } }
lk.note = '';
gCache.clear(); if (!LOOK2) preview(); hud(); redraw();
if (coatOf(n) && !coatOf(was)) { if (lk.who === 'me') { prof.topWas = was.shirt; saveProf(); } else lk.top = was.shirt; }
if (LOOK2) { l2Halt(); l2.pi = 0; l2Stage(); if (o.panel !== false) { l2Slots(); l2Panel(); } $('l2Undo').disabled = !lk.undo.length; }
else if (o.panel !== false) panel();
$('lkUndo').disabled = !lk.undo.length;
$('lkSaved').textContent = 'Saved';
if (o.snd !== false) sfx(o.snd || 'ui_select');
if (renamed && lk.who === 'me') syncBoard();
}
function tile(canvas, label, on, fn, lock) {
const b = document.createElement('button'); b.type = 'button'; b.className = 'tile' + (lock ? ' locked' : ''); b.setAttribute('aria-pressed', String(on));
if (canvas) b.append(canvas); const s = document.createElement('span'); s.textContent = label; b.append(s);
if (lock) { b.insertAdjacentHTML('beforeend', LOCK.replace('class="i"', 'class="lk"')); b.setAttribute('aria-label', `${label}, locked. ${lockLine(lock)}`); }
b.onclick = lock ? () => { lk.note = lockLine(lock); panel(); sfx('ui_error'); } : fn; return b;
}
function panel() {
const cat = L.CATS.find(c => c.id === lk.tab), P = $('lkPanel'); P.replaceChildren();
if (lk.note) { const n = document.createElement('p'); n.className = 'lnote'; n.setAttribute('role', 'status'); n.textContent = lk.note; P.append(n); }
for (const it of cat.items) {
if (it.when && !it.when(LK())) continue;
const box = document.createElement('div'); box.className = 'it';
const h = document.createElement('h3'); h.textContent = it.label; box.append(h);
const row = document.createElement('div'); row.className = it.kind === 'colour' ? 'ch' : 'ch tiles';
if (it.kind === 'preset') {
const cur = presetOf();
for (const p of L.PRESETS) row.append(tile(crop(golfer(R.poses.watch, { ...LK(), ...p.look }, FRONT, FEET), 'full', 2), p.label, cur === p, () => setLook({ ...LK(), ...p.look }, { snd: 'ui_confirm' }), cur !== p && isLocked(p.unlock) ? p.unlock : null));
} else if (it.kind === 'text') {
h.remove(); row.className = 'namef';
const lab = document.createElement('label'); lab.htmlFor = 'lkName'; lab.textContent = 'Name';
const inp = document.createElement('input'); inp.id = 'lkName'; inp.maxLength = 18; inp.value = LK().name; inp.autocomplete = 'off'; inp.spellcheck = false;
inp.oninput = () => { $('lkSaved').textContent = 'Saving…'; clearTimeout(inp.t); inp.t = setTimeout(() => setLook({ ...LK(), name: inp.value }, { panel: false, snd: false }), 350); };
row.append(lab, plate(inp));
} else {
const c = choiceOf(it.key);
if (c) { const b = document.createElement('b'); b.textContent = c.label; h.append(b); }
for (const ch of it.choices) {
const on = LK()[it.key] === ch.v, lock = !on && isLocked(ch.unlock) ? ch.unlock : null;
if (it.kind === 'colour') {
const b = document.createElement('button'); b.type = 'button'; b.className = 'sw'; b.style.background = ch.hex || '#333';
b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', `${it.label}: ${ch.label}${lock ? ', locked' : ''}`); b.title = ch.label;
if (lock) { b.style.opacity = 0.35; b.onclick = () => { lk.note = lockLine(lock); panel(); sfx('ui_error'); }; } else b.onclick = () => setLook({ ...LK(), [it.key]: ch.v });
row.append(b);
} else row.append(tile(crop(golfer(l2Pose(ch.pose) || (POSES[it.pose] ? POSES[it.pose]() : R.poses.watch), { ...LK(), ...(it.thumb || {}), [it.key]: ch.v }, it.face || FRONT, FEET), cat.frame), ch.label, on, () => setLook({ ...LK(), [it.key]: ch.v }), lock));
}
}
box.append(row);
if (it.key === 'hand' && lk.who === 'me' && LR.current()) { const s = document.createElement('small'); s.className = 'lnote'; s.textContent = 'From your next round.'; box.append(s); }
P.append(box);
}
}
function tabs() { $('lkTabs').innerHTML = L.CATS.map(c => `<button class="b" role="tab" type="button" data-tab="${c.id}" aria-selected="${c.id === lk.tab}">${esc(c.label)}</button>`).join(''); catCue(); }
function catCue() { const el = $('lkTabs'), more = el.scrollWidth - el.clientWidth - el.scrollLeft > 4; el.classList.toggle('more', more); el.classList.toggle('less', el.scrollLeft > 4); }
$('lkTabs').addEventListener('scroll', catCue, { passive: true }); if (window.ResizeObserver) new ResizeObserver(catCue).observe($('lkTabs'));
function locker() {
const me = lk.who === 'me'; $('hLook').textContent = me ? 'Golfer' : lk.who === 'friend' ? 'Your friend' : 'Your rival';
$('lkDone').hidden = me && !making(); $('lkDone').textContent = me ? "That's my look" : "That's their look"; $('lkSp').textContent = me ? 'Looks only: nothing here changes a rating. Locked pieces are won on the course.' : 'You choose the look and the name. The game gives them a game of their own.';
owned = earned(); tabs(); panel(); lk.zoom = faceTab() ? 1 : 0; preview(); $('lkUndo').disabled = !lk.undo.length; }
function showTab() {
const pb = $('vLook').querySelector('.pb'), pv = pb.querySelector('.pv'), q = pb.getBoundingClientRect();
const pin = getComputedStyle(pv).display === 'contents' ? $('stage') : pv;
const v = pin.getBoundingClientRect(), tb = $('lkTabs').getBoundingClientRect(), over = getComputedStyle(pin).position === 'sticky' && v.left < tb.right && v.right > tb.left;
const top = over ? Math.max(q.top, v.bottom) : q.top;
const d = Math.min($('lkPanel').getBoundingClientRect().bottom + 20 - q.bottom, tb.top - top - 4);
if (d > 1) pb.scrollBy({ top: d, behavior: motionOn() ? 'smooth' : 'auto' });
}
$('lkTabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (!b) return; lk.tab = b.dataset.tab; lk.note = ''; tabs(); panel(); zoomTo(); sfx('ui_tick'); $('lkTabs').querySelector(`[data-tab="${lk.tab}"]`).focus({ preventScroll: true }); showTab(); });
document.querySelectorAll('[data-pose]').forEach(b => { b.onclick = () => { lk.pose = b.dataset.pose; preview(); sfx('ui_tick'); }; });
const turn = k => { lk.ang = (lk.ang + k + ANGS.length) % ANGS.length; preview(); sfx('ui_tick'); };
$('pvL').onclick = () => turn(1);
$('pvR').onclick = () => turn(-1);
{
const st = $('stage'); let x0 = null; ownDrag(st);
st.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; x0 = e.clientX; st.setPointerCapture(e.pointerId); });
st.addEventListener('pointermove', e => { if (x0 == null) return; const d = e.clientX - x0; if (Math.abs(d) >= 24) { turn(d > 0 ? -1 : 1); x0 = e.clientX; } });
const end = () => { x0 = null; }; st.addEventListener('pointerup', end); st.addEventListener('pointercancel', end);
}
$('lkDone').onclick = () => show('career');
$('lkShuffle').onclick = () => setLook(L.shuffle(LK(), Math.random, [...owned]), { snd: 'ui_confirm' });
$('lkUndo').onclick = () => { if (!lk.undo.length) return; setLook(JSON.parse(lk.undo.pop()), { noUndo: true, snd: 'ui_back' }); };
const LOOK2 = !/[?&]oldlook\b/.test(location.search);
const L2S = [['outfits', 'Outfits'], ['hat', 'Hat'], ['top', 'Top'], ['jacket', 'Jacket'], ['legs', 'Legs'], ['socks', 'Socks'], ['shoes', 'Shoes'], ['golfer', 'Golfer']];
const L2P = { tartan: 'legs', check: 'legs', patchwork: 'legs', clubtie: 'top', leaf: 'top', hickory: 'jacket', award: 'jacket', vest: 'jacket' };
const l2 = { slot: 'outfits', note: null, say: '', fresh: new Set(), run: 0, fr: null, pi: 0, show: null, bake: new Map(), G: null };
const coatOf = q => (q.shirt === 'rain' || q.shirt === 'jacket' ? q.shirt : null);
const jkOf = q => { const it = L.item('jacket'); return it && it.when(q) && q.jacket !== 'none' ? q.jacket : null; };
const legsBare = q => ['shorts', 'skirt', 'dress'].includes(q.legs);
const topWas = () => { const v = lk.who === 'me' ? prof.topWas : lk.top; return v && L.valid('shirt', v) && !coatOf({ shirt: v }) ? v : 'polo'; };
function l2Why(slot, q) {
if (slot === 'jacket' && !coatOf(q)) return q.legs === 'dress' ? 'Can\'t go over a dress.' : !['polo', 'tee'].includes(q.shirt) ? 'Needs a polo or a T-shirt.' : '';
if (slot === 'socks' && !legsBare(q) && q.legs !== 'plusfours') return 'Needs shorts or a skirt.';
return '';
}
const L2C = { top: [-26, 15], hat: [-35, 16], legs: [-13, 16], hands: [-24, 16], all: [-41, 44], swing: [-48, 51, 34], habit: [-38, 41, 28] };
const l2Pose = n => (G.React && G.React.poses[n === 'cheer' ? 'armsUp' : n]) || null;
function l2Row(q, k, head, cut, o = {}) {
const it = L.item(k); if (!it || (it.when && !it.when(q))) return null;
const ch = it.choices.filter(c => !(o.skip || []).includes(c.v)).map(c => ({ ...c, patch: { [k]: c.v, ...(o.patch || {}) }, on: o.none ? false : q[k] === c.v }));
return { k, head, cut, thumb: { ...(it.thumb || {}), ...(o.thumb || {}) }, pose: it.pose, colour: it.kind === 'colour', tiles: ch, small: o.small };
}
function l2Rows(slot, q) {
const coat = coatOf(q), bare = { hair: 'short', beard: 'none' }, r = [];
if (slot === 'outfits') { const cur = presetOf(); const mine = WRD2() ? WRD.list() : null, m = mine && WRD.on(q);
if (mine) r.push({ k: 'saved', head: 'Outfit', cut: 'all', thumb: {}, none: m ? '' : 'Not saved', act: m ? ['Edit', m] : ['Save', null], tiles: mine.map(o => ({ v: o.id, label: o.name, tags: [o.day, o.wx], patch: pickOwned(q, o.set), on: !!m && o.id === m.id })) });
r.push({ k: 'preset', head: mine ? 'Ready-made' : 'Outfit', cut: 'all', thumb: {}, none: mine ? '' : 'Your own', tiles: L.PRESETS.map(p => ({ v: p.v, label: p.label, unlock: p.unlock, patch: p.look, on: p === cur })) }); }
if (slot === 'hat') r.push(l2Row(q, 'hat', 'Style', 'hat'), l2Row(q, 'hatC', 'Color'), l2Row(q, 'hatC2', q.hat === 'pom' ? 'Pom' : 'Brim'), l2Row(q, 'eyes', 'Glasses', 'hat'));
if (slot === 'top') { r.push(l2Row(q, 'shirt', 'Style', 'top', { skip: ['rain', 'jacket'], none: coat, thumb: { ...bare, jacket: 'none' } }));
if (!coat) r.push(l2Row(q, 'top', 'Color'), l2Row(q, 'pattern', 'Pattern', 'top', { thumb: bare }), l2Row(q, 'top2', q.shirt === 'hoodie' ? 'Hood lining' : q.shirt === 'camp' ? 'Leaves' : 'Pattern color'));
r.push(l2Row(q, 'collar', 'Collar', 'top', { thumb: bare }), l2Row(q, 'tie', 'Tie', 'top', { thumb: bare })); if (!coat) r.push(l2Row(q, 'tuck', 'Worn', 'top', { thumb: bare })); }
if (slot === 'jacket' && !l2Why(slot, q)) { const it = L.item('jacket'), under = ['polo', 'tee'].includes(topWas()) ? topWas() : 'polo', off = coat ? { shirt: topWas() } : {}, sh = L.item('shirt').choices, on = coat || jkOf(q);
r.push({ k: 'jacket', head: 'Style', cut: 'top', thumb: bare, tiles: [{ v: 'none', label: 'None', patch: { jacket: 'none', ...off }, on: !on },
...(it && q.legs !== 'dress' ? it.choices.filter(c => c.v !== 'none').map(c => ({ ...c, patch: { jacket: c.v, ...(coat ? { shirt: under } : {}) }, on: on === c.v })) : []),
...['rain', 'jacket'].map(v => { const c = sh.find(x => x.v === v); return { ...c, patch: { shirt: v }, on: on === v }; })] });
r.push(coat ? l2Row(q, 'top', 'Color') : l2Row(q, 'jacketC', 'Color')); }
if (slot === 'legs') r.push(l2Row(q, 'legs', 'Style', 'legs'), l2Row(q, 'legsC', 'Color'), l2Row(q, 'fit', 'Fit', 'legs'), l2Row(q, 'skirtCut', 'Cut', 'legs'), l2Row(q, 'legsP', 'Pattern', 'legs'), l2Row(q, 'belt', 'Belt'));
if (slot === 'socks') r.push(l2Row(q, 'sockLen', 'Length', 'legs'), l2Row(q, 'sockC', 'Color'), l2Row(q, 'socksC', 'Color'));
if (slot === 'shoes') r.push(l2Row(q, 'shoeS', 'Style', 'legs'), l2Row(q, 'shoes', 'Color'), l2Row(q, 'glove', 'Glove', 'hands', { thumb: bare }));
if (slot === 'golfer') r.push({ k: 'name', name: true }, l2Row(q, 'skin', 'Skin'), l2Row(q, 'hair', 'Hair', 'hat'), l2Row(q, 'hairC', 'Hair color'), l2Row(q, 'beard', 'Facial hair', 'hat', { thumb: { hat: 'none' } }),
l2Row(q, 'build', 'Build', 'all'), l2Row(q, 'height', 'Height', 'all'), l2Row(q, 'figure', 'Figure', 'all'), l2Row(q, 'stance', 'Stance', 'all'), l2Row(q, 'hand', 'Swings', 'all'),
l2Row(q, 'swing', 'Swing style', 'swing'), l2Row(q, 'habit', 'Habits', 'habit'));
return r.filter(Boolean).map(x => { if (!x.tiles) return x; for (const t of x.tiles) t.lock = !t.on && isLocked(t.unlock) ? t.unlock : null;
const rank = t => (t.label === 'None' ? 0 : t.lock ? 2 : 1); x.tiles = x.tiles.map((t, i) => [t, i]).sort((a, b) => rank(a[0]) - rank(b[0]) || a[1] - b[1]).map(a => a[0]); return x; });
}
const L2B = { build: 'slim', height: 'average', figure: 'straight', stance: 'easy', hand: 'right', swing: 'classic', habit: 'classic' }, L2F = [Math.cos(1.2), -Math.sin(1.2)];
const l2At = p => (p.ankleL[2] < -5 ? [0, 0, -9] : FEET);
function l2Pic(q, row, t) {
const wide = L2C[row.cut][2], o = { ...q, ...L2B, ...(wide && L2SHOW ? { hand: q.hand } : {}), ...row.thumb, ...t.patch }, own = t.pose && l2Pose(t.pose), pose = row.pose === 'address' || row.pose === 'finish' ? row.pose : 'stand', key = L.key(o) + (own ? t.pose : pose), [y0, h] = L2C[row.cut], w = wide || (row.cut === 'all' ? 24 : row.cut === 'hat' ? 18 : 16), z = wide || row.cut === 'all' ? 2 : 3;
const c = document.createElement('canvas'); c.width = w; c.height = h; c.style.width = w * z + 'px'; c.style.height = h * z + 'px';
const draw = () => { let s = l2.bake.get(key); if (!s) { if (l2.bake.size > 400) l2.bake.clear(); const p = own || POSES[pose](); s = golfer(p, o, (L.item(row.k) || {}).face || L2F, l2At(p), true); l2.bake.set(key, s); } l2Ink(c, s, row, t, w, h, wide, y0); };
if (l2.bake.has(key)) draw(); else l2.todo.push([c, draw]);
return c;
}
function l2Ink(c, s, row, t, w, h, wide, y0) {
const x = c.getContext('2d');
let X = wide ? Math.round((w - 1 - s.box[0] - s.box[2]) / 2) : w / 2 - s.ax, Y = -y0 - s.ay;
if (row.cut === 'hat') {
const t = s.box[1], n = 9, W0 = s.img.width, d = s.img.getContext('2d').getImageData(0, t, W0, n).data; let l = W0, r = 0; for (let i = 0; i < W0 * n; i++) if (d[i * 4 + 3]) { l = Math.min(l, i % W0); r = Math.max(r, i % W0); }
X = r - l > w - 3 ? Math.round((w - 1 - l - r) / 2) : clamp(X, 1 - l, w - 2 - r); Y = Math.max(Y, 1 - t); }
x.drawImage(s.img, X, Y);
if (t.lock) { x.globalCompositeOperation = 'source-in'; x.fillStyle = '#52665a'; x.fillRect(0, 0, w, h); }
}
function l2Fill() {
const P = $('l2Rows'), r = P.getBoundingClientRect(), T = l2.todo, late = [];
for (const j of T) { const b = j[0].closest('.l2w').getBoundingClientRect(); if (b.bottom > r.top - 8 && b.top < r.bottom + 40) j[1](); else late.push(j); }
const go = () => { if (l2.todo !== T) return; const t0 = performance.now(); do { const j = late.shift(); if (j) j[1](); } while (late.length && performance.now() - t0 < 5); if (late.length) requestAnimationFrame(go); };
if (late.length) requestAnimationFrame(go);
}
const PADLK = '<svg class="l2k" viewBox="0 0 7 8" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" fill-rule="evenodd" d="M2 0h3v1h1v2h1v5H0V3h1V1h1zM2 1v2h3V1z"/><path fill="#16241c" d="M3 5h1v1H3z"/></svg>';
const wonBy = u => `${(HOW[u] || (L.UNLOCKS.find(x => x.id === u) || {}).suggest || 'Won on the course').replace(/\.$/, '')}.`;
const lockName = t => (t.unlock === 'hickory' || !L.UNLOCKS.find(x => x.id === t.unlock) || t.patch.hat ? t.label : L.UNLOCKS.find(x => x.id === t.unlock).label);
const l2New = () => (lk.who === 'me' ? [...owned].filter(u => !(prof.pzSeen || []).includes(u)) : []);
function l2Slots() {
const q = LK(), nu = new Set(l2New().map(u => L2P[u]));
$('l2Slots').innerHTML = L2S.map(([k, n]) => { const why = l2Why(k, q); return `<button class="l2t" type="button" role="tab" data-l2="${k}" aria-selected="${k === l2.slot}"${why ? ' aria-disabled="true"' : ''}${why ? ` aria-label="${n}. ${esc(why)}"` : nu.has(k) ? ` aria-label="${n}, new prize"` : ''}>${n}${nu.has(k) ? '<i></i>' : ''}</button>`; }).join('');
$('l2Say').innerHTML = esc(l2.say).replace('T-shirt', '<span class="nb">T-shirt</span>'); $('l2Say').hidden = !l2.say;
const o = l2.now && l2.say === l2.now.say && WRD2() ? WRD.list().find(x => x.id === l2.now.id) : null; $('l2Say').classList.toggle('two', !!o); if (!o) { l2.now = null; return; }
const b = document.createElement('button'); b.type = 'button'; b.className = 'b'; b.id = 'l2Now'; b.textContent = 'Wear it now'; b.onclick = () => { l2.say = ''; l2.tap = o.id; setLook({ ...LK(), ...pickOwned(LK(), o.set) }, { snd: 'ui_confirm' }); };
const t = document.createElement('span'); t.append(...$('l2Say').childNodes); $('l2Say').append(t, b);
}
const WRD = G.Wardrobe, WRD2 = () => !!(WRD && WRD.ON && lk.who === 'me' && !making());
const pickOwned = (q, set) => WRD.pick(WRD.dress(q, set, [...owned]));
const WXI = { clear: 'M4 0h1v1h-1zM1 1h1v1h-1zM7 1h1v1h-1zM3 2h3v1h1v3h-1v1h-3v-1h-1v-3h1zM0 4h1v1h-1zM8 4h1v1h-1zM1 7h1v1h-1zM7 7h1v1h-1zM4 8h1v1h-1z', overcast: 'M3 2h3v1h1v1h1v1h1v2h-9v-2h1v-1h1v-1h1z', haar: 'M1 1h6v1h-6zM0 3h9v1h-9zM2 5h7v1h-7zM0 7h6v1h-6z', rain: 'M3 0h3v1h1v1h1v1h1v1h-9v-1h1v-1h1v-1h1zM1 6h1v2h-1zM4 6h1v2h-1zM7 6h1v2h-1z', gale: 'M5 0h2v1h1v2h-1v1h-7v-1h7v-2h-2zM0 5h8v1h1v2h-1v1h-2v-1h2v-2h-8z' };
const wxI = w => `<svg class="wxi" viewBox="0 0 9 9" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="${WXI[w]}"/></svg>`, dayS = d => ({ practice: 'Prac', r1: 'Sat', final: 'Sun' })[d];
const outfitPic = (set, k = 2) => { const row = { k: 'preset', cut: 'all', thumb: {} }, c = l2Pic({ ...LK(), ...set }, row, { patch: {} }); const j = l2.todo.findIndex(t => t[0] === c); if (j >= 0) l2.todo.splice(j, 1)[0][1](); c.style.width = 24 * k + 'px'; c.style.height = 44 * k + 'px'; return c; };
const WXD = { clear: 'clear', overcast: 'overcast', haar: 'foggy', rain: 'wet', gale: 'windy' }, DAYD = { practice: 'practice rounds', r1: 'Saturdays', final: 'Sundays' };
function l2Home(o, kept) {
const back = l2.back && l2.back.id === o.id; if (!o.day && !o.wx) { if (!back) l2.back = { id: o.id, base: l2.base }; l2.base = { set: o.set, top: prof.topWas }; return; }
if (back) { l2.base = l2.back.base; l2.back = null; } else if (kept) return;
const n = L.clean({ ...LK(), ...l2.base.set }); if (JSON.stringify(n) === JSON.stringify(LK())) return;
const when = [WXD[o.wx], DAYD[o.day] || 'days'].filter(Boolean).join(' '); l2.say = WALKFIX ? `Saved for ${when}. It goes on by itself.` : `Saved for ${when}. Your usual look is back on.`; l2.now = WALKFIX ? { id: o.id, say: l2.say } : null; setLook(n, { snd: false }); if (coatOf(n) && prof.topWas !== l2.base.top) { prof.topWas = l2.base.top; saveProf(); }
}
const sf = { id: null, at: null, day: null, wx: null, ask: false };
function saveSheet(o) {
const d = $('dFit'), n = WRD.list(); sf.id = o ? o.id : null; sf.at = o ? o.id : null; sf.day = o ? o.day : null; sf.wx = o ? o.wx : null; sf.ask = false; if (!o && n.length >= WRD.MAX) sf.at = '';
$('ftH').textContent = o ? 'Edit outfit' : 'Save outfit'; $('ftPic').replaceChildren(outfitPic({})); const i = $('ftName'); i.value = o ? o.name : ''; i.placeholder = o ? o.name : `Outfit ${n.length + 1}`; if (!i.closest('.plate')) { const at = i.parentNode, ph = i.placeholder, w = plate(i); i.placeholder = ph; at.append(w); }
sheetDraw(); if (!d.open) { d.showModal(); $('ftH').focus({ preventScroll: true }); } sfx('ui_sheet_open');
}
function sheetDraw() {
const list = WRD.list(), chip = (g, v, t, on, x = '') => `<button class="b fc" type="button" data-${g}="${v}" aria-pressed="${on}">${x}${t}</button>`;
$('ftDay').innerHTML = chip('fd', '', 'Any', !sf.day) + WRD.DAYS.map(([v, t]) => chip('fd', v, t, sf.day === v)).join('');
$('ftWx').innerHTML = chip('fw', '', 'Any', !sf.wx) + WRD.WXS.map(([v, t]) => chip('fw', v, t, sf.wx === v, wxI(v))).join('');
const w = WRD.why(sf.day, sf.wx); $('ftWhy').textContent = w ? `Goes on by itself at the start of a round for ${w}.` : G.tapw('Goes on when you tap it.') + ' Pick a day or a weather and it goes on by itself.';
$('ftOver').hidden = !!sf.id || !list.length; const T = $('ftOverT'); T.replaceChildren(); if (!sf.id) for (const o of [...(list.length < WRD.MAX ? [null] : []), ...list]) { const b = document.createElement('button'); b.type = 'button'; b.className = 'fo'; b.dataset.fo = o ? o.id : ''; b.setAttribute('aria-pressed', String((sf.at || '') === (o ? o.id : '') && (o || sf.at === null) ? true : false)); b.setAttribute('aria-label', o ? `Replace ${o.name}` : 'A new outfit'); if (o) b.append(outfitPic(o.set, 1)); else b.textContent = 'New'; T.append(b); }
const over = !sf.id && list.find(o => o.id === sf.at), go = $('ftGo'); go.textContent = over ? `Replace ${over.name}` : 'Save'; go.disabled = !sf.id && sf.at === '';
{ const f = list.length >= WRD.MAX; $('ftNote').textContent = f ? 'All eight are used. Pick one to replace.' : 'Save as'; $('ftNote').classList.toggle('no', f); } $('ftDel').hidden = !sf.id; $('ftDel').textContent = sf.ask ? 'Yes, delete it' : 'Delete'; $('ftKeep').hidden = !sf.ask; go.hidden = sf.ask; $('ftDel').classList.toggle('no', sf.ask);
}
if ($('dFit') && WRD) {
$('dFit').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; const D = b.dataset;
if (D.fd !== undefined) { sf.day = D.fd || null; sheetDraw(); sfx('ui_tick'); } else if (D.fw !== undefined) { sf.wx = D.fw || null; sheetDraw(); sfx('ui_tick'); }
else if (D.fo !== undefined) { const o = WRD.list().find(x => x.id === D.fo); sf.at = o ? o.id : null; if (o) { sf.day = o.day; sf.wx = o.wx; $('ftName').value = o.name; } else $('ftName').value = ''; sheetDraw(); sfx('ui_tick'); }
else if (b.id === 'ftKeep') { sf.ask = false; sheetDraw(); sfx('ui_back'); }
else if (b.id === 'ftDel') { if (!sf.ask) { sf.ask = true; sheetDraw(); sfx('ui_tick'); return; } WRD.drop(sf.id); $('dFit').close(); l2Panel(true); sfx('ui_confirm'); }
else if (b.id === 'ftGo') { const was = WRD.list().find(x => x.id === sf.at); const own = sf.at && WRD.on({ ...LK(), ...l2.base.set }), kept = !!sf.at && ((sf.id && l2.tap === sf.id) || (!!own && own.id === sf.at)) , o = WRD.put({ id: sf.at || undefined, name: $('ftName').value.trim() || (was && was.name), day: sf.day, wx: sf.wx, look: LK() }); if (!o) return; $('dFit').close(); if (kept && !sf.id) l2.base = { set: o.set, top: prof.topWas }; l2Home(o, kept); l2Panel(true); sfx('ui_confirm'); } });
}
const L2LINE = { swing: 'Looks only, never the shot.', habit: 'Cheers and groans, looks only.' };
function l2Panel(top) {
const P = $('l2Rows'), at = top ? 0 : P.scrollTop, q = LK(), a = document.activeElement, was = a && P.contains(a) ? a.dataset.t : null, why = l2Why(l2.slot, q); P.replaceChildren(); l2.todo = [];
if (why) { const p = document.createElement('p'); p.className = 'l2m'; p.textContent = why; P.append(p); }
for (const row of l2Rows(l2.slot, q)) {
const box = document.createElement('div'); box.className = 'l2w'; box.dataset.row = row.k;
if (row.name) { const f = document.createElement('div'); f.className = 'namef'; f.innerHTML = '<label for="l2Name" class="vh">Name</label>'; const i = document.createElement('input'); i.id = 'l2Name'; i.maxLength = 18; i.value = q.name; i.autocomplete = 'off'; i.spellcheck = false;
const put = () => { l2.flush = null; clearTimeout(i.t); setLook({ ...LK(), name: i.value }, { panel: false, snd: false }); }; i.oninput = () => { clearTimeout(i.t); l2.flush = put; i.t = setTimeout(put, 350); }; f.append(plate(i)); box.append(f); P.append(box); continue; }
const on = row.tiles.find(t => t.on), h = document.createElement('h3'), g = document.createElement('div'); h.innerHTML = `${row.head} ${on || row.none ? `<b>${esc(on ? on.label : row.none)}</b>` : ''}`; g.className = row.colour ? 'l2o' : 'l2p' + (row.cut === 'all' ? ' tall' : L2C[row.cut][2] ? ' act' : ''); box.append(h, g);
if (row.act) { const w = document.createElement('div'), b = document.createElement('button'); w.className = 'l2q'; b.type = 'button'; b.className = 'b'; b.id = 'l2Save'; b.textContent = row.act[0]; b.setAttribute('aria-label', row.act[1] ? `Edit ${row.act[1].name}` : 'Save this outfit'); b.onclick = () => saveSheet(row.act[1]); h.replaceWith(w); w.append(h, b); g.hidden = !row.tiles.length; if (!row.tiles.length) { const p = document.createElement('p'); p.className = 'l2m l2h'; p.textContent = 'Save one for rain or for Sunday.'; w.after(p); } }
for (const t of row.tiles) {
const b = document.createElement('button'); b.type = 'button'; b.dataset.t = row.k + ':' + t.v; b.setAttribute('aria-pressed', String(!!t.on)); b.setAttribute('aria-label', t.lock ? `${lockName(t)}, locked. ${wonBy(t.lock)}` : `${row.head}: ${t.label}`);
if (row.colour) b.innerHTML = `<i style="background:${t.hex || '#333'}"></i>`;
else if (t.label === 'None' && row.k !== 'preset') b.innerHTML = '<span>None</span>'; else { b.append(l2Pic(q, row, t)); if (L2C[row.cut][2]) { const s = document.createElement('span'); s.textContent = t.label; b.append(s); } }
if (t.tags && (t.tags[0] || t.tags[1])) b.insertAdjacentHTML('beforeend', `<span class="tg">${t.tags[0] ? dayS(t.tags[0]) : ''}${t.tags[1] ? wxI(t.tags[1]) : ''}</span>`);
if (t.lock) { b.insertAdjacentHTML('beforeend', PADLK); if (l2.note === b.dataset.t) b.classList.add('ask'); } else if (l2.fresh.has(t.unlock)) b.insertAdjacentHTML('beforeend', '<em></em>');
b.onclick = t.lock ? () => { l2.note = l2.note === b.dataset.t ? null : b.dataset.t; l2.say = ''; l2Slots(); l2Panel(); l2See(); sfx('ui_tick'); }
: () => { const shut = l2.note || l2.say; l2.note = null; l2.say = ''; if (t.on) { if (shut) { l2Slots(); l2Panel(); } if (L2PLAY[row.k]) { sfx('ui_tick'); L2PLAY[row.k](); } return; } if (row.k === 'saved') l2.tap = t.v; setLook({ ...LK(), ...t.patch }, { snd: row.k === 'preset' || row.k === 'saved' ? 'ui_confirm' : 'ui_select' }); if (L2PLAY[row.k]) L2PLAY[row.k](); };
g.append(b);
}
const ask = row.tiles.find(t => t.lock && l2.note === row.k + ':' + t.v); if (ask) { const p = document.createElement('p'); p.className = 'l2n'; p.setAttribute('role', 'status'); p.innerHTML = `<b>${esc(lockName(ask))}</b> ${esc(wonBy(ask.lock))}`; box.append(p); }
if (L2SHOW && L2LINE[row.k]) { const p = document.createElement('p'); p.className = 'l2n mute'; p.textContent = L2LINE[row.k]; box.append(p); }
if (row.k === 'hand' && lk.who === 'me' && LR.current()) { const p = document.createElement('p'); p.className = 'l2n mute'; p.textContent = 'From your next round.'; box.append(p); }
P.append(box);
}
P.scrollTop = at; l2Fill(); if (was) { const b = [...P.querySelectorAll('[data-t]')].find(x => x.dataset.t === was); if (b) b.focus({ preventScroll: true }); }
l2Cue();
}
function l2See() { const n = $('l2Rows').querySelector('.l2n:not(.mute)'); if (!n) return; const P = $('l2Rows').getBoundingClientRect(), r = n.getBoundingClientRect(), d = r.bottom + 22 - P.bottom; if (d > 0) $('l2Rows').scrollTop += d; l2Cue(); }
function l2Cue() { const P = $('l2Rows'); P.classList.toggle('more', P.scrollHeight - P.clientHeight - P.scrollTop > 4); }
function l2Stage(pose, sh) {
const st = $('l2St'), W = st.clientWidth, H = st.clientHeight; if (!W || !H) return;
const q = LK(), K = clamp(Math.floor(Math.min(W / (WIDE() ? 62 : 20), H / 50)), 2, WIDE() ? 9 : 6), FY = Math.max(Math.round(H - 5 * K - Math.max(0, H - 50 * K) / 4), Math.min(47 * K, H - 3 * K)), cx = Math.round(W / 2);
const f = sh && sh.fit, k = f || (L2SHOW && l2.slot === 'golfer') ? Math.min(K, (W - 4) / L2WIDE) : K, fy = FY;
const a = sh ? sh.a : ANGS[lk.ang], F = [Math.cos(a), -Math.sin(a)], dx = f ? l2Aside(f, W, k) : 0, c = $('l2Cv'), x = c.getContext('2d'), p = pose || POSES.stand(), s = (sh && sh.pics.get(sh.key)) || golfer(p, q, F, l2At(p), true, sh && sh.as), hk = K / 2;
if (sh) sh.pics.set(sh.key, s);
l2.G = { k, fy, cx, W, H, box: s.box, ax: s.ax, ay: s.ay };
if (L2SHOW) st.style.overflow = 'hidden'; c.width = 60; c.height = 60; x.imageSmoothingEnabled = false; x.fillStyle = 'rgba(8,13,10,.5)'; x.fillRect(s.ax - 7, s.ay + 1, 15, 1); x.fillRect(s.ax - 9, s.ay + 2, 19, 1); x.fillRect(s.ax - 7, s.ay + 3, 15, 1); x.drawImage(s.img, 0, 0);
c.style.width = c.style.height = 60 * k + 'px'; c.style.left = Math.round(cx + dx - s.ax * k - k / 2) + 'px'; c.style.top = fy - s.ay * k + 'px';
st.style.backgroundSize = `${128 * hk}px ${320 * hk}px`; st.style.backgroundPosition = `${Math.round(cx - 64 * hk)}px ${Math.round(FY + 3 * K - 200 * hk)}px`;
const z = $('l2Zm'), face = l2.slot === 'hat' || l2.slot === 'golfer', feet = l2.slot === 'socks' || l2.slot === 'shoes'; z.hidden = !!pose || !(face || feet) || fy - 43 * k < 13 * (K + 1) + 18;
if (!z.hidden) { const zk = K + 1, w = Math.floor((W - 12) / zk), h = fy - 43 * k < 15 * zk + 18 ? 13 : 15, y = z.getContext('2d'), hd = face ? headAt(POSES.stand(), q, F) : null; z.width = w; z.height = h; z.style.width = w * zk + 'px'; z.style.height = h * zk + 'px';
y.imageSmoothingEnabled = false; y.fillStyle = '#14241b'; y.fillRect(0, 0, w, h);
if (!hd) y.drawImage(s.img, Math.round((w - 1) / 2 - s.ax), h - 1 - (s.ay + 3));
else {
const t = s.box[1], n = Math.max(1, Math.round(hd[1]) + 3 - t), d = s.img.getContext('2d').getImageData(0, t, s.img.width, n).data, W0 = s.img.width; let l = W0, r = 0; for (let i = 0; i < W0 * n; i++) if (d[i * 4 + 3]) { l = Math.min(l, i % W0); r = Math.max(r, i % W0); }
const X = Math.round((w - 1) / 2 - hd[0]); y.drawImage(s.img, r - l > w - 3 ? Math.round((w - 1 - l - r) / 2) : clamp(X, 1 - l, w - 2 - r), Math.max(Math.round(h / 2 - hd[1]), 1 - t)); } }
}
const l2Halt = () => { cancelAnimationFrame(l2.fr); l2.run = 0; l2.show = null; };
const L2SW = { classic: [2.4, 14, 9, 14, 9], compact: [3.2, 15, 10, 15, 8], flowing: [2.6, 15, 10, 15, 10], upright: [2.4, 15, 9, 14, 9], held: [2.2, 12, 22, 12, 10] };
const L2WIDE = 26;
const l2Aside = (f, W, k) => { const m = (W - 4) / 2, lo = (f[2] + 0.5) * k - m, hi = m - (f[3] + 0.5) * k; return lo > hi ? (lo + hi) / 2 : clamp((f[0] - f[1]) * k / 2, lo, hi); };
const l2Style = () => L2SW[LK().swing] || L2SW.classic, L2SHOW = !/[?&]swingshow=0(?!\d)/.test(location.search);
const L2CK = { addr: 220, run: 400, fill: 1050, down: 420, thru: 600, hold: 880 }, L2ONE = Object.values(L2CK).reduce((a, b) => a + b);
function l2Beat(t) {
const K = L2CK, q = v => Math.round(v * 40) / 40; if ((t -= K.addr) < 0) return ['back', 0]; if (t < K.run) return ['back', q(0.08 * t / K.run)];
if ((t -= K.run) < K.fill) { const a = 40 + 90 * t / K.fill; return ['back', q(0.08 + 0.92 * (a <= 83 ? (a - 40) / 86 : 1 - 0.5 * Math.pow(1 - (a - 83) / 47, 1.6)))]; }
if ((t -= K.fill) < K.down) return ['down', q(t / K.down)]; if ((t -= K.down) < K.thru) return ['thru', q(t / K.thru)]; return t - K.thru < K.hold ? ['thru', 1] : null;
}
const l2Fit = () => { const q = LK(), m = l2Style(); return { a: m[0], fit: q.hand === 'left' ? [m[2] + 1, m[1] - 1, m[4] + 1, m[3] - 1] : m.slice(1), pics: new Map() }; };
function l2Show(once) {
l2Halt(); if (!L2SHOW || !motionOn()) return;
const q = LK(), one = L2ONE, all = one + 1200 - L2CK.addr, run = l2.run = performance.now(); l2.show = l2Fit(); let last = '';
const home = k => { const p = R.lerpPose(R.swing('thru', 1, 1, q.swing), R.swing('back', 0, 1, q.swing), k * k * (3 - 2 * k)); return Object.defineProperty(p, 'swinging', { value: 1 }); };
const step = now => { if (l2.run !== run || view !== 'locker') return; const el = Math.max(0, now - run); if (once && el >= one) { l2Halt(); l2Stage(); return; } const t = el % all, f = l2Beat(t) || (t < one + 300 ? ['home', Math.ceil(6 * (t - one) / 300) / 6] : ['back', 0]), key = String(f);
if (key !== last) { last = l2.show.key = key; l2Stage(f[0] === 'home' ? home(f[1]) : R.swing(f[0], f[1], 1), l2.show); } l2.fr = requestAnimationFrame(step); };
l2.fr = requestAnimationFrame(step);
}
const L2HAB = L2SHOW && !/[?&]habitshow=0(?!\d)/.test(location.search);
const l2Anim = () => l2.anim || (l2.anim = new Promise((yes, no) => { if (G.Anim) return yes(); const s = document.createElement('script'); s.src = VQ('engine/anim.js'); s.onload = yes; s.onerror = () => { s.remove(); no(); }; document.head.append(s); })
.then(() => G.React.register(G.Anim)).catch(() => { l2.anim = null; return false; }));
function l2Acts(h) {
const A = G.React, seq = k => G.Anim.seq[A.own(k, h)], w = [].concat((A.waits(h) || A.IDLES.golfer)[0]), rest = ms => [[null, ms / 1000]];
return [...rest(250), ...seq('birdie'), ...rest(550), ...seq('groan'), ...rest(550), ...Array.from({ length: Math.ceil(1.6 / (w.length > 1 ? 0.38 : 1.6)) }, (_, i) => [w[i % w.length], w.length > 1 ? 0.38 : 1.6])];
}
const L2HR = { classic: [[12, 11, 12, 11], [12, 11, 12, 11]], showman: [[12, 12, 12, 12], [13, 12, 13, 12]], quiet: [[8, 8, 8, 8], [8, 8, 8, 8]], fiery: [[12, 12, 12, 12], [12, 12, 12, 12]], cool: [[17, 11, 10, 11], [10, 21, 10, 11]], joker: [[13, 12, 12, 12], [12, 15, 12, 12]], oldschool: [[10, 8, 10, 8], [8, 13, 8, 11]] };
function l2Act() {
l2Halt(); if (!L2HAB || !motionOn()) return;
const q = LK(), run = l2.run = performance.now(), sh = l2.show = { a: ANGS[0], fit: (L2HR[q.habit] || L2HR.cool)[q.hand === 'left' ? 1 : 0], pics: new Map() };
l2Anim().then(ok => { if (l2.run !== run) return; if (!ok) { l2Halt(); return; }
const T = l2Acts(q.habit), t0 = performance.now(); let last = -1;
const step = now => { if (l2.run !== run || view !== 'locker') return; let t = Math.max(0, now - t0) / 1000, i = 0; while (i < T.length && t >= T[i][1]) t -= T[i++][1];
if (i >= T.length) { l2Halt(); l2Stage(); return; }
if (i !== last) { last = i; const n = T[i][0]; sh.as = n; sh.key = n || 'stand'; l2Stage(n ? G.Anim.poses[n] : POSES.stand(), sh); } l2.fr = requestAnimationFrame(step); };
l2.fr = requestAnimationFrame(step); });
}
const L2PLAY = { swing: l2Show, habit: l2Act };
function l2Swing() {
const still = !motionOn(); sfx('ui_tick');
if (still) { l2.pi = (l2.pi + 1) % 4; l2Stage(l2.pi ? POSES[['stand', 'address', 'top', 'finish'][l2.pi]]() : null, l2.pi && L2SHOW ? { ...l2Fit(), key: l2.pi } : undefined); return; }
if (L2SHOW) { l2Show(true); return; }
l2Halt(); const run = l2.run = performance.now(); let last = '';
const at = t => (t < 220 ? ['back', 0] : t < 900 ? ['back', Math.round(12 * (t - 220) / 680) / 12] : t < 980 ? ['back', 1] : t < 1140 ? ['down', Math.round(5 * (t - 980) / 160) / 5] : t < 1620 ? ['thru', Math.round(10 * (t - 1140) / 480) / 10] : t < 2500 ? ['thru', 1] : null);
const step = now => { if (l2.run !== run || view !== 'locker') return; const f = at(now - run), key = String(f); if (key !== last) { last = key; l2Stage(f ? R.swing(f[0], f[1], 1) : null); } if (f) l2.fr = requestAnimationFrame(step); else l2.run = 0; };
l2.fr = requestAnimationFrame(step);
}
function l2Turn(d) { l2Halt(); l2.pi = 0; lk.ang = (lk.ang + d + ANGS.length) % ANGS.length; prof.lkAng = lk.ang; clearTimeout(l2.st); l2.st = setTimeout(saveProf, 400); l2Stage(); sfx('ui_tick'); }
function l2Open(slot, snd) {
const why = l2Why(slot, LK()); l2.note = null; if (why) { l2.say = l2.say === why ? '' : why; l2Slots(); l2Panel(); if (snd) sfx('ui_tick'); return; }
l2.say = ''; l2.slot = slot; if (L2HAB && slot === 'golfer') l2Anim(); const nu = l2New().filter(u => L2P[u] === slot); l2.fresh = new Set(nu); if (nu.length) { prof.pzSeen = [...(prof.pzSeen || []), ...nu]; saveProf(); }
l2Slots(); l2Panel(true); l2Hue(); l2Halt(); l2Stage(); if (snd) sfx('ui_tick');
}
function l2Hue() {
const P = $('l2Rows'), b = P.querySelector('.l2o [aria-pressed=true]'); if (!b) return; const d = b.getBoundingClientRect().bottom + 24 - P.getBoundingClientRect().bottom; if (d > 0) { P.scrollTop += d; l2Cue(); }
}
function look2() {
const me = lk.who === 'me', V = $('vLook'), made = !me || !!making(); V.classList.add('l2'); V.classList.toggle('making', made); game.classList.toggle('l2make', made);
$('hLook').textContent = me ? 'Golfer' : lk.who === 'friend' ? 'Your friend' : 'Your rival';
owned = earned(); if (me && Number.isInteger(prof.lkAng) && ANGS[prof.lkAng] !== undefined) lk.ang = prof.lkAng;
$('l2Done').hidden = !made; $('l2Done').textContent = me ? "That's my look" : "That's their look"; $('l2Undo').disabled = !lk.undo.length;
if (made && l2.who !== lk.who) l2.slot = 'outfits'; l2.who = lk.who; if (!l2.base) { l2.base = { set: WRD ? WRD.pick(LK()) : {}, top: prof.topWas }; l2.back = l2.tap = null; } l2.say = ''; l2.note = null; if (l2Why(l2.slot, LK())) l2.slot = 'outfits'; l2Open(l2.slot);
}
if (LOOK2) {
$('l2Slots').addEventListener('click', e => { const b = e.target.closest('[data-l2]'); if (b) { const k = b.dataset.l2; l2Open(k, true); $('l2Slots').querySelector(`[data-l2="${k}"]`).focus({ preventScroll: true }); } });
$('l2Rows').addEventListener('scroll', l2Cue, { passive: true });
$('l2L').onclick = () => l2Turn(1); $('l2R').onclick = () => l2Turn(-1); $('l2Undo').onclick = () => $('lkUndo').onclick(); $('l2Shuf').onclick = () => { l2.note = null; l2.say = ''; $('lkShuffle').onclick(); }; $('l2Done').onclick = () => show('career');
const st = $('l2St'); st.setAttribute('aria-label', G.tapw(st.getAttribute('aria-label'))); let x0 = null, moved = false; ownDrag(st);
st.addEventListener('pointerdown', e => { x0 = e.clientX; moved = false; st.setPointerCapture(e.pointerId); });
st.addEventListener('pointermove', e => { if (x0 == null) return; const d = e.clientX - x0; if (Math.abs(d) >= 24) { moved = true; l2Turn(d > 0 ? -1 : 1); x0 = e.clientX; } });
st.addEventListener('pointerup', () => { if (x0 != null && !moved) l2Swing(); x0 = null; }); st.addEventListener('pointercancel', () => { x0 = null; });
st.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); l2Swing(); } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); l2Turn(e.key === 'ArrowLeft' ? 1 : -1); } });
document.addEventListener('click', e => { if (l2.show && !e.target.closest('#l2St')) { l2Halt(); l2Stage(); } }, true);
if (window.ResizeObserver) new ResizeObserver(() => { if (view === 'locker') { if (!l2.show) l2Stage(); l2Cue(); } }).observe(st);
}
const SKLINE = { power: 'Every club goes a little further', accuracy: 'Full shots stay nearer your line', control: 'Fewer full shots long or short', short: 'Chips and sand shots stop closer', putting: 'A bigger target on every putt', tempo: 'A wider gold zone on the swing' };
const SKILLS2 = !/[?&]oldskills\b/.test(location.search);
const windowK = t => Math.pow(2, (TS.internal(t, 'window') - 50) / 50);
function effect(k, t) {
const r = TS.mine ? TS.mine(t, k) : TS.internal(t, k);
if (k === 'power') { const p = Math.round((r - 50) * 3) / 10; return p ? `${p > 0 ? '+' : ''}${p}% carry on every club against the tour average` : 'Tour-average carry on every club'; }
if (k === 'putting') return `MAKE ${Math.round(make8(t))}% from 8 ft`;
if (k === 'tempo') { const w = windowK(t); return Math.abs(w - 1) < 0.005 ? 'A tour-average impact window' : `Impact window ${Math.round(Math.abs(w - 1) * 100)}% ${w > 1 ? 'wider' : 'narrower'} than the tour average`; }
const s = Math.pow(2, (50 - r) / 30); return Math.abs(s - 1) < 0.005 ? 'Tour-average spread' : `Spread ${Math.round(Math.abs(1 - s) * 100)}% ${s < 1 ? 'tighter' : 'wider'} than the tour average`;
}
const GW = G.Growth;
let GR = GW ? GW.load() : null;
if (GR && GW.clampRate && GW.clampRate(null, GR)) GW.save(GR);
const mk = { alloc: {}, traits: [], ask: false, note: '' };
const gr = { ask: null, note: '' };
const BUILDS = [
['Long hitter', { power: 12, tempo: 7, accuracy: 4, control: 0, short: 4, putting: 3 }],
['Ball-striker', { power: 4, accuracy: 9, control: 9, short: 2, putting: 2, tempo: 4 }],
['Touch player', { power: 1, accuracy: 1, control: 4, short: 11, putting: 11, tempo: 2 }],
['All-around', { power: 5, accuracy: 5, control: 5, short: 5, putting: 5, tempo: 5 }],
];
const fmtN = n => Math.round(n).toLocaleString('en-US');
const barW = v => Math.round(((clamp(v, TS.MIN, TS.MAX) - TS.MIN) / (TS.MAX - TS.MIN)) * 100);
const TRAITSAY = {
closer: ['Calmer on the last three holes and in a playoff.', 'Shakier on the first three holes.'],
frontrunner: ['Calmer when you lead or share the lead.', "Shakier when you're 4 or more back."],
softhands: ['Calmer on every chip and putt.', 'Shakier full swings in rain or strong wind.'],
weatherproof: ['Calmer in rain, fog or strong wind.', 'Shakier on still days.'],
perfectionist: ['Calmer with each fairway and green you hit.', 'Shakier with each green you miss.'],
grinder: ['Bad holes shake you half as much.', 'Birdies lift you half as much.'],
streaky: ['Birdies lift you half as much again.', 'Bad holes shake you half as much again.'],
bighitter: ['No nerves on tee shots and long approaches.', 'Shakier on short putts under pressure.'],
bigstage: ["Calmer on Sunday's back nine and in playoffs.", "Shakier on Saturday's front nine and in practice."],
shortmemory: ['Bad holes fade twice as fast.', 'So do good ones.'],
};
const traitList = () => GW.traits().map(t => (SKILLS2 && TRAITSAY[t.id] ? { ...t, good: TRAITSAY[t.id][0], bad: TRAITSAY[t.id][1] } : t));
const traitOf = id => traitList().find(t => t.id === id) || { id, name: id, good: '', bad: '' };
const traitIco = id => (window.G && G.Icons && G.Icons.trait ? ico('t' + id, G.Icons.trait(id)) : '');
const bagId = () => (macFirst() ? 'mentor' : prof.caddie);
const rested = () => !!GW && GW.early((carNow() || {}).early, SEASON);
const growLaunch = (course, early) => {
const g = GR && GW ? GW.forLaunch(GR, bagId(), rate, { course, cards: cards(), early }) : null, bag = g && GE ? gearBag() : [];
if (!bag.length) return g;
const L = GE.forLaunch(GW, rate, gearHelp(early), bag), mean = (L.puttLine + L.puttPace) / 2;
return { ...g, add: [L.power, L.accuracy, L.control, L.short, mean, L.tempo], putt: [L.puttLine - mean, L.puttPace - mean], gear: bag };
};
const seasonN = () => { const s = SN.load(); return s ? (s.done ? s.n + 1 : s.n) : SN.past().length + 1; };
const snd = id => { if (live() && GA.growth) GA.growth(id); };
function growSync() {
if (!GR) return null;
if (SN.load()) seasonSync();
const r = GW.sync(GR, rate, { cards: cards(), season: SN.load(), caddie: prof.caddie });
if (r.changed) { GW.save(GR); store.set(KEYS.player, rate); }
return r;
}
function player() { $('vPlayer').classList.remove('t2'); if (!GR) makeGolfer(); else if (traitsDue()) pickTraits(); else train(); }
function pcard(ovr, extra) {
return `<div class="pcard"><span id="pcFig"></span><div><b>${esc(fullName())}</b><small>Overall rating</small></div><span class="big">${ovr}</span>${extra}</div>`;
}
function drawFig() { const f = $('pcFig'); if (f) f.replaceChildren(crop(golfer(R.poses.watch, look, FRONT, FEET), 'full', 3)); }
function makeGolfer() {
if (!mk.proposed) {
let c = null; try { c = CAR; mk.proposed = true; } catch (e) { }
const rec = c && c.flash && c.flash.done === 'played' ? c.flash.rec : null;
if (rec && !mk.traits.length && !deferTraits()) {
const two = ((GW.suggest ? GW.suggest(rec) : CR.traitsFrom(rec)) || []).filter(t => t && GW.traits().some(x => x.id === t.id)).slice(0, 2);
if (two.length === 2 && !GW.clash(two[0].id, two[1].id)) { mk.traits = two.map(t => t.id); mk.why = two; }
}
}
const defer = deferTraits();
const v = k => GW.START + (mk.alloc[k] || 0), used = ATTRS.reduce((a, [k]) => a + (mk.alloc[k] || 0), 0), left = GW.POINTS - used;
const had = cards().length || store.get(KEYS.player) || SN.load();
$('grNote').textContent = 'Make your golfer';
$('grBody').innerHTML = `<div class="pgrid">${pcard(Math.round(ATTRS.reduce((a, [k]) => a + v(k), 0) / ATTRS.length), `<span class="left" aria-live="polite">${left} point${left === 1 ? '' : 's'} to place</span>`)}<div>` +
`<p class="secnote">Every skill starts at 60. ${defer ? `Place ${GW.POINTS} points, none above 75 (the tour average). Your two traits come after the Qualifier: two are suggested from how you play it.` : `Place ${GW.POINTS} points, none above 75 (the tour average), and pick two traits.`} From then on your golfer gets better by playing: signed cards earn XP, and XP trains your skills.${had ? ' Your look, name, cards and seasons stay as they are. Your ratings start again from here, and cards signed before today don\'t earn XP.' : ''}</p>` +
`<div class="builds" role="group" aria-label="Starting builds">${BUILDS.map(([n], i) => `<button class="b" type="button" data-build="${i}">${n}</button>`).join('')}</div>` +
`<div class="rt">${ATTRS.map(([k, n, what]) => `<div class="rr"><span class="nm">${n}</span><button class="b" type="button" data-mk="${k}" data-d="-1" aria-label="${n} down" ${v(k) <= GW.START ? 'disabled' : ''}>−</button>` +
`<b class="v ${v(k) > GW.START ? 'up' : ''}">${v(k)}</b><button class="b" type="button" data-mk="${k}" data-d="1" aria-label="${n} up" ${v(k) >= GW.START_MAX || left <= 0 ? 'disabled' : ''}>+</button>` +
`<i class="bar" aria-hidden="true"><i style="width:${barW(v(k))}%"></i></i><small>${what}. ${effect(k, v(k))}.</small></div>`).join('')}</div>` +
(defer ? '' : `<h3 class="sec">Two traits</h3><p class="secnote">Each has a strength and a flaw, and both are yours for good. XP can wear a flaw down, never away.</p>`) +
(mk.note ? `<p class="lnote" role="status">${esc(mk.note)}</p>` : '') +
(!defer && mk.why && mk.why.every(w => mk.traits.includes(w.id)) ? `<p class="secnote" id="mkWhy">From that evening at the municipal: ${mk.why.map(w => `<b>${esc(traitOf(w.id).name)}</b>. ${esc(w.why)}`).join(' ')} They are picked for you; change them if they are not you.</p>` : '') +
(defer ? '' : `<div class="trs" role="group" aria-label="Traits">${traitBtns()}</div>`) + `</div></div>`;
drawFig();
const err = GW.check(mk.alloc, defer ? [] : mk.traits, { defer });
const go = making() ? "That's my golfer" : 'Start career';
$('grBar').innerHTML = mk.ask ? `<span class="ask">Start ${esc(fullName())}'s career? ${defer ? 'From here your ratings rise by training, and your two traits come after the Qualifier.' : 'The traits are yours for good, and from here your ratings rise by training.'}</span><button class="b go" type="button" id="mkYes">Start career</button><button class="b" type="button" id="mkNo">Not yet</button>`
: `<span class="sp">${esc(err || 'Ready when you are.')}</span><button class="b go" type="button" id="mkGo"${err ? ' aria-disabled="true"' : ''}>${go}</button>`;
}
const traitBtns = () => traitList().map(t => [t, (mk.why || []).findIndex(w => w.id === t.id)]).sort((a, b) => (b[1] >= 0) - (a[1] >= 0) || a[1] - b[1]).map(([t]) => t).map(
t => `<button class="tr" type="button" data-tr="${t.id}" aria-pressed="${mk.traits.includes(t.id)}">${traitIco(t.id)}<span><b>${esc(t.name)}</b><span class="good">${esc(t.good)}</span><span class="bad">${esc(t.bad)}</span></span></button>`).join('');
function qualRec() {
const sd = r => r.season || r.sday || {}, q = cards().filter(r => sd(r).stop === 'q' && !r.quit).sort((a, b) => (a.finished || 0) - (b.finished || 0));
if (!q.length) return null;
const id = sd(q[q.length - 1]).id, two = q.filter(r => sd(r).id === id).slice(-2), B = { p: 'pure', g: 'gold', o: 'off' };
const rec = { v: 2, rounds: two.length === 1 ? 1 : 2, swings: [], putts: [], aim: { ms: 0, moves: 0, shots: 0 }, holes: [] };
two.forEach((r, i) => {
const rd = i + 1, k = r.qrec || {};
for (const x of k.sw || []) rec.swings.push({ rd, hole: x[0], top: x[1], tap: x[2], band: B[x[3]] || null });
for (const x of k.pu || []) rec.putts.push({ rd, hole: x[0], ft: x[1], pace: x[2], holed: !!x[3] });
if (Array.isArray(k.aim)) { rec.aim.ms += k.aim[0] || 0; rec.aim.moves += k.aim[1] || 0; rec.aim.shots += k.aim[2] || 0; }
for (const h of r.holes || []) rec.holes.push({ rd, no: h.no, par: h.par, s: h.s });
});
return rec;
}
function pickTraits() {
if (!mk.picked) {
mk.picked = true; mk.traits = []; mk.why = null; mk.note = ''; mk.ask = false;
const rec = qualRec(), two = ((rec && GW.suggest ? GW.suggest(rec) : null) || []).filter(t => t && GW.traits().some(x => x.id === t.id)).slice(0, 2);
if (two.length === 2 && !GW.clash(two[0].id, two[1].id)) { mk.traits = two.map(t => t.id); mk.why = two; }
}
$('grNote').textContent = 'Your two traits';
$('grBody').innerHTML = `<div class="pgrid">${pcard(avg(), '')}<div>` +
`<h3 class="sec">Two traits</h3><p class="secnote">The Qualifier is signed. Now choose the two traits you carry for good. Each has a strength and a flaw. XP can wear a flaw down, never away.</p>` +
(mk.note ? `<p class="lnote" role="status">${esc(mk.note)}</p>` : '') +
(mk.why && mk.why.every(w => mk.traits.includes(w.id)) ? `<p class="secnote" id="mkWhy">From your Qualifier: ${mk.why.map(w => `<b>${esc(traitOf(w.id).name)}</b>. ${esc(w.why)}`).join(' ')} They are picked for you; change them if they are not you.</p>` : '') +
`<div class="trs" role="group" aria-label="Traits">${traitBtns()}</div></div></div>`;
drawFig();
const err = GW.pairErr(mk.traits);
$('grBar').innerHTML = mk.ask ? `<span class="ask">Take ${esc(traitOf(mk.traits[0]).name)} and ${esc(traitOf(mk.traits[1]).name)}? They are yours for good.</span><button class="b go" type="button" id="tpYes">These are mine</button><button class="b" type="button" id="tpNo">Not yet</button>`
: `<span class="sp">${esc(err || 'Ready when you are.')}</span><button class="b go" type="button" id="tpGo"${err ? ' aria-disabled="true"' : ''}>These are my traits</button>`;
}
function mkStep(k, d) {
const used = ATTRS.reduce((a, [x]) => a + (mk.alloc[x] || 0), 0), nv = (mk.alloc[k] || 0) + d;
if (nv < 0 || GW.START + nv > GW.START_MAX || (d > 0 && used >= GW.POINTS)) return false;
mk.alloc[k] = nv; mk.note = ''; makeGolfer(); sfx(d > 0 ? 'ui_rating_up' : 'ui_rating_down');
const again = $('grBody').querySelector(`[data-mk="${k}"][data-d="${d}"]`); if (again && !again.disabled) again.focus(); else { const o = $('grBody').querySelector(`[data-mk="${k}"][data-d="${-d}"]`); if (o) o.focus(); }
return true;
}
const hold = { t: 0, i: 0, held: false };
const stopHold = () => { clearTimeout(hold.t); clearInterval(hold.i); hold.t = hold.i = 0; };
$('grBody').addEventListener('pointerdown', e => {
const b = e.target.closest('[data-mk]'); if (!b || b.disabled) return;
const k = b.dataset.mk, d = +b.dataset.d; hold.held = false; stopHold();
hold.t = setTimeout(() => { hold.i = setInterval(() => { hold.held = true; if (!mkStep(k, d)) stopHold(); }, 75); }, 380);
});
addEventListener('pointerup', stopHold); addEventListener('pointercancel', stopHold);
const EVW = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve', 'thirteen'];
const NUMW = ['none', 'one', 'two', 'three', 'four', 'five', 'six', 'seven'];
function coachWhat(co, ca) {
const nm = k => ATTRS.find(a => a[0] === k)[1].toLowerCase(), at = k => ca[GW.SK.indexOf(k)] || 0, top = Math.max(...co.skills.map(at));
const hi = co.skills.filter(k => at(k) === top), rest = co.skills.filter(k => at(k) > 0 && at(k) < top);
if (rest.length) return `+${top} to ${hi.map(nm).join(' and ')}, your ${NUMW[hi.length]} lowest, and +${at(rest[0])} to the rest`;
return `+${top} to ${co.skills.length === 6 ? 'every skill' : hi.map(nm).join(' and ')}`;
}
function train() {
const nu = SKILLS2 && view !== 'coach'; $('vPlayer').classList.toggle('t2', nu); if (nu) { train2(); return; }
const st = GR, offers = GW.adds(st, bagId(), rate, true), adds = GW.adds(st, bagId(), rate), cd = GW.cad(bagId()), co = st.coach && GW.COACH[st.coach.id], cb = GW.boostOf(st.coach), ca = GW.coachAdds(st, rate);
const coachName = co ? co.name : '', coachFirst = co ? co.name.replace(/^Dr /, '').split(' ')[0] : '';
const room = GW.room(rate);
$('grNote').textContent = `${fmtN(st.xp)} XP to spend · skills ${GW.total(rate)} of ${GW.TOTAL}`;
const rows = ATTRS.map(([k, n, what], i) => {
const v = rate[k], add = adds[i], play = Math.min(TS.MAX, v + add), c = GW.cost(st, k, v), why = GW.blocked(st, rate, k);
const from = []; if (cd && cd.skill && cd.skill[0] === k) from.push(`+${cd.skill[1]} from ${caddie().name}`); if (co && !co.mind && ca[i]) from.push(`+${ca[i]} from ${coachFirst}`);
if (offers[i] > 0 && add < offers[i]) {
const capped = offers[i] > GW.BONUS.cap, less = add < Math.min(offers[i], GW.BONUS.cap);
from.push([capped ? `capped at +${GW.BONUS.cap}` : '', !less ? '' : v + add >= GW.BONUS.stop ? `nothing plays above ${GW.BONUS.stop}` : `from ${GW.BONUS.half} a bonus point counts half`].filter(Boolean).join(', and ') + `: +${add} in play`);
}
const since = st.sc - (st.last[k] || 0), ru = st.rust[k] || 0;
const rust = ru > 0 ? `<span class="rust">Rusty: ${Math.round(ru * 10) / 10} of 4. Train it to clear the rust before it costs a point.</span>` : st.sc && since > GW.RUST.grace - 3 && since <= GW.RUST.grace ? `Rust sets in after ${GW.RUST.grace + 1 - since} more season round${GW.RUST.grace + 1 - since === 1 ? '' : 's'} without training.` : '';
return `<div class="gr"><span class="nm">${n}</span><b class="v">${v}${add ? `<span>plays ${play}</span>` : ''}</b>` +
`<button class="b" type="button" data-buy="${k}" ${why ? 'disabled' : ''} aria-label="Train ${n}${why === 'top' ? ': at the top' : why === 'limit' ? ': at the skill limit' : `: ${c} XP`}">${why === 'top' ? 'At the top' : why === 'limit' ? 'At the limit' : `Train · ${fmtN(c)} XP`}</button>` +
`<i class="bar" aria-hidden="true"><i style="width:${barW(v)}%"></i>${add ? `<i style="width:${barW(play) - barW(v)}%"></i>` : ''}</i>` +
`<small>${what}. ${effect(k, play)}.${from.length ? ` ${from.join(', ')}.` : ''} ${rust}</small></div>`;
}).join('');
const traits = st.traits.map(id => {
const t = traitOf(id), n = st.flaw[id] || 0, c = GW.flawCost(st, id), left = ['all of it', 'three-quarters', 'half', 'a quarter'][Math.min(3, n)];
return `<div class="tr mine">${traitIco(id)}<span><b>${esc(t.name)}</b><span class="good">${esc(t.good)}</span><span class="bad">${esc(t.bad)}</span>` +
`<span class="pips" role="img" aria-label="Flaw: ${left} left">${[0, 1, 2, 3].map(j => `<i class="${j < 4 - n ? '' : 'off'}"></i>`).join('')}</span>` +
(c == null ? '<span>Worn down as far as it goes: a quarter of the flaw is left.</span>' : `<button class="b" type="button" data-flaw="${id}" ${st.xp < c ? 'disabled' : ''}>Work on the flaw · ${fmtN(c)} XP</button>`) + '</span></div>';
}).join('');
const nx = GW.nextStep(st.coach), can = GW.canHire(st, seasonN());
const coachNote = co ? `${esc(coachName)} has worked with you for ${st.coach.n} season round${st.coach.n === 1 ? '' : 's'}${co.mind || !cb ? '' : `: ${coachWhat(co, ca)}`}${nx ? `. ${co.mind ? (nx.boost > 1 ? 'Pressure shots weigh less' : 'Their steadying ½ step starts') : `+${nx.boost}${co.low ? ` on your ${NUMW[co.low]} lowest skills` : ''} comes`} after ${nx.left} more.` : '.'}${can ? '' : ` You can change coach once a season: next in season ${seasonN() + 1}.`}`
: 'No coach yet. A coach makes training in their area cheaper, and the more season rounds you play together, the more they add. One at a time, changed once a season.';
const coaches = (C.coaches || []).map(c => {
const k = GW.coachId(c.id), R0 = GW.COACH[k], on = !!(st.coach && st.coach.id === k);
const perk = R0.mind ? `Flaw work 25% cheaper. After 10 season rounds together you start every round ½ step steadier; after 20, on pressure shots bad nerves count 1.35×, not 1.5×.` : `Training ${R0.skills.length === 6 ? 'every skill' : R0.skills.map(s => ATTRS.find(a => a[0] === s)[1].toLowerCase()).join(' and ')} ${Math.round(R0.disc * 100)}% cheaper. Adds ${R0.steps.map(([nn, b], j) => `+${b}${R0.low && j ? ` on your ${NUMW[R0.low]} lowest skills` : ''} after ${nn}`).join(', ')} season rounds together.`;
return `<button type="button" data-coach="${k}" aria-pressed="${on}"><canvas class="px" width="24" height="24" data-cf="${c.id}" style="width:64px;height:64px;border-radius:50%"></canvas><div><b>${esc(R0.name)}</b><span>${esc(R0.area)}</span><span class="perk">${esc(perk)}</span>${on ? '<em>Your coach</em>' : ''}</div></button>`;
}).join('');
const log = st.log.slice(0, 8).map(n => {
const where = n.t === 'event' ? esc(n.stop === 'year' ? 'The year away' : evOf(n, SEASON) || 'Event') : `${esc(cname(n.course))}, ${n.cup && G.Cup ? esc(G.Cup.NAME) : n.season ? 'season round' : 'practice'} · ${esc(when(n.at))}`;
return `<li><b>+${fmtN(n.xp)}</b><span><b>${where}</b><br>${n.lines.map(l => `${esc(placeW(l[0]))} ${l[1] >= 0 ? '+' : '−'}${fmtN(Math.abs(l[1]))}`).join(' · ')}</span></li>`;
}).join('');
const picking = view === 'coach';
if (picking) $('grNote').textContent = co ? `Your coach: ${coachName}` : 'No coach yet';
$('grBody').innerHTML = picking ? (gr.note ? `<p class="lnote" role="status">${esc(gr.note)}</p>` : '') + `<h3 class="sec">Coach</h3><p class="secnote">${coachNote}</p><div class="cd co" role="group" aria-label="Coaches">${coaches}</div>`
: (gr.note ? `<p class="lnote" role="status">${esc(gr.note)}</p>` : '') +
`<div class="pgrid">${pcard(avg(), `<span class="xpn">${fmtN(st.xp)}</span><small>XP to spend · ${fmtN(st.earned)} earned in all</small>`)}<div class="rt">${rows}</div></div>` +
(room <= 0 ? `<p class="lnote limit">Your ${NUMW[GW.LIMIT_SK.length] || GW.LIMIT_SK.length} playing skills add up to ${GW.total(rate)}. The limit is ${GW.TOTAL}, an average of ${GW.LIMIT_AVG}, so none of them can be trained for now (Tempo sits outside the limit). Rust on a skill you leave alone makes room again.</p>` : room <= 6 ? `<p class="lnote limit">${room} point${room === 1 ? '' : 's'} left under the skill limit of ${GW.TOTAL}, an average of ${GW.LIMIT_AVG} across the ${NUMW[GW.LIMIT_SK.length] || GW.LIMIT_SK.length} playing skills.</p>` : '') +
`<h3 class="sec">Traits</h3>${st.due ? '<p class="secnote" id="trDue">Chosen once your Qualifier is signed: two are suggested from how you play it.</p>' : `<p class="secnote">Yours for good. XP wears a flaw down in three steps, never away.</p><div class="trs">${traits}</div>`}` +
`<h3 class="sec">Recent XP</h3>${log ? `<ul class="xpl">${log}</ul>` : '<p class="secnote">Nothing yet. Sign a full 18 and your XP lands here.</p>'}` +
`<p class="snote">Season rounds earn the most: 120 for a signed card, 40 to 130 for each goal met (by its tier), 20 more for the course goal, and more for a first round at a course, a personal best, an eagle or an ace. An event pays 15 for the top twenty, 75 for the top ten, 130 for the top three and 250 for a win. Practice pays half for its card and goals, up to 150, and only for one card between season events (one a day with no season under way). Only full 18-hole rounds count. Each point costs a little more than the one before, and a skill you don't train for 6 season rounds starts to rust: 4 rust costs a point, never more than 5 below its best.</p>`;
drawFig();
for (const cv of $('grBody').querySelectorAll('[data-cf]')) { const c = C.coach(cv.dataset.cf); if (c) face(cv, c); }
const s = SN.load(), key = GW.window({ finished: Date.now() }, cards(), s), ready = GW.practiceReady(GR, cards(), s);
const pr = ready ? 'Your next practice card earns XP (half rate, up to 150).' : key.startsWith('day:') ? 'Practice XP is used for today.' : 'Practice XP is used until you finish your next season event.';
const a = gr.ask;
$('grBar').innerHTML = a && a.coach ? `<span class="ask">Hire ${esc(GW.COACH[a.coach].name)}? ${st.coach ? `${esc(coachName)} goes, and your rounds together start again from nothing. ` : ''}You can change coach once a season.</span><button class="b go" type="button" id="coYes">Hire</button><button class="b" type="button" id="coNo">Not yet</button>`
: picking ? '<span class="sp">One change of coach a season.</span><button class="b" type="button" data-go="team">Back to Team</button>' : `<span class="sp">${pr}</span>`;
}
const HOLD_TRAIN = 400;
function train2() {
$('grBody').innerHTML = `<p class="t2x" id="t2x" role="status"></p><div class="rt">` + ATTRS.map(([k, n]) =>
`<div class="t2w"><button class="t2r" type="button" data-sk="${k}"><b>${n}</b><span class="v"></span><i class="t2b" aria-hidden="true"><i></i><i></i></i><small></small></button>` +
`<button class="b t2t" type="button" data-buy="${k}"><i aria-hidden="true"></i><span></span></button></div>`).join('') +
`</div><div class="t2f"><button class="b" type="button" data-sheet="traits">Traits</button><button class="b" type="button" data-sheet="xp">Your XP</button></div>`;
$('grBar').innerHTML = '';
for (const b of $('grBody').querySelectorAll('[data-buy]')) {
const k = b.dataset.buy, fill = b.firstElementChild; let an = null;
holder(b, HOLD_TRAIN, () => {
if (GW.buy(GR, rate, k) == null) { sfx('ui_error'); return false; }
gr.note = ''; GW.save(GR); store.set(KEYS.player, rate); snd('skill'); train2Up(k); hud(); if (TEE.m) TEE.m.wear(look, 'hand'); return false;
}, {
can: () => !GW.blocked(GR, rate, k),
on: go => { if (an) an.cancel(); an = go ? fill.animate([{ transform: 'scaleX(0)' }, { transform: 'scaleX(1)' }], { duration: HOLD_TRAIN }) : null; },
tap: () => { b.classList.add('t2h'); clearTimeout(b.t2h); b.t2h = setTimeout(() => b.classList.remove('t2h'), 1000); },
});
}
train2Up();
}
function train2Up(won) {
const adds = GW.adds(GR, bagId(), rate), n = `${fmtN(GR.xp)} XP to spend`; $('grNote').textContent = n; $('t2x').textContent = n;
[...$('grBody').querySelectorAll('.t2w')].forEach((w, i) => {
const [k, name] = ATTRS[i], v = rate[k], add = adds[i], why = GW.blocked(GR, rate, k), c = GW.cost(GR, k, v), rusty = (GR.rust[k] || 0) > 0, full = why === 'top' || why === 'limit';
const [row, b] = w.children, bars = row.querySelectorAll('.t2b i'), val = row.querySelector('.v');
val.innerHTML = `${v}${add ? `<em>+${add}</em>` : ''}`;
if (k === won && val.animate && !matchMedia('(prefers-reduced-motion:reduce)').matches) val.animate([{ transform: 'scale(1.35)' }, { transform: 'none' }], { duration: 240, easing: 'ease-out' });
bars[0].style.transform = `scaleX(${barW(Math.min(GW.MAX || 95, v + add)) / barW(95)})`; bars[1].style.transform = `scaleX(${barW(v) / barW(95)})`;
const sm = row.querySelector('small'); sm.textContent = !rusty ? SKLINE[k] : full ? 'Rusty. It may lose a point.' : 'Rusty. Train it soon.'; sm.classList.toggle('rust', rusty);
b.lastElementChild.innerHTML = full ? 'At the<small>limit</small>' : `Hold: +1<small>${fmtN(c)} XP</small>`;
b.setAttribute('aria-disabled', why ? 'true' : 'false'); b.setAttribute('aria-label', full ? `${name}: at the limit` : `Hold to train ${name}: ${fmtN(c)} XP`);
});
}
function skillShot(k, t) {
const r = TS.mine ? TS.mine(t, k) : TS.internal(t, k);
if (k === 'putting') return [/[?&]avgreen=0(?!\d)/.test(location.search) ? 'From 8 ft you hole' : '8 ft, average green: you hole', `${Math.round(make8(t))} in 100`];
const f = k === 'power' ? 1 + (r - 50) * 0.003 : k === 'tempo' ? windowK(t) : Math.pow(2, (50 - r) / 30), p = Math.round(Math.abs(f - 1) * 100), up = f > 1;
const w = { power: ['longer', 'shorter'], accuracy: ['wider', 'straighter'], control: ['looser', 'tighter'], short: ['further off', 'closer'], tempo: ['wider', 'narrower'] }[k];
return p < (k === 'power' ? 2 : 4) ? null : ['Next to a tour player', `${p}% ${w[up ? 0 : 1]}`];
}
function sheet2(html, back) {
const D = $('dOpen'); D.innerHTML = html + '<button class="b" type="button" id="shX">Close</button>'; D.classList.add('t2s');
$('shX').onclick = () => D.close(); D.onclick = e => { if (e.target === D) D.close(); };
D.onclose = () => { D.classList.remove('t2s'); sfx('ui_sheet_close'); const b = back && $('grBody').querySelector(back); if (b) b.focus({ preventScroll: true }); };
if (!D.open) { D.showModal(); sfx('ui_sheet_open'); } $('dOpenH').focus({ preventScroll: true });
}
const shRow = (a, b) => `<li><span>${esc(a)}</span><b>${esc(b)}</b></li>`, shTop = (t, n) => `<div class="sht"><h2 id="dOpenH" tabindex="-1">${t}</h2>${n == null ? '' : `<b>${n}</b>`}</div>`;
function skillSheet(k) {
const i = ATTRS.findIndex(a => a[0] === k), v = rate[k], add = GW.adds(GR, bagId(), rate)[i], cd = GW.cad(bagId()), co = GR.coach && GW.COACH[GR.coach.id], why = GW.blocked(GR, rate, k);
const fromC = cd && cd.skill && cd.skill[0] === k ? Math.min(add, cd.skill[1]) : 0, first = n => esc(n.replace(/^Dr /, '').split(' ')[0]), shot = skillShot(k, v + add);
sheet2(shTop(ATTRS[i][1], v + add) + `<p class="shl">${SKLINE[k]}.</p>${(GR.rust[k] || 0) > 0 ? `<p class="shl rust">${why === 'top' || why === 'limit' ? 'Rusty. It may lose a point.' : 'Rusty. Train it soon, or it loses a point.'}</p>` : ''}<ul class="shr">` + shRow('Yours', v) + (fromC ? shRow(`From ${first(caddie().name)}`, `+${fromC}`) : '') + (co && add > fromC ? shRow(`From ${first(co.name)}`, `+${add - fromC}`) : '') +
(shot ? shRow(...shot) : '') + shRow('Tour average skill', TS.AVG || 75) + '</ul>' +
(why === 'limit' ? `<p>Your ${NUMW[GW.LIMIT_SK.length]} playing skills share ${GW.TOTAL} points, and all of them are placed.</p>` : why === 'top' ? `<p>${v} is as far as a skill goes.</p>` : ''), `[data-sk="${k}"]`);
}
function traitSheet() {
const one = id => {
const t = traitOf(id), n = GR.flaw[id] || 0, c = GW.flawCost(GR, id);
return `<div class="sh2">${traitIco(id)}<div><b>${esc(t.name)}</b><span class="good">${esc(t.good)}</span><span class="bad">${esc(t.bad)}</span>` +
(c == null ? '<small>Softened as far as it goes.</small>' : `${n ? `<small>Softened ${n} of 3 times.</small>` : ''}<button class="b hold" type="button" data-flaw="${id}" aria-disabled="${GR.xp < c}"><span class="hl">Hold to soften the flaw · ${fmtN(c)} XP</span></button>`) + '</div></div>';
};
sheet2(shTop('Traits') + (GR.due || !GR.traits.length ? '<p class="shl" id="trDue">Your two traits come after the Qualifier. They are picked from how you play it.</p>' : GR.traits.map(one).join('')), '[data-sheet="traits"]');
for (const b of $('dOpen').querySelectorAll('[data-flaw]')) {
const id = b.dataset.flaw;
holder(b, HOLD_END, () => { if (GW.flawStep(GR, id) == null) { sfx('ui_error'); return false; } GW.save(GR); snd('flaw'); train2Up(); hud(); traitSheet(); return false; }, { can: () => { const c = GW.flawCost(GR, id); return c != null && GR.xp >= c; } });
}
}
function xpSheet() {
const n = GR.log[0], L = []; let goals = 0, gx = 0, at = -1;
for (const [t, x, kind] of n ? n.lines : []) {
if (kind === 'goal' || kind === 'cgoal') { if (at < 0) { at = L.length; L.push(null); } goals++; gx += x; } else L.push([kind === 'first' ? 'First round here' : kind === 'pb' ? 'Personal best here' : t, x]);
}
if (at >= 0) L[at] = [`Goals met, ${goals}`, gx];
const sg = x => `${x < 0 ? '−' : '+'}${fmtN(Math.abs(x))}`, where = !n ? '' : n.t === 'event' ? (n.stop === 'year' ? 'The year away' : evOf(n, SEASON) || 'Your last event') : cname(n.course);
sheet2(shTop('Your XP', fmtN(GR.xp)) + (n ? `<p>${esc(where)}</p><ul class="shr">${L.map(l => shRow(l[0], sg(l[1]))).join('')}</ul>` : '<p class="shl">Nothing yet. Sign a card of 18 holes and your XP lands here.</p>') + '<p class="shl">Full rounds on tour earn the most. Practice earns half, one card between events.</p>', '[data-sheet="xp"]');
}
const TEAM_SKILL = { power: 'power', accuracy: 'accuracy', control: 'control', short: 'short game', putting: 'putting', tempo: 'tempo' };
function team() {
const mac = macFirst(), cOpen = !!GR && coachOpen(), co = GR && GR.coach && GW.COACH[GR.coach.id], cad = caddie();
$('tmNote').textContent = '';
const H = cards().filter(x => x.done !== false && !x.quit), with_ = id => H.filter(x => x.caddie === id).length, nR = n => n + (n === 1 ? ' round' : ' rounds');
const row = (k, title, sub, open, btn, pic, lockId, more) => `<div class="trow${open ? '' : ' lockd'}${btn && open ? '' : ' nob'}" data-row="${k}">${pic}<div><b>${title}</b><small${open ? '' : ` id="${lockId}"`}>${sub}</small>${more ? `<p>${more}</p>` : ''}</div>${open && btn ? `<span class="tgo"><button class="b go" type="button" data-go="${k}">${btn}</button>${k === 'coach' && co ? `<small>${GW.canHire(GR, seasonN()) ? 'Once a season' : 'Next: season ' + (seasonN() + 1)}</small>` : ''}</span>` : ''}</div>`;
const lockPic = `<span class="ic">${LOCK}</span>`, cv = id => `<canvas class="px" width="24" height="24" id="${id}"></canvas>`;
const cdN = with_(cad.id), cdS = GW.cad(cad.id), mcN = with_('mentor');
const R = [];
R.push(row('caddie', mac ? 'Caddie' : esc(cad.name), mac ? 'Mac carries your bag through the Qualifier' : `Caddie · on your bag · ${cdN ? nR(cdN) : 'since today'}`, !mac, 'Change', mac ? lockPic : cv('tmCd'), 'cdLock', !mac && cdS && cdS.skill ? `Helps your ${TEAM_SKILL[cdS.skill[0]] || cdS.skill[0]}.` : ''));
R.push(row('coach', cOpen && co ? esc(co.name) : 'Coach', cOpen ? (co ? `Coach${GR.coachSeason ? ' · since season ' + GR.coachSeason : ''} · ${nR(GR.coach.n | 0).replace(' round', ' season round')}` : 'Nobody yet') : 'After your first tour event', cOpen, co ? 'Change' : 'Choose', cOpen && co ? cv('tmCo') : lockPic.replace(LOCK, cOpen ? '' : LOCK), 'coLock', cOpen && co ? esc(co.area) + '.' : ''));
let has = false; try { has = CAR.flash.done !== 'before'; } catch (e) { }
if (has && C.mentor) R.push(row('mac', 'Mac', (mac ? 'On your bag' : 'Your first coach · writes to you') + (mcN ? ' · ' + nR(mcN) : ''), true, '', cv('tmMac'), '', 'Knows your swing better than you do.'));
const PP = has ? carPeople() : [];
for (const k of ['friend', 'rival']) {
const p = PP.find(x => x.id === k); if (!p) continue;
const rec = CR.record(CAR, k), best = Array.isArray(p.r) ? ATTRS[p.r.indexOf(Math.max(...p.r))] : null;
const h2h = k === 'rival' && rec.w + rec.l > 0 ? ' · ' + (rec.w > rec.l ? `you lead ${rec.w}–${rec.l}` : rec.l > rec.w ? `they lead ${rec.l}–${rec.w}` : `tied at ${rec.w}–${rec.l}`) : '';
R.push(row(k, esc(p.name), (k === 'friend' ? 'Friend' : 'Rival') + (rec.r ? ' · ' + nR(rec.r) : '') + h2h, true, '', cv(k === 'friend' ? 'tmFr' : 'tmRv'), '', best ? `Strongest at ${TEAM_SKILL[best[0]] || best[0]}.` : ''));
p._cv = k === 'friend' ? 'tmFr' : 'tmRv';
}
$('tmBody').innerHTML = '<div class="tm">' + R.join('') + '</div>';
if ($('tmCo')) { const c = C.coach(GR.coach.id); if (c) face($('tmCo'), c); }
if ($('tmCd')) face($('tmCd'), cad);
if ($('tmMac')) face($('tmMac'), C.mentor(look, { tone: CAR.mac || undefined }));
for (const p of PP) if (p._cv && $(p._cv)) { try { face($(p._cv), { id: p.id, name: p.name, look: p.look, hand: p.hand }); } catch (e) { } }
}
const GE = window.G && G.Gear;
const SKO = ['power', 'accuracy', 'control', 'short', 'putting', 'tempo'];
const ps = { tab: 'driver', cmp: null, note: '' };
function carNow() { try { return CAR; } catch (e) { return null; } }
function gearBag(c = carNow()) { return c && c.bag && GE ? GE.SLOTS.map(k => c.bag[k]).filter(id => id && GE.byId[id]) : []; }
function gearHelp(early) {
const a = GR && GW ? GW.adds(GR, bagId(), rate, true, early) : []; return Object.fromEntries(SKO.map((k, i) => [k, a[i] || 0]));
}
function bagWith(it, c = carNow()) { const b = { ...((c && c.bag) || {}) }; if (it) b[it.slot] = it.id; return GE.SLOTS.map(k => b[k]).filter(id => id && GE.byId[id]); }
function gearDelta(bag) {
const h = gearHelp(), on = GE.gearAdds(GW, rate, h, bag).add, off = GE.gearAdds(GW, rate, h, []).add;
return Object.fromEntries(GE.KEYS.map(k => [k, on[k] - off[k]]));
}
function paidFrom(s) {
const c = carNow(); if (!c || !s || !Array.isArray(s.log)) return;
c.paid = Array.isArray(c.paid) ? c.paid : []; c.money = Math.max(0, Math.floor(+c.money || 0)); let any = false;
const SP = G.Sponsor, id = typeof s.id === 'string' ? s.id.slice(0, 24) : '';
if (SP && id && (!c.sp || c.sp.at !== id)) { const r = SP.open(c.sp, id, s, true); if (r) { c.sp = r; any = true; } }
for (const n of s.log) if (n && n.t === 'ev' && n.stop !== 'q') {
const k = `${s.id}:${n.stop}`; if (c.paid.includes(k)) continue;
const prize = n.prize > 0 ? Math.floor(n.prize) : 0, sp = SP && c.sp && c.sp.at === id ? SP.payAt(c.sp.t0, s, n.stop, c.sp.skip) : 0;
if (prize + sp <= 0) continue;
c.paid.push(k); c.money += prize + sp; any = true;
}
if (SP && s.done && c.sp && c.sp.at === id && c.sp.end === null) { c.sp.end = SP.review(SP.walk(c.sp.t0, SP.events(s))).tier; c.sp.keep = !!(s.me && s.me.keep); any = true; }
if (SV && SV.letters) for (const l of SV.letters(c, s)) { c.spl = Array.isArray(c.spl) ? c.spl : []; const n = s.n || 1; if (c.spl.some(x => x.n === n && x.tier === l.tier)) continue; const L = SV.letter(c, s, l.tier); if (L) { c.spl.push({ tier: l.tier, n, at: Date.now(), when: L.when, body: L.body, from: L.from }); if (c.spl.length > 12) c.spl.shift(); any = true; } }
if (any) CR.save(c);
}
const halfS = v => { v = Math.abs(v); const w = Math.floor(v + 1e-9), f = v - w > 0.25; return (w || !f ? String(w) : '') + (f ? '½' : ''); };
const sgnS = v => (v > 1e-9 ? '+' + halfS(v) : v < -1e-9 ? '−' + halfS(v) : '0');
const diaS = t => '◆'.repeat(t) + '◇'.repeat(3 - t);
const cashChip = () => `<span class="cash" title="Prize money to spend">${GE.money((carNow() || {}).money || 0)}</span>`;
const andList = a => (a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1]);
const shortName = n => String(n || '').split(' ').pop();
function giversOf(pk, selfId) {
const sk = pk === 'pline' || pk === 'ppace' ? 'putting' : pk, out = [], i = SKO.indexOf(sk);
const cd = GW.cad && GW.cad(bagId()); if (cd && cd.skill && cd.skill[0] === sk && cd.skill[1] > 0) out.push({ name: bagId() === 'mentor' ? 'Mac' : shortName(caddie().name), n: cd.skill[1] });
if (GR && GR.coach && GW.coachAdds) { const v = GW.coachAdds(GR, rate)[i] || 0, co = GW.COACH && GW.COACH[GR.coach.id]; if (v > 0 && co) out.push({ name: shortName(co.name), n: v }); }
const self = GE.byId[selfId];
for (const id of gearBag()) { const it = GE.byId[id]; if (it && id !== selfId && (!self || it.slot !== self.slot) && it.plus[0] === pk) out.push({ name: 'your ' + GE.TAB[it.slot].toLowerCase(), n: it.plus[1] }); }
return out;
}
function capLine(ln) {
if (!ln || !ln.why) return '';
const [pk, pn, cnt] = ln.plus, [mk, mn, pay] = ln.minus, S = GE.SKILL, who = giversOf(pk, ln.id);
const gv = who.length ? `${andList(who.map(x => x.name))} already give${who.length === 1 ? 's' : ''} ${S[pk]} +${halfS(who.reduce((a, x) => a + x.n, 0))}` : '';
const head = `Counts +${halfS(cnt)} of +${pn}: `, cost = pay ? `Its ${S[mk]} cost: −${halfS(pay)}.` : 'It costs nothing.';
if (ln.why === 'stop') return head + `${S[pk]} stops at 95. ${cost}`;
if (cnt <= 0) return head + (gv ? `${gv}. It costs nothing while ${who.length === 1 ? who[0].name + ' does' : 'they do'}.` : 'the +4 cap. It costs nothing.');
return head + `the +4 cap${gv ? ` (${gv})` : ''}. ` + (pay ? `Its ${S[mk]} cost shrinks to match: −${halfS(pay)} instead of −${mn}.` : `Its ${S[mk]} cost shrinks to nothing.`);
}
function barRow(k, v) { const w = Math.round(Math.min(1, Math.abs(v) / 3) * 50); return `<span class="gbr"><span class="k">${esc(GE.SKILL[k])}</span><span class="bar"><i class="${v >= 0 ? 'p' : 'm'}" style="width:${w}%"></i></span><span class="n">${sgnS(v)}</span></span>`; }
function itemBars(ln) {
if (!ln) return '';
const [pk, , cnt] = ln.plus, [mk, , pay] = ln.minus;
if (cnt <= 0) return '<span class="gbz">+0 in play, no trade-off</span>';
return barRow(pk, cnt) + (pay ? barRow(mk, -pay) : '');
}
const lineOf = (it, bag) => (it ? GE.gearAdds(GW, rate, gearHelp(), bag || bagWith(it)).lines.find(l => l.id === it.id) : null);
function drawIcons(root) {
for (const cv of root.querySelectorAll('canvas[data-gi]')) {
const [slot, tier] = cv.dataset.gi.split(':'), pix = GE.icon(slot, +tier, { dark: true }); if (!pix) continue;
const x = cv.getContext('2d'); x.clearRect(0, 0, 32, 32);
pix.rows.forEach((row, y) => { for (let i = 0; i < row.length; i++) if (row[i] !== '.') { x.fillStyle = pix.pal[row[i]]; x.fillRect(i, y, 1, 1); } });
}
}
const TRG = G.Trails && !/[?&]trails=0(?!\d)/.test(location.search) ? G.Trails : null, trMov = { run: 0 };
const trWords = it => (TRG && it ? TRG.words(it) : '');
const trStill = it => (trWords(it) ? `<canvas class="trs px" width="48" height="26" data-tr="${it.id}" aria-hidden="true"></canvas>` : '');
const trPic = it => (trWords(it) ? `<div class="trp"><canvas class="px" width="200" height="56" data-trm="${it.id}" aria-hidden="true"></canvas><p>${esc(trWords(it))}</p></div>` : '');
function trDraw(cv, it, t, now, Q) { const x = cv.getContext('2d'), im = cv._im || (cv._im = x.createImageData(cv.width, cv.height)), B = cv._b || (cv._b = new Uint32Array(im.data.buffer)); TRG.scene(B, cv.width, cv.height, it, t, now, Q); x.putImageData(im, 0, 0); }
function trStills(root) { if (TRG) for (const cv of root.querySelectorAll('canvas[data-tr]')) trDraw(cv, GE.byId[cv.dataset.tr], cv.dataset.tr.startsWith('putter') ? 0.61 : 0.5, 0, null); }
function trMove() {
const run = ++trMov.run, cv = $('psSheet').querySelector('canvas[data-trm]'); if (!cv || !TRG) return;
const it = GE.byId[cv.dataset.trm], Q = TRG.sparks(), t0 = performance.now(), D = it.slot === 'putter' ? 2200 : 2600;
if (!motionOn()) { trDraw(cv, it, it.slot === 'putter' ? 0.61 : 0.5, 0, null); return; }
const tick = now => { if (run !== trMov.run || !cv.isConnected || $('psSheet').hidden || $('vShop').hidden) return; trDraw(cv, it, (Math.max(0, now - t0) % D) / D, now, Q); requestAnimationFrame(tick); };
requestAnimationFrame(tick);
}
const giCv = (slot, tier) => `<canvas class="gi px" width="32" height="32" data-gi="${slot}:${tier}" aria-hidden="true"></canvas>`;
function bagView() {
paidFrom(SN.load());
const c = carNow() || {}, bag = gearBag(c);
$('bgNote').innerHTML = cashChip();
const rows = GE.SLOTS.map(k => {
const it = GE.byId[c.bag && c.bag[k]], ln = it ? lineOf(it, bag) : null;
return `<button class="bgrow" type="button" data-slot="${k}">${giCv(k, it ? (k === 'ball' ? 2 : it.tier) : 0)}<span class="t"><small>${GE.TAB[k]}${k === 'ball' || !it ? '' : ` <i aria-label="Tier ${it.tier}">${diaS(it.tier)}</i>`}</small><b>${it ? esc(it.name) : 'Standard'}</b>${it ? itemBars(ln) : ''}</span><span class="go" aria-hidden="true">›</span></button>`;
}).join('');
const D = gearDelta(bag), tot = GE.KEYS.filter(k => Math.abs(D[k]) > 1e-9).map(k => barRow(k, D[k])).join('');
const std = GE.SLOTS.some(k => !GE.byId[c.bag && c.bag[k]]) ? '<p class="std">Standard: the set you started with · no trade</p>' : '';
$('bgBody').innerHTML = `${GTABS ? `<p class="bgx" id="bgx">${GE.money(c.money || 0)} to spend</p>` : ''}<div class="bgl">${rows}${std}${YG ? `<button class="bgrow" type="button" data-yours>${yCv('colour', (yUse('colour') || {}).id)}<span class="t"><small>For looks</small><b>Yours</b><span class="std">Ball color, marker, headcover, bag</span></span><span class="go" aria-hidden="true">›</span></button>` : ''}</div><div class="bgt"><h3>Your bag, all together</h3>${tot || '<p class="std">Every slot is Standard: nothing gained, nothing given up.</p>'}</div>` +
`<div class="pf"><button class="b go" type="button" data-go="shop">Pro Shop ›</button></div>`;
drawIcons($('bgBody')); if (YG) yPics($('bgBody')); if (TEE.m) teeScene();
}
function shopCard(it, k) {
const c = carNow() || {}, cur = c.bag && c.bag[k], money = c.money || 0;
const on = it ? cur === it.id : !GE.byId[cur], own = !it || it.price === 0 || (c.owned || []).includes(it.id), short = it && !own && it.price > money;
const ln = it ? lineOf(it) : null, cap = capLine(ln);
const btn = on ? '<button class="b" type="button" disabled aria-pressed="true">Equipped</button>'
: own ? `<button class="b" type="button" data-equip="${it ? it.id : ''}">Equip</button>`
: `<button class="b${short ? '' : ' go'}" type="button" data-cmp="${it.id}">${short ? 'Compare' : 'Buy'}</button>`;
const price = !it ? '' : it.price ? GE.money(it.price) + (short ? `<i> · </i><span>${GE.money(it.price - money)} short</span>` : '') : 'Free';
return `<div class="pscard${on ? ' on' : ''}">${trStill(it) ? `<div class="ico">${giCv(k, k === 'ball' ? 2 : it.tier)}${trStill(it)}</div>` : giCv(k, it ? (k === 'ball' ? 2 : it.tier) : 0)}<div class="t"><b>${it ? esc(it.name) : 'Standard'}</b>${k === 'ball' ? '' : `<small aria-label="Tier ${it ? it.tier : 0}">${diaS(it ? it.tier : 0)}</small>`}` +
`${it ? itemBars(ln) : '<span class="std">The set you started with · no trade</span>'}${trWords(it) ? `<p class="trw">${esc(trWords(it))}</p>` : ''}${cap ? `<p class="capl"><span class="ii" aria-hidden="true">i</span>${esc(cap)}</p>` : ''}</div>` +
`<div class="buy">${price ? `<span class="pr">${price}</span>` : ''}${btn}</div></div>`;
}
const YG = G.Goods && G.Yours && !/[?&]yours=0(?!\d)/.test(location.search) ? ['colour', 'marker', 'cover', 'bag'] : null, YTAB = { colour: 'Ball color', marker: 'Marker', cover: 'Headcover', bag: 'Bag' };
const yUse = g => (YG ? G.Goods.inUse(carNow(), g) : null), yCad = () => C.caddies.find(c => c.id === prof.caddie) || C.caddies[0];
const YPIC = new Map();
function yPic(g, it, w, h) {
const who = yCad(), o = G.Cast.outfit(who), P = G.YoursPic, bag = g === 'bag' ? it : yUse('bag'), cover = g === 'cover' ? it : yUse('cover'), key = [g, who.id, bag && bag.id, cover && cover.id, w].join();
if (YPIC.has(key)) return YPIC.get(key); const b = bag ? bag.looks : { bag: o.bag || '#5b3a2a', bagTrim: o.bagTrim || '#c9a03a' }, c = cover ? cover.looks : o;
const cv = c.cover ? { kind: (cover && P.kindOf[cover.id]) || 'knit', a: c.cover, b: c.cover2 || '#fff6e4', pom: !!c.coverPom } : { kind: 'none', a: b.bagTrim, b: '#fff6e4' };
const r = g === 'bag' ? P.bag(w, h, { bag: b.bag, trim: b.bagTrim, cut: bag ? P.cutOf[bag.id] : 'plain', cover: cv }) : P.cover(w, h, cv); if (YPIC.size > 60) YPIC.clear(); YPIC.set(key, r); return r;
}
const yBag = (cover, bag, who = yCad()) => c2Bag(G.Yours.dress(who, cover, bag), [who.id, cover ? cover.id : '', bag ? bag.id : ''].join('|'));
const yCv = (g, id, big) => { const t = g === 'cover' || g === 'bag', s = big ? (t ? [180, 138] : g === 'marker' ? [200, 84] : [200, 56]) : t ? [48, 72] : g === 'marker' && id ? [48, 48] : [24, 24]; return `<canvas class="yp yp-${big ? 'big' : g}${big && t ? ' tall' : big && g === 'marker' ? ' mid' : ''} px" width="${s[0]}" height="${s[1]}" data-yp="${g}:${id || ''}"${big ? ' data-big' : ''} aria-hidden="true"></canvas>`; };
function yPics(el) { for (const cv of el.querySelectorAll('canvas[data-yp]')) { const [g, id] = cv.dataset.yp.split(':'), it = G.Goods.byId[id] || null, x = cv.getContext('2d'), w = cv.width, h = cv.height;
if (g === 'colour' || g === 'marker') { const im = x.createImageData(w, h); G.Yours.scene(new Uint32Array(im.data.buffer), w, h, { group: g, looks: it && it.looks, kind: id && id.split('.').pop() }); x.putImageData(im, 0, 0); continue; }
const r = yPic(g, it, w, h); x.putImageData(new ImageData(r.d, w, h), 0, 0); } }
function yCard(g, it) {
const c = carNow() || {}, D = G.Goods.groups[g], cur = yUse(g), on = it ? !!cur && cur.id === it.id : !cur, own = !it || G.Goods.has(c, it.id), short = it && !own && it.price > (c.money || 0);
const btn = on ? '<button class="b" type="button" disabled aria-pressed="true">In use</button>' : own ? `<button class="b" type="button" data-guse="${it ? it.id : ''}">Use</button>` : `<button class="b${short ? '' : ' go'}" type="button" data-gsee="${it.id}">${short ? 'Look' : 'Buy'}</button>`;
return `<div class="pscard yc${on ? ' on' : ''}">${yCv(g, it && it.id)}<div class="t"><b>${esc(it ? it.name : D.plain)}</b>${it ? '' : `<span class="std">${esc(D.plainIs)}</span>`}${it && !own ? `<span class="pr">${GE.money(it.price)}${short ? ` · ${GE.money(it.price - (c.money || 0))} short` : ''}</span>` : ''}</div>${btn}</div>`;
}
const partTabs = () => (YG ? `<div class="pstabs two" role="tablist" aria-label="What to look at">${[['clubs', 'Clubs'], ['yours', 'Yours']].map(([k, t]) => `<button class="b" type="button" role="tab" data-part="${k}" aria-selected="${(ps.part || 'clubs') === k}">${t}</button>`).join('')}</div>` : '');
function yoursView() {
const g = YG.includes(ps.yt) ? ps.yt : 'colour'; $('psNote').innerHTML = cashChip();
$('psBody').innerHTML = partTabs() + `<div class="pstabs four" role="tablist" aria-label="Yours">${YG.map(s => `<button class="b" type="button" role="tab" data-yt="${s}" aria-selected="${s === g}">${YTAB[s]}</button>`).join('')}</div>` +
`<p class="blurb">${esc(G.Goods.groups[g].is)} Looks only.</p><p class="pnote" role="status">${esc(ps.note)}</p><div class="psl">${yCard(g, null)}${G.Goods.list(g).map(it => yCard(g, it)).join('')}</div>` +
`<div class="pf"><button class="b" type="button" data-go="bag">‹ Back to Bag</button></div>`;
yPics($('psBody')); $('psSheet').hidden = true; if (TEE.m) teeScene();
}
function yOpen(id) {
const it = G.Goods.byId[id], c = carNow() || {}, money = c.money || 0; if (!it) return; const short = it.price > money;
$('psSheet').innerHTML = `<div class="shc" role="dialog" aria-modal="true" aria-labelledby="psSh"><h3 id="psSh" tabindex="-1">${esc(it.name)}</h3>${yCv(it.group, id, true)}<p class="sub">${esc(G.Goods.groups[it.group].is)} Looks only.</p>` +
`<p class="pr">${GE.money(it.price)} · you have ${GE.money(money)}${short ? ` · ${GE.money(it.price - money)} short` : ''}</p><div class="pf"><button class="b" type="button" data-cmpx>Cancel</button><button class="b go" type="button" data-gbuy="${id}"${short ? ' disabled' : ''}>Buy</button></div></div>`;
yPics($('psSheet')); $('psSheet').hidden = false; $('psSh').focus({ preventScroll: true });
}
function yClick(t) {
const at = k => t.closest(`[data-${k}]`), foc = q => { const f = $('psBody').querySelector(q); if (f) f.focus({ preventScroll: true }); }; let e;
if ((e = at('part'))) { ps.part = e.dataset.part; ps.note = ''; ps.cmp = null; sfx('ui_tick'); shopView(); foc(`[data-part="${ps.part}"]`); return true; }
if ((e = at('yt'))) { ps.yt = e.dataset.yt; ps.note = ''; sfx('ui_tick'); shopView(); foc(`[data-yt="${ps.yt}"]`); return true; }
if ((e = at('gsee'))) { sfx('ui_select'); yOpen(e.dataset.gsee); return true; }
if ((e = at('guse'))) { const g = YG.includes(ps.yt) ? ps.yt : 'colour', it = G.Goods.byId[e.dataset.guse]; if (goodsUse(g, it ? it.id : null)) { ps.note = `${it ? it.name : G.Goods.groups[g].plain}: in use.`; sfx('ui_gear_equip'); } else sfx('ui_error'); shopView(); return true; }
if ((e = at('gbuy'))) { const it = G.Goods.byId[e.dataset.gbuy]; if (goodsBuy(it.id)) { ps.note = `Bought: ${it.name}. It is in use.`; sfx('ui_gear_buy'); } else sfx('ui_error'); shopView(); return true; }
return false;
}
function shopView() {
if (YG && ps.part === 'yours') { paidFrom(SN.load()); return yoursView(); }
paidFrom(SN.load());
const k = GE.SLOTS.includes(ps.tab) ? ps.tab : 'driver';
$('psNote').innerHTML = cashChip();
const items = GE.ITEMS.filter(x => x.slot === k).sort((a, b) => a.tier - b.tier);
$('psBody').innerHTML = partTabs() + `<div class="pstabs" role="tablist" aria-label="Pro Shop">${GE.SLOTS.map(s => `<button class="b" type="button" role="tab" data-tab="${s}" aria-selected="${s === k}">${GE.TAB[s]}</button>`).join('')}</div>` +
`${k === 'ball' ? '<p class="blurb">Free to choose.</p>' : ''}<p class="pnote" role="status">${esc(ps.note)}</p>` +
`<div class="psl">${shopCard(null, k)}${items.map(it => shopCard(it, k)).join('')}</div>` +
`<div class="pf"><button class="b" type="button" data-go="bag">‹ Back to Bag</button></div>`;
drawIcons($('psBody')); trStills($('psBody'));
if (ps.cmp) cmpOpen(ps.cmp); else $('psSheet').hidden = true;
}
function cmpOpen(id) {
const it = GE.byId[id], c = carNow() || {}; if (!it) return;
ps.cmp = id;
const cur = GE.byId[c.bag && c.bag[it.slot]], now = gearDelta(gearBag(c)), nb = bagWith(it, c), nw = gearDelta(nb), ln = lineOf(it, nb), cap = capLine(ln);
const keys = [...new Set([it.plus[0], it.minus[0], ...(cur ? [cur.plus[0], cur.minus[0]] : [])])], money = c.money || 0, short = it.price > money;
const rows = keys.map(k => { return `<div class="cmr"><b>${esc(GE.SKILL[k])}</b><span class="cmb"><small>Now</small>${barRow(k, now[k])}</span><span class="cmb"><small>New</small>${barRow(k, nw[k])}</span></div>`; }).join('');
$('psSheet').innerHTML = `<div class="shc" role="dialog" aria-modal="true" aria-labelledby="psSh"><h3 id="psSh" tabindex="-1">Compare · ${esc(GE.TAB[it.slot])}</h3>` +
`<p class="sub">${esc(it.name)} ${diaS(it.tier)} against your ${cur ? `${esc(cur.name)} ${diaS(cur.tier)}` : 'Standard'}</p>${trPic(it)}${rows}${cap ? `<p class="capl"><span class="ii" aria-hidden="true">i</span>${esc(cap)}</p>` : ''}` +
`<p class="sub">It counts from your next round, tour or practice.</p><p class="pr">${GE.money(it.price)} · you have ${GE.money(money)}${short ? ` · ${GE.money(it.price - money)} short` : ''}</p>` +
`<div class="pf"><button class="b" type="button" data-cmpx>Cancel</button><button class="b go" type="button" data-buy="${it.id}"${short ? ' disabled' : ''}>Buy</button></div></div>`;
$('psSheet').hidden = false; $('psSh').focus({ preventScroll: true }); trMove();
}
function cmpClose() { ps.cmp = null; $('psSheet').hidden = true; }
function gearEquip(id, k) {
const c = carNow(); if (!c) return false;
c.bag = c.bag || {}; if (id) { const it = GE.byId[id]; if (!it || (it.price && !(c.owned || []).includes(id))) return false; if (!it.price && !(c.owned || []).includes(id)) (c.owned = c.owned || []).push(id); c.bag[it.slot] = id; } else delete c.bag[k];
CR.save(c); return true;
}
function gearBuy(id) {
const c = carNow(), it = GE.byId[id]; if (!c || !it || (c.owned || []).includes(id) || (c.money || 0) < it.price) return false;
c.money -= it.price; (c.owned = c.owned || []).push(id); (c.bag = c.bag || {})[it.slot] = id;
CR.save(c); return true;
}
function goodsBuy(id) { const c = carNow(); if (!c || !G.Goods || !G.Goods.buy(c, id)) return false; CR.save(c); return true; }
function goodsUse(group, id) { const c = carNow(); if (!c || !G.Goods || !G.Goods.use(c, group, id)) return false; CR.save(c); return true; }
let roomJs = null;
function roomPage() {
const E = $('room'), go = () => { if (view === 'room') { paidFrom(SN.load()); if (aReady && GA.manifest().sounds.ui_wood_knock) GA.load(['ui_wood_knock']); const f = document.createElement('canvas'); f.width = f.height = 24; face(f, { look }, '#9fb7c2'); return G.Room.open(E, { SN, LR, car: carNow, buy: goodsBuy, use: goodsUse, face: f, name: fullName, course: cname, money: GE.money, ord, esc, sfx, motion: motionOn, url: VQ, again: (n, c) => cupReady().then(() => { const S = G.CupScene; if (view === 'room') S.open('lift', S.again(G.Cup.NAME, n, c, { name: fullName(), look, nat: c.nat || '' }), { still: !motionOn() }); }).catch(() => {}) }); } };
if (!G.Room && !roomJs) roomJs = new Promise((yes, no) => { const s = document.createElement('script'); s.src = VQ('engine/room.js'); s.onload = yes; s.onerror = () => { s.remove(); no(); }; document.head.append(s); });
(G.Room ? Promise.resolve() : roomJs).then(go).catch(() => { roomJs = null; if (view === 'room') { E.innerHTML = '<div class="empty"><b>The room did not load</b>Check the connection, then try again.<br><button class="b" type="button" data-go="room">Try again</button></div>'; } });
}
let cupJs = null;
const cupReady = () => (G.CupScene ? Promise.resolve() : (cupJs = cupJs || ['engine/bigflags.js', 'engine/cupscene.js'].reduce((q, u) => q.then(() => new Promise((yes, no) => { const s = document.createElement('script'); s.src = VQ(u); s.onload = yes; s.onerror = () => { s.remove(); no(new Error(u)); }; document.head.append(s); })), Promise.resolve()).catch(e => { cupJs = null; throw e; })));
window.__goods = { buy: goodsBuy, use: goodsUse, car: carNow };
$('bgBody').addEventListener('click', e => { if (e.target.closest('[data-yours]')) { ps.part = 'yours'; ps.note = ''; ps.cmp = null; show('shop'); return; } const r = e.target.closest('[data-slot]'); if (r) { ps.part = 'clubs'; ps.tab = r.dataset.slot; ps.note = ''; ps.cmp = null; show('shop'); } });
$('vShop').addEventListener('click', e => {
const t = e.target, tb = t.closest('[data-tab]'); if (YG && yClick(t)) return;
if (tb) { ps.tab = tb.dataset.tab; ps.note = ''; ps.cmp = null; sfx('ui_tick'); shopView(); const f = $('psBody').querySelector(`[data-tab="${ps.tab}"]`); if (f) f.focus(); return; }
const eq = t.closest('[data-equip]'); if (eq) { if (gearEquip(eq.dataset.equip, ps.tab)) { const it = GE.byId[eq.dataset.equip]; ps.note = WALKFIX ? `Equipped: ${it ? it.name : 'Standard'}.` : `${it ? it.name : 'Standard'}: in your bag.`; sfx('ui_gear_equip'); } else sfx('ui_error'); shopView(); return; }
const cm = t.closest('[data-cmp]'); if (cm) { sfx('ui_select'); cmpOpen(cm.dataset.cmp); return; }
if (t.closest('[data-cmpx]') || t.id === 'psSheet') { cmpClose(); sfx('ui_back'); return; }
const by = t.closest('[data-buy]'); if (by) { const it = GE.byId[by.dataset.buy], b0 = (carNow() || {}).bag, was = (GE.byId[b0 && b0[it.slot]] || { name: 'Standard' }).name; if (gearBuy(by.dataset.buy)) { ps.cmp = null; ps.note = WALKFIX ? `Bought: ${it.name}. ${was === it.name ? 'Equipped.' : `Equipped, in place of ${was}.`}` : `Bought: ${it.name}. It is in your bag.`; sfx('ui_gear_buy'); } else sfx('ui_error'); shopView(); }
});
$('psSheet').addEventListener('keydown', e => { if (e.key === 'Escape') { e.stopPropagation(); cmpClose(); const f = $('psBody').querySelector('[aria-selected="true"]'); if (f) f.focus(); } });
const SV = G.SponsorView || null;
function spStrip(s) { try { return SV && carNow() ? SV.strip(carNow(), s) : ''; } catch (e) { return ''; } }
function spSum(s) { try { return SV && carNow() ? Object.values(SV.pays(carNow(), s)).reduce((a, v) => a + (v || 0), 0) : 0; } catch (e) { return 0; } }
function spGoalLi(s) {
let g = null; try { g = SV && carNow() ? SV.goal(carNow(), s) : null; } catch (e) { g = null; } if (!g) return '';
return `<li class="spg" id="spGoal"><i class="${g.met ? 'ok' : 'no'}" aria-label="${g.met ? 'Met' : 'Not yet'}">${g.met ? '✓' : '·'}</i><span class="gi spi">${SV.badge(g.tier, 24, true)}</span><span class="gx"><span class="g1"><b>Keep ${esc(g.name)}</b></span>${meterRow({ kind: 'reach', value: g.n, target: g.m, status: g.met ? 'met' : 'live' }, g.short)}<span>${esc(upW(g.want))}</span></span></li>`;
}
const spLetterNew = s => { try { const c = carNow(); if (!SV || !c || !c.sp || c.sp.at !== String(s.id).slice(0, 24)) return null; return SV.letters(c, s).find(l => l.tier > (c.sp.seen || 0)) || null; } catch (e) { return null; } };
function spLetterNote(s) { const l = spLetterNew(s); return l ? `<button type="button" class="srow new" id="seSpLetter" data-letter="sp${l.tier}"><span class="rt">A letter from ${esc(SV.name(carNow(), l.tier))}</span><span class="rs">new</span><i class="dot" aria-hidden="true"></i></button>` : ''; }
function prizeBox(s) {
if (!GE) return '';
const L = (s.log || []).filter(n => n && n.t === 'ev' && n.stop !== 'q' && n.pos), sp = spStrip(s), P = sp ? SV.pays(carNow(), s) : {};
if (!L.length) return sp;
const rows = L.map(n => { const rt = SN.rt(s, n.stop) || {}; return `<li><span>${esc(rt.ev || n.stop)}</span><span>${n.pos === 1 && !n.tied ? 'Won' : posf(n.pos, n.tied)}</span><b>${GE.money(n.prize || 0)}</b>${sp ? `<b>${P[n.stop] != null ? GE.money(P[n.stop]) : '—'}</b>` : ''}</li>`; }).join('');
const pz = (s.money && s.money.me) || 0, spT = spSum(s);
return sp + `<ol class="prz${sp ? ' sp' : ''}">${sp ? '<li class="hd"><span></span><span></span><b>Prize</b><b>Sponsor</b></li>' : ''}${rows}<li class="tot"><span>Season ${s.n}</span><span></span><b>${GE.money(pz)}</b>${sp ? `<b>${GE.money(spT)}</b>` : ''}</li>${sp ? `<li class="tot all"><span>Money</span><span></span><b></b><b>${GE.money(pz + spT)}</b></li>` : ''}</ol><div class="pf"><button class="b go" type="button" data-go="shop">Pro Shop ›</button></div>`;
}
function refocus(sel) { const b = $('grBody').querySelector(sel); if (b && !b.disabled) b.focus(); else $('hPlayer').focus({ preventScroll: true }); }
$('grBody').addEventListener('click', e => {
const t = e.target;
if (!GR || traitsDue()) {
const remake = () => (GR ? pickTraits() : makeGolfer());
const m = t.closest('[data-mk]'); if (m) { if (hold.held) { hold.held = false; return; } stopHold(); if (!mkStep(m.dataset.mk, +m.dataset.d)) sfx('ui_error'); return; }
const bd = t.closest('[data-build]'); if (bd) { mk.alloc = { ...BUILDS[+bd.dataset.build][1] }; mk.note = ''; mk.ask = false; makeGolfer(); sfx('ui_confirm'); refocus(`[data-build="${bd.dataset.build}"]`); return; }
const tr = t.closest('[data-tr]'); if (!tr) return;
const id = tr.dataset.tr, i = mk.traits.indexOf(id); mk.ask = false;
if (i >= 0) { mk.traits.splice(i, 1); mk.note = ''; sfx('ui_tick'); }
else if (mk.traits.length >= 2) { mk.note = G.tapw('You have two traits. Tap one of them to put it back first.'); sfx('ui_error'); }
else if (mk.traits.length && GW.clash(mk.traits[0], id)) { mk.note = `${traitOf(mk.traits[0]).name} and ${traitOf(id).name} pull opposite ways: pick one of them.`; sfx('ui_error'); }
else { mk.traits.push(id); mk.note = ''; sfx('ui_select'); }
remake(); refocus(`[data-tr="${id}"]`); return;
}
if ($('vPlayer').classList.contains('t2')) {
const sk = t.closest('[data-sk]'), sh = t.closest('[data-sheet]');
if (sk) skillSheet(sk.dataset.sk); else if (sh) (sh.dataset.sheet === 'xp' ? xpSheet : traitSheet)();
return;
}
const b = t.closest('[data-buy]');
if (b) { const k = b.dataset.buy, c = GW.buy(GR, rate, k); if (c == null) { sfx('ui_error'); return; } gr.note = ''; GW.save(GR); store.set(KEYS.player, rate); snd('skill'); train(); hud(); refocus(`[data-buy="${k}"]`); return; }
const f = t.closest('[data-flaw]');
if (f) { const id = f.dataset.flaw; if (GW.flawStep(GR, id) == null) { sfx('ui_error'); return; } gr.note = ''; GW.save(GR); snd('flaw'); train(); hud(); refocus(`[data-flaw="${id}"]`); return; }
const co = t.closest('[data-coach]');
if (co) {
const k = co.dataset.coach;
if (GR.coach && GR.coach.id === k) return;
if (!GW.canHire(GR, seasonN())) { gr.note = `You've changed coach this season already. Next chance: season ${seasonN() + 1}.`; train(); sfx('ui_error'); refocus(`[data-coach="${k}"]`); return; }
gr.ask = { coach: k }; gr.note = ''; train(); sfx('ui_select'); $('coYes').focus();
}
});
$('grBar').addEventListener('click', e => {
const id = e.target.id;
if (id === 'mkGo') { const df = deferTraits(), err = GW.check(mk.alloc, df ? [] : mk.traits, { defer: df }); if (err) { mk.note = err; makeGolfer(); sfx('ui_error'); $('mkGo').focus(); return; } mk.ask = true; makeGolfer(); sfx('ui_select'); $('mkYes').focus(); return; }
if (id === 'mkNo') { mk.ask = false; makeGolfer(); sfx('ui_back'); $('mkGo').focus(); return; }
if (id === 'mkYes') {
const df = deferTraits(), { st, rate: r } = GW.make(mk.alloc, df ? [] : mk.traits, { cards: cards(), season: SN.load(), defer: df });
GR = st; for (const [k] of ATTRS) rate[k] = r[k]; store.set(KEYS.player, rate); GW.save(GR);
CAR.start = null; CAR.history = []; CR.start(CAR, ATTRS.map(([k]) => rate[k])); CR.save(CAR);
mk.alloc = {}; mk.traits = []; mk.ask = false; mk.note = ''; gr.note = 'Your career starts here. Sign a full 18 to earn your first XP.';
sfx(hasSnd('jng_item_get') ? 'jng_item_get' : 'ui_confirm', { volume: 0.6 }); train(); hud(); if (carStep()) { show('career'); return; } $('hPlayer').focus({ preventScroll: true }); return;
}
if (id === 'tpGo') { const err = GW.pairErr(mk.traits); if (err) { mk.note = err; pickTraits(); sfx('ui_error'); $('tpGo').focus(); return; } mk.ask = true; pickTraits(); sfx('ui_select'); $('tpYes').focus(); return; }
if (id === 'tpNo') { mk.ask = false; pickTraits(); sfx('ui_back'); $('tpGo').focus(); return; }
if (id === 'tpYes') {
if (!GW.setTraits(GR, mk.traits)) { mk.ask = false; mk.note = GW.pairErr(mk.traits) || ''; pickTraits(); sfx('ui_error'); return; }
GW.save(GR); mk.traits = []; mk.why = null; mk.ask = false; mk.note = ''; mk.picked = false; gr.note = 'Two traits, yours for good.';
sfx(hasSnd('jng_item_get') ? 'jng_item_get' : 'ui_confirm', { volume: 0.6 }); hud(); show('home'); if (handCheck()) setTimeout(handOver, 500); else setTimeout(() => greet(true), 600); return;
}
if (id === 'coNo') { const k = gr.ask && gr.ask.coach; gr.ask = null; train(); sfx('ui_back'); refocus(`[data-coach="${k}"]`); return; }
if (id === 'coYes') { const k = gr.ask && gr.ask.coach; gr.ask = null; if (k && GW.hire(GR, k, seasonN())) { GW.save(GR); snd('coach'); gr.note = `${GW.COACH[k].name} is your coach.`; } train(); hud(); refocus(`[data-coach="${k}"]`); }
});
const xp = { shown: GR ? GR.xp : 0, from: 0, busy: false };
function growPay() { const b = GR ? GR.xp : 0; growSync(); if (GR && GR.xp > b) { xp.busy = true; xp.from = b; $('meXp').textContent = fmtN(b); } }
function xpCount(from, to) {
const el = $('meXp'), box = $('meXpBox'), done = () => { xp.busy = false; xp.shown = to; el.textContent = fmtN(to); box.classList.remove('up'); };
if (!GR) { xp.busy = false; return; }
box.hidden = false; box.setAttribute('aria-label', `${fmtN(to)} XP to spend`);
if (to <= from || reduceMq.matches || view !== 'home') { done(); if (to > from && live() && GA.xp) GA.xp.settle(); return; }
const dur = Math.min(1600, 500 + (to - from) * 2), t0 = performance.now(), on = live() && GA.xp;
if (on) GA.xp.start(); box.classList.add('up');
const step = now => {
const p = Math.min(1, (now - t0) / dur); el.textContent = fmtN(from + (to - from) * (1 - Math.pow(1 - p, 3)));
if (on && GA.xp.update) GA.xp.update(p);
if (p < 1) requestAnimationFrame(step); else { done(); if (on) GA.xp.settle(); }
};
requestAnimationFrame(step);
}
function growNews() {
if (!GR || !GR.news || !GR.news.length) return null;
const N = GR.news.filter(x => x.t !== 'rust' || rate[x.k] <= x.to), cardsN = N.filter(x => x.t === 'card'), ev = N.find(x => x.t === 'event');
const n = first(), sum = fmtN(cardsN.reduce((a, x) => a + x.xp, 0)), was = t => N.filter(x => x.t === t);
let out = null, told = [];
if (ev || cardsN.length) {
told = [...cardsN, ...(ev ? [ev] : [])];
out = (ev ? `${ev.lines[0] ? placeW(ev.lines[0][0]) : 'A good week'} at ${theEv(evOf(ev, SEASON))}: ${fmtN(ev.xp)} XP${cardsN.length ? `, and ${sum} for your card${cardsN.length > 1 ? 's' : ''}` : ''}.`
: cardsN.length === 1 ? `That card at ${spoke(cardsN[0].course)} earned ${sum} XP, ${n}.` : `Your last ${cardsN.length} cards earned ${sum} XP, ${n}.`) + ' Spend it on your skills.';
} else if (was('rust').length) {
told = was('rust'); const K = [...new Set(told.map(x => ATTRS.find(a => a[0] === x.k)[1].toLowerCase()))];
out = `Your ${K.join(' and ')} ${K.length > 1 ? 'have' : 'has'} gone rusty: a bit of training will sort that.`;
} else if (was('practice-used').length) { told = was('practice-used'); out = 'That practice card was for the record: practice XP comes once between events.'; }
else if (was('coach').length) { told = was('coach'); if (GR.coach) out = `${GW.COACH[told[0].id].name.replace(/^Dr /, '')} says the work is paying off.`; }
GR.news = N.filter(x => !told.includes(x)); GW.save(GR);
return out;
}
const TEAM2 = !/[?&]oldcaddie\b/.test(location.search);
const C2 = {
callum: ["Wind's off the left. Or was, a minute ago.", 'Birdies lift you more', '10% more XP from everything'],
rab: ['If I raise an eyebrow, take one more.', "A missed fairway can't rattle you", 'Power rusts half as fast'],
priya: ["Carry, roll, wind. I'll do the math.", 'Big shots weigh less on you', 'Accuracy rusts half as fast'],
agnes: ['It\'s "fewer putts", dear. Shoulders square.', 'You never drop below Uneasy', 'All skills rust a quarter slower'],
hamish: ["Forty years a caddie. I've seen worse.", 'Steadier in strong wind or rain', '10% more XP from course goals'],
dougie: ["No rush. The green's not going anywhere.", 'A double is forgotten sooner', 'Control rusts half as fast'],
mei: ["Three inks. Red is where we don't go.", "Steadier on holes you've parred", '15% more XP from goals you meet'],
kwame: ["Quiet hands. We'll get it up and down.", 'Steadier after a missed green', 'Short game rusts half as fast'],
isla: ["I've played it in my head. We did all right.", 'You start every round steadier', '10% more XP for a signed card'],
moira: ['The green tells you. I just read it out.', 'A three-putt shakes you less', 'Putting rusts half as fast'],
tomasz: ['I came for a summer. That was ten years ago.', 'Steadier on the last three holes', '15% more XP from final rounds'],
eilidh: ["I'll talk all day. Just not while you putt.", 'You calm down twice as fast', '20% more XP from practice rounds'],
};
const C2C = {
lindqvist: ["Everyone rushes. We'll count it out loud.", 'Swing coach', 'Power and tempo', 'Those cost 20% less XP to train', 'Up to +3 over 20 rounds together'],
ode: ["The flag's too big. Aim at something small.", 'Ball-striking coach', 'Accuracy and distance control', 'Those cost 20% less XP to train', 'Up to +3 over 20 rounds together'],
galvan: ['Missed the green? Good. Now it gets fun.', 'Short game coach', 'Short game and putting', 'Those cost 20% less XP to train', 'Up to +3 over 20 rounds together'],
aoki: ['Short putts. Dull, until you need one.', 'Putting coach', 'Putting', 'It costs 30% less XP to train', 'Up to +4 over 20 rounds together'],
rourke: ['Driver, wedge, putter, kettle. I do it all.', 'All-around coach', 'Every skill', 'All of them cost 8% less XP', '+1, then +2 on your weakest two'],
grey: ['What do you tell yourself after a bad one?', 'The mind', 'Calm under pressure', 'Flaw work costs 25% less XP', 'A steadier start after 10 rounds'],
};
const c2 = { at: { caddie: null, coach: null }, ask: false, bags: {}, img: {}, k: 0 };
const c2Kind = () => (view === 'coach' ? 'coach' : 'caddie'), c2Mid = () => { const r = LR.current(); return r && !r.done && r.holes.length ? r : null; };
const c2Own = () => (c2Kind() === 'coach' ? (GR && GR.coach ? GR.coach.id : null) : prof.caddie), c2Ids = () => Object.keys(c2Kind() === 'coach' ? C2C : C2);
const c2Who = id => (c2Kind() === 'coach' ? C.coach(id) : C.caddies.find(c => c.id === id));
const c2Name = id => (c2Kind() === 'coach' ? GW.COACH[id].name : c2Who(id).name), c2Short = id => { const n = c2Name(id); return /^Dr /.test(n) ? 'Dr ' + shortName(n) : /^Old /.test(n) ? shortName(n) : n.split(' ')[0]; };
function c2Bag(c, key = c.id) {
if (c2.bags[key]) return c2.bags[key];
const p = C.pose(c), F = FRONT, o = { ...C.outfit(c), lefty: false }, off = [-30 * F[1], 0, 30 * F[0]], put = s => R.render({ ...p, bag: p.bag && p.bag.map(v => v.map((q, i) => q + s * off[i])) }, o, { F }, { w: 120, h: 56, anchor: [0, 0, 0] });
const s = bake(put(1)), im = s.img, D = im.getContext('2d').getImageData(0, 0, im.width, im.height).data, W = im.width, H = im.height, full = x => { for (let y = 0; y < H; y++) if (D[(y * W + x) * 4 + 3]) return true; return false; };
const runs = []; for (let x = 0, r = null; x <= W; x++) { const f = x < W && full(x); if (f && !r) r = [x, x]; else if (f) r[1] = x; else if (r) { runs.push(r); r = null; } }
runs.sort((a, b) => Math.abs((b[0] + b[1]) / 2 - s.ax) - Math.abs((a[0] + a[1]) / 2 - s.ax)); const [l, r] = runs[0]; let t = 0, b = H - 1; const row = y => { for (let x = l; x <= r; x++) if (D[(y * W + x) * 4 + 3]) return true; return false; };
while (!row(t)) t++; while (!row(b)) b--;
const cv = document.createElement('canvas'); cv.width = r - l + 1; cv.height = b - t + 1; cv.getContext('2d').drawImage(im, -l, -t); return (c2.bags[key] = cv);
}
function c2Rows(id) { const w = c2Who(id), p = C.portrait(w), cv = document.createElement('canvas'), x = cv.getContext('2d'); cv.width = cv.height = 24;
p.rows.forEach((row, y) => [...row].forEach((ch, i) => { const col = p.pal[ch]; if (col) { x.fillStyle = col; x.fillRect(i, y, 1, 1); } })); return cv; }
function c2Stage() {
const st = $('c2St'), P = $('c2P'); if (!st || !P.clientHeight || !st.clientHeight) return;
const W = P.clientWidth, tall = matchMedia('(min-height:760px) and (orientation:portrait)').matches, kw = clamp(Math.floor((W - 172) / 27), 5, 9); P.style.maxHeight = tall ? kw * 28 + 4 + 'px' : '';
const H = P.clientHeight, id = c2.at[c2Kind()], k = tall ? Math.min(kw, Math.max(5, Math.floor(H / 25))) : H < 230 ? clamp(Math.floor(H / 24), 2, 5) : clamp(Math.min(Math.floor((W - 172) / 27), Math.floor(H / 30)), 5, 9), w = Math.min(30 * k, Math.max(24 * k, W - 172)), hk = k / 2;
c2.k = k; P.style.setProperty('--c2w', w + 'px');
const cw = Math.ceil(w / k), ch = Math.ceil(H / k), cv = $('c2Cv'), x = cv.getContext('2d'), fx = Math.floor(w / k) - 24; cv.dataset.x = fx; cv.width = cw; cv.height = ch; cv.style.width = cw * k + 'px'; cv.style.height = ch * k + 'px';
st.style.backgroundSize = `${128 * hk}px ${320 * hk}px`; st.style.backgroundPosition = `${Math.round(w / 2 - 61 * hk)}px ${Math.round(H - 176 * hk)}px`;
const bg = $('c2Bg'), has = c2Kind() === 'caddie' && id === prof.caddie; bg.hidden = !has;
if (has) { const b = YG ? yBag(yUse('cover'), yUse('bag'), c2Who(id)) : c2Bag(c2Who(id)), top = Math.max(0, ch - b.height + 3), y = bg.getContext('2d'); bg.width = b.width; bg.height = ch; y.drawImage(b, 0, top); bg.style.width = b.width * k + 'px'; bg.style.height = ch * k + 'px'; }
x.drawImage(c2.img[id] || (c2.img[id] = c2Rows(id)), fx, ch - 24);
}
function c2Exact(id) {
const s = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
if (c2Kind() === 'caddie') { const c = GW.cad(id), n = cards().filter(x => x.done !== false && !x.quit && x.caddie === id).length; return [`${ATTRS.find(a => a[0] === c.skill[0])[1]} +${c.skill[1]} · ${n ? s(n, 'round') + ' together' : 'no rounds together yet'}`, c.mind, c.grow]; }
const c = GW.COACH[id], own = GR && GR.coach && GR.coach.id === id, T = [];
if (c.mind) T.push(`Working on a flaw: ${Math.round(c.flawDisc * 100)}% less XP.`, `After ${c.steps[0][0]} season rounds you start each round ½ step steadier; after ${c.steps[1][0]}, on pressure shots bad nerves count 1.35×, not 1.5×.`);
else T.push(`Training: ${Math.round(c.disc * 100)}% less XP.`, (c.low ? `+${c.steps[0][1]} on every skill after ${c.steps[0][0]} season rounds; +${c.steps[1][1]} on your ${NUMW[c.low]} lowest after ${c.steps[1][0]}` : c.steps.map(([n, b], i) => `+${b} after ${n}${i ? '' : ' season rounds'}`).join(', ')) + '.');
if (own) T.push(`${s(GR.coach.n | 0, 'season round')} together so far.`); return T;
}
function c2Facts(held) {
const id = c2.at[c2Kind()], F = $('c2F'), n = c2Kind() === 'caddie', li = (a, b, c = '', d = '') => `<dt>${a}</dt><dd${c}>${b}${d}</dd>`; F.classList.toggle('c2co', !n); F.classList.toggle('on', !!held);
if (held) { F.innerHTML = c2Exact(id).map(t => `<dd>${esc(t)}</dd>`).join(''); return; }
if (n) { const c = GW.cad(id), q = C2[id]; F.innerHTML = li('Skill', `${ATTRS.find(a => a[0] === c.skill[0])[1]} +${c.skill[1]}`, ' class="g"', `<small>${SKLINE[c.skill[0]]}</small>`) + li('Nerve', esc(q[1])) + li('Growth', esc(q[2])); }
else { const q = C2C[id]; F.innerHTML = li('Teaches', q[2], ' class="g"') + li('Cheaper', q[3]) + li('Adds', q[4]); }
$('c2X').textContent = 'In numbers: ' + c2Exact(id).join(' ');
}
function c2Bar() {
const kind = c2Kind(), id = c2.at[kind], own = c2Own(), me = id === own, nm = c2Short(id), B = $('c2B'), ask = c2.ask && !me; $('c2').classList.toggle('ask', ask);
if (kind === 'caddie') { const m = c2Mid(); B.innerHTML = me ? `<p class="c2h">${m && m.caddie && m.caddie !== id ? 'Carrying from your next round' : 'Carrying your bag'}</p>` : `<button class="b go" type="button" id="c2Go">Give ${esc(nm)} the bag</button>`; return; }
const can = GW.canHire(GR, seasonN()), old = GR.coach ? GW.COACH[GR.coach.id].name.split(' ')[0] : '';
B.innerHTML = me ? '<p class="c2h">Your coach</p>' : !can ? `<p class="c2h n">Next change in season ${seasonN() + 1}</p>` : !ask ? `<button class="b go" type="button" id="c2Go">Hire ${esc(nm)}</button>`
: `<p class="c2q" id="c2Q" tabindex="-1">Hire ${esc(nm)}? You can change once a season.${old ? ` Your rounds with ${esc(old === 'Dr' ? 'Dr Grey' : old)} start again from nothing.` : ''}</p><div class="c2y"><button class="b" type="button" id="c2No">Not yet</button><button class="b go" type="button" id="c2Yes">Hire ${esc(nm)}</button></div>`;
}
function c2Faces() { const kind = c2Kind(), own = c2Own(), at = c2.at[kind];
for (const b of $('c2G').children) { const id = b.dataset.c2; b.setAttribute('aria-pressed', String(id === at)); b.classList.toggle('own', id === own); b.setAttribute('aria-label', c2Name(id) + (id === own ? (kind === 'caddie' ? ', carrying your bag' : ', your coach') : '')); } }
function c2Card() {
const kind = c2Kind(), id = c2.at[kind], own = c2Own(), m = c2Mid(), n = kind === 'caddie' ? cards().filter(x => x.done !== false && !x.quit && x.caddie === id).length : 0, rds = q => q + (q === 1 ? ' round' : ' rounds') + ' together';
$('c2N').textContent = c2Name(id); $('c2L').textContent = (kind === 'caddie' ? C2 : C2C)[id][0];
$('c2S').textContent = kind === 'coach' ? (id === own ? `Your coach · ${(GR.coach.n | 0) + (GR.coach.n === 1 ? ' round' : ' rounds')}` : C2C[id][1]) : m && m.caddie && (id === own || id === m.caddie) && own !== m.caddie ? (id === own ? 'From your next round' : 'Carrying this round') : id === own ? 'Carrying your bag' : m ? 'From your next round' : n ? rds(n) : 'New to you';
c2Facts(); c2Bar(); c2Faces(); c2Stage(); if (TEE.m) teeScene(); const N = $('c2N'); N.style.fontSize = ''; for (let q = 23; q > 17 && N.scrollWidth > N.clientWidth; q--) N.style.fontSize = q + 'px';
const L = $('c2L'); L.style.fontSize = ''; for (let q = 16; q > 13 && L.offsetHeight > 74; q--) L.style.fontSize = q + 'px';
}
function pick2() {
const kind = c2Kind(), G2 = $('c2G'), V = $('vCaddie'); V.classList.add('c2v'); $('hCaddie').textContent = kind === 'caddie' ? 'Caddie' : 'Coach'; $('cdNow').textContent = '';
if (!c2.at[kind]) c2.at[kind] = c2Own() || c2Ids()[0];
if (G2.dataset.k !== kind) { G2.dataset.k = kind; G2.setAttribute('aria-label', kind === 'caddie' ? 'Caddies' : 'Coaches'); G2.innerHTML = c2Ids().map(id => `<button type="button" data-c2="${id}"><canvas class="px" width="24" height="24"></canvas><span aria-hidden="true">${esc(c2Short(id))}</span></button>`).join(''); for (const b of G2.children) face(b.firstChild, c2Who(b.dataset.c2)); }
$('c2').classList.toggle('c2co', kind === 'coach'); c2Card();
}
function c2Look(id, dir) { const kind = c2Kind(); if (id === c2.at[kind]) return; c2.at[kind] = id; if (c2.ask) { c2.ask = false; ASKB.free(); } c2Card(); sfx('ui_tick');
if (dir && motionOn() && $('c2P').animate) $('c2P').animate([{ transform: `translateX(${dir * 40}px)`, opacity: .3 }, { transform: 'none', opacity: 1 }], { duration: 160, easing: 'ease-out' }); }
const c2Step = d => { const I = c2Ids(), i = I.indexOf(c2.at[c2Kind()]); c2Look(I[(i + d + I.length) % I.length], d); };
function c2Give() {
const id = c2.at.caddie, was = prof.caddie; if (id === was) return;
const cell = q => $('c2G').querySelector(`[data-c2="${q}"]`), a = cell(was).getBoundingClientRect(), b = cell(id).getBoundingClientRect();
prof.caddie = id; saveProf(); cadS = null; c2Card(); hud(); sfx(hasSnd('jng_item_get') ? 'jng_item_get' : 'ui_confirm', { volume: 0.6 }); $('c2X').textContent = `${c2Name(id)} ${c2Mid() ? 'has your bag from your next round' : 'has your bag'}.`; $('c2N').focus({ preventScroll: true });
if (motionOn() && cell(id).animate) { const i = document.createElement('i'); cell(id).append(i); i.className = 'fly'; cell(id).classList.add('fl');
i.animate([{ transform: `translate(${a.left - b.left}px,${a.top - b.top}px)` }, { transform: `translate(${(a.left - b.left) / 2}px,${(a.top - b.top) / 2 - 14}px) scale(1.5)`, offset: .5 }, { transform: 'none' }], { duration: 480, easing: 'ease-in-out' }).onfinish = () => { i.remove(); cell(id).classList.remove('fl'); };
$('c2Bg').animate([{ transform: 'translateX(-110%)' }, { transform: 'translateX(-110%)', offset: .35 }, { transform: 'translateX(6%)', offset: .85 }, { transform: 'none' }], { duration: 500, easing: 'ease-out' }); }
nextFrame(redraw);
}
function c2Off() { if (!TEAM2 || !c2.ask || view !== 'coach') return false; c2.ask = false; c2Bar(); c2Stage(); sfx('ui_back'); $('c2Go').focus({ preventScroll: true }); return true; }
if (TEAM2) {
VIEWS.coach.el = 'vCaddie'; VIEWS.coach.render = VIEWS.caddie.render = pick2;
const box = document.createElement('div'); box.id = 'c2'; box.innerHTML = '<div class="c2p" id="c2P"><div class="c2s" id="c2St" aria-hidden="true"><canvas class="px" id="c2Bg" hidden></canvas><canvas class="px" id="c2Cv"></canvas></div><div class="c2t"><h3 id="c2N" tabindex="-1"></h3><p id="c2S"></p><q id="c2L"></q></div></div><dl class="c2f" id="c2F" tabindex="0" aria-label="What they bring. Hold for the numbers"></dl><p class="c2x" id="c2X" role="status"></p><div class="c2g" id="c2G" role="group"></div><div class="c2b" id="c2B"></div>';
$('vCaddie').append(box);
$('c2G').addEventListener('click', e => { const b = e.target.closest('[data-c2]'); if (b) c2Look(b.dataset.c2); });
$('c2G').addEventListener('keydown', e => { const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -6, ArrowDown: 6 }[e.key], G2 = $('c2G').children, i = [...G2].indexOf(document.activeElement); if (!d || i < 0) return; e.preventDefault(); if (G2[i + d]) { G2[i + d].focus(); c2Look(G2[i + d].dataset.c2); } });
$('c2B').addEventListener('click', e => { const id = e.target.id;
if (id === 'c2Go') { if (view === 'caddie') { c2Give(); return; } c2.ask = true; ASKB.open(); c2Bar(); c2Stage(); sfx('ui_select'); $('c2Yes').focus({ preventScroll: true }); }
else if (id === 'c2No') { ASKB.free(); c2Off(); }
else if (id === 'c2Yes') { const k = c2.at.coach; c2.ask = false; ASKB.free(); if (GW.hire(GR, k, seasonN())) { GW.save(GR); snd('coach'); } c2Card(); hud(); $('c2X').textContent = `${c2Name(k)} is your coach.`; $('c2N').focus({ preventScroll: true }); } });
{ const F = $('c2F'); let t = 0; const on = () => { F.style.minHeight = F.offsetHeight + 'px'; c2Facts(true); }, off = () => { clearTimeout(t); t = 0; if (F.classList.contains('on')) { F.style.minHeight = ''; c2Facts(); } };
F.addEventListener('pointerdown', e => { if (!e.button) { clearTimeout(t); t = setTimeout(on, 220); } }); for (const v of ['pointerup', 'pointercancel', 'pointerleave', 'blur']) F.addEventListener(v, off); F.addEventListener('contextmenu', e => e.preventDefault());
F.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && !e.repeat) { e.preventDefault(); on(); } }); F.addEventListener('keyup', off); }
{ const P = $('c2P'); let d = null; ownDrag(P);
P.addEventListener('pointerdown', e => { if (!e.button) { d = { x: e.clientX, y: e.clientY }; try { P.setPointerCapture(e.pointerId); } catch (er) { } } });
P.addEventListener('pointermove', e => { if (d && motionOn()) P.style.transform = `translateX(${clamp((e.clientX - d.x) * .5, -50, 50)}px)`; });
P.addEventListener('pointercancel', () => { d = null; P.style.transform = ''; });
P.addEventListener('pointerup', e => { if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; d = null; P.style.transform = ''; if (Math.abs(dx) > 36 && Math.abs(dx) > Math.abs(dy)) c2Step(dx < 0 ? 1 : -1); }); }
new ResizeObserver(() => { if (view === 'caddie' || view === 'coach') c2Stage(); }).observe($('c2P'));
}
function caddies() {
const box = $('cdList'); box.replaceChildren();
const cur = LR.current(), mid = cur && !cur.done && cur.holes.length ? cur : null, midCad = mid && C.caddies.find(c => c.id === mid.caddie);
$('cdNow').textContent = 'On your bag: ' + caddie().name + (mid && midCad && midCad.id !== prof.caddie ? ` from your next round · ${midCad.name} carries on through the round you're playing` : mid ? ' · a change here counts from your next round' : '');
for (const c of C.caddies) {
const on = c.id === prof.caddie, b = document.createElement('button'); b.type = 'button'; b.setAttribute('role', 'radio'); b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1;
const f = document.createElement('canvas'); f.width = f.height = 24; f.className = 'px'; f.style.cssText = 'width:64px;height:64px;border-radius:50%'; face(f, c);
const t = document.createElement('div');
const ed = GW && GW.cad(c.id), sk = ed && ed.skill ? ATTRS.find(a => a[0] === ed.skill[0]) : null;
t.innerHTML = `<b>${esc(c.name)}</b><span>${esc(c.blurb || '')}</span>` + (ed ? `<span class="cdx">${sk ? `<b>+${ed.skill[1]} ${esc(sk[1].toLowerCase())}</b>` : ''}${ed.mind ? ` · ${esc(ed.mind)}` : ''} · ${esc(ed.grow)}</span>` : '') + (on ? '<em>On your bag</em>' : '');
b.append(f, crop(castBaked(c), 'full', 2), t);
b.onclick = () => { if (prof.caddie === c.id) return; prof.caddie = c.id; saveProf(); cadS = null; caddies(); hud(); redraw(); sfx('jng_item_get', { volume: 0.6 }); greet(true); $('cdList').querySelector('[aria-checked=true]').focus(); };
box.append(b);
}
}
$('cdList').addEventListener('keydown', e => {
if (!['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return;
const bs = [...$('cdList').children], i = bs.indexOf(document.activeElement); if (i < 0) return;
e.preventDefault(); bs[(i + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : bs.length - 1)) % bs.length].click();
});
const SN = G.Season;
const theEv = ev => (/^the /i.test(ev || '') ? ev : 'the ' + (ev || 'event'));
const evOf = (x, s) => (!x ? '' : G.Cup && (x.evk === 'cup' || x.stop === 'cup') ? G.Cup.NAME : x.evk ? NM.event(x.evk) : (SN.rt(s && (!x.id || s.id === x.id) ? s : null, x.stop) || {}).ev || x.ev || '');
const se = { stop: null, all: false, pall: false, lead: 'sgTot', ask: null, news: [], paper: false, said: [], rows: {}, hz: null };
let SEASON = null, SNEED = null;
function seasonSync() { SEASON = SN.load(); SNEED = SEASON ? SN.sync(SEASON, LR) : null; if (SNEED) SEASON = SNEED.s;
if (SNEED && SNEED.need === 'playoff') { SN.lastCard(SEASON, SN.seeded(SEASON.id + ':lastcard')() < 0.4, { off: true }); SNEED = SN.sync(SEASON, LR); SEASON = SNEED.s; }
if (G.Cup && G.Cup.on && SEASON && SEASON.cup) try { G.Cup.sync(SEASON, LR); } catch (e) { console.error(e); }
carVs(SEASON); try { natSync(); lettersSync(SEASON); firstsQuiet(SEASON); } catch (e) { } return SNEED; }
const seasonCard = r => !!(r && !r.done && r.sday && r.holes && (r.holes.length || midOf(r)));
function midOf(r) { const m = r && !r.done && (r.mid || (LR.mid && LR.mid(r))); if (!m || typeof m !== 'object') return null; const hole = Math.round(+m.hole), shot = Math.round(+m.shot); return shot >= (m.play ? 1 : 2) && shot < 40 && hole === (poHole(r) || LR.next(r)) ? { hole, shot, in: !!m.in } : null; }
const midWords = m => `hole ${m.hole}${m.in ? '' : `, shot ${m.shot}`}`;
const QN = ['no', 'one', 'two', 'three', 'four'];
const qDays = s => (s && s.stops[0] ? SN.daysOf(s.stops[0]) : 2), qShort = s => qDays(s) <= 2;
const qRule = s => (!s || qShort(s) ? `Top ${SN.QLINE} and ties earn a card` : 'Top 5 and ties earn a card');
const qMissed = s => !!(s && s.done && s.me.status === 'out' && s.q && s.q.short);
function poHole(r) { const P = r && r.playoff; if (!P || !P.live || P.winner || !Array.isArray(P.holes)) return 0; const i = P.played.length, c = P.then || P.holes; return i < P.holes.length ? P.holes[i] : c[(i - P.holes.length) % c.length]; };
const YEAR_XP = 150;
function qLineOf(s, B) {
if (!qShort(s)) return null;
if (s.q && s.q.short) return s.q.line;
const live = B.rows.filter(r => !r.st); return B.days && live.length >= SN.QLINE ? live[SN.QLINE - 1].tp : null;
}
function yearAway(s) {
if (!GR || !qMissed(s)) return 0;
const key = `${s.id}:year`; if (key in GR.ev) return GR.ev[key];
GR.ev[key] = YEAR_XP; GR.xp += YEAR_XP; GR.earned += YEAR_XP;
GR.log.unshift({ t: 'event', stop: 'year', xp: YEAR_XP, lines: [['A year on the small tour', YEAR_XP, 'event']], at: Date.now() }); if (GR.log.length > 80) GR.log.length = 80;
GW.save(GR); return YEAR_XP;
}
const sName = cid => (cid === 'me' ? fullName() : SEASON ? SN.name(SEASON, cid) : cid);
const sgf = (v, d = 2) => (v == null ? '—' : (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v).toFixed(d));
const posf = (pos, tied) => (pos == null ? '' : (tied ? 'T' : '') + pos);
const hasSnd = id => { try { const m = GA && GA.manifest(); return !!(m && m.sounds && m.sounds[id]); } catch (e) { return false; } };
const FLAGU = new Map();
function flagImg(nat) {
if (!nat) return '';
if (!FLAGU.has(nat)) {
let u = ''; try { const p = C.flag(nat); if (p && p.rows) { const c = document.createElement('canvas'); c.width = p.rows[0].length; c.height = p.rows.length; const x = c.getContext('2d'); p.rows.forEach((row, y) => [...row].forEach((ch, i) => { const col = p.pal[ch]; if (col) { x.fillStyle = col; x.fillRect(i, y, 1, 1); } })); u = c.toDataURL(); } } catch (e) { }
FLAGU.set(nat, u);
}
const u = FLAGU.get(nat); return u ? `<img class="fl" src="${u}" alt="${esc(nat)}" title="${esc(nat)}">` : '';
}
const stopArt = id => { const d = CD[id], th = d && d.thumb; return th ? `<img src="${artSrc(th.src)}" alt="" decoding="async">` : ''; };
function stopLine(s, i) {
const st = s.stops[i], rt = SN.route(s)[i], at = s.at.s;
if (!s) return '';
if (st.done) {
if (!st.entrants.includes('me')) return i === 0 ? 'Not needed: you hold a card' : 'Not in the field';
const m = st.res.find(x => x.cid === 'me');
if (st.st.me === 'wd') return 'Withdrew';
return `${st.sim ? 'Simulated · ' : ''}${m.pos === 1 && !m.tied ? 'Won' : posf(m.pos, m.tied)}${rt.mult ? ` · ${pt1(m.pts)} pts${m.prize && GE ? ' · ' + GE.money(m.prize) : ''}` : i === 0 ? (s.q.cards.includes('me') ? (s.q.po ? ' · the last card' : ' · card earned') : ' · no card') : ''}`;
}
if (i === at && !s.done) return SN.meIn(s, i, s.at.d) ? `Next: ${SN.ROUNDN[SN.dayId(s, i, s.at.d)]} · ${SN.DAYN[SN.dayId(s, i, s.at.d)]}` : 'Under way';
return rt.k === 'q' ? qRule(s) : rt.fill === 'sim' ? 'Simulated: the course is being built' : rt.k === 'f' ? 'Double points' : rt.major ? 'Major · ×1.5 points' : '';
}
function routeHtml(s) {
return `<ol class="sroute" aria-label="The season's route">${SN.route(s).map((rt, i) => {
const cur = s && !s.done && i === s.at.s, sel = s && (se.stop == null ? cur : se.stop === i), st = s && s.stops[i];
const cls = ['so', cur ? 'cur' : '', st && st.done ? 'done' : '', rt.k !== 'e' ? 'key' : ''].join(' ').trim();
const inner = `<span class="art">${stopArt(rt.course)}</span><span class="t"><small>${esc(rt.short)}${rt.date ? ' · ' + esc(SN.dates(rt)) : ''}</small><b>${esc(rt.ev)}</b><span>${esc(cname(rt.course))}</span><em>${esc((s ? stopLine(s, i) : rt.k === 'q' ? qRule(null) : rt.k === 'f' ? 'Double points' : rt.major ? 'Major · ×1.5 points' : '') || '\u200b')}</em></span>`;
return `<li>${s && st.entrants ? `<button type="button" class="${cls}" data-so="${i}" aria-pressed="${!!sel}">${inner}</button>` : `<div class="${cls}">${inner}</div>`}</li>`;
}).join('')}</ol>`;
}
function seasonStory(s) {
if (s.done) return s.me.status === 'out' ? `${s.q && s.q.po ? 'The last card went the other way over three holes' : 'You missed your card at the Qualifier'}. ${s.awards && s.awards.champion.length ? sName(s.awards.champion[0]) + ' won the season.' : ''}` : `You finished ${ord(s.me.rank || 0)} on the points list${s.me.keep ? ' and keep your card' : ' and lose your card: next season starts at the Qualifier'}.`;
const i = s.at.s, st = s.stops[i], rt = SN.route(s)[i], d = s.at.d;
const B = SN.board(s, i), me = B.rows.find(r => r.cid === 'me');
const nIn = st.entrants ? st.entrants.length : 0;
if (!d || !me) return rt.k === 'q' ? (qShort(s) ? `${nIn} players without a card, ${qDays(s) > 1 ? 'two rounds' : 'one round'}. The top ${SN.QLINE} and ties earn cards. Finish within ${QN[SN.QBAND]} shots of the line and you play three more holes for the last one.` : `The ${nIn - (st.entrants.includes('me') ? 1 : 0)} tour pros without a card, four rounds. The top five and ties earn cards.`) : rt.k === 'f' ? `${nIn ? nIn : 'Fifty-three'} players, double points. The points list after Sunday decides the season.` : `${nIn ? nIn : 'Fifty-three'} players.${rt.major ? ' A major: ×1.5 points.' : ''} Sunday goes out in Saturday's order, the leaders last.`;
const tp = me.tp, live = B.rows.filter(r => !r.st), lead = live[0];
const here = `You're ${posf(me.pos, me.tied)} at ${fmtPar(tp)}`;
if (rt.k === 'q' && qShort(s)) { const line = live[Math.min(SN.QLINE, live.length) - 1].tp, gap = tp - line; return `${here}. The line is ${fmtPar(line)}: you're ${gap < 0 ? `${-gap} inside it` : gap > 0 ? `${gap} outside it` : 'right on it'}, with one round to play.`; }
if (rt.k === 'q') { const fifth = live[Math.min(4, live.length - 1)]; const gap = tp - fifth.tp; return `${here}. ${gap <= 0 ? `Inside the top five${me.pos <= 5 && gap < 0 ? ` by ${-gap}` : ''}` : `${gap} outside the top five`}, ${4 - d} round${4 - d > 1 ? 's' : ''} to play.`; }
const sun = st.sun && rt.k !== 'q' ? (st.sun.last ? ' You go out in the last group on Sunday.' : ` On Sunday you go out in group ${st.sun.group} of ${st.sun.groups}.`) : '';
if (me.pos === 1) { const next = live.find(r => r.cid !== 'me'); return (me.tied ? `You share the lead at ${fmtPar(tp)}.` : `You lead by ${next ? next.tp - tp : 0} at ${fmtPar(tp)}.`) + sun; }
return `${here}, ${tp - lead.tp} behind ${sName(lead.cid)}.` + sun;
}
function firstsFrom(raw, s) {
if (!raw.length || !CAR) return; let any = false;
const put = (k, n) => { if (CR.first(CAR, k, { season: s.n, stop: n.stop || '', relaxed: !!(n.relaxed || s.relaxed) })) any = true; };
for (const n of raw) {
if ((n.t === 'q' && n.me === 'card') || (n.t === 'qpo' && n.won)) put('card', { stop: 'q', relaxed: !!(s.q && s.q.relaxed) });
if (n.t === 'ev' && n.stop === 'q' && n.won) put('qwon', n);
if (n.t === 'sat' && n.last) put('lastGroup', n);
if (n.t === 'ev' && n.pos && n.stop !== 'q') { put('event', n); if (n.pos <= 10) put('top10', n); if (n.pos <= 3) put('top3', n); if (n.won) { put('win', n); if (n.major) put('major', n); if (n.stop === 'final') put('final', n); } }
if (n.t === 'end') { if (n.keep) put('kept', n); if (s.awards && Array.isArray(s.awards.champion) && s.awards.champion.includes('me')) put('champion', n); }
}
if (any) CR.save(CAR);
}
function firstsQuiet(s) {
if (!CAR) return; let any = false;
const put = (k, o) => { if (CR.first(CAR, k, o)) any = true; };
if (CAR.flash.done === 'played') put('pure', { at: CAR.flash.at, stop: 'flash' });
for (const k of ['rival', 'friend']) if (CR.record(CAR, k).w > 0) put(k === 'rival' ? 'beatRival' : 'beatFriend', { season: s ? s.n : 1 });
const L = cards();
for (let i = L.length - 1; i >= 0; i--) {
const r = L[i], H = r.holes || [], full = H.length >= 18, o = { at: r.finished, season: s ? s.n : 1, stop: (r.season && r.season.stop) || '', relaxed: !!r.relaxed };
put('course:' + r.course, o);
if (full && H.every(h => h.s <= h.par)) put('nobogey', o);
if (full && r.mind && r.mind.lost === false) put('calm', o);
if (H.some(h => h.ss === true)) put('sandsave', o);
}
if (any) saveCar();
}
const WD = G.Words || null;
const rookie = () => CR.suggest('rookie', CAR.made, [look.name, CAR.friend && CAR.friend.name, CAR.rival && CAR.rival.name].filter(Boolean));
function hazardOf(s) {
if (!WD || !s || s.me.status === 'out') return null;
let col = null, fresh = false, o = null;
for (let i = 1; i < s.stops.length; i++) {
const st = s.stops[i]; if (!st.done || !st.res) continue;
if (!(s.hazard && s.hazard.cols[st.id])) {
fresh = true;
if (!o) { const fb = (SN.careers().friend || []).map(l => l.best).filter(v => v > 0); o = { you: look.name, course: id => cname(id), ask: id => { const m = (TOUR.find(c => c.id === id) || {}).mech; return m ? m + '.' : ''; }, rookie: rookie(), friendBest: fb.length ? Math.min(...fb) : null }; }
}
col = WD.column(s, i, o || {}) || col;
}
if (!col && WD.winter) { const had = !!(s.hazard && s.hazard.winter); col = WD.winter(s); if (col && !had) fresh = true; }
if (fresh) { SN.save(s); se.paper = true; }
return col;
}
const hzWhen = (s, c) => (c.stop === 'winter' ? 'Over the winter' : `After ${theEv((SN.rt(s, c.stop) || {}).ev)}`);
function hazardBox(s) {
let col = null; try { col = hazardOf(s); } catch (e) { console.warn('[hub] the column', e); }
se.hz = col; if (!col) return '';
return `<section class="hazard" id="seHaz" aria-labelledby="hzH"><header><h3 id="hzH">The Hazard</h3><small>${esc(hzWhen(s, col))}</small></header>${col.lines.map(l => `<p data-n="${l.id}">${esc(l.text)}</p>`).join('')}<footer>${writerPic()}J. R. Woodson</footer></section>`;
}
let WPIC = null;
function writerPic() {
if (WPIC == null) { WPIC = ''; try { if (C.writer) { const cv = document.createElement('canvas'); cv.width = cv.height = 24; face(cv, C.writer); WPIC = `<img class="hzface" id="hzFace" alt="" width="36" height="36" src="${cv.toDataURL()}">`; } } catch (e) { WPIC = ''; } }
return WPIC;
}
function seasonPaper() {
if (!se.paper || !live() || (!SEASON2 && !document.getElementById('seHaz')) || $('vSeason').hidden) return;
se.paper = false; if (hasSnd('ui_paper')) GA.play('ui_paper', { delay: 0.15 });
}
function lettersSync(s) {
if (!WD || !s || !CAR || CAR.flash.done === 'before') return;
let any = false;
for (const d of WD.letters(s, id => CAR.letters.some(l => l.id === id))) if (CR.letter(CAR, d.id, { season: s.n, stop: d.stop })) any = true;
if (WINNEWS) { const l = CAR.letters.find(x => x.id === 'L4' && !x.read), st = l && l.season === s.n && s.stops.find(x => x.id === l.stop); if (l && (l.season !== s.n || (st && st.done))) l.read = any = true; }
if (any) saveCar();
}
const letterNew = () => { try { return (CAR.letters || []).filter(l => !l.read).sort((a, b) => a.at - b.at)[0] || null; } catch (e) { return null; } };
function letterNote() { const l = letterNew(); return l && WD ? `<button type="button" class="srow new" id="seLetter" data-letter="${l.id}"><span class="rt">A letter from Mac</span><span class="rs">new</span><i class="dot" aria-hidden="true"></i></button>` : ''; }
function letterRing() {
const l = WD && letterNew(); if (!l || !live() || !hasSnd('ui_letter') || !$('vSeason') || $('vSeason').hidden) return;
const R = Array.isArray(prof.rung) ? prof.rung : []; if (R.includes(l.at)) return;
prof.rung = [l.at, ...R].slice(0, 24); saveProf(); GA.play('ui_letter', { delay: 0.3 });
}
const spTerms = L => `<p class="lt1">${L.badge}<b>${esc(L.label)}</b> · ${L.of}</p><dl><div class="s"><dt>Pays</dt><dd>${esc(L.pays)}</dd></div><div class="s"><dt>From</dt><dd>${esc(L.from)}</dd></div><div class="s"><dt>Keep it</dt><dd>${esc(upW(L.keep))}</dd></div></dl>`;
function spLetterOpen(tier, kept) {
const d = $('dLetter'), s = SEASON, L = !SV || !CAR ? null : kept ? SV.kept(CAR, kept) : s ? SV.letter(CAR, s, tier) : null; if (!d || !d.showModal || !L) return; tier = L.tier;
d.classList.add('spl'); $('ltH').textContent = L.title; $('ltWhen').textContent = L.when; $('ltTxt').textContent = L.body; $('ltSig').textContent = L.name; $('ltDone').textContent = kept ? 'Put it away' : 'Shake on it';
$('ltHat').parentNode.hidden = true; $('ltHead').innerHTML = L.head; $('ltHead').hidden = false;
$('ltTerms').innerHTML = spTerms(L); $('ltTerms').hidden = false;
clearInterval(say.timer); clearTimeout(say.fold); if (say.voice) say.voice.stop(); $('say').hidden = true;
d.showModal(); $('ltDone').focus();
if (live() && hasSnd('ui_letter')) GA.play('ui_letter');
if (!kept && CAR.sp && (CAR.sp.seen || 0) < tier) { CAR.sp.seen = tier; saveCar(); }
}
function macHat(cv) {
if (!cv || !C.mentor) return; face(cv, C.mentor(look, { tone: CAR.mac || undefined }));
try { const x = cv.getContext('2d'), im = x.getImageData(0, 0, cv.width, cv.height), d = im.data; const k = [d[0], d[1], d[2]]; for (let i = 0; i < d.length; i += 4) if (d[i] === k[0] && d[i + 1] === k[1] && d[i + 2] === k[2]) d[i + 3] = 0; x.putImageData(im, 0, 0); } catch (e) { }
}
function letterOpen(id) {
if (/^sp[23]$/.test(id)) { spLetterOpen(+id[2]); return; }
if (/^spl\d+$/.test(id)) { const k = (CAR.spl || [])[+id.slice(3)]; if (k) spLetterOpen(k.tier, k); return; }
const d = $('dLetter'), l = (CAR.letters || []).find(x => x.id === id), T = WD && WD.LETTERS[id]; if (!d || !d.showModal || !l || !T) return;
d.classList.remove('spl'); $('ltH').textContent = 'A letter from Mac'; $('ltSig').textContent = 'Mac'; $('ltDone').textContent = 'Put it away'; $('ltHead').hidden = $('ltTerms').hidden = true; $('ltHat').parentNode.hidden = false;
$('ltWhen').textContent = `${T.when} · Season ${l.season}`; $('ltTxt').textContent = T.text;
macHat($('ltHat'));
clearInterval(say.timer); clearTimeout(say.fold); if (say.voice) say.voice.stop(); $('say').hidden = true;
d.showModal(); if (SCR) { $('ltDone').focus({ preventScroll: true }); d.scrollTop = 0; d.querySelector('.sb').scrollTop = 0; } else $('ltDone').focus();
if (live() && hasSnd('ui_letter')) GA.play('ui_letter');
if (!l.read) { l.read = true; saveCar(); }
}
{ const d = $('dLetter'); if (d) {
$('ltDone').onclick = () => { sfx('ui_select'); d.close(); };
d.addEventListener('close', () => { if (view === 'career') career(); else if (view === 'season') season(); else if (view === 'home' && WINCUP) { bubGo(''); $('say').hidden = false; $('say').classList.add('min'); } });
document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-letter]'); if (b) letterOpen(b.dataset.letter); });
} }
function seasonMoment(raw, s) {
const has = t => raw.filter(n => n.t === t).pop(), e = has('end'), q = has('q');
if (e) return s.awards && Array.isArray(s.awards.champion) && s.awards.champion.includes('me') ? 'champion' : 'over';
if (q) return q.me === 'card' ? 'card' : 'over';
return null;
}
function seasonJingle() {
if (!se.jng || !live() || !GA || !GA.season || !document.getElementById('vSeason') || $('vSeason').hidden) return;
const m = se.jng; se.jng = null; GA.season(m, { delay: 0.4 });
}
function newsLine(n, s) {
const rt = x => SN.rt(s, x.stop) || {};
if (n.t === 'sat') return n.last ? `Saturday at ${theEv(rt(n).ev)}: ${n.pos === 1 ? 'you lead' : `you're ${ord(n.pos)}`}. You go out in the last group tomorrow.` : `Saturday at ${theEv(rt(n).ev)}: you're ${ord(n.pos)} of ${n.of}. Sunday you go out in group ${n.group} of ${n.groups}.`;
if (n.t === 'q' && n.miss != null) {
const rv = SEASON && SEASON.roster && SEASON.roster.rival ? sName('rival') : '';
if (n.me === 'card') return n.po ? 'You won the three holes for the last card. You\'re on tour.' : `You earned your tour card at the Qualifier${n.script === 'beaten' && rv ? `, and finished ahead of ${rv}` : n.script === 'held' && rv ? `. ${rv} won it` : ''}.`;
return n.po === false ? 'The last card went the other way over three holes. No card this year.' : `No card this year: ${n.miss} outside the line at the Qualifier.`;
}
if (n.t === 'qpo') return n.won ? 'The last card is yours.' : 'The last card went the other way. No card this year.';
if (n.t === 'q') return n.me === 'card' ? 'You earned your tour card at the Qualifier.' : 'No card this time: you were outside the top five at the Qualifier.';
if (n.t === 'wd') return `You withdrew from ${theEv(rt(n).ev)}.`;
if (n.t === 'ev') return n.won ? `You won ${theEv(rt(n).ev)}!` : n.st === 'wd' ? '' : `${rt(n).ev}: you finished ${posf(n.pos, n.tied)}${n.pts ? ` and took ${pt1(n.pts)} points` : ''}.`;
if (n.t === 'end') return n.keep ? `The season's over: ${ord(n.rank)} on the points list, and your card is safe.` : 'The season is over.';
return '';
}
const LRows = (rows, meIdx, n, all, render, gap) => {
if (all) return rows.map(render).join('');
const keep = new Set(); rows.forEach((r, k) => { if (k < n || (meIdx >= 0 && Math.abs(k - meIdx) <= 1)) keep.add(k); });
let out = '', last = -1; rows.forEach((r, k) => { if (!keep.has(k)) return; if (last >= 0 && k > last + 1) out += gap; out += render(r, k); last = k; }); return out;
};
function boardBox(s, i) {
const st = s.stops[i], rt = SN.route(s)[i], B = SN.board(s, i), nD = SN.daysOf(st), qline = rt.k === 'q' ? qLineOf(s, B) : null;
const head = `<h3 class="sub">${esc(rt.ev)}<span>${B.done ? 'Final' : B.days ? `After ${SN.ROUNDN[SN.dayId(s, i, B.days - 1)].toLowerCase().replace('final round', 'round 2')}` : 'Not started'}${B.cutLine != null ? ` · cut ${fmtPar(B.cutLine)}` : qline != null ? ` · the line ${fmtPar(qline)}` : ''}</span></h3>`;
if (!B.rows.length || !B.days) return `<section class="sbox">${head}<p class="snote">${esc(st.entrants ? `${st.entrants.length} players, ${QN[nD]} round${nD > 1 ? 's' : ''}${rt.k === 'q' && nD <= 2 ? `, the top ${SN.QLINE} and ties earn cards` : ''}.` : 'The card holders and the Qualifier\'s top five.')}</p></section>`;
const meIdx = B.rows.findIndex(r => r.cid === 'me'), par = SN.parOf(rt.course);
let cutDone = false;
const row = (r, k) => {
let pre = '';
if (!cutDone && (r.st === 'mc' || (B.cutLine != null && r.st === '' && r.tp > B.cutLine && !B.done))) { cutDone = true; pre = `<div class="sline">Cut ${fmtPar(B.cutLine)}</div>`; }
if (!cutDone && qline != null && !r.st && r.tp > qline) { cutDone = true; pre = `<div class="sline">The line ${fmtPar(qline)}: top ${SN.QLINE} and ties</div>`; }
const rd = r.rounds.slice(0, nD).map(v => (v == null ? '–' : v)).join(' ');
const right = r.st ? r.st.toUpperCase() : B.done && rt.mult ? pt1(r.pts) : '';
return `${pre}<button type="button" class="lr${r.cid === 'me' ? ' me' : ''}" data-p="${esc(r.cid)}"><span class="n">${r.st ? '' : posf(r.pos, r.tied)}</span><span class="w"><b>${esc(sName(r.cid))}${flagImg(s.roster[r.cid] && s.roster[r.cid].nat)}</b><span>${rd}${r.tot ? ` · ${r.tot}` : ''}</span></span><span class="p">${fmtPar(r.tp)}</span><span class="s">${right}</span></button>`;
};
void par;
const po = B.playoff ? `<p class="snote">${esc(sName(B.playoff.winner))} won a playoff against ${B.playoff.cids.filter(c => c !== B.playoff.winner).map(c => esc(sName(c))).join(' and ')}${B.playoff.holes > 1 ? `, on the ${ord(B.playoff.holes)} extra hole` : ''}.</p>` : '';
const qn = rt.k !== 'q' || !B.done ? '' : s.q.short ? `<p class="snote">${s.q.made.length} players earned cards at ${fmtPar(s.q.line)} or better.${s.q.po ? ` ${s.q.po.won ? 'You won' : 'You lost'} the three holes for the last card${s.q.po.with && s.q.po.with.length ? ` against ${s.q.po.with.map(c => esc(sName(c))).join(' and ')}` : ''}.` : ''}</p>` : `<p class="snote">Cards: ${s.q.cards.map(c => esc(sName(c))).join(', ')}.</p>`;
const more = B.rows.length > 12 ? `<button class="b sm" type="button" data-sa="all">${se.all ? 'Show fewer' : `Show all ${B.rows.length}`}</button>` : '';
return `<section class="sbox">${head}${po}<div class="lb sl">${LRows(B.rows, meIdx, 10, se.all, row, '<div class="sgap" aria-hidden="true">···</div>')}</div>${qn}${more}</section>`;
}
function pointsBox(s) {
const T = SN.standings(s);
const head = '<h3 class="sub">Points list<span>Top 45 keep their cards, and so does every winner</span></h3>';
if (!T.length) return `<section class="sbox">${head}<p class="snote">The list starts at ${esc(theEv(SN.route(s)[1].ev))}, ${esc(cname(SN.route(s)[1].course))}. A regular event pays the winner 500 points, a major one and a half times as much and The Final double.</p></section>`;
const meIdx = T.findIndex(t => t.cid === 'me');
const row = (t, k) => `${k === SN.CARDS && (se.pall || meIdx >= SN.CARDS - 2) ? '<div class="sline">Card line</div>' : ''}<button type="button" class="lr${t.cid === 'me' ? ' me' : ''}" data-p="${esc(t.cid)}"><span class="n">${t.place}</span><span class="w"><b>${esc(sName(t.cid))}${flagImg(s.roster[t.cid] && s.roster[t.cid].nat)}</b><span>${(() => { const x = s.stats[t.cid]; return x ? `${x.ev} event${x.ev === 1 ? '' : 's'}${x.wins ? ` · ${x.wins} win${x.wins > 1 ? 's' : ''}` : ''}${x.t10 ? ` · ${x.t10} top 10` : ''}` : ''; })()}</span></span><span class="p">${+t.pts.toFixed(1)}</span><span class="s">pts</span></button>`;
return `<section class="sbox">${head}<div class="lb sl">${LRows(T, meIdx, 10, se.pall, row, '<div class="sgap" aria-hidden="true">···</div>')}</div><button class="b sm" type="button" data-sa="pall">${se.pall ? 'Show fewer' : `Show all ${T.length}`}</button></section>`;
}
const LEADF = { sgTot: v => sgf(v), ott: v => sgf(v), app: v => sgf(v), arg: v => sgf(v), putt: v => sgf(v), avg: v => v.toFixed(2), dd: v => v.toFixed(1) + ' yd', gir: v => v.toFixed(1) + '%', fir: v => v.toFixed(1) + '%', putts: v => v.toFixed(2), scr: v => v.toFixed(1) + '%' };
const LEADN = { sgTot: 'SG: Total', ott: 'SG: Off the tee', app: 'SG: Approach', arg: 'SG: Around the green', putt: 'SG: Putting', avg: 'Scoring', dd: 'Driving distance', gir: 'Greens' };
function leadersBox(s) {
const head = `<h3 class="sub">Stats leaders<span>Strokes gained against a tour-average 75, per round</span></h3>`;
const chips = `<div class="chips" role="group" aria-label="Stat">${Object.entries(LEADN).map(([k, n]) => `<button class="b" type="button" data-sl="${k}" aria-pressed="${k === se.lead}">${esc(n)}</button>`).join('')}</div>`;
const L = SN.leaders(s, se.lead);
if (!L.length) return `<section class="sbox">${head}${chips}<p class="snote">Tour rounds only: the lists start at ${esc(cname(SN.route(s)[1].course))}.</p></section>`;
const meIdx = L.findIndex(r => r.cid === 'me'), f = LEADF[se.lead];
const row = r => `<button type="button" class="lr${r.cid === 'me' ? ' me' : ''}" data-p="${esc(r.cid)}"><span class="n">${r.place}</span><span class="w"><b>${esc(sName(r.cid))}${flagImg(s.roster[r.cid] && s.roster[r.cid].nat)}</b><span>${r.rds} round${r.rds > 1 ? 's' : ''}</span></span><span class="p">${f(r.v)}</span><span class="s"></span></button>`;
const min = Math.min(...L.map(r => r.rds));
return `<section class="sbox">${head}${chips}<div class="lb sl">${LRows(L, meIdx, 8, false, row, '<div class="sgap" aria-hidden="true">···</div>')}</div><p class="snote">${L.length} players with ${min} round${min > 1 ? 's' : ''} or more.${meIdx < 0 && s.stats.me ? ' You need more rounds to be listed.' : ''}</p></section>`;
}
function goalsBox(s) {
const gs = SN.goals(s); if (!gs.length) return '';
const mark = g => (g.met === true ? '<i class="ok" aria-label="Met">✓</i>' : g.met === false ? '<i class="no" aria-label="Missed">✗</i>' : '<i aria-label="Still open">·</i>');
return `<section class="sbox"><h3 class="sub">Season goals<span>${s.me.status === 'card' ? 'By the end of the season' : 'At the Qualifier'}</span></h3><ul class="glist">${gs.map(g => `<li>${mark(g)}${starIco()}<span class="gx"><span class="g1"><b>${esc(g.name)}</b>${g.tier != null ? tierMk(g.tier) : ''}</span>${meterRow(g.m, g.short || g.prog)}<span>${esc(g.want)}${g.fam === 'card' && g.prog && g.prog !== 'At the Qualifier' ? ` · ${esc(g.prog)}` : ''}</span></span></li>`).join('')}${spGoalLi(s)}</ul></section>`;
}
function awardsBox(s) {
if (!s.done || !s.awards) return '';
const A = s.awards, val = (k, v) => (k === 'poy' ? `${v} win${v === 1 ? '' : 's'}` : k === 'rookie' ? `${pt1(v)} pts` : k === 'scoring' ? v.toFixed(2) : LEADF[k] ? LEADF[k](v) : '');
const AWI = { champion: 'champion', poy: 'poy', rookie: 'rookie', medalist: 'medalist', scoring: 'scoring' }, awIco = k => (window.G && G.Icons && G.Icons.award ? ico('a' + (AWI[k] || 'stats'), G.Icons.award(AWI[k] || 'stats')) : '') || CUP;
const items = SN.AWARDS.map(([k, n, why]) => {
const a = A[k], who = Array.isArray(a) ? a : a ? [a.cid] : [];
if (!who.length) return '';
const mine = who.includes('me');
return `<div class="aw${mine ? ' got' : ''}">${awIco(k)}<span><b>${esc(n)}</b><span>${who.map(c => esc(sName(c))).join(' and ')}${a && a.v != null ? ' · ' + esc(val(k, a.v)) : ''}</span><span>${esc(why)}</span></span></div>`;
}).join('');
return `<section class="sbox wide"><h3 class="sub">Season ${s.n} awards</h3><div class="awards">${items}</div></section>`;
}
function seasonIntro() {
$('seBody').after($('seBar'));
const past = SN.past(), last = past[0], ros = JSON.parse(SAVE.getItem(SN.KEY.roster) || 'null');
const n = (ros && ros.n ? ros.n : 0) + 1, R = SN.plan(n), majors = R.filter(x => x.major && x.k === 'e'), card = !!(ros && ros.meCard), pros = (G.Cast && G.Cast.competitors) || [];
const nq = pros.length - Math.max(45, ros && Array.isArray(ros.cards) ? ros.cards.filter(c => pros.some(p => p.id === c)).length : 45);
$('seNote').textContent = past.length ? `${past.length} season${past.length > 1 ? 's' : ''} played` : '';
$('seBody').innerHTML = routeHtml(null) + `<div class="sintro"><h3 class="sub">Season ${n}</h3>` +
(card ? `<p>You hold a tour card, so you start at ${esc(theEv(R[1].ev))}. The Qualifier is played without you.</p>` : `<p>You start at the <b>${esc(R[0].ev)}</b>, ${esc(cname(R[0].course))}, with the ${nq} pros without a card${ros && ros.missed ? ': one round this year' : ''}. The top ${SN.QLINE} and ties earn cards. Miss the line by ${QN[SN.QBAND]} shots or fewer and you play three holes for the last one. ${ros && ros.missed ? 'Your friend plays beside you.' : 'Your friend plays beside you on Saturday, and your friend and rival on Sunday.'}</p>`) +
`<p>Then ${EVW[R.length - 1] || R.length - 1} two-day events, ${esc(SN.month(R[1]))} to ${esc(SN.month(R[R.length - 1]))}. ${majors.length ? `${majors.length > 1 ? 'The majors' : 'One major'}, worth ×1.5 points: ${majors.map(m => `${esc(m.ev)} (${esc(SN.month(m))})`).join(', ')}. ` : ''}<b>${esc(R[R.length - 1].ev)}</b> at ${esc(cname(R[R.length - 1].course))} in ${esc(SN.month(R[R.length - 1]))} counts double. The top 45 on points, and every winner, keep their cards.</p>` +
(R.some(x => x.fill === 'sim') ? `<p class="snote">${esc(andList([...new Set(R.filter(x => x.fill === 'sim').map(x => cname(x.course)))]))} ${R.filter(x => x.fill === 'sim').length > 1 ? 'are' : 'is'} still being built: you simulate ${R.filter(x => x.fill === 'sim').length > 1 ? 'those events' : 'that event'} from your ratings.</p>` : '') +
`<p class="snote">Train your skills between rounds. Practice never touches the season.</p>` +
(last ? `<p class="snote">Last season: ${last.me.status === 'out' ? 'no card at the Qualifier' : `${ord(last.me.rank || 0)} on the points list`}${last.champion.length ? `; ${esc(last.champion.join(' and '))} won it` : ''}.</p>` : '') + '</div>';
$('seBar').innerHTML = GR && carStep() === 'ground' ? `<span class="sp">Before the Qualifier: six shots with Mac at Greenwood Municipal. Nothing is counted.</span><button class="b go" type="button" data-go="career">The practice ground</button>`
: GR && carStep() ? `<span class="sp">Before season ${n}: your friend and your rival. You choose how they look; they play every tour event you play.</span><button class="b go" type="button" data-go="career">Your friend and rival</button>`
: GR ? `<span class="sp">${card ? `Starts at ${esc(cname(R[1].course))}` : `Starts at ${esc(cname(R[0].course))}`} · ${esc(fullName())}, ${avg()} overall</span><button class="b go" type="button" id="seStart">Start season ${n}</button>`
: carStep() && carStep() !== 'today' ? `<span class="sp">A season starts with a career: who you are, then where it began.</span><button class="b go" type="button" data-go="career">Begin your career</button>`
: `<span class="sp">Make your golfer first: their skills and traits.</span><button class="b go" type="button" data-go="player">Make your golfer</button>`;
}
function homeEra(s, last) {
const so = SN.story ? SN.story(s) : null; if (!so || !(so.cal >= 3)) return {};
const x = { season: so.n, cal: so.cal, wins: so.careerWins || 0 };
const i = last ? s.stops.findIndex(t => t.id === last.stop) : -1, st = i >= 0 ? s.stops[i] : null; if (!st || st.id === 'q' || (st.rt && st.rt.k === 'q')) return x;
const k = SN.story(s, i), res = Array.isArray(st.res) ? st.res : [], at = c => { const r = res.find(q => q.cid === c); return r ? r.pos : null; };
const g = st.groups || {}, sun = Array.isArray(g.sun) ? g.sun : Array.isArray(g.sat) ? g.sat : [];
return { ...x, week: k ? k.week : null, ev: last.n != null ? last.n : null, place: { me: last.pos != null ? last.pos : at('me'), friend: at('friend'), rival: at('rival') },
theyWon: { friend: !!(res[0] && res[0].cid === 'friend'), rival: !!(res[0] && res[0].cid === 'rival') }, near: sun.includes('friend') };
}
function homeSaid(raw, s) {
if (!G.Beats || !CAR || !Array.isArray(CAR.beats)) return;
const evs = raw.filter(n => n.t === 'ev'), end = raw.find(n => n.t === 'end'); if (!evs.length && !end) return;
const last = evs[evs.length - 1], home = {}, has = k => !!(s.roster && s.roster[k]);
if (last) { home.win = !!last.won; home.bad = last.pos != null && last.pos > 30; home.top = last.pos != null && last.pos <= 10; }
if (end && end.rank != null) home.end = { n: s.n, keep: !!end.keep, friendKeep: !!(end.kept && end.kept.friend), top10: end.rank <= 10, rank: { me: end.rank, friend: end.at ? end.at.friend : null, rival: end.at ? end.at.rival : null } };
const era = homeEra(s, last); if (era.place) { home.place = era.place; delete era.place; }
const x = { home, ...era }, sc = has('friend') && G.Beats.scene4 ? G.Beats.scene4(x, temperOf(caddie().id), CAR.beats) : null;
const due = G.Beats.due('home', x, CAR.beats).filter(b => (b.who === 'mac' || has(b.who)) && !(sc && b.who === 'friend'));
if (due.length && CR.spend(CAR, due.map(b => b.id))) CR.save(CAR);
se.said = due; if (sc) se.scene = sc;
}
const saidBox = () => (se.said.length ? `<div class="shome" id="seSaid">${se.said.map(b => `<p data-beat="${b.id}"><b>${esc(b.who === 'mac' ? 'Mac' : sName(b.who))}</b><q>${esc(b.text)}</q></p>`).join('')}</div>` : '');
function yearBox(s) {
if (!qMissed(s)) return '';
const xp = yearAway(s), T = SN.standings(s), at = cid => T.find(x => x.cid === cid), has = cid => !!(s.roster && s.roster[cid]);
const one = cid => { const r = at(cid), nm = esc(sName(cid)); return r ? `${nm} got a card and finished ${ord(r.rank)} on the points list.` : `${nm} missed too, and played the same small tour.`; };
const champ = s.awards && Array.isArray(s.awards.champion) && s.awards.champion.length ? `${esc(s.awards.champion.map(sName).join(' and '))} won the season.` : '';
return `<section class="sbox wide syear" aria-label="A year away"><h3 class="sub">A year away<span>Season ${s.n}</span></h3>` +
`<p>${s.q.po ? 'Three holes from a card.' : `${s.q.miss} outside the line.`} There is no tour for you this year. You go back home and play wherever there is a card to sign: the small tour, a different town every week, and Mac's words on every range: "Fix your divot and one more."</p>` +
`<p>${has('friend') ? one('friend') + ' ' : ''}${has('rival') ? one('rival') + ' ' : ''}${champ}</p>` +
`<p class="snote">${xp ? `The year was worth ${fmtN(xp)} XP: spend it on your skills. ` : ''}The Qualifier comes round again, and it is one round this time. The same line: the top ${SN.QLINE} and ties.</p></section>`;
}
const offOn = s => !!(s && s.done && !qMissed(s) && GR);
const offAt = s => Math.min(2, Math.max(0, s.off | 0));
function offBox(s) {
if (!offOn(s)) return '';
const at = offAt(s), has = k => !!(s.roster && s.roster[k]), t = (s.stats && s.stats.me) || {}, A = s.awards || {};
const champ = Array.isArray(A.champion) && A.champion.includes('me'), n1 = s.n + 1, R = SN.plan(n1), head = (h, lab) => `<section class="sbox wide soff" id="seOffBox" data-off="${at}" aria-label="${lab}"><h3 class="sub">${h}<span>Season ${s.n} · ${at + 1} of 3</span></h3>`;
if (at === 0) {
const vs = k => { const v = (s.vs && s.vs[k]) || { w: 0, l: 0, t: 0 }; return `<div><dt>Rounds against ${esc(sName(k))}</dt><dd>Won ${v.w}, lost ${v.l}${v.t ? `, tied ${v.t}` : ''}</dd></div>`; };
const mine = SN.AWARDS.filter(([k]) => { const a = A[k]; return Array.isArray(a) ? a.includes('me') : !!(a && a.cid === 'me'); }).map(([, n]) => n);
return head('The year', 'The year') + `<p>${esc(seasonStory(s))}</p><dl class="offy"><div><dt>Points</dt><dd>${pt1(s.pts && s.pts.me)}</dd></div><div><dt>Wins</dt><dd>${t.wins || 0}</dd></div>` +
`${t.best != null ? `<div><dt>Best finish</dt><dd>${ord(t.best)}</dd></div>` : ''}${has('friend') ? vs('friend') : ''}${has('rival') ? vs('rival') : ''}${SV && carNow() ? SV.year(carNow(), s) : ''}${mine.length ? `<div class="w s"><dt>Awards</dt><dd>${esc(mine.join(', '))}</dd></div>` : ''}</dl></section>`;
}
if (at === 1) {
const so = SN.story ? SN.story(s) : null, e2 = so && so.cal >= 3 ? { season: so.n, cal: so.cal } : {};
const L = G.Beats && G.Beats.winter ? G.Beats.winter({ champ, keep: !!s.me.keep, count: s.vs || {}, has: { friend: has('friend'), rival: has('rival') }, ...e2 }) : [];
return head('Winter', 'Winter') + `<div class="shome">${L.map(b => `<p data-beat="${b.id}"><b>${esc(b.who === 'mac' ? 'Mac' : b.who === 'cliff' ? 'Cliff' : sName(b.who))}</b><q>${esc(b.text)}</q></p>`).join('')}</div></section>`;
}
return head('The new season', 'The new season') + `<p>The practice ground at Greenwood Municipal is open: six shots with Mac on The Maples, and nothing is counted.</p>` +
`<p>${s.me.keep ? `Season ${n1} starts at ${esc(theEv(R[1].ev))} at ${esc(cname(R[1].course))} in ${esc(SN.month(R[1]))}.` : `Season ${n1} starts at ${esc(theEv(R[0].ev))} at ${esc(cname(R[0].course))} in ${esc(SN.month(R[0]))}.`}</p></section>`;
}
function season() {
seasonSync();
const s = SEASON;
if (!s) { if (SEASON2) season2(); else seasonIntro(); return; }
if (se.stop != null && (se.stop < 0 || se.stop >= s.stops.length || !s.stops[se.stop].entrants)) se.stop = null;
const i = se.stop != null ? se.stop : Math.min(s.at.s, s.stops.length - 1);
const raw = SN.news(s), fresh = raw.map(n => newsLine(n, s)).filter(Boolean); if (fresh.length) se.news = fresh;
firstsFrom(raw, s); homeSaid(raw, s); paidFrom(s);
const jm = seasonMoment(raw, s); if (jm) { se.jng = jm; setTimeout(seasonJingle, 0); }
if (se.scene) { const sc = se.scene; se.scene = null; setTimeout(() => sceneFour(sc), 700); }
$('seNote').textContent = `Season ${s.n} · ${s.done ? 'finished' : s.me.status === 'q' ? 'at the Qualifier' : s.me.status === 'out' ? 'no card' : 'tour card'}`;
if (SEASON2) { cupOpen(s); hazardBox(s); season2(); seasonPaper(); letterRing(); newsRead(s); if (aheadDue(s)) setTimeout(aheadNote, 600); if (!newsOf(s)) cupBack(s); return; }
const body = $('seBody'), bar = $('seBar'); body.after(bar);
const fe = firstEvent(), T = fe ? SN.standings(s) : [], meT = T.find(t => t.cid === 'me'), gs = SN.goals(s), bs = boardSum(s, i);
const hz = hazardBox(s), hrt = se.hz ? SN.rt(s, se.hz.stop) : null, aw = fe ? awardsBox(s) : '';
const story = sheetSaw(s) ? '' : `<div class="sstory">${se.news.length ? `<b>${esc(se.news[se.news.length - 1])}</b>` : ''}<span>${esc(seasonStory(s))}</span></div>`;
body.innerHTML = routeHtml(s) + offBox(s) + (aw ? `<div class="srows lead">${seRow('awards', `Season ${s.n} awards`, '', aw, { open: true })}</div>` : '') + yearBox(s) + '<div id="seSlot"></div>' + story +
`<div class="srows">${spLetterNote(s)}${letterNote()}${seRow('hazard', 'The Hazard', hrt ? `after ${cname(hrt.course)}` : se.hz ? 'over the winter' : '', hz, { dot: !!se.hz && (s.hazard || {}).seen !== se.hz.stop, stop: se.hz && se.hz.stop })}` +
`${seRow('board', bs.title, bs.sum, boardBox(s, i))}${fe ? seRow('points', 'Points list', meT ? ord(meT.rank) : '', pointsBox(s)) : ''}${seRow('goals', 'Season goals', `${gs.filter(g => g.met === true).length} of ${gs.length}`, goalsBox(s))}` +
`${GE && (fe || spStrip(s)) ? seRow('prize', spStrip(s) ? 'Money' : 'Prize money', GE.money(((s.money && s.money.me) || 0) + spSum(s)), prizeBox(s)) : ''}${fe ? seRow('leaders', 'Stats leaders', '', leadersBox(s)) : ''}${seRow('said', 'Your friend and rival', se.said.length === 1 ? 'one line' : `${QN[se.said.length] || se.said.length} lines`, saidBox())}</div>`;
$('seSlot').replaceWith(bar);
seasonBar(); seasonPaper(); letterRing();
}
function seRow(key, title, sum, inner, o = {}) {
if (!inner) return '';
const open = key in se.rows ? se.rows[key] : !!o.open;
return `<details class="srow${o.dot ? ' new' : ''}" data-row="${key}"${o.stop ? ` data-stop="${esc(o.stop)}"` : ''}${open ? ' open' : ''}><summary><span class="rt">${esc(title)}</span><span class="rs">${esc(sum || '')}</span><i class="dot" aria-hidden="true"></i></summary><div class="rb">${inner}</div></details>`;
}
function boardSum(s, i) { const B = SN.board(s, i), me = B.days ? B.rows.find(r => r.cid === 'me') : null; return { title: B.done ? 'Final standings' : 'Leaderboard', sum: me && me.pos != null ? (me.tied ? 'T' + me.pos : ord(me.pos)) : '' }; }
function sheetSaw(s) { const h = s.sheet, c = h && LR.history().find(x => x.season && x.season.id === s.id && !x.cup); return !!(c && c.season.stop === h.stop && c.season.day === h.day); }
$('seBody').addEventListener('toggle', e => {
const d = e.target; if (!d.classList || !d.classList.contains('srow')) return;
se.rows[d.dataset.row] = d.open;
if (d.open && d.classList.contains('new')) { d.classList.remove('new'); if (d.dataset.row === 'hazard' && d.dataset.stop && SEASON && SEASON.hazard) { SEASON.hazard.seen = d.dataset.stop; SN.save(SEASON); } }
}, true);
function seasonBar() {
if (SEASON2) { bar2(); return; }
const s = SEASON, bar = $('seBar');
if (offOn(s)) { const at = offAt(s); bar.innerHTML = at < 2 ? `<span class="sp">Season ${s.n} is over.</span><button class="b go" type="button" id="seOff">Next</button>` : `<span class="sp">Season ${s.n} is over.</span><button class="b" type="button" id="seOffGr">The practice ground</button><button class="b go" type="button" id="seStart">Start season ${s.n + 1}</button>`; return; }
if (s.done) { bar.innerHTML = GR ? `<span class="sp">${qMissed(s) ? `A year on: one round at ${esc(cname(SN.plan(s.n + 1)[0].course))} for a card.` : `Season ${s.n} is over.`}</span><button class="b go" type="button" id="seStart">${qMissed(s) ? 'Back to the Qualifier' : `Start season ${s.n + 1}`}</button>` : `<span class="sp">Season ${s.n} is over. Make your golfer before the next one.</span><button class="b go" type="button" data-go="player">Make your golfer</button>`; return; }
const W = SN.where(s), rt = W.stop, day = W.day, wx = s.stops[W.i].wx[W.d];
const where = `${esc(rt.ev)} · ${SN.ROUNDN[day]} · ${SN.DAYN[day]}${rt.date ? ' ' + esc(SN.dayOf(rt, W.d)) : ''} · ${esc(cname(rt.course))} · ${esc(skyWord(s, s.stops[W.i], day, wx))}${rt.ground && rt.ground !== 'normal' ? `, ${rt.ground} ground` : ''}`;
const live = SNEED && SNEED.need === 'live' ? SNEED.live : null, other = LR.current();
if (live) bar.innerHTML = `<span class="sp">${where} · ${fmtPar(LR.toPar(live))} thru ${live.holes.length}</span><a class="b go" ${launchAttrs({ course: live.course, hole: openHole(live), mode: 'round' })}>${midOf(live) ? `Resume ${midWords(midOf(live))}` : `Continue: ${poHole(live) ? `the playoff, the ${ord(poHole(live))}` : `the ${ord(LR.next(live) || 1)}`}`}</a>`;
else if (se.ask === 'file' && openCard()) bar.innerHTML = `<span class="ask">Your practice card at ${esc(cname(other.course))} ${other.holes.length ? `(${fmtPar(LR.toPar(other))} thru ${other.holes.length}) goes in your results as unfinished.` : 'won’t be kept: no hole on it is finished.'} Tee off in ${esc(theEv(rt.ev))}?</span><button class="b go" type="button" id="sePlayYes">Tee off</button><button class="b" type="button" id="seNo">Not yet</button>`;
else if (SNEED && SNEED.need === 'sim') bar.innerHTML = `<span class="sp">${where} · ${esc(cname(rt.course))} is still being built: the model plays your two rounds from your ratings.</span><button class="b go" type="button" id="seSim">Simulate</button>`;
else if (se.ask === 'sim') bar.innerHTML = `<span class="ask">Simulate ${esc(theEv(rt.ev))}? The model plays your two rounds from your ratings, and the result counts: points and prize money. A simulated event earns no XP.</span><button class="b go" type="button" id="seSimYes">Simulate</button><button class="b" type="button" id="seNo">Play it</button>`;
else bar.innerHTML = `<span class="sp">${where}</span>${W.d === 0 && rt.k !== 'q' && !(other && !other.done && other.holes.length && seasonCard(other)) ? '<button class="b" type="button" id="seSimAsk">Simulate</button>' : ''}<button class="b go" type="button" id="sePlay">Tee off: ${SN.DAYN[day]}</button>`;
}
function seasonSim() {
if (skillDue()) { pickOpen(seasonSim); return; }
se.ask = null; const s = SEASON; if (!s || s.done) return;
const went = earlyKey(s), r = SN.simulate(s, LR, ATTRS.map(([k]) => rate[k])); if (!r) { seasonBar(); return; }
const c = carNow(); if (c.early && c.early === went) { c.money = (c.money || 0) + EARLY.price; delete c.early; CR.save(c); }
seasonSync(); se.stop = null; season(); hud(); sfx('ui_confirm');
}
function starterCall(s, L) {
const st = s.stops[s.at.s], rt = SN.rt(s, st.id) || {}, d = s.at.d; if (!rt.k || rt.k === 'q') return null;
const evs = s.log.filter(n => n.t === 'ev' && n.stop !== 'q'), has = k => !!(CAR && Array.isArray(CAR.firsts) && CAR.firsts.some(f => f.k === k));
const prev = SN.past().find(x => x.n === s.n - 1);
if (s.n === 10 && d === 0 && !evs.length && !(CAR && Array.isArray(CAR.beats) && CAR.beats.includes('ST8'))) return 'ST8';
if (d === 0 && !has('event')) return 'ST4';
if (d === 0 && rt.evk && prev && Array.isArray(prev.evw) && prev.evw.includes(rt.evk)) return 'ST5';
if (d === 0 && evs.length && evs[evs.length - 1].won) return 'ST6';
if (L.day === 'final' && d > 0 && [...L.group, ...L.field].every(x => L.me.pre <= x.pre)) return 'ST7';
return 'ST' + (1 + (evs.length * 2 + d + s.n) % 3);
}
function beginSeason() { paidFrom(SEASON); CR.start(CAR, six()); carMark(((store.get(SN.KEY.roster) || {}).n || 0) + 1, 0); SN.begin({ name: fullName(), r: ATTRS.map(([k]) => rate[k]), nat: natOk(CAR.nat) ? CAR.nat : null }, carPeople()); }
function seasonGo(quiet) {
seasonSync(); const s = SEASON; if (!s || s.done) return;
const live = SN.live(s, LR);
if (live) { if (!quiet) sfx('ui_confirm'); LR.go(live.course, openHole(live), 'round', { grow: growLaunch(live.course, rested()) }); return; }
if (skillDue()) { pickOpen(() => seasonGo(quiet), true); return; }
carMark(s.n, s.at.s);
const L = SN.launch(s); if (!L) return;
const call = starterCall(s, L); if (call) L.st = call;
const course = s.stops[s.at.s].course;
const cur = openCard(); if (cur && !seasonCard(cur)) endCard(cur);
try { SAVE.setItem(LR.KEY.launch, JSON.stringify({ course, hole: 1, mode: 'round', fresh: true, pin: null, tee: null, at: Date.now(), season: L, grow: growLaunch(course, rested()) })); } catch (e) { return; }
if (!quiet) sfx('ui_confirm'); LR.leave(LR.url(course, 1, 'round', { fresh: true }), { pic: wayPic() });
}
$('vSeason').addEventListener('click', e => {
if (G.Cup && G.Cup.on) { const b = e.target.closest('button'); if (b && cupTap(b)) return; }
const t = e.target, so = t.closest('[data-so]');
if (so) { const k = +so.dataset.so; se.stop = k === (SEASON && Math.min(SEASON.at.s, SEASON.stops.length - 1)) ? null : k; se.all = false; se.rows.board = true; season(); sfx('ui_tick'); const b = $('seBody').querySelector(`[data-so="${k}"]`); if (b) b.focus(); return; }
const sa = t.closest('[data-sa]'); if (sa) { se[sa.dataset.sa] = !se[sa.dataset.sa]; season(); sfx('ui_tick'); const b = $('seBody').querySelector(`[data-sa="${sa.dataset.sa}"]`); if (b) b.focus(); return; }
const sl = t.closest('[data-sl]'); if (sl) { se.lead = sl.dataset.sl; season(); sfx('ui_tick'); const b = $('seBody').querySelector(`[data-sl="${se.lead}"]`); if (b) b.focus(); return; }
const p = t.closest('[data-p]'); if (p && SEASON) { playerCard(p.dataset.p); return; }
if (t.id === 'seOff' && offOn(SEASON)) { SEASON.off = SEASON2 ? 2 : offAt(SEASON) + 1; SN.save(SEASON); season(); sfx('ui_select'); const g = $('seBar').querySelector('.go'); if (g) g.focus(); return; }
if (t.id === 'seOffGr' && offOn(SEASON)) { groundGo(''); return; }
if (t.id === 'seStart' || t.id === 'seCupOut') { if (t.id === 'seCupOut') { ASKB.free(); se.ask = null; } if (SEASON && !SEASON.done) return; if (!GR) { show('player'); return; } if (carStep()) { show('career'); return; } beginSeason(); se.stop = null; se.news = []; season(); hud(); sfx(hasSnd('jng_item_get') ? 'jng_item_get' : 'ui_confirm', { volume: 0.6 }); $('seBar').querySelector('.go').focus(); return; }
if (t.id === 'sePlay') { se.ask = null; const c = openCard(); if (c && !seasonCard(c)) { se.ask = 'file'; if (SEASON2) ASKB.open(); seasonBar(); sfx('ui_select'); $('sePlayYes').focus(); return; } seasonGo(); return; }
if (t.id === 'sePlayYes') { se.ask = null; seasonGo(); return; }
if (t.id === 'seSimAsk') { se.ask = 'sim'; if (SEASON2) ASKB.open(); seasonBar(); sfx('ui_select'); $('seSimYes').focus(); return; }
if (t.closest('#seEarly')) { se.ask = 'early'; ASKB.open(); seasonBar(); sfx('ui_select'); $('seEarlyYes').focus(); return; }
if (t.id === 'seEarlyYes') { ASKB.free(); se.ask = null; const ok = earlyBuy(); seasonBar(); hud(); sfx(ok ? 'ui_gear_buy' : 'ui_error'); const g = $('sePlay'); if (g) g.focus({ preventScroll: true }); return; }
if (t.id === 'seSim' || t.id === 'seSimYes') { ASKB.free(); seasonSim(); return; }
if (t.id === 'seNo') { ASKB.free(); se.ask = null; seasonBar(); sfx('ui_back'); return; }
});
const SEASON2 = !/[?&]oldseason\b/.test(location.search);
const S2 = { sheet: null, read: {}, tab: 'points', stat: null };
const PLACEBIG = !/[?&]placebig=0(?!\d)/.test(location.search);
const pt1 = v => (PLACEBIG ? fmtN(Math.round(+v || 0)) : String(+(+v || 0).toFixed(1))), pts0 = v => fmtN(Math.round(+v || 0));
const gapWay = (a, b) => { const g = Math.abs(a - b), d = Math.abs(Math.round(a) - Math.round(b)); return g < .05 ? 'tied' : `${d ? fmtN(d) : 'just'} ${a > b ? 'ahead' : 'back'}`; };
const gapPts = (a, b) => { if (WALKFIX) return gapWay(a, b); const d = Math.round(a) - Math.round(b); return Math.abs(a - b) < .05 ? 'tied' : (a > b ? '+' : '−') + (d ? fmtN(Math.abs(d)) : 'under 1'); };
const ptPos = (s, T, t) => (s.done || t.rank == null ? String(t.place) : posf(t.rank, T.filter(x => x.rank === t.rank).length > 1));
const rel = cid => { const k = SEASON && SEASON.roster[cid] && SEASON.roster[cid].kind; return k === 'rival' ? 'your rival' : k === 'friend' ? 'your friend' : ''; };
const SFACE = new Map();
function faceImg(cid) {
let who = null, key = cid;
if (cid === 'me') { who = { look }; key = 'me' + JSON.stringify(look); }
else if (cid === 'mac') { who = C.mentor ? C.mentor(look, { tone: (CAR && CAR.mac) || undefined }) : null; key = 'mac' + ((CAR && CAR.mac) || ''); }
else { const p = SEASON && SEASON.roster[cid]; if (p && p.custom) { who = { look: L.clean(p.custom.look) }; key = cid + JSON.stringify(p.custom.look); } else who = C.find(cid); }
if (!SFACE.has(key)) { let u = ''; try { if (who) { const cv = document.createElement('canvas'); cv.width = cv.height = 24; face(cv, who); u = cv.toDataURL(); } } catch (e) { } SFACE.set(key, u); }
const u = SFACE.get(key); return u ? `<img class="sf" src="${u}" alt="" width="24" height="24">` : '<i class="sf"></i>';
}
function roadOf(s, plan) {
const R = s ? SN.route(s) : plan, miss = qMissed(s), at = !s ? 0 : s.done ? -1 : s.at.s;
return R.map((rt, i) => {
const st = s && s.stops[i], m = st && st.done && st.res && st.entrants.includes('me') ? st.res.find(x => x.cid === 'me') : null;
if (miss) return i ? 'dim' : 'miss';
if (i === at) return 'now';
if (st && st.done) return !st.entrants.includes('me') ? 'off' : m && m.pos === 1 && !m.tied && rt.k !== 'q' ? 'won' : 'done';
return rt.major || rt.k === 'f' ? 'key' : 'next';
});
}
const ROADW = { miss: 'missed', dim: '', now: 'this week', off: 'not played', won: 'won', done: 'played', key: '', next: '' };
function roadDraw() {
const cv = $('seRoad'); if (!cv || !cv.clientWidth) return;
const M = S2.road, w = cv.width = Math.round(cv.clientWidth / 2), h = cv.height = 20, x = cv.getContext('2d'), n = M.length, X = i => Math.round((i + .5) * (w - 6) / n) + 1, Y = q => 13 + Math.round(1.6 * Math.sin(q / w * 15)), p = (c, a, b, ww, hh) => { x.fillStyle = c; x.fillRect(a, b, ww, hh); };
p('#0f1b15', 0, 0, w, h); for (let j = 1; j < h; j += 4) for (let i = (j >> 2) % 2 ? 1 : 4; i < w; i += 6) p('#1a2a21', i, j, 1, 1);
const on = M.indexOf('now'), upto = on >= 0 ? X(on) : M[0] === 'miss' ? 0 : w;
for (let i = 0; i < w; i++) { const done = i < upto; p(done ? '#3f8f3a' : '#2c4a37', i, Y(i), 1, 2); if (done && i % 5 === 0) p('#5fb04c', i, Y(i), 2, 1); }
M.forEach((k, i) => {
const a = X(i), y = Y(a);
if (k === 'done') for (const [c, o] of [['#0f1b15', 1], ['#fff0c0', 0]]) [[-3, -1], [-2, 0], [-1, 1], [0, 0], [1, -1], [2, -2], [3, -3]].forEach(([u, v]) => p(c, a + u - o, y + v - o + (o ? 0 : 0), 1 + o * 2, 2 + o));
else if (k === 'won' || k === 'key') { p('#0f1b15', a - 2, y - 10, 9, 7); p('#fff0c0', a - 1, y - 10, 1, 11); p(k === 'won' ? '#f2c14e' : '#d2503c', a, y - 10, 5, 4); p(k === 'won' ? '#f2c14e' : '#d2503c', a + 5, y - 10, 1, 2); p(k === 'won' ? '#f2c14e' : '#5c7a68', a - 2, y, 3, 3); }
else if (k === 'now') { p('#0f1b15', a - 5, y - 4, 10, 10); p('#f2c14e', a - 4, y - 3, 8, 8); p('#fff8dc', a - 3, y - 2, 3, 3); p('#b98a1f', a - 4, y + 4, 8, 1); }
else if (k === 'miss') { for (const [c, o] of [['#0f1b15', 1], ['#fff0c0', 0]]) for (let q = -3; q <= 3; q++) { p(c, a + q - o, y + q - o, 1 + o * 2, 1 + o * 2); p(c, a + q - o, y - q - o, 1 + o * 2, 1 + o * 2); } }
else p(k === 'dim' ? '#4a5c51' : '#6d9280', a - 1, y - 1, 4, 4);
});
if (se.stop != null) { const a = X(se.stop), d = Math.floor(w / n / 2); x.strokeStyle = '#fff0c0'; x.lineWidth = 1; x.strokeRect(Math.max(0, a - d) + .5, .5, d * 2 - 1, h - 1); x.fillStyle = 'rgba(255,240,192,.14)'; x.fillRect(Math.max(0, a - d), 0, d * 2, h); }
}
const CALICO = '<svg viewBox="0 0 12 12" width="24" height="24" shape-rendering="crispEdges" aria-hidden="true"><path fill="#9fb0a2" d="M2 0h2v2H2zM8 0h2v2H8zM0 2h12v2H0z"/><path fill="#5c7a68" d="M0 4h1v8H0zM11 4h1v8h-1zM1 11h10v1H1z"/><path fill="#f2c14e" d="M2 5h2v2H2zM5 5h2v2H5zM8 5h2v2H8zM2 8h2v2H2zM5 8h2v2H5zM8 8h2v2H8z"/></svg>';
const CHEV = '<svg class="cv" viewBox="0 0 6 10" width="9" height="15" shape-rendering="crispEdges" aria-hidden="true"><path fill="currentColor" d="M0 0h2v1h1v1h1v1h1v1h1v2H5v1H4v1H3v1H2v1H0V9h1V8h1V7h1V6h1V4H3V3H2V2H1V1H0z"/></svg>';
const endWord = (s, i) => {
const st = s.stops[i], rt = SN.route(s)[i]; if (!st.entrants || !st.entrants.includes('me')) return 'Didn’t play';
if (st.st && st.st.me === 'wd') return 'You withdrew';
if (rt.k === 'q') return s.q && s.q.cards && s.q.cards.includes('me') ? 'You earned your card' : 'No card';
const m = st.res.find(x => x.cid === 'me'); return !m ? 'Didn’t play' : m.pos === 1 && !m.tied ? 'You won' : `You finished ${m.tied ? 'tied ' : ''}${ord(m.pos)}`;
};
const notBuilt = rt => rt.fill === 'sim';
const keyWord = rt => (rt.k === 'f' ? 'Double points' : rt.major ? 'Major' : '');
function holeCard(s, plan) {
const R = s ? SN.route(s) : plan, miss = qMissed(s), over = offOn(s) || (s && s.done);
let id, h, L2 = [], tag = '', key = '', tap = false, i = se.stop;
if (i != null) {
const rt = R[i], st = s && s.stops[i]; id = rt.course; h = rt.ev; tap = !!(st && st.done);
L2 = [cname(id), tap ? endWord(s, i) : notBuilt(rt) ? 'Not open yet' : rt.date ? SN.dates(rt) : ''];
if (miss && i) { L2[1] = 'Didn’t play'; } if (!tap) key = keyWord(rt);
} else if (miss) { const xp = yearAway(s); id = R[0].course; h = 'A year at home'; L2 = ['Small tours, and Mac on the range', xp ? `+${fmtN(xp)} XP` : '']; }
else if (over) {
if (offOn(s) && offAt(s) > 0) { const P = SN.plan(s.n + 1), rt = P[s.me.keep ? 1 : 0]; id = rt.course; h = rt.ev; L2 = [cname(id), SN.month(rt)]; }
else { const t = (s.stats && s.stats.me) || {}, A = s.awards || {}, mine = SN.AWARDS.filter(([k]) => { const a = A[k]; return k !== 'champion' && (Array.isArray(a) ? a.includes('me') : !!(a && a.cid === 'me')); }).map(([, n]) => n);
id = R[R.length - 1].course; h = `Season ${s.n}`; L2 = [`${t.wins ? `${t.wins} win${t.wins > 1 ? 's' : ''}` : 'No wins'}`, t.best != null ? `best finish ${ord(t.best)}` : ''];
if (mine.length) tag = mine[0] + (mine.length > 1 ? ` +${mine.length - 1}` : ''); }
} else if (!s) { const ros = store.get(SN.KEY.roster), rt = R[ros && ros.meCard ? 1 : 0]; id = rt.course; h = rt.ev; L2 = [cname(id), rt.date ? SN.month(rt) : '']; }
else {
const W = SN.where(s), rt = W.stop, st = s.stops[W.i], wx = st.wx[W.d]; id = rt.course; h = rt.ev; key = keyWord(rt);
const sky2 = wx && wx !== 'clear' && wx !== 'still' && !notBuilt(rt) ? skyWord(s, st, W.day, wx).toLowerCase() : '';
L2 = [CLEARER && (cname(id) + sky2).length > 26 ? cname(id).replace(/ (Golf|Country) Club$/, '') : cname(id), notBuilt(rt) ? 'Not open yet' : SN.DAYN[W.day], sky2, W.d > 0 && rt.k !== 'q' && st.sun && st.sun.group ? `<i class="gof">group ${st.sun.group} of ${st.sun.groups}</i>` : ''];
}
const line = L2.filter(Boolean).map(t => (t[0] === '<' ? t.replace('>', '> · ') : null) || esc(t)).reduce((a, b) => (b[0] === '<' ? a + b : a ? `${a} · ${b}` : b), '');
const T = tap ? 'button type="button" id="seWeek"' : 'div', E = tap ? 'button' : 'div';
S2.course = id; const D3 = WIDE() && CD[id] ? [`Par ${CD[id].par}`, `${CD[id].yards.toLocaleString('en-GB')} yd`, record(id) ? bestWords(record(id), true) : ''].filter(Boolean).join(' · ') : '';
return `<${T} class="hcd${i != null ? ' on' : ''}"><span class="shp">${playImg(id, true)}${tag ? `<em>${esc(tag)}</em>` : ''}</span><span class="shf${key ? ' k' : ''}"><b>${esc(h)}</b><span class="shl2">${line}</span>${D3 ? `<span class="shl3">${esc(D3)}</span>` : ''}${key ? `<em>${key}</em>` : tap ? CHEV : ''}</span></${E}>`;
}
function pickRows(n, len, me, must = []) {
const K = new Set(), add = i => { if (i >= 0 && i < len && K.size < n) K.add(i); };
if (me >= 0) add(me); must.forEach(add); add(0); if (me >= 0) for (let d = 1; d < len && K.size < n; d++) { add(me - d); add(me + d); } for (let i = 0; i < len && K.size < n; i++) add(i);
return [...K].sort((a, b) => a - b);
}
const liveBoard = r => {
const B = r && r.board && Array.isArray(r.board.board) ? r.board : null; if (!B || !B.board.some(q => q[0] === 'me')) return null;
const rows = B.board.map(q => ({ cid: q[0], tp: q[1] })); for (const o of rows) { o.pos = 1 + rows.filter(x => x.tp < o.tp).length; o.tied = rows.filter(x => x.tp === o.tp).length > 1; } return rows;
};
function boardOf(s) {
const live = SNEED && SNEED.need === 'live' ? SNEED.live : null;
if (!s.done) {
const W = SN.where(s), rt = W.stop, B = SN.board(s, W.i), lv = live ? liveBoard(live) : null;
if (lv || (B.days && W.d > 0)) {
const rows = lv || B.rows.filter(r => !r.st && r.tp != null), me = rows.findIndex(r => r.cid === 'me');
if (me >= 0) {
const big = (m, t) => (PLACEBIG ? { t: m.tied ? 'T' + m.pos : ord(m.pos), gap: t } : { t }), m = rows[me], lead = Math.min(...rows.map(r => r.tp)), o = { rows, me, open: 'week' };
if (rt.k === 'q') { const q = qShort(s) ? SN.QLINE : 5, line = rows.length >= q ? rows.map(r => r.tp).sort((a, b) => a - b)[q - 1] : null;
if (line != null) { const g = line - m.tp; return { ...o, line, q, ...big(m, qGap(q, g)) }; } }
const nx = rows.filter(r => r.cid !== 'me').reduce((a, r) => Math.min(a, r.tp), 1e9);
return { ...o, ...big(m, m.tp > lead ? `${m.tp - lead} behind the lead` : nx > m.tp ? `You lead by ${nx - m.tp}` : 'You share the lead') };
}
}
if (live) return { t: `You’re ${openWords(live)}`, text: rt.k === 'q' ? `The top ${SN.QLINE} and ties earn a card.` : 'The board is ready when you sign your card.' };
if (rt.k === 'q') return { t: qShort(s) ? `Top ${SN.QLINE} and ties earn a card` : 'Top 5 and ties earn a card', text: `${(s.stops[0].entrants || []).length} players without a card, ${QN[qDays(s)]} round${qDays(s) > 1 ? 's' : ''}.${qShort(s) ? ` Miss by ${QN[SN.QBAND]} shots or fewer and you play three more holes for the last card.` : ''}` };
}
const T = SN.standings(s).map((t, k, A) => ({ cid: t.cid, place: ptPos(s, A, t), rank: t.rank, v: t.pts }));
if (!T.length) return { t: 'Nobody has a point yet', text: `A win here pays 500. The top ${SN.CARDS} at the end of the season keep their cards. Everyone plays both days.`, open: s.done ? null : 'points' };
let me = T.findIndex(t => t.cid === 'me'); const out = s.me.status === 'out';
if (me < 0 && !out) { T.push({ cid: 'me', place: '–', rank: null, v: 0 }); me = T.length - 1; }
const r = me >= 0 ? T[me] : null, champ = s.done && s.awards && Array.isArray(s.awards.champion) && s.awards.champion.includes('me'), tied = r && T.filter(x => x.rank === r.rank).length > 1;
const t = s.done ? (champ ? 'You won the season' : out ? 'You missed your card' : `${ord(s.me.rank || (r && r.rank) || 0)}. You ${s.me.keep ? 'keep' : 'lose'} your card`) : r.rank == null ? 'You have no points yet' : `${tied ? 'Tied ' : ''}${ord(r.rank)} on the points list`;
return { t, rows: T, me, pts: true, open: 'points' };
}
function boardHtml(o, n) {
const head = `<span class="bt"><b>${esc(o.t)}</b>${o.gap ? `<small>${esc(o.gap)}</small>` : ''}${o.open ? CHEV : ''}</span>`;
if (!o.rows) return head + (o.html || `<span class="bx">${esc(o.text)}</span>`);
const li = o.line == null ? -1 : o.rows.reduce((a, r, i) => (r.tp <= o.line ? i : a), -1), hasLine = li >= 0 && li < o.rows.length - 1;
const K = pickRows(hasLine ? n - 1 : n, o.rows.length, o.me, hasLine ? [li, li + 1] : []), you = o.rows[o.me];
const wide = WALKFIX && o.pts && you ? Math.max(0, ...K.map(i => (i === o.me ? 0 : gapPts(o.rows[i].v, you.v).length))) : 0, gw = wide > 10 ? ' g11' : wide > 8 ? ' g10' : '';
return head + K.map(i => {
const r = o.rows[i], me = r.cid === 'me', tag = me ? '' : rel(r.cid);
const d = me || !you ? 0 : o.pts ? r.v - you.v : you.tp - r.tp, ahead = o.pts ? d >= .05 : d > 0;
const gap = me || !you ? '' : o.pts ? gapPts(r.v, you.v) : d > 0 ? `${d} ahead` : d < 0 ? `${-d} back` : 'tied';
return `${hasLine && i > li && !K.some(q => q > li && q < i) ? `<span class="bl"><i>${qLine(o.q, o.line)}</i></span>` : ''}<span class="br${me ? ' me' : ''}${gw}"><i class="n">${o.pts ? r.place : posf(r.pos, r.tied)}</i>${faceImg(r.cid)}<span class="w"><b>${me ? 'You' : esc(sName(r.cid))}</b>${tag ? `<small> ${tag}</small>` : ''}</span><i class="v">${o.pts ? pts0(r.v) : fmtPar(r.tp)}</i><i class="g${ahead ? ' up' : ''}">${me && o.pts ? 'pts' : gap}</i></span>`;
}).join('');
}
function missBox(s) {
const T = SN.standings(s), one = cid => { if (!s.roster[cid]) return ''; const r = T.find(x => x.cid === cid);
return `<span class="br fr">${faceImg(cid)}<span class="w"><b>${esc(sName(cid))}</b><small> ${rel(cid)}</small></span><i class="g${r ? ' up' : ''}">${r ? `got a card, ${ord(r.rank)}` : 'missed too'}</i></span>`; };
return { t: s.q.po ? 'You missed a card in the playoff' : `You missed a card by ${s.q.miss}`, html: one('rival') + one('friend') + '<span class="bx">The Qualifier comes round again, and next time it is one round.</span>' };
}
function winterBox(s) {
const has = k => !!s.roster[k], A = s.awards || {}, so = SN.story ? SN.story(s) : null, e2 = so && so.cal >= 3 ? { season: so.n, cal: so.cal } : {};
const W = G.Beats && G.Beats.winter ? G.Beats.winter({ champ: Array.isArray(A.champion) && A.champion.includes('me'), keep: !!s.me.keep, count: s.vs || {}, has: { friend: has('friend'), rival: has('rival') }, ...e2 }) : [];
const two = [...W.filter(b => b.who === 'mac').slice(0, 1), ...W.filter(b => b.who === 'friend' || b.who === 'rival'), ...W.filter(b => b.who === 'cliff')].slice(0, 2);
return { t: 'Winter', html: two.map(b => `<span class="bw" data-beat="${b.id}">${b.who === 'cliff' ? '' : faceImg(b.who)}<span${b.who === 'cliff' ? ' class="nop"' : ''}><b>${b.who === 'mac' ? 'Mac' : b.who === 'cliff' ? 'Cliff' : esc(sName(b.who))}${rel(b.who) ? `<small>, ${rel(b.who)}</small>` : ''}</b> ${esc(b.text)}</span></span>`).join('') };
}
function season2() {
const s = SEASON, box = $('seBody'), first = !box.querySelector('.s2'), nw = newsOf(s); $('vSeason').classList.add('s2'); $('vSeason').classList.toggle('nws', !!nw);
if (nw) { se.stop = null; box.innerHTML = newsHtml(s, nw); box.scrollTop = 0; for (const c of box.querySelectorAll('.lhat canvas')) macHat(c); seasonBar(); return; }
let plan = null, B;
if (!s) { const ros = store.get(SN.KEY.roster), n = (ros && ros.n ? ros.n : 0) + 1; plan = SN.plan(n); $('seNote').textContent = `Season ${n}`;
B = { t: `Season ${n}`, text: ros && ros.meCard ? `You hold a card, so you start at ${theEv(plan[1].ev)}. The top ${SN.CARDS} at the end of the season keep theirs.` : `You start at the Qualifier, with the players who have no card. The top ${SN.QLINE} and ties earn one.` }; }
else B = qMissed(s) ? missBox(s) : offOn(s) && offAt(s) > 0 ? winterBox(s) : cupBox(s) || boardOf(s);
S2.plan = plan; S2.B = B; S2.road = roadOf(s, plan);
const R = s ? SN.route(s) : plan, cur = s && !s.done ? s.at.s : !s ? 0 : R.length - 1, at = se.stop != null ? se.stop : cur;
box.innerHTML = `<div class="s2${B.rows ? '' : ' txt'}"><div class="srd"><canvas id="seRoad" class="px" role="slider" tabindex="0" aria-label="The season’s weeks" aria-valuemin="1" aria-valuemax="${R.length}" aria-valuenow="${at + 1}" aria-valuetext="${esc(roadText(R, at))}"></canvas><button type="button" class="scal" id="seCal" aria-label="The calendar">${CALICO}</button></div>` +
`<div id="seHole" class="shw">${holeCard(s, plan)}</div><${B.open ? 'button type="button"' : 'div'} class="sb2${B.t === 'Winter' ? ' win' : ''}" id="seBoard"></${B.open ? 'button' : 'div'}></div>`;
seasonBar(); size2(); if (first && document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (view === 'season' && $('seRoad')) size2(); });
if (S2.sheet === 'post' && $('dOpen').open) postSheet();
}
const roadText = (R, i) => `${R[i].ev}, ${cname(R[i].course)}${ROADW[S2.road[i]] ? ', ' + ROADW[S2.road[i]] : ''}`;
function size2() {
const b = $('seBoard'), box = $('seBody'); if (!b || !box.clientHeight || !S2.B) return;
$('vSeason').classList.toggle('fitp', WIDE() && !S2.B.rows);
const row = 28, wide = innerHeight <= 560 && innerWidth > innerHeight; let n = 4; b.innerHTML = boardHtml(S2.B, n);
if (S2.B.rows && WIDE()) { n = clamp(Math.floor((b.clientHeight - 46) / 32), 4, 14); b.innerHTML = boardHtml(S2.B, n); while (n > 4 && b.scrollHeight > b.clientHeight) b.innerHTML = boardHtml(S2.B, --n); }
else if (S2.B.rows && !wide) { const spare = $('seHole').querySelector('.shp').clientHeight - 58; n = Math.min(12, 4 + Math.max(0, Math.floor(spare * .66 / row))); while (n > 4) { b.innerHTML = boardHtml(S2.B, n); if ($('seHole').querySelector('.shp').clientHeight >= 44) break; b.innerHTML = boardHtml(S2.B, --n); }
if (n === 4 && $('seHole').querySelector('.shp').clientHeight < 40 && $('vSeason').classList.contains('early')) b.innerHTML = boardHtml(S2.B, 3); }
S2.h = box.clientHeight;
fit2(); roadDraw();
}
function fit2() {
const l = document.querySelector('#seHole .shl2'); if (l) { const over = () => l.scrollWidth > l.clientWidth, g = l.querySelector('.gof'); if (over() && g) g.remove(); }
for (const w of document.querySelectorAll('#seBoard .w')) { const over = () => w.scrollWidth > w.clientWidth, sm = w.querySelector('small'); if (over() && sm) sm.textContent = sm.textContent.replace('your ', ''); if (over()) w.style.fontSize = '14px'; if (over()) { const b = w.querySelector('b'), q = b.textContent.split(' '); if (q.length > 1) b.textContent = `${q[0][0]}. ${q.slice(1).join(' ')}`; } }
}
addEventListener('resize', () => { if (SEASON2 && view === 'season' && $('seRoad')) size2(); });
if (SEASON2 && window.ResizeObserver) new ResizeObserver(() => { if (view === 'season' && $('seRoad') && $('seBody').clientHeight && Math.abs($('seBody').clientHeight - (S2.h || 0)) > 2) size2(); }).observe($('seBody'));
function stop2(k) {
const R = SEASON ? SN.route(SEASON) : S2.plan; if (k === (SEASON && !SEASON.done ? SEASON.at.s : -1)) k = null; if (k === se.stop) return;
se.stop = k; $('seHole').innerHTML = holeCard(SEASON, S2.plan); deskScene(); fit2(); roadDraw(); sfx('ui_tick');
const at = k != null ? k : SEASON && !SEASON.done ? SEASON.at.s : R.length - 1, r = $('seRoad'); r.setAttribute('aria-valuenow', at + 1); r.setAttribute('aria-valuetext', roadText(R, at));
}
{ let on = false, was = null, moved = false; const B = $('seBody'); ownDrag(B, '#seRoad'); const at = e => { const q = $('seRoad').getBoundingClientRect(); return clamp(Math.floor((e.clientX - q.left) / q.width * S2.road.length), 0, S2.road.length - 1); };
B.addEventListener('pointerdown', e => { if (e.target.id !== 'seRoad' || e.button) return; on = true; moved = false; was = se.stop; try { e.target.setPointerCapture(e.pointerId); } catch (er) { } const k = at(e); if (k !== was) stop2(k); });
B.addEventListener('pointermove', e => { if (!on) return; const k = at(e); if (k !== se.stop) { if (se.stop != null || k !== (SEASON && SEASON.at.s)) moved = true; stop2(k); } });
B.addEventListener('pointerup', e => { if (!on) return; on = false; if (!moved && was != null && at(e) === was) stop2(null); });
B.addEventListener('pointercancel', () => { on = false; });
B.addEventListener('keydown', e => { if (e.target.id !== 'seRoad') return; const d = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: 1, ArrowDown: -1 }[e.key]; if (!d) return; e.preventDefault(); const c = se.stop != null ? se.stop : SEASON && !SEASON.done ? SEASON.at.s : 0; stop2(clamp(c + d, 0, S2.road.length - 1)); }); }
const WINNEWS = !/[?&]winnews=0(?!\d)/.test(location.search);
function newsOf(s) {
const h = WINNEWS && s && s.sheet; if (!h || !h.tell || (SNEED && SNEED.need === 'live')) return null;
const i = s.stops.findIndex(x => x.id === h.stop), st = s.stops[i]; if (i < 1 || !st.done || st.sim || !st.res || s.stops.slice(i + 1).some(x => x.done)) return null;
const m = st.res.find(r => r.cid === 'me'), P = st.playoff; if (!m || !(m.pos === 1 || (P && P.cids && P.cids.includes('me')))) return null;
if (Array.isArray(h.tell)) return { st, posts: h.tell };
const L = CAR && WD ? (CAR.letters || []).filter(l => !l.read && l.id !== 'L4' && l.season === s.n && l.stop === st.id && WD.LETTERS[l.id]).map(l => l.id) : [], sp = spLetterNew(s);
return { st, posts: sp ? [...L, `sp${sp.tier}`] : L };
}
function newsHtml(s, nw) {
const hz = se.hz && se.hz.stop === nw.st.id ? hazardBox(s) : '', paper = (a, when, text, sig, b = '') => `<div class="nl"><div class="paper">${a}<small>${esc(when)}</small><p>${esc(text)}</p><p class="sig">${esc(sig)}</p></div>${b}</div>`;
const mine = !!hz && se.hz.lines.some(l => l.text.includes(String(look.name || '').trim().split(/\s+/).pop()));
return `<div class="s2 nwp" id="seNews">${mine ? hz : ''}${nw.posts.map(id => {
if (id.startsWith('sp')) { const L = SV && CAR ? SV.letter(CAR, s, +id.slice(2)) : null; return L ? paper(`<span class="lhead">${L.head}</span>`, L.when, L.body, L.name, `<div class="lterms">${spTerms(L)}</div>`) : ''; }
const l = (CAR.letters || []).find(x => x.id === id), T = WD.LETTERS[id]; return l && T ? paper('<span class="lhat" aria-hidden="true"><canvas class="px" width="24" height="24"></canvas></span>', `${T.when} · Season ${l.season}`, T.text, 'Mac') : '';
}).join('')}${mine ? '' : hz}</div>`;
}
function newsRead(s) {
if ($('vSeason').hidden) return; let any = false; const nw = newsOf(s), read = id => { const l = CAR && (CAR.letters || []).find(x => x.id === id); if (l && !l.read) l.read = any = true; };
if (nw) { const was = (s.hazard || {}).seen; for (const id of nw.posts) { if (!id.startsWith('sp')) read(id); else if (CAR.sp && (CAR.sp.seen || 0) < +id.slice(2)) { CAR.sp.seen = +id.slice(2); any = true; } }
if (se.hz && s.hazard && se.hz.stop === nw.st.id) s.hazard.seen = se.hz.stop;
if (!Array.isArray(s.sheet.tell) || was !== (s.hazard || {}).seen) { s.sheet.tell = nw.posts; SN.save(s); } }
else if ($('seNight')) read('L4');
if (any) saveCar();
}
function newsDone() { const s = SEASON; if (!newsOf(s)) return; s.sheet.tell = 0; SN.save(s); sfx('ui_confirm'); season(); const g = $('seBar').querySelector('.go'); if (g) g.focus({ preventScroll: true }); }
function nightRow(s, live) {
const l = WINNEWS && WD && CAR && s && !s.done && !live ? (CAR.letters || []).find(x => x.id === 'L4') : null; if (!l || l.season !== s.n) return '';
const W = SN.where(s); return W.d > 0 && W.stop.id === l.stop ? `<div class="sear nt" id="seNight" role="note" aria-label="Mac">${faceImg('mac')}<span>${esc(WD.LETTERS.L4.text)}</span></div>` : '';
}
const letters2 = s => (CAR && WD ? (CAR.letters || []).filter(l => WD.LETTERS[l.id] && (!l.read || l.season === s.n)).sort((a, b) => b.at - a.at) : []);
const firstWords = (t, max = 32) => { const q = String(t || '').trim(), one = (q.match(/^.*?[.!?](?=\s|$)/) || [q])[0]; if (one.length <= max) return `“${one}”`; const w = one.split(' '); while (w.length > 1 && w.join(' ').length > max) w.pop(); return `“${w.join(' ').replace(/[^\p{L}\p{N}]+$/u, '')}…”`; };
function slideNow(s) {
if (!WALKFIX || !WD || !WD.slide || !CAR || !GR || making() || CAR.flash.done === 'before') return null;
try { const q = (CAR.letters || []).find(l => l.id === 'L3' && l.season === s.n), x = WD.slide(s, cards(), q ? q.stop : ''); if (!x) return null; const can = GW.blocked(GR, rate, x.k); return { ...x, can, text: WD.slideText(x, can) }; } catch (e) { return null; }
}
function postList(s) {
const P = []; let sp = null; try { sp = spLetterNew(s); } catch (e) { }
if (sp) P.push({ k: 'letter', id: `sp${sp.tier}`, t: `A letter from ${SV.name(carNow(), sp.tier)}`, w: 'Their offer', ic: 'paper', n: true });
for (const l of letters2(s)) P.push({ k: 'letter', id: l.id, t: 'A letter from Mac', w: WD.LETTERS[l.id].when, ic: 'mac', n: !l.read });
if (se.hz) P.push({ k: 'hz', id: 'hz', t: 'The Hazard', w: hzWhen(s, se.hz), ic: 'paper', n: (s.hazard || {}).seen !== se.hz.stop });
for (const b of se.said) P.push({ k: 'said', id: b.id, t: b.who === 'mac' ? 'Mac' : b.who === 'rival' ? 'Your rival' : 'Your friend', w: WALKFIX ? firstWords(b.text) : 'Said after the last round', ic: b.who, n: !S2.read[b.id], b });
const sl = slideNow(s); if (sl) P.push({ k: 'slide', id: `slide-${sl.stop}`, t: 'Mac', w: firstWords(sl.text), ic: 'mac', n: s.slide !== sl.stop, sl });
return P.sort((a, b) => (b.n ? 1 : 0) - (a.n ? 1 : 0));
}
function seAskOff() {
if (!SEASON2 || view !== 'season' || !se.ask) return false; const was = se.ask; se.ask = null; bar2(); sfx('ui_back'); const b = $(was === 'sim' ? 'seSimAsk' : was === 'early' ? 'seEarly' : 'sePlay'); if (b) b.focus({ preventScroll: true }); return true;
}
const EARLY = { on: !/[?&]travel=0(?!\d)/.test(location.search), price: 1, look: /[?&]tuewalk=0(?!\d)/.test(location.search) ? '' : ' key' };
function earlyRow(s, live) {
const c = carNow(), W = !EARLY.on || !s || s.done || live || (SNEED && SNEED.need === 'sim') ? null : SN.where(s); if (!c || !GR || !W || W.d !== 0 || W.stop.k === 'q') return '';
if (c.early === earlyKey(s)) return `<div class="sear in" id="seEarlyIn" role="status"><b>You’re here early.</b><small>A little sharper in round one.</small></div>`;
return (c.money || 0) < EARLY.price ? '' : `<button type="button" class="sear${EARLY.look}" id="seEarly"><b>Travel a day early · ${GE.money(EARLY.price)}</b><small>A little sharper in round one.</small></button>`;
}
const earlyKey = s => `${String(s.id).slice(0, 24)}:${s.stops[s.at.s].id}`;
function earlyBuy() {
const s = SEASON, c = carNow(); if (!earlyRow(s, SNEED && SNEED.need === 'live') || c.early === earlyKey(s) || (c.money || 0) < EARLY.price) return false;
c.money -= EARLY.price; c.early = earlyKey(s); CR.save(c); return true;
}
function bar2() {
const s = SEASON, bar = $('seBar'), go = (t, id, x = '') => `<button class="b go" type="button" ${id}>${t}</button>${x}`, two = (a, b) => `<div class="sg1 two">${a}${b}</div>`, one = g => `<div class="sg1">${g}</div>`;
if (!s) { const ros = store.get(SN.KEY.roster), n = (ros && ros.n ? ros.n : 0) + 1, cs = carStep();
bar.innerHTML = one(GR && cs === 'ground' ? go('The practice ground', 'data-go="career"') : GR && cs ? go('Your friend and rival', 'data-go="career"') : GR ? go(`Start season ${n}`, 'id="seStart"') : cs && cs !== 'today' ? go('Begin your career', 'data-go="career"') : go('Make your golfer', 'data-go="player"')); return; }
if (newsOf(s)) { const t = s.done ? 'See your season' : `On to ${esc(theEv(SN.where(s).stop.ev))}`; $('vSeason').classList.remove('early'); bar.innerHTML = one(go(t, `id="seTold"${t.length > 30 ? ' style="font-size:16px"' : ''}`)); return; }
const live = SNEED && SNEED.need === 'live' ? SNEED.live : null, other = openCard(), prac = other && !seasonCard(other), W = s.done ? null : SN.where(s);
const cu = cupStep(s), er = earlyRow(s, live) || cupRow(s, cu) || nightRow(s, live), ask = (q, a, b, top = '') => `${top}<div class="sask${top ? ' er' : er ? ' tall' : ''}"><p>${esc(q)}</p><div class="sg1 half">${a}${b}</div></div>`, B = (t, id, c = '') => `<button class="b${c}" type="button" id="${id}">${t}</button>`;
$('vSeason').classList.toggle('early', !!er);
if ((!s.done || cu) && !live && se.ask === 'file' && prac) { bar.innerHTML = ask(`Leave your practice round at ${cname(other.course)}? It${other.holes.length ? '’s kept as unfinished' : ' won’t be kept'}.`, B('Tee off', 'sePlayYes', ' go'), B('Not yet', 'seNo')); return; }
if (!s.done && !live && se.ask === 'sim' && SNEED && SNEED.need !== 'sim') { bar.innerHTML = ask('Simulate both rounds? The result counts, but it earns no XP.', B('Play it', 'sePlay'), B('Simulate', 'seSimYes')); return; }
if (se.ask === 'cupout' && s.done) { bar.innerHTML = ask(`Start season ${s.n + 1}? The ${G.Cup.NAME} is not over, and it ends here.`, B('Not yet', 'seNo', ' go'), B(`Start season ${s.n + 1}`, 'seCupOut')); return; }
if (se.ask === 'cupno' && cu && cu.k === 'invite') { bar.innerHTML = ask('Sure? It comes once a season.', B('I’ll play', 'seCupYes', ' go'), B('Not this year', 'seCupNo')); return; }
if (se.ask === 'cup' && cu && cu.k === 'invite') { const v = G.Cup.view(s, LR); bar.innerHTML = ask(`${v.name}: you made the team, ${ord(v.place)} of ${v.of}. Will you play?`, B('I’ll play', 'seCupYes', ' go'), B('Not this year', 'seCupNo')); return; }
const nw = postList(s).some(p => p.n), sg3 = `<div class="sg3"><button class="b" type="button" id="sePost">Post${nw ? '<i class="dot" role="img" aria-label="something new"></i>' : ''}</button><button class="b" type="button" id="seStand">Standings</button><button class="b" type="button" id="seGoals">Goals</button></div>`;
if (se.ask === 'early' && er) { bar.innerHTML = ask(`Travel a day early? ${GE.money(EARLY.price)} · you have ${GE.money(carNow().money || 0)}.`, B('Cancel', 'seNo'), B('Buy', 'seEarlyYes', ' go'), sg3); if (SCR) bar.querySelector('.sask p').insertAdjacentHTML('beforeend', '<span class="why"> A little sharper in round one.</span>'); return; }
const g = s.done ? (!GR ? one(go('Make your golfer', 'data-go="player"')) : qMissed(s) ? one(go('Back to the Qualifier', 'id="seStart"')) : offAt(s) < 1 ? (cu ? two(B('Winter', 'seOff'), go(cu.b, 'id="seCup"')) : one(go('On to winter', 'id="seOff"'))) : two(B('Practice', 'seOffGr'), go(`Start season ${s.n + 1}`, 'id="seStart"')))
: live ? one(`<a class="b go" ${launchAttrs({ course: live.course, hole: openHole(live), mode: 'round' })}>${midOf(live) ? `Resume ${midWords(midOf(live))}` : !poHole(live) && !LR.next(live) ? 'Back to your card' : `Continue: ${poHole(live) ? `the playoff, the ${ord(poHole(live))}` : `the ${ord(LR.next(live) || 1)}`}`}</a>`)
: SNEED && SNEED.need === 'sim' ? one(go('Simulate', 'id="seSim"'))
: W.d === 0 && W.stop.k !== 'q' ? two(B('Simulate', 'seSimAsk'), go(`Tee off: ${SN.DAYN[W.day]}`, 'id="sePlay"')) : one(go(`Tee off: ${SN.DAYN[W.day]}`, 'id="sePlay"'));
bar.innerHTML = sg3 + er + g;
}
const CX = { busy: false, back: false };
const cupHere = s => !!(SEASON2 && G.Cup && G.Cup.on && offOn(s));
function cupOpen(s) { if (cupHere(s) && !s.cup) try { G.Cup.open(s); } catch (e) { console.error(e); } }
function cupStep(s) {
if (!cupHere(s)) return null; const C = G.Cup, at = C.stage(s), seen = s.cupAt | 0; if (!at) return null;
if (at === 'nat') return { k: at, b: C.NAME, h: 'Which country is yours?' };
if (at === 'invite' || (at === 'done' && s.cup.say === 'out' && seen < 4)) return { k: at === 'invite' ? at : 'missed', b: C.NAME, h: 'A letter for you' };
if (at === 'done') return s.cup.say === 'yes' && seen < 4 ? { k: 'end', b: 'The board', h: 'The board is in' } : null;
if (at === 'r2' && seen < 3) return { k: 'day1', b: 'The board', h: 'The board after the pairs' };
const c = C.live(s, LR), m = c && midOf(c), n = c && LR.next(c), u = c && C.score(c.cup.w), two = at === 'r2';
if (c) return { k: 'live', c, b: m ? `Resume ${midWords(m)}` : n ? `Continue: the ${ord(n)}` : 'Back to your card', h: `${two ? 'Singles' : 'Pairs'} · ${u.n ? `${u.up ? `${Math.abs(u.up)} ${u.up > 0 ? 'up' : 'down'}` : 'tied'} after ${u.n}` : 'the first tee'}` };
return { k: at, b: `Tee off: ${two ? 'singles' : 'pairs'}`, h: two ? 'Round two, the singles' : 'Round one, the pairs' };
}
function cupRow(s, st) {
return st && offAt(s) > 0 ? `<button type="button" class="sear" id="seCup"><b>${esc(G.Cup.NAME)}</b><small>${st.b === G.Cup.NAME ? `Before season ${s.n + 1} starts` : `${esc(st.b)}, before season ${s.n + 1}`}</small></button>` : '';
}
function cupBox(s) {
if (!cupHere(s) || !s.cup || !(s.cup.say === 'yes' || (s.cup.say && ((s.cupAt | 0) > 3 || s.cup.say === 'no')))) return null;
const C = G.Cup, v = C.view(s, LR), c = cname(v.course), nm = id => { const p = [...v.teams.us, ...v.teams.intl].find(x => x.cid === id); return p ? p.name : ''; }, two = (a, b) => `${C.SIDE.us} ${C.fmt(a)}, ${C.SIDE.intl} ${C.fmt(b)}`, foes = v.foes.map(nm).join(' and ');
if (v.stage === 'done' && ((s.cupAt | 0) > 3 || v.say !== 'yes')) { const w = v.won, tot = v.playoff ? `${v.playoff[w]} won the playoff, after 9 points each` : v.last ? 'Nine each' : `${C.fmt(Math.max(v.score.us, v.score.intl))} to ${C.fmt(Math.min(v.score.us, v.score.intl))}`, how = `${tot}, at ${c}.${v.last ? ` ${C.SIDE[w]} won the last match, and the Cup with it.` : ''}`;
return { t: v.say === 'yes' && w === v.side ? `You won the ${v.name}` : `${C.SIDE[w]} won the ${v.name}`, text: `${how}${v.say === 'yes' ? (w === v.side ? ' The Cup is in your clubhouse.' : '') : v.say === 'out' && v.place ? ` You were ${ord(v.place)} on your side: the first ${v.of} play.` : ''}`, open: 'cup' }; }
if (v.stage === 'done' || (v.stage === 'r2' && (s.cupAt | 0) < 3)) return { t: v.name, text: `Your match at ${c} is over. The board has the rest.` };
if (v.stage === 'r1') return { t: `${v.name}, the pairs`, text: `You and ${nm(v.partner)} play ${foes} at ${c}. You both drive, pick one ball, then take turns.` };
if (v.half) return { t: v.live ? two(v.score.us, v.score.intl) : two(v.after1.us, v.after1.intl), text: `Everyone else has finished. You play the last match at ${c}, against ${foes}, their best player of the season.${v.live ? ' Win or tie and the Cup is ours. Lose it and the Cup is theirs.' : ''}` };
return { t: two(v.after1.us, v.after1.intl), text: `The singles, at ${c}. You go last, against ${foes}, their best player of the season.` };
}
function cupBack(s) {
const st = cupStep(s); if (!st) return; cupReady().catch(() => {});
if ((st.k === 'day1' || st.k === 'end') && !CX.back) { CX.back = true; setTimeout(() => { if (view === 'season' && !document.querySelector('dialog[open]')) cupGo(); }, 250); }
}
const cupDark = on => { let d = $('cupDark'); if (on && !d) { d = document.createElement('div'); d.id = 'cupDark'; d.style.cssText = 'position:fixed;inset:0;z-index:60;background:#0c1416'; document.body.append(d); } else if (!on && d) d.remove(); };
async function cupShow(s, kind, o = {}) {
const S = G.CupScene; if (!S) return undefined; const v = G.Cup.view(s, LR), d = v && S.data(v, kind, { look, day: o.day, eve: o.eve }); if (!d) return undefined; if (o.set) o.set(d);
const a = await new Promise(yes => { if (!S.open(kind, d, { still: !motionOn(), done: yes })) { console.warn('cup screen', kind, S.why); yes(undefined); } });
await new Promise(r => setTimeout(r, 60)); return a;
}
const cupMine = d => { const i = d.rows.findIndex(r => r.me), r = d.rows[i]; if (i < 0 || !r.over) return; const k = r.up > 0 ? 'us' : r.up < 0 ? 'intl' : '', was = { ...d.score }; if (k) was[k]--; else { was.us -= 0.5; was.intl -= 0.5; } d.was = was; d.wasRows = d.rows.map((x, j) => (j === i ? { ...x, over: false, txt: '' } : x)); };
const cupAll = d => { d.was = { us: 0, intl: 0 }; d.wasRows = d.rows.map(x => ({ ...x, over: false, up: 0, thru: 0, txt: '' })); };
async function cupGo(yes) {
if (CX.busy) return; seasonSync(); const s = SEASON, st = cupStep(s); if (!st) { season(); return; }
const seen = n => { s.cupAt = Math.max(s.cupAt | 0, n); SN.save(s); }; let tee = false;
if (st.k === 'live') { sfx('ui_confirm'); LR.go(st.c.course, openHole(st.c), 'round', { grow: growLaunch(st.c.course, false) }); return; }
if (st.k === 'nat') { cupNat(s); return; }
if ((st.k === 'r1' || st.k === 'r2') && !yes) { const c = openCard(); if (c && !seasonCard(c)) { se.ask = 'file'; ASKB.open(); seasonBar(); sfx('ui_select'); $('sePlayYes').focus(); return; } }
CX.busy = true; sfx('ui_select');
try { try { await cupReady(); } catch (e) { console.warn('cup screens', e); }
if (G.CupScene) cupDark(true);
if (st.k === 'invite') { const a = G.CupScene ? await cupShow(s, 'invite') : undefined; if (a === 'play' || a === 'pass') { G.Cup.answer(s, a === 'play'); if (a === 'pass') { seen(4); await cupShow(s, 'board', { day: 2, set: d => { d.told = true; } }); } else if (await cupShow(s, 'sheet') !== null) seen(1); } else if (a === undefined) { se.ask = 'cup'; ASKB.open(); } }
else if (st.k === 'missed') { await cupShow(s, 'missed'); await cupShow(s, 'board', { day: 2 }); seen(4); }
else if (st.k === 'r1') { const at = s.cupAt | 0; tee = at > 1 || ((at > 0 || await cupShow(s, 'sheet') !== null) && await cupShow(s, 'walk') !== null && await cupShow(s, 'partner') !== null); if (tee && at < 2) seen(2); }
else if (st.k === 'r2') tee = await cupShow(s, 'board', { day: 2, eve: true }) !== null;
else if (st.k === 'day1') { await cupShow(s, 'board', { day: 1, set: cupAll }); seen(3); }
else if (st.k === 'end') { await cupShow(s, 'board', { day: 2, set: cupMine }); await cupShow(s, s.cup.won === s.cup.side ? 'lift' : 'lost'); seen(4); }
} catch (e) { console.error(e); } finally { CX.busy = false; }
if (tee && cupTee(s)) return;
cupDark(false); season(); hud(); if (view === 'season') { const g = $('seBar').querySelector('.go'); if (g) g.focus({ preventScroll: true }); }
}
function cupTee(s) {
const L = G.Cup.launch(s), course = s.cup.course; if (!L) return false;
const cur = openCard(); if (cur && !seasonCard(cur)) endCard(cur);
try { SAVE.setItem(LR.KEY.launch, JSON.stringify({ course, hole: 1, mode: 'round', fresh: true, pin: null, tee: null, at: Date.now(), season: L, grow: growLaunch(course, false) })); } catch (e) { return false; }
sfx('ui_confirm'); LR.leave(LR.url(course, 1, 'round', { fresh: true }), { pic: wayPic() }); cupDark(false); return true;
}
function cupNat(s) {
const h = $('hNat'), was = h.textContent; natOpen(null); h.textContent = 'Which country is yours?';
$('dNat').addEventListener('close', () => { h.textContent = was; if (!nat.picked) return; seasonSync(); G.Cup.open(SEASON, { nat: natCur() }); season(); hud(); setTimeout(() => cupGo(), 60); }, { once: true });
}
function cupTap(t) {
if (t.id === 'seCup') cupGo();
else if (t.id === 'seBoard' && S2.B && S2.B.open === 'cup') { if (!CX.busy) { CX.busy = true; sfx('ui_select'); cupReady().then(() => cupShow(SEASON, 'board', { day: 2 })).catch(() => {}).then(() => { CX.busy = false; const b = $('seBoard'); if (b && b.focus) b.focus({ preventScroll: true }); }); } }
else if (t.id === 'sePlayYes' && SEASON && SEASON.done) { ASKB.free(); se.ask = null; cupGo(true); }
else if (t.id === 'seCupNo' && se.ask === 'cup') { se.ask = 'cupno'; seasonBar(); sfx('ui_select'); $('seCupYes').focus(); }
else if (t.id === 'seCupYes' || t.id === 'seCupNo') { ASKB.free(); se.ask = null; const y = t.id === 'seCupYes'; G.Cup.answer(SEASON, y); if (!y) { SEASON.cupAt = 4; SN.save(SEASON); } season(); hud(); sfx('ui_confirm'); }
else if (t.id === 'seStart' && cupHere(SEASON) && SEASON.cup && SEASON.cup.say === 'yes' && !SEASON.cup.done) { se.ask = 'cupout'; ASKB.open(); seasonBar(); sfx('ui_select'); $('seNo').focus(); }
else return false; return true;
}
function sheet3(key, title, html, o = {}) {
const D = $('dOpen'), was = D.open; S2.sheet = key;
D.innerHTML = `<div class="s3h"><h2 id="dOpenH" tabindex="-1">${esc(title)}</h2>${o.note ? `<small class="s3n">${esc(o.note)}</small>` : ''}<button class="b" type="button" id="shX">${o.back ? 'Back' : 'Close'}</button></div>${o.tabs || ''}<div class="s3b">${html}</div>`; D.classList.add('s3'); D.classList.remove('t2s');
$('shX').onclick = () => { if (o.back) { sfx('ui_back'); o.back(); } else D.close(); }; D.onclick = e => { if (e.target === D) D.close(); else sheetTap(e); };
D.onclose = () => { D.classList.remove('s3'); D.onclick = null; S2.sheet = null; sfx('ui_sheet_close'); if (view === 'season' || view === 'results') { if (view === 'season') bar2(); const b = document.querySelector(o.from || S2.from || '#x'); if (b) b.focus({ preventScroll: true }); } };
if (o.from) S2.from = o.from; if (!was) { D.showModal(); sfx('ui_sheet_open'); } $('dOpenH').focus({ preventScroll: true });
const b = D.querySelector('.s3b'), m = o.to && b.querySelector(o.to); b.scrollTop = m ? Math.max(0, m.offsetTop - (o.top != null ? o.top : (b.clientHeight - m.offsetHeight) / 2)) : 0;
}
const formWord = (s, cid) => { const f = s && !s.done && SN.formAt ? SN.formAt(s, cid) : null; return f && f.at >= 2 ? (f.dir > 0 ? 'In form' : 'Cold') : ''; };
function formFit() { for (const m of $('dOpen').querySelectorAll('.r4 .fm')) { const w = m.parentNode; if (w.scrollWidth > w.clientWidth || m.offsetTop > w.firstChild.offsetTop + 8) m.remove(); } }
const row4 = (cid, n, sub, v, x, fm) => `<button type="button" class="r4${cid === 'me' ? ' me' : ''}" data-p="${esc(cid)}"><i class="n">${n}</i>${faceImg(cid)}<span class="w"><b>${cid === 'me' ? 'You' : esc(sName(cid))}</b>${rel(cid) ? `<small> ${rel(cid).replace('your ', '')}</small>` : ''}${fm ? `<small class="fm"> ${fm}</small>` : ''}${sub ? `<small class="u">${sub}</small>` : ''}</span><i class="v">${v}</i>${x == null ? '' : `<i class="x">${x}</i>`}</button>`;
const line4 = t => `<div class="l4"><i>${esc(t)}</i></div>`, none4 = t => `<p class="n4">${esc(t)}</p>`;
function aheadDue(s) { return !!(s && !s.done && !prof.aheadSaid && !newsOf(s) && !qMissed(s) && !offOn(s) && s.stops[s.at.s] && polishing(s.stops[s.at.s].course) && !(SNEED && SNEED.need === 'live')); }
function aheadNote() {
if (view !== 'season' || hand.on || document.querySelector('dialog[open]') || !aheadDue(SEASON)) return;
prof.aheadSaid = Date.now(); saveProf(); const s = SEASON, ev = (SN.rt(s, s.stops[s.at.s].id) || {}).ev;
sheet3('ahead', 'From here on', `<div class="ahd"><p>Some of the courses ahead are still being polished, so you may meet a rough edge. Your rounds, money and ranking all count as before.</p><p>If something looks wrong, Menu, then Send feedback, tells us in two taps.</p></div><button class="b go" type="button" id="ahGo">On to ${esc(theEv(ev))}</button>`, { from: '#sePlay' });
$('ahGo').onclick = () => $('dOpen').close(); $('shX').hidden = true;
}
document.addEventListener('close', () => { if (view === 'season' && aheadDue(SEASON)) setTimeout(aheadNote, 300); }, true);
function calSheet() {
const s = SEASON, R = s ? SN.route(s) : S2.plan, cur = s ? (s.done ? R.length : s.at.s) : -1, n = s ? s.n : (S2.plan && ((store.get(SN.KEY.roster) || {}).n || 0) + 1);
const html = R.map((rt, i) => {
const st = s && s.stops[i], done = !!(st && st.done), mine = done && st.entrants.includes('me'), m = mine && st.res.find(x => x.cid === 'me');
const r = done ? (!mine ? 'Didn’t play' : st.st.me === 'wd' ? 'Withdrew' : rt.k === 'q' ? (s.q.cards.includes('me') ? 'Card' : 'No card') : m ? (m.pos === 1 && !m.tied ? 'Won' : posf(m.pos, m.tied)) : '') : notBuilt(rt) ? 'Not open yet' : keyWord(rt);
const T = done ? `button type="button" data-w="${i}"` : 'div';
return `<${T} class="c4${i === cur ? ' cur' : ''}${!done && i !== cur ? ' fut' : ''}" data-i="${i}">${playImg(rt.course)}<span><b>${esc(rt.ev)}</b><small>${esc(cname(rt.course))}</small><small>${rt.date ? esc(SN.dates(rt)) : ''}</small></span><em class="${r === 'Won' || (!done && !notBuilt(rt)) ? 'au' : ''}">${r}</em></${done ? 'button' : 'div'}>`;
}).join('');
sheet3('cal', `Season ${n}`, html, { to: `[data-i="${clamp(cur - 1, 0, R.length - 1)}"]`, top: 0, from: '#seCal' });
}
function weekSheet(i, back) {
const s = SEASON, st = s.stops[i], rt = SN.route(s)[i], B = SN.board(s, i), live = SNEED && SNEED.need === 'live' && i === s.at.s ? SNEED.live : null, lv = live && liveBoard(live), rows = lv || B.rows, q = rt.k === 'q';
const m = B.done && st.res ? st.res.find(x => x.cid === 'me') : null, L1 = [`${cname(rt.course)}`, rt.date ? SN.dates(rt) : ''].filter(Boolean).join(' · ');
const L2 = B.done ? [endWord(s, i), m && m.pts ? `${pt1(m.pts)} points` : '', m && m.prize && GE ? `${GE.money(m.prize)} prize money` : ''].filter(Boolean).join(' · ') : lv ? 'As it stands' : `After ${SN.DAYN[SN.dayId(s, i, B.days - 1)]}`;
const po = B.playoff ? `${sName(B.playoff.winner)} won a playoff against ${B.playoff.cids.filter(c => c !== B.playoff.winner).map(sName).join(' and ')}.` : '';
const line = q && rows.length ? (B.done && s.q.short ? s.q.line : (() => { const L = rows.filter(r => !r.st).map(r => r.tp).sort((a, b) => a - b), k = qShort(s) ? SN.QLINE : 5; return L.length >= k ? L[k - 1] : null; })()) : null; let cut = false;
const top = `<div class="s3p"><p class="p4">${esc(L1)}</p><p class="p4 au">${esc(L2)}</p>${po ? `<p class="p4">${esc(po)}</p>` : ''}</div>`, html = rows.map(r => { let pre = ''; if (!cut && line != null && !r.st && r.tp > line) { cut = true; pre = line4(qLine(B.done && s.q.short ? SN.QLINE : qShort(s) ? SN.QLINE : 5, line)); }
return pre + row4(r.cid, r.st ? '' : posf(r.pos, r.tied), r.rounds ? r.rounds.slice(0, SN.daysOf(st)).filter(v => v != null).join(' and ') : '', r.st ? 'withdrew' : fmtPar(r.tp), B.done && rt.mult ? (r.st ? '' : pt1(r.pts)) : null); }).join('');
sheet3('week', rt.ev, html, { tabs: top, to: '.r4.me', back: back ? calSheet : null });
}
const STAT6 = [['avg', 'Scoring', v => `${v.toFixed(1)} a round`], ['dd', 'Driving distance', v => `${Math.round(v)} yd`], ['fir', 'Fairways hit', v => `${Math.round(v)}%`], ['gir', 'Greens hit', v => `${Math.round(v)}%`], ['scr', 'Pars saved', v => `${Math.round(v)}%`], ['putts', 'Putts', v => `${v.toFixed(1)} a round`]];
function standSheet(tab) {
const s = SEASON; if (tab) S2.tab = tab; const T = SN.standings(s), aw = s.done && s.awards && T.length ? awardsBox(s) : ''; if (S2.tab === 'awards' && !aw) S2.tab = 'points';
const tabs = `<div class="seg s4" role="tablist" aria-label="Standings">${[['points', 'Points'], ['leaders', 'Leaders'], ...(aw ? [['awards', 'Awards']] : [])].map(([k, l]) => `<button class="b" type="button" role="tab" data-t4="${k}" aria-selected="${S2.tab === k}">${l}</button>`).join('')}</div>`;
let html = '', to = null;
if (S2.tab === 'awards') html = aw;
else if (!T.length) html = none4('Nobody has a point yet. The list starts with the first event after the Qualifier.');
else if (S2.tab === 'points') { html = T.map((t, k) => row4(t.cid, ptPos(s, T, t), '', pts0(t.pts), null, formWord(s, t.cid)) + (k === SN.CARDS - 1 && T.length > SN.CARDS ? line4(`The top ${SN.CARDS} keep their cards`) : '')).join(''); to = '.r4.me'; }
else html = STAT6.map(([k, l, f]) => { const Q = SN.leaders(s, k); if (!Q.length) return ''; const me = Q.find(r => r.cid === 'me'), top = me && me.rank === 1 ? me : Q[0], mine = top.cid === 'me';
return `<button type="button" class="k4" data-k4="${k}">${faceImg(top.cid)}<span><small>${l}</small><b>${mine ? 'You' : esc(sName(top.cid))}</b></span><span class="kr"><b>${f(top.v)}</b><small${me ? ' class="au"' : ''}>${mine ? 'You lead' : me ? `You ${ord(me.rank)}` : 'You: no rounds yet'}</small></span></button>`; }).join('') || none4('No tour round is counted yet.');
const nr = S2.tab === 'leaders' ? Math.max(0, ...Object.values(s.stats).map(x => x.rds || 0)) : 0;
sheet3('stand', 'Standings', html, { tabs, to, note: nr ? `${s.done ? 'The whole season,' : 'Season so far, after'} ${nr} round${nr > 1 ? 's' : ''}` : '', from: tab ? '#seStand' : null }); formFit();
}
function statSheet(k) { const S4 = STAT6.find(x => x[0] === k), Q = SN.leaders(SEASON, k); sheet3('stat', S4[1], Q.map(r => row4(r.cid, r.place, '', S4[2](r.v))).join(''), { to: '.r4.me', back: () => standSheet() }); }
const goalSay = g => String(g.short || g.prog || '').replace(/^(\d+) of (\d+)$/, (t, a, b) => (+a > +b ? `Done: ${a} so far` : t)).replace(/^(\d+\w\w) · line \d+\w\w$/, 'You’re $1');
function goalSheet() {
const s = SEASON, gs = SN.goals(s), mk = m => (m === true ? '<i class="ok" role="img" aria-label="Done">✓</i>' : m === false ? '<i class="no" role="img" aria-label="Missed">✗</i>' : '<i class="gox"></i>');
const html = gs.map(g => `<div class="g4">${mk(g.met)}<span><b>${esc(g.want)}</b>${meterRow(g.m, goalSay(g))}</span></div>`).join('') + (spGoalLi(s) ? `<ul class="glist">${spGoalLi(s)}</ul>` : '');
const money = GE && (firstEvent() || spStrip(s)) ? prizeBox(s) : '';
sheet3('goals', 'Goals', (html || none4('No goals this season.')) + (money ? `<h3 class="h4">Prize money</h3>${money}` : ''), { from: '#seGoals' });
}
const PAPER = '<svg class="sf pp" viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true"><path fill="#efe8d4" d="M1 1h10v10H1z"/><path fill="#5a5238" d="M2 2h8v2H2zM2 5h4v1H2zM2 7h4v1H2zM2 9h4v1H2zM7 5h3v3H7zM7 9h3v1H7z"/></svg>';
function postSheet() {
const P = postList(SEASON);
sheet3('post', 'Post', P.length ? P.map((p, i) => `<button type="button" class="o4${p.n ? ' new' : ''}" ${p.k === 'letter' ? `data-letter="${esc(p.id)}"` : `data-o4="${i}"`}>${p.ic === 'paper' ? PAPER : faceImg(p.ic)}<span><b>${esc(p.t)}</b><small>${esc(p.w)}</small></span>${p.n ? '<i class="dot" role="img" aria-label="new"></i>' : ''}</button>`).join('') : none4('Nothing new. Play a round.'), { from: '#sePost' });
}
function sheetTap(e) {
if (r3Tap(e)) return;
const q = c => e.target.closest(c), s = SEASON; let t;
if ((t = q('[data-go]'))) { $('dOpen').close(); return; }
if ((t = q('[data-skill4]'))) { const k = t.dataset.skill4; let n = 0; const go = () => { if (!n++) { show('player'); if (view !== 'player') return; const r = $('grBody').querySelector(`[data-sk="${k}"]`); if (r) r.scrollIntoView({ block: 'center' }); skillSheet(k); } };
addEventListener('popstate', () => setTimeout(go, 0), { once: true }); setTimeout(go, 400); $('dOpen').close(); return; }
if ((t = q('[data-p]')) && s) { playerCard(t.dataset.p); return; }
if ((t = q('[data-w]'))) { sfx('ui_select'); weekSheet(+t.dataset.w, true); return; }
if ((t = q('[data-t4]'))) { sfx('ui_tick'); S2.tab = t.dataset.t4; standSheet(); const b = $('dOpen').querySelector(`[data-t4="${S2.tab}"]`); if (b) b.focus({ preventScroll: true }); return; }
if ((t = q('[data-k4]'))) { sfx('ui_select'); statSheet(t.dataset.k4); return; }
if ((t = q('[data-o4]'))) { const p = postList(s)[+t.dataset.o4]; if (!p) return; sfx('ui_select');
if (p.k === 'hz') { if (s.hazard && s.hazard.seen !== se.hz.stop) { s.hazard.seen = se.hz.stop; SN.save(s); } sheet3('hz', 'The Hazard', hazardBox(s), { back: postSheet }); }
else if (p.k === 'slide') { if (s.slide !== p.sl.stop) { s.slide = p.sl.stop; SN.save(s); } const full = p.sl.can === 'top' || p.sl.can === 'limit';
sheet3('slide', 'Mac', `<div class="q4">${faceImg('mac')}<p>${esc(p.sl.text)}</p></div>${full ? '' : `<button class="b go wide4" type="button" data-skill4="${p.sl.k}">Open Skills</button>`}`, { back: postSheet }); }
else { S2.read[p.id] = 1; sheet3('said', p.t, `<div class="q4">${faceImg(p.b.who)}<p data-beat="${p.b.id}">${esc(p.b.text)}</p></div>`, { back: postSheet }); } }
}
$('vSeason').addEventListener('click', e => {
if (!SEASON2) return; const t = e.target.closest('button'); if (!t) return;
if (t.id === 'seCal') calSheet(); else if (t.id === 'seWeek' && se.stop != null) { S2.from = '#seWeek'; weekSheet(se.stop); }
else if (t.id === 'seBoard') { if (S2.B.open === 'cup') return; S2.from = '#seBoard'; if (S2.B.open === 'week') weekSheet(SEASON.at.s); else { S2.tab = 'points'; standSheet(); } }
else if (t.id === 'seTold') newsDone(); else if (t.id === 'sePost') postSheet(); else if (t.id === 'seStand') standSheet('points'); else if (t.id === 'seGoals') goalSheet();
});
function playerCard(cid) {
const s = SEASON, P = SN.player(s, cid); if (!P) return;
const t = P.stats, rd = t && t.rds ? t.rds : 0, per = v => (rd ? v / rd : null);
const r6 = cid === 'me' ? ATTRS.map(([k]) => rate[k]) : (SN.ratingsAt && SN.ratingsAt(s, cid)) || P.r;
const kind = cid === 'me' ? 'You' : P.kind === 'friend' ? 'Your friend' : P.kind === 'rival' ? 'Your rival' : P.kind === 'hopeful' ? 'Hopeful' : 'Tour pro';
const tile = (l, v, d = '') => `<div class="st"><div class="l">${esc(l)}</div><div class="v">${v}</div>${d ? `<div class="d">${esc(d)}</div>` : ''}</div>`;
const rankIn = k => { const L = SN.leaders(s, k, { min: 1 }); const x = L.find(r => r.cid === cid); return x ? `${ord(x.place)} of ${L.length}` : ''; };
const sgRow = ([k, n]) => `<tr><td>${esc(n)}</td><td>${t && rd ? sgf(per(t.sg[k])) : '—'}</td><td>${t && rd ? rankIn(k) : ''}</td></tr>`;
const roundsW = a => { const t = a.map(v => (v == null ? '–' : v)); if (SCR) { while (t.length && t[t.length - 1] === '–') t.pop(); return `<span class="nb">${t.join(' ') || '–'}</span>`; } return t.join(' '); };
const evRows = P.events.map(e => `<tr><td>${esc(e.ev)}</td><td>${e.st ? e.st.toUpperCase() : e.done ? posf(e.pos, e.tied) : 'Playing'}</td><td>${roundsW(e.rounds)}</td><td>${e.pts ? pt1(e.pts) : ''}</td></tr>`).join('');
const car = P.career.map(c => `<tr><td>Season ${c.s}</td><td>${c.ev}</td><td>${c.t10 || 0}</td><td>${c.wins}</td><td>${pt1(c.pts)}</td><td>${c.rank || '—'}</td><td>${esc(c.card)}${c.relaxed ? ' · Relaxed' : ''}</td></tr>`).join('');
$('plName').innerHTML = `${esc(cid === 'me' ? fullName() : P.name)}${flagImg(P.nat)}`;
$('plBody').innerHTML = `<div class="plhead"><canvas id="plFace" class="px" width="24" height="24"></canvas><div><b>${esc(kind)}${P.nat ? ' · ' + esc(P.nat) : ''}</b><span>${esc(P.card)}${P.came ? ' · came through the ' + esc(P.came) : ''} · ${Math.round(r6.reduce((a, b) => a + b, 0) / 6)} overall${formWord(s, cid) ? ` · ${formWord(s, cid).replace(' ', '\u00a0')}` : ''}</span></div></div>` +
`<div class="plr">${ATTRS.map(([k, n], j) => `<span><small>${esc(n)}</small><b>${r6[j]}</b><i class="bar" aria-hidden="true"><i style="width:${Math.round(((r6[j] - TS.MIN) / (TS.MAX - TS.MIN)) * 100)}%"></i></i></span>`).join('')}</div>` +
`<h3 class="sub">Season ${s.n}</h3><div class="tiles">${tile('Points', P.pts ? pt1(P.pts) : '0', P.place ? ord(P.place) + ' on the list' : '')}${tile('Events', t ? t.ev : 0, t ? `${t.sun || 0} Sunday${(t.sun || 0) === 1 ? '' : 's'} better than Saturday` : '')}${tile('Wins', t ? t.wins : 0, t && t.t10 ? `${t.t10} top 10${t.t10 > 1 ? 's' : ''}` : '')}${tile('Scoring', rd ? (t.str / rd).toFixed(2) : '—', rd ? `${rd} round${rd > 1 ? 's' : ''}` : 'No tour rounds')}</div>` +
(rd ? `<table class="tb"><tr><th>Strokes gained</th><th>Per round</th><th>On tour</th></tr>${G.SG.CATS.map(sgRow).join('')}<tr><td><b>Total</b></td><td><b>${sgf(per(t.sg.ott + t.sg.app + t.sg.arg + t.sg.putt))}</b></td><td>${rankIn('sgTot')}</td></tr></table>` +
`<div class="facts"><span>Driving <b>${t.dd[1] ? Math.round(t.dd[0] / t.dd[1]) : '—'}</b> yd</span><span>Fairways <b>${t.fir[1] ? Math.round((100 * t.fir[0]) / t.fir[1]) : '—'}%</b></span><span>Greens <b>${t.gir[1] ? Math.round((100 * t.gir[0]) / t.gir[1]) : '—'}%</b></span><span>Putts <b>${(t.putts[0] / rd).toFixed(1)}</b></span><span>Scrambling <b>${t.scr[1] ? Math.round((100 * t.scr[0]) / t.scr[1]) : '—'}%</b></span></div>` : '') +
(evRows ? `<h3 class="sub">Events</h3><table class="tb"><tr><th>Event</th><th>Finish</th><th>Rounds</th><th>Points</th></tr>${evRows}</table>` : '') +
(car ? `<h3 class="sub">Career</h3><table class="tb"><tr><th>Season</th><th>Events</th><th>Top 10s</th><th>Wins</th><th>Points</th><th>Rank</th><th>Card</th></tr>${car}</table>` : '');
const fc = $('plFace'), who = cid === 'me' ? { look } : P.custom ? { look: L.clean(P.custom.look) } : C.find(cid);
if (who) face(fc, who); else fc.remove();
const d = $('dPl'); if (!d.open) { d.showModal(); sfx('ui_sheet_open'); }
}
$('dPl').addEventListener('click', e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
$('dPl').addEventListener('close', () => sfx('ui_sheet_close'));
function nextStep() {
const s = SN.load(); let l = 'The Qualifier', qv = cname(SN.route(null)[0].course), sub = GR ? `${qv} · two rounds` : `Make your golfer first, then ${qv}`, go = 'season', launch = null;
if (s && !s.done) {
const live = LR.current();
if (seasonCard(live) && live.sday && live.sday.id === s.id) { const m = midOf(live); l = m ? 'Resume ' + midWords(m) : 'Continue'; launch = { course: live.course, hole: poHole(live) || LR.next(live) || 1, mode: 'round' }; sub = m ? `${evOf(live.sday, s)} · ${fmtPar(LR.toPar(live))}` : `${evOf(live.sday, s)} · ${poHole(live) ? `playoff, ${ord(poHole(live))} tee` : `${ord(LR.next(live) || 1)} tee · ${fmtPar(LR.toPar(live))}`}`; }
else { const W = SN.where(s); l = W.stop.ev; sub = `${W.d || W.stop.k === 'q' || !W.stop.short ? SN.ROUNDN[W.day] : W.stop.short} · ${cname(W.stop.course)}`;
if (ROUND2 && W.d > 0 && SEASON && SEASON.id === s.id && SNEED && SNEED.need === 'play') { const o = boardOf(s), m = o.rows && o.me >= 0 ? o.rows[o.me] : null; l = `Round ${W.d + 1}` + (m ? `, you are ${m.tied ? 'T' + m.pos : ord(m.pos)}` : ''); sub = `${W.stop.ev} · Tee off`; go = 'round'; } }
} else if (s && s.done) { l = qMissed(s) ? 'The Qualifier' : 'The awards'; sub = qMissed(s) ? `A year on: one round at ${cname(SN.plan(s.n + 1)[0].course)}` : `Season ${s.n} is finished`; const cu = s.cup || (s.cupAt | 0) ? cupStep(s) : null;
if (cu) { l = G.Cup.NAME; sub = cu.h; if (cu.k === 'live') { const m = midOf(cu.c); l = m ? 'Resume ' + midWords(m) : 'Continue'; sub = `${G.Cup.NAME} · ${cu.h}`; launch = { course: cu.c.course, hole: openHole(cu.c), mode: 'round' }; } } }
const cs = carStep();
if (traitsDue()) { go = 'player'; l = 'Your two traits'; sub = 'Choose the two you carry for good'; }
else if (cs === 'today' && CAR.flash.done === 'before' && !(s && !s.done)) { go = 'player'; l = 'Make your golfer'; sub = 'Then your friend and your rival'; }
else if (FAST && (cs === 'who' || cs === 'flash')) { go = 'who'; l = 'Begin your career'; sub = 'First: who are you?'; }
else if (pairDue()) { go = 'tee'; l = 'Begin your career'; sub = 'Your friend and your rival'; }
else if (cs && !(s && !s.done)) { go = 'career'; l = cs === 'ground' ? 'The practice ground' : CAR.flash.done === 'before' || GR ? 'Your friend and rival' : 'Begin your career'; sub = CSUB[cs]; }
if (go !== 'season' && go !== 'round') launch = null;
else if (!launch && firstDue(s)) go = 'tee';
return { l, sub, go, href: '#' + go, launch };
}
function seasonHome() {
const b = $('mSeason'); if (!b) return;
let n = nextStep(); const pr = !seasonCard(LR.current()) && openCard(), pm = pr && midOf(pr), p = $('mPlay');
$('overRow').hidden = !pm || p.hidden;
if (pm && !p.hidden) {
p.href = n.href; p.dataset.go = n.go; for (const k of ['course', 'hole', 'mode', 'fresh']) delete p.dataset[k];
$('mPlayL').textContent = n.l; $('mPlaySub').textContent = n.sub;
n = { l: 'Resume ' + midWords(pm), sub: `${cname(pr.course)} · ${fmtPar(LR.toPar(pr))} · practice`, launch: { course: pr.course, hole: pm.hole, mode: 'round' } };
}
const L = n.launch;
if (L) { delete b.dataset.go; b.href = LR.url(L.course, L.hole, L.mode, L); Object.assign(b.dataset, { course: L.course, hole: L.hole, mode: L.mode, fresh: '' }); }
else { b.href = n.href; b.dataset.go = n.go; for (const k of ['course', 'hole', 'mode', 'fresh']) delete b.dataset[k]; }
$('mSeasonL').textContent = n.l; $('mSeasonSub').textContent = n.sub; if (LOST) $('lost').hidden = !lostMaybe(); iconLine();
fitHome();
}
function fitText(el, steps) {
if (!el || !el.offsetParent) return;
el.style.overflowWrap = '';
for (const [px, n] of steps) {
el.style.fontSize = px + 'px'; el.style.whiteSpace = n > 1 ? 'normal' : 'nowrap';
const lh = parseFloat(getComputedStyle(el).lineHeight) || px * 1.2;
if (el.scrollWidth <= el.clientWidth && el.clientHeight <= lh * n + 2) return;
}
el.style.overflowWrap = 'anywhere';
}
const fitNext = root => { const w = innerWidth <= 420 ? 27 : 30, big = innerHeight <= 560 ? 24 : w; for (const el of root.querySelectorAll('.pl')) fitText(el, [[big, 1], [24, 1], [22, 1], [20, 1], [22, 2], [18, 2]].filter(q => q[0] <= big)); for (const el of root.querySelectorAll('.ps')) fitText(el, [[14, 1], [13, 1], [14, 2], [13, 2]]); };
function fitHome() {
const b = $('mSeason'); if (b) fitNext(b);
fitText($('meName'), [[17, 1], [16, 1], [16, 2], [15, 2], [14, 2], [13, 2]]);
}
if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitHome);
addEventListener('resize', fitHome);
const CR = G.Career;
const FLASH = { course: 'municipal', hole: 8, tee: 'evening', ready: true };
const FAST = !/[?&](oldstart|first10=0)\b/.test(location.search) && FLASH.ready;
let CAR = CR.adopt(CR.load(), { golfer: !!GR, played: cards().length > 0 || !!SN.load() || SN.past().length > 0 });
const six = () => ATTRS.map(([k]) => rate[k]);
if (GR && CR.start(CAR, six())) CR.save(CAR);
G.Tour.stops = SN.STOPS || SN.ROUTE.length;
SN.career = () => CAR;
const natOk = v => !!(v && C.flag && C.flag(v));
function natSync() {
const v = natOk(CAR.nat) ? CAR.nat : null, R = SEASON && SEASON.roster; if (!R) return; let ch = false;
for (const k of ['me', 'friend', 'rival']) if (R[k] && (R[k].nat || null) !== v) { R[k].nat = v; ch = true; }
if (ch) SN.save(SEASON);
}
const natWide = P => { const box = document.createElement('div'), h = document.createElement('h3'), btn = document.createElement('button');
box.className = 'it natr'; h.id = 'crNatL'; h.textContent = 'Country'; btn.type = 'button'; btn.className = 'b natb'; btn.id = 'crNat'; btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-describedby', 'crNatL');
natBtnDraw(btn); btn.onclick = () => natOpen(btn); box.append(h, btn); P.append(box); };
function natRow(P) {
const nf = document.createElement('div'); nf.className = 'namef'; nf.style.marginBottom = '18px';
const lab = document.createElement('span'); lab.className = 'nlab'; lab.id = 'crNatL'; lab.textContent = 'Country';
const btn = document.createElement('button'); btn.type = 'button'; btn.className = 'b natb'; btn.id = 'crNat'; btn.setAttribute('aria-haspopup', 'dialog'); btn.setAttribute('aria-describedby', 'crNatL');
natBtnDraw(btn); btn.onclick = () => natOpen(btn);
nf.append(lab, btn); P.append(nf);
}
const natCur = () => (natOk(CAR.nat) ? CAR.nat : '');
function natBtnDraw(b) { const v = natCur(); b.dataset.v = v; b.innerHTML = `<span id="crNatF">${flagImg(v || null)}</span><span>${v ? esc(v) : 'No flag'}</span><i class="tri" aria-hidden="true"></i>`; }
const nat = { btn: null, picked: false };
function natOpen(btn) {
const d = $('dNat'), g = $('natG'); if (!d || !d.showModal || d.open) return;
const cur = natCur(), names = (C.FLAGS || []).slice().sort((a, b) => a.localeCompare(b));
if (OWNPAIR) {
const t = (n, c = '') => `<button type="button" class="natt${c}" role="option" data-nat="${esc(n)}" aria-selected="${n === cur}">${n ? flagImg(n) : '<span class="nofl" aria-hidden="true"></span>'}<span>${n ? esc(n) : 'No flag'}</span></button>`, rest = names.filter(n => n !== cur);
const L1 = [...new Set(rest.map(n => n[0]))], G5 = [[]]; let k = 0; for (const c of L1) { const m = rest.filter(n => n[0] === c).length; if (k && k + m / 2 > rest.length / 5 && G5.length < 5) { G5.push([]); k = 0; } G5[G5.length - 1].push(c); k += m; }
$('hNat').textContent = 'Your country'; $('natJ').hidden = false; $('natJ').innerHTML = G5.map(x => `<button type="button" class="b" data-natj="${x[0]}">${x[0]}${x.length > 1 ? '–' + x[x.length - 1] : ''}</button>`).join('');
g.innerHTML = t(cur, ' mine') + rest.map(n => t(n)).join('') + (cur ? t('') : '');
nat.btn = btn; nat.picked = false; d.showModal(); sfx('ui_sheet_open'); g.parentElement.scrollTop = 0; g.firstElementChild.focus({ preventScroll: true }); return;
}
g.innerHTML = [''].concat(names).map(n => `<button type="button" class="natt" role="option" data-nat="${esc(n)}" aria-selected="${n === cur}">${n ? flagImg(n) : '<span class="nofl" aria-hidden="true"></span>'}<span>${n ? esc(n) : 'No flag'}</span></button>`).join('');
nat.btn = btn; nat.picked = false; d.showModal(); sfx('ui_sheet_open');
const on = g.querySelector('[aria-selected="true"]') || g.firstElementChild; if (on) { on.focus({ preventScroll: true }); on.scrollIntoView({ block: 'center' }); }
}
{ const d = $('dNat'), g = $('natG'); if (d && g) {
g.addEventListener('click', e => {
const t = e.target.closest('[data-nat]'); if (!t) return;
CAR.nat = natOk(t.dataset.nat) ? t.dataset.nat : ''; saveCar(); natSync(); if (nat.btn) natBtnDraw(nat.btn);
nat.picked = true; sfx('ui_select'); d.close();
});
const jump = c => { const b = [...g.querySelectorAll('[data-nat]:not(.mine)')].find(x => x.dataset.nat && x.dataset.nat[0].toUpperCase() >= c); if (b) { b.focus({ preventScroll: true }); const q = g.parentElement; q.scrollTop += b.getBoundingClientRect().top - q.getBoundingClientRect().top - 12; } };
if ($('natJ')) $('natJ').addEventListener('click', e => { const b = e.target.closest('[data-natj]'); if (b) { jump(b.dataset.natj); sfx('ui_tick'); } });
g.addEventListener('keydown', e => { if (OWNPAIR && /^[a-z]$/i.test(e.key) && !e.ctrlKey && !e.metaKey && !e.altKey) { e.preventDefault(); jump(e.key.toUpperCase()); return; }
const T = [...g.querySelectorAll('[data-nat]')], i = T.indexOf(document.activeElement); if (i < 0) return;
const cols = Math.max(1, getComputedStyle(g).gridTemplateColumns.split(' ').length);
const j = { ArrowRight: i + 1, ArrowLeft: i - 1, ArrowDown: i + cols, ArrowUp: i - cols, Home: 0, End: T.length - 1 }[e.key];
if (j === undefined) return; e.preventDefault(); if (j >= 0 && j < T.length) { T[j].focus(); T[j].scrollIntoView({ block: 'nearest' }); }
});
d.addEventListener('close', () => { if (!nat.picked) sfx('ui_back'); });
} }
const carMark = (n, w) => { if (GR && CR.mark(CAR, n, w, six())) CR.save(CAR); };
const saveCar = () => CR.save(CAR);
function carPeople() {
const meR = ATTRS.map(([k]) => rate[k]), n = ((store.get(SN.KEY.roster) || {}).n || 0) + 1;
const out = CR.KINDS.filter(k => CAR[k]).map(k => ({ id: k, name: CAR[k].name, look: CAR[k].look, hand: CAR[k].hand, seed: CAR[k].seed, r: (G.Companion && CAR.start && G.Companion.ratings(k, { season: n, week: 0 }, G.Tour.model(null, CAR).career)) || CR.ratings(k, CAR, meR, n) }));
saveCar(); return out;
}
const GRND = { course: 'municipal', hole: 2, ready: !!(G.Steps && G.Steps.GROUND) };
const carStep = () => CR.step(CAR, { golfer: !!GR, noFlash: !FLASH.ready, noGround: !GRND.ready });
function qualSigned() { try { const s = SN.load(); return !!((s && s.q) || SN.past().length); } catch (e) { return false; } }
function deferTraits() { return !qualSigned(); }
function traitsDue() { return !!(GR && GR.due && qualSigned()); }
function making() { try { const s = SN.load(), cs = carStep(); return cs && !(s && !s.done) ? cs : traitsDue() ? 'traits' : null; } catch (e) { return null; } }
function macFirst() { try { return CAR.flash.done !== 'before' && !CAR.handed; } catch (e) { return false; } }
function firstCard() { try { return cards().length > 0; } catch (e) { return false; } }
function firstEvent() {
try { const s = SN.load(); if (s && s.stops.some(x => x.id !== 'q' && x.done && x.entrants && x.entrants.includes('me'))) return true; return (SN.careers().me || []).some(l => l.ev > 0); } catch (e) { return false; }
}
const coachOpen = () => !!(GR && GR.coach) || firstEvent();
function handCheck() {
try {
if (CAR.handed || !qualSigned() || carStep()) return false;
const s = SN.load(); if (s && !s.done && s.me && s.me.status === 'playoff') return false;
if (CAR.flash.done !== 'before') return true;
CAR.handed = true; saveCar(); return false;
} catch (e) { return false; }
}
function handScene() {
return !!(G.Handover && G.Handover.open({ beats: hand.beats, you: look, mid: hand.mac, cad: hand.cd, leaves: !hand.k4, title: $('hoH').textContent,
note: hand.k4 ? '' : $('hoNote').textContent, still: !motionOn(), src: VQ('img/handover.webp'),
line: (i, who, text) => { hand.i = i; if (hand.voice) hand.voice.stop(); hand.voice = live() && (!hand.k4 || who === hand.cd) ? GA.say(who.vox || VOX[who.id] || 'moira', text) : null; },
take: () => sfx(hasSnd('jng_item_get') ? 'jng_item_get' : 'ui_confirm', { volume: 0.5 }), tap: last => sfx(last ? 'ui_confirm' : 'ui_select'), done: handDone }));
}
function handOver() {
const d = $('dHand'); if (hand.on || !d || !d.showModal) return;
const mac = Object.assign(C.mentor(look, { tone: CAR.mac || undefined }), { vox: 'elder' }), cd = caddie();
hand.beats = [[mac, "Card's signed. Good."], [mac, "I've taught you all I know. You've started asking things I don't."], [mac, "That's the job done."], [cd, (FIRSTV[cd.id] || FIRSTV.moira)(first())], [mac, 'Fix your divot and one more.']];
hand.i = 0; hand.mac = mac; hand.cd = cd; hand.on = true; hand.after = null; hand.k4 = false; $('hoH').textContent = 'The Qualifier is signed';
clearInterval(say.timer); clearTimeout(say.fold); if (say.voice) say.voice.stop(); $('say').hidden = true;
if (handScene()) return;
$('hoYou').replaceChildren(figOf(look, 4));
d.showModal(); handBeat(); $('hoNext').focus();
}
function temperOf(id) { return (G.Composure && G.Composure.TEMPER && G.Composure.TEMPER[id]) || (G.Lines && G.Lines.temper && G.Lines.temper[id]) || 'warm'; }
function sceneFour(sc) {
const d = $('dHand'); if (hand.on || !d || !d.showModal || !CAR.friend || !Array.isArray(sc) || sc.length !== 3) return false;
const fr = { id: 'friend', name: sName('friend'), look: CAR.friend.look }, cd = caddie();
hand.beats = sc.map(b => [b.who === 'friend' ? fr : cd, b.text]); hand.i = 0; hand.mac = fr; hand.cd = cd; hand.on = true; hand.after = null; hand.k4 = true;
if (CR.spend(CAR, sc.map(b => b.id))) saveCar();
clearInterval(say.timer); clearTimeout(say.fold); if (say.voice) say.voice.stop(); $('say').hidden = true;
$('hoH').textContent = `${fr.name} has won`; if (handScene()) return true;
$('hoYou').replaceChildren(figOf(look, 4));
$('hoMac').replaceChildren(figOf(fr.look, 4)); $('hoMac').classList.remove('away');
$('hoCad').replaceChildren(crop(castBaked(cd), 'full', 4)); $('hoCad').style.visibility = 'visible';
d.showModal(); handBeat(); $('hoNext').focus(); return true;
}
function handBeat() {
if (hand.k4) {
const [who, text] = hand.beats[hand.i], last = hand.i === hand.beats.length - 1;
$('hoMac').classList.toggle('on', who === hand.mac); $('hoCad').classList.toggle('on', who === hand.cd);
$('hoWho').textContent = who.name; $('hoTxt').textContent = text; $('hoNote').hidden = true; $('hoNext').textContent = last ? 'Carry on' : 'Next';
if (hand.voice) hand.voice.stop(); hand.voice = live() && who === hand.cd ? GA.say(who.vox || VOX[who.id] || 'moira', text) : null;
return;
}
const [who, text] = hand.beats[hand.i], took = hand.i >= 3, last = hand.i === hand.beats.length - 1;
$('hoMac').replaceChildren(crop(castBaked(took ? { ...hand.mac, pose: 'stand' } : hand.mac), 'full', 4));
$('hoCad').replaceChildren(crop(castBaked(hand.cd), 'full', 4)); $('hoCad').style.visibility = took ? 'visible' : 'hidden';
$('hoMac').classList.toggle('on', who === hand.mac); $('hoCad').classList.toggle('on', who === hand.cd); $('hoMac').classList.toggle('away', last);
$('hoWho').textContent = who.name; $('hoTxt').textContent = text; $('hoNote').hidden = !last; $('hoNext').textContent = last ? 'Carry on' : 'Next';
if (hand.voice) hand.voice.stop(); hand.voice = live() ? GA.say(who.vox || VOX[who.id] || 'moira', text) : null;
if (hand.i === 3) sfx(hasSnd('jng_item_get') ? 'jng_item_get' : 'ui_confirm', { volume: 0.5 });
}
function handDone() {
if (!hand.on) return; hand.on = false; if (hand.voice) hand.voice.stop(); hand.voice = null;
if (hand.k4) { hand.k4 = false; const d = $('dHand'); if (d.open) d.close(); const t = hand.after; hand.after = null; if (t) setTimeout(() => speak(t, true), 400); return; }
CAR.handed = true; saveCar(); const d = $('dHand'); if (d.open) d.close();
hud(); show(traitsDue() ? 'player' : view, { quiet: true });
const t = hand.after; hand.after = null; if (!traitsDue()) setTimeout(() => speak(t || greeting(), true), 400);
}
{ const d = $('dHand'); if (d) { $('hoNext').onclick = () => { if (hand.i < hand.beats.length - 1) { hand.i++; handBeat(); sfx('ui_select'); } else { sfx('ui_confirm'); handDone(); } }; d.addEventListener('cancel', e => { e.preventDefault(); handDone(); }); } }
function lockNav() {
const mk0 = making(), mac = macFirst(); let intro = true; try { intro = !!CAR.flash.done || !FLASH.ready; } catch (e) { }
for (const b of document.querySelectorAll('.nav [data-go]')) { const k = b.dataset.go; b.hidden = k === 'home' ? false : k === 'career' ? mk0 === 'traits' : mk0 ? true : k === 'courses' ? !intro : false; }
const bd = document.querySelector('.badge'); if (bd) bd.hidden = mk0 === 'who';
if (mk0) $('mPlay').hidden = true;
if (mk0 === 'who' || mk0 === 'traits') $('say').hidden = true;
}
function homeSay() { if (say.up && winSay()) return; if (PICK.on || (!macFirst() && !making())) return; const t = greeting(); if (t !== say.last) speak(t, true); }
function withWords(s) {
const nm = c => (c === 'friend' || c === 'rival') && CAR[c] ? CAR[c].name : s && s.roster && s.roster[c] ? s.roster[c].name : '', and = a => a.filter(Boolean).join(' and ');
if (!s) return `${and([nm('friend'), nm('rival')])} play the Qualifier too.`;
if (s.done) return '';
const W = SN.where(s), st = s.stops[s.at.s], g = st.groups && st.groups[W.stop.id === 'q' ? 'q' + W.d : W.d ? 'sun' : 'sat'];
if (Array.isArray(g) && g.length) return `In your group today: ${and(g.map(nm))}.`;
const on = ['friend', 'rival'].filter(c => CAR[c] && !(st.st && st.st[c]) && (!Array.isArray(st.entrants) || st.entrants.includes(c)));
return on.length === 2 ? `${and(on.map(nm))} are playing too.` : on.length ? `${nm(on[0])} is playing too.` : '';
}
const CSUB = { who: 'First: who are you?', flash: 'Years ago, one hole before dark', today: 'Today: your look and your skills', friend: 'Choose how your friend looks', rival: 'Choose how your rival looks', ground: 'Six shots with Mac' };
const crv = { draft: {}, n: { friend: 0, rival: 0 }, edit: null };
const KIND = { friend: ['Your friend', 'This is my friend', 'You learned the game together. They play every event too.'],
rival: ['Your rival', 'This is my rival', 'You have never enjoyed losing to them. They play every event too.'] };
function draftOf(kind) {
if (!crv.draft[kind]) crv.draft[kind] = CAR[kind] ? JSON.parse(JSON.stringify(CAR[kind])) : CR.person(kind, CAR.made + ':' + crv.n[kind], look);
const d = crv.draft[kind]; if (d.look) d.look.hand = d.hand === 'left' ? 'left' : 'right';
return d;
}
function plate(inp) { const w = document.createElement('span'); w.className = 'plate'; inp.placeholder = 'Your name';
w.innerHTML = '<svg class="pen" viewBox="0 0 9 9" aria-hidden="true" shape-rendering="crispEdges" fill="currentColor"><path d="M6 0h1v1h1v1h1v1h-1v1h-1v-1h-1v-1h-1v-1h1zM4 2h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1v-1h-1v-1h-1v-1h1v-1h1v-1h1zM0 6h1v1h1v1h1v1h-3z"/></svg>';
w.prepend(inp); return w; }
const figOf = (lk0, k = 3) => crop(golfer(R.poses.watch, lk0, FRONT, FEET), 'full', k);
const nextFrame = f => requestAnimationFrame(() => setTimeout(f, 0));
function faceRows(P, sg = $('crSign'), after = null) {
const nf = document.createElement('div'); nf.className = 'namef'; nf.style.marginBottom = '18px';
const lab = document.createElement('label'); lab.htmlFor = 'crName'; lab.textContent = 'Name';
const inp = document.createElement('input'); inp.id = 'crName'; inp.maxLength = 18; inp.value = look.name; inp.autocomplete = 'off'; inp.spellcheck = false;
inp.oninput = () => { clearTimeout(inp.t); inp.t = setTimeout(() => { look = L.clean({ ...look, name: inp.value }); store.set(KEYS.look, look); hud(); const b = $('crWho'); if (b) b.textContent = fullName(); }, 350); }; if (after) { inp.enterKeyHint = 'done'; inp.onkeydown = e => { if (e.key === 'Enter') inp.blur(); }; inp.onchange = () => after('name'); }
nf.append(lab, plate(inp)); { if (sg && OWNPAIR) { sg.append(nf); natWide(P); } else if (sg) { natRow(sg); sg.append(nf); } else { P.append(nf); natRow(P); } }
for (const key of ['skin', 'hair', 'hairC', 'hand']) {
const it = L.item(key); if (!it) continue;
const box = document.createElement('div'); box.className = 'it'; const h3 = document.createElement('h3'); h3.textContent = it.label; box.append(h3);
const row = document.createElement('div'); row.className = it.kind === 'colour' ? 'ch' : 'ch tiles';
const pick = v => { clearTimeout(inp.t); look = L.clean({ ...look, name: inp.value.trim() || look.name, [key]: v }); store.set(KEYS.look, look);
if (after) { for (const q of row.children) q.setAttribute('aria-pressed', String(q.dataset.pick === `${key}:${v}`)); sfx('ui_select'); nextFrame(() => { gCache.clear(); hud(); redraw(); after(key); const a = P.querySelector(`[data-pick="${key}:${v}"]`); if (a) a.focus({ preventScroll: true }); }); return; }
gCache.clear(); hud(); redraw(); sfx('ui_select'); career(); if (MEET && MEET.m) MEET.m.wear(look, key); const again = $('crBody').querySelector(`[data-pick="${key}:${v}"]`); if (again) again.focus(); };
for (const ch of it.choices) {
if (ch.unlock && !owned.has(ch.unlock)) continue;
const on = look[key] === ch.v; let b;
if (it.kind === 'colour') { b = document.createElement('button'); b.type = 'button'; b.className = 'sw'; b.style.background = ch.hex || '#333'; b.setAttribute('aria-pressed', String(on)); b.setAttribute('aria-label', `${it.label}: ${ch.label}`); b.title = ch.label; b.onclick = () => pick(ch.v); }
else b = tile(crop(golfer(POSES[it.pose] ? POSES[it.pose]() : R.poses.watch, { ...look, ...(it.thumb || {}), [key]: ch.v }, it.face || FRONT, FEET, !/[?&]swrow=0(?!\d)/.test(location.search)), it.pose === 'address' ? 'full' : 'head'), ch.label, on, () => pick(ch.v), null);
b.dataset.pick = `${key}:${ch.v}`; row.append(b);
}
box.append(row); P.append(box);
}
}
let MEET = null; const meetSrc = () => (window.__v ? window.__v('img/meet.webp') : 'img/meet.webp');
function meetHost() { if (MEET && MEET.m) return MEET.host; const host = document.createElement('div'); host.className = 'meet'; host.innerHTML = '<p class="mh">Who’s playing?</p>'; MEET = { host, m: null };
requestAnimationFrame(() => { MEET.m = G.Meet && G.Meet.mount(host, { src: meetSrc(), still: !motionOn(), side: DESK ? meetSide : null }); window.__meet = MEET.m; if (MEET.m) { MEET.st = ''; meetCast(); } }); return host; }
const meetSide = () => { const c = $('vCareer'); return getComputedStyle(c, '::before').content === 'none' ? 0 : c.clientWidth - $('crBar').getBoundingClientRect().left; };
function meetCast() { const st = crv.edit || carStep(), d = st === 'friend' || st === 'rival' ? draftOf(st) : null, key = st + (d ? crv.n[st] : ''), mh = MEET.host.querySelector('.mh');
mh.hidden = st !== 'who';
if (!MEET.m || MEET.st === key) return; const was = MEET.st; MEET.st = key;
if (st === 'who') MEET.m.show([{ look, bag: true }], 'turn');
else if (st === 'flash') MEET.m.show([{ look, as: 'child', x: -9 }, { look, as: 'mac', tone: CAR.mac || undefined, x: 9, y: -2 }], was ? 'gold' : 'cut');
else if (st === 'today') MEET.m.show([{ look, bag: true }], 'gold');
else if (d) MEET.m.show([{ look: d.look, as: 'other', x: 10 }, { look, x: -14, y: 2 }], 'turn'); }
function career() {
const need = carStep(), st = crv.edit || need, B = $('crBody'), bar = $('crBar'); document.body.classList.toggle('meeting', ['who', 'flash', 'today', 'friend', 'rival'].includes(st) && !!G.Meet);
const all = [['who', 'You'], ['flash', 'Years ago'], ['today', 'Today'], ['friend', 'Your friend'], ['rival', 'Your rival'], ['ground', 'Practice ground']].filter(([k]) => (k !== 'flash' || FLASH.ready) && !(CAR.flash.done === 'before' && ['who', 'flash', 'today'].includes(k)) && (k !== 'ground' || GRND.ready));
const at = all.findIndex(([k]) => k === need);
const trail = `<ol class="trail" aria-label="Steps">${all.map(([k, n], i) => `<li class="${k === st ? 'now' : at < 0 || i < at ? 'done' : ''}"${k === st ? ' aria-current="step"' : ''}>${n}</li>`).join('')}</ol>`;
$('crNote').textContent = need ? `${Math.max(0, at) + 1} of ${all.length}` : 'Under way';
if (st === 'who') {
B.innerHTML = `<div class="sign"><span id="crSign"></span></div><div id="crRows" class="trays"></div>`;
faceRows($('crRows'));
bar.innerHTML = `<span class="sp">You can change all of this later in the Locker.</span><button class="b go" type="button" id="crNext">That's me</button>`;
} else if (st === 'flash') {
const seen = [1, 2, 3].some(n => { const c = LinksSave.peek(n, CR.KEY); return c && c.flash && ['played', 'skipped'].includes(c.flash.done); });
B.innerHTML = `<div class="ctext mt"><h3 class="sub">Years ago</h3><p>A summer evening at the municipal. One hole left before it's dark, one club, and someone beside you who has all the time in the world.</p><p class="secnote">One short hole: aim, swing, putt. About a minute.</p></div>`;
bar.innerHTML = `<span class="sp">${esc(fullName())}, a long time ago</span><button class="b go" type="button" id="crFlash">Play the hole</button>${seen ? '<button class="b" type="button" id="crSkip">Skip</button>' : ''}`;
} else if (st === 'today') {
B.innerHTML = `<div class="cgrid"><span id="crFig" hidden></span><div class="ctext mt"><h3 class="sub">Today</h3><p>That was a long time ago. This is who you are now: how you dress and what you are good at. ${deferTraits() ? 'Your two traits come after the Qualifier.' : 'Then the two traits you carry for good.'}</p><div class="row"><button class="b" type="button" data-go="locker">Dress your golfer</button></div><p class="secnote">Your career goes on from here once your golfer is made.</p></div></div>`;
$('crFig').replaceChildren(figOf(look)); bar.innerHTML = `<span class="sp">Dress your golfer if you like, then set your skills.</span><button class="b go" type="button" data-go="player">Next: your skills</button>`;
} else if (st === 'friend' || st === 'rival') {
const d = draftOf(st), [title, yes, text] = KIND[st], kept = !!CAR[st];
B.innerHTML = `<span id="crFig" hidden></span><b id="crWho" hidden>${esc(d.name)}</b><div class="ctext mt"><h3 class="sub">${title}</h3><p>${text}</p>` +
`<div class="namef"><label for="crPName">Name</label><input id="crPName" maxlength="18" autocomplete="off" spellcheck="false" value="${esc(d.name)}"></div>` +
`<div class="row"><button class="b" type="button" id="crLook">Change the look</button>${kept ? '' : '<button class="b" type="button" id="crOther">Someone else</button>'}</div><p class="secnote">Their skills and temperament are their own.</p></div>`;
$('crFig').replaceChildren(figOf(d.look));
bar.innerHTML = `<span class="sp">${kept ? 'Changes are saved as you make them.' : 'You can change their look and name later.'}</span><button class="b go" type="button" id="crKeep">${kept ? 'Done' : yes}</button>`;
$('crPName').oninput = e => { clearTimeout(crv.t); const v = e.target.value; crv.t = setTimeout(() => { const nm = v.trim().slice(0, 18) || d.name; d.name = nm; d.look = L.clean({ ...d.look, name: nm }); $('crWho').textContent = nm; if (CAR[st]) { CAR[st] = JSON.parse(JSON.stringify(d)); saveCar(); } }, 300); };
} else if (st === 'ground') {
const seen = groundSeen(), SL = G.Steps.GROUND.stations;
B.innerHTML = trail + `<div class="ctext"><h3 class="sub">The practice ground</h3><p>Greenwood Municipal, before the Qualifier. Mac has six shots for you on The Maples: a tee shot, an approach, a bunker, a chip, a putt and one from under the trees.</p><p class="secnote">One shot each. No score, no XP, and nobody fails. About five minutes.</p>` +
(seen ? `<fieldset class="gst" id="crGSt"><legend>You have been here before. Uncheck any station to skip it.</legend>${SL.map(s => `<label><input type="checkbox" value="${s.n}" checked> ${esc(s.name)}</label>`).join('')}</fieldset>` : '') + '</div>';
bar.innerHTML = `<span class="sp">Six shots with Mac</span><button class="b go" type="button" id="crGround">To the practice ground</button>${seen ? '<button class="b" type="button" id="crGSkip">Skip</button>' : ''}`;
} else {
const card = (who, lk0, sub, kind) => `<div class="pcard"><span data-fig="${who}"></span><div><b>${esc(lk0.name)}</b><small>${sub}</small></div>${kind ? `<button class="b" type="button" data-edit="${kind}">Change</button>` : ''}</div>`;
const h2h = k => { const x = CR.record(CAR, k), m = x.mw + x.ml + x.mt; return `Head to head ${x.w}–${x.l}` + (m ? ` · matches ${x.mw}–${x.ml}${x.mt ? `, ${x.mt} halved` : ''}` : ''); };
const sn = SN.load() || null, snN = sn ? sn.n : (SN.past().length || 0);
$('crNote').textContent = snN ? `Season ${snN}` : 'Under way';
const nx = nextStep();
const L2 = GRND.ready && G.Steps.GROUND.l2 ? G.Steps.GROUND.l2 : null, l2Had = !L2 || (CAR.taught || []).includes(L2.id), l2Due = !l2Had && LR.history().length >= 2;
const grOffer = GRND.ready && CAR.ground.done === 'skipped' && LR.history().length === 1;
B.innerHTML = `<a class="b go play next" ${nx.launch ? launchAttrs(nx.launch) : `href="${nx.href}" data-go="${nx.go}"`}><span><span class="pl">${esc(nx.l)}</span><span class="ps">${esc(nx.sub)}</span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 4l11 8-11 8z"/></svg></a>` +
(l2Due ? `<div class="maccard l2" id="crL2"><canvas class="px" width="24" height="24" id="crMac2"></canvas><div><b>${esc(L2.name)}</b><small>Mac: “${esc(SCR && LR.history().length > 2 ? L2.offer.replace(/^Two rounds in\. /, '') : L2.offer)}”</small></div><div class="bs"><button class="b go" type="button" id="crL2Go">Show me</button><button class="b" type="button" id="crL2Skip">Skip</button></div></div>` : '') +
(grOffer ? `<div class="maccard l2" id="crG1"><canvas class="px" width="24" height="24" id="crMac3"></canvas><div><b>The practice ground</b><small>Six shots with Mac. No score.</small></div><div class="bs"><button class="b" type="button" data-gst="">Hit them</button></div></div>` : '') +
`<div class="people">${card('me', look, GR ? `${avg()} overall` : 'You', null)}</div>` +
`<h3 class="csec">Your people</h3><div class="people">${card('friend', CAR.friend.look, 'Your friend · ' + h2h('friend'), 'friend')}${card('rival', CAR.rival.look, 'Your rival · ' + h2h('rival'), 'rival')}</div>` +
(FLASH.ready || GRND.ready ? `<h3 class="csec">Where it began</h3><div class="maccard"><canvas class="px" width="24" height="24" id="crMac"></canvas><div><b>Mac</b><small>One hole at the municipal, a summer evening years ago.</small></div><div class="bs">` +
(FLASH.ready ? `<button class="b" type="button" id="crFlash">${CAR.flash.done === 'played' ? 'Play that evening again' : 'Play that evening'}</button>` : '') +
(GRND.ready ? `<button class="b" type="button" id="crGround2" aria-expanded="${!!crv.gst}"><span>The practice ground</span><small>Six shots with ${esc((coachSession() || {}).name || 'Mac')}</small></button>` : '') + '</div>' +
(GRND.ready && crv.gst ? `<div class="bs" id="crGst"><button class="b" type="button" data-gst="">All six</button>${G.Steps.GROUND.stations.map(x => `<button class="b" type="button" data-gst="${x.n}">${esc(x.name)}</button>`).join('')}${L2 && l2Had ? `<button class="b" type="button" data-gst="L">${esc(L2.name)}</button>` : ''}</div>` : '') + '</div>' : '');
{ const nb = B.querySelector('.play.next'); if (nb) fitNext(nb); }
{ const lt = WD ? (CAR.letters || []).filter(l => WD.LETTERS[l.id]).sort((a, b) => b.at - a.at) : [];
const sl = SV && Array.isArray(CAR.spl) ? CAR.spl.map((l, i) => ({ sp: i, at: l.at, l })) : [];
if (sl.length && !lt.length) B.insertAdjacentHTML('beforeend', `<h3 class="csec">Letters</h3><ul class="letters" id="crLetters"></ul>`);
if (lt.length) B.insertAdjacentHTML('beforeend', `<h3 class="csec">Letters</h3><ul class="letters" id="crLetters">${lt.map(l => `<li><button type="button" class="ltr${l.read ? '' : ' new'}" data-letter="${l.id}"><b>From Mac</b><span>${esc(WD.LETTERS[l.id].when)} · Season ${l.season}</span>${l.read ? '' : '<em>New</em>'}</button></li>`).join('')}</ul>`); }
{ const ul = $('crLetters'), sl = SV && Array.isArray(CAR.spl) ? CAR.spl : []; if (ul) for (let i = sl.length - 1; i >= 0; i--) ul.insertAdjacentHTML('beforeend', `<li><button type="button" class="ltr" data-letter="spl${i}"><b>From ${esc(SV.name(CAR, sl[i].tier))}</b><span>${esc(sl[i].when)}</span></button></li>`); }
['crMac', 'crMac2', 'crMac3'].forEach(id => { const cv = $(id); if (cv && C.mentor) face(cv, C.mentor(look, { tone: CAR.mac || undefined })); });
{ const nb = document.createElement('div'); nb.id = 'crNatBox'; B.append(nb); natRow(nb); }
for (const [who, l0] of [['me', look], ['friend', CAR.friend.look], ['rival', CAR.rival.look]]) B.querySelector(`[data-fig="${who}"]`).replaceChildren(figOf(l0));
const nl = WD ? letterNew() : null;
bar.innerHTML = nl ? `<span class="sp">Mac has written.</span><button class="b" type="button" id="crLetter" data-letter="${nl.id}">Read Mac's letter</button>` : `<span class="sp">${esc(withWords(sn))}</span>`;
}
if (document.body.classList.contains('meeting')) {
const w = document.createElement('div'), sg = B.querySelector('.sign'), h = meetHost(); w.className = 'stagew'; w.innerHTML = `<div class="vhid">${trail}</div>`; w.append(h);
if (sg) w.append(sg); B.prepend(w); if (MEET.step !== st) { MEET.step = st; B.scrollTop = 0; } if (MEET.m) meetCast(); } else if (MEET) { if (MEET.m) MEET.m.stop(); MEET = null; }
if (view === 'career') teeScene();
}
$('vCareer').addEventListener('click', e => {
const t = e.target, st = crv.edit || carStep(), focusH = () => $('hCareer').focus({ preventScroll: true });
if (t.closest('#crGround2')) { crv.gst = !crv.gst; career(); sfx('ui_tick'); const b = $('crGround2'); if (b) b.focus(); return; }
if (t.closest('#crL2Go')) { groundGo('L'); return; }
if (t.closest('#crL2Skip')) { if (CR.learn(CAR, 'l2')) saveCar(); sfx('ui_select'); career(); focusH(); return; }
{ const g = t.closest('[data-gst]'); if (g) { groundGo(g.dataset.gst); return; } }
const ed = t.closest('[data-edit]'); if (ed) { crv.edit = ed.dataset.edit; crv.draft[crv.edit] = null; career(); sfx('ui_select'); focusH(); return; }
if (t.id === 'crNext') { clearTimeout(($('crName') || {}).t); const v = $('crName').value.trim(); if (v && v !== look.name) { look = L.clean({ ...look, name: v }); store.set(KEYS.look, look); } CAR.who = true; if (!CAR.mac && C.mentor) CAR.mac = C.mentor(look).tone || null; saveCar(); sfx('ui_confirm');
const go = () => { hud(); career(); focusH(); }; if (MEET && MEET.m) { MEET.host.querySelector('.mh').hidden = true; t.disabled = true; MEET.m.leave().then(go); } else go(); return; }
if (t.id === 'crSkip') { CAR.flash = { done: 'skipped', at: Date.now(), rec: null }; saveCar(); sfx('ui_select'); career(); focusH(); return; }
if (t.id === 'crFlash') { flashGo(); return; }
if (t.id === 'crGround' || t.id === 'crGSkip') {
const pick = t.id === 'crGSkip' ? '' : $('crGSt') ? [...$('crGSt').querySelectorAll('input:checked')].map(i => i.value).join('') : '123456';
if (!pick) { CAR.ground = { done: 'skipped', at: Date.now() }; saveCar(); hud(); sfx('ui_select'); career(); focusH(); return; }
groundGo(pick); return;
}
if (t.id === 'crLook') { lk.next = st; show('locker'); return; }
if (t.id === 'crOther') { crv.n[st]++; crv.draft[st] = null; career(); sfx('ui_tick'); $('crOther').focus(); return; }
if (t.id === 'crKeep') {
clearTimeout(crv.t); const d = draftOf(st), nm = $('crPName').value.trim().slice(0, 18) || d.name; d.name = nm; d.look = L.clean({ ...d.look, name: nm });
CAR[st] = JSON.parse(JSON.stringify(d)); saveCar(); crv.draft[st] = null; crv.edit = null; hud();
sfx(hasSnd('jng_item_get') && !carStep() ? 'jng_item_get' : 'ui_confirm', { volume: 0.6 }); career(); focusH(); return;
}
});
function wayPic() {
try {
if (PICK.away && $('pickCard').open) return LR.picOf(pickPic());
const M = WHO.on ? WHO.m : view === 'career' && MEET && MEET.m; return M && M.el.offsetParent ? LR.picOf(M.el) : null;
} catch (e) { return null; }
}
function flashGo() {
try { SAVE.setItem(LR.KEY.launch, JSON.stringify({ course: FLASH.course, hole: FLASH.hole, mode: 'tutorial', fresh: true, pin: null, tee: FLASH.tee || null, at: Date.now() })); } catch (e) { return; }
sfx('ui_confirm'); LR.leave(LR.url(FLASH.course, FLASH.hole, 'tutorial', { fresh: true, tee: FLASH.tee, told: true }) + (aheadOff ? '&ahead=0' : ''), { pic: wayPic() });
}
function groundSeen() {
try { return [1, 2, 3].some(n => { const c = LinksSave.peek(n, CR.KEY); return !!(c && c.ground && ['played', 'skipped'].includes(c.ground.done)); }); } catch (e) { return false; }
}
function coachSession() {
if (!GR || !GR.coach || !G.Cast || !G.Cast.coach) return null;
const c = G.Cast.coach(GR.coach.id); if (!c) return null;
const S = GR.cos && typeof GR.cos === 'object' ? GR.cos : {}, had = Array.isArray(S.had) ? S.had : [], top = Array.isArray(S.top) ? S.top : [];
if (S.season === seasonN()) return null;
return { id: c.id, name: c.name, n: (GR.coach.n | 0) >= 20 && !top.includes(c.id) ? 3 : had.includes(c.id) ? 2 : 1 };
}
function groundGo(st) {
try { SAVE.setItem(LR.KEY.launch, JSON.stringify({ course: GRND.course, hole: GRND.hole, mode: 'ground', st: st || '', ...(!st && coachSession() ? { co: coachSession() } : {}), fresh: true, pin: null, tee: null, grow: growLaunch(GRND.course), at: Date.now() })); } catch (e) { return; }
sfx('ui_confirm'); LR.leave(LR.url(GRND.course, GRND.hole, 'ground', { fresh: true, st: st || '' }), { pic: wayPic() });
}
function groundBack() {
const rec = store.get('links.groundrec.v1'); if (!rec) return null;
store.del('links.groundrec.v1'); if (!rec.done) return null;
if (rec.l2) { if (CR.learn(CAR, 'l2')) saveCar(); return 'career'; }
if (rec.co && GR) { const co = coachSession(); if (co && co.id === rec.co) { const S = GR.cos && typeof GR.cos === 'object' ? GR.cos : {}, u = (a, x) => [...new Set([...(Array.isArray(a) ? a : []), x])]; GR.cos = { season: seasonN(), had: u(S.had, co.id), top: co.n === 3 ? u(S.top, co.id) : Array.isArray(S.top) ? S.top : [] }; GW.save(GR); } }
if (CAR.ground.done) return 'career';
CAR.ground = { done: 'played', at: Date.now() }; saveCar(); return 'career';
}
function groundBox() {
const el = $('groundBox'); if (!el) return;
const on = false; el.hidden = !on; if (!on) return;
el.innerHTML = `<div class="gh"><b>The practice ground</b><span>Six shots with Mac</span></div><button class="b go" type="button" data-gst="">All six</button><details class="gd"><summary>One station</summary><div class="gb">${G.Steps.GROUND.stations.map(s => `<button class="b" type="button" data-gst="${s.n}">${esc(s.name)}</button>`).join('')}</div></details>`;
}
{ const el = $('groundBox'); if (el) el.addEventListener('click', e => { const b = e.target.closest('[data-gst]'); if (b) groundGo(b.dataset.gst); }); }
function flashBack() {
const rec = store.get('links.flashrec.v1'); if (!rec) return false;
const now = FAST && !CAR.flash.done && !GR;
store.del('links.flashrec.v1'); CAR.who = true; CAR.flash = { done: rec.skipped ? 'skipped' : 'played', at: Date.now(), rec: rec.skipped ? null : rec }; saveCar(); return now ? 'tee' : true;
}
const FACES = [
{ name: 'Thomas Samson', look: {} },
{ name: 'Isla Merrin', look: { skin: 'fair', hair: 'ponytail', hairC: 'auburn', hat: 'visor', hatC: 'white', top: 'navy', legs: 'skirt', legsC: 'white', shoes: 'white', figure: 'curved' } },
{ name: 'Jonah Adeyemi', look: { skin: 'deep', hair: 'curly', hairC: 'black', hat: 'none', top: 'mustard', legsC: 'navy', shoes: 'white' } },
{ name: 'Hana Okada', look: { skin: 'light', hair: 'bob', hairC: 'black', hat: 'none', top: 'pink', legsC: 'white', shoes: 'white', figure: 'curved' } },
{ name: 'Nils Berger', look: { skin: 'fair', hair: 'short', hairC: 'blond', hat: 'none', top: 'red', legsC: 'grey', beard: 'short' } },
{ name: 'Leila Santos', look: { skin: 'olive', hair: 'long', hairC: 'chestnut', hat: 'none', top: 'white', legs: 'shorts', legsC: 'forest', shoes: 'white', figure: 'curved' } },
].map(f => ({ name: f.name, look: L.clean({ ...L.DEF, ...f.look, name: f.name }) }));
const faceAt = () => { const k = ['skin', 'hair', 'hairC', 'hat', 'top', 'legs']; return FACES.findIndex(f => k.every(x => f.look[x] === look[x])); };
const OWNPAIR = !/[?&]ownpair=0(?!\d)/.test(location.search); document.documentElement.classList.toggle('own2', OWNPAIR);
const whoOn = () => WHO.on, calm = ms => new Promise(ok => setTimeout(ok, ms));
const aheadOff = /[?&]ahead=0(&|$)/.test(location.search);
let aheadDone = aheadOff, aheadNow = null, aheadStop = false, aheadL = [], aheadRun = false, aheadTeed = false;
async function ahead() {
if (aheadDone) return; aheadDone = true; aheadDrop();
if (!tuneLate && prof.sound) for (let i = 0; i < 25 && !performance.getEntriesByType('resource').some(e => /mus_title/.test(e.name)); i++) await calm(80);
const d = `courses/${FLASH.course}/holes/${String(FLASH.hole).padStart(2, '0')}/`;
if (!aheadTeed) { aheadL = [['engine/play.bundle.js', 2.04e6], [d + 'maps.webp', 3.3e5], [d + 'world.webp', 4.6e5]]; await aheadGo(); }
}
async function aheadGo() {
if (aheadRun) return; aheadRun = true;
while (aheadL.length) {
if (aheadStop) return;
const [f, size] = aheadL.shift(), ac = new AbortController(), a = aheadNow = { f, n: 0, size, at: performance.now(), keep: true, ac };
try {
const r = await fetch(window.__v ? window.__v(f) : f, { priority: f.endsWith('.js') ? 'auto' : 'low', signal: ac.signal, ...(aheadHome.on ? { headers: { 'x-ahead': '1' } } : {}) }); a.at = performance.now(); if (!a.size) a.size = +r.headers.get('content-length') || 1.2e6; a.keep = r.ok && !/no-store/.test(r.headers.get('cache-control') || ''); if (r.ok && !a.keep) try { sessionStorage.setItem('links.nokeep', '1'); } catch (e) { }
if (r.body && r.body.getReader) for (let q = r.body.getReader(), x; !(x = await q.read()).done;) { a.n += x.value.length; a.at = performance.now(); } else await r.blob();
} catch (e) { }
aheadNow = null;
}
aheadRun = false; if (!aheadStop) { tuneNow(); aheadHush(false); }
}
const aheadHush = on => { try { if (GA && GA.away) GA.away(on); } catch (e) { } };
function aheadTee() {
if (aheadOff || aheadStop || aheadTeed) return; try { if (sessionStorage.getItem('links.nokeep')) return; } catch (e) { }
let L2 = []; try { const K = JSON.parse(localStorage.getItem('links.store') || '{}') || {}, d = `courses/${SN.plan(1)[0].course}/holes/01/`; L2 = ['world', 'maps'].map(n => d + n + '.webp').filter(f => window.__v && window.__v(f) !== f && !K[window.__v(f)]).map(f => [f, 1.2e6]); } catch (e) { } if (!L2.length) return;
aheadTeed = aheadDone = true; const a = aheadNow, js = aheadL.filter(x => x[0].endsWith('.js')); aheadL = (a || js.length || aheadRun ? js : [['engine/play.bundle.js', 2.04e6]]).concat(L2);
aheadHush(true); setTimeout(() => { if (!aheadStop) aheadHush(false); }, 20000); if (a && !a.f.endsWith('.js')) a.ac.abort(); aheadGo();
}
const aheadHome = { on: false, over: aheadOff, down: false, at: performance.now(), tour: false, hole: '' };
function aheadTo() {
const d = $('mSeason').dataset; if (d.course) return [d.course, +d.hole || 1, false];
if (!['season', 'round', 'tee'].includes(d.go) || pairDue() || (SNEED && SNEED.need === 'sim')) return null;
const s = SN.load(), c = !s ? SN.route(null)[0].course : !s.done ? SN.where(s).stop.course : qMissed(s) ? SN.plan(s.n + 1)[0].course : null; return c ? [c, 1, true] : null;
}
async function aheadHas(f) {
const h = ((window.__VER || {}).f || {})[f]; return !!(await caches.match(new URL(VQ(f), location.href).href) || (h && await caches.match(new URL(`${f}?v=${h}`, location.href).href)));
}
async function aheadQuiet() {
if (!prof.sound || !GA) return true; if (!aReady) return false; if (started) { const l = GA.loading(); return !!l.decoded && !l.decoding && !l.queued.length; }
const M = GA.manifest(), G2 = GA.GROUPS || {}, L2 = new Set(); for (const id of [want, 'amb_ocean_cliffs', ...(G2.first || []), ...(G2.gear || [])]) { const q = M.sounds[id]; if (q) for (const v of q.regions && q.regions.length ? q.regions : q.files) L2.add(typeof v === 'string' ? v : M.sprites[v.sprite].file); }
for (const f of L2) if (!(await aheadHas(f))) return false; return true;
}
async function aheadBack() {
const H = aheadHome, again = () => setTimeout(aheadBack, 500); if (H.over || aheadStop || aheadRun) return;
try {
if ((navigator.connection || {}).saveData || sessionStorage.getItem('links.nokeep') || !window.caches || !(navigator.serviceWorker && navigator.serviceWorker.controller)) return;
const calm2 = () => view === 'home' && !WHO.on && !H.down && !document.hidden && document.readyState === 'complete' && performance.now() - H.at > 2000; if (!calm2()) return again();
const to = aheadTo(); if (!to || !(await aheadQuiet())) return again();
const d = `courses/${to[0]}/holes/${String(to[1]).padStart(2, '0')}/`, L2 = []; for (const x of [['engine/play.bundle.js', 2.2e6], [d + 'maps.webp', 0], [d + 'world.webp', 0]]) if (VQ(x[0]) !== x[0] && !(await aheadHas(x[0]))) L2.push(x);
if (L2.length && !(await aheadAble())) { H.over = true; return; }
if (!calm2()) return again(); if (H.over || aheadStop || aheadRun) return;
H.over = true; H.tour = to[2]; H.hole = d; if (!L2.length) return; H.on = true; aheadL = L2; await aheadGo(); H.on = false;
} catch (e) { H.over = true; }
}
const aheadAble = () => new Promise(go => { const c = new MessageChannel(); c.port1.onmessage = () => go(true); setTimeout(go, 1500, false); navigator.serviceWorker.controller.postMessage({ ahead: 1 }, [c.port2]); });
function aheadDrop() { const H = aheadHome; H.over = true; if (!H.on || aheadStop) return; H.on = false; aheadL = []; if (aheadNow) aheadCut(aheadNow); }
function aheadCut(a) { a.ac.abort(); try { navigator.serviceWorker.controller.postMessage({ stop: new URL(VQ(a.f), location.href).href }); } catch (e) { } }
{ const H = aheadHome, touch = down => e => { if (down !== null) H.down = down; H.at = performance.now(); };
if (!H.over) { for (const [k, v] of [['pointerdown', true], ['pointerup', false], ['pointercancel', false], ['keydown', null], ['wheel', null]]) addEventListener(k, touch(v), { capture: true, passive: true }); addEventListener('load', () => { H.at = performance.now(); aheadBack(); }, { once: true }); } }
LR.hold = (u, bar) => {
aheadStop = true; const a = aheadNow, q = new URLSearchParams(String(u).split('?')[1] || ''); if (!a || !a.keep || (!a.f.endsWith('.js') && !a.f.startsWith(`courses/${q.get('course')}/holes/${String(q.get('hole')).padStart(2, '0')}/`))) { if (a && aheadHome.on) aheadCut(a); return null; }
if (aheadHome.on) return null;
return new Promise(go => { const t = setInterval(() => { bar(Math.min(1, a.n / (a.size || 1.2e6))); if (aheadNow === a && a.keep && performance.now() - a.at < 5000) return; clearInterval(t); go(); }, 60); });
};
function whoOpen() {
if (view !== 'home') show('home', { quiet: true });
if (WHO.on) return;
if (!store.get(KEYS.look)) { look = L.clean({ ...FACES[0].look }); store.set(KEYS.look, look); }
WHO.on = true; WHO.off = false; WHO.n = Math.max(0, faceAt()); game.classList.add('who'); $('whoCard').classList.remove('off', 'gone'); $('whoCard').hidden = false; $('whoGo').disabled = $('whoOther').disabled = false; $('whoSkip').hidden = false; whoDraw(); sfx('ui_sheet_open'); $('hWho').focus({ preventScroll: true });
ahead();
WHO.m = G.Meet ? G.Meet.mount($('whoStage'), { src: meetSrc(), still: !motionOn(), side: DESK ? whoSide : null }) : null; window.__meet = WHO.m; if (WHO.m) WHO.m.show([{ look, bag: true }], 'turn');
}
const whoSide = () => { const c = $('whoCard'); return getComputedStyle(c, '::before').content === 'none' ? 0 : c.clientWidth - $('whoRows').getBoundingClientRect().left; };
function whoEnd() { if (WHO.m) WHO.m.stop(); WHO.m = null; $('whoStage').replaceChildren(); $('pairStage').replaceChildren(); }
function whoShut() {
if (!WHO.on) return false; if (WHO.off) return true;
if (WHO.pair) { pairEnd(); SW.t0 = performance.now(); hud(); fit(); sfx('ui_sheet_close'); return true; }
whoName(); WHO.on = false; whoEnd(); game.classList.remove('who'); $('whoCard').hidden = true; $('whoSkip').hidden = true; $('whoSign').replaceChildren(); $('whoRows').replaceChildren(); SW.t0 = performance.now(); hud(); fit(); sfx('ui_sheet_close'); return true;
}
function whoDraw() {
const at = [...$('whoRows').querySelectorAll('.ch')].map(x => x.scrollLeft); $('whoSign').replaceChildren(); $('whoRows').replaceChildren();
faceRows($('whoRows'), $('whoSign'), key => { if (!WHO.on) return; if (key !== 'name') whoDraw(); else { whoName(); $('crName').value = look.name; } if (WHO.m) WHO.m.wear(look, key); });
$('whoRows').querySelectorAll('.ch').forEach((x, i) => { x.scrollLeft = at[i] || 0; });
}
function whoName() { const i = WHO.on && $('crName'); if (!i) return; clearTimeout(i.t); const v = i.value.trim(); if (v && v !== look.name) { look = L.clean({ ...look, name: v }); store.set(KEYS.look, look); } }
$('whoOther').addEventListener('click', () => {
if (WHO.off) return; whoName(); const mine = !FACES.some(x => x.name === look.name), p = FACES[WHO.n = (WHO.n + 1) % FACES.length];
look = L.clean({ ...p.look, name: mine ? look.name : p.name, hand: look.hand }); store.set(KEYS.look, look); $('crName').value = look.name; sfx('ui_tick');
nextFrame(() => { gCache.clear(); cadS = null; hud(); if (!WHO.on || WHO.off) return; whoDraw(); if (WHO.m) WHO.m.show([{ look, bag: true }], 'turn'); });
});
$('whoGo').addEventListener('click', async () => {
if (WHO.off) return; WHO.off = true; whoYes(); $('whoGo').disabled = $('whoOther').disabled = true; $('whoSkip').hidden = true; $('whoCard').classList.add('gone'); sfx('ui_confirm');
if (WHO.m) { try { if (motionOn()) await Promise.race([WHO.m.leave(), calm(2500)]); $('whoCard').classList.add('off'); WHO.m.full(true); WHO.m.years(look, CAR.mac || undefined); await calm(2000); } catch (e) { console.error(e); } }
flashGo();
});
$('whoSkip').addEventListener('click', () => { if (WHO.off) return; WHO.off = true; whoYes(); CAR.flash = { done: 'skipped', at: Date.now(), rec: null }; saveCar(); if (pairDue()) { WHO.off = false; WHO.pair = false; whoShut(); pairOpen({ here: true }); } else firstTee(); });
function whoYes() { whoName(); CAR.who = true; if (!CAR.mac && C.mentor) CAR.mac = C.mentor(look).tone || null; saveCar(); }
const pairDue = () => !!(OWNPAIR && FAST && !GR && CAR.who && ['played', 'skipped'].includes(CAR.flash.done) && (CAR.pair || (!CAR.friend && !CAR.rival)) && !(s => s && !s.done)(SN.load()));
const PAIRL = { friend: MACL.friend.split('. ')[0] + '.', rival: MACL.rival.split('. ')[0] + '.' };
const pairMid = () => (DESK && pairSide() > 0 ? 7 : 0);
const pairCast = k => {
const h = $('pairStage'), cv = h.querySelector('canvas'), px = cv ? parseFloat(cv.style.width) / cv.width : 0, d = px ? Math.max(15, Math.min(27, Math.floor((h.clientWidth - (DESK ? pairSide() : 0)) / px / 2) - 9)) : 27;
return { look: draftOf(k).look, as: 'other', x: pairMid() + (k === 'friend' ? -d : d + 1), y: -1 }; };
function pairKeep(k) { CAR[k] = JSON.parse(JSON.stringify(draftOf(k))); saveCar(); }
const topOf = q => { const b = L.build(q); return (b.coat || b.puffer || b.boxy || b.top)[3].map(v => Math.min(255, v) / 255).map(v => (v > 0.04045 ? ((v + 0.055) / 1.055) ** 2.4 : v / 12.92)); };
const topLab = q => { const [r, g, b] = topOf(q), f = t => (t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116), x = f((0.4124 * r + 0.3576 * g + 0.1805 * b) / 0.95047), y = f(0.2126 * r + 0.7152 * g + 0.0722 * b), z = f((0.0193 * r + 0.1192 * g + 0.9505 * b) / 1.08883); return [116 * y - 16, 500 * (x - y), 200 * (y - z)]; };
const sameTop = (p, q) => { const a = topLab(p), b = topLab(q); return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]) < 25; };
function pairNext(k) {
const o = CAR[k === 'friend' ? 'rival' : 'friend'], w = n => String(n || '').toLowerCase().split(' '), m = /:(\d+)$/.exec((CAR[k] || {}).seed || ''); if (m) crv.n[k] = +m[1]; const was = CAR[k]; CAR[k] = null;
for (let i = 0; i < 40; i++) { if (was || i) crv.n[k]++; crv.draft[k] = null; const d = draftOf(k), n = w(d.name); if (!sameTop(d.look, look) && (!o || (!w(o.name).some(x => n.includes(x)) && !sameTop(d.look, o.look)))) break; }
pairKeep(k);
}
function pairDraw() {
$('pairRows').innerHTML = CR.KINDS.map(k => `<section class="ppl" data-pair="${k}" aria-label="${KIND[k][0]}"><p>${esc(PAIRL[k])}</p><div class="ppc"><span class="ppf"></span><div class="ppn"><small>${KIND[k][0]}</small><b>${esc(CAR[k].name)}</b></div><div class="ppb"><button class="b" type="button" data-act="other">Someone else</button><button class="b" type="button" data-act="edit">Change</button></div></div></section>`).join('');
for (const k of CR.KINDS) $('pairRows').querySelector(`[data-pair=${k}] .ppf`).append(crop(golfer(R.poses.watch, CAR[k].look, FRONT, FEET), 'head'));
}
function pairOpen(o = {}) {
if (view !== 'home') show('home', { quiet: true });
if (WHO.on) return; WHO.on = true; WHO.off = false; WHO.pair = true;
aheadTee(); if (!CAR.pair) { CAR.pair = true; saveCar(); } for (const k of CR.KINDS) if (!CAR[k]) pairNext(k); else crv.draft[k] = null;
game.classList.add('who'); $('pairCard').classList.remove('off', 'gone'); $('pairCard').hidden = false; $('pairGo').disabled = false; pairDraw(); if (!o.quiet) sfx('ui_sheet_open'); $('hPair').focus({ preventScroll: true });
WHO.m = G.Meet ? G.Meet.mount($('pairStage'), { src: meetSrc(), still: !motionOn(), side: DESK ? pairSide : null }) : null; window.__meet = WHO.m;
if (WHO.m) WHO.m.show([{ look, x: pairMid(), y: 2, there: !!o.here }, pairCast('friend'), pairCast('rival')], o.back ? 'cut' : 'all');
}
const pairSide = () => { const c = $('pairCard'); return getComputedStyle(c, '::before').content === 'none' ? 0 : c.clientWidth - $('pairRows').getBoundingClientRect().left; };
function pairEnd() { WHO.on = WHO.pair = false; whoEnd(); game.classList.remove('who'); $('pairCard').hidden = true; $('pairRows').replaceChildren(); }
$('pairRows').addEventListener('click', e => {
const b = e.target.closest('[data-act]'); if (!b || WHO.off) return; const k = b.closest('[data-pair]').dataset.pair;
if (b.dataset.act === 'edit') { pairEnd(); crv.draft[k] = null; lk.next = k; l2.slot = 'golfer'; l2.who = k; sfx('ui_select'); show('locker'); return; }
sfx('ui_tick'); nextFrame(() => { if (!WHO.pair || WHO.off) return; pairNext(k); pairDraw(); $('pairRows').querySelector(`[data-pair=${k}] [data-act=other]`).focus({ preventScroll: true }); if (WHO.m) WHO.m.swap(k === 'friend' ? 1 : 2, pairCast(k)); });
});
$('pairGo').addEventListener('click', async () => {
if (WHO.off) return; WHO.off = true; $('pairGo').disabled = true; $('pairCard').classList.add('gone'); sfx('ui_confirm');
try { if (WHO.m && motionOn()) await Promise.race([WHO.m.leave(), calm(2500)]); } catch (e) { console.error(e); }
if (!firstTee()) { WHO.off = false; pairEnd(); show('home', { quiet: true }); }
});
const firstDue = s => !!(FAST && GR && GR.pick && s && !s.done && !cards().length && !((LR.current() || {}).holes || []).length);
function roundTwo() {
seasonSync(); const c = LR.current();
if (!SEASON || SEASON.done || !SNEED || SNEED.need !== 'play') { show('season'); return; }
if (c && !c.done && c.holes.length && !seasonCard(c)) { show('season'); const b = $('sePlay'); if (b) b.click(); return; }
seasonGo();
}
function firstTee(quiet) {
try {
if (!GR) {
const { st, rate: r } = GW.make(BUILDS[3][1], [], { cards: cards(), season: SN.load(), defer: true });
st.pick = 1;
GR = st; for (const [k] of ATTRS) rate[k] = r[k]; store.set(KEYS.player, rate); GW.save(GR);
CAR.start = null; CAR.history = []; CR.start(CAR, six());
}
for (const k of CR.KINDS) if (!CAR[k]) CAR[k] = JSON.parse(JSON.stringify(draftOf(k)));
if (!CAR.ground.done) CAR.ground = { done: 'skipped', at: Date.now() }; delete CAR.pair;
saveCar(); SEASON = SN.load(); if (!SEASON || SEASON.done) { beginSeason(); SEASON = SN.load(); }
if (!SEASON) return false;
seasonGo(quiet); return true;
} catch (e) { console.error(e); show('home', { quiet: true }); return false; }
}
const PICKS = [
{ a: 'a long hitter', l: ['Every club goes a little further.', 'A wider gold zone on the swing.'], pose: () => R.swing('thru', 1, 1) },
{ a: 'a ball-striker', l: ['Full shots stay nearer your line.', 'Fewer of them long or short.'], pose: () => R.poses.impact },
{ a: 'a touch player', l: ['Chips and sand shots stop closer.', 'A bigger target on every putt.'], pose: () => R.putt(-0.12) },
{ a: 'an all-around player', l: ['A little of everything.', 'The golfer you played as today.'], pose: () => R.poses.stand },
];
const pickCardOf = () => cards().filter(r => LR.full(r)).sort((a, b) => (a.finished || 0) - (b.finished || 0))[0] || null;
function skillDue() { return !!(SKILLS2 && GR && GR.pick && pickCardOf()); }
const SGEVEN = { ott: 0.15, app: 0.35, arg: 0.2, putt: 0.3 }, PICKLEAD = 0.5;
function pickMac(r) {
const even = { i: 3, say: "A bit of everything today.\nI'd keep it that way." };
try {
const u = r.sum || LR.summary(r), g = { ott: 0, app: 0, arg: 0, putt: 0 }; let n = 0;
for (const h of r.holes) { const one = !h.pu && h.shots && G.SG && G.SG.hole(h.shots, h.par); if (one) { n++; for (const k in g) g[k] += one[k]; } }
if (n < 12) return even;
const all = g.ott + g.app + g.arg + g.putt, D = Object.keys(g).map(k => [k, g[k] - all * SGEVEN[k]]).sort((a, b) => b[1] - a[1]), up = D[0], low = D[3];
if (-low[1] >= PICKLEAD && (-low[1] > up[1] || (low[0] === 'app' && u.gir <= 4))) {
if (low[0] === 'app' && u.gir <= 6) return { i: 1, say: `${u.gir ? `You found ${u.gir} green${u.gir > 1 ? 's' : ''} today.` : 'The greens got away today.'}\nI'd sharpen those irons.` };
if (low[0] === 'putt' && u.putts > 36) return { i: 2, say: `${u.putts} putts. They'll drop.\nI'd work on your touch.` };
}
if (up[1] < PICKLEAD) return even;
if (up[0] === 'ott') return u.firOf && u.fir / u.firOf >= 0.5 ? { i: 0, say: `${u.longDrive ? `You hit one ${u.longDrive} yards.` : `You hit ${u.fir} of ${u.firOf} fairways.`}\nI'd make the most of that.` } : even;
if (up[0] === 'app') return u.gir >= 9 ? { i: 1, say: `You hit ${u.gir} of 18 greens.\nI'd build on those irons.` } : even;
return u.putts && u.putts <= 33 ? { i: 2, say: `${u.putts <= 30 ? 'Just ' : ''}${u.putts} putts today.\nI'd trust that touch.` } : even;
} catch (e) { return even; }
}
const pickHome = () => { try { history.replaceState(history.state, '', location.pathname + location.search); } catch (e) { } show('home', { quiet: true }); };
function pickOpen(then, away) {
if (PICK.on) return; const d = $('pickCard'), m = pickMac(pickCardOf());
if (!then && (view !== 'home' || fromHash())) pickHome();
Object.assign(PICK, { on: true, done: false, i: m.i, own: null, then: then || null, away: !!away, say: '', t0: performance.now() });
if (away) { PICK.room = new Image(); PICK.room.src = VQ('img/room.png'); }
if (say.voice) say.voice.stop();
if (!GR.pickSeen) { GR.pickSeen = 1; GW.save(GR); }
face($('pickFace'), C.mentor(look, { tone: CAR.mac || undefined })); $('pickSay').textContent = m.say;
$('pickRows').innerHTML = PICKS.map((p, i) => `<button class="b pk" type="button" role="radio" data-pk="${i}"><b>${BUILDS[i][0]}</b><small>${p.l[0]}<br>${p.l[1]}</small></button>`).join('');
if (CLEARER) { d.classList.add('kind'); $('hPick').classList.remove('vh'); $('pickNote').classList.remove('vh'); }
d.classList.remove('own', 'done'); $('pickRoom').style.backgroundImage = `url("${VQ('img/room.png')}")`; d.showModal(); pickDraw(); $('hPick').focus({ preventScroll: true });
if (live()) { sfx('ui_sheet_open'); say.voice = GA.say('elder', m.say); }
}
function pickDraw() {
const p = PICKS[PICK.i];
$('pickRows').querySelectorAll('.pk').forEach((b, i) => { b.setAttribute('aria-checked', String(i === PICK.i)); b.tabIndex = i === PICK.i ? 0 : -1; });
$('pickGo').textContent = `Play as ${p.a}`; pickFig();
}
const pickSide = st => { const p = $('pickCard').querySelector(PICK.own ? '#pickOwnBox' : '.pick4'); return DESK && getComputedStyle(st).position === 'absolute' ? p.offsetLeft / 2 : 0; };
function pickFig() {
const st = $('pickRoom'), W = st.clientWidth, H = st.clientHeight; if (!W || !H) return;
const side = pickSide(st), w2 = side || W / 2; $('pickCard').style.setProperty('--fx', side ? Math.round(side) + 'px' : '');
const k = side ? clamp(Math.floor((H - 112) / 48), 5, 22) : clamp(Math.floor((H - 100) / 36), 3, 5), feet = Math.round(H - 7 * k), s = golfer(PICKS[PICK.i].pose(), look, FRONT, FEET), c = $('pickFig'), x = c.getContext('2d');
st.style.backgroundSize = `${140 * k}px ${100 * k}px`; st.style.backgroundPosition = `${Math.round(w2 - 70 * k)}px ${feet - 88 * k}px`;
const w = c.width = s.img.width, h0 = c.height = s.img.height; x.imageSmoothingEnabled = false; x.drawImage(s.img, 0, 0);
c.style.width = w * k + 'px'; c.style.height = h0 * k + 'px'; c.style.left = Math.round(w2 - s.ax * k) + 'px'; c.style.top = feet - s.ay * k + 'px';
const h = $('pickShade').style; h.width = 18 * k + 'px'; h.height = 3 * k + 'px'; h.left = Math.round(w2 - 9 * k) + 'px'; h.top = feet - (side ? 3 : 1) * k + 'px';
}
function pickPic() {
const st = $('pickRoom'), fig = $('pickFig'), k = parseFloat(st.style.backgroundSize) / 140, [x, y] = st.style.backgroundPosition.split(' ').map(parseFloat), r = st.getBoundingClientRect(), c = document.createElement('canvas');
if (!PICK.room || !PICK.room.naturalWidth || !k) return null; const g = c.getContext('2d'), n = v => Math.round(v / k); c.width = Math.ceil(r.width / k); c.height = Math.ceil(r.height / k); g.imageSmoothingEnabled = false;
for (let X = n(x) - (getComputedStyle(st).backgroundRepeat === 'repeat-x' ? 140 * Math.ceil(n(x) / 140) : 0); X < c.width; X += 140) { g.drawImage(PICK.room, X, n(y), 140, 100); if (getComputedStyle(st).backgroundRepeat !== 'repeat-x') break; } g.fillStyle = 'rgba(0,0,0,.3)'; g.fillRect(n(fig.offsetLeft) + fig.width / 2 - 9, n(fig.offsetTop) + fig.height - 3, 18, 2); g.drawImage(fig, n(fig.offsetLeft), n(fig.offsetTop));
c.getBoundingClientRect = () => r; return c;
}
function pickOwn() {
PICK.own = { ...BUILDS[PICK.i][1] }; $('pickCard').classList.add('own');
$('ownRows').innerHTML = ATTRS.map(([k, n]) => `<div class="ow"><span><b>${n}</b><small>${SKLINE[k]}</small></span><button class="b" type="button" data-ow="${k}" data-d="-1" aria-label="${n}: one less">−</button><b class="v" id="ow-${k}" aria-live="polite"></b><button class="b" type="button" data-ow="${k}" data-d="1" aria-label="${n}: one more">+</button></div>`).join('');
ownDraw(); $('hOwn').focus({ preventScroll: true }); $('pickCard').scrollTop = 0;
}
const ownLeft = () => GW.POINTS - ATTRS.reduce((a, [k]) => a + (PICK.own[k] || 0), 0);
function ownDraw() {
const left = ownLeft(), l = $('ownLeft'); l.textContent = `${left} left of ${GW.POINTS}`; l.classList.toggle('none', !left);
for (const [k] of ATTRS) $('ow-' + k).textContent = GW.START + PICK.own[k];
for (const b of $('ownRows').querySelectorAll('[data-ow]')) b.setAttribute('aria-disabled', String(!ownCan(b.dataset.ow, +b.dataset.d)));
$('ownGo').setAttribute('aria-disabled', String(!!left));
}
const ownCan = (k, d) => (d < 0 ? PICK.own[k] > 0 : ownLeft() > 0 && GW.START + PICK.own[k] < GW.START_MAX);
function ownStep(k, d) { if (!PICK.own || !ownCan(k, d)) return false; PICK.own[k] += d; ownDraw(); sfx('ui_tick'); return true; }
const ownStop = () => { clearTimeout(PICK.hold); PICK.hold = 0; };
$('ownRows').addEventListener('pointerdown', e => {
const b = e.target.closest('[data-ow]'); if (!b || e.button) return; ownStop(); const k = b.dataset.ow, d = +b.dataset.d;
if (ownStep(k, d)) { const go = () => { if (ownStep(k, d)) PICK.hold = setTimeout(go, 90); }; PICK.hold = setTimeout(go, 420); }
});
for (const ev of ['pointerup', 'pointercancel', 'blur']) addEventListener(ev, ownStop);
$('ownRows').addEventListener('pointerout', e => { if (e.target.closest('[data-ow]')) ownStop(); });
$('ownRows').addEventListener('contextmenu', e => e.preventDefault());
function pickSet(alloc) {
const was = BUILDS[3][1], d = {}; for (const [k] of ATTRS) d[k] = (alloc[k] || 0) - (was[k] || 0);
for (const [k] of ATTRS) { rate[k] = clamp(rate[k] + d[k], TS.MIN, TS.MAX); if (GR.best) GR.best[k] = Math.max(rate[k], (GR.best[k] || 0) + d[k]); }
delete GR.pick; delete GR.pickSeen; store.set(KEYS.player, rate); GW.save(GR);
const move = r => { if (Array.isArray(r) && r.length === ATTRS.length) ATTRS.forEach(([k], i) => { r[i] += d[k]; }); };
move(CAR.start); for (const e of CAR.history || []) move(e.r); saveCar();
const s = SN.load(); if (s && s.roster && s.roster.me) { s.roster.me.r = six(); SN.save(s); if (SEASON) SEASON = s; }
}
async function pickDone(alloc) {
if (PICK.done) return; PICK.done = true; ownStop(); const d = $('pickCard'), then = PICK.then;
pickSet(alloc); d.classList.add('done'); if (live()) { if (GA.growth) GA.growth('skill'); }
await calm(560); PICK.on = false; hud();
if (then && PICK.away) { then(); await calm(8000); if (d.open) d.close(); return; }
if (d.open) d.close(); if (view !== 'home' && VIEWS[view].render) VIEWS[view].render(); if (then) then();
}
$('pickCard').addEventListener('click', e => {
if (PICK.done || performance.now() - PICK.t0 < 500) return;
const b = e.target.closest('button'); if (!b) return;
if (b.dataset.pk) { PICK.i = +b.dataset.pk; pickDraw(); sfx('ui_select'); return; }
if (b.dataset.ow) { if (!e.detail) ownStep(b.dataset.ow, +b.dataset.d); return; }
if (b.id === 'pickGo') pickDone(BUILDS[PICK.i][1]);
else if (b.id === 'pickOwn') { pickOwn(); sfx('ui_select'); PICK.t0 = performance.now() - 200; }
else if (b.id === 'ownBack') { PICK.own = null; $('pickCard').classList.remove('own'); pickDraw(); sfx('ui_back'); $('pickOwn').focus({ preventScroll: true }); }
else if (b.id === 'ownGo') { if (ownLeft()) { sfx('ui_error'); return; } pickDone(PICK.own); }
});
$('pickRows').addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowRight: 1, ArrowUp: 3, ArrowLeft: 3 }[e.key]; if (!d || PICK.done) return; e.preventDefault(); PICK.i = (PICK.i + d) % 4; pickDraw(); $('pickRows').children[PICK.i].focus(); sfx('ui_tick'); });
$('pickCard').addEventListener('close', () => {
ownStop(); const kept = PICK.say, chose = PICK.done; PICK.on = false; if (say.voice) say.voice.stop(); if (view !== 'home') return; hud(); fit();
if (/^You've won| XP\b/.test(kept)) speak(kept, true); else if (chose || !kept) { const g = greeting(); if (g) speak(g, true); } else speak(kept, true);
});
addEventListener('resize', () => { if (PICK.on && (DESK || !PICK.own)) pickFig(); });
addEventListener('pageshow', e => { if (e.persisted && !PICK.on && $('pickCard').open) $('pickCard').close(); });
function carVs(s) {
if (!s || !s.vs) return;
let c; try { c = CAR; } catch (e) { return; }
const was = JSON.stringify(c.live); CR.vsLive(c, s.id, s.vs);
if (JSON.stringify(c.live) !== was) saveCar();
}
const carNote = () => `${cloudUI && window.LinksCloud.state().user ? 'Online saving covers all three careers.' : 'Careers 2 and 3 are kept on this device only.'} The shared leaderboard shows career 1.`;
function careersBox() {
const box = $('carList'); if (!box) return;
box.innerHTML = Array.from({ length: LinksSave.SLOTS }, (_, i) => {
const n = i + 1, s = CR.summary(n), on = n === LinksSave.slot;
const who = s.empty ? `<b>Career ${n}</b><small>Empty</small>` : `<b>${esc(s.name)}${s.overall ? ` · ${s.overall}` : ''}</b><small>Career ${n} · ${esc(s.line)} · ${s.cards} card${s.cards === 1 ? '' : 's'}</small>`;
return `<div class="car"><span class="who">${who}</span>${on ? '<button class="b" type="button" disabled>Playing</button>' : `<button class="b" type="button" data-car-use="${n}">${s.empty ? 'New career' : 'Play'}</button>`}</div>`;
}).join('') + xferRows() + (LinksSave.slot > 1 ? '<div class="car"><span class="who"><small id="carNote">' + carNote() + '</small></span></div>' : '');
}
$('carList').addEventListener('click', e => {
const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
if (d.carMove) { xferOpen('move', LinksSave.slot); return; }
if (d.carBring) { xferOpen('bring', 0); return; }
if (d.carUndo) { xferUndo(); return; }
if (d.carUse) { if (LinksSave.use(+d.carUse)) { sfx('ui_confirm'); xferReload(); } return; }
});
const xf = { mode: null, step: '', n: 0, code: '', data: null, say: '', warn: false, box: false, put: 0, old: '', el: null, t: 0, ct: 0 };
const XWHY = { empty: 'Paste the code here first, or open a career file.', not: "That isn't a Links Saga career code.", damaged: 'This code is damaged or cut short. Copy it again, all of it, and paste it here.',
newer: 'This career comes from a newer Links Saga. Update the game first, then bring it in.', device: "This device can't read a career code.", room: 'There is no room to keep this career on this device. Nothing was changed.' };
const xfDay = at => (at ? new Date(at).toLocaleDateString(undefined, { day: 'numeric', month: 'short' }) : '');
const xfN = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
const xferReload = () => { try { history.replaceState(null, '', location.pathname + location.search); } catch (er) { } location.reload(); };
function xferSum(n) {
const s = CR.summary(n); if (s.empty) return s;
const pk = k => { try { return LinksSave.peek(n, k); } catch (e) { return null; } };
const se = pk('links.season.v1'), past = pk('links.careers.v1'); let wins = 0, ev = '';
try { wins = ((se && se.stats && se.stats.me && +se.stats.me.wins) || 0) + ((past && Array.isArray(past.me) ? past.me : []).filter(c => !se || c.s !== se.n).reduce((a, c) => a + (+c.wins || 0), 0)); } catch (e) { wins = 0; }
try { if (se && se.at && se.stops && se.stops[se.at.s] && !se.done) ev = SN.stopInfo(se, se.at.s).ev || ''; } catch (e) { ev = ''; }
return { name: s.name, overall: s.overall, line: s.line, cards: s.cards, at: s.at, friend: s.friend, rival: s.rival, season: (se && +se.n) || 0, wins, ev, live: !!pk('links.round.v1') };
}
function xferRows() {
const u = LinksSave.undo(), me = CR.summary(LinksSave.slot);
return `<div class="xfb"><button class="b" type="button" data-car-move="1"${me.empty ? ' disabled' : ''}>Move this career</button><button class="b" type="button" data-car-bring="1">Bring in a career</button>` +
(u ? `<button class="b" type="button" data-car-undo="1">Undo bring-in</button><small>Brings back ${esc(u.name || 'the career')} in Career ${u.slot}. Only until you next open Links Saga.</small>` : '') + '</div>';
}
function xferOpen(mode, n, home) {
clearTimeout(xf.t); clearTimeout(xf.ct); Object.assign(xf, { home: !!home, lone: mode === 'bring' && lostMaybe(), mode, step: mode === 'bring' ? 'in' : '', n, code: '', data: null, say: '', warn: false, box: false, put: 0, old: '', el: null }); sfx('ui_select'); xferBox();
if (mode === 'move') { const m = xferSum(n); LinksSave.pack(n, { build: (window.__VER && window.__VER.b) || '', sum: m }).then(code => { if (xf.mode !== 'move' || xf.n !== n) return; xf.code = code || ''; xferBox(); }); }
const h = $('xfH'); if (h) h.focus({ preventScroll: true });
}
function xferClose() {
clearTimeout(xf.t); clearTimeout(xf.ct); xf.el = null;
if (LinksSave.hold) { xferReload(); return; }
if (xf.mode === 'bring' && xf.step === 'done' && xf.lone && xf.put && (xf.put === LinksSave.slot || LinksSave.use(xf.put))) { xferReload(); return; }
const home = xf.home; xf.home = false; xf.mode = null; careersBox(); dangerBox(); xferBox();
if (home && $('dOpts').open) $('dOpts').close();
}
function xferUndo() {
const n = LinksSave.unbring(); if (!n) return; if (cloudUI) cloudUI.brought(n); sfx('ui_confirm');
if (LinksSave.hold) { xferReload(); return; }
xf.mode = null; careersBox(); dangerBox(); xferBox();
}
const xfCard = (m, rows) => `<div class="xc"><b>${esc(m.name || 'Unnamed golfer')}${m.overall ? ` · ${+m.overall}` : ''}</b>${rows.filter(Boolean).map(r => `<small>${esc(r)}</small>`).join('')}</div>`;
const xfHead = m => [m.season ? `Season ${+m.season}` : m.line, xfN(+m.wins || 0, 'win'), `${xfN(+m.cards || 0, 'card')} signed`].filter(Boolean).join(' · ');
function xferBox() {
const box = $('carX'); if (!box) return; let h = '';
const say = `<small id="xfSay" class="${xf.warn ? 'bad' : ''}" role="status" aria-live="polite">${esc(xf.say)}</small>`, B = (k, t, x = '') => `<button class="b" type="button" data-xf="${k}"${x}>${t}</button>`;
if (xf.mode === 'move') {
const m = xferSum(xf.n);
h = `<h3 id="xfH" tabindex="-1">Move Career ${xf.n}</h3>${xfCard(m, [xfHead(m)])}` +
`<p class="sub">This makes a code that holds the whole career: your golfer, your friend${m.friend ? ' ' + esc(m.friend) : ''} and your rival${m.rival ? ' ' + esc(m.rival) : ''}, with every card, season and prize. Open it in Links Saga on another device to carry on there.</p>` +
'<small>The career stays here too. Nothing is erased.</small>' + (m.live ? "<small>The event under way goes with it, at the hole you're on.</small>" : '') +
`<textarea id="xfOut" readonly rows="4" aria-label="Career code" spellcheck="false"${xf.box ? '' : ' hidden'}></textarea>${say}` +
`<div class="xs">${xf.code ? B('copy', 'Copy code').replace('class="b"', 'class="b go"') + B('file', 'Send as a file') : ''}${B('close', 'Done')}</div>`;
} else if (xf.mode === 'bring') {
const m = (xf.data && xf.data.sum) || {}, nm = m.name || 'The career';
h = '<h3 id="xfH" tabindex="-1">Bring in a career</h3>' + (LOST && xf.step === 'in' ? '<small class="xfwhy">Played here before? A browser can clear a career. Its code brings it back.</small>' : '');
if (xf.step === 'in') h += `<p class="sub">Paste a career code, or open a career file.</p><textarea id="xfIn" rows="4" aria-label="Career code" placeholder="Paste the code here" spellcheck="false" autocapitalize="off" autocomplete="off"></textarea>${say}` +
`<div class="xs"><label class="b" tabindex="0">Open a file<input type="file" id="xfFile" hidden></label>${B('check', 'Read code', ' disabled')}${B('close', 'Cancel')}</div>`;
else if (xf.step === 'pick') {
const rows = Array.from({ length: LinksSave.SLOTS }, (_, i) => ({ n: i + 1, s: CR.summary(i + 1) })).sort((a, b) => (a.n === LinksSave.slot ? 1 : 0) - (b.n === LinksSave.slot ? 1 : 0) || (b.s.empty ? 1 : 0) - (a.s.empty ? 1 : 0) || a.n - b.n);
h += xfCard(m, [[m.season ? `Season ${+m.season}` : m.line, m.ev].filter(Boolean).join(' · '), `${xfN(+m.wins || 0, 'win')} · ${xfN(+m.cards || 0, 'card')} signed`, m.at ? 'Last played ' + xfDay(m.at) : '', m.friend && m.rival ? `With ${m.friend} and ${m.rival}.` : '']) +
`<p class="sub">Put it in:</p>${say}<div class="xs">` + rows.map(({ n, s }) => s.empty ? `<button class="b" type="button" data-xf-put="${n}">Career ${n} · Empty</button>`
: `<button class="b xrp" type="button" data-xf-ask="${n}"><span>Career ${n} · ${n === LinksSave.slot ? 'Playing' : `${esc(s.name)} · ${esc(s.line)}`}</span><em>Replaces</em></button>`).join('') + B('close', 'Cancel') + '</div>';
} else if (xf.step === 'replace') {
const was = CR.summary(xf.put);
h += `<p class="sub">${esc(was.name || 'The career')} in Career ${xf.put} will be replaced by ${esc(nm)}.</p><small>You can undo this until you next open Links Saga.</small>${say}` +
`<div class="xs">${B('back', 'Back')}</div><div class="xs xh"><button class="b hold" type="button" data-xf-put="${xf.put}" data-lab="Hold to replace"><span class="hl">Hold to replace</span></button></div>`;
} else if (xf.step === 'done') {
h += `<p class="sub">${esc(nm)} is in Career ${xf.put}.</p>${xf.old ? `<small>Undo brings back ${esc(xf.old)}. Only until you next open Links Saga.</small>` : ''}${say}` +
`<div class="xs">${B('play', 'Play ' + esc(nm))}${xf.old ? B('undo', 'Undo') : ''}${B('close', 'Done')}</div>`;
}
}
box.hidden = !h; box.innerHTML = h ? `<div class="shc" role="dialog" aria-modal="true" aria-labelledby="xfH">${h}</div>` : '';
const out = $('xfOut'); if (out) out.value = xf.code;
}
const xfSay = (t, warn) => { xf.say = t; xf.warn = !!warn; const el = $('xfSay'); if (el) { el.textContent = t; el.className = warn ? 'bad' : ''; } };
async function xferCheck(text) {
const r = await LinksSave.unpack(text); if (xf.mode !== 'bring' || xf.step !== 'in') return;
if (!r.ok) { sfx('ui_back'); xfSay(XWHY[r.why] || XWHY.damaged, true); return; }
Object.assign(xf, { data: r.data, step: 'pick', say: '', warn: false }); sfx('ui_select'); xferBox(); const h = $('xfH'); if (h) h.focus({ preventScroll: true });
}
function xferPut(n) {
if (!xf.data) return; const was = CR.summary(n);
if (!LinksSave.bring(xf.data, n, { name: was.empty ? '' : was.name })) { sfx('ui_back'); xfSay(XWHY.room, true); return; }
if (cloudUI) cloudUI.brought(n);
sfx('ui_confirm'); Object.assign(xf, { step: 'done', put: n, old: was.empty ? '' : (was.name || 'the career'), say: '', warn: false });
if (!LinksSave.hold) { careersBox(); dangerBox(); } xferBox(); const h = $('xfH'); if (h) h.focus({ preventScroll: true });
}
async function xferFile() {
const s = CR.summary(xf.n), name = (String(s.name || 'Golfer').replace(/[^A-Za-z0-9]+/g, '') || 'Golfer') + '-career-' + xf.n + '.links';
try { const f = new File([xf.code], name, { type: 'text/plain' }); if (navigator.canShare && navigator.canShare({ files: [f] })) { await navigator.share({ files: [f], title: 'Links Saga career' }); return; } } catch (e) { if (e && e.name === 'AbortError') return; }
try { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([xf.code], { type: 'text/plain' })); a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); xfSay('If no file appeared, use Copy code.'); }
catch (e) { xfSay("This device can't save a file here. Use Copy code.", true); }
}
async function xferCopy(b) {
const done = () => { xfSay('The code is long. Paste all of it.'); if (!b) return; b.textContent = 'Copied ✓'; clearTimeout(xf.ct); xf.ct = setTimeout(() => { if (b.isConnected) b.textContent = 'Copy code'; }, 2000); };
try { await navigator.clipboard.writeText(xf.code); done(); return; } catch (e) { }
xf.box = true; const out = $('xfOut'); out.hidden = false; out.focus(); out.select(); try { out.setSelectionRange(0, xf.code.length); } catch (e) { }
try { if (document.execCommand('copy')) { done(); return; } } catch (e) { }
xfSay('Copy this whole box.');
}
{ const box = $('carX');
const stop = () => { if (!xf.el) return; clearTimeout(xf.t); const b = xf.el; xf.el = null; b.classList.remove('on'); b.querySelector('.hl').textContent = b.dataset.lab; };
box.addEventListener('click', e => {
if (xf.lift) { xf.lift = false; return; }
if (e.target === box) { sfx('ui_back'); xferClose(); return; }
const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
if (d.xf === 'close') { sfx('ui_back'); xferClose(); return; }
if (d.xf === 'file') { xferFile(); return; }
if (d.xf === 'copy') { xferCopy(b); return; }
if (d.xf === 'check') { xferCheck($('xfIn').value); return; }
if (d.xf === 'back') { stop(); Object.assign(xf, { step: 'pick', say: '', warn: false }); sfx('ui_back'); xferBox(); return; }
if (d.xf === 'play') { if (xf.put === LinksSave.slot || LinksSave.use(xf.put)) { sfx('ui_confirm'); xferReload(); } return; }
if (d.xf === 'undo') { xferUndo(); return; }
if (d.xfAsk) { Object.assign(xf, { step: 'replace', put: +d.xfAsk, say: '', warn: false }); sfx('ui_select'); xferBox(); const h = $('xfH'); if (h) h.focus({ preventScroll: true }); return; }
if (d.xfPut && !b.classList.contains('hold')) xferPut(+d.xfPut);
});
box.addEventListener('input', e => { if (e.target.id !== 'xfIn') return; const b = box.querySelector('[data-xf="check"]'); if (b) b.disabled = !e.target.value.trim(); if (xf.say) xfSay(''); });
box.addEventListener('change', e => { const f = e.target.id === 'xfFile' && e.target.files && e.target.files[0]; if (!f) return; if (f.size > 4e6) { xfSay(XWHY.not, true); return; } f.text().then(xferCheck, () => xfSay(XWHY.damaged, true)); });
box.addEventListener('keydown', e => {
if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); xferClose(); return; }
if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('label.b')) { e.preventDefault(); $('xfFile').click(); }
});
const start = b => { if (xf.el || !b) return; xf.el = b; b.classList.add('on'); b.querySelector('.hl').textContent = 'Keep holding…'; sfx('ui_select'); xf.t = setTimeout(() => { const n = +b.dataset.xfPut; xf.el = null; xf.lift = true; sfx('ui_back'); xferPut(n); }, DZ_MS); };
const hold = e => e.target.closest && e.target.closest('.hold');
box.addEventListener('pointerdown', e => { xf.lift = false; if (e.button) return; start(hold(e)); });
for (const ev of ['pointerup', 'pointercancel']) box.addEventListener(ev, stop);
box.addEventListener('pointermove', e => { if (!xf.el) return; const r = xf.el.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) stop(); });
box.addEventListener('keydown', e => { if (!e.repeat) xf.lift = false; if ((e.key === 'Enter' || e.key === ' ') && !e.repeat && hold(e)) { e.preventDefault(); start(hold(e)); } });
box.addEventListener('keyup', e => { if (e.key === 'Enter' || e.key === ' ') stop(); });
box.addEventListener('contextmenu', e => { if (hold(e)) e.preventDefault(); });
}
const TAPS = [-15, 0, 15, 30, 45]; let tapShow = false;
const SLIDERS = [['oMusic', 'music'], ['oFx', 'effects'], ['oAmb', 'amb']];
const CCN = { off: 'Off', key: 'Key sounds', all: 'All sounds' }, CCNOTE = { off: 'Sounds are not written out.',
key: "On the course, the sounds you can't see: where the ball went, the crowd, the cup, thunder.", all: 'On the course, every sound written out: the music, birds, wind and every strike too.' };
const HOLDKEY = 'links.hold.v1', HOLDNO = /[?&](holdopt|bigmeter)=0(?!\d)/.test(location.search), UPRIGHT = matchMedia('(orientation:portrait)');
const holdOff = () => { try { return LinksSave.store.getItem(HOLDKEY) === 'off'; } catch (e) { return false; } };
function opts() {
const s = $('oSound'); s.setAttribute('aria-pressed', String(prof.sound)); s.textContent = prof.sound ? 'On' : 'Off';
for (const [id, k] of SLIDERS) pipDraw(id, k);
const cc = $('oCC'); if (cc) { const k = CCN[prof.captions] ? prof.captions : 'off'; cc.textContent = CCN[k]; cc.setAttribute('aria-pressed', String(k !== 'off')); $('oCCNote').textContent = CCNOTE[k]; }
const m = motionOn(), mb = $('oMotion'); mb.setAttribute('aria-pressed', String(m)); mb.textContent = m ? 'On' : 'Off';
$('oMotionNote').textContent = prof.motion == null && reduceMq.matches ? 'Off because this device asks for reduced motion.' : m ? `Your golfer plays the ${ord(FLY.hole)} at ${NM.course(FLY.course)}, and the sea moves.` : `A still view of the ${ord(FLY.hole)} tee.`;
{ const on = SN.relaxedNow(), b = $('oRelax'), s = SN.load(), mid = !!(s && !s.done && s.at.d > 0) && !(SN.relaxQ() && SN.where(s).stop.id === 'q' && qShort(s)); b.setAttribute('aria-pressed', String(on)); b.textContent = on ? 'Relaxed' : 'Standard';
$('oRelaxNote').textContent = 'Relaxed: a wider strike window and softer nerves. Records made on it say so.' + (mid ? ' The event under way keeps the setting it started with.' : ''); }
{ const off = holdOff(), b = $('oHold'); b.setAttribute('aria-pressed', String(!off)); b.textContent = off ? 'Off' : 'On'; $('opHold').hidden = HOLDNO || !UPRIGHT.matches; }
{ const v = TAPS.includes(prof.tapLag) ? prof.tapLag : 0; $('oTap').textContent = (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v) + ' ms'; $('opTap').hidden = !(tapShow || v); }
const p = $('oPost'); p.setAttribute('aria-pressed', String(prof.post)); p.textContent = prof.post ? 'On' : 'Off';
p.closest('section').hidden = true;

$('oSaveNote').textContent = NOSTORE ? NOSTORE.set : SYNC.uid && LinksSave.slot === 1 ? 'Saved on this device. Signed cards are also kept with your account, so your results follow you to other devices.' : 'Your look, golfer, caddie, settings and cards are saved on this device.';
if (LOST && !NOSTORE) $('oSaveNote').textContent += ' A browser can clear them, so keep a copy: Move this career, in Careers, gives you its code.';
careersBox(); dangerBox(); if (cloudUI) cloudUI.draw();
}
const pipLv = k => clamp(Math.round(prof.vol[k] * 10), 0, 10);
function pipDraw(id, k) {
const el = $(id), n = pipLv(k); el.setAttribute('aria-valuenow', n); el.setAttribute('aria-valuetext', n ? n + ' of 10' : 'Muted');
[...el.children].forEach((p, i) => p.classList.toggle('on', i < n)); $(id + 'V').textContent = n + '/10';
}
function pipSet(id, k, n) { n = clamp(Math.round(n), 0, 10); if (n === pipLv(k)) return; prof.vol[k] = n / 10; saveProf(); mix(); pipDraw(id, k); sfx('ui_tick'); }
for (const [id, k] of SLIDERS) {
const el = $(id), at = e => { const r = el.getBoundingClientRect(); return e.clientX <= r.left ? 0 : Math.ceil((e.clientX - r.left) / r.width * 10); };
ownDrag(el); let dn = null;
el.addEventListener('pointerdown', e => { dn = { x: e.clientX, drag: e.pointerType !== 'touch' }; try { el.setPointerCapture(e.pointerId); } catch (x) { } if (dn.drag) pipSet(id, k, at(e)); });
el.addEventListener('pointermove', e => { if (!dn) return; if (!dn.drag && Math.abs(e.clientX - dn.x) > 6) dn.drag = true; if (dn.drag) pipSet(id, k, at(e)); });
el.addEventListener('pointerup', e => { if (dn) pipSet(id, k, at(e)); dn = null; });
el.addEventListener('pointercancel', () => { dn = null; });
el.addEventListener('keydown', e => {
const n = pipLv(k), j = { ArrowRight: n + 1, ArrowUp: n + 1, ArrowLeft: n - 1, ArrowDown: n - 1, Home: 0, End: 10 }[e.key];
if (j !== undefined) { e.preventDefault(); pipSet(id, k, j); }
});
el.closest('.pipr').addEventListener('click', e => { const b = e.target.closest('[data-pd]'); if (b) pipSet(id, k, pipLv(k) + +b.dataset.pd); });
}
$('oSound').onclick = () => { unlockAt = -1e9; $('bSound').click(); };
$('oCC').onclick = () => { prof.captions = { off: 'key', key: 'all', all: 'off' }[prof.captions] || 'key'; saveProf(); opts(); sfx(prof.captions !== 'off' ? 'ui_toggle_on' : 'ui_toggle_off'); };
$('oTap').onclick = () => { const i = TAPS.indexOf(TAPS.includes(prof.tapLag) ? prof.tapLag : 0); prof.tapLag = TAPS[(i + 1) % TAPS.length]; saveProf(); opts(); sfx('ui_toggle_on'); };
{ let n = 0, t = 0; $('hPlay').addEventListener('click', () => { const w = performance.now(); n = w - t < 600 ? n + 1 : 1; t = w; if (n >= 5) { tapShow = true; opts(); } }); }
$('oRelax').onclick = () => { const on = !SN.relaxedNow(); SN.setRelaxed(on); opts(); sfx(on ? 'ui_toggle_on' : 'ui_toggle_off'); };
$('oHold').onclick = () => { const off = !holdOff(); try { LinksSave.store.setItem(HOLDKEY, off ? 'off' : 'on'); } catch (e) { } opts(); sfx(off ? 'ui_toggle_off' : 'ui_toggle_on'); };
UPRIGHT.addEventListener('change', () => { if ($('opHold')) opts(); });
$('oMotion').onclick = () => { prof.motion = !motionOn(); saveProf(); SW.t0 = performance.now(); opts(); redraw(); sfx(prof.motion ? 'ui_toggle_on' : 'ui_toggle_off'); };
$('oPost').onclick = () => { prof.post = !prof.post; saveProf(); opts(); syncBoard(); sfx(prof.post ? 'ui_toggle_on' : 'ui_toggle_off'); };
{ let n = 0, t = 0, k = 0; $('hOpts').addEventListener('click', () => {
const now = Date.now(); n = now - t < 800 ? n + 1 : 1; t = now; if (n < 5) return; n = 0; let on;
try { on = localStorage.getItem('links.perf') !== '1'; if (on) localStorage.setItem('links.perf', '1'); else localStorage.removeItem('links.perf'); } catch (e) { return; }
sfx(on ? 'ui_toggle_on' : 'ui_toggle_off'); const h = $('hOpts'); h.textContent = on ? 'Settings · frame rate on' : 'Settings · frame rate off';
clearTimeout(k); k = setTimeout(() => { h.textContent = 'Settings'; }, 1600);
}); }
const dz = { sig: null, el: null, t: 0, done: null, doneT: 0 }, DZ_MS = 1500;
const DZ = {
cards: ['Erase cards and stats', () => `Every card, the one in progress and all your stats${SYNC.uid ? ', here and on your account' : ''}. Locker prizes go too.`, () => {
const ids = cards().map(r => r.id);
for (const k of Object.values(LR.KEY)) store.del(k);
store.set(PKEY, { v: 1, got: [], old: Date.now(), reset: Date.now() });
prof.gone = [...ids, ...prof.gone].slice(0, 300); prof.seen = []; saveProf();
prizePush();
if (SYNC.db && LinksSave.slot === 1) for (const rid of ids) SYNC.q = SYNC.q.then(() => SYNC.db.collection('data/users/' + SYNC.uid).doc(rid).delete()).catch(() => {});
owned = earned(); rs.open = null; hud(); opts(); syncBoard(); if (VIEWS[view].render) VIEWS[view].render(); }],
look: ['Erase golfer and settings', () => 'Your look, your golfer (ratings, traits, XP and coach), caddie and settings on this device. Your cards stay.', () => {
const keep = { gone: prof.gone, seen: prof.seen }; for (const k of Object.values(KEYS)) store.del(k); GW.reset(); GR = null; xp.busy = false; load(); Object.assign(prof, keep); saveProf(); l2.base = null; lk.undo = []; gCache.clear(); cadS = null; hud(); redraw(); opts(); mix(); if (VIEWS[view].render) VIEWS[view].render(); }],
seasons: ['Erase seasons and tour records', () => "The season under way, every past season, the tour players' records and your season goals. Your cards stay.", () => {
const c = LR.current(); if (seasonCard(c)) endCard(c); SN.reset(); se.stop = null; se.news = []; hud(); opts(); if (VIEWS[view].render) VIEWS[view].render(); }],
};
function dangerBox() {
const box = $('dzList'); if (!box || dz.el) return;
const row = (k, lab, note) => `<div class="dz"><button class="b hold${dz.done === k ? ' done' : ''}" type="button" data-dz="${k}" data-lab="${esc(lab)}"><span class="hl">${dz.done === k ? 'Erased' : esc(lab)}</span></button><small>${esc(note)}</small></div>`;
let h = Object.entries(DZ).map(([k, [lab, note]]) => row(k, lab, note())).join('');
for (let n = 1; n <= LinksSave.SLOTS; n++) { const s = CR.summary(n), k = 'car' + n; if (s.empty && dz.done !== k) continue;
h += row(k, dz.done === k ? dz.doneLab : `Erase Career ${n} · ${s.name}`, 'Its golfer, friend and rival, cards, seasons and settings. The other careers stay.'); }
if (h === dz.sig) return;
const at = box.contains(document.activeElement) ? document.activeElement.dataset.dz : null;
dz.sig = h; box.innerHTML = h;
if (at) { const f = box.querySelector(`[data-dz="${at}"]`) || box.querySelector('.hold'); if (f) f.focus(); }
}
function dzStart(b) {
if (dz.el || dz.done || !b) return;
dz.el = b; b.classList.add('on'); b.querySelector('.hl').textContent = 'Keep holding…'; sfx('ui_select');
dz.t = setTimeout(dzFire, DZ_MS);
}
function dzStop() {
if (!dz.el) return; clearTimeout(dz.t);
const b = dz.el; dz.el = null; b.classList.remove('on'); b.querySelector('.hl').textContent = b.dataset.lab;
}
function dzFire() {
const b = dz.el; if (!b) return; const k = b.dataset.dz; dz.el = null; dz.done = k; dz.doneLab = b.dataset.lab; sfx('ui_back');
if (DZ[k]) DZ[k][2]();
else { const n = +k.slice(3); LinksSave.wipe(n); if (n === LinksSave.slot) { b.classList.remove('on'); b.classList.add('done'); b.querySelector('.hl').textContent = 'Erased'; $('dzSay').textContent = 'Erased'; setTimeout(() => { LinksSave.wipe(n); try { history.replaceState(null, '', location.pathname + location.search); } catch (er) { } location.reload(); }, 600); return; } careersBox(); }
dangerBox(); $('dzSay').textContent = 'Erased';
clearTimeout(dz.doneT); dz.doneT = setTimeout(() => { dz.done = null; $('dzSay').textContent = ''; dangerBox(); }, 1200);
}
{ const box = $('dzList'), hold = e => e.target.closest && e.target.closest('.hold');
box.addEventListener('pointerdown', e => { if (e.button) return; dzStart(hold(e)); });
for (const ev of ['pointerup', 'pointercancel']) box.addEventListener(ev, dzStop);
box.addEventListener('pointermove', e => { if (!dz.el) return; const r = dz.el.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dzStop(); });
box.addEventListener('pointerout', e => { if (dz.el && hold(e) === dz.el && !dz.el.contains(e.relatedTarget)) dzStop(); });
box.addEventListener('keydown', e => { if (e.key !== ' ' && e.key !== 'Enter') return; if (!hold(e)) return; e.preventDefault(); if (!e.repeat) dzStart(hold(e)); });
box.addEventListener('keyup', e => { if (e.key === ' ' || e.key === 'Enter') { e.preventDefault(); dzStop(); } });
box.addEventListener('focusout', e => { if (e.target === dz.el) dzStop(); }); addEventListener('blur', dzStop);
box.addEventListener('click', e => { if (hold(e)) e.preventDefault(); });
box.addEventListener('contextmenu', e => { if (hold(e)) e.preventDefault(); });
}
const SYNC = { db: null, user: null, uid: null, prizes: null, boards: [], boardsIn: false, boardErr: null, names: {}, posted: null, canPost: null, q: Promise.resolve() };
const roundOk = r => r && typeof r === 'object' && typeof r.id === 'string' && /^[A-Za-z0-9_-]{2,40}$/.test(r.id) && typeof r.course === 'string' && Array.isArray(r.holes) && r.sum && Number.isFinite(r.sum.strokes);
async function syncStart() {
if (!window.__host || typeof window.__host.use !== 'function') return;
let db = null, user = null;
try { [db, user] = await Promise.all([window.__host.use('db'), window.__host.use('user')]); } catch (e) { return; }
if (!db || !user) return;
let uid = null; try { uid = await user.id(); } catch (e) { }
if (!uid) return;
Object.assign(SYNC, { db, user, uid });
try { const w = await user.can('data.write'); if (w === false) SYNC.canPost = false; } catch (e) { }
watchBoards(); opts();
if (LinksSave.slot !== 1) return;
const came = [];
try {
const snap = await db.collection('data/users/' + uid).limit(400).get(), here = new Map(cards().map(r => [r.id, r])), gone = new Set(prof.gone);
let added = 0; SYNC.remote = new Set();
for (const d of snap.docs) { const r = d.data(); SYNC.remote.add(d.id); if (roundOk(r) && !here.has(r.id) && !gone.has(r.id)) { here.set(r.id, r); came.push(r); added++; } }
if (added) { const list = [...here.values()].sort((a, b) => (b.finished || 0) - (a.finished || 0)).slice(0, 200); store.set(LR.KEY.rounds, list); }
} catch (e) { SYNC.remote = null; }
{
let remote = null, known = false;
try { const ps = await db.collection('data/users/' + uid).doc(PDOC).get(), x = ps && ps.exists ? ps.data() : null; remote = x && Array.isArray(x.got) ? x : null; known = !!remote || !(ps && ps.metadata && ps.metadata.fromCache); } catch (e) { }
prizeMerge(remote, came);
if (known) SYNC.prizes = remote ? JSON.stringify(prizeBody(remote)) : '';
const n = owned.size; owned = earned(); prizePush();
if (came.length || owned.size !== n) { hud(); if (VIEWS[view].render && view !== 'home') VIEWS[view].render(); }
}
syncPush();
}
function prizeMerge(remote, came) {
const rec = prizeRec(); if (!rec) return;
if (remote && (rec.reset || 0) > (remote.reset || 0)) remote = null;
const old = remote && Number.isFinite(remote.old) ? Math.min(rec.old, remote.old) : rec.old;
const got = prizeIds([...rec.got, ...(remote ? remote.got : []), ...oldPrizes(came.filter(r => (r.finished || r.updated || 0) < old))]);
if (got.length !== prizeIds(rec.got).length || old !== rec.old) store.set(PKEY, { ...rec, v: 1, got, old });
}
const prizeBody = rec => ({ v: 1, kind: 'prizes', got: prizeIds(rec.got).sort(), old: rec.old, ...(rec.reset ? { reset: rec.reset } : {}) });
function prizePush() {
let S; try { S = SYNC; } catch (e) { return; }
if (!S.db || LinksSave.slot !== 1 || S.prizes == null) return;
S.q = S.q.then(async () => {
const rec = prizeRec(); if (!rec || LinksSave.slot !== 1) return;
const body = prizeBody(rec), key = JSON.stringify(body);
if (key === S.prizes) return;
await S.db.collection('data/users/' + S.uid).doc(PDOC).set(body); S.prizes = key;
}).catch(() => {});
}
function syncPush() {
if (!SYNC.db || LinksSave.slot !== 1) return;
SYNC.q = SYNC.q.then(async () => {
if (!SYNC.remote) return;
for (const r of cards()) if (!SYNC.remote.has(r.id) && roundOk(r)) { try { await SYNC.db.collection('data/users/' + SYNC.uid).doc(r.id).set(JSON.parse(JSON.stringify(r))); SYNC.remote.add(r.id); } catch (e) { if (e && (e.code === 'invalid_argument' || e.code === 'quota_exceeded')) return; } }
}).catch(() => {});
syncBoard();
}
function boardBody() {
const best = {}, n = {};
for (const r of cards()) if (LR.full(r) && !r.relaxed && !r.test && onBoard(r.finished)) { n[r.course] = (n[r.course] || 0) + 1; if (!best[r.course] || r.sum.strokes < best[r.course].s) best[r.course] = { s: r.sum.strokes, p: r.sum.toPar, at: r.finished, day: r.day || '' }; }
return Object.keys(best).length ? { v: 1, golfer: fullName().slice(0, 24), best, rounds: n } : null;
}
function syncBoard() {
if (!SYNC.db || SYNC.canPost === false || LinksSave.slot !== 1) return;
SYNC.q = SYNC.q.then(async () => {
if (SYNC.posted === null) return;
const want = prof.post ? boardBody() : null, key = JSON.stringify(want);
if (key === SYNC.posted) return;
const ref = SYNC.db.doc('boards/' + SYNC.uid);
try {
if (want) await ref.set({ ...want, updated: Date.now() }); else if (SYNC.posted !== undefined) await ref.delete();
SYNC.posted = key;
} catch (e) { if (e && e.code === 'invalid_argument') { SYNC.canPost = false; if (view === 'results') results(); } }
}).catch(() => {});
}
const boardsNew = () => { if (RECORD2) r3Sync(); else if (view === 'results' && rs.tab === 'board') results(); };
function watchBoards() {
const t = setTimeout(() => { if (!SYNC.boardsIn) { SYNC.boardErr = 'slow'; boardsNew(); } }, 10000);
SYNC.unsub = SYNC.db.collection('boards').limit(500).onSnapshot(snap => {
SYNC.boards = (snap.docs || []).map(d => ({ id: d.id, ...((typeof d.data === 'function' ? d.data() : d.data) || {}) }));
const mine = SYNC.boards.find(b => b.id === SYNC.uid);
if (SYNC.posted === null) { const { updated, ...rest } = mine || {}; SYNC.posted = mine ? JSON.stringify({ v: rest.v, golfer: rest.golfer, best: rest.best, rounds: rest.rounds }) : undefined; syncBoard(); }
if (!(snap.metadata && snap.metadata.fromCache)) { SYNC.boardsIn = true; SYNC.boardErr = null; clearTimeout(t); }
const ids = SYNC.boards.map(b => b.id).filter(id => id !== SYNC.uid && !(id in SYNC.names));
if (REALNAME && ids.length) SYNC.user.profiles(ids).then(ps => { for (const id of ids) SYNC.names[id] = (ps && ps[id] && ps[id].name) || ''; boardsNew(); }).catch(() => {});
boardsNew();
}, e => { clearTimeout(t); SYNC.boardErr = (e && e.code) || 'unavailable'; SYNC.boardsIn = true; boardsNew(); });
}
growPay();
try {
if (localStorage.getItem(LinksSave.CLEARED)) {
$('cleared').hidden = false;
addEventListener('pointerdown', () => { try { localStorage.removeItem(LinksSave.CLEARED); } catch (e) { } }, { once: true, capture: true });
}
} catch (e) { }
if (NOSTORE) { $('noStore').textContent = NOSTORE.home; $('noStore').hidden = false; }
const cameBack = flashBack(), fromGround = groundBack();
const dayUp = !!(window.__today && window.__today.up), dayOn = dayUp && !cameBack && FAST && CAR.flash.done && (!GR || GR.pick) && !openCard();
const meetTwo = (cameBack === 'tee' || dayOn) && pairDue();
const leaving = !meetTwo && (cameBack === 'tee' || dayOn) && firstTee(true);
if (dayUp && !leaving) window.__today.off({ fade: meetTwo });
if (!leaving) document.documentElement.classList.remove('thru');
else setTimeout(() => document.documentElement.classList.remove('thru'), dayUp ? 20000 : 8000);
addEventListener('pageshow', e => { if (e.persisted) document.documentElement.classList.remove('thru'); });
const handNow = handCheck();
natSync(); opts();
if (!leaving && skillDue() && (!GR.pickSeen || ALIAS[fromHash()] === 'player' || fromHash() === 'player')) { pickHome(); pickOpen(); }
else show(cameBack === 'tee' ? 'home' : cameBack ? 'career' : fromGround || fromHash() || 'home', { quiet: true });
if (meetTwo) pairOpen({ quiet: true });
if (!HUD.n) hud();
if (view !== 'home' || WHO.on) CREW.on = true;
if (handNow) setTimeout(handOver, 700);
function growHome() {
if (!GR) return false;
const said = growNews();
if (xp.busy) setTimeout(() => xpCount(xp.from, GR.xp), 700);
if (said) { setTimeout(() => speak(said, true), 1200); return true; }
return false;
}
setTimeout(() => { say.up = true; }, 1100);
{
const fresh = [...owned].filter(u => !prof.seen.includes(u));
if (view === 'home' && !leaving && winLetter()) { setTimeout(() => { if (!winSay()) greet(false); }, 1200); if (xp.busy) setTimeout(() => xpCount(xp.from, GR.xp), 700); }
else if (fresh.length) {
const u = L.UNLOCKS.find(x => x.id === fresh[0]);
const more = GR && !prof.prizeWaits ? growNews() : null;
setTimeout(() => { speak(more || `You've won the ${u ? u.label.split(':')[0] : 'prize'}, ${first()}. It's hanging in your locker.`, true); if (!more) sfx('jng_achievement'); }, 1200);
if (more) prof.prizeWaits = true; else { delete prof.prizeWaits; prof.seen = [...owned]; }
saveProf();
if (xp.busy) setTimeout(() => xpCount(xp.from, GR.xp), 700);
} else if (!leaving && !growHome()) setTimeout(() => { if (!PICK.on) greet(false); }, 1200);
}
syncStart();
reduceMq.addEventListener('change', () => { opts(); redraw(); });
addEventListener('storage', e => { const k = LinksSave.name(e.key); if (k && k.startsWith('links.') && k !== GW.KEY) { owned = earned(); growPay(); hud(); growHome(); if (view !== 'home' && VIEWS[view].render) VIEWS[view].render(); } });
addEventListener('pageshow', e => { if (e.persisted) { owned = earned(); growPay(); hud(); growHome(); if (view !== 'home' && VIEWS[view].render) VIEWS[view].render(); syncPush(); } });
if (/[?&]saves=1(?!\d)/.test(location.search) && !leaving && (document.querySelector('link[rel="manifest"]') || window.__fireTest)) {
const add = f => new Promise((yes, no) => { const s = document.createElement('script'); s.src = VQ(f); s.onload = yes; s.onerror = no; document.head.append(s); });
const none = () => { cloudAsk = false; iconLine(); if (view === 'home') fitHome(); };
add('engine/fire.js').then(() => !window.LinksFire.ready ? none() : add('engine/cloud.js').then(() => add('savesheets.js')).then(() => {
window.LinksCloud.use(window.LinksFire); const note = $('oSaveNote'), box = document.createElement('div'); box.id = 'svBox'; note.closest('.op').replaceWith(box); box.append(note); note.hidden = true; const list = document.createElement('div'); box.append(list);
const said = () => $('say').hidden || $('sayTxt').textContent === $('sayFull').textContent;
cloudUI = window.LinksSaveSheets({ box: list, esc, sfx, sum: xferSum, reload: xferReload, card: firstCard, nostore: !!NOSTORE, redraw: () => { careersBox(); dangerBox(); }, drawn: () => { const e = $('carNote'); if (e) e.textContent = carNote(); },
bring: t => { opts(); if (!$('dOpts').open) $('dOpts').showModal(); xferOpen('bring', 0, true); const i = $('carX').querySelector('textarea'); if (i) { i.value = t; i.dispatchEvent(new Event('input', { bubbles: true })); } $('carX').scrollIntoView({ block: 'center' }); },
quiet: () => view === 'home' && !WHO.on && !PICK.on && !hand.on && !ASKB.on && !xp.busy && !making() && !skillDue() && said() && !document.querySelector('dialog[open]') && !document.documentElement.classList.contains('thru') });
$('lost').textContent = 'Get my career back'; $('lost').classList.add('sb'); if (ICON) $('oIconNote').textContent = ICON === 'android' ? 'To put Links Saga on your Home Screen, open your browser\u2019s menu and choose Add to Home screen.' : 'To put Links Saga on your Home Screen, tap Share, then Add to Home Screen. The icon keeps its own careers: type your save code there to bring yours.';
iconLine(); if (view === 'home') fitHome();
})).catch(none);
} else cloudAsk = false;
}
if (window.__paintUp) window.__paintUp();
if (window.__early) window.__early();
