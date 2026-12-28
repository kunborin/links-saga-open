(function () {
const G = (window.G = window.G || {});
const T = {
tee: [[106.0, 3.36], [141.3, 3.524], [162.3, 3.524], [187.1, 3.543], [208.6, 3.625], [237.9, 3.625], [289.3, 3.625], [327.1, 4.013], [379.7, 4.013], [424.6, 4.226], [468.4, 4.492], [530.6, 4.603], [577.9, 4.736]],
fairway: [[6.4, 2.154], [14.8, 2.264], [23.5, 2.5], [34.8, 2.562], [44.7, 2.604], [54.8, 2.691], [70.2, 2.691], [90.7, 2.815], [113.2, 2.815], [136.5, 3.02], [162.2, 3.213], [186.1, 3.31], [211.8, 3.561], [238.0, 3.561], [262.5, 3.691], [286.7, 3.747], [318.6, 3.847]],
rough: [[17.4, 2.488], [24.4, 2.655], [34.4, 2.85], [44.7, 2.859], [55.1, 2.902], [69.1, 3.035], [88.7, 3.159], [113.0, 3.242], [137.1, 3.412], [162.3, 3.517], [186.8, 3.517], [211.6, 3.517], [236.2, 3.699], [263.2, 3.763], [286.2, 3.917], [324.6, 4.328]],
sand: [[15.4, 2.62], [22.7, 2.627], [78.0, 3.333], [128.7, 3.8], [176.9, 4.034], [220.4, 4.281]],
recovery: [[17.4, 2.133], [26.2, 2.635], [36.7, 2.635], [122.7, 3.278], [178.3, 3.471], [221.2, 3.933]],
green: [[1, 1.0], [2, 1.01], [3, 1.04], [4, 1.13], [5, 1.23], [6, 1.34], [7, 1.42], [8, 1.5], [9, 1.56], [10, 1.61], [15, 1.78], [20, 1.87], [30, 1.98], [40, 2.06], [50, 2.14], [60, 2.21], [90, 2.4]],
};
const LIES = { 1: 'tee', 2: 'fairway', 3: 'fairway', 4: 'green', 5: 'rough', 6: 'recovery', 7: 'recovery', 8: 'sand', 9: 'recovery', 10: 'recovery', 11: 'recovery' };
const lie = code => LIES[code] || 'rough';
const interp = (tab, x) => {
if (x <= tab[0][0]) return tab[0][1];
for (let i = 1; i < tab.length; i++) if (x <= tab[i][0]) { const [a, pa] = tab[i - 1], [b, pb] = tab[i]; return pa + (pb - pa) * (x - a) / (b - a); }
return tab[tab.length - 1][1];
};
const expected = (l, yards) => {
const name = typeof l === 'number' ? lie(l) : l, tab = SG.T[name] || SG.T.rough;
if (name === 'green') return interp(tab, Math.max(0, yards) * 3);
return interp(tab, Math.max(0, yards));
};
const cat = (k, par, l0, d0) => (l0 === 4 ? 'putt' : k === 0 && par > 3 ? 'ott' : d0 > 30 ? 'app' : 'arg');
function hole(shots, par) {
const out = { ott: 0, app: 0, arg: 0, putt: 0, n: { ott: 0, app: 0, arg: 0, putt: 0 } };
if (!Array.isArray(shots) || !shots.length || shots.some(s => !Array.isArray(s) || s.length < 5)) return null;
shots.forEach((s, k) => {
const [, l0, l1, , d0, pen] = s, nx = shots[k + 1];
const before = expected(k === 0 ? 1 : l0, d0);
const after = l1 === 0 ? 0 : nx ? expected(nx[1], nx[4]) : expected(l1, d0);
const c = cat(k, par, l0, d0);
out[c] += before - after - 1 - (pen ? 1 : 0); out.n[c]++;
});
return out;
}
const SG = { T, expected, lie, hole, cat, CATS: [['ott', 'Off the tee'], ['app', 'Approach'], ['arg', 'Around the green'], ['putt', 'Putting']] };
G.SG = SG;
})();
