(function () {
const Rig = G.Rig, V = Rig.V;
const base = {}; for (const k in Rig.poses.watch) base[k] = Rig.poses.watch[k].slice();
const UP = 4.5, LO = 4.0;
const ik = (S, T, pole) => {
const d = V.sub(T, S), L = Math.min(Math.hypot(...d), UP + LO - 0.05), n = V.norm(d);
const x = (UP * UP - LO * LO + L * L) / (2 * L), h = Math.sqrt(Math.max(0, UP * UP - x * x));
const pp = V.norm(V.sub(pole, V.mul(n, V.dot(pole, n))));
return [V.add(V.add(S, V.mul(n, x)), V.mul(pp, h)), V.add(S, V.mul(n, L))];
};
const make = o => {
const p = {}; for (const k in base) p[k] = base[k].slice();
if (o.lift) { p.shL = V.add(p.shL, o.lift); p.shR = V.add(p.shR, [-o.lift[0], o.lift[1], o.lift[2]]); }
if (o.L) [p.elL, p.handL] = ik(p.shL, o.L[0], o.L[1]);
if (o.R) [p.elR, p.handR] = ik(p.shR, o.R[0], o.R[1]);
if (o.face) p.face = V.norm(o.face);
if (o.lean) for (const k of ['chest', 'shL', 'shR', 'neck', 'head', 'elL', 'elR', 'handL', 'handR']) p[k] = V.add(p[k], V.mul(o.lean, (p[k][1] - 15) / 12));
return p;
};
const out = (x, y, z) => [x, y, z];
const UPV = [0.8, 2.0, 0];
const poses = {
stand: (() => { const p = {}; for (const k in Rig.poses.stand) if (k !== 'bag') p[k] = Rig.poses.stand[k].slice(); return p; })(),
watch: base,
clapOpen: make({ L: [[2.5, 21.2, 4.4], out(1, -0.7, 0)], R: [[-2.5, 21.2, 4.4], out(-1, -0.7, 0)], face: [0, 0.04, 1] }),
clapShut: make({ L: [[0.5, 21.5, 4.9], out(1, -0.7, 0)], R: [[-0.5, 21.5, 4.9], out(-1, -0.7, 0)], face: [0, 0.04, 1] }),
cheer: make({ lift: UPV, L: [[10.4, 31.5, 0.8], out(1, -0.6, 0)], R: [[-10.4, 31.5, 0.8], out(-1, -0.6, 0)], face: [0, 0.32, 0.95], lean: [0, 0, -0.5] }),
cheer2: make({ lift: UPV, L: [[9.7, 32.2, 1.0], out(1, -0.6, 0)], R: [[-9.7, 32.2, 1.0], out(-1, -0.6, 0)], face: [0, 0.32, 0.95], lean: [0, 0, -0.5] }),
groan: make({ L: [[1.9, 29.3, 0.9], out(1, 0.3, 0.6)], R: [[-1.9, 29.3, 0.9], out(-1, 0.3, 0.6)], face: [0, -0.38, 0.92], lean: [0, 0, 0.4] }),
hips: make({ L: [[4.3, 15.8, -0.3], out(1, 0, -0.35)], R: [[-4.3, 15.8, -0.3], out(-1, 0, -0.35)], face: [0, -0.3, 0.95] }),
pumpLow: make({ R: [[-3.3, 19.6, 3.6], out(-0.3, -1, 0.2)], face: [0, 0, 1] }),
pumpHigh: make({ lift: [0.4, 1.0, 0], R: [[-8.4, 28.6, 1.8], out(-1, -1, 0)], face: [0, 0.12, 1], lean: [0, 0, -0.3] }),
tip: make({ R: [[-4.7, 30.6, 1.2], out(-1, -0.5, 0)], face: [0, 0.02, 1] }),
wave: make({ lift: [0, 1.4, 0], R: [[-9.6, 30.6, 1.2], out(-1, -0.6, 0)], face: [0, 0.1, 1] }),
};
const SEQ = {
birdie: [['cheer', 0.28], ['cheer2', 0.24], ['cheer', 0.28], ['cheer2', 0.24], ['pumpHigh', 0.3], ['tip', 1.0], ['wave', 0.7]],
holed: [['pumpLow', 0.16], ['pumpHigh', 0.18], ['pumpLow', 0.16], ['pumpHigh', 0.45], ['tip', 1.0]],
tapin: [['tip', 0.9]],
good: [['pumpLow', 0.2], ['pumpHigh', 0.5]],
groan: [['groan', 1.4], ['hips', 0.8]],
hips: [['hips', 1.4]],
applause: [['clapOpen', 0.11], ['clapShut', 0.11]],
};
const react = (kind, t) => {
const q = SEQ[kind]; if (!q || t < 0) return null;
if (kind === 'applause') return q[Math.floor(t / 0.11) % 2][0];
for (const [p, d] of q) { if (t < d) return p; t -= d; }
return null;
};
G.Anim = { poses, react, KINDS: Object.keys(SEQ), seq: SEQ, ik };
})();
