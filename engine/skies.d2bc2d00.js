(function () {
const G = window.G || (window.G = {});
const WET = ' It won\'t run like it does, and the greens are slow.', SHORT = '' , LULL = ' It comes and goes, so hit in a lull.';
const CLEARS = { name: 'After rain', gallery: 'fair', line: ' Still wet out here. It won\'t run much, and the greens are slow.', dim: 0, fog: 0, rain: 0, sun: true, ebb: false, thunder: false, dark: null, haze: null, soak: 1 };
const PLAIN = w => ({ plain: true, w });
const mist = (where, line, k) => ({ when: 'am', name: 'Morning mist', line, grade: { sat: 0.95, con: 0.97, bri: 1.02, tint: '#ffe9c4', tintA: 0.1 },
cloud: { veil: where, lo: where === 'trees' ? 0.1 : 0.2, hi: where === 'trees' ? 0.5 : 0.62, rgb: [236, 236, 226], k },
turn: { odds: 1, at: [0.17, 0.26], to: { name: 'Clear', line: '', cloud: null, haze: null, grade: { sat: 1.04, con: 1.02, bri: 1.02 } } } });
const FOGL = { dim: 0.1, fog: 0, sun: true, glow: 1.5, grade: { sat: 1.02, con: 1.04, bri: 1.03, tint: '#ffb870', tintA: 0.26 }, haze: { rgb: [226, 237, 250], a: 0.26, to: 0.36 }, low: { rgb: [255, 176, 96], a: 0.2 } };
const fogs = (am, pm, where, k, more, thin, late) => { const c = { veil: 'low', lo: 0.3, hi: 0.62, rgb: [232, 241, 252], k, ...more }, damp = '' ;
return [{ ...FOGL, when: 'am', name: am, line: where + damp, cloud: c, turn: { odds: 1, at: [0.22, 0.36], to: { line: ' It\'s thinning, but the air\'s still damp.' + damp, cloud: { ...c, lo: 0.4, hi: 0.82, k: k * 0.85, ...thin }, haze: null } } },
{ ...FOGL, when: 'pm', name: pm, line: where + damp, cloud: { ...c, lo: 0.32, hi: 0.78, ...late } }]; };
const LOOKS = {
kahiko: {
clear: [{ name: 'Clear', line: '', grade: { sat: 1.08, con: 1.04, bri: 1.17, tint: '#fff2c8', tintA: 0.08 }, glow: 1.4, cloud: { lo: 0.58, hi: 0.68, rgb: [70, 90, 150], k: 0.14 } },
{ name: 'Broken cloud', line: '', grade: { sat: 1.08, con: 1.06, bri: 1.15, tint: '#fff2c8', tintA: 0.06 }, glow: 1.4, cloud: { lo: 0.54, hi: 0.61, rgb: [58, 74, 128], k: 0.32 } }],
overcast: { name: 'Ridge cloud', line: ' The cloud\'s sitting on the ridge.' + SHORT, dim: 0.4, sun: false, grade: { sat: 0.86, con: 1.17, bri: 0.9, tint: '#b4c4d2', tintA: 0.12 },
cloud: { lo: 0.3, hi: 0.7, rgb: [66, 80, 118], k: 0.24 }, haze: { rgb: [206, 218, 222], a: 0.36, to: 0.34 } },
rain: {
name: 'Sun shower', line: ' It\'s only a passing shower, but the ground\'s wet.' + WET,
dim: 0.06, fog: 0, rain: 0.62, sun: true, ebb: true,
grade: { sat: 1.08, con: 1.16, bri: 0.98, tint: '#ffc860', tintA: 0.28 }, glow: 1.15, low: { rgb: [255, 196, 96], a: 0.2 },
cloud: { lo: 0.52, hi: 0.62, rgb: [66, 62, 104], k: 0.34 },
drop: { rgb: [255, 240, 190], a: 1.5, n: 1, len: 1.7 },
turn: { odds: 0.6, at: [0.2, 0.5], to: { ...CLEARS, low: null, grade: { sat: 1.12, con: 1.05, bri: 1.12, tint: '#ffe6b0', tintA: 0.1 } } },
},
gale: { name: 'Strong trades', line: ' The trades are up today.' + LULL, dim: 0.2, sun: true, grade: { sat: 0.96, con: 1.12, bri: 1.0, tint: '#a8d4ee', tintA: 0.26 }, cloud: { lo: 0.43, hi: 0.51, rgb: [44, 62, 112], k: 0.42, run: 5 }, bits: { rgb: [[236, 246, 248], [214, 232, 238], [150, 190, 84]], n: 70, a: 0.85 } },
},
saltmarsh: {
still: [{ ...mist('low', ' There\'s mist about. It\'ll burn off.', 0), grade: { sat: 0.97, con: 0.98, bri: 1.03, tint: '#ffdca0', tintA: 0.16 }, glow: 1.3, haze: { rgb: [232, 238, 240], a: 0.3, to: 0.34 },
cloud: { veil: 'low', lo: 0.28, hi: 0.6, rgb: [240, 242, 238], k: 0.46, rough: 0.24, dip: 0.3, edge: 5 } }, { ...PLAIN(1), when: 'pm' }],
clear: [PLAIN(1), { when: 'pm', name: 'Tall cloud', line: '', thunder: true, grade: { sat: 1.04, con: 1.06, bri: 1.03, tint: '#ffd9a0', tintA: 0.08 }, glow: 1.3, cloud: { lo: 0.49, hi: 0.57, rgb: [54, 62, 112], k: 0.42 } }],
overcast: {
name: 'Storm light', line: ' There\'s a storm a long way off, and it\'s staying there.' + SHORT,
dim: 0.16, fog: 0, rain: 0, sun: true, thunder: true,
grade: { sat: 0.98, con: 1.12, bri: 1.05, tint: '#ffa24a', tintA: 0.34 }, glow: 1.7,
cloud: { lo: 0.5, hi: 0.62, rgb: [54, 60, 92], k: 0.24 },
dark: { rgb: [108, 96, 205], a: 0.72, to: 0.5, lane: 0.25 }, low: { rgb: [255, 146, 48], a: 0.27 },
},
haar: fogs('Fog', 'Fog', ' There\'s fog off the lakes.', 0.86),
rain: { name: 'Warm rain', line: ' It\'s heavy, but it\'s warm.' + WET, dim: 0.5, fog: 0.14, thunder: true, grade: { sat: 1.38, con: 1.06, bri: 1.05, tint: '#ffd08a', tintA: 0.16 }, drop: { rgb: [236, 240, 236], a: 1.05, n: 1.3, len: 1.4 } },
gale: { name: 'Hard wind', line: ' It\'s bending the palms.' + LULL, dim: 0.18, grade: { sat: 1.04, con: 1.04, bri: 1.02 }, bits: { rgb: [[196, 176, 104], [130, 156, 78], [224, 206, 150]], n: 40, a: 0.9 } },
},
redgum: {
still: [{ when: 'pm', name: 'Still heat', line: '', heat: 1, grade: { sat: 0.95, con: 0.99, bri: 1.05, tint: '#ffe0a8', tintA: 0.12 }, haze: { rgb: [246, 226, 188], a: 0.26, to: 0.36 } }, { ...PLAIN(1), when: 'am' }],
clear: [PLAIN(0.8), { name: 'Hot wind', line: ' It\'s a hot wind, with dust in it.', heat: 1.2, grade: { sat: 0.93, con: 1, bri: 1.06, tint: '#ffcf8e', tintA: 0.2 }, glow: 1.3, haze: { rgb: [240, 208, 158], a: 0.4, to: 0.42 }, bits: { rgb: [[232, 196, 138], [214, 160, 104]], n: 16, a: 0.6 },
turn: { odds: 0.5, at: [0.45, 0.7], to: { name: 'Cool change', line: ' There\'s the cool change: dark cloud, no rain in it.', heat: 0, haze: null, sun: true, grade: { sat: 1, con: 1.08, bri: 1.02, tint: '#b8c8e8', tintA: 0.12 }, dark: { rgb: [92, 104, 150], a: 0.66, to: 0.4, lane: 0.25 } } } }],
overcast: { name: 'Cool change', line: ' The cool change is in, under that line of cloud.' + SHORT, dim: 0.26, sun: true, grade: { sat: 1.06, con: 1.1, bri: 1.03, tint: '#c4cfe6', tintA: 0.1 }, cloud: { lo: 0.44, hi: 0.6, rgb: [70, 78, 112], k: 0.28 }, dark: { rgb: [88, 100, 146], a: 0.72, to: 0.42, lane: 0.25 } },
rain: { name: 'Cold front', line: ' The front\'s brought the rain with it.' + WET, dim: 0.58, fog: 0.12, grade: { sat: 1.14, con: 1.08, bri: 1.04 }, drop: { rgb: [226, 234, 246], a: 1, n: 1, len: 1.3 }, dark: { rgb: [120, 130, 168], a: 0.5, to: 0.36, lane: 0.25 } },
gale: { name: 'Dust wind', line: ' There\'s dust blowing.' + LULL, dim: 0.1, grade: { sat: 0.94, con: 1.02, bri: 1.04, tint: '#f0b070', tintA: 0.22 }, cloud: { veil: true, lo: 0.43, hi: 0.72, rgb: [244, 194, 136], k: 0.46, run: 4 }, haze: { rgb: [226, 180, 128], a: 0.4, to: 0.4 }, bits: { rgb: [[250, 212, 158], [255, 232, 190], [186, 116, 68]], n: 120, a: 0.6, len: 7 } },
},
saguarowash: {
still: [{ when: 'am', name: 'Crisp dawn', line: '', grade: { sat: 1.08, con: 1.07, bri: 1.03, tint: '#ffd6b8', tintA: 0.1 }, glow: 1.3 }, { when: 'pm', name: 'Still heat', line: '', heat: 1.2, grade: { sat: 0.95, con: 1, bri: 1.05, tint: '#ffe2b4', tintA: 0.12 }, haze: { rgb: [250, 230, 200], a: 0.28, to: 0.36 } }],
clear: [PLAIN(1), { when: 'pm', name: 'Desert heat', line: '', heat: 1.2, grade: { sat: 0.96, con: 1, bri: 1.05, tint: '#ffe0ac', tintA: 0.12 }, haze: { rgb: [250, 228, 194], a: 0.26, to: 0.34 } }],
overcast: { name: 'High cloud', line: ' It\'s only high, thin cloud.' + SHORT, dim: 0.24, sun: true, grade: { sat: 1.04, con: 1.02, bri: 1.03, tint: '#f2dcd8', tintA: 0.1 }, cloud: { lo: 0.3, hi: 0.72, rgb: [112, 104, 132], k: 0.24 } },
rain: { name: 'Desert shower', line: ' It doesn\'t rain here often. Look how bright it is behind.' + WET, dim: 0.36, fog: 0, rain: 0.8, sun: true, thunder: true, grade: { sat: 1.12, con: 1.1, bri: 1.03, tint: '#ffbe84', tintA: 0.14 }, cloud: { lo: 0.36, hi: 0.6, rgb: [62, 58, 104], k: 0.42 }, haze: { rgb: [255, 214, 150], a: 0.46, to: 0.2 }, low: { rgb: [255, 170, 90], a: 0.12 }, drop: { rgb: [255, 238, 214], a: 1, n: 0.9, len: 1.5 },
turn: { odds: 0.7, at: [0.2, 0.5], to: { ...CLEARS, low: null, cloud: null, grade: { sat: 1.12, con: 1.07, bri: 1.04, tint: '#ffdcb0', tintA: 0.1 } } } },
gale: { name: 'Blowing dust', line: ' There\'s dust on the wind.' + LULL, dim: 0.08, grade: { sat: 0.94, con: 1.02, bri: 1.04, tint: '#f2c08a', tintA: 0.2 }, cloud: { veil: true, lo: 0.42, hi: 0.7, rgb: [255, 230, 190], k: 0.5, run: 4 }, haze: { rgb: [236, 202, 156], a: 0.42, to: 0.4 }, bits: { rgb: [[255, 236, 204], [255, 246, 226], [196, 140, 92]], n: 120, a: 0.6, len: 7 } },
},
piedmont: {
still: [{ ...mist('trees', ' There\'s mist in the pines. It\'ll lift.', 0.56), name: 'Quiet morning' }, { ...PLAIN(1), when: 'pm' }],
clear: [PLAIN(0.7), { name: 'Spring breeze', line: '', grade: { sat: 1.04, con: 1.01, bri: 1.03, tint: '#ffe6d2', tintA: 0.08 }, bits: { rgb: [[255, 226, 236], [250, 176, 204], [255, 246, 240]], n: 26, a: 0.95, leaf: 1 } }],
overcast: [{ when: 'am', w: 1, name: 'Pine mist', line: ' There\'s mist standing in the pines.' + SHORT, dim: 0.34, grade: { sat: 1.06, con: 1.02, bri: 1.03 }, cloud: { veil: 'trees', lo: 0.1, hi: 0.5, rgb: [220, 226, 226], k: 0.6 } }, { when: 'pm', name: 'Soft cloud', line: SHORT, dim: 0.34, grade: { sat: 1.1, con: 1.03, bri: 1.04 } }],
haar: fogs('Morning mist', 'Low mist', ' There\'s mist all through the pines.', 0.76, { rough: 0.18, dip: 0.26, lo: 0.29, hi: 0.63 }, { lo: 0.32, hi: 0.68, k: 0.7 }, { lo: 0.3, hi: 0.65 }),
rain: { name: 'Spring shower', line: ' It\'s only soft rain, but the ground\'s wet.' + WET, dim: 0.42, fog: 0.12, rain: 0.7, ebb: true, grade: { sat: 1.18, con: 1.05, bri: 1.05 }, drop: { rgb: [236, 242, 244], a: 0.85, n: 1.1, len: 0.8 },
turn: { odds: 0.6, at: [0.25, 0.6], to: { ...CLEARS, name: 'Washed clear', grade: { sat: 1.14, con: 1.06, bri: 1.05, tint: '#fff0d2', tintA: 0.06 }, glow: 1.3 } } },
gale: { name: 'Hard wind', line: ' It\'s roaring in the pines.' + LULL, dim: 0.16, grade: { sat: 1.05, con: 1.03, bri: 1.03 }, bits: { rgb: [[255, 226, 236], [190, 140, 88], [250, 176, 204]], n: 40, a: 0.9, leaf: 1 } },
},
sandpine: {
still: { name: 'Summer haze', line: '', grade: { sat: 0.95, con: 0.97, bri: 1.04, tint: '#ffe8bc', tintA: 0.14 }, glow: 1.2, haze: { rgb: [246, 236, 206], a: 0.27, to: 0.4 } },
clear: [PLAIN(1), { name: 'Summer haze', line: '', grade: { sat: 0.96, con: 0.98, bri: 1.04, tint: '#ffe8bc', tintA: 0.12 }, glow: 1.2, haze: { rgb: [246, 236, 206], a: 0.23, to: 0.38 } }],
overcast: { name: 'Storm building', line: ' It\'s building, but it won\'t reach us.' + SHORT, dim: 0.2, sun: true, thunder: true, grade: { sat: 1, con: 1.1, bri: 1.03, tint: '#f2c890', tintA: 0.2 }, glow: 1.3, cloud: { lo: 0.46, hi: 0.6, rgb: [76, 76, 88], k: 0.28 }, dark: { rgb: [120, 122, 140], a: 0.76, to: 0.46, lane: 0.25 }, low: { rgb: [255, 196, 110], a: 0.12 } },
rain: { name: 'Summer storm', line: ' That\'s summer rain: hard, and soon over.' + WET, dim: 0.52, fog: 0.1, thunder: true, grade: { sat: 1.14, con: 1.08, bri: 1.04, tint: '#ffd9a0', tintA: 0.12 }, drop: { rgb: [238, 240, 240], a: 1.05, n: 1.2, len: 1.4 },
turn: { odds: 0.75, at: [0.2, 0.55], to: { ...CLEARS, name: 'Gold after rain', grade: { sat: 1.06, con: 1.07, bri: 1.05, tint: '#ffc06a', tintA: 0.26 }, glow: 1.6, low: { rgb: [255, 176, 80], a: 0.2 } } } },
gale: { name: 'Blowing sand', line: ' It\'s lifting the sand.' + LULL, dim: 0.14, grade: { sat: 1, con: 1.03, bri: 1.03, tint: '#ffe0b0', tintA: 0.1 }, cloud: { veil: true, lo: 0.44, hi: 0.74, rgb: [250, 222, 170], k: 0.46, run: 4 }, haze: { rgb: [232, 212, 172], a: 0.36, to: 0.36 }, bits: { rgb: [[240, 222, 184], [214, 186, 136], [255, 240, 206]], n: 120, a: 0.6, len: 7 } },
},
'whinmouth': {
overcast: { name: 'Overcast', line: '', dim: 0.48, grade: { sat: 1.35, con: 1.05, bri: 1.03 } },
haar: { name: 'Haar', line: '', dim: 0.4, fog: 0.85, grade: { sat: 1.38, con: 1.1, bri: 1.0 } },
rain: { name: 'Squall', line: ' It\'s a squall off the sea.' + WET, ebb: true, dim: 0.54, grade: { sat: 1.46, con: 1.07, bri: 1.04 }, drop: { rgb: [226, 234, 246], a: 1, n: 1.2, len: 1.5 } },
gale: { name: 'Gale', line: '', dim: 0.22, grade: { sat: 1.35, con: 1.04, bri: 1.02 } },
},
'coastal': {
overcast: { name: 'Overcast', line: '', dim: 0.54, grade: { sat: 1.04, con: 1.05, bri: 1.03 } },
haar: { name: 'Fog', line: '', dim: 0.4, fog: 0.85, grade: { sat: 1.15, con: 1.08, bri: 1.0 } },
rain: { name: 'Squall', line: ' It\'s a squall off the sea.' + WET, ebb: true, dim: 0.52, grade: { sat: 1.08, con: 1.06, bri: 1.03 }, drop: { rgb: [226, 234, 246], a: 1, n: 1.2, len: 1.5 } },
},
twinburns: {
overcast: { name: 'Overcast', line: '', dim: 0.48, grade: { sat: 1.22, con: 1.05, bri: 1.03 } },
haar: { name: 'Haar', line: '', dim: 0.4, fog: 0.85, grade: { sat: 1.22, con: 1.1, bri: 1.0 } },
rain: { name: 'Squall', line: ' It\'s a squall off the sea.' + WET, ebb: true, dim: 0.5, grade: { sat: 1.35, con: 1.06, bri: 1.04 }, drop: { rgb: [226, 234, 246], a: 1, n: 1.2, len: 1.5 } },
},
hollin: { overcast: { name: 'Overcast', line: '', dim: 0.52, grade: { sat: 1.18, con: 1.04, bri: 1.02 } }, rain: { name: 'Showers', line: '', dim: 0.6, fog: 0.2, grade: { sat: 1.3, con: 1.06, bri: 1.03 } } },
hinoki: { rain: { name: 'Showers', line: '', dim: 0.62, fog: 0.2, grade: { sat: 1.14, con: 1.05, bri: 1.05 } }, still: [{ ...mist('trees', ' There\'s mist down the valley. It\'ll lift.', 0.56), name: 'Valley mist' }, { ...PLAIN(1), when: 'pm' }], gale: { name: 'Typhoon wind', line: ' That\'s the edge of a typhoon, and it\'s passing us by.' + LULL, dim: 0.3, bits: { rgb: [[206, 96, 60], [226, 168, 74], [120, 150, 80]], n: 48, a: 0.9, leaf: 1 } } },
ironvale: { rain: { name: 'Fall rain', line: ' It\'s cold rain, with leaves in it.' + WET, dim: 0.62, fog: 0.16, grade: { sat: 1.14, con: 1.06, bri: 1.03, tint: '#e8b888', tintA: 0.1 }, bits: { rgb: [[206, 112, 52], [226, 166, 66], [164, 74, 48]], n: 22, a: 0.95, leaf: 1 } } },
};
const rnd = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); let x = ((h >>> 0) % 2147483646) + 1; return () => (x = (x * 48271) % 2147483647) / 2147483647; };
function lookOf(course, kind, seed, am = true) {
const E = LOOKS[course] && LOOKS[course][kind]; if (!E) return null;
const L = (Array.isArray(E) ? E : [E]).map((l, i) => [l, i]).filter(([l]) => !l.when || (l.when === 'am') === !!am), t = L.reduce((a, [l]) => a + (l.w ?? 1), 0);
const r = rnd(`${seed}:${course}:${kind}:look`); r(); let x = r() * t, got = L[0]; for (const e of L) { got = e; if ((x -= e[0].w ?? 1) < 0) break; }
return got && !got[0].plain && got[0].on !== false ? got : null;
}
const turnOf = (L, course, kind, seed) => { const T = L.turn; if (!T) return null; const r = rnd(`${seed}:${course}:${kind}:sky`); r(); return r() >= T.odds ? null : T.at[0] + (T.at[1] - T.at[0]) * r(); };
function turnAt(course, kind, seed, am = true) { const g = lookOf(course, kind, seed, am); return g ? turnOf(g[0], course, kind, seed) : null; }
function of(course, kind, seed, u = 0, am = true) {
const g = lookOf(course, kind, seed, am); if (!g) return null;
const [L, i] = g, at = turnOf(L, course, kind, seed), on = at !== null && u >= at;
const o = Object.assign({}, L, on ? L.turn.to : null);
for (const k of ['turn', 'on', 'w', 'when']) delete o[k];
o.key = `${course}.${kind}${i || ''}${on ? '.turned' : ''}`;
return Object.freeze(o);
}
G.Skies = { LOOKS, of, turnAt };
})();
