(function () {
const G = window.G;
const sl = (b, s) => (s <= 0.5 ? b - (1 - 2 * s) * b * (1 - b) : b + (2 * s - 1) * ((b <= 0.25 ? ((16 * b - 12) * b + 4) * b : Math.sqrt(b)) - b));
G.makeGrade = (o) => {
const s = o.sat ?? 1, k = o.con ?? 1, br = o.bri ?? 1, a = o.tintA ?? 0;
const t = o.tint ? G.hex(o.tint).map(v => v / 255) : [0.5, 0.5, 0.5];
const c01 = v => (v < 0 ? 0 : v > 1 ? 1 : v);
return (r, g, b) => {
r /= 255; g /= 255; b /= 255;
let r1 = c01((0.213 + 0.787 * s) * r + (0.715 - 0.715 * s) * g + (0.072 - 0.072 * s) * b);
let g1 = c01((0.213 - 0.213 * s) * r + (0.715 + 0.285 * s) * g + (0.072 - 0.072 * s) * b);
let b1 = c01((0.213 - 0.213 * s) * r + (0.715 - 0.715 * s) * g + (0.072 + 0.928 * s) * b);
r1 = c01(((r1 - 0.5) * k + 0.5) * br); g1 = c01(((g1 - 0.5) * k + 0.5) * br); b1 = c01(((b1 - 0.5) * k + 0.5) * br);
if (a) { r1 += (sl(r1, t[0]) - r1) * a; g1 += (sl(g1, t[1]) - g1) * a; b1 += (sl(b1, t[2]) - b1) * a; }
return [Math.round(r1 * 255), Math.round(g1 * 255), Math.round(b1 * 255)];
};
};
G.GOLDEN = {
light: { sun: [-1, -0.42], elev: 0.62, slopeGain: 6.5, sunTint: [1.07, 0.99, 0.88], shadowTint: [0.46, 0.47, 0.76], faceLight: -0.25, faceSelfShadow: 0.5, shadowAlpha: 0.92 },
grade: { sat: 1.08, con: 1.08, bri: 1.01, tint: '#ff9358', tintA: 0.14 },
};
})();
