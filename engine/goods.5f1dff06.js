(function () {
const W = typeof window !== 'undefined' ? window : globalThis, G = (W.G = W.G || {});
const GROUPS = {
colour: { name: 'Ball colour', one: true, plain: 'White', plainIs: 'What you began with.', is: 'Your ball, on every shot.' },
marker: { name: 'Marker', one: true, plain: 'No marker', plainIs: 'Your ball stays put.', is: 'Marks your ball on the green.' },
cover: { name: 'Headcover', one: true, plain: "Your caddie's own", plainIs: 'As your caddie likes.', is: 'On the driver in the bag.' },
bag: { name: 'Bag', one: true, plain: "Your caddie's own", plainIs: 'As your caddie likes.', is: 'Your caddie carries it.' },
'room-walls': { name: 'Walls', one: true, kin: true }, 'room-window': { name: 'Window', one: true, kin: true }, 'room-case': { name: 'Trophy case', one: true, kin: true }, 'room-photo': { name: 'Photo frame', one: true, kin: true },
'room-chairs': { name: 'Chairs', one: true, kin: true }, 'room-rug': { name: 'Rug', one: true, kin: true }, 'room-lamp': { name: 'Lamp', one: true, kin: true }, 'room-mat': { name: 'Putting mat', one: true },
};
const LIST = [
{ id: 'colour.yellow', group: 'colour', name: 'Yellow', price: 1, looks: { w: '#fffbb0', W: '#ffe92e', s: '#c9a010' } },
{ id: 'colour.orange', group: 'colour', name: 'Orange', price: 1, looks: { w: '#ffd09a', W: '#ff8f1f', s: '#b9500a' } },
{ id: 'colour.pink', group: 'colour', name: 'Pink', price: 1, looks: { w: '#ffd3ea', W: '#ff77bd', s: '#b83c80' } },
{ id: 'colour.red', group: 'colour', name: 'Matte red', price: 2, looks: { w: '#ff8272', W: '#f0382e', s: '#9c1a1a' } },
{ id: 'colour.two', group: 'colour', name: 'Two-tone', price: 2, looks: { w: '#ffffff', W: '#f3f1ea', s: '#b8b8c2', x: '#7db4ff', X: '#2f78ee', y: '#1c4aa4' } },
{ id: 'marker.penny', group: 'marker', name: 'Copper penny', price: 1, looks: { on: ['.dddd.', 'dWccCd', 'dcssCd', 'dccCCd', '.dddd.'], pal: { c: '#b8652f', C: '#8a431b', W: '#f0b283', s: '#8a431b' }, a: '#c07038', b: '#f0b283' } },
{ id: 'marker.silver', group: 'marker', name: 'Silver dollar', price: 1, looks: { on: ['.dddd.', 'dcccsd', 'dcsssd', 'dcsssd', '.dddd.'], pal: { c: '#c3cad3', C: '#8d97a4', W: '#ffffff', s: '#9aa4b0' }, a: '#bcc4ce', b: '#ffffff' } },
{ id: 'marker.chip', group: 'marker', name: 'Poker chip', price: 2, looks: { on: ['.dddd.', 'drWWrd', 'dWrrWd', 'drWWrd', '.dddd.'], pal: { r: '#d2322c', W: '#fff4e2' }, a: '#d2322c', b: '#fff4e2' } },
{ id: 'marker.clover', group: 'marker', name: 'Lucky clover', price: 2, looks: { on: ['.dddd.', 'dWggWd', 'dggggd', 'dWggWd', '.dddd.'], pal: { W: '#fffbe8', g: '#1f9440' }, a: '#1f9440', b: '#fffbe8' } },
{ id: 'marker.ladybird', group: 'marker', name: 'Ladybird', price: 2, looks: { on: ['.dddd.', 'drkrkd', 'drrrkd', 'drkrkd', '.dddd.'], pal: { r: '#e8382e', k: '#2a2024', W: '#ffffff' }, a: '#e8382e', b: '#2a2024' } },
{ id: 'marker.star', group: 'marker', name: 'Gold star', price: 2, looks: { on: ['.nnnn.', 'nnYYnn', 'nYYYYn', 'nnYYnn', '.nnnn.'], pal: { n: '#24356e', Y: '#ffd84a' }, a: '#24356e', b: '#ffcf3a' } },
{ id: 'marker.daisy', group: 'marker', name: 'Daisy', price: 3, looks: { on: ['.WddW.', 'WWWWWW', '.WYYW.', 'WWWWWW', '.WddW.'], pal: { W: '#ffffff', Y: '#ffc52e' }, a: '#fbf8ee', b: '#ffc52e' } },
{ id: 'marker.smile', group: 'marker', name: 'Big smile', price: 3, looks: { on: ['.dddd.', 'dYYYYd', 'dYYYYd', 'dYkkYd', '.dddd.'], pal: { Y: '#ffd93a', k: '#3a2410' }, a: '#ffd93a', b: '#3a2410' } },
{ id: 'cover.red', group: 'cover', name: 'Red knit', price: 2, looks: { cover: '#cf2f2a', cover2: '#fff4e2', coverPom: true } },
{ id: 'cover.navy', group: 'cover', name: 'Navy stripe', price: 2, looks: { cover: '#26386f', cover2: '#ffffff' } },
{ id: 'cover.mustard', group: 'cover', name: 'Mustard bobble', price: 3, looks: { cover: '#e0a526', cover2: '#fff1c8', coverPom: true } },
{ id: 'cover.pink', group: 'cover', name: 'Pink bobble', price: 3, looks: { cover: '#ff86c2', cover2: '#ffffff', coverPom: true } },
{ id: 'cover.bee', group: 'cover', name: 'Bumblebee', price: 4, looks: { cover: '#ffd02e', cover2: '#241d1a' } },
{ id: 'cover.fox', group: 'cover', name: 'Fox', price: 4, looks: { cover: '#dd6426', cover2: '#fff3e0' } },
{ id: 'bag.green', group: 'bag', name: 'Racing green', price: 3, looks: { bag: '#1f5a3a', bagTrim: '#c79a5c' } },
{ id: 'bag.canvas', group: 'bag', name: 'Sand canvas', price: 3, looks: { bag: '#d8c08c', bagTrim: '#7a4a26' } },
{ id: 'bag.red', group: 'bag', name: 'Black and red', price: 4, looks: { bag: '#24242a', bagTrim: '#d8322c' } },
{ id: 'bag.sky', group: 'bag', name: 'Sky and white', price: 4, looks: { bag: '#58aee6', bagTrim: '#ffffff' } },
{ id: 'bag.wine', group: 'bag', name: 'Wine leather', price: 5, looks: { bag: '#7c2336', bagTrim: '#e2bd6a' } },
{ id: 'bag.tour', group: 'bag', name: 'Tour white', price: 6, looks: { bag: '#f4f1e8', bagTrim: '#d8322c' } },
{ id: 'room-walls.oak', group: 'room-walls', name: 'Oak', price: 12 }, { id: 'room-walls.green', group: 'room-walls', name: 'Green', price: 12 },
{ id: 'room-window.oak', group: 'room-window', name: 'Oak', price: 10 }, { id: 'room-window.white', group: 'room-window', name: 'White', price: 10 },
{ id: 'room-case.oak', group: 'room-case', name: 'Oak', price: 8 }, { id: 'room-case.dark', group: 'room-case', name: 'Dark', price: 8 },
{ id: 'room-photo.dark', group: 'room-photo', name: 'Dark', price: 2 }, { id: 'room-photo.brass', group: 'room-photo', name: 'Brass', price: 2 },
{ id: 'room-chairs.leather', group: 'room-chairs', name: 'Leather', price: 6 }, { id: 'room-chairs.blue', group: 'room-chairs', name: 'Blue', price: 6 },
{ id: 'room-rug.red', group: 'room-rug', name: 'Red', price: 3 }, { id: 'room-rug.blue', group: 'room-rug', name: 'Blue', price: 3 },
{ id: 'room-lamp.green', group: 'room-lamp', name: 'Green', price: 2 }, { id: 'room-lamp.cream', group: 'room-lamp', name: 'Cream', price: 2 },
{ id: 'room-mat.green', group: 'room-mat', name: 'Green', price: 2 },
];
const byId = {}, all = [], ID = /^[a-z][a-z0-9-]*(\.[a-z0-9-]+){1,3}$/, MAX = 400;
const okId = id => typeof id === 'string' && id.length <= 40 && ID.test(id), okGroup = g => typeof g === 'string' && /^[a-z][a-z0-9-]{0,19}$/.test(g);
function add(list, groups) {
for (const [g, v] of Object.entries(groups || {})) if (okGroup(g) && !GROUPS[g]) GROUPS[g] = v;
const bad = [];
for (const x of list) { if (!x || !okId(x.id) || byId[x.id] || !GROUPS[x.group] || x.id.split('.')[0] !== x.group || !x.name || !Number.isInteger(x.price) || x.price < 0) { bad.push(x && x.id); continue; } byId[x.id] = x; all.push(x); }
return bad;
}
const bad = add(LIST), money = c => Math.max(0, Math.floor(+c.money || 0)), got = c => (Array.isArray(c.goods) ? c.goods : []);
const known = id => (Object.prototype.hasOwnProperty.call(byId, id) ? byId[id] : null);
const kin = (c, x) => !!(x && GROUPS[x.group].kin) && got(c).some(id => known(id) && known(id).group === x.group);
const has = (c, id) => !!c && (got(c).includes(id) || !!(known(id) && known(id).price === 0) || kin(c, known(id)));
const why = (c, id) => (!c || !known(id) ? 'unknown' : has(c, id) ? 'owned' : money(c) < known(id).price ? 'short' : null);
function use(c, group, id) {
if (!c || !GROUPS[group] || !GROUPS[group].one) return false;
if (id === null || id === undefined || id === '') { if (c.wear) delete c.wear[group]; return true; }
const x = known(id); if (!x || x.group !== group || !has(c, id)) return false;
c.goods = [...got(c).filter(q => q !== id), id];
c.wear = { ...(c.wear || {}), [group]: id }; return true;
}
function buy(c, id) {
if (why(c, id) || got(c).length >= MAX) return false;
const x = byId[id]; c.money = money(c) - x.price; c.goods = [...got(c), id]; use(c, x.group, id); return true;
}
function inUse(c, group) {
const g = GROUPS[group]; if (!g) return null; if (!g.one) return all.filter(x => x.group === group && has(c, x.id));
const id = c && c.wear && c.wear[group], x = id ? known(id) : null; return x && x.group === group && has(c, id) ? x : null;
}
G.Goods = { groups: GROUPS, byId, bad, add, list: g => all.filter(x => !g || x.group === g), has, why, buy, use, inUse };
if (typeof module !== 'undefined') module.exports = G.Goods;
})();
