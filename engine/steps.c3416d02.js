(function (W) {
'use strict';
const G = W.G = W.G || {}, T = s => (G.tapw ? G.tapw(s) : s);
function run(script, api, o = {}) {
const ctx = { api, rec: o.rec || {}, tries: 0, now: 0, since: 0, last: null };
const R = { script, i: -1, id: null, done: false, ctx };
const idx = id => script.findIndex(s => s.id === id);
R.go = to => {
const i = typeof to === 'number' ? to : idx(to);
if (i < 0 || i >= script.length) { R.done = true; R.id = null; R.i = -1; if (api.allow) api.allow({}); return; }
const s = script[i]; R.i = i; R.id = s.id; ctx.since = ctx.now;
if (api.allow) api.allow(s.allow || {});
if (s.card && api.card) api.card(s.card);
if (s.say && api.say) api.say(typeof s.say === 'function' ? s.say(ctx) : s.say);
if (api.chip) api.chip(s.chip || '', s);
if (s.enter) s.enter(ctx);
};
R.on = (ev, data, now) => {
if (R.done || R.i < 0) return null;
if (now != null) ctx.now = now;
const s = script[R.i]; let r = null;
if (s.on && s.on[ev]) r = s.on[ev](data || {}, ctx) || 'stay';
else if (s.until === ev) r = 'next';
if (r === 'next') R.go(s.next != null ? s.next : R.i + 1);
else if (r && r !== 'stay') R.go(r);
return r;
};
R.start = now => { ctx.now = now || 0; R.go(0); return R; };
return R;
}
const KIND = Object.freeze({ gold: 2, pureIn: 0.45, pureFrom: 3, top: 0.9, cup: 2, cupMin: 0.035, overswing: false, pass: 3, putts: 3, near: 1.5, far: 3, cup10: 3, cupMin10: 0.06 });
const band = (e, tries) => { const a = Math.abs(+e); return !(a <= 1) ? 'off' : a <= KIND.pureIn || tries >= KIND.pureFrom ? 'pure' : 'gold'; };
const AGAIN = ['Nearly. Let it swing. Again.', 'Not quite. Watch the ball, not the flag.', 'Closer. Same again, nice and easy.'];
const MISS = Object.freeze({ none: 'No tap that time. Tap when the needle reaches IMPACT.', early: 'Too soon. Let it come down, then tap.', late: 'A touch late. Tap as it reaches IMPACT.' });
const newRec = () => ({ v: 1, ms: 0, tries: 0, aim: { ms: 0, moves: 0 }, swings: [], putts: [] });
const DIVOT = 'Fix your divot and one more.';
const fix = (c, t) => { c.fixed = true; c.api.say(t); };
const FLASHBACK = [
{ id: 'open', card: 'Years ago.\nA summer evening at the municipal.', say: "Last hole before it's dark. Your turn.", until: 'tap',
enter: c => { c.t0 = c.now; } },
{ id: 'aim', say: 'See the flag? Point yourself at it.', chip: 'Drag the ring onto the green', allow: { aim: true },
enter: c => { c.aimT = c.now; if (c.api.offline) c.api.offline(); if (c.api.glow) c.api.glow(true); },
on: { aim: (d, c) => { c.rec.aim.moves = d.moves || c.rec.aim.moves + 1; if (!d.onGreen) return 'stay'; c.rec.aim.ms = Math.round(c.now - c.aimT); if (c.api.glow) c.api.glow(false); return 'next'; } } },
{ id: 'back', say: 'Nice and slow. All the way back.', chip: 'Hold until the needle reaches the top', allow: { back: true },
on: { back: (d, c) => { if (d.top >= KIND.top) return 'next'; c.api.say('Bit further. Let it wind up.'); if (c.api.chip) c.api.chip('Hold to the top mark'); return 'stay'; } } },
{ id: 'through', say: 'Now let it go. All the way through.', chip: 'Let go, then tap at the ball', allow: { back: true, through: true },
on: {
strike: (d, c) => {
c.tries++; c.last = band(d.e, c.tries);
c.rec.swings.push({ top: Math.round((+d.top || 0) * 100) / 100, tap: Math.round(+d.ms || 0), band: c.last });
if (c.last === 'pure') { c.rec.tries = c.tries - 1; if (c.api.wow) c.api.wow(); return 'flight'; }
return 'stay';
},
rest: (d, c) => {
c.api.say(c.last === 'gold' ? 'Good. Once more, and listen for it.' : AGAIN[(c.tries - 1) % AGAIN.length]);
if (c.api.retee) c.api.retee(); return 'stay';
},
} },
{ id: 'flight', allow: {}, on: { rest: (d, c) => { if (d.onGreen || d.holed) return d.holed ? 'in' : 'heard'; if (c.api.retee) c.api.retee(); c.api.say('What a strike. One more like that, at the flag.'); return 'through'; } } },
{ id: 'heard', say: "Hear that? That's the one you'll chase all your life.", allow: {}, until: 'tap', next: 'putt', on: { tap: (d, c) => { if (c.fixed) return 'next'; fix(c, 'Now. ' + DIVOT); return 'stay'; } } },
{ id: 'putt', say: "Now roll it in. Don't hit it. Roll it.", chip: 'Pull back to the mark, then let go', allow: { putt: true },
on: { rest: (d, c) => {
c.rec.putts.push({ pace: Math.round((+d.pace || 0) * 100) / 100, holed: !!d.holed });
if (d.holed) return 'next';
c.api.say(d.pace < 0 ? 'Give it a chance. Again.' : 'Softer. It wants to go in.'); if (c.api.reputt) c.api.reputt(); return 'stay';
} } },
{ id: 'in', say: 'In it goes.', allow: {}, until: 'tap', enter: c => { c.in2 = false; if (c.api.clap) c.api.clap(); },
on: { tap: (d, c) => { if (!c.fixed) { fix(c, DIVOT); return 'stay'; } if (c.in2) return 'next'; c.in2 = true; c.api.say('Same again tomorrow?'); return 'stay'; } } },
{ id: 'today', card: 'Today.', allow: {}, enter: c => { c.rec.ms = Math.round(c.now - (c.t0 || 0)); if (c.api.finish) c.api.finish(c.rec); } },
];
const GIVEN = "That's good. Pick it up.";
const WHERE = 'Forget any of it? How to play, in Settings.';
const sw1 = (c, top, tap, band) => c.rec.swings.push({ top: Math.round((+top || 0) * 100) / 100, tap: Math.round(+tap || 0), band });
const FIRST = [
{ id: 'open', card: 'Years ago.\nA summer evening at the municipal.', say: "Last hole before it's dark. Your turn.", chip: 'Tap to play', until: 'tap',
enter: c => { c.t0 = c.now; } },
{ id: 'aim', say: 'See the flag? Point yourself at it.', chip: 'Drag the ring onto the green', allow: { aim: true },
enter: c => { c.aimT = c.now; if (c.api.offline) c.api.offline(); if (c.api.glow) c.api.glow(true); },
on: { aim: (d, c) => { c.rec.aim.moves = d.moves || c.rec.aim.moves + 1; if (!d.onGreen) return 'stay'; c.rec.aim.ms = Math.round(c.now - c.aimT); if (c.api.glow) c.api.glow(false); if (c.api.home) c.api.home(); return 'next'; } } },
{ id: 'through', say: 'Nice and slow. All the way back.', chip: 'Hold. Let go at the mark. Tap at the ball.', allow: { back: true, through: true },
enter: c => { c.struck = false; },
on: {
strike: (d, c) => {
c.tries++; c.struck = true; c.top = +d.top || 0; c.e = +d.e || 0; c.none = !!d.noTap; c.last = band(d.e, c.tries); sw1(c, d.top, d.ms, c.last);
if (c.last === 'pure' && c.top >= KIND.top) { c.rec.tries = c.tries - 1; if (c.api.wow) c.api.wow(); return 'flight'; }
return 'stay';
},
rest: (d, c) => {
const noTap = !c.struck || !!c.none; c.none = false;
if (!c.struck) { c.tries++; c.last = 'off'; c.top = 1; c.e = 0; sw1(c, 0, 0, 'none'); }
c.struck = false;
if (d.holed) return 'in';
if (d.onGreen) { c.rec.tries = c.tries - 1; if (c.api.clap) c.api.clap(); return 'divot'; }
if (c.tries >= KIND.pass) { c.rec.tries = c.tries; return 'divot'; }
c.api.say(noTap ? MISS.none : c.top < KIND.top ? 'Bit further. Let it wind up.' : c.last === 'gold' || c.last === 'pure' ? 'Good. Once more, and listen for it.' : c.e < 0 ? MISS.early : c.e > 0 ? MISS.late : AGAIN[(c.tries - 1) % AGAIN.length]);
if (c.api.retee) c.api.retee(); return 'stay';
},
} },
{ id: 'flight', allow: {}, on: { rest: (d, c) => {
c.struck = false;
if (d.holed) return 'in'; if (d.onGreen) return 'heard';
if (c.tries >= KIND.pass) return 'divot';
if (c.api.retee) c.api.retee(); c.api.say('What a strike. One more like that, at the flag.'); return 'through';
} } },
{ id: 'heard', say: "Hear that? That's the one you'll chase all your life.", allow: {}, until: 'tap', next: 'putt', on: { tap: (d, c) => { if (c.fixed) return 'next'; fix(c, 'Now. ' + DIVOT); return 'stay'; } } },
{ id: 'divot', say: 'Now. ' + DIVOT, allow: {}, until: 'tap', next: 'putt', enter: c => { c.fixed = true; } },
{ id: 'putt', say: "Now roll it in. Don't hit it. Roll it.", chip: 'Hold. Let go in the green band.', allow: { putt: true },
enter: c => { c.putts = 0; if (c.api.near) c.api.near(); },
on: { rest: (d, c) => {
c.rec.putts.push({ pace: Math.round((+d.pace || 0) * 100) / 100, holed: !!d.holed });
if (d.holed) return 'in';
if (++c.putts >= KIND.putts) return 'given';
c.api.say(d.pace < 0 ? 'Give it a chance. Again.' : 'Softer. It wants to go in.'); if (c.api.reputt) c.api.reputt(); return 'stay';
} } },
{ id: 'in', say: 'In it goes.', allow: {}, until: 'tap', next: 'today', enter: c => { c.in2 = false; if (c.api.clap) c.api.clap(); },
on: { tap: (d, c) => { if (!c.fixed) { fix(c, DIVOT); return 'stay'; } if (c.in2) return 'next'; c.in2 = true; c.api.say('Same again tomorrow?'); if (c.api.chip) c.api.chip(WHERE); return 'stay'; } } },
{ id: 'given', say: GIVEN, allow: {}, until: 'tap', next: 'today', enter: c => { c.in2 = false; },
on: { tap: (d, c) => { if (c.in2) return 'next'; c.in2 = true; c.api.say('Same again tomorrow?'); if (c.api.chip) c.api.chip(WHERE); return 'stay'; } } },
{ id: 'today', card: 'Today.', allow: {}, enter: c => { c.rec.ms = Math.round(c.now - (c.t0 || 0)); if (c.api.finish) c.api.finish(c.rec); } },
];
const LESSONS = [
{ id: 'ring', key: 'The ring is where it lands', line: "Aim where it lands. The run's my job.",
windy: "Aim where it lands. Watch the wind.", when: x => x.tee && x.first },
{ id: 'wind', key: 'Aim off: more gold arrows, more wind', line: "Check the wind. It'll move this one.", when: x => !x.putter && x.wind > 8 },
{ id: 'rough', key: 'Rough: more club', line: 'Take one more club. Long grass grabs.', when: x => x.lie === 'rough' && x.full !== false },
{ id: 'sand', key: 'Sand: just get out', line: 'Out first. Close is a luxury.', when: x => x.lie === 'sand' },
{ id: 'layup', key: 'Lay up short of trouble', line: "Lay up short. Wedge it from there.", when: x => x.tee && x.hazard },
{ id: 'shape', key: 'Shape it around the corner', line: 'Start at the edge. Let it come back.', when: x => !!x.bend,
say: x => !x.edge ? null : x.tee ? { line: `${x.bend === 'draw' ? 'Draw' : 'Fade'} it in from the ${x.edge} edge.` }
: { key: 'Shape it around the tree', line: `Big ${x.bend}, around the ${x.edge} of the tree.` } },
{ id: 'lag', key: 'Long putts: pace first', line: 'Make the next putt a boring one.', when: x => x.putter && x.puttFt > 30 },
{ id: 'pace', key: 'Die it at the hole', line: 'Let it die at the hole.', when: x => x.putter && x.puttFt >= 10 && x.puttFt <= 30 },
{ id: 'shortside', key: 'The short side is the hard side', line: "Miss where there's green to play with.", when: x => x.shortSide },
{ id: 'breathe', key: 'Nerves: breathe', line: "Breathe out. Same swing as ever.", when: x => x.state === 'uneasy' || x.state === 'rattled' },
];
const lesson = (x, taught) => { const l = LESSONS.find(l => !(taught || []).includes(l.id) && l.when(x || {})) || null, y = l && l.say && l.say(x || {}); return y ? Object.assign({}, l, y) : l && l.windy && x && x.wind >= 5 ? Object.assign({}, l, { line: l.windy }) : l; };
const GROUND = Object.freeze({
course: 'municipal', hole: 2,
arrive: "Six shots, one of each. Nobody's keeping score. Not even me.",
leave: "That's all of it. The Qualifier's the same six shots, with strangers watching.",
stations: Object.freeze([
{ n: 1, id: 'tee', name: 'Tee shot', at: [88, 423], to: [113, 206], tee: true, want: 'fairway',
say: 'Point at the fairway. Wind it all the way up, let go, and meet the ball.',
hit: 'The fairway is the wide green bit. Start there.',
dry: 'Found the rough. It was there to be found. Again, or walk on?' },
{ n: 2, id: 'approach', name: 'Approach', at: [112, 204], to: 'pin', want: 'green',
say: "A hundred yards isn't a full swing. Stop short of the top and trust it.",
hit: "I've carried this bag since it was taller than you. It hasn't got any lighter.",
dry: 'That one had somewhere else to be. Again, or walk on?' },
{ n: 3, id: 'bunker', name: 'Bunker', at: [112, 126], to: 'pin', want: 'green',
say: 'Hit the sand, not the ball. Swing fuller than feels right and let the sand carry it.',
hit: "Rake's over there. Only club in the park nobody's ever stolen.",
dry: 'The sand is still there. So is the ball. Go again or walk on. No shame either way.' },
{ n: 4, id: 'chip', name: 'Chip', at: [89, 133], to: 'pin', want: 'ft', ft: 10,
say: 'Small swing, firm finish. Land it a third of the way and let it run.',
hit: "A chip's just a putt that got ideas. Keep it humble.",
dry: "It went past like it didn't know us. Again, or walk on?" },
{ n: 5, id: 'putt', name: 'Putt', at: [88.2, 116.2], to: 'pin', want: 'ft', ft: 3,
say: 'Pace before line. Back just far enough, let it go, and watch it die at the hole.',
hit: "Twenty feet. I've seen grown adults cry over less. Mostly me.",
dry: 'The hole waved as you went by. Again, or walk on?' },
{ n: 6, id: 'trees', name: 'Out of the trees', at: [89.6, 237.7], to: [112, 238], club: '7 Iron', low: true, want: 'fairway',
say: 'Under the branches. Aim sideways at the fairway, half swing, keep it low.',
hit: "This maple's older than me. It's caught more balls than I've ever sold.",
dry: 'The maple kept that one. It keeps most. Again, or walk on?' },
]),
l2: Object.freeze({
name: 'Shape and height', id: 'l2',
offer: "Two rounds in. Want to learn to bend it? Skip it if you like. I won't sulk.",
leave: "That's shapes. The lines show while you hold the swing now.",
tree: [90.8, 236],
stations: Object.freeze([
{ n: 21, id: 'draw', name: 'Draw it home', at: [112, 258], to: 'pin', club: '9 Iron', shape: 1, want: 'line',
say: 'Aim at the flag. It starts right and comes home. Watch it turn.', sayL: 'Aim at the flag. It starts left and comes home. Watch it turn.',
hit: "Out and back. That's a draw.",
dry: 'Wandered off. Draws come home if you time them. Again, or walk on?' },
{ n: 22, id: 'fade', name: 'Fade', at: [112, 258], to: 'pin', club: '9 Iron', shape: -1, want: 'line', nums: true,
say: 'Other side. Plain fade first. Watch where it stops.',
hit: T('Now tap Fade again. Big fade: about twice the bend.'),
dry: 'Wandered off. Fades come home if you time them. Again, or walk on?' },
{ n: 27, id: 'bigfade', name: 'Big fade', at: [112, 258], to: 'pin', club: '9 Iron', shape: -1, big: true, want: 'line', nums: true, vs: { n: 22, a: 'Fade', b: 'Big fade' },
say: 'Same flag, big fade this time. Watch the carry.',
plain: T("That's the plain one. Tap Fade again for the big fade."),
hit: 'Twice the bend. Lands soft, stops short.', hit2: 'Twice the bend. Time it right and it lands soft too.',
dry: 'Big bend, big miss. Time it and it comes home. Again, or walk on?' },
{ n: 23, id: 'punch', name: 'Punch under the maple', at: [95, 242.5], to: 'pin', club: '9 Iron', type: 1, want: 'clear',
say: 'Step in closer, under the branches. Punch it. Stays down, runs on.',
dry: "Up in the leaves. They'll give it back in the fall. Again, or walk on?" },
{ n: 24, id: 'red', name: 'The red line', at: [94.8, 257], to: 'pin', club: '9 Iron', aim: [90.8, 236], want: 'cream',
say: "Straight at the trunk. See it go red? That's the tree saying no.",
dry: "The line warned you. I'd have warned you too, for less. Again, or walk on?" },
{ n: 25, id: 'pitch', name: 'Pitch over the maple', at: [94.8, 257], to: 'pin', club: '9 Iron', type: 2, want: 'clear',
say: "From back here, under won't do. Up and over, lands soft.",
dry: 'The maple says no. Maples usually do. Again, or walk on?' },
{ n: 26, id: 'timing', name: 'Early and late', at: [98, 264], to: 'pin', club: '9 Iron', shape: 1, fan: true, want: 'any',
say: 'Dots are early, dashes late. Swing, then look where it went.',
read: { early: "Early. More turn. On a big draw, that's a hook. That's the miss.", late: 'Late. Pushed it, and it held straight. A block.', gold: 'Gold. On the line. Do that forever.' } },
]),
}),
});
const groundHit = (s, d) => !!s && !!d && (s.want === 'any' ? true : s.want === 'line' ? !!(d.line && (!s.big || d.big)) : s.want === 'clear' ? !!(d.clear || d.holed) : s.want === 'cream' ? !d.red : s.want === 'fairway' ? !!d.fair : s.want === 'green' ? !!(d.green || d.holed) : s.want === 'round' ? !!(d.round || d.holed) : !!d.holed || +d.ft <= s.ft);
const groundList = st => { if (String(st || '')[0] === 'L') return GROUND.l2.stations.slice(); const l = String(st || '').replace(/[^1-6]/g, '').split('').map(Number).filter((n, i, a) => a.indexOf(n) === i); return (l.length ? l : [1, 2, 3, 4, 5, 6]).map(n => GROUND.stations[n - 1]); };
G.Steps = { MISS, run, KIND, band, FLASHBACK, FIRST, newRec, LESSONS, lesson, GROUND, groundHit, groundList };
})(typeof window !== 'undefined' ? window : globalThis);
