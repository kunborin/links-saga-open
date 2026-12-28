(function () {
const Rig = G.Rig, V = Rig.V, P = Rig.poses;
const ease = t => t * t * (3 - 2 * t);
const mid = p => V.lerp(p.handL, p.handR, 0.5);
const d0 = V.norm(V.sub(P.address.club, mid(P.address)));
const d1 = (() => { const x = [-1, 0, -0.18]; const k = V.dot(x, d0); return V.norm(V.sub(x, V.mul(d0, k))); })();
const LEN = 14, D = Math.PI / 180;
const clubDir = a => V.add(V.mul(d0, Math.cos(a)), V.mul(d1, Math.sin(a)));
const arcAdd = (o, arc, k) => {
for (const j of ['handL', 'handR']) o[j] = V.add(o[j], V.mul(arc, k));
for (const j of ['elL', 'elR']) o[j] = V.add(o[j], V.mul(arc, k * 0.5));
return o;
};
const back = t => {
const e = ease(Math.min(1, t));
const o = arcAdd(Rig.lerpPose(P.address, P.top, Math.min(1, t) < 1 ? e : 1 + (t - 1) * 0.6), [-3.2, -2.0, -1.2], Math.sin(Math.PI * Math.min(1, e)));
return [o, Math.min(1, t) * 270 * D + Math.max(0, t - 1) * 150 * D];
};
const withClub = (o, ang) => { o.club = V.add(mid(o), V.mul(clubDir(ang), LEN)); return o; };
const S = (Rig.SWINGS = {
classic: null,
compact: { back: 168, dT: [-0.3, 1, -0.42], bArc: [-1.0, -0.4, 0.4], thru: 168, dF: [0.3, 1, -0.3], tArc: [2.4, -0.6, 0.6],
top: [P.address, { chest: [-0.1, 23.5, -6.8], shL: [2.4, 23.5, -4.4], shR: [-2.6, 24.4, -8.8], hipL: [2.5, 16.0, -10.0], hipR: [-2.4, 16, -11.0] }, [-5.8, 22.4, -7.6], [0.2, -1, 0.8], [-0.4, -1, -0.8]],
fin: [P.finish, { chest: [1.8, 23.6, -8.8], shL: [2.4, 24.4, -12.2], shR: [3.0, 24.0, -5.6], neck: [2.0, 26.0, -8.4], head: [2.2, 28.6, -8.0], face: [0.92, -0.12, 0.36], ankleR: [-2.6, 2.2, -8.8], toeR: [-1.6, 0.5, -7.0], kneeR: [-0.6, 8.6, -7.6], hipR: [0.6, 16.2, -6.8] }, [6.6, 25.4, -15.2], [0.2, -1, -0.6], [0.2, -1, 0.6]] },
flowing: { back: 220, dT: [-0.1, 0.6, 0.6], bArc: [-5.6, -3.4, -0.6], thru: 318, dF: [-0.35, -0.62, 0.95], tArc: [4.2, -1.2, 1.0],
top: [P.top, { ankleL: [2.0, 3.8, -8.6], toeL: [2.8, 0.7, -6.2], kneeL: [-0.8, 9.0, -5.2], hipL: [0.4, 16.5, -7.0], hipR: [-2.2, 16.3, -12.8], chest: [-3.4, 23.9, -8.6], shL: [-3.3, 24.7, -5.9], shR: [-2.8, 26.2, -12.2], neck: [-2.1, 26.5, -5.5], head: [-2.0, 29.1, -3.4] }, [-7.2, 34.2, -13.4], [-0.8, -0.6, -1.3], [-0.4, -0.6, -1]],
fin: [P.finish, { ankleR: [-4.2, 4.4, -6.6], toeR: [-5.0, 1.0, -6.2], kneeR: [0.6, 8.6, -5.4], hipL: [4.8, 16.6, -10.0], hipR: [4.2, 16.4, -5.6], chest: [2.0, 24.0, -9.8], shL: [0.4, 25.4, -13.2], shR: [2.4, 24.4, -6.6], neck: [1.4, 26.4, -10.6], head: [1.0, 28.8, -11.4], face: [0.96, 0.2, 0.12] }, [-2.4, 31.4, -15.0], [0.3, 0.6, -1], [1, 0.5, 0.3]] },
upright: { back: 222, dT: [0.25, 1, -0.05], bArc: [-3.6, 0.6, -0.6], thru: 250, dF: [-0.45, 0.8, 1], tArc: [3.4, 0.4, 1.0],
top: [P.top, { chest: [-0.2, 24.4, -7.2], shL: [0.8, 25.0, -3.9], shR: [-1.0, 26.6, -10.0], neck: [0, 26.8, -5.2], head: [-0.1, 29.3, -3.5], hipL: [2.1, 16.6, -9.0], hipR: [-2.1, 16.6, -11.6] }, [-4.0, 34.2, -7.0], [-0.2, 0, 1], [-0.4, -0.4, -1]],
fin: [P.finish, { chest: [2.4, 25.0, -9.2], shL: [2.4, 26.6, -12.4], shR: [3.2, 25.8, -6.0], neck: [2.6, 27.4, -9.0], head: [2.8, 30.0, -9.0], face: [0.98, 0.16, 0.14], hipL: [2.4, 17.0, -11.4], hipR: [2.0, 16.8, -6.8] }, [1.6, 35.6, -12.6], [0.2, 0, -1], [0.4, 0.2, 1]] },
held: { back: 262, dT: [-0.6, 0.1, -0.7], bArc: [-3.0, -3.0, -3.2], thru: 118, dF: [0.15, 0.02, -1], tArc: [2.8, -1.2, 1.6],
top: [P.top, { chest: [-0.4, 23.0, -8.0], shL: [-0.4, 22.8, -3.8], shR: [-0.6, 24.2, -11.8], head: [-0.4, 28.0, -3.7], neck: [-0.2, 25.6, -5.4], hipL: [1.6, 16.2, -8.2], hipR: [-1.8, 16.1, -12.2] }, [-5.5, 28.4, -12.8], [-0.4, 0.2, 0.8], [-0.4, -1, -0.8]],
fin: [P.finish, { ankleR: [-2.6, 2.6, -8.8], toeR: [-1.9, 0.5, -7.4], kneeL: [3.8, 8.6, -9.4], kneeR: [-0.2, 8.4, -8.0], hipL: [2.6, 16.2, -11.8], hipR: [1.0, 16.0, -7.0], chest: [2.4, 23.0, -10.0], shL: [1.8, 23.4, -13.6], shR: [3.6, 23.8, -7.0], neck: [2.4, 25.6, -9.4], head: [2.6, 28.0, -8.8], face: [0.95, -0.06, -0.3] }, [5.0, 17.6, -19.2], [0, -1, -0.2], [0.4, -1, 0.2]] },
});
const LIM = 10.45, UP = 5.3, LO = 5.2, Z = [0, 0, 0];
const arm = (S, T, pole) => { const d = V.sub(T, S), l = Math.min(Math.hypot(...d), LIM), n = V.norm(d), x = (UP * UP - LO * LO + l * l) / (2 * l), h = Math.sqrt(Math.max(0, UP * UP - x * x)), b = V.norm(V.sub(pole, V.mul(n, V.dot(pole, n)))); return [V.add(V.add(S, V.mul(n, x)), V.mul(b, h)), V.add(S, V.mul(n, l))]; };
const keyPose = (from, set, hand, poleL, poleR, dir) => {
const p = Object.assign({}, from, set), g = V.mul(dir, 0.55), near = (s, k) => { const o = V.add(hand, V.mul(g, k)), d = V.sub(o, s), l = Math.hypot(...d); if (l > LIM) hand = V.sub(V.add(s, V.mul(d, LIM / l)), V.mul(g, k)); };
for (let i = 0; i < 40; i++) { near(p.shL, -1); near(p.shR, 1); }
[p.elL, p.handL] = arm(p.shL, V.sub(hand, g), poleL); [p.elR, p.handR] = arm(p.shR, V.add(hand, g), poleR); return p;
};
const dirAt = (a, bias, k) => V.norm(V.add(clubDir(a), V.mul(bias, k)));
for (const k in S) if (S[k]) { const s = S[k], t = V.norm(s.dT), f = V.norm(s.dF); s.bB = V.sub(t, dirAt(s.back * D, Z, 0)); s.tB = V.sub(f, dirAt(-s.thru * D, Z, 0)); s.T = keyPose(...s.top, t); s.E = keyPose(...s.fin, f); }
const styled = (s, stage, t, p) => {
const put = (o, dir) => { o.club = V.add(mid(o), V.mul(dir, LEN)); return Object.defineProperty(o, 'swinging', { value: 1 }); };
const up = t => { const m = Math.min(1, t), e = ease(m); return [arcAdd(Rig.lerpPose(P.address, s.T, m < 1 ? e : 1 + (t - 1) * 0.6), s.bArc, Math.sin(Math.PI * e)), m * s.back * D + Math.max(0, t - 1) * 60 * D, m]; };
if (stage === 'back') { const [o, a, m] = up(t); return put(o, dirAt(a, s.bB, ease(m))); }
if (stage === 'down') {
const [top, a, m] = up(p), d = Math.min(1, Math.max(0, t)), k = 1 - Math.pow(d, 1.9);
return put(arcAdd(Rig.lerpPose(top, P.impact, ease(d)), [-2.6, -2.4, -0.6], Math.sin(Math.PI * d) * Math.min(1, p)), dirAt(a * k, s.bB, ease(m) * k * k));
}
const q = Math.min(1, Math.max(0.25, p * 1.05)), f = Math.min(1, Math.max(0, t)), k = 1 - Math.pow(1 - f, 1.6);
return put(arcAdd(Rig.lerpPose(P.impact, Rig.lerpPose(P.impact, s.E, q), ease(f)), s.tArc, Math.sin(Math.PI * f) * q), dirAt(-s.thru * D * q * k, s.tB, q * k * k));
};
Rig.styled = (pose, style) => (S[style] && Array.isArray(pose.swinging) ? styled(S[style], ...pose.swinging) : pose);
Rig.swing = (stage, t, p = 1, style) => (S[style] ? styled(S[style], stage, t, p) : Object.defineProperty(classic(stage, t, p), 'swinging', { value: [stage, t, p] }));
const classic = (stage, t, p) => {
if (stage === 'back') { const [o, a] = back(t); return withClub(o, a); }
if (stage === 'down') {
const [top, ta] = back(p), d = Math.min(1, Math.max(0, t));
const o = arcAdd(Rig.lerpPose(top, P.impact, ease(d)), [-2.6, -2.4, -0.6], Math.sin(Math.PI * d) * Math.min(1, p));
return withClub(o, ta * (1 - Math.pow(d, 1.9)));
}
const s = Math.min(1, Math.max(0.25, p * 1.05)), f = Math.min(1, Math.max(0, t));
const end = Rig.lerpPose(P.impact, P.finish, s);
const o = arcAdd(Rig.lerpPose(P.impact, end, ease(f)), [2.4, -1.5, 1.2], Math.sin(Math.PI * f) * s);
return withClub(o, -300 * D * s * (1 - Math.pow(1 - f, 1.6)));
};
Rig.putt = a => {
const o = Rig.lerpPose(P.putt, P.putt, 0);
const sh = [0, 23.2, -6.0], r = a * 0.42, c = Math.cos(r), s = Math.sin(r);
const rot = q => { const v = V.sub(q, sh); return V.add(sh, [v[0] * c - v[1] * s, v[0] * s + v[1] * c, v[2]]); };
for (const j of ['handL', 'handR', 'elL', 'elR', 'club']) o[j] = rot(o[j]);
return Object.defineProperty(o, 'swinging', { value: 1 });
};
})();
