(function () {
const G = (window.G = window.G || {});
const COURSES = {
'whinmouth': { n: 'Whinmouth Links', marks: 'Holes along the beach, high dunes, small deep bunkers and gorse' },
'coastal': { n: 'Coastal Links', marks: 'Sea cliffs, coves, a deep ravine and a green past a narrow neck' },
'sandpine': { n: 'Sandpine Golf Club', marks: 'Sandy waste areas, wiregrass and longleaf pine' },
'saltmarsh': { n: 'Saltmarsh', marks: 'Lakes, railroad ties and tall pines' },
'ironvale': { n: 'Ironvale Country Club', marks: 'The Benches bunkers, deep ditches and open, treeless ground' },
'piedmont': { n: 'Piedmont Pines', marks: 'Pines, blue hydrangeas and Sweetgum Creek' },
'saguarowash': { n: 'Saguaro Wash', marks: 'Saguaro, dry washes, desert rock and the long striped bunker' },
'kahiko': { n: 'Kahiko Ridge', marks: 'Lava rock, tropical grasses and palms' },
'twinburns': { n: 'Twin Burns Links', marks: 'The links set again, with two burns' },
'municipal': { n: 'Greenwood Municipal', marks: '' },
'redgum': { n: 'Redgum Sands', marks: 'Red sand, river gums and heath' },
'thornveld': { n: 'Thornveld', marks: 'Acacia thorn, bushveld and dry riverbeds' },
'hemlock': { n: 'Hemlock Hill', marks: 'Hemlock woods, granite ledges and a brook' },
'hollin': { n: 'Lingbourne Heath', marks: 'Heather, birch and gorse on sandy heath' },
'altmatten': { n: 'Altmatten', marks: 'Alpine meadows, larch and a glacier stream' },
'hinoki': { n: 'Hinoki Vale', marks: 'Cedar and cypress woods, still ponds, and maples turning red' },
'lotuslakes': { n: 'Lotus Lakes', marks: 'Lotus ponds, palms and island greens' },
'kilbrannagh': { n: 'Kilbrannagh Head', marks: 'Ocean dunes, marram and the headland cliffs' },
};
const EVENTS = {
q: 'Tour Qualifying Finals',
pacific: 'Clifftop Classic', coastcup: 'Coastal Cup',
stadium: 'Saltmarsh Open', herontide: 'Heron Open',
wiregrassopen: 'Wiregrass Open', pinesouth: 'Turpentine Classic',
foundrycup: 'Foundry Championship', keystone: 'The Benches Championship',
spring: 'The Sweetgum Classic', autumn: 'Fall Invitational',
northsea: 'Spring Tide Open',
natopen: 'National Open',
saguaro: 'Saguaro Open',
final: 'The Final',
island: 'Trade Winds Classic',
southern: 'Southern Summer Classic',
classic: 'Eastern Classic',
inland: 'Continental Open',
links: 'The Links Championship',
asia: 'Lantern Classic',
};
const HIST = {
"whinmouth": "Whinmouth Links lies on the ground between the harbor and the fields, too sandy to plow. The fishing families cut the first holes along the shore, to pass the time until the boats came in, and the holes still carry their names. The Lantern had a light on its high dune, and Netmender is where old Elspeth Rae sat and mended nets on the bank. The Penny is named for a bet: a penny says you can't stay out of that little bunker all summer. Old Hamish says it has never been paid.",
"coastal": "The Coastal Links opened in 1923, on clifftop land a rancher's widow, Ada Merriweather, refused to sell for houses. She had her hands stake out the holes on horseback, and the caddies say the four o'clock fog is her, still walking the cliffs. On the fourth, with nothing but sea short of the green, a gull once took a ball in mid-air and dropped it on the green; the card was signed for a three.",
"sandpine": "Sandpine was founded in 1907 by Elias Pell, a turpentine man who found the sand too poor for anything but pines and golf. He shaped the first greens with a mule and a drag, and they are still the mounds he left. On the fifteenth, the turtleback, a member once putted off the front, then off the back, then off the front again; three putts that go nowhere are still called a Pell.",
"saltmarsh": "Saltmarsh opened in 1984, dug out of a mosquito swamp by a road builder, Earl Tibbs, who wanted golf you could watch from the banks like a ball game. The marsh came with a tenant: the alligator by the ninth was there before the first tee. The members voted him a life membership in the first season, and he has never once paid his dues.",
"ironvale": "Ironvale was laid out in 1911 by the foremen of the valley ironworks, who played on Sundays while the furnaces were banked. Their one rule, that a ball in the slag stays in the slag, is why nobody here gets a free drop. On the first tee, the old members still wait for the noon whistle before the first drive of the day, though the works closed long ago.",
"piedmont": "Piedmont Pines opened in 1936, built by Corliss Hale, a cotton broker who bought the hills for the pines and planted the hydrangeas for his wife. Legend says he buried the last sapling he couldn't place behind the fifteenth green. The persimmon that grew from it still drops fruit on the green every fall, and members call a ball that stops on one a Hale.",
"saguarowash": "Saguaro Wash opened in 1989 on an old cattle allotment. Its builder, a retired surveyor named Rosa Delgado, walked the two dry washes for a full year to see where the water ran before she placed a single green. The wash on the eighteenth is said to run once a year, the night before the final round, and the greenskeepers leave a bucket on the bridge in case.",
"kahiko": "Kahiko Ridge opened in 1994 on a pineapple plantation that closed with the cannery, and the old pickers' road became the cart path. The story goes that the first ball ever struck here, off the first tee, was answered by a whale spout out in the channel. Caddies on the first still count spouts before they read the wind, and three in a row is meant to bring a birdie.",
"twinburns": "Twin Burns was laid out in 1872 by a mill owner, Archie Lindsay, who dammed one burn for his looms and lost a bet that he could keep golf off the other. The farm that sold him the land kept grazing rights in the deed, which is why the sheep are still past the wire on the eighth. A ball over the fence on that hole is out of bounds, and the sheep are a rub of the green.",
"hinoki": "Hinoki Vale opened in 1958 on a cedar merchant's old timber lease, where his logs once rode the creeks down to the mill. He built no signs. He named each hole for the first thing he saw there, and said that was sign enough. His tally hut is now the teahouse by the ninth green, and members tap the old pine on the eighteenth for luck before the last putt.",
"redgum": "Redgum Sands opened in 1931, when a club priced out of its town ground bought a stretch of sandy heath the graziers had given up on. Its greenskeeper, Maud Fennick, cut the bunkers with a horse and scoop and flashed their faces up into the greens, so the red sand shows from every tee. She spared the old river gum behind the eighteenth green because the horse liked its shade, and the members still take lunch under it. In late spring the heath flowers along the ninth, and a ball lost in it is said to turn up the next year, polished.",
"hollin": "Lingbourne Heath was laid out in 1908 on common land the parish had long since left to heather and gorse, after a group of railroad clerks talked the commoners into letting them mow a few fairways. They cut as little as they could: the heather still frames every hole, and the little stream they called the bourne was left to wander across the thirteenth. Pine and birch have seeded themselves ever since, and each winter the members turn out with saws to keep the heath open. In July the bell heather flowers purple along the ninth, and the members swear the ball runs a yard further for it.",
"municipal": "Greenwood Municipal opened in 1952 on the old fairground, built by the city with volunteer labor and a borrowed tractor; the hut still says the round costs a quarter. Gordon, the greenskeeper, keeps a jar of balls fished out of the duck pond by the short hole. Find the water there twice in one round and you buy him a coffee.",
};
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const c = id => COURSES[id] || null;
const fold = t => String(t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const nameParts = p => {
const t = String((p && p.name) || '').trim().split(/\s+/).filter(Boolean);
if (t.length < 2) return { given: '', sur: t[0] || '' };
return p.from === 'China' ? { sur: t[0], given: t.slice(1).join(' ') } : { given: t[0], sur: t.slice(1).join(' ') };
};
const surnameOf = p => nameParts(p).sur || String((p && p.name) || '');
function shortMap(list) {
const out = new Map(), by = new Map();
for (const p of list || []) {
const name = String((p && p.name) || '').trim(); if (!name || out.has(name)) continue;
const q = nameParts(p); out.set(name, q.sur || name);
const k = fold(q.sur); if (!by.has(k)) by.set(k, []); by.get(k).push({ name, ...q });
}
const cut = (g, n) => (g ? g.charAt(0).toUpperCase() + g.slice(1, n) + '. ' : '');
for (const grp of by.values()) {
if (grp.length < 2) continue;
const count = f => { const m = new Map(); for (const q of grp) { const k = fold(f(q)); m.set(k, (m.get(k) || 0) + 1); } return k => m.get(fold(k)); };
const n1 = count(q => q.given.slice(0, 1)), n2 = count(q => q.given.slice(0, 2));
for (const q of grp) {
if (!q.given) continue;
out.set(q.name, n1(q.given.slice(0, 1)) < 2 ? cut(q.given, 1) + q.sur : n2(q.given.slice(0, 2)) < 2 ? cut(q.given, 2) + q.sur : q.name);
}
}
return out;
}
const PLACE_COUNTRY = true;
const PLACE = {
'whinmouth': ['Links coast', 'Scotland'],
'twinburns': ['Links coast', 'Scotland'],
'coastal': ['Ocean cliffs', 'United States'],
'sandpine': ['Sand and pine', 'United States'],
'saltmarsh': ['Lakes and marsh', 'United States'],
'ironvale': ['Open hill country', 'United States'],
'piedmont': ['Pine hills', 'United States'],
'saguarowash': ['Desert', 'United States'],
'kahiko': ['Volcanic island', 'United States'],
'hemlock': ['Wooded hills', 'United States'],
'redgum': ['Sandy heath', 'Australia'],
'hollin': ['Heathland', 'England'],
'hinoki': ['Wooded valley', 'Japan'],
'thornveld': ['Thorn savanna', 'South Africa'],
'kilbrannagh': ['Ocean dunes', 'Ireland'],
'altmatten': ['Mountain meadows', ''],
'lotuslakes': ['Lotus ponds', ''],
'municipal': ['Your home town', ''],
};
G.Names = {
COURSES, EVENTS, MONTHS,
course: id => (c(id) ? c(id).n : String(id || '')),
place: id => { const p = PLACE[id]; return p ? p[0] + (PLACE_COUNTRY && p[1] ? ', ' + p[1] : '') : ''; },
marks: id => (c(id) ? c(id).marks : ''),
history: id => HIST[id] || '',
event: key => EVENTS[key] || String(key || ''),
month: m => MONTHS[m - 1] || '',
surnameOf, shortMap,
};
})();
