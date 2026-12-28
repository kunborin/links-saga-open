(function () {
const A0 = G.Rig.outfits.august;
const hexOf = c => '#' + c.map(v => Math.max(0, Math.min(255, Math.round(v))).toString(16).padStart(2, '0')).join('');
const rampFrom = (hex, n = 6) => {
const c = G.hex(hex), L = (0.3 * c[0] + 0.59 * c[1] + 0.11 * c[2]) / 255, mx = Math.max(...c) / 255;
const lo = 0.36 + 0.28 * L, hi = Math.min(1.45, 1.06 / Math.max(0.2, mx));
return Array.from({ length: n }, (_, i) => {
const t = i / (n - 1), f = lo * Math.pow(hi / lo, t), v = c.map(x => x * f);
return G.mix(G.mix(v, [26, 32, 64], (1 - t) * (1 - t) * 0.22), [255, 240, 200], t * t * 0.1).map(Math.round);
});
};
const R = list => (typeof list[0] === 'string' ? G.ramp(list) : list);
const midHex = r => hexOf(r[Math.min(r.length - 1, Math.round(r.length * 0.55))]);
const SKIN = {
fair: ['Fair', R(['#7a4a3c', '#b07a64', '#dcae94', '#f0cdb4', '#fbe4d2'])], light: ['Light', R(['#6e3f30', '#a5674f', '#d39a79', '#ebbd9b', '#f8d9be'])],
medium: ['Medium', A0.skin], olive: ['Olive', R(['#4e2d1e', '#7a4a30', '#a66d48', '#c48d62', '#dcab7e'])],
brown: ['Brown', R(['#3e2318', '#5e3423', '#7f4a33', '#9c6446', '#b67d5a'])], deep: ['Deep', R(['#22130e', '#382017', '#523022', '#6b412f', '#85573f'])],
};
const HAIR = {
black: ['Black', R(['#0f0c0b', '#1d1714', '#2b231e', '#3a302a'])], darkbrown: ['Dark brown', A0.hair], auburn: ['Auburn', R(['#3c1408', '#6a2410', '#94391a', '#b9552a'])],
chestnut: ['Chestnut', R(['#3a2414', '#5c3a20', '#80552f', '#a37444'])], blond: ['Blond', R(['#6a5328', '#9a7c3e', '#c4a35a', '#e0c47e'])],
grey: ['Grey', R(['#4a4a4c', '#707072', '#98989a', '#bebebe'])], white: ['White', R(['#8a8a8e', '#b4b4b8', '#d8d8da', '#f0f0f0'])],
strawberry: ['Strawberry blond', R(['#5e3018', '#8f5530', '#bb7f4c', '#d8a56e', '#ecc896'])],
saltpepper: ['Salt and pepper', R(['#1c1a1a', '#3c3a3a', '#7a7878', '#4a4848', '#b4b2b0'])],
};
const CLOTH = {
teal: ['Teal', '#2c6f69', A0.top], navy: ['Navy', '#2e3d6b'], sky: ['Sky', '#5f93c6'], forest: ['Forest', '#3b6b39'], red: ['Red', '#a5312b'],
pink: ['Pink', '#d47c96'], mustard: ['Mustard', '#c9a03a'], lavender: ['Lavender', '#8a78b6'], white: ['White', '#e8e4d8'], grey: ['Grey', '#85878c'],
black: ['Black', '#2b2b30'], tweed: ['Tweed', '#75664e', A0.cap], khaki: ['Khaki', '#9b8a68', A0.legs],
cream: ['Cream', '#e6dcc2'], stone: ['Stone', '#b9b2a2'], sage: ['Sage', '#8ea58a'], coral: ['Coral', '#e0785c'], plum: ['Plum', '#6e4468'], charcoal: ['Charcoal', '#4a4c57'],
};
const CLOTH1 = Object.keys(CLOTH).slice(0, 13);
for (const k in CLOTH) if (!CLOTH[k][2]) CLOTH[k][2] = rampFrom(CLOTH[k][1]);
const SHOES = {
white: ['White', R(['#8e8e92', '#bcbcbc', '#e0dfda', '#f6f5f0', '#ffffff'])], brown: ['Brown', A0.shoes],
black: ['Black', R(['#0c0c0e', '#18181b', '#26262a', '#36363b', '#48484e'])], tan: ['Tan', R(['#4a301c', '#6e4a2a', '#94683c', '#b48650', '#cfa66c'])],
};
const BELT = { black: ['Black', R(['#0c0c0e', '#1c1c20', '#2e2e34', '#44444b'])], white: ['White', R(['#8e8e92', '#c4c3be', '#e8e6df', '#fbfaf5'])],
tan: ['Tan', R(['#4a301c', '#7a5230', '#a87a48', '#cfa66c'])], navy: ['Navy', rampFrom('#2e3d6b')], red: ['Red', rampFrom('#a5312b')] };
const LEGPAT = {
tartanR: ['Red tartan', { base: rampFrom('#a8272b'), line: rampFrom('#1d3a2c'), line2: rampFrom('#e2cd62') }],
tartanG: ['Green tartan', { base: rampFrom('#2a4a32'), line: rampFrom('#1a2142'), line2: rampFrom('#2b2b30') }],
check: ['Grey check', { base: rampFrom('#8a8a8e'), line: rampFrom('#3a3a3f'), check: true }],
patchwork: ['Patchwork', { base: rampFrom('#c9503f'), patch: ['#c9503f', '#e8dcb8', '#3f6f9a', '#e0ab38', '#5b8a55'].map(h => rampFrom(h)) }],
};
const TIES = { black: ['Black', ['#141418', '#26262c', '#3a3a42']], red: ['Red', ['#5a1418', '#8e2226', '#b8363a']], navy: ['Navy', ['#141c36', '#22305a', '#34467e']],
club: ['Club stripe', ['#141c36', '#22305a', '#34467e'], ['#6e1418', '#a8282c', '#d0484a']] };
const BLACK4 = R(['#151518', '#232327', '#34343a', '#47474e']);
const GLOVE = { white: ['White', A0.gloveL], black: ['Black', BLACK4], none: ['None', null] };
const NEW = G.Rig.NEW, BODY = G.Rig.BODY;
const BUILD = { slim: ['Slim', BODY.build.slim], regular: ['Regular', 1], broad: ['Broad', BODY.build.broad], wiry: ['Wiry', BODY.build.wiry], stocky: ['Stocky', BODY.build.stocky] };
const HEIGHT = { short: ['Shorter', BODY.height.short], average: ['Average', 1], tall: ['Taller', BODY.height.tall], small: ['Small', BODY.height.small], lofty: ['Very tall', BODY.height.lofty] };
const STANCE = { easy: 0, upright: -0.8, stooped: 0.5 };
const SOCK = { white: ['White', rampFrom('#f2efe6')], black: ['Black', rampFrom('#26262c')], grey: ['Grey', rampFrom('#9a9a98')], navy: ['Navy', rampFrom('#2f4076')], red: ['Red', rampFrom('#c23b34')], yellow: ['Yellow', rampFrom('#f0c030')] };
const BRIGHT = rampFrom('#f2efe6'), GUM = rampFrom('#b9854f'), CUFF = rampFrom('#2b2c36'), STRAW = rampFrom('#e3c888');
const WINE = rampFrom('#8c2f3e'), OILSKIN = rampFrom('#e6b325'), NIGHT = rampFrom('#26262e'), LEAF = rampFrom('#e2b53c');
const bareLegs = L => L.legs === 'shorts' || L.legs === 'skirt' || L.legs === 'dress';
const jacketOn = L => (L.jacket !== 'none' && (L.shirt === 'polo' || L.shirt === 'tee') && L.legs !== 'dress' ? L.jacket : null);
const looseTop = L => L.shirt === 'camp' || L.shirt === 'hoodie' || L.shirt === 'nightleaf';
const canTuck = L => ['polo', 'tee', 'sleeveless'].includes(L.shirt) && L.legs !== 'dress' && !jacketOn(L);
const hangs = L => L.legs !== 'dress' && (looseTop(L) || jacketOn(L) === 'short' || jacketOn(L) === 'award' || (canTuck(L) && L.tuck === 'out'));
const sw = tbl => Object.entries(tbl).map(([v, e]) => ({ v, label: e[0], hex: typeof e[1] === 'string' ? e[1] : e[1] ? midHex(e[1]) : null }));
const st = pairs => pairs.map(([v, label]) => ({ v, label }));
const add = pairs => st(pairs).map(c => ({ ...c, late: true }));
const NOTIE = ['qzip', 'rain', 'sleeveless', 'tee', 'camp', 'hoodie', 'nightleaf'];
const ALL = [
{ id: 'looks', label: 'Outfits', frame: 'full', items: [{ key: 'preset', label: 'Outfits', kind: 'preset' }] },
{ id: 'golfer', label: 'Golfer', frame: 'full', items: [
{ key: 'name', label: 'Name', kind: 'text' },
{ key: 'skin', label: 'Skin', kind: 'colour', choices: sw(SKIN) },
{ key: 'build', label: 'Build', kind: 'style', choices: st(Object.entries(BUILD).map(([v, e]) => [v, e[0]])) },
{ key: 'height', label: 'Height', kind: 'style', choices: st(Object.entries(HEIGHT).map(([v, e]) => [v, e[0]])) },
{ key: 'figure', label: 'Figure', kind: 'style', choices: st([['straight', 'Straight'], ['curved', 'Curved']]) },
{ key: 'stance', label: 'Stance', kind: 'style', late: true, choices: st([['easy', 'Easy'], ['upright', 'Upright'], ['stooped', 'Stooped']]) },
{ key: 'hand', label: 'Swings', kind: 'style', pose: 'address', choices: st([['right', 'Right-handed'], ['left', 'Left-handed']]) },
{ key: 'swing', label: 'Swing style', kind: 'style', pose: 'finish', face: [1, 0], late: true, choices: st([['classic', 'Classic'], ['compact', 'Compact'], ['flowing', 'Flowing'], ['upright', 'Upright'], ['held', 'Held off']]) },
{ key: 'habit', label: 'Habits', kind: 'style', late: true, choices: [['classic', 'Classic', 'cheer'], ['showman', 'Showman', 'armsWide'], ['quiet', 'Quiet one', 'heart'], ['fiery', 'Fiery', 'roar'], ['cool', 'Cool hand', 'shoulder'], ['joker', 'Joker', 'danceL'], ['oldschool', 'Old school', 'cane']].map(([v, label, pose]) => ({ v, label, pose })) },
] },
{ id: 'hair', label: 'Hair', frame: 'head', items: [
{ key: 'hair', label: 'Style', kind: 'style', thumb: { hat: 'none' }, choices: st([['short', 'Short'], ['long', 'Long'], ['ponytail', 'Ponytail'], ['shaved', 'Shaved'], ['buzz', 'Buzz cut'], ['curly', 'Curly'], ['bun', 'Bun'],
['afro', 'Afro'], ['locs', 'Locs'], ['braids', 'Two braids'], ['bob', 'Bob'], ['receding', 'Receding'], ['cornrows', 'Cornrows'], ['slick', 'Slicked back']]) },
{ key: 'beard', label: 'Facial hair', kind: 'style', choices: st([['none', 'None'], ['mous', 'Moustache'], ['short', 'Short beard'], ['full', 'Full beard']]) },
{ key: 'hairC', label: 'Colour', kind: 'colour', when: L => L.hair !== 'shaved' || L.beard !== 'none', choices: sw(HAIR) },
] },
{ id: 'hat', label: 'Hat', frame: 'head', items: [
{ key: 'hat', label: 'Style', kind: 'style', choices: st([['flat', 'Flat cap'], ['ball', 'Cap'], ['visor', 'Visor'], ['bucket', 'Bucket'], ['beanie', 'Beanie'], ['none', 'None'],
['cap2', 'Two-tone cap'], ['pom', 'Bobble hat'], ['tam', "Tam o' shanter"], ['headband', 'Headband']]).concat(add([['rope', 'Rope cap'], ['straw', 'Straw hat']])) },
{ key: 'hatC', label: 'Colour', kind: 'colour', when: L => L.hat !== 'none' && L.hat !== 'straw', choices: sw(CLOTH) },
{ key: 'hatC2', label: 'Brim / bobble', kind: 'colour', when: L => L.hat === 'cap2' || L.hat === 'pom', choices: sw(CLOTH) },
{ key: 'eyes', label: 'Eyewear', kind: 'style', choices: st([['none', 'None'], ['shades', 'Sunglasses'], ['wrap', 'Wraparounds'], ['specs', 'Glasses']]) },
] },
{ id: 'shirt', label: 'Shirt', frame: 'torso', items: [
{ key: 'shirt', label: 'Style', kind: 'style', choices: st([['polo', 'Polo'], ['jumper', 'Jumper'], ['slipover', 'Slipover'], ['qzip', 'Quarter-zip'], ['rain', 'Rain jacket'], ['sleeveless', 'Sleeveless']]).concat(add([['tee', 'T-shirt'], ['hoodie', 'Hoodie'], ['camp', 'Leafy shirt']]), { v: 'jacket', label: 'Tweed jacket', unlock: 'hickory' }, { v: 'nightleaf', label: 'Night leaf shirt', unlock: 'leaf', late: true }) },
{ key: 'top', label: 'Colour', kind: 'colour', when: L => L.shirt !== 'nightleaf', choices: sw(CLOTH) },
{ key: 'pattern', label: 'Pattern', kind: 'style', when: L => L.shirt !== 'rain' && L.shirt !== 'jacket' && !looseTop(L) && !jacketOn(L), choices: st([['none', 'Plain'], ['stripes', 'Stripes'], ['argyle', 'Argyle']]) },
{ key: 'top2', label: NEW ? 'Second colour' : 'Pattern colour', kind: 'colour', when: L => (looseTop(L) && L.shirt !== 'nightleaf') || (!looseTop(L) && L.shirt !== 'rain' && L.pattern !== 'none' && !jacketOn(L)), choices: sw(CLOTH) },
{ key: 'tuck', label: 'Worn', kind: 'style', late: true, when: canTuck, choices: st([['in', 'Tucked in'], ['out', 'Untucked']]) },
{ key: 'jacket', label: 'Jacket', kind: 'style', late: true, when: L => (L.shirt === 'polo' || L.shirt === 'tee') && L.legs !== 'dress', choices: [...st([['none', 'None'], ['short', 'Short jacket'], ['vest', 'Padded vest']]), { v: 'award', label: 'Award jacket', unlock: 'award' }, { v: 'oilskin', label: 'Oilskin vest', unlock: 'vest' }] },
{ key: 'jacketC', label: 'Jacket colour', kind: 'colour', late: true, when: L => ['short', 'vest'].includes(jacketOn(L)), choices: sw(CLOTH) },
{ key: 'tie', label: 'Tie', kind: 'style', when: L => !NOTIE.includes(L.shirt) && !jacketOn(L),
choices: [{ v: 'none', label: 'None' }, ...Object.entries(TIES).map(([v, e]) => ({ v, label: e[0], ...(v === 'club' ? { unlock: 'clubtie' } : {}) }))] },
{ key: 'collar', label: 'Collar', kind: 'style', when: L => !['qzip', 'rain', 'tee', 'camp', 'hoodie', 'nightleaf'].includes(L.shirt) && !jacketOn(L), choices: st([['white', 'White'], ['match', 'Match'], ['black', 'Black']]) },
] },
{ id: 'legs', label: 'Legs', frame: 'legs', items: [
{ key: 'legs', label: 'Style', kind: 'style', choices: st([['long', 'Trousers'], ['shorts', 'Shorts'], ['plusfours', 'Plus-fours'], ['skirt', 'Skirt'], ['dress', 'Dress']]) },
{ key: 'fit', label: 'Fit', kind: 'style', late: true, when: L => L.legs === 'long', choices: st([['regular', 'Regular'], ['slim', 'Slim'], ['jogger', 'Joggers']]) },
{ key: 'skirtCut', label: 'Cut', kind: 'style', late: true, when: L => L.legs === 'skirt' || L.legs === 'dress', choices: st([['pleat', 'Pleated'], ['straight', 'Straight']]) },
{ key: 'legsP', label: 'Pattern', kind: 'style', when: L => L.legs !== 'dress',
choices: [{ v: 'none', label: 'Plain' }, ...Object.entries(LEGPAT).map(([v, e]) => ({ v, label: e[0], unlock: v === 'check' || v === 'patchwork' ? v : 'tartan', ...(v === 'patchwork' ? { late: true } : {}) }))] },
{ key: 'legsC', label: 'Colour', kind: 'colour', when: L => L.legs !== 'dress' && L.legsP === 'none', choices: sw(CLOTH) },
{ key: 'socksC', label: 'Argyle socks', kind: 'colour', when: L => L.legs === 'plusfours', choices: sw(CLOTH) },
{ key: 'sockLen', label: 'Socks', kind: 'style', late: true, when: bareLegs, choices: st([['none', 'None'], ['ankle', 'Ankle'], ['crew', 'Crew'], ['knee', 'Knee']]) },
{ key: 'sockC', label: 'Sock colour', kind: 'colour', late: true, when: L => bareLegs(L) && L.sockLen !== 'none', choices: [{ v: 'match', label: 'Match the collar', hex: midHex(A0.collar) }, ...sw(SOCK)] },
{ key: 'belt', label: 'Belt', kind: 'colour', when: L => !NEW || !hangs(L), choices: [{ v: 'shoes', label: 'Match shoes', hex: midHex(SHOES.brown[1]) }, ...sw(BELT)] },
] },
{ id: 'shoes', label: 'Shoes', frame: 'legs', items: [
{ key: 'shoeS', label: 'Style', kind: 'style', late: true, choices: st([['classic', 'Golf shoes'], ['trainers', 'Trainers']]) },
{ key: 'shoes', label: 'Shoes', kind: 'colour', choices: sw(SHOES) },
{ key: 'glove', label: 'Glove', kind: 'style', choices: st([['white', 'White'], ['black', 'Black'], ['none', 'None']]) },
] },
];
for (const c of ALL) for (const i of c.items) if (i.choices === undefined || i.kind !== 'colour') continue; else if (i.choices.length > 13) for (const q of i.choices) if (q.v in CLOTH && !CLOTH1.includes(q.v)) q.late = true;
for (const k of ['build', 'height']) for (const q of ALL[1].items.find(i => i.key === k).choices.slice(3)) q.late = true;
const CATS = NEW ? ALL : ALL.map(c => ({ ...c, items: c.items.filter(i => !i.late).map(i => (i.choices ? { ...i, choices: i.choices.filter(q => !q.late) } : i)) }));
const DEF = { name: 'Thomas Samson', skin: 'medium', hair: 'short', hairC: 'darkbrown', hat: 'flat', hatC: 'tweed', top: 'teal', collar: 'white', legs: 'long', legsC: 'khaki', shoes: 'brown', glove: 'white', build: 'regular', height: 'average', beard: 'none', eyes: 'none', shirt: 'polo', pattern: 'none', top2: 'white', hatC2: 'white', socksC: 'red', belt: 'shoes', figure: 'straight', tie: 'none', legsP: 'none', hand: 'right',
fit: 'regular', tuck: 'in', jacket: 'none', jacketC: 'navy', skirtCut: 'pleat', sockLen: 'ankle', sockC: 'match', shoeS: 'classic', stance: 'easy', swing: 'classic', habit: 'classic' };
const PRESETS = [
{ v: 'classic', label: 'Links classic', look: { hat: 'flat', hatC: 'tweed', top: 'teal', collar: 'white', legs: 'long', legsC: 'khaki', shoes: 'brown', glove: 'white' } },
{ v: 'tour', label: 'Tour', look: { hat: 'ball', hatC: 'navy', top: 'white', collar: 'match', legs: 'long', legsC: 'navy', shoes: 'white', glove: 'white' } },
{ v: 'sunday', label: 'Final day red', look: { hat: 'ball', hatC: NEW ? 'white' : 'black', top: 'red', collar: 'match', legs: 'long', legsC: NEW ? 'grey' : 'black', shoes: NEW ? 'white' : 'black', glove: 'white' } },
{ v: 'summer', label: 'Summer', look: { hat: 'visor', hatC: 'white', top: 'sky', collar: 'white', legs: 'shorts', legsC: 'khaki', shoes: 'white', glove: 'white' } },
{ v: 'haar', label: 'Haar', look: { hat: 'beanie', hatC: 'navy', top: 'grey', collar: 'white', legs: 'long', legsC: 'black', shoes: 'black', glove: 'black' } },
{ v: 'retro', label: 'Retro', look: { hat: 'bucket', hatC: 'tweed', top: 'mustard', collar: 'white', legs: 'long', legsC: 'tweed', shoes: 'tan', glove: 'white' } },
{ v: 'heritage', label: 'Heritage', look: { hat: 'tam', hatC: 'navy', shirt: 'jumper', top: 'forest', pattern: 'argyle', top2: 'mustard', collar: 'white', legs: 'plusfours', legsC: 'tweed', socksC: 'red', shoes: 'brown', glove: 'white' } },
{ v: 'winter', label: 'Winter links', look: { hat: 'pom', hatC: 'red', hatC2: 'white', shirt: 'qzip', top: 'navy', legs: 'long', legsC: 'grey', shoes: 'black', glove: 'black' } },
{ v: 'squall', label: 'Squall', look: { hat: 'bucket', hatC: 'navy', shirt: 'rain', top: 'mustard', legs: 'long', legsC: 'black', shoes: 'black', glove: 'white' } },
{ v: 'hickory', label: 'Hickory', unlock: 'hickory', look: { hat: 'flat', hatC: 'tweed', shirt: 'jacket', top: 'tweed', collar: 'white', tie: 'red', legs: 'plusfours', legsC: 'khaki', socksC: 'forest', shoes: 'brown', glove: 'none' } },
{ v: 'tartan', label: 'Tartan', unlock: 'tartan', look: { hat: 'flat', hatC: 'black', shirt: 'jumper', top: 'black', collar: 'white', legs: 'long', legsP: 'tartanR', shoes: 'black', glove: 'white' } },
{ v: 'clubhouse', label: 'Clubhouse', look: { hat: 'cap2', hatC: 'white', hatC2: 'navy', shirt: 'slipover', top: 'navy', collar: 'white', legs: 'long', legsC: 'grey', belt: 'black', shoes: 'white', glove: 'white' } },
...(!NEW ? [] : [
{ v: 'weekend', label: 'Weekend', look: { hat: 'rope', hatC: 'navy', shirt: 'tee', top: 'white', jacket: 'short', jacketC: 'sage', collar: 'match', legs: 'long', fit: 'slim', legsC: 'charcoal', shoeS: 'trainers', shoes: 'white', glove: 'white' } },
{ v: 'holiday', label: 'Holiday', look: { hat: 'straw', hatC: 'khaki', shirt: 'camp', top: 'teal', top2: 'cream', collar: 'match', legs: 'long', fit: 'slim', legsC: 'cream', shoes: 'white', glove: 'white' } },
{ v: 'early', label: 'Early tee time', look: { hat: 'beanie', hatC: 'charcoal', shirt: 'hoodie', top: 'plum', top2: 'mustard', collar: 'match', legs: 'long', fit: 'jogger', legsC: 'grey', shoeS: 'trainers', shoes: 'white', glove: 'white' } },
{ v: 'coldstart', label: 'Cold start', look: { hat: 'pom', hatC: 'navy', hatC2: 'cream', shirt: 'tee', top: 'cream', jacket: 'vest', jacketC: 'coral', collar: 'match', legs: 'long', fit: 'slim', legsC: 'navy', shoeS: 'trainers', shoes: 'white', glove: 'black' } },
]),
];
const OUTFIT = { shirt: 'polo', pattern: 'none', top2: 'white', hatC2: 'white', socksC: 'red', belt: 'shoes', tie: 'none', legsP: 'none', fit: 'regular', tuck: 'in', jacket: 'none', jacketC: 'navy', skirtCut: 'pleat', sockLen: 'ankle', sockC: 'match', shoeS: 'classic' };
for (const p of PRESETS) p.look = { ...OUTFIT, ...p.look };
const items = CATS.flatMap(c => c.items), all = ALL.flatMap(c => c.items);
const item = k => items.find(i => i.key === k), anyItem = k => all.find(i => i.key === k);
const valid = (k, v) => { const it = anyItem(k); return k === 'name' ? typeof v === 'string' : !!(it && it.choices && it.choices.some(c => c.v === v)); };
const V1 = { skin: Object.keys(SKIN), hairC: Object.keys(HAIR), hatC: CLOTH1, top: CLOTH1, legsC: CLOTH1 };
const UNLOCKS = [
{ id: 'tartan', label: 'Tartan trousers', suggest: 'Hole out from well off the green' },
{ id: 'check', label: 'Check trousers', suggest: 'A run of birdies in one round' },
{ id: 'clubtie', label: 'Club tie', suggest: 'A full round with hardly a bogey' },
{ id: 'hickory', label: 'Hickory era: tweed jacket and the Hickory outfit', suggest: 'A bunker shot holed or left very close' },
{ id: 'award', label: 'Award jacket', suggest: 'Stop a par-3 tee shot inside 4 feet, or hole it' },
{ id: 'patchwork', label: 'Patchwork trousers', suggest: 'Miss four fairways at most in a full 18' },
{ id: 'leaf', label: 'Night leaf shirt', suggest: 'Hole a putt of 35 feet or more' },
{ id: 'vest', label: 'Oilskin vest', suggest: 'Make par or better on a hole with a penalty stroke' },
];
const lockOf = (k, v) => { const it = anyItem(k); const c = it && it.choices && it.choices.find(c => c.v === v); return c && c.unlock; };
const unlocksIn = L => [...new Set(Object.keys(L).map(k => lockOf(k, L[k])).filter(Boolean))];
function clean(saved, owned) {
const L = { ...DEF }, have = owned ? new Set(owned) : null;
if (saved && typeof saved === 'object') for (const k in DEF) {
let v = saved[k];
if (Number.isInteger(v) && V1[k]) v = V1[k][v];
if (valid(k, v) && !(have && lockOf(k, v) && !have.has(lockOf(k, v)))) L[k] = k === 'name' ? v.slice(0, 18) : v;
}
return L;
}
function wear(look, id) {
const L = clean(look), under = ['polo', 'tee'].includes(L.shirt) ? {} : { shirt: 'polo', pattern: 'none' }, dress = L.legs === 'dress' ? { legs: 'skirt', legsC: L.top } : {};
const P = PRESETS.find(p => p.unlock === id), on = {
tartan: { ...dress, legsP: 'tartanR' }, check: { ...dress, legsP: 'check' }, patchwork: { ...dress, legsP: 'patchwork' },
clubtie: { jacket: 'none', tie: 'club', ...(NOTIE.includes(L.shirt) ? { shirt: 'polo', pattern: 'none', collar: 'white' } : {}) },
hickory: P && P.look, award: { ...dress, ...under, jacket: 'award' }, vest: { ...dress, ...under, jacket: 'oilskin' }, leaf: { ...dress, shirt: 'nightleaf', jacket: 'none' },
}[id];
return on ? { ...L, ...on } : L;
}
const OLDER = { hat: { rope: 'ball', straw: 'bucket' }, shirt: { tee: 'polo', camp: 'polo', nightleaf: 'polo', hoodie: 'jumper' }, legsP: { patchwork: 'none' }, build: { wiry: 'slim', stocky: 'broad' }, height: { small: 'short', lofty: 'tall' } };
const OLDC = { cream: 'white', stone: 'khaki', sage: 'forest', coral: 'red', plum: 'lavender', charcoal: 'grey' };
function asOlder(L) {
const o = { ...L };
for (const k in OLDER) o[k] = OLDER[k][o[k]] || o[k];
for (const k of ['hatC', 'hatC2', 'top', 'top2', 'legsC', 'socksC']) o[k] = OLDC[o[k]] || o[k];
return o;
}
const build = L => (NEW ? { ...build0(L), ...later(L) } : build0(asOlder(L)));
function later(L) {
const o = {}, T = CLOTH[L.top][2], J = jacketOn(L), J2 = J === 'oilskin' ? OILSKIN : J && CLOTH[L.jacketC][2], pale = q => q === 'white' || q === 'cream';
if (L.legs === 'long' && L.fit === 'slim') o.fit = 'slim';
if (L.legs === 'long' && L.fit === 'jogger') Object.assign(o, { fit: 'jogger', cuff: CUFF, stripe: (pale(L.legsC) && L.legsP === 'none' ? CUFF : BRIGHT)[pale(L.legsC) ? 3 : 5] });
if ((L.legs === 'skirt' || L.legs === 'dress') && L.skirtCut === 'straight') o.skirtCut = 'straight';
if (bareLegs(L)) { if (L.sockLen !== 'ankle' && L.sockLen) o.sockLen = L.sockLen; if (SOCK[L.sockC]) o.sockC = SOCK[L.sockC][1]; }
if (L.shoeS === 'trainers') Object.assign(o, { chunky: true, sole: L.shoes === 'white' ? GUM : BRIGHT, ...(L.shoes === 'white' ? { shoes: BRIGHT } : {}) });
if (L.hat === 'rope') Object.assign(o, { brim: CLOTH[L.hatC][2], flatBrim: true, rope: pale(L.hatC) ? CUFF[3] : BRIGHT[5] });
if (L.hat === 'straw') Object.assign(o, { cap: STRAW, strawHat: true });
if (STANCE[L.stance]) o.stoop = STANCE[L.stance];
if (L.swing && L.swing !== 'classic') o.swing = L.swing;
if (L.habit && L.habit !== 'classic') o.habit = L.habit;
if (L.shirt === 'tee') Object.assign(o, { tee: true, collar: T });
if (L.shirt === 'camp') Object.assign(o, { sleeve: T, collar: T, pattern: 'leaf', loose: true });
if (L.shirt === 'nightleaf') Object.assign(o, { top: NIGHT, sleeve: NIGHT, collar: NIGHT, top2: LEAF, leaf2: CLOTH.sage[2], pattern: 'leaf', loose: true, ...(L.legs === 'dress' ? { legs: NIGHT } : {}) });
if (L.shirt === 'hoodie') Object.assign(o, { sleeve: T, collar: T, hood: true, hoodC: CLOTH[L.top2][2] });
if (J === 'vest' || J === 'oilskin') Object.assign(o, { puffer: J2, sleeve: T, collar: J2, shortSleeve: undefined, tee: undefined, ...(J === 'oilskin' ? { zipC: CLOTH.navy[2][1] } : {}) });
if (J === 'short') Object.assign(o, { boxy: J2, sleeve: T, collar: T, tee: true, hem: -0.1 });
if (J === 'award') Object.assign(o, { boxy: WINE, boxyArm: CLOTH.cream[2], boxySleeve: CLOTH.cream[2], boxyShut: CLOTH.cream[2][4], sleeve: T, collar: T, tee: true, hem: -0.1 });
if (hangs(L)) o.untuck = true;
return o;
}
function build0(L) {
const top = CLOTH[L.top][2], collar = L.collar === 'match' ? top.slice(2) : L.collar === 'black' ? BLACK4 : A0.collar, vest = L.shirt === 'slipover', jacket = L.shirt === 'jacket';
const lp = L.legs !== 'dress' && L.legsP !== 'none' ? LEGPAT[L.legsP][1] : null, tie = L.tie !== 'none' && !NOTIE.includes(L.shirt) && !jacketOn(L) ? TIES[L.tie] : null;
return {
skin: SKIN[L.skin][1], hair: HAIR[L.hairC][1], cap: CLOTH[L.hatC][2], top, sleeve: vest ? (L.collar === 'match' ? top : collar) : null,
collar, socks: L.legs === 'plusfours' ? CLOTH[L.socksC][2] : A0.collar, sock2: L.legs === 'plusfours' ? A0.collar : undefined,
plusFours: L.legs === 'plusfours' || undefined, skirt: L.legs === 'skirt' || L.legs === 'dress' || undefined, dress: L.legs === 'dress' || undefined,
figure: L.figure === 'curved' ? 'curved' : undefined, bareArms: L.shirt === 'sleeveless' || undefined, shortSleeve: L.shirt === 'polo' || L.shirt === 'tee' || L.shirt === 'camp' || L.shirt === 'nightleaf' || undefined, belt: L.belt === 'shoes' ? undefined : BELT[L.belt][1],
brim: L.hat === 'cap2' || L.hat === 'pom' ? CLOTH[L.hatC2][2] : undefined, pom: L.hat === 'pom' || undefined,
topStyle: ['jumper', 'slipover', 'qzip', 'rain'].includes(L.shirt) ? L.shirt : undefined, vest: vest || undefined,
pattern: L.pattern === 'none' || L.shirt === 'rain' || jacket || jacketOn(L) || looseTop(L) ? undefined : L.pattern, top2: CLOTH[L.top2][2],
legs: L.legs === 'dress' ? top : lp ? lp.base : CLOTH[L.legsC][2], legsPat: lp || undefined,
tie: tie ? R(tie[1]) : undefined, tie2: tie && tie[2] ? R(tie[2]) : undefined,
coat: jacket ? top : undefined, blazer: jacket || undefined, shoes: SHOES[L.shoes][1], gloveL: GLOVE[L.glove][1],
capStyle: L.hat === 'cap2' || L.hat === 'rope' ? 'ball' : L.hat === 'pom' ? 'beanie' : L.hat === 'straw' ? 'bucket' : L.hat, hairStyle: L.hair, longHair: L.hair === 'long', ponytail: L.hair === 'ponytail', shorts: L.legs === 'shorts',
beard: L.beard === 'none' ? undefined : L.beard, eyewear: L.eyes === 'none' ? undefined : L.eyes,
build: { w: BUILD[L.build][1], h: HEIGHT[L.height][1] }, lefty: L.hand === 'left' || undefined,
};
}
const NEUTRAL = ['navy', 'khaki', 'grey', 'black', 'white', 'tweed'];
function shuffle(L, rnd = Math.random, owned = []) {
const out = { ...shuffle0(L, rnd), ...PLAIN }, have = new Set(owned);
if (NEW && rnd === Math.random) modern(out, rnd);
for (const k of ['tie', 'legsP', 'shirt', 'jacket']) { const u = lockOf(k, out[k]); if (u && !have.has(u)) out[k] = DEF[k]; }
return out;
}
const PLAIN = { fit: 'regular', tuck: 'in', jacket: 'none', skirtCut: 'pleat', sockLen: 'ankle', sockC: 'match', shoeS: 'classic' };
function modern(o, rnd) {
const pick = a => a[Math.floor(rnd() * a.length)], p = x => rnd() < x, late = ['cream', 'stone', 'sage', 'coral', 'plum', 'charcoal'];
if (o.legs === 'skirt' || o.legs === 'dress') { if (p(0.35)) o.skirtCut = 'straight'; }
if (bareLegs(o) && p(0.5)) { o.sockLen = pick(['none', 'crew', 'crew', 'knee']); o.sockC = pick(['match', 'white', 'white', ...Object.keys(SOCK)]); }
if (p(0.45)) return;
if (o.legs === 'long') { o.fit = p(0.7) ? 'slim' : 'jogger'; if (p(0.4)) o.legsC = pick(['stone', 'charcoal', 'cream', 'navy'].filter(c => c !== o.top)); }
if (p(0.55)) { o.shoeS = 'trainers'; o.shoes = p(0.8) ? 'white' : 'black'; }
if (p(0.35)) o.top = pick(late.filter(c => c !== o.legsC));
if (o.shirt === 'polo') {
const r = rnd(), c = o.top;
if (r < 0.3) o.tuck = 'out';
else if (r < 0.45) { o.shirt = 'camp'; o.top2 = c === 'cream' || c === 'white' ? 'teal' : 'cream'; }
else if (r < 0.6 && o.legs !== 'dress') { o.shirt = 'tee'; o.jacket = 'short'; o.jacketC = c === 'white' ? 'navy' : c; o.top = 'white'; }
else if (r < 0.7) o.shirt = 'tee';
} else if (o.shirt === 'qzip' && p(0.5)) { o.shirt = 'hoodie'; o.top2 = o.top === 'cream' || o.top === 'white' ? 'stone' : 'cream'; }
else if (o.shirt === 'rain' && p(0.5)) { o.shirt = 'tee'; o.jacket = 'vest'; o.jacketC = o.top; o.top = o.top === 'cream' ? 'white' : 'cream'; }
if (o.hat === 'ball' && p(0.5)) o.hat = 'rope'; else if (o.hat === 'bucket' && o.shirt === 'camp') o.hat = 'straw';
}
function shuffle0(L, rnd) {
const pick = a => a[Math.floor(rnd() * a.length)], cloth = CLOTH1;
const top = pick(cloth), legsC = pick(NEUTRAL.filter(c => c !== top));
const r0 = rnd(), shirt = r0 < 0.44 ? 'polo' : r0 < 0.5 ? 'sleeveless' : r0 < 0.64 ? 'jumper' : r0 < 0.74 ? 'slipover' : r0 < 0.9 ? 'qzip' : 'rain', cold = shirt !== 'polo' && shirt !== 'sleeveless';
const hat = rnd() < 0.12 ? 'none' : pick(cold ? ['flat', 'ball', 'cap2', 'bucket', 'beanie', 'pom', 'pom', 'tam'] : ['flat', 'ball', 'ball', 'cap2', 'visor', 'bucket', 'beanie']);
const r = rnd(), hatC = r < 0.35 ? top : r < 0.6 ? legsC : pick(NEUTRAL);
const hatC2 = pick([top, legsC, 'white'].filter(c => c !== hatC).concat('white'));
const knit = shirt === 'jumper' || shirt === 'slipover';
const pattern = shirt === 'rain' ? 'none' : rnd() < (knit ? 0.3 : shirt === 'polo' ? 0.18 : 0) ? (knit ? 'argyle' : 'stripes') : 'none';
const top2 = pick(cloth.filter(c => c !== top && c !== legsC));
const legs = !cold && rnd() < 0.24 ? (rnd() < 0.5 ? 'shorts' : rnd() < 0.7 ? 'skirt' : 'dress') : knit && rnd() < 0.18 ? 'plusfours' : 'long';
const light = ['white', 'khaki', 'grey'].includes(legsC);
return { ...L, top, legsC, hat, hatC, hatC2, shirt, pattern, top2, legs, socksC: pattern === 'argyle' ? top2 : pick([top, 'red', 'navy']),
belt: rnd() < 0.7 ? 'shoes' : pick(Object.keys(BELT)), collar: rnd() < 0.55 ? 'white' : rnd() < 0.7 ? 'match' : 'black',
shoes: light ? pick(['white', 'brown', 'tan']) : pick(['white', 'black', 'brown']), glove: rnd() < 0.75 ? 'white' : 'black' };
}
function dressFor(L, sky) {
if (sky !== 'rain' && sky !== 'cold') return L;
const o = { ...L };
if (sky === 'rain' && o.shirt !== 'rain' && o.shirt !== 'jacket' && jacketOn(o) !== 'oilskin') o.shirt = 'rain';
if (sky === 'cold' && ['polo', 'sleeveless', 'tee', 'camp', 'nightleaf'].includes(o.shirt) && !(NEW && ['vest', 'oilskin', 'award'].includes(jacketOn(o)))) o.shirt = 'jumper';
if (o.legs === 'shorts') o.legs = 'long';
return o;
}
const key = L => Object.keys(DEF).map(k => L[k]).join('|');
G.Look = { CATS, DEF, PLAIN, PRESETS, UNLOCKS, build, clean, wear, shuffle, unlocksIn, dressFor, key, item, valid, rampFrom, hexOf };
})();
