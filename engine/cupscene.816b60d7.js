(function (W) {
'use strict';
const G = W.G = W.G || {}, WD = 480, HT = 240, OX = 120, DARK = '#0c1416', PX = "var(--px,'DotGothic16',monospace)", TX = 'var(--tx,Inter,system-ui,sans-serif)', HOLD = 300, FPS = 12;
const NAME = { us: 'USA', intl: 'International' }, OTHER = { us: 'intl', intl: 'us' };
const CSS = `dialog.cup{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;background:${DARK};color:#f6edd4;overflow:hidden;box-shadow:none;border-radius:0;--ph:calc(186px + env(safe-area-inset-bottom,0px));-webkit-user-select:none;user-select:none}
dialog.cup::backdrop{background:${DARK}}
.cup h2{position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);margin:0}
.cupP{position:absolute;left:0;right:0;top:0;bottom:var(--ph);overflow:hidden;cursor:pointer}
.cupP canvas.st{position:absolute;image-rendering:pixelated}
.cupW{position:absolute;left:0;right:0;bottom:0;height:var(--ph);background:#14201b;box-sizing:border-box;border-top:2px solid #2f463c}
.cupI{position:relative;box-sizing:border-box;height:184px;max-width:560px;margin:0 auto;padding:12px max(16px,env(safe-area-inset-right,0px)) 14px max(16px,env(safe-area-inset-left,0px))}
.cupI b{display:block;font:400 16px/18px ${PX};color:var(--gold,#f2c14e)}
.cupI p{margin:4px 0 0;font:400 18px/23px ${PX};text-wrap:pretty}
.cupI small{display:block;margin-top:5px;font:400 15px/18px ${PX};color:#c9c4ae}
.cupB{position:absolute;left:max(16px,env(safe-area-inset-left,0px));right:max(16px,env(safe-area-inset-right,0px));bottom:14px;display:grid;grid-auto-flow:column;grid-auto-columns:1fr;gap:10px}
.cupB button{height:52px;border:0;border-radius:10px;background:var(--gold,#f2c14e);color:#1a1408;font:400 19px/1 ${PX};box-shadow:inset 0 -4px 0 var(--gold2,#b98a1f);cursor:pointer;touch-action:manipulation}
.cupB button.b2{background:#2c443b;color:#f6edd4;box-shadow:inset 0 -4px 0 #1c2f28}
.cupB button:focus-visible{outline:2px solid #fff0c0;outline-offset:2px}
.cupC{position:absolute;left:0;right:0;margin:0 auto;box-sizing:border-box;width:calc(100% - 20px);max-width:520px;top:max(10px,env(safe-area-inset-top,0px));font-family:${PX}}
.cupC.up{animation:cupUp .32s cubic-bezier(.2,.8,.3,1)}@keyframes cupUp{from{transform:translateY(46px);opacity:0}}
.cupL{max-width:330px;top:max(24px,env(safe-area-inset-top,0px));background:#fbf4e2;color:#1b2a28;padding:22px 20px 20px;text-align:center;border:3px solid #fff;outline:3px solid #2b1d15;box-shadow:0 9px 0 #1a100c88}
.cupL i{font-style:normal;display:block;font-size:17px;line-height:20px;color:#17685f}.cupL.intl i{color:#6a3a60}
.cupL canvas{display:block;margin:14px auto 12px;image-rendering:pixelated;outline:2px solid #1b2a28}
.cupL strong{display:block;font-weight:400;font-size:26px;line-height:31px;text-wrap:balance}
.cupL em{font-style:normal;display:block;font-size:18px;line-height:23px;margin-top:6px}
.cupL u{text-decoration:none;display:block;font-size:15px;line-height:19px;margin-top:12px;padding-top:11px;border-top:2px solid #d9ceb2;color:#4a5148}
.cupT{background:#fbf4e2;color:#1b2a28;border:3px solid #fff;outline:3px solid #2b1d15;padding:8px 8px 7px;box-shadow:0 7px 0 #1a100c88}
.cupT header{text-align:center;font-size:17px;line-height:20px;padding-bottom:6px}.cupT header small{display:block;font-size:14px;line-height:17px;color:#4a5148}
.cupT .two{display:grid;grid-template-columns:1fr 1fr;gap:0 8px}
.cupT h3{margin:0 0 2px;font-weight:400;font-size:16px;line-height:24px;text-align:center;background:#17685f;color:#fbf4e2}.cupT h3.intl{background:#6a3a60}
.cupT ol{margin:0;padding:0;list-style:none}.cupT li{display:flex;align-items:center;gap:6px;height:var(--rh,24px);font-size:15px;white-space:nowrap;padding:0 4px;border-bottom:1px solid #ddd2b8;overflow:hidden}
.cupT li canvas{width:26px;height:18px;image-rendering:pixelated;flex:none}.cupT li span{overflow:hidden;text-overflow:ellipsis}
.cupT li.on{background:#bfe0d4}.cupT .intl li.on{background:#ead3e2}.cupT li.me{background:#f2c14e}
.cupT footer{padding-top:6px;font-size:15px;line-height:18px;text-align:center;text-wrap:balance}
.cupM{background:#1f3f38;border:3px solid #122822;box-shadow:inset 0 0 0 2px #3f6a5c,0 6px 0 #0c1a1655;padding:8px 8px 7px;color:#f3ead2}
.cupM header{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;margin-bottom:5px;font-size:15px;line-height:17px}.cupM header span:last-child{text-align:right}
.cupM header div{display:flex;gap:6px}.cupM header b{font-weight:400;font-size:32px;line-height:34px;min-width:64px;padding:0 4px;text-align:center;background:#f6eed8;color:#14201b;border-bottom:4px solid #1d7d74}.cupM header b.v{background:#6a3a60;color:#fff4e6;border-color:#d8cbb0}
.cupR{display:grid;grid-template-columns:1fr 84px 1fr;height:var(--rh,28px);margin-top:2px;font-size:15px;line-height:17px;align-items:stretch;background:#2b5048}
.cupR>*{display:flex;flex-direction:column;justify-content:center;padding:0 7px;white-space:nowrap;overflow:hidden}.cupR span:last-child{text-align:right}.cupR em{font-style:normal;font-size:14px;text-align:center;background:#234239;color:#e8dfc6;padding:0 2px}
.cupR.U span:first-child,.cupR.U em{background:#f6eed8;color:#14201b}.cupR.U em{color:#0f5750}.cupR.V span:last-child,.cupR.V em{background:#6a3a60;color:#fff4e6}.cupR.H em{background:#8d978a;color:#101a16}.cupR.H span{background:#4b6259}
.cupR.u em{border-left:6px solid #f6eed8;padding-right:6px}.cupR.v em{border-right:6px solid #b77aa8;padding-left:6px}
.cupR.me{outline:2px solid #f2c14e;margin-top:5px;margin-bottom:3px;position:relative}.cupR.me .y{color:#f2c14e}.cupR.me.U span:first-child .y{color:#8a5a00}.cupR.me.V .y{color:#ffdc7a}
.cupR.t1{animation:cupT1 .13s ease-in forwards}.cupR.t2{animation:cupT2 .15s ease-out}@keyframes cupT1{to{transform:scaleY(.04)}}@keyframes cupT2{from{transform:scaleY(.04)}}
.cupM footer{margin-top:7px;font-size:14px;line-height:17px;color:#cfd8c4;text-align:center}
.cupM.wide,.cupT.wide{max-width:720px}.cupM.wide .rows{display:grid;grid-template-columns:1fr 1fr;grid-auto-flow:column;grid-template-rows:repeat(var(--n),auto);gap:0 8px}.cupT.wide .two ol{display:grid;grid-template-columns:1fr 1fr;grid-auto-flow:column;grid-template-rows:repeat(6,auto);gap:0 6px}
@media(max-width:370px){.cupM header{font-size:14px}}@media(max-height:460px){dialog.cup{--ph:calc(132px + env(safe-area-inset-bottom,0px))}.cupI{height:130px;padding-top:8px;max-width:720px}.cupI p{margin-top:2px;line-height:21px}.cupI small{margin-top:2px}.cupB button{height:44px}.cupB{bottom:8px}.cupC{top:4px}.cupL{padding:8px 14px;max-width:520px}.cupL canvas{float:left;margin:4px 14px 4px 0}.cupL u{margin-top:6px;padding-top:6px}.cupT header small{display:inline;margin-left:10px}.cupT header,.cupT footer{padding:2px 0}.cupM footer{margin-top:4px}}`;
let S = null, img = {};
const el = (t, c, p, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; if (p) p.append(e); return e; };
const points = n => { const h = Math.floor(n), f = n - h > 0.25; return (h || !f ? h : '') + (f ? '½' : ''); };
const last = p => (p.short ? p.short : G.Names && G.Names.surnameOf ? G.Names.surnameOf(p) : String(p.name || '').split(' ').slice(1).join(' ') || p.name || '');
const word = n => ['no one', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'][n] || String(n);
const ord = n => n + (n % 100 > 10 && n % 100 < 14 ? 'th' : ['th', 'st', 'nd', 'rd'][n % 10] || 'th');
const WEAR = { us: { top: 'cream', hatC: 'teal', legsC: 'teal' }, intl: { top: 'plum', hatC: 'stone', legsC: 'stone' } };
const ALL = { collar: 'match', hatC2: 'white', belt: 'white', shoes: 'white', pattern: 'none', legsP: 'none', shirt: 'polo', jacket: 'none', tie: 'none', socksC: 'white', sockC: 'white', tuck: 'in', hand: 'right' };
function team(look, side) {
if (G.Cast.team) return G.Cast.outfit(G.Cast.team(look, side));
const l = { ...look, ...ALL, ...WEAR[side] }; if (l.legs === 'dress') l.legs = 'skirt'; if (l.legs === 'plusfours') l.legs = 'long'; const O = G.Cast.outfit({ look: l, extra: side === 'us' ? { topC: '#fbf4e2' } : {} }); if (O.legs) O.collar = O.legs; return O;
}
function smaller(sp, k) {
if (k === 1) return sp; const w = Math.ceil(sp.w * k) + 2, h = Math.ceil(sp.h * k) + 4, ax = Math.round(sp.ax * k) + 1, ay = Math.round(sp.ay * k) + 3, px = new Array(w * h).fill(null), N = 5, SHOE = 3;
for (let Y = 0; Y < h; Y++) for (let X = 0; X < w; X++) {
const V = [], C = []; let on = 0;
for (let j = 0; j < N; j++) { const d = ay + 1 - Y - (j + 0.5) / N, b = Math.floor(sp.ay + 1 - (d < SHOE ? d : SHOE + (d - SHOE) / k)); if (b < 0 || b >= sp.h) continue;
for (let i = 0; i < N; i++) { const a = Math.floor(sp.ax + 0.5 + (X - ax - 0.5 + (i + 0.5) / N) / k); if (a < 0 || a >= sp.w) continue; const v = sp.px[b * sp.w + a]; if (!v || (v.length === 4 && v[3] < 0.5)) continue; on++;
let q = 0; while (q < V.length && V[q] !== v && (V[q][0] !== v[0] || V[q][1] !== v[1] || V[q][2] !== v[2])) q++; if (q === V.length) { V.push(v); C.push(1); } else C[q]++; } }
if (on * 2 >= N * N) { let q = 0; for (let z = 1; z < C.length; z++) if (C[z] > C[q]) q = z; px[Y * w + X] = V[q]; }
}
return { w, h, ax, ay, px };
}
function lit(sp, q) {
const c = document.createElement('canvas'); c.width = sp.w; c.height = sp.h; const g = c.getContext('2d'), im = g.createImageData(sp.w, sp.h), on = (a, b) => { const v = a >= 0 && b >= 0 && a < sp.w && b < sp.h && sp.px[b * sp.w + a]; return v && !(v.length === 4 && v[3] < 0.5); };
for (let b = 0; b < sp.h; b++) for (let a = 0; a < sp.w; a++) if (on(a, b)) { const v = sp.px[b * sp.w + a], i = (b * sp.w + a) * 4, r = Math.max(on(a - 1, b) ? 0 : q.L, on(a + 1, b) ? 0 : q.R, on(a, b - 1) ? 0 : q.T); for (let e = 0; e < 3; e++) im.data[i + e] = v[e] * q.hue[e] * (1 - r) + q.rim[e] * r; im.data[i + 3] = 255; }
g.putImageData(im, 0, 0); return { c, ax: sp.ax, ay: sp.ay };
}
const OWN = {
carry: ['watch', { elR: [-6.6, 20.6, 2.6], handR: [-6.4, 24.4, 5.4] }], carryL: ['strideL', { elR: [-6.6, 20.6, 2.6], handR: [-6.4, 24.4, 5.4] }], carryM: ['strideMid', { elR: [-6.6, 20.6, 2.6], handR: [-6.4, 24.4, 5.4] }], carryR: ['strideR', { elR: [-6.6, 20.6, 2.6], handR: [-6.4, 24.4, 5.4] }],
wave: ['watch', { shR: [-3.7, 24, 0], elR: [-8, 25.6, 0.8], handR: [-10.4, 31.6, 1.2] }], wave2: ['watch', { shR: [-3.7, 24, 0], elR: [-8, 25.8, 0.8], handR: [-8, 32.4, 1.2] }],
comfort: ['watch', { shR: [-3.6, 23.4, 0.2], elR: [-7.2, 22.4, 1.4], handR: [-11.2, 23.4, 1.6] }], low: ['handsBack', { head: [0, 26.9, 1.1], face: [0, -0.5, 0.87] }] };
function sprite(s, p, side, pose, ang, size, q) {
const key = (p.cid || p.name) + side + pose + ang + '|' + size + q.id; let f = s.kept.get(key); if (f) return f;
const raw = (p.cid || p.name) + side + pose + ang; let sp = s.raw.get(raw);
if (!sp) { const R = G.Rig, P = { ...R.poses, ...(G.React && G.React.poses) }, m = OWN[pose], wear = (p.cid || p.name) + side; let O = s.wear.get(wear); if (!O) s.wear.set(wear, (O = side ? team(p.look, side) : G.Cast.outfit(p)));
sp = R.render(m ? { ...P[m[0]], ...m[1] } : P[pose] || P.watch, O, { F: [Math.cos(ang), (O.lefty ? 1 : -1) * Math.sin(ang)], tilt: 0.3 }, { w: 80, h: 84, anchor: [0, 0, 0] }); s.raw.set(raw, sp); }
f = lit(smaller(sp, size), q); s.kept.set(key, f); return f;
}
function man(s, p, x, y, pose, o = {}) {
if (!p) return; const q = s.q, z = o.size || 1, a = [p, 'side' in o ? o.side : s.d.side, pose, o.ang == null ? 1.3 : o.ang, z, q]; if (s.warm) { s.jobs.push(a); return; } const f = sprite(s, ...a), g = s.g; x = Math.round(x) + OX; y = Math.round(y);
if (o.a != null) g.globalAlpha = o.a;
g.fillStyle = `rgba(10,24,22,${q.sa})`; const w = Math.round(9 * z); for (let j = -1; j <= 1; j++) { const r = Math.floor(w * Math.sqrt(1 - (j / 1.6) ** 2)); g.fillRect(x - r + Math.round(q.dx * z), y + j, 2 * r + 1, 1); }
g.drawImage(f.c, x - f.ax, y - f.ay - (o.up || 0)); g.globalAlpha = 1;
}
const LIGHT = { hall: { id: 'h', hue: [0.98, 0.9, 0.82], rim: [255, 214, 150], L: 0.3, R: 0.3, T: 0.2, dx: 0, sa: 0.42 }, walk: { id: 'w', hue: [1.02, 1, 0.95], rim: [255, 240, 200], L: 0.45, R: 0.05, T: 0.25, dx: 5, sa: 0.4 },
board: { id: 'b', hue: [0.98, 0.95, 0.92], rim: [255, 226, 170], L: 0.1, R: 0.45, T: 0.3, dx: -5, sa: 0.42 }, lift: { id: 'l', hue: [1, 0.91, 0.9], rim: [255, 205, 120], L: 0.5, R: 0.5, T: 0.65, dx: 0, sa: 0.5 } };
function flag(s, c, x, y0, y1, w, h, t, d = 1) {
if (s.warm || !c) return; const g = s.g; x += OX; g.fillStyle = '#e9dcbc'; g.fillRect(x, y0, 1, y1 - y0 + 1); g.fillStyle = '#8d7a56'; g.fillRect(x + 1, y0, 1, y1 - y0 + 1); g.fillStyle = '#f7d56a'; g.fillRect(x, y0 - 2, 2, 2);
if (G.BigFlag) G.BigFlag.wave(g, c, d > 0 ? x + 2 : x, y0 + 1, w, h, s.o.still ? 0.6 : t * 3.1, { d, hue: s.q.hue });
}
function cup(g, cx, by, warm = 0) {
const SV = ['#2f3946', '#5b6a7a', '#8d9dab', '#bccad3', '#e6eef0', '#ffffff'].map(c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16))), p = (x, y, n, w = warm) => { const v = SV[Math.max(0, Math.min(5, n))], Y = [255, 214, 130]; g.fillStyle = `rgb(${v.map((c, e) => (c * (1 - w) + Y[e] * w * (n / 4)) | 0)})`; g.fillRect(cx + x, by + y, 1, 1); };
for (let y = -15; y <= -5; y++) { const u = (y + 15) / 10, r = Math.round(14 * Math.sqrt(1 - (u * 0.93) ** 2.3)); for (let x = -r; x <= r; x++) { const q = x / (r + 0.5); let n = q < -0.82 ? 1 : q < -0.6 ? 3 : q < -0.34 ? 5 : q < -0.05 ? 4 : q < 0.35 ? 3 : q < 0.7 ? 2 : 1; if (y > -7) n--; if (Math.abs(x) === r) n = 0; if (y === -13) n = Math.max(1, n - 1); p(x, y, n); } }
for (let i = 0; i < 7; i++) { const x = Math.round(Math.sin(-Math.PI / 2 + i * Math.PI / 6) * 14); for (let j = 0; j < 6; j++) { const w = j < 2 ? 2 : j < 4 ? 1 : 0; for (let q = -w; q <= w; q++) if (Math.abs(x + q) <= 14) p(x + q, -16 - j, q < 0 ? 5 : q > 0 ? 2 : 4); } p(x, -22, 5, 0.8); p(x, -23, 4, 0.8); }
for (let i = 1; i < 6; i++) { const x = Math.round(Math.sin(-Math.PI / 2 + i * Math.PI / 6) * 13); g.fillStyle = '#2f7d78'; g.fillRect(cx + x, by - 13, 1, 1); }
for (let y = -4; y <= -3; y++) for (let x = -2; x <= 2; x++) p(x, y, x < -1 ? 2 : x < 1 ? 4 : 1); for (let x = -5; x <= 5; x++) p(x, -2, x < -2 ? 4 : x < 2 ? 3 : 1);
for (let y = -1; y <= 0; y++) for (let x = -7; x <= 7; x++) { g.fillStyle = x < -3 ? '#5a4030' : x < 4 ? '#463024' : '#2e1f18'; g.fillRect(cx + x, by + y, 1, 1); }
}
function cupFar(g, cx, by) { for (const [y, r, c] of [[-9, 0, '#fff6d8'], [-8, 5, '#fff6d8'], [-7, 5, '#e6eef0'], [-6, 5, '#bccad3'], [-5, 4, '#a5b4c0'], [-4, 3, '#8d9dab'], [-3, 1, '#8d9dab'], [-2, 1, '#bccad3'], [-1, 3, '#463024']]) for (let x = -r; x <= r; x++) { if (y === -8 && x % 2 === 0) continue; g.fillStyle = x < -r * 0.3 ? '#ffffff' : c; if (y === -1) g.fillStyle = c; g.fillRect(cx + x, by + y, 1, 1); } }
const ease = k => (k <= 0 ? 0 : k >= 1 ? 1 : 1 - (1 - k) ** 2), clamp = (v, a, b) => Math.max(a, Math.min(b, v)), nat = d => d.you.nat || '';
const country = d => (nat(d) && nat(d) !== 'United States' ? nat(d) : ''), CAME = { back: [[43, 109, 134], [55, 131, 134]] };
const Q4 = v => (v < 0.66 ? 0.62 : v < 0.75 ? 0.7 : v < 0.84 ? 0.79 : v < 0.95 ? 0.89 : 1), STEPS = ['L', 'M', 'R', 'M'];
const WALK = [[109, 134], [131, 134], [97, 137], [143, 137], [86, 151], [147, 151], [78, 169], [152, 169], [71, 191], [160, 191]];
const K = {
invite: { bg: 'hall', rows: 150, cols: 118, cues: { 1: 'paper' }, lines: d => [['Mac', `This came for you. The ${d.name}. I think you should be the one to open it.`], ['Mac', d.side === 'us' ? 'Twelve players for the whole country, and you’re one of them. It’s your call.' : `Twelve from around the world, and you’re one of them${country(d) ? ', for ' + country(d) : ''}. It’s your call.`]], answers: [['I’ll play', 'play'], ['Not this year', 'pass']], card: letter, paint: hall },
missed: { bg: 'hall', rows: 150, cols: 118, cues: { 1: 'paper' }, lines: d => [['Mac', `The ${d.name} teams are out. I wanted you to hear it from me.`], ['Mac', 'Close enough to be talked about. There’s a new list next year.']], note: d => (d.won ? d.playoff ? `Nine each. ${NAME[d.won]} won the playoff.` : `${NAME[d.won]} won it, ${points(Math.max(d.score.us, d.score.intl))} to ${points(Math.min(d.score.us, d.score.intl))}.` : ''), card: letter, paint: hall },
sheet: { bg: 'hall', rows: 150, cols: 118, lines: d => [['Mac', d.partner ? `You’re paired with ${d.partner.name}. ${d.partner.call || last(d.partner)} asked for you.` : 'There it is. The whole team.']], card: sheet, paint: hall },
walk: { bg: 'walk', rows: 158, cols: 118, cues: { 0: 'steps' }, lines: d => [['Mac', nat(d) ? 'Twelve of you, and they gave you the flag. Go on. I’ll be right behind you.' : 'Twelve of you. Go on. I’ll be right behind you.']], paint: walk },
partner: { bg: 'walk', rows: 118, cols: 92, rest: 1.2, lines: d => [[d.partner.name, 'We both drive, pick one, then take turns. You bring me one and I’ll bring you the next.']], paint: partner },
board: { bg: 'board', rows: 219, cols: 118, lines: d => { const n = d.rows.filter(r => !r.over).length, a = d.score.us, b = d.score.intl, up = a === b ? 'Tied' : `${(a > b) === (d.side === 'us') ? 'We’re up' : 'They’re up'} ${points(Math.max(a, b))} to ${points(Math.min(a, b))}`, p = d.speaker || (d.partner && d.partner.name) || 'Mac';
const mine = d.rows.some(r => r.me && !r.over), end = !n && d.day === 2 && d.won, w = end && d.playoff && d.playoff[d.won], hi = `${points(Math.max(a, b))} to ${points(Math.min(a, b))}`;
if (end && d.told) return [['Mac', d.playoff ? `There it is. 9 to 9, and ${w} won the playoff. ${NAME[d.won]} has the Cup.` : `There it is. ${NAME[d.won]} won it, ${hi}.`]];
return [[p, end ? (w ? `9 to 9, and ${w === p ? 'I' : w} won the playoff. ${NAME[d.won]} has the Cup.` : d.last ? 'Nine each. They won the last match, and the Cup with it. We’ll get them next season.' : d.won === d.side ? `We won it! ${hi}.` : `They won it, ${hi}.${d.rows.some(r => r.me) ? ' We all played well.' : ''}`)
: n === 1 && mine ? `${up}. Everyone else has finished.` : n ? `Look at that. ${up}, with ${word(n)} still playing.${mine ? ' Yours is the last match.' : ''}` : d.day === 2 ? `${up}. That’s all twelve.` : `${up} after the pairs. Twelve singles tomorrow, and yours goes last.`]]; }, card: board, paint: below },
lift: { bg: 'lift', rows: 146, cols: 118, cues: { 0: 'lift' }, lines: d => [['Mac', d.side === 'us' ? 'You played last, and you brought it home for your country. Lift it as high as you like.' : `${country(d) ? 'You' : 'You played last, and you'} brought it home for the team${country(d) ? ', and for ' + country(d) : ''}. Lift it as high as you like.`]], paint: lift },
lost: { bg: 'lift', rows: 134, cols: 118, lines: d => [['Mac', 'You played for them. They know it.']], note: d => `${d.last ? `Nine each. ${NAME[d.won]} won the last match, and the Cup with it` : `${NAME.us} ${points(d.score.us)}, ${NAME.intl} ${points(d.score.intl)}`}${d.mine ? `. ${d.mine}.` : d.last ? '.' : ''}`, paint: lost },
};
function hall(s, b, t) {
const d = s.d, mac = s.mac, you = { ...s.you }, give = s.kind !== 'sheet' && b === 0, side = s.kind === 'sheet' ? d.side : '';
man(s, you, 107, 228, give && t > 0.7 ? 'shakeOut' : 'watch', { ang: give ? 0.35 : 1.15, side }); man(s, mac, 133, 228, give ? 'flagOffer' : 'watch', { ang: give ? Math.PI - 0.35 : 1.9, side: '' });
if (s.kind === 'sheet' && d.partner) man(s, d.partner, 83, 230, 'watch', { ang: 1.1 });
if (give && !s.warm) { const g = s.g, x = 119 + OX - 4, y = 204; g.fillStyle = '#3a2a20'; g.fillRect(x - 1, y - 1, 11, 8); g.fillStyle = '#fbf4e2'; g.fillRect(x, y, 9, 6); g.fillStyle = '#cfc3a4'; for (let i = 0; i < 4; i++) { g.fillRect(x + i, y + i, 1, 1); g.fillRect(x + 8 - i, y + i, 1, 1); } g.fillStyle = d.side === 'us' ? '#17685f' : '#6a3a60'; g.fillRect(x + 4, y + 3, 1, 2); }
}
function walk(s, b, t) {
const d = s.d, D = 4.6, go = clamp(t / D, 0, 1), A = s.mates.filter(p => p !== d.partner && !(d.partner && p.cid === d.partner.cid)).slice(0, 10).map((p, i) => [p, ...WALK[WALK.length - 1 - i], i]).reverse();
const at = (p, xe, ye, i, you) => {
const lag = (9 - i) * 0.02, k = clamp(go * (1 + 0.18) - (you ? 0 : lag), 0, 1), y0 = 119 + (ye - 119) * (you ? 0.42 : 0.3), y = y0 + (ye - y0) * k, x = 120 + (xe - 120) * (0.45 + 0.55 * (y - 119) / (ye - 119 || 1)), n = Math.floor(t * 6 + i * 1.3), on = k < 1, sz = Q4(0.62 + (y - 134) / 83 * 0.38);
const st = STEPS[n % 4], pose = you === 1 ? (on ? 'carry' + st : 'carry') : on ? (st === 'M' ? 'strideMid' : 'stride' + st) : t > D + 0.5 && t < D + 3.4 && i % 3 === 0 ? (Math.floor(t * 4) % 2 ? 'wave' : 'wave2') : i % 4 === 1 ? 'handsBack' : 'watch';
return { p, x, y, ye, pose, sz, i, up: on && n % 2 ? 1 : 0, you }; };
const L = A.map(([p, x, y, i]) => at(p, x, y, i)); if (d.partner) L.push(at(d.partner, 137, 214, 0, 2)); const me = at(s.you, 99, 217, 0, nat(d) ? 1 : 2); L.push(me);
if (s.warm) {
for (const p of L) man(s, p.p, 0, 0, p.pose, { size: p.sz });
for (const z of [0.62, 0.7, 0.79, 0.89, 1]) for (const p of L) if (z >= p.sz && z <= Q4(0.62 + (p.ye - 134) / 83 * 0.38)) for (const q of p.you === 1 ? ['carryL', 'carryM', 'carryR'] : ['strideL', 'strideMid', 'strideR']) man(s, p.p, 0, 0, q, { size: z });
for (const p of L) for (const q of p.you === 1 ? ['carry'] : p.i % 3 ? [p.i % 4 === 1 ? 'handsBack' : 'watch'] : ['watch', 'wave', 'wave2']) man(s, p.p, 0, 0, q, { size: Q4(0.62 + (p.ye - 134) / 83 * 0.38) }); return; }
L.sort((a, c) => a.y - c.y); for (const p of L) { if (p === me && nat(d)) { const z = p.sz, y = Math.round(p.y) - p.up, x = Math.round(p.x) - Math.round(8 * z); flag(s, nat(d), x, y - Math.round(83 * z), y - Math.round(17 * z), Math.round(44 * z), Math.round(28 * z), t); } man(s, p.p, p.x, p.y, p.pose, { size: p.sz, up: p.up }); }
}
function partner(s, b, t) {
const d = s.d, P = d.partner, turn = t < 0.5, sh = t > 0.9 && t < 2.3 ? (Math.floor((t - 0.9) * 6) % 2 ? 'shake2' : 'shake1') : t > 0.6 && t < 2.6 ? 'shakeOut' : 'watch', after = t >= 2.6;
flag(s, nat(d), 153, 126, 196, 44, 28, t, -1); const O = s.mates.filter(p => p.cid !== P.cid); man(s, O[0], 84, 196, 'handsBack', { size: 0.89, ang: 1.0 }); man(s, O[1], 165, 199, 'watch', { size: 0.89, ang: 1.8 });
man(s, s.you, 112, 219, sh, { ang: turn || after ? 0.75 : 0.12 }); man(s, P, 126, 219, sh, { ang: turn ? 1.3 : after ? Math.PI - 0.75 : Math.PI - 0.12 });
if (s.warm) for (const q of ['shake1', 'shake2', 'shakeOut']) { man(s, s.you, 0, 0, q, { ang: 0.12 }); man(s, P, 0, 0, q, { ang: Math.PI - 0.12 }); }
}
function below(s) {
const g = s.g, B = -1.4, M = s.mates; if (!s.warm) for (const x of [70, 167]) ['#7a5a3e', '#6a4c34', '#503625', '#38251a'].forEach((c, i) => { g.fillStyle = c; g.fillRect(OX + x + i, 0, 1, 236); });
const p = s.d.partner, r = M.filter(m => !p || m.cid !== p.cid); man(s, r[3], 8, 231, 'watch', { ang: B }); man(s, r[4], 38, 234, 'handsBack', { ang: B }); man(s, r[5], 200, 233, 'watch', { ang: B }); man(s, r[6], 230, 231, 'handsBack', { ang: B });
man(s, r[0], 83, 232, 'handsBack', { ang: B }); man(s, s.you, 110, 236, 'watch', { ang: B }); man(s, p || r[2], 134, 235, 'point', { ang: B }); man(s, r[1], 159, 231, 'watch', { ang: B });
}
const RING = [[77, 175, 'armsUp', 0.79], [98, 171, 'armsUp2', 0.79], [144, 171, 'fistUp', 0.79], [165, 175, 'armsUp', 0.79], [70, 195, 'fistUp', 0.89], [91, 191, 'jumpUp', 0.89], [151, 191, 'jumpWide', 0.89], [173, 195, 'armsUp', 0.89], [83, 214, 'armsUp2', 1], [161, 214, 'armsUp', 1]];
function lift(s, b, t) {
const d = s.d, P = d.partner || s.mates[0], up = 1.5, high = t >= up + 0.25, mid = t >= up, A = s.mates.filter(p => p.cid !== P.cid).slice(0, 10), wild = t > up && t < up + 6.5, two = P.from && P.from !== nat(d) ? P.from : '';
if (nat(d)) flag(s, nat(d), 138, 92, 168, 44, 28, t); if (two) flag(s, two, 103, 92, 168, 44, 28, t + 0.5, -1);
A.forEach((p, i) => { const [x, y, pose, z] = RING[i], n = Math.floor(t * 3.2 + i * 1.7), q = !mid ? (i % 2 ? 'watch' : 'fistDown') : wild ? ['jumpUp', 'armsUp', 'jumpWide', 'armsUp2'][(n + i) % 4] : pose, j = wild && q.startsWith('jump') ? 2 : 0; man(s, p, x, y, q, { size: z, ang: mid ? 1.3 : x < 120 ? 0.8 : 2.3, up: j });
if (s.warm) for (const w of ['jumpUp', 'armsUp', 'jumpWide', 'armsUp2']) man(s, p, x, y, w, { size: z }); });
const pose = high ? 'liftHigh' : mid ? 'lift' : 'hold', cy = high ? 175 : mid ? 178 : 208, a = mid ? 1.3 : 0.6, w = mid ? Math.max(0, 5 - Math.floor((t - up) * 20)) : 5; man(s, s.you, 111 - w, 217, pose, { ang: a }); man(s, P, 131 + w, 217, pose, { ang: mid ? 1.3 : Math.PI - 0.6 }); if (s.warm) { man(s, s.you, 0, 0, 'liftHigh'); man(s, P, 0, 0, 'liftHigh'); man(s, s.you, 0, 0, 'lift'); man(s, P, 0, 0, 'lift'); return; }
cup(s.g, 121 + OX, cy, mid ? 0.3 : 0.12);
if (mid) paper(s, s.o.still ? 1.6 : t - up);
if (mid && !s.o.still && t < up + 5) { s.g.fillStyle = '#fffbe8'; for (let i = 0; i < 3; i++) { const r = Math.abs(Math.sin((Math.floor(t * FPS) * 3 + i) * 91.7)); s.g.fillRect(Math.floor(r * 470), 122 + Math.floor((r * 997) % 26), 1, 1); } }
}
function paper(s, t) {
const C = s.d.side === 'us' ? ['#f6eed8', '#3fa59a', '#f6eed8', '#ffd98a'] : ['#b77aa8', '#e2d8c0', '#8c4d80', '#ffd98a'], g = s.g; let n = 77; const r = () => (n = (n * 16807) % 2147483647) / 2147483647;
for (let i = 0; i < 340; i++) { let x0 = r() * 480, st = r() * 5.5 - 0.6; const v = 20 + r() * 22, w = r() * 6.3, c = r() * 4 | 0, q = r(), u = t - st / 12; let y = s.o.still ? 20 + r() * 170 : (t - st) * v - 4;
if (!s.o.still && i % 3 === 0) { if (u < 0) continue; const k = 1 - Math.exp(-u * 2.2); x0 = (i % 2 ? 62 + OX - 2 : 180 + OX) + (x0 - 240) * 0.24 * k; y = 150 - (60 + q * 90) * k + Math.max(0, u - 0.7) * v; }
if (y < 0 || y > 226) continue; const x = x0 + Math.sin(t * 2 + w) * 5, f = Math.floor(t * 5 + w * 3) % 2; g.fillStyle = C[c]; g.fillRect(x | 0, y | 0, f ? 2 : 1, f ? 1 : 2); }
}
function lost(s, b, t) {
const d = s.d, o = OTHER[d.side], T = (d.teams[o] || []).filter(p => !p.me), P = d.partner || s.mates[0], M = s.mates.filter(p => p.cid !== P.cid), z = 0.5, X = 158, far = [[-26, 0, 'armsUp'], [-17, -2, 'fistUp'], [17, -2, 'armsUp2'], [26, 0, 'armsUp'], [-12, -4, 'armsUp'], [12, -4, 'armsUp2']];
far.forEach(([dx, dy, q], i) => man(s, T[i + 2], X + dx, 172 + dy, t < 5 && (Math.floor(t * 3 + i * 1.6) % 2) ? 'armsUp2' : q, { side: o, size: z })); if (s.warm) for (let i = 0; i < 6; i++) man(s, T[i + 2], 0, 0, 'armsUp2', { side: o, size: z });
man(s, T[0], X - 5, 175, 'liftHigh', { side: o, size: z }); man(s, T[1], X + 5, 175, 'liftHigh', { side: o, size: z }); if (!s.warm) cupFar(s.g, X + OX, 154);
man(s, M[2], 74, 201, 'handsBack', { size: 0.89, ang: 0.6 }); man(s, M[3], 137, 203, 'watch', { size: 0.89, ang: 1.2 }); man(s, M[4], 91, 199, 'watch', { size: 0.89, ang: 0.9 }); man(s, M[5], 120, 200, 'low', { size: 0.89, ang: 1.2 }); man(s, M[6], 40, 207, 'watch', { size: 0.89, ang: 0.6 }); man(s, M[7], 196, 209, 'handsBack', { size: 0.89, ang: 2 });
man(s, M[0], 82, 217, 'handsBack', { ang: 0.8 }); man(s, M[1], 146, 219, 'watch', { ang: 1.7 }); const near = t > 1.3; man(s, s.you, 105, 220, near ? 'watch' : 'low', { ang: 1.1 }); man(s, P, near ? 118 : 122, 219, near ? 'comfort' : 'watch', { ang: near ? 1.55 : 2.2 }); if (s.warm) { man(s, s.you, 0, 0, 'watch', { ang: 1.1 }); man(s, P, 0, 0, 'comfort', { ang: 1.55 }); }
}
function cloth(c, w, h, z) { const P = G.BigFlag && c && G.BigFlag.pixels(c, w, h); if (!P) return null; const cv = el('canvas'); cv.width = w; cv.height = h; cv.style.width = w * z + 'px'; cv.style.height = h * z + 'px'; const g = cv.getContext('2d'), im = g.createImageData(w, h); P.forEach((v, i) => { im.data.set(v, i * 4); im.data[i * 4 + 3] = 255; }); g.putImageData(im, 0, 0); cv.setAttribute('aria-hidden', 'true'); return cv; }
function letter(s, b) {
if (b < 1) return null; const d = s.d, c = el('div', 'cupC cupL ' + d.side), no = s.kind === 'missed'; el('i', '', c, d.name + (d.year ? ', season ' + d.year : '')); const f = cloth(nat(d), 44, 28, W.innerHeight < 700 ? 2 : 3); if (f) c.append(f);
el('strong', '', c, no ? `You finished ${ord(d.place)}` : 'You made the team'); el('em', '', c, no ? `The first twelve play. You were ${d.short} ${d.short === 1 ? 'point' : 'points'} short.` : `${ord(d.place)} of twelve on season points`);
const u = el('u', '', c); el('div', '', u, `${NAME.us} vs. ${NAME.intl}`); if (d.course) el('div', '', u, d.course + ', two rounds'); return c;
}
function sheet(s) {
const d = s.d, c = el('div', 'cupC cupT'), h = el('header', '', c, d.name), w = el('div', 'two', c); if (d.course) el('small', '', h, d.course + ' · pairs, then singles'); const foe = new Set((d.foes || []).map(p => p.cid));
for (const k of ['us', 'intl']) { const q = el('div', k, w), l = el('h3', k, q, NAME[k]) && el('ol', '', q); for (const p of d.teams[k]) { const me = p.me || p.cid === 'you', from = me ? nat(d) : p.from, i = el('li', me ? 'me' : d.partner && p.cid === d.partner.cid || foe.has(p.cid) ? 'on' : '', l), f = cloth(from, 22, 14, 1); if (f) { f.style.width = f.style.height = ''; i.append(f); } el('span', '', i, me ? 'You' : last(p)); } }
if (d.partner && foe.size) el('footer', '', c, `You and ${last(d.partner)} vs. ${(d.foes || []).map(last).join(' and ')}`); return c;
}
const state = r => (r.over ? (r.up ? r.txt || Math.abs(r.up) + ' up' : 'tied') : !r.thru ? 'to play' : (r.up ? Math.abs(r.up) + ' up' : 'tied') + ' · ' + r.thru), cls = r => (r.over ? (r.up > 0 ? 'U' : r.up < 0 ? 'V' : 'H') : r.up > 0 ? 'u' : r.up < 0 ? 'v' : '');
function fill(e, r, side) {
e.className = 'cupR ' + cls(r) + (r.me ? ' me' : ''); e.replaceChildren(); const names = (k, p) => { const q = el('span', '', p); for (const n of r[k]) el('div', r.me && k === side && n === 'You' ? 'y' : '', q, n); return q; }; names('us', e); el('em', '', e, state(r)); names('intl', e);
e.setAttribute('role', 'listitem'); e.setAttribute('aria-label', `${r.us.join(' and ')} vs. ${r.intl.join(' and ')}: ${r.over ? (r.up ? (r.up > 0 ? NAME.us : NAME.intl) + ' won ' + state(r) : 'tied') : r.thru ? (r.up ? `${r.up > 0 ? NAME.us : NAME.intl} ${Math.abs(r.up)} up` : 'tied') + ` after ${r.thru}` : 'not started'}`);
}
function board(s) {
const d = s.d, c = el('div', 'cupC cupM'), h = el('header', '', c), was = s.o.still ? null : d.wasRows, sc = { ...(was && d.was ? d.was : d.score) }; el('span', '', h, NAME.us); const n = el('div', '', h), A = el('b', '', n), B = el('b', 'v', n); el('span', '', h, NAME.intl); const put = () => { A.textContent = points(sc.us); B.textContent = points(sc.intl); }; put(); n.setAttribute('aria-label', `${NAME.us} ${points(d.score.us)}, ${NAME.intl} ${points(d.score.intl)}`);
const R = el('div', 'rows', c); R.setAttribute('role', 'list'); R.style.setProperty('--n', Math.ceil(d.rows.length / 2)); const E = d.rows.map((r, i) => { const e = el('div', '', R); fill(e, was && was[i] ? was[i] : r, d.side); return e; }); el('footer', '', c, `${d.each ? '' : d.day === 1 ? 'Day one, pairs · ' : 'Day two, singles · '}${points(d.need || 9.5)} points win it${d.each ? ` · 9 each: ${d.each}` : ''}`);
s.lines = d.rows[0] && d.rows[0].us.length > 1 ? 2 : 1; s.settle = () => { clearTimeout(s.tm); s.settle = null; d.rows.forEach((r, i) => fill(E[i], r, d.side)); Object.assign(sc, d.score); put(); if (d.fill && !s.i && S === s) say(s, 1); };
if (was) {
const T = d.rows.map((r, i) => i).filter(i => was[i] && (state(was[i]) !== state(d.rows[i]) || cls(was[i]) !== cls(d.rows[i]))).sort((a, b) => (d.rows[a].over && !was[a].over) - (d.rows[b].over && !was[b].over) || a - b);
const turn = k => { if (S !== s || !s.settle) return; if (k >= T.length) return s.settle(); const i = T[k], r = d.rows[i], fin = r.over && !was[i].over; E[i].classList.add('t1');
s.tm = setTimeout(() => { if (S !== s || !s.settle) return; fill(E[i], r, d.side); E[i].classList.add('t2'); if (fin) { sc.us += r.up > 0 ? 1 : r.up ? 0 : 0.5; sc.intl += r.up < 0 ? 1 : r.up ? 0 : 0.5; put(); if (s.o.sound) s.o.sound('turn'); } s.tm = setTimeout(() => turn(k + 1), fin ? 420 : 110); }, 130); };
s.go = () => { s.tm = setTimeout(() => turn(0), 500); };
}
return c;
}
function data(v, kind, o = {}) {
if (!v || !v.teams || !v.side) return null; const side = v.side, day = o.day || (v.stage === 'done' || (v.day === 2 && v.live) ? 2 : 1), all = [...v.teams.us, ...v.teams.intl], ab = G.Names && G.Names.shortMap ? G.Names.shortMap(all) : new Map(), hold = {};
const one = p => { if (!p) return null; if (p.kind === 'you' || p.cid === 'me') return { cid: 'you', me: true, name: p.name }; if (hold[p.cid]) return hold[p.cid]; const own = !!p.look, cast = !own && G.Cast.find(p.cid);
return (hold[p.cid] = { cid: p.cid, name: p.name, look: own ? G.Look.clean(p.look) : cast ? cast.look : G.Cast.hopeful(p.cid, p.name, p.nat).look, from: p.nat || '', short: ab.get(p.name) || '', call: own ? p.name.split(' ')[0] : '' }); };
const by = cid => one(all.find(p => p.cid === cid)), rows = L => L.map(r => { const nm = k => r[k].map(n => (r.me && k === side && n === v.you.name ? 'You' : ab.get(n) || n)); return { us: nm('us'), intl: nm('intl'), up: r.done && r.won ? (r.won === 'half' ? 0 : (Math.abs(r.up) || 1) * (r.won === 'us' ? 1 : -1)) : r.up, thru: r.thru, over: !!r.done, txt: r.res || (r.done ? 'conceded' : ''), me: !!r.me }; });
const d = { name: v.name, year: v.year, side, you: { name: v.you.name, look: o.look || {}, nat: v.you.nat || '' }, partner: v.partner ? by(v.partner) : null, teams: { us: v.teams.us.map(one), intl: v.teams.intl.map(one) }, foes: (v.foes || []).map(by).filter(Boolean),
course: G.Names && G.Names.course ? G.Names.course(v.course) : '', place: v.place, short: Math.max(1, v.short || 0), need: 9.5, day, rows: rows(day === 2 ? v.rows2 : v.rows1), score: { ...(day === 2 ? v.score : v.after1) }, won: v.won, playoff: v.playoff, last: !!v.last, each: day === 2 ? (v.half ? 'the last match' : v.playoff ? 'a playoff' : '') : '' };
if (o.was && o.was.day === day && o.was.rows && o.was.rows.length === d.rows.length) { d.wasRows = o.was.rows; d.was = o.was.score; }
if (kind === 'board') { const mate = v.partner && all.find(p => p.cid === v.partner), done = (day === 2 ? v.rows2 : v.rows1).filter(r => r.done && !r.me), F = mate && done.find(r => r[side].includes(mate.name)); d.speaker = day === 1 && mate ? mate.name : F ? mate.name : done.length ? done[0][side][0] : 'Mac'; }
const my = v.my && v.my[day - 1]; if (my) d.mine = my.won === 'half' ? 'You tied your match' : my.gone ? '' : `You ${my.won ? 'won' : 'lost'} ${{ '1 up': 'by one hole', '2 up': 'by two holes' }[my.res] || my.res}`; if (o.eve) eve(d, v); return d;
}
function eve(d, v) {
const o = OTHER[d.side], us = d.score[d.side], them = d.score[o], p = (d.partner && d.partner.name) || 'Mac', go = [['Tee off', undefined]];
if (v.half && us === 9 && them === 8) { d.fill = true; d.was = { ...v.after1 }; d.wasRows = d.rows.map(r => ({ ...r, over: false, up: 0, thru: 0, txt: '' }));
d.lines = [['The singles', 'Everyone else has played. Here is how they did.', [['Show all', undefined]]], [p, 'What a day. 9 to 8, and one match to go: yours.'], ['The last match', 'Win or tie and the Cup is ours. Lose it and it’s nine each, and the Cup goes with the last match.', go]]; }
else d.lines = [[p, `${us === them ? 'Tied' : us > them ? 'We’re up' : 'They’re up'} ${points(Math.max(us, them))} to ${points(Math.min(us, them))}. Twelve matches today, and yours goes last.`], ['The singles', `A win is one point, a tie is half a point each. ${points(d.need - us)} more and the Cup is ours.`, go]];
}
function again(name, year, c, me) { const you = { ...me, cid: 'me', kind: 'you' }, us = c.side; return data({ name, year, side: us, stage: 'done', you, partner: (c.mates[0] || {}).cid, teams: { [us]: [you, ...c.mates], [OTHER[us]]: [] }, course: c.course, rows1: [], rows2: [], score: { us: c.us, intl: c.intl }, won: c.won }, 'lift', { look: me.look }); }
function fit(s) {
const w = s.pic.clientWidth, h = s.pic.clientHeight, q = K[s.kind], k0 = Math.max(1, Math.ceil(h / HT), Math.ceil(w / WD)); let k = Math.max(k0, Math.min(Math.floor(h / q.rows), Math.floor(w / q.cols))), drop = 0; const c = s.cd;
if (c) {
const n = Math.max(1, s.kind === 'board' ? s.d.rows.length : 12), table = s.kind === 'board' || s.kind === 'sheet'; if (table) { const wide = h < 330 && w >= 600; c.classList.toggle('wide', wide); const m = wide ? Math.ceil(n / 2) : n, two = s.lines === 2; c.style.setProperty('--rh', '10px'); const rest = c.offsetHeight + c.offsetTop - m * 10, room = h - rest - (h > 520 ? 78 : h > 440 ? 66 : 10); c.style.setProperty('--rh', clamp(Math.floor(room / m), two ? 36 : wide ? 18 : 22, two ? 46 : 28) + 'px'); }
if (!table) { c.style.top = ''; const gap = h - 58 * k - c.offsetHeight; if (gap > c.offsetTop + 12) c.style.top = Math.round(gap * 0.5) + 'px'; }
const free = h - c.offsetTop - c.offsetHeight - 10; drop = clamp(Math.ceil((48 * k - free) / k), 0, 40); if (table && free < 20 * k) drop = 64;
}
s.k = k; s.cv.style.cssText = `width:${WD * k}px;height:${HT * k}px;left:${Math.round(w / 2) - (OX + 120) * k}px;bottom:${-drop * k}px`; draw(s);
}
function draw(s) {
const g = s.g; if (img[K[s.kind].bg] && img[K[s.kind].bg].ok) g.drawImage(img[K[s.kind].bg], 0, 0); else { g.fillStyle = DARK; g.fillRect(0, 0, WD, HT); }
if (!s.ready) { g.fillStyle = DARK; g.fillRect(0, 0, WD, HT); return; } const t = s.o.still ? K[s.kind].rest || 99 : s.t; K[s.kind].paint(s, s.i, t); if (s.dark > 0) { g.globalAlpha = Math.min(1, s.dark); g.fillStyle = DARK; g.fillRect(0, 0, WD, HT); g.globalAlpha = 1; }
}
function make(s, ms) { const e = performance.now() + ms; while (s.jobs.length && performance.now() < e) sprite(s, ...s.jobs.shift()); }
function loop(s) {
s.id = requestAnimationFrame(now => { if (S !== s) return; try {
if (!s.ready) { const p = img[K[s.kind].bg], late = now - s.t0 > 400; make(s, 8); if ((late || !s.jobs.length) && (p.ok || p.bad || now - s.t0 > 1500)) { s.ready = true; s.b0 = now; if (s.go) s.go(); if (s.o.sound && K[s.kind].cues && K[s.kind].cues[0]) s.o.sound(K[s.kind].cues[0]); if (s.o.still) return draw(s); } }
else { make(s, 4); const q = Math.floor((now - s.b0) / 1000 * FPS), dk = s.out ? clamp((now - s.outAt) / 300, 0, 1) : s.first ? clamp(1 - (now - s.b0) / 400, 0, 1) : 0; if (q !== s.q12 || dk !== s.dark) { s.q12 = q; s.t = q / FPS; s.dark = dk; s.wd.style.opacity = s.out ? String(1 - dk) : ''; if (s.cd && s.out) s.cd.style.opacity = String(1 - dk); if (dk === 0) s.first = false; draw(s); } if (s.out && dk >= 1) return over(s, s.ans); }
loop(s); } catch (e) { G.CupScene.why = String(e && e.stack || e); over(s, s.ans === undefined ? null : s.ans); } });
}
function say(s, i) {
const q = K[s.kind], [who, text] = s.L[i], end = i === s.L.length - 1; s.i = i; s.at = performance.now(); if (i) { s.b0 = s.at; s.q12 = -1; s.t = 0; } s.nm.textContent = who; s.tx.textContent = text; const n = end && q.note ? q.note(s.d) : ''; s.sm.textContent = n; s.sm.hidden = !n;
s.bt.replaceChildren(); (s.L[i][2] || (end && q.answers) || [[end ? 'Carry on' : 'Next', undefined]]).forEach(([t, a], j) => { const b = el('button', j ? 'b2' : '', s.bt, t); b.type = 'button'; b.onclick = e => { e.stopPropagation(); next(s, a, true); }; if (!j) b.focus({ preventScroll: true }); }); s.pic.style.cursor = end && q.answers ? '' : 'pointer';
if (q.card && !s.cd) { const c = q.card(s, i); if (c) { s.cd = c; if (!s.o.still && s.kind !== 'board') c.classList.add('up'); s.pic.append(c); } } if (i && s.o.sound && q.cues && q.cues[i]) s.o.sound(q.cues[i]); if (s.o.line) s.o.line(i, who, text); fit(s);
}
function next(s, a, button) {
if (S !== s || s.out || performance.now() - s.at < HOLD) return; const end = s.i === s.L.length - 1; if (end && K[s.kind].answers && !button) return; if (s.settle && s.d.fill && !s.i) return s.settle(); if (s.settle) s.settle();
if (a === 'pass' && (s.no = (s.no | 0) + 1) < 3) { s.L.push(['Mac', ...(s.no < 2 ? ['Sure? It comes once a season.', K.invite.answers] : ['All right. Let’s see how they get on.', [['Carry on', 'pass']]])]); return say(s, s.i + 1); }
if (s.o.tap) s.o.tap(end);
if (!end) return say(s, s.i + 1); s.ans = a; if (s.o.still || document.hidden) return over(s, a); s.out = true; s.outAt = performance.now();
}
function over(s, a) { if (S !== s) return; close(); if (s.o.done) s.o.done(a); }
function close() { const s = S; if (!s) return; S = null; cancelAnimationFrame(s.id); clearTimeout(s.tm); W.removeEventListener('resize', s.fit); try { if (s.d1.open) s.d1.close(); } catch (e) { } s.d1.remove(); }
const load = n => { let i = img[n]; if (i && !i.bad) return i; i = img[n] = new Image(); i.onload = () => { i.ok = true; if (S && K[S.kind].bg === n) draw(S); }; i.onerror = () => { i.bad = true; }; i.src = (W.__v || (u => u))(`img/cup/${n}.webp`); return i; };
function open(kind, d, o = {}) {
const q = K[kind]; G.CupScene.why = ''; if (S || !q || !d || !d.you || !d.you.look || !G.Rig || !G.Look || !G.Cast) return false; let b = null;
try {
if (!document.getElementById('cupCss')) { const c = el('style', '', document.head, CSS); c.id = 'cupCss'; } b = el('dialog', 'cup'); if (!b.showModal) return false; b.setAttribute('aria-labelledby', 'cupH'); const h = el('h2', '', b, d.name || ''); h.id = 'cupH';
const pic = el('div', 'cupP', b), cv = el('canvas', 'st', pic); cv.width = WD; cv.height = HT; cv.setAttribute('aria-hidden', 'true'); const wd = el('div', 'cupW', b), I = el('div', 'cupI', wd), nm = el('b', '', I), tx = el('p', '', I), sm = el('small', '', I), bt = el('div', 'cupB', I); tx.setAttribute('aria-live', 'polite');
const T = d.teams || { us: [], intl: [] }, s = { kind, d: { ...d, teams: T }, o, d1: b, pic, cv, g: cv.getContext('2d'), wd, nm, tx, sm, bt, q: LIGHT[q.bg], kept: new Map(), raw: new Map(), jobs: [], wear: new Map(), L: d.lines && d.lines.length ? (o.still && d.fill ? d.lines.slice(1) : d.lines) : q.lines(d).slice(), i: 0, t: 0, q12: -1, dark: o.still ? 0 : 1, first: !o.still, ready: false, t0: performance.now(), b0: 0, at: 0, k: 3,
you: { ...d.you, cid: 'you', look: G.Look.clean ? G.Look.clean(d.you.look) : d.you.look }, mac: d.mac || (G.Cast.mentor && G.Cast.mentor(d.you.look)), mates: (T[d.side] || []).filter(p => !p.me && p.cid !== 'you') };
load(q.bg); s.warm = true; for (let i = 0; i < s.L.length; i++) q.paint(s, i, o.still ? q.rest || 99 : 0); s.warm = false; sprite(s, s.you, d.side, 'watch', 1.3, 1, s.q);
s.fit = () => fit(s); pic.onclick = wd.onclick = () => next(s, undefined, false); b.addEventListener('cancel', e => { e.preventDefault(); if (!q.answers) { if (S === s) { s.at = 0; s.i = s.L.length - 1; next(s, undefined, true); } } }); b.addEventListener('close', () => over(s, null));
document.body.append(b); b.showModal(); S = s; W.addEventListener('resize', s.fit); say(s, 0); loop(s); return true;
} catch (e) { S = null; G.CupScene.why = String(e && e.stack || e); if (b) { try { b.close(); } catch (_) { } b.remove(); } return false; }
}
G.CupScene = { open, close, data, again, team, cup, points, kinds: Object.keys(K), why: '', get state() { return S && { kind: S.kind, i: S.i, t: S.t, k: S.k, out: !!S.out, ready: S.ready, made: S.kept.size }; } };
})(typeof window !== 'undefined' ? window : globalThis);
