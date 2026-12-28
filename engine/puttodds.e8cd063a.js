(() => {
const G = (window.G = window.G || {}), DEG = Math.PI / 180, TUTOR = false, PUTT_RULES = true, S = 1, PIN = [0, 0], PLAYER = { r: {}, t: {} }, st = { ball: { x: -8 / 3, y: 0 } };
const puttApp = () => PLAYER.t.putting; let W = null;
const simulate = sh => { const E = (sh.v0 * sh.v0) / 2 / MU_GREEN, a = -Math.atan2(sh.dir[1], sh.dir[0]), n = W.w.length - 1, u = clamp((E - W.e[0]) / (W.e[1] - W.e[0]), 0, 1) * n, i = Math.min(n - 1, u | 0), p = W.w[i], q = W.w[i + 1];
return { holed: !!p && !!q && a >= lerp(p[0], q[0], u - i) && a <= lerp(p[1], q[1], u - i) }; };
const GREENS = [{"make":[2.84505,5.01188],"pmax":11.58566,"e":[2.27604,6.01425],"w":[null,null,null,null,null,null,null,null,null,null,null,null,[-0.03272,0.01318],[-0.04784,0.02987],[-0.05289,0.03495],[-0.05116,0.03722],[-0.04877,0.03883],[-0.04704,0.04011],[-0.04563,0.04119],[-0.04442,0.04213],[-0.04336,0.04297],[-0.04241,0.04372],[-0.04155,0.04441],[-0.04077,0.04504],[-0.04005,0.04562],[-0.03938,0.04616],[-0.03877,0.04666],[-0.03819,0.04713],[-0.03765,0.04757],[-0.03714,0.048],[-0.03666,0.04839],[-0.03621,0.04877],[-0.03578,0.04912],[-0.03537,0.04946],[-0.03499,0.04978],[-0.03462,0.05009],[-0.03353,0.04941],[-0.03209,0.04868],[-0.03104,0.04821],[-0.03,0.04772],[-0.02897,0.04722],[-0.02798,0.04676],[-0.02705,0.04632],[-0.02614,0.04589],[-0.02524,0.04548],[-0.02439,0.0451],[-0.0236,0.04463],[-0.02275,0.04431],[-0.02202,0.04386],[-0.02119,0.04365],[-0.02039,0.04325],[-0.01962,0.04288],[-0.0189,0.04253],[-0.01821,0.04225],[-0.01759,0.04158],[-0.01703,0.04133],[-0.01629,0.04116],[-0.01559,0.04054],[-0.01525,0.04046],[-0.01435,0.03988],[-0.01356,0.03991],[-0.01331,0.03939],[-0.01253,0.03889],[-0.01179,0.03844],[-0.01113,0.03866],[-0.01098,0.0383],[-0.01059,0.03794],[-0.01002,0.03762],[-0.00951,0.03733],[-0.0089,0.03709],[-0.00794,0.03683],[-0.00729,0.03585],[-0.00692,0.03567],[-0.00662,0.03557],[-0.00637,0.03553],[-0.00518,0.03493],[-0.00497,0.03453],[-0.00486,0.03462],[-0.00374,0.03375],[-0.00368,0.0338],[-0.00332,0.03403]]},{"make":[2.48508,5.326],"pmax":11.97976,"e":[1.98807,6.3912],"w":[null,null,null,null,null,null,null,null,null,[-0.01584,0.02535],[-0.03283,0.04424],[-0.03657,0.04523],[-0.03747,0.04437],[-0.03824,0.04376],[-0.03891,0.04325],[-0.0395,0.04281],[-0.04004,0.04242],[-0.04052,0.04207],[-0.04096,0.04174],[-0.04137,0.04143],[-0.04174,0.04114],[-0.04208,0.04088],[-0.04239,0.04063],[-0.04269,0.04039],[-0.04296,0.04016],[-0.04322,0.03995],[-0.04345,0.03974],[-0.04368,0.03955],[-0.04389,0.03937],[-0.0436,0.03826],[-0.04255,0.03698],[-0.04177,0.03584],[-0.041,0.03473],[-0.04035,0.03375],[-0.03971,0.03282],[-0.03909,0.0319],[-0.03847,0.03101],[-0.0379,0.03017],[-0.03741,0.02943],[-0.03679,0.02857],[-0.03621,0.02776],[-0.03568,0.02699],[-0.03519,0.0263],[-0.03479,0.0257],[-0.03407,0.02477],[-0.0338,0.02432],[-0.03316,0.02348],[-0.03257,0.02271],[-0.03203,0.02199],[-0.03153,0.02133],[-0.03108,0.02072],[-0.03069,0.02017],[-0.03037,0.01971],[-0.03014,0.01934],[-0.02926,0.0183],[-0.02914,0.01805],[-0.02834,0.01711],[-0.02836,0.017],[-0.02762,0.01613],[-0.0273,0.0156],[-0.02719,0.01547],[-0.0266,0.01476],[-0.02605,0.01409],[-0.02555,0.01348],[-0.02511,0.01293],[-0.0247,0.01242],[-0.02435,0.01196],[-0.02403,0.01155],[-0.02378,0.01121],[-0.0236,0.01094],[-0.02347,0.01072],[-0.0222,0.00935],[-0.02213,0.00919],[-0.02213,0.00911],[-0.02166,0.00849],[-0.02104,0.00786],[-0.0212,0.00794],[-0.0201,0.00676],[-0.02032,0.00691],[-0.01932,0.00583],[-0.01964,0.00608]]},{"make":[2.23546,3.60764],"pmax":9.32405,"e":[1.78837,4.32917],"w":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,[-0.01464,0.03232],[-0.02224,0.04376],[-0.02632,0.04999],[-0.02936,0.05233],[-0.03188,0.05112],[-0.03408,0.0488],[-0.03603,0.04697],[-0.0378,0.04536],[-0.03941,0.04388],[-0.0409,0.04252],[-0.04229,0.04125],[-0.04358,0.04007],[-0.04479,0.03895],[-0.04593,0.03789],[-0.047,0.03689],[-0.04802,0.03593],[-0.04898,0.03502],[-0.0499,0.03415],[-0.05077,0.03332],[-0.0516,0.03252],[-0.0524,0.03175],[-0.05316,0.03102],[-0.05389,0.03031],[-0.05459,0.02963],[-0.05527,0.02897],[-0.05591,0.02834],[-0.05654,0.02772],[-0.05714,0.02714],[-0.05772,0.02657],[-0.05828,0.02601],[-0.05882,0.02548],[-0.05935,0.02496],[-0.05985,0.02445],[-0.06034,0.02396],[-0.05988,0.02349],[-0.05963,0.02233],[-0.05952,0.02126],[-0.05938,0.02018],[-0.05923,0.01924],[-0.05906,0.01831],[-0.05893,0.0174],[-0.05884,0.01651],[-0.05875,0.01569],[-0.05864,0.01487],[-0.05854,0.01407],[-0.05845,0.01328],[-0.05837,0.01251],[-0.0582,0.01177],[-0.05811,0.01105],[-0.05805,0.01024],[-0.05787,0.00955],[-0.05783,0.00891],[-0.05767,0.00812],[-0.05764,0.00753],[-0.05745,0.00677],[-0.05753,0.00628],[-0.05734,0.00553],[-0.05716,0.00482],[-0.057,0.0044],[-0.05685,0.00376],[-0.05689,0.00311],[-0.0569,0.00247],[-0.05682,0.00186],[-0.05664,0.00127],[-0.05634,0.00071],[-0.05615,0.00017],[-0.0561,-0.00033]]},{"make":[2.74276,4.06305],"pmax":10.56747,"e":[2.19421,4.87566],"w":[null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,null,[-0.02755,0.00905],[-0.04627,0.01984],[-0.05472,0.02468],[-0.05792,0.02809],[-0.05715,0.03083],[-0.05354,0.03316],[-0.05082,0.0352],[-0.04855,0.03704],[-0.04656,0.03871],[-0.04477,0.04025],[-0.04313,0.04168],[-0.04162,0.04301],[-0.04021,0.04426],[-0.0389,0.04544],[-0.03766,0.04655],[-0.03649,0.04761],[-0.03538,0.04862],[-0.03433,0.04958],[-0.03333,0.0505],[-0.03238,0.05137],[-0.03147,0.05222],[-0.03059,0.05302],[-0.02975,0.0538],[-0.02895,0.05455],[-0.02817,0.05527],[-0.02743,0.05597],[-0.0267,0.05664],[-0.02601,0.05729],[-0.02534,0.05792],[-0.02469,0.05853],[-0.02406,0.05913],[-0.02346,0.0597],[-0.02287,0.05929],[-0.02229,0.05913],[-0.0208,0.0591],[-0.0196,0.05904],[-0.01854,0.05898],[-0.01749,0.059],[-0.01646,0.05894],[-0.01545,0.05893],[-0.01452,0.05891],[-0.01358,0.05889],[-0.01267,0.05886],[-0.01179,0.05884],[-0.01092,0.05883],[-0.01008,0.05884],[-0.00927,0.05874],[-0.0084,0.05878],[-0.00761,0.05866],[-0.0069,0.05874],[-0.00603,0.05862],[-0.00541,0.0585],[-0.00456,0.05866],[-0.00376,0.05856],[-0.00323,0.05846],[-0.00245,0.05837],[-0.00169,0.05829],[-0.00096,0.05822],[-0.00025,0.05817],[0.00044,0.05813],[0.0011,0.0581],[0.00174,0.05809],[0.00234,0.05812],[0.00292,0.05814],[0.00347,0.0577]]}];
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
const lerp = (a, b, t) => a + (b - a) * t;
const hyp = Math.hypot;
const left = d => [d[1], -d[0]];
const dirOf = a => [Math.cos(a), Math.sin(a)];
const rot = (d, t) => { const l = left(d); return [d[0] * Math.cos(t) + l[0] * Math.sin(t), d[1] * Math.cos(t) + l[1] * Math.sin(t)]; };
const CUP = 4.25 / 36;
const spreadK = r => Math.pow(2, (50 - r) / 30);
const FILL = 1.05, PUTT_FILL = 1.6, T_DOWN = 0.42, WIN = 0.045, MU_GREEN = 0.55;
const pinYds = b => hyp(PIN[0] / S - b.x, PIN[1] / S - b.y);
const PUTT = { line: 3.1, lineP: 0.5, pace: 0.04, paceK: 0, tol: 0.33 };
const puttHalf = i => (PLAYER.pd && Number.isFinite(PLAYER.pd[i]) ? PLAYER.pd[i] : 0);
const puttLineSd = ft => PUTT.line * Math.pow(Math.max(1, ft) / 10, PUTT.lineP) * spreadK(PLAYER.r.putting + puttHalf(0)) * DEG;
const puttPaceSd = ft => (PUTT.pace + PUTT.paceK * ft) * spreadK(PLAYER.r.putting + puttHalf(1));
const Phi = z => { const t = 1 / (1 + 0.3275911 * Math.abs(z) / Math.SQRT2), y = 1 - ((((1.061405429 * t - 1.453152027) * t + 1.421413741) * t - 0.284496736) * t + 0.254829592) * t * Math.exp(-z * z / 2); return z >= 0 ? (1 + y) / 2 : (1 - y) / 2; };
const probit = (() => {
const a = [-39.69683028665376, 220.9460984245205, -275.9285104469687, 138.357751867269, -30.66479806614716, 2.506628277459239];
const b = [-54.47609879822406, 161.5858368580409, -155.6989798598866, 66.80131188771972, -13.28068155288572];
const c = [-0.007784894002430293, -0.3223964580411365, -2.400758277161838, -2.549732539343734, 4.374664141464968, 2.938163982698783];
const d = [0.007784695709041462, 0.3224671290700398, 2.445134137142996, 3.754408661907416];
const q = p => {
if (p < 0.02425) { const t = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * t + c[1]) * t + c[2]) * t + c[3]) * t + c[4]) * t + c[5]) / ((((d[0] * t + d[1]) * t + d[2]) * t + d[3]) * t + 1); }
if (p > 1 - 0.02425) return -q(1 - p);
const t = p - 0.5, r = t * t; return ((((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * t) / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
};
return q;
})();
const NQ = Array.from({ length: 32 }, (_, i) => probit((i + 0.5) / 32));
const PUTT_BEST = { on: true, k: [[2, 0.99], [3, 0.9735], [4, 0.924], [5, 0.888], [6, 0.879], [8, 0.888], [10, 0.892], [12, 0.872], [15, 0.873], [20, 0.876], [30, 0.883], [45, 0.855]], kp: [[3, 0.0025], [4, 0.0042], [6, 0.001], [8, 0], [12, 0.002], [20, 0]] };
try { const q = new URLSearchParams(location.search).get('puttbest'); if (q) PUTT_BEST.on = q !== 'old'; } catch (e) { }
const alongT = (T, x) => { if (x <= T[0][0]) return T[0][1]; for (let i = 1; i < T.length; i++) if (x <= T[i][0]) return lerp(T[i - 1][1], T[i][1], (x - T[i - 1][0]) / (T[i][0] - T[i - 1][0])); return T[T.length - 1][1]; };
const bestK = (ft, pk) => alongT(PUTT_BEST.k, ft) + alongT(PUTT_BEST.kp, ft) * (0.04 - pk) * 1000;
const puttSds = z => { const ft = hyp(PIN[0] / S - z.x, PIN[1] / S - z.y) * 3; return [puttLineSd(ft), puttPaceSd(ft)]; };
function* chanceG(z, [th, pk]) {
if (z.chance != null) return z.chance;
const b = { x: z.x, y: z.y }, make = z.make, d = dirOf(z.aim);
let chance = 0;
if (make) {
const cls = function* (E, off = 0) { yield; return simulate({ putt: true, x: b.x, y: b.y, dir: off ? rot(d, off) : d, v0: Math.sqrt(2 * MU_GREEN * Math.max(0.005, E)) }).holed ? 2 : 0; };
const amax = Math.atan((2.5 * CUP) / Math.max(0.3, pinYds(b))), st4 = amax / 5;
const drops = function* (E, a) { return (yield* cls(E, a)) === 2; };
const lo0 = make[0] * Math.max(0.2, 1 - 2.5 * pk), hi0 = make[1] * (1 + 2.5 * pk), K = 7, W = [];
for (let j = 0; j < K; j++) {
const E = lo0 + ((hi0 - lo0) * j) / (K - 1); let f = null, l = null;
for (let i = -5; i <= 5; i++) if (yield* drops(E, i * st4)) { if (f === null) f = i; l = i; }
if (f === null) { W.push([E, 0, 0]); continue; }
const ref = function* (a, o) { for (let t = 0; t < 2; t++) { const m = (a + o) / 2; if (yield* drops(E, m)) a = m; else o = m; } return (a + o) / 2; };
W.push([E, f > -5 ? yield* ref(f * st4, (f - 1) * st4) : -amax, l < 5 ? yield* ref(l * st4, (l + 1) * st4) : amax]);
}
const win = E => { const t = ((E - lo0) / (hi0 - lo0)) * (K - 1), i = clamp(t | 0, 0, K - 2), u = t - i; return [lerp(W[i][1], W[i + 1][1], u), lerp(W[i][2], W[i + 1][2], u)]; };
let sum = 0, top = 0; const NU = 16;
for (let i = 0; i < NU; i++) { let one = 0; for (const q of NQ) {
const E = (make[0] + ((make[1] - make[0]) * (i + 0.5)) / NU) * Math.max(0.2, 1 + pk * q);
if (E < lo0 || E > hi0) continue;
const [lo, hi] = win(E); if (hi > lo) one += Phi(hi / th) - Phi(lo / th);
} sum += one; top = Math.max(top, one); }
z.even = sum / (NU * NQ.length); z.best = top / NQ.length;
chance = PUTT_BEST.on ? Math.min(0.995, z.best * bestK(pinYds(b) * 3, pk)) : z.even;
}
return (z.chance = chance);
}
const PUTT_SD_MS = 40;
const PUTT_SD_LONG = 22, PUTT_SD_LINK = 0.2, PUTT_SD_P = [0.4, 0.6];
const puttSdMs = (P, app) => { const lo = PUTT_SD_LONG + PUTT_SD_LINK * ((Number.isFinite(app) ? clamp(app, 40, 99) : 75) - 75);
return lo + (PUTT_SD_MS - lo) * clamp((P - PUTT_SD_P[0]) / (PUTT_SD_P[1] - PUTT_SD_P[0]), 0, 1); };
const PUTT_AP = { on: PUTT_RULES, box: false, floor: 25, leave: [4, 8], loose: 66, full: 55, lag: null };
try { const q = new URLSearchParams(location.search); PUTT_AP.on = q.get('putt') === 'aplus' || (PUTT_AP.on && q.get('putt') !== 'old'); PUTT_LOOK.on = q.get('putt') !== 'old'; PUTT_AP.box = q.get('puttbox') === '1';
for (const k of ['floor', 'loose', 'full']) { const v = +q.get('putt' + k); if (q.get('putt' + k) != null && v > 0) PUTT_AP[k] = v; }
const lv = (q.get('puttleave') || '').split('-').map(Number); if (lv.length === 2 && lv[0] >= 0 && lv[1] >= lv[0]) PUTT_AP.leave = lv;
} catch (e) { }
const puttAP = () => PUTT_AP.on && !TUTOR;
const PUTT_SET = { pick: 'B', B: { part: 0.5, min: 28, cut: 0.2737, lag: [3, 6, 75] }, A: { part: 1, min: 25, cut: 0.2454, lag: [2.5, 6, 66] }, 137: { part: 0, min: 32, cut: 0.4, lag: null } };
const PUTT_ONE = { on: true, hand: 40, min: 32, cut: 0.4, rate: 'near', near: [12, 20], part: 0, fig: 0.1, at: [0.7, 0.88] };
const puttSet = k => { const { lag, ...o } = PUTT_SET[k]; Object.assign(PUTT_ONE, o); PUTT_AP.lag = lag; PUTT_SET.pick = k; };
puttSet(PUTT_SET.pick);
try { const q = new URLSearchParams(location.search), v = q.get('make'), k = (q.get('putting') || '').toUpperCase(); if (PUTT_SET[k] && k !== 'PICK') puttSet(k); if (v === 'old') { PUTT_ONE.on = false; PUTT_AP.lag = null; } else if (['now', 'tour', 'near'].includes(v)) PUTT_ONE.rate = v;
{ const n = (q.get('makenear') || '').split('-').map(Number); if (n.length === 2 && n[0] > 0 && n[1] > n[0]) PUTT_ONE.near = n; }
for (const k of ['hand', 'min', 'cut', 'fig']) { const n = +q.get('make' + k); if (q.get('make' + k) != null && n > 0) PUTT_ONE[k] = n; }
} catch (e) { }
const puttOne = () => PUTT_ONE.on && puttAP();
const handIn = w => 2 * Phi(w / 2 / msToBar(PUTT_ONE.hand)) - 1, handW = q => 2 * msToBar(PUTT_ONE.hand) * probit((1 + q) / 2);
const oneWidth = q => (q >= PUTT_ONE.cut ? handW(q) : lerp(msToBar(PUTT_ONE.min), handW(PUTT_ONE.cut), q / PUTT_ONE.cut));
const msToBar = ms => ms / 1000 / PUTT_FILL;
function puttTarget(Z, pm) {
if (!Z || !Z.make) return null;
const P = clamp(puttChance(Z), 0.01, 0.995), sd = puttSdMs(P, puttApp()), half = msToBar(sd * probit((1 + P) / 2));
const z0 = Z.make[0] / pm, z1 = Math.min(Z.make[1] / pm, 1);
if (z1 <= z0 + 1e-4) return { make: null, chance: 0, beyond: true };
const c = (z0 + z1) / 2, m = [Math.max(z0, c - half), Math.min(z1, c + half)];
const ch = clamp(2 * Phi((m[1] - m[0]) / 2 / msToBar(sd)) - 1, 0.01, 0.995);
if (puttOne()) {
const f2 = msToBar(PUTT_AP.floor), w0 = m[1] - m[0];
const now = w0 < f2 - 1e-9 ? handIn(f2) * clamp(ch / (2 * Phi(f2 / 2 / msToBar(sd)) - 1), 0.01, 1) : handIn(w0), N = PUTT_ONE.near;
const q = clamp(PUTT_ONE.rate === 'tour' ? P : PUTT_ONE.rate === 'near' ? lerp(P, now, lerp(PUTT_ONE.part, 1, clamp((pinYds(st.ball) * 3 - N[0]) / (N[1] - N[0]), 0, 1))) : now, 0.01, 0.995);
const w = oneWidth(q), long = q < PUTT_ONE.cut, die = long ? clamp(q / handIn(w), 0.01, 1) : 1;
let lo = c - w / 2, hi = c + w / 2; if (hi > 1) { lo -= hi - 1; hi = 1; } lo = Math.max(lo, 0);
return { make: [lo, hi], chance: q, die, sure: long, P: q, mid: c };
}
if (puttAP()) {
const fl = msToBar(PUTT_AP.floor / 2);
if (m[1] - m[0] < 2 * fl - 1e-9) {
const die = clamp(ch / (2 * Phi(fl / msToBar(sd)) - 1), 0.01, 1);
let lo = c - fl, hi = c + fl; if (hi > 1) { lo -= hi - 1; hi = 1; } lo = Math.max(lo, 0);
return { make: [lo, hi], chance: die, die, sure: true, P: ch, mid: c };
}
return { make: m, chance: null, die: 1, sure: false, P: ch, mid: c };
}
return { make: m, chance: ch };
}
const puttChance = z => { let g = chanceG(z, puttSds(z)), s; do s = g.next(); while (!s.done); return s.value; }, had = new Map();
G.puttOdds = (t, r) => { const k = t + ':' + r; if (!had.has(k)) { PLAYER.t.putting = t; PLAYER.r.putting = r; let sum = 0;
for (W of GREENS) { const T = puttTarget({ x: st.ball.x, y: st.ball.y, aim: 0, make: W.make, chance: null }, W.pmax); sum += T.P == null ? T.chance : T.P; } had.set(k, sum / GREENS.length); } return had.get(k); };
})();
