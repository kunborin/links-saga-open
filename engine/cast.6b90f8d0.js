(function () {
const L = G.Look, ramps = new Map();
const rp = hex => { if (!hex) return undefined; let r = ramps.get(hex); if (!r) ramps.set(hex, (r = L.rampFrom(hex))); return r; };
const look = o => ({ ...L.clean(null), ...o });
const MOIRA_FACE = { rows: ['........................',
'........KKKKKKKK........',
'......KKbBBBBBBbKK......',
'.....KbBBcccBBBBBbK.....',
'....KbBBccBBBBBBBBbK....',
'....KbBBBBBBBBBBBBbK....',
'...KffffffffffffffffK...',
'...KfFfFfFfFfFfFfFffK...',
'..KhHHrrHHHHHHHHrrHHhK..',
'..KhHrSSSSSSSSSSSSrHhK..',
'..KhHSSSSSSSSSSSSSSHhK..',
'..KhHSSeeSSSSSSeeSSHhK..',
'..KhHSSSSSSSSSSSSSSHhK..',
'..KhHSpSSSSddSSSSpSHhK..',
'..KhHSSSSSSSSSSSSSSHhK..',
'..KhHrSSSSSmmmSSSSrHhK..',
'..KhHHrdSSSSSSSSdrHHhK..',
'..KhHHHrrddddddrrHHHhK..',
'..KhHHHHrrJJJJrrHHHHhK..',
'.KjhHHHHrJJgJJJrHHHHhjK.',
'KjjjhHHHJJJgJJJJHHHhjjjK',
'KjjJJJJJJJJgJJJJJJJJjjjK',
'KjjJJJJJJJJgJJJJJJJJjjjK',
'KjjJJJJJJJJgJJJJJJJJjjjK'], pal: { K: '#1b1210', b: '#651f29', B: '#842c33', c: '#a33f3f', f: '#45161f', F: '#5e1d27', h: '#561f12', H: '#7e3219', r: '#a74a23',
S: '#f4cbaa', d: '#e2a684', e: '#1b1210', p: '#ef9a86', m: '#b0503f', j: '#3a2142', J: '#52305b', g: '#6b4274' } };
const caddies = [
{ id: 'moira', name: 'Moira', blurb: 'Plum knit, red beanie, reads a green like a book.', base: 'moira', portrait: MOIRA_FACE,
look: look({ name: 'Moira', skin: 'light', hair: 'ponytail', hairC: 'auburn', hat: 'beanie', hatC: 'red', shirt: 'jumper', top: 'lavender', legs: 'long', legsC: 'navy', shoes: 'black', glove: 'none' }) },
{ id: 'hamish', name: 'Old Hamish', blurb: 'Forty years carrying at Twin Burns; talks in yardages and old championships.',
look: look({ name: 'Old Hamish', skin: 'light', hair: 'short', hairC: 'white', beard: 'full', hat: 'flat', hatC: 'tweed', top: 'white', collar: 'white', legs: 'long', legsC: 'tweed', shoes: 'brown', glove: 'none' }),
extra: { coat: '#4f5233', scarf: '#8e2a26', scarf2: '#2e3d6b', bag: '#3a2a1c', bagTrim: '#a8875a' } },
{ id: 'priya', name: 'Priya', blurb: 'Tour-trained and all numbers: carry, roll, wind in mph.',
look: look({ name: 'Priya', skin: 'brown', hair: 'ponytail', hairC: 'black', hat: 'ball', hatC: 'navy', shirt: 'qzip', top: 'sky', legs: 'long', legsC: 'navy', shoes: 'white', glove: 'none', eyes: 'wrap' }),
extra: { bag: '#e8e4d8', bagTrim: '#a5312b' } },
{ id: 'callum', name: 'Callum', blurb: 'A student on a summer job: keen, quick, guesses the wind and is often right.',
look: look({ name: 'Callum', skin: 'fair', hair: 'curly', hairC: 'strawberry', hat: 'pom', hatC: 'navy', hatC2: 'white', shirt: 'rain', top: 'red', legs: 'long', legsC: 'black', shoes: 'black', glove: 'none' }),
extra: { bag: '#2b2b30', bagTrim: '#c9a03a' } },
{ id: 'dougie', name: 'Dougie', blurb: 'Big, red-haired and unhurried; has never once been rushed by a slow green.',
look: look({ name: 'Dougie', skin: 'fair', hair: 'short', hairC: 'auburn', beard: 'full', hat: 'bucket', hatC: 'tweed', shirt: 'rain', top: 'navy', legsC: 'black', shoes: 'black', glove: 'none', build: 'broad' }),
extra: { bag: '#3b6b39', bagTrim: '#a5312b' } },
{ id: 'agnes', name: 'Agnes', blurb: 'Retired schoolteacher, carries for pleasure; corrects your grammar and your alignment.',
look: look({ name: 'Agnes', skin: 'fair', hair: 'bun', hairC: 'grey', hat: 'tam', hatC: 'red', shirt: 'jumper', top: 'navy', legsC: 'grey', shoes: 'brown', glove: 'none', height: 'short' }),
extra: { coat: '#a8875a', scarf: '#2e3d6b', scarf2: '#e8e4d8', bag: '#5b3a2a', bagTrim: '#c9a03a' } },
{ id: 'kwame', name: 'Kwame', blurb: 'Former club pro; quiet, precise, never wrong about the second putt.',
look: look({ name: 'Kwame', skin: 'deep', hair: 'short', hairC: 'black', hat: 'ball', hatC: 'white', top: 'white', collar: 'white', legsC: 'khaki', shoes: 'white', glove: 'none', eyes: 'shades' }),
extra: { bag: '#2b2b30', bagTrim: '#c9a03a' } },
{ id: 'mei', name: 'Mei', blurb: 'Keeps a yardage book in three colors of ink and trusts all of them.',
look: look({ name: 'Mei', skin: 'light', hair: 'long', hairC: 'black', hat: 'visor', hatC: 'navy', shirt: 'qzip', top: 'white', legsC: 'navy', shoes: 'white', glove: 'none' }),
extra: { bag: '#e8e4d8', bagTrim: '#2e3d6b' } },
{ id: 'rab', name: 'Rab', blurb: 'Says little; a raised eyebrow means take one more club.',
look: look({ name: 'Rab', skin: 'light', hair: 'shaved', hairC: 'darkbrown', beard: 'mous', hat: 'flat', hatC: 'black', shirt: 'jumper', top: 'grey', legsC: 'black', shoes: 'black', glove: 'none' }),
extra: { bag: '#a8875a', bagTrim: '#2b2b30' } },
{ id: 'isla', name: 'Isla', blurb: 'Local junior champion; plays the hole in her head before you do.',
look: look({ name: 'Isla', skin: 'fair', hair: 'ponytail', hairC: 'strawberry', hat: 'pom', hatC: 'forest', hatC2: 'white', shirt: 'rain', top: 'forest', legsC: 'black', shoes: 'black', glove: 'none' }),
extra: { bag: '#3b6b39', bagTrim: '#e8e4d8' } },
{ id: 'tomasz', name: 'Tomasz', blurb: 'Came for a summer ten years ago; knows every hollow on the eighteenth.',
look: look({ name: 'Tomasz', skin: 'fair', hair: 'buzz', hairC: 'blond', beard: 'short', hat: 'beanie', hatC: 'black', shirt: 'jumper', top: 'navy', pattern: 'argyle', top2: 'sky', legsC: 'grey', shoes: 'black', glove: 'none' }),
extra: { bag: '#2e3d6b', bagTrim: '#5f93c6' } },
{ id: 'eilidh', name: 'Eilidh', blurb: 'Cheerful, talks the whole way around, goes silent over a putt.',
look: look({ name: 'Eilidh', skin: 'medium', hair: 'curly', hairC: 'darkbrown', hat: 'bucket', hatC: 'mustard', shirt: 'slipover', top: 'mustard', collar: 'white', legsC: 'tweed', shoes: 'brown', glove: 'none' }),
extra: { bag: '#c9a03a', bagTrim: '#5b3a2a' } },
];
const c = (id, name, from, lk, bag, bagTrim) => { const { hand, ...rest } = lk; return { id, name, from, hand: hand === 'left' ? 'left' : 'right', look: look(rest), extra: { bag, bagTrim } }; };
const competitors = [
{ id: 'lindqvist', name: 'Elsa Lindqvist', from: 'Sweden',
look: look({ skin: 'fair', hair: 'ponytail', hairC: 'blond', hat: 'visor', hatC: 'white', top: 'sky', collar: 'white', legs: 'skirt', legsC: 'white', shoes: 'white' }), extra: { bag: '#5f93c6', bagTrim: '#e8e4d8' } },
{ id: 'okafor', name: 'Darius Ellerbee', from: 'United States',
look: look({ skin: 'deep', hair: 'buzz', hairC: 'black', hat: 'ball', hatC: 'black', top: 'red', collar: 'match', legsC: 'black', shoes: 'black', glove: 'black' }), extra: { bag: '#2b2b30', bagTrim: '#a5312b' } },
{ id: 'mcallister', name: 'Fraser McAllister', from: 'Scotland',
look: look({ skin: 'fair', hair: 'short', hairC: 'auburn', beard: 'short', hat: 'tam', hatC: 'navy', shirt: 'jumper', top: 'forest', pattern: 'argyle', top2: 'mustard', legs: 'plusfours', legsC: 'tweed', socksC: 'red', shoes: 'brown' }), extra: { bag: '#3a2a1c', bagTrim: '#3b6b39' } },
{ id: 'tanaka', name: 'Kenji Tanaka', from: 'Japan',
look: look({ skin: 'light', hair: 'short', hairC: 'black', hat: 'bucket', hatC: 'white', top: 'white', pattern: 'stripes', top2: 'navy', collar: 'match', legsC: 'navy', shoes: 'white' }), extra: { bag: '#e8e4d8', bagTrim: '#2e3d6b' } },
{ id: 'duarte', name: 'Mateo Duarte', from: 'Argentina',
look: look({ skin: 'olive', hair: 'curly', hairC: 'black', beard: 'mous', hat: 'none', top: 'black', collar: 'match', legsC: 'grey', belt: 'white', shoes: 'white' }), extra: { bag: '#5f93c6', bagTrim: '#e8e4d8' } },
{ id: 'kovac', name: 'Ana Kovač', from: 'Croatia',
look: look({ skin: 'light', hair: 'long', hairC: 'chestnut', hat: 'pom', hatC: 'red', hatC2: 'white', shirt: 'qzip', top: 'lavender', legsC: 'black', shoes: 'black', eyes: 'wrap' }), extra: { bag: '#a5312b', bagTrim: '#e8e4d8' } },
{ id: 'whitlock', name: 'Jack Whitlock', from: 'United States',
look: look({ skin: 'medium', hair: 'short', hairC: 'blond', hat: 'cap2', hatC: 'white', hatC2: 'navy', top: 'pink', collar: 'white', legsC: 'white', belt: 'navy', shoes: 'white', eyes: 'shades' }), extra: { bag: '#2e3d6b', bagTrim: '#d47c96' } },
{ id: 'byrne', name: 'Siobhán Byrne', from: 'Ireland',
look: look({ skin: 'fair', hair: 'bun', hairC: 'darkbrown', hat: 'flat', hatC: 'forest', shirt: 'slipover', top: 'forest', collar: 'white', legsC: 'khaki', shoes: 'brown' }), extra: { bag: '#3b6b39', bagTrim: '#c9a03a' } },
c('gilchrist', 'Tucker Gallivan', 'United States', {"skin": "fair", "hair": "short", "hairC": "auburn", "hat": "flat", "hatC": "black", "top": "black", "collar": "white", "legs": "long", "shoes": "brown", "glove": "white", "legsP": "tartanR", "shirt": "jumper", "pattern": "none"}, '#2b2b30', '#85878c'),
c('munro', 'Kirsty Munro', 'Scotland', {"skin": "fair", "hair": "ponytail", "hairC": "strawberry", "hat": "none", "shirt": "sleeveless", "top": "grey", "figure": "curved", "collar": "white", "legs": "long", "legsC": "navy", "shoes": "brown", "glove": "white", "belt": "white"}, '#2b2b30', '#c9a03a'),
c('rennie', 'Walt Hargrove', 'United States', {"skin": "light", "hair": "receding", "hairC": "grey", "hat": "flat", "beard": "short", "hatC": "tweed", "shirt": "jacket", "top": "tweed", "collar": "white", "legs": "plusfours", "legsC": "grey", "socksC": "forest", "shoes": "white", "glove": "white", "tie": "club", "pattern": "none"}, '#85878c', '#3b6b39'),
c('tulloch', 'Morven Tulloch', 'Scotland', {"skin": "fair", "hair": "long", "hairC": "blond", "hat": "cap2", "hatC": "navy", "hatC2": "grey", "shirt": "qzip", "top": "white", "collar": "white", "legs": "skirt", "shoes": "white", "glove": "white", "legsP": "tartanG", "pattern": "none"}, '#2e3d6b', '#e8e4d8'),
c('pemberton', 'Abby Winslow', 'United States', {"skin": "light", "hair": "bun", "hairC": "chestnut", "hat": "ball", "hatC": "black", "top": "black", "figure": "curved", "collar": "match", "legs": "long", "legsC": "tweed", "shoes": "black", "glove": "white"}, '#2b2b30', '#e8e4d8'),
c('ashdown', 'Oliver Ashdown', 'England', {"skin": "light", "hair": "slick", "hairC": "darkbrown", "hat": "ball", "hatC": "navy", "shirt": "slipover", "top": "teal", "collar": "white", "legs": "long", "legsC": "black", "shoes": "brown", "glove": "white", "belt": "white"}, '#2b2b30', '#2c6f69'),
c('hartigan', 'Tom Hartigan', 'England', {"skin": "fair", "hair": "curly", "hairC": "blond", "hat": "none", "shirt": "qzip", "top": "navy", "hand": "left", "legs": "long", "legsC": "white", "shoes": "white", "glove": "black", "belt": "black"}, '#e8e4d8', '#2e3d6b'),
c('ellery', 'Simone Gadsden', 'United States', {"skin": "brown", "hair": "afro", "hairC": "black", "hat": "cap2", "hatC": "navy", "hatC2": "white", "shirt": "sleeveless", "top": "pink", "collar": "white", "legs": "skirt", "legsC": "navy", "shoes": "brown", "glove": "white"}, '#d47c96', '#e8e4d8'),
c('llewellyn', 'Rhys Llewellyn', 'Wales', {"skin": "fair", "hair": "short", "hairC": "black", "hat": "bucket", "beard": "short", "hatC": "navy", "top": "lavender", "collar": "black", "legs": "long", "legsC": "white", "shoes": "tan", "glove": "white"}, '#e8e4d8', '#c9a03a'),
c('bowen', 'Hadley Brandt', 'United States', {"skin": "light", "hair": "ponytail", "hairC": "darkbrown", "hat": "visor", "hatC": "black", "shirt": "jumper", "top": "black", "figure": "curved", "collar": "white", "legs": "long", "legsC": "white", "shoes": "tan", "glove": "white"}, '#2b2b30', '#c9a03a'),
c('doherty', 'Ciarán Doherty', 'Ireland', {"skin": "fair", "hair": "short", "hairC": "chestnut", "hat": "bucket", "hatC": "white", "top": "khaki", "collar": "match", "legs": "long", "legsC": "black", "shoes": "white", "glove": "black", "eyes": "wrap"}, '#9b8a68', '#c9a03a'),
c('lynch', 'Aoife Lynch', 'Ireland', {"skin": "fair", "hair": "long", "hairC": "auburn", "hat": "headband", "hatC": "grey", "top": "khaki", "hand": "left", "collar": "match", "legs": "skirt", "legsC": "black", "shoes": "white", "glove": "white"}, '#9b8a68', '#c9a03a'),
c('sandoval', 'Brooke Sandoval', 'United States', {"skin": "olive", "hair": "ponytail", "hairC": "darkbrown", "hat": "flat", "hatC": "black", "top": "forest", "figure": "curved", "collar": "white", "legs": "skirt", "legsC": "grey", "shoes": "tan", "glove": "white"}, '#3b6b39', '#c9a03a'),
c('hendricks', 'Tyler Hendricks', 'United States', {"skin": "light", "hair": "buzz", "hairC": "blond", "hat": "visor", "hatC": "black", "shirt": "rain", "top": "lavender", "legs": "long", "legsC": "khaki", "shoes": "brown", "glove": "white"}, '#9b8a68', '#c9a03a'),
c('bell', 'Marcus Bell', 'United States', {"skin": "deep", "hair": "cornrows", "hairC": "black", "hat": "ball", "beard": "mous", "hatC": "navy", "shirt": "jumper", "top": "mustard", "collar": "match", "legs": "long", "legsC": "white", "shoes": "white", "glove": "white"}, '#2b2b30', '#c9a03a'),
c('whitcombe', 'Dana Whitcombe', 'United States', {"skin": "medium", "hair": "bob", "hairC": "chestnut", "hat": "none", "shirt": "jumper", "top": "khaki", "collar": "white", "legs": "skirt", "legsC": "white", "shoes": "tan", "glove": "black", "eyes": "shades"}, '#9b8a68', '#5f93c6'),
c('tremblay', 'Owen Tremblay', 'Canada', {"skin": "light", "hair": "short", "hairC": "darkbrown", "hat": "pom", "beard": "full", "hatC": "lavender", "hatC2": "grey", "top": "lavender", "hand": "left", "collar": "white", "legs": "long", "legsC": "grey", "shoes": "tan", "glove": "black"}, '#2b2b30', '#e8e4d8'),
c('laroche', 'Quinn Thibodeaux', 'United States', {"skin": "light", "hair": "bun", "hairC": "black", "hat": "none", "top": "pink", "pattern": "stripes", "top2": "white", "figure": "curved", "hand": "left", "collar": "white", "legs": "dress", "shoes": "white", "glove": "white"}, '#2b2b30', '#3b6b39'),
c('pryce', 'Lachlan Pryce', 'Australia', {"skin": "fair", "hair": "short", "hairC": "blond", "hat": "ball", "hatC": "tweed", "top": "khaki", "hand": "left", "collar": "match", "legs": "long", "legsC": "navy", "shoes": "brown", "glove": "black", "belt": "white"}, '#9b8a68', '#c9a03a'),
c('kowalczyk', 'Jess Kowalczyk', 'Australia', {"skin": "light", "hair": "ponytail", "hairC": "blond", "hat": "visor", "hatC": "white", "top": "khaki", "figure": "curved", "collar": "black", "legs": "skirt", "legsC": "navy", "shoes": "black", "glove": "white", "belt": "navy"}, '#2b2b30', '#9b8a68'),
c('rewiti', 'Tama Rewiti', 'New Zealand', {"skin": "brown", "hair": "locs", "hairC": "black", "hat": "none", "beard": "short", "shirt": "qzip", "top": "teal", "legs": "long", "legsC": "navy", "shoes": "tan", "glove": "white"}, '#85878c', '#2c6f69'),
c('vanwyk', 'Pieter van Wyk', 'South Africa', {"skin": "fair", "hair": "short", "hairC": "strawberry", "hat": "ball", "hatC": "grey", "top": "navy", "collar": "match", "legs": "long", "legsC": "white", "shoes": "white", "glove": "white"}, '#2b2b30', '#e8e4d8'),
c('mokoena', 'Thandi Mokoena', 'South Africa', {"skin": "deep", "hair": "braids", "hairC": "black", "hat": "ball", "hatC": "teal", "top": "teal", "figure": "curved", "collar": "white", "legs": "long", "legsC": "grey", "shoes": "tan", "glove": "white"}, '#85878c', '#c9a03a'),
c('ibarra', 'Álvaro Ibarra', 'Spain', {"skin": "olive", "hair": "slick", "hairC": "black", "hat": "bucket", "hatC": "white", "top": "pink", "collar": "white", "legs": "long", "legsC": "white", "shoes": "brown", "glove": "white"}, '#2b2b30', '#c9a03a'),
c('montoya', 'Lucía Montoya', 'Spain', {"skin": "olive", "hair": "braids", "hairC": "darkbrown", "hat": "tam", "hatC": "white", "top": "pink", "collar": "match", "legs": "skirt", "legsC": "khaki", "shoes": "brown", "glove": "white", "belt": "tan", "eyes": "wrap"}, '#d47c96', '#85878c'),
c('marchand', 'Théo Marchand', 'France', {"skin": "light", "hair": "curly", "hairC": "chestnut", "hat": "none", "top": "tweed", "collar": "match", "legs": "long", "legsC": "grey", "shoes": "tan", "glove": "white", "belt": "tan"}, '#e8e4d8', '#2c6f69'),
c('roussel', 'Paige Hollister', 'United States', {"skin": "fair", "hair": "bob", "hairC": "blond", "hat": "none", "shirt": "rain", "top": "navy", "figure": "curved", "legs": "long", "legsC": "black", "shoes": "black", "glove": "white"}, '#d47c96', '#85878c'),
c('albrecht', 'Travis Kettering', 'United States', {"skin": "fair", "hair": "buzz", "hairC": "blond", "hat": "cap2", "hatC": "mustard", "hatC2": "tweed", "top": "grey", "collar": "white", "legs": "long", "legsC": "tweed", "shoes": "white", "glove": "white"}, '#85878c', '#c9a03a'),
c('vogt', 'Lena Vogt', 'Germany', {"skin": "light", "hair": "ponytail", "hairC": "chestnut", "hat": "visor", "hatC": "tweed", "shirt": "qzip", "top": "black", "figure": "curved", "legs": "skirt", "legsC": "khaki", "shoes": "tan", "glove": "white"}, '#e8e4d8', '#2c6f69'),
c('ferrante', 'Davide Ferrante', 'Italy', {"skin": "olive", "hair": "slick", "hairC": "black", "hat": "ball", "beard": "short", "hatC": "tweed", "shirt": "qzip", "top": "tweed", "legs": "long", "legsC": "white", "shoes": "tan", "glove": "white"}, '#75664e', '#c9a03a'),
c('conti', 'Gianna Marchetti', 'United States', {"skin": "olive", "hair": "long", "hairC": "black", "hat": "ball", "hatC": "black", "shirt": "qzip", "top": "pink", "figure": "curved", "legs": "skirt", "legsC": "white", "shoes": "white", "glove": "black"}, '#e8e4d8', '#d47c96'),
c('visser', 'Wyatt Lindgren', 'United States', {"skin": "fair", "hair": "short", "hairC": "blond", "hat": "flat", "hatC": "navy", "shirt": "jumper", "top": "lavender", "collar": "white", "legs": "plusfours", "legsC": "navy", "socksC": "forest", "shoes": "brown", "glove": "white"}, '#2e3d6b', '#3b6b39'),
c('holm', 'Mikkel Holm', 'Denmark', {"skin": "fair", "hair": "short", "hairC": "strawberry", "hat": "ball", "beard": "full", "hatC": "tweed", "top": "mustard", "hand": "left", "collar": "match", "legs": "long", "legsC": "tweed", "shoes": "brown", "glove": "white"}, '#c9a03a', '#8a78b6'),
c('haugen', 'Sigrid Haugen', 'Norway', {"skin": "fair", "hair": "long", "hairC": "blond", "hat": "ball", "hatC": "black", "shirt": "slipover", "top": "black", "figure": "curved", "collar": "match", "legs": "long", "legsC": "grey", "shoes": "brown", "glove": "white"}, '#2b2b30', '#8a78b6'),
c('virtanen', 'Aleksi Virtanen', 'Finland', {"skin": "fair", "hair": "shaved", "hairC": "blond", "hat": "ball", "beard": "short", "hatC": "navy", "top": "white", "pattern": "stripes", "top2": "black", "collar": "white", "legs": "long", "legsC": "khaki", "shoes": "tan", "glove": "white"}, '#9b8a68', '#75664e'),
c('berglund', 'Garrett Lockridge', 'United States', {"skin": "light", "hair": "short", "hairC": "darkbrown", "hat": "flat", "hatC": "grey", "top": "lavender", "pattern": "stripes", "top2": "teal", "collar": "white", "legs": "long", "legsC": "tweed", "shoes": "brown", "glove": "white", "eyes": "shades"}, '#8a78b6', '#c9a03a'),
c('claes', 'Dale Threadgill', 'United States', {"skin": "light", "hair": "receding", "hairC": "grey", "hat": "ball", "hatC": "sky", "top": "mustard", "collar": "white", "legs": "long", "legsC": "khaki", "shoes": "white", "glove": "white"}, '#c9a03a', '#e8e4d8'),
c('gruber', 'Eli Rosenthal', 'United States', {"skin": "light", "hair": "curly", "hairC": "darkbrown", "hat": "none", "top": "grey", "collar": "white", "legs": "long", "legsC": "white", "shoes": "tan", "glove": "white"}, '#85878c', '#e8e4d8'),
c('nowicki', 'Nate Gorecki', 'United States', {"skin": "fair", "hair": "buzz", "hairC": "darkbrown", "hat": "ball", "hatC": "tweed", "top": "white", "collar": "white", "legs": "long", "legsC": "tweed", "shoes": "brown", "glove": "white"}, '#e8e4d8', '#8a78b6'),
c('novotna', 'Tereza Novotná', 'Czechia', {"skin": "light", "hair": "ponytail", "hairC": "auburn", "hat": "ball", "hatC": "black", "shirt": "sleeveless", "top": "black", "collar": "white", "legs": "dress", "shoes": "brown", "glove": "white"}, '#e8e4d8', '#2b2b30'),
c('hoshino', 'Yui Hoshino', 'Japan', {"skin": "light", "hair": "bun", "hairC": "black", "hat": "flat", "hatC": "navy", "top": "grey", "collar": "white", "legs": "skirt", "legsC": "white", "shoes": "brown", "glove": "white"}, '#2b2b30', '#a5312b'),
c('sakai', 'Kyle Morinaga', 'United States', {"skin": "light", "hair": "short", "hairC": "black", "hat": "bucket", "hatC": "white", "top": "white", "hand": "left", "collar": "white", "legs": "long", "legsC": "khaki", "shoes": "brown", "glove": "white"}, '#e8e4d8', '#c9a03a'),
c('seo', 'Brandon Paik', 'United States', {"skin": "light", "hair": "slick", "hairC": "black", "hat": "none", "shirt": "slipover", "top": "grey", "collar": "match", "legs": "long", "legsC": "tweed", "shoes": "brown", "glove": "white", "eyes": "shades"}, '#2b2b30', '#e8e4d8'),
c('han', 'Ji-woo Han', 'South Korea', {"skin": "light", "hair": "long", "hairC": "black", "hat": "cap2", "hatC": "navy", "hatC2": "black", "shirt": "sleeveless", "top": "black", "figure": "curved", "collar": "white", "legs": "long", "legsC": "navy", "shoes": "black", "glove": "white"}, '#2b2b30', '#e8e4d8'),
c('chen', 'Chen Yutong', 'China', {"skin": "light", "hair": "bob", "hairC": "black", "hat": "visor", "hatC": "tweed", "top": "tweed", "pattern": "stripes", "top2": "teal", "figure": "curved", "collar": "black", "legs": "skirt", "legsC": "white", "shoes": "white", "glove": "white"}, '#9b8a68', '#c9a03a'),
c('suwannarat', 'Ploy Suwannarat', 'Thailand', {"skin": "medium", "hair": "long", "hairC": "black", "hat": "headband", "hatC": "khaki", "top": "red", "pattern": "stripes", "top2": "pink", "figure": "curved", "collar": "white", "legs": "skirt", "legsC": "black", "shoes": "white", "glove": "white"}, '#a5312b', '#d47c96'),
c('mehra', 'Rohan Chaudhary', 'United States', {"skin": "brown", "hair": "short", "hairC": "black", "hat": "beanie", "beard": "short", "hatC": "white", "shirt": "rain", "top": "white", "legs": "long", "legsC": "navy", "shoes": "white", "glove": "white", "belt": "navy"}, '#e8e4d8', '#c9a03a'),
c('raman', 'Leela Bhandarkar', 'United States', {"skin": "brown", "hair": "ponytail", "hairC": "black", "hat": "headband", "hatC": "pink", "top": "pink", "pattern": "stripes", "top2": "black", "collar": "match", "legs": "long", "legsC": "white", "shoes": "white", "glove": "white"}, '#e8e4d8', '#d47c96'),
c('arriaga', 'Diego Arriaga', 'Mexico', {"skin": "olive", "hair": "short", "hairC": "black", "hat": "ball", "beard": "mous", "hatC": "navy", "top": "navy", "pattern": "stripes", "top2": "teal", "collar": "white", "legs": "long", "legsC": "khaki", "shoes": "brown", "glove": "white", "belt": "tan"}, '#2e3d6b', '#c9a03a'),
c('robles', 'Marisol Arreola', 'United States', {"skin": "olive", "hair": "long", "hairC": "darkbrown", "hat": "ball", "hatC": "white", "top": "red", "figure": "curved", "collar": "white", "legs": "skirt", "legsC": "white", "shoes": "brown", "glove": "black", "belt": "black"}, '#a5312b', '#c9a03a'),
c('restrepo', 'Camilo Restrepo', 'Colombia', {"skin": "medium", "hair": "curly", "hairC": "black", "hat": "ball", "hatC": "red", "shirt": "rain", "top": "mustard", "legs": "long", "legsC": "white", "shoes": "brown", "glove": "white"}, '#e8e4d8', '#c9a03a'),
c('fuentes', 'Ignacio Fuentes', 'Chile', {"skin": "light", "hair": "short", "hairC": "darkbrown", "hat": "cap2", "hatC": "tweed", "hatC2": "navy", "top": "sky", "collar": "white", "legs": "long", "legsC": "navy", "shoes": "brown", "glove": "white"}, '#2b2b30', '#c9a03a'),
c('cardoso', 'Rafael Cardoso', 'Brazil', {"skin": "brown", "hair": "short", "hairC": "black", "hat": "cap2", "hatC": "white", "hatC2": "sky", "shirt": "jumper", "top": "sky", "pattern": "argyle", "top2": "tweed", "collar": "match", "legs": "plusfours", "legsC": "white", "socksC": "tweed", "shoes": "white", "glove": "black"}, '#5f93c6', '#75664e'),
c('ledesma', 'Cole Navarrete', 'United States', {"skin": "light", "hair": "short", "hairC": "chestnut", "hat": "none", "beard": "short", "shirt": "qzip", "top": "white", "hand": "left", "legs": "long", "legsC": "tweed", "shoes": "black", "glove": "white", "belt": "white"}, '#e8e4d8', '#85878c'),
c('moyo', 'Tendai Moyo', 'Zimbabwe', {"skin": "deep", "hair": "shaved", "hairC": "black", "hat": "beanie", "hatC": "navy", "shirt": "qzip", "top": "lavender", "legs": "long", "legsC": "tweed", "shoes": "black", "glove": "white"}, '#e8e4d8', '#85878c'),
c('kamau', 'Wanjiru Kamau', 'Kenya', {"skin": "deep", "hair": "locs", "hairC": "black", "hat": "ball", "hatC": "grey", "shirt": "slipover", "top": "grey", "figure": "curved", "collar": "match", "legs": "skirt", "legsC": "tweed", "shoes": "brown", "glove": "black"}, '#2b2b30', '#8a78b6'),
c('amrani', 'Youssef Amrani', 'Morocco', {"skin": "olive", "hair": "short", "hairC": "black", "hat": "visor", "beard": "short", "hatC": "mustard", "top": "navy", "collar": "white", "legs": "long", "legsC": "grey", "shoes": "tan", "glove": "white"}, '#2e3d6b', '#c9a03a'),
c('vatu', 'Josefa Vatu', 'Fiji', {"skin": "deep", "hair": "afro", "hairC": "black", "hat": "ball", "hatC": "tweed", "top": "sky", "collar": "white", "legs": "long", "legsC": "tweed", "shoes": "white", "glove": "black"}, '#85878c', '#8a78b6'),
c('baird', 'Maggie Thornbury', 'United States', {"skin": "fair", "hair": "braids", "hairC": "auburn", "hat": "cap2", "hatC": "navy", "hatC2": "red", "shirt": "qzip", "top": "red", "legs": "skirt", "legsC": "navy", "shoes": "brown", "glove": "black"}, '#a5312b', '#c9a03a'),
c('okonkwo', 'Adaeze Okonkwo', 'Nigeria', {"skin": "deep", "hair": "cornrows", "hairC": "black", "hat": "cap2", "hatC": "white", "hatC2": "navy", "top": "white", "pattern": "stripes", "top2": "forest", "collar": "match", "legs": "long", "legsC": "navy", "shoes": "white", "glove": "white"}, '#2b2b30', '#e8e4d8'),
c('lemos', 'Daniela Zamarripa', 'United States', {"skin": "medium", "hair": "curly", "hairC": "darkbrown", "hat": "ball", "hatC": "forest", "shirt": "qzip", "top": "grey", "figure": "curved", "hand": "left", "legs": "skirt", "legsC": "navy", "shoes": "white", "glove": "white"}, '#85878c', '#c9a03a'),
c('endo', 'Sakura Endo', 'Japan', {"skin": "light", "hair": "bob", "hairC": "black", "hat": "visor", "hatC": "grey", "top": "white", "figure": "curved", "collar": "white", "legs": "skirt", "legsC": "grey", "shoes": "tan", "glove": "white"}, '#2b2b30', '#3b6b39'),
c('ahn', 'Seo-yeon Ahn', 'South Korea', {"skin": "light", "hair": "ponytail", "hairC": "black", "hat": "headband", "hatC": "white", "top": "mustard", "figure": "curved", "collar": "white", "legs": "skirt", "legsC": "black", "shoes": "white", "glove": "white"}, '#c9a03a', '#e8e4d8'),
c('dahl', 'Kelsey Halvorson', 'United States', {"skin": "fair", "hair": "bun", "hairC": "blond", "hat": "headband", "hatC": "navy", "top": "pink", "collar": "match", "legs": "skirt", "legsC": "tweed", "shoes": "white", "glove": "white"}, '#2b2b30', '#3b6b39'),
c('reyes', 'Tessa Macaraeg', 'United States', {"skin": "medium", "hair": "long", "hairC": "black", "hat": "bucket", "hatC": "khaki", "shirt": "qzip", "top": "white", "figure": "curved", "legs": "skirt", "legsC": "khaki", "shoes": "white", "glove": "white"}, '#e8e4d8', '#c9a03a'),
c('kaur', 'Simran Kaur', 'India', {"skin": "brown", "hair": "braids", "hairC": "black", "hat": "visor", "hatC": "sky", "top": "sky", "pattern": "stripes", "top2": "black", "collar": "black", "legs": "skirt", "legsC": "khaki", "shoes": "white", "glove": "white"}, '#9b8a68', '#e8e4d8'),
];
if (G.Rig.NEW) {
const slim = { fit: 'slim' }, jog = { fit: 'jogger' }, tr = { shoeS: 'trainers', shoes: 'white' }, out = { tuck: 'out', shirt: 'polo' }, plain = { pattern: 'none', tie: 'none' };
const short = c => ({ shirt: 'tee', top: 'white', jacket: 'short', jacketC: c, ...plain }), vest = c => ({ shirt: 'tee', top: 'cream', jacket: 'vest', jacketC: c, ...plain });
const hood = (top, top2 = 'cream') => ({ shirt: 'hoodie', top, top2, ...plain }), leaf = top => ({ shirt: 'camp', top, top2: 'cream', ...plain }), sock = (sockLen, sockC = 'match') => ({ sockLen, sockC });
const WEAR = {
lindqvist: [{ ...sock('crew', 'navy'), height: 'lofty', stance: 'upright' }],
okafor: [{ ...out, ...slim, ...tr, build: 'broad', height: 'tall' }, { yoke: '#efe6d0' }],
byrne: [{ build: 'slim', height: 'small' }, { cover: '#e07ab0', cover2: '#f4ead0', coverPom: true }],
rennie: [{ height: 'short', stance: 'stooped' }],
claes: [{ top: 'sky', hat: 'straw', build: 'broad' }, { belly: 1.5 }],
whitlock: [{ ...short('pink'), ...slim, ...tr, legsC: 'charcoal', belt: 'shoes', hat: 'rope', hatC: 'charcoal', build: 'wiry', height: 'lofty', stance: 'stooped' }],
vanwyk: [{ legs: 'shorts', legsC: 'khaki', ...sock('knee', 'white'), build: 'stocky', height: 'short' }],
kovac: [{ ...hood('lavender'), ...jog, ...tr, build: 'slim', stance: 'upright' }],
tanaka: [{ ...out, ...slim }], mokoena: [{ ...out, ...slim }], raman: [{ ...out, ...slim }], munro: [{ ...slim, ...tr }],
rewiti: [{ ...short('teal'), ...slim }], okonkwo: [{ ...short('white'), ...slim, ...tr }],
hendricks: [{ ...vest('lavender'), ...slim }], roussel: [{ ...vest('navy'), ...slim }], reyes: [{ ...vest('sky'), ...sock('crew', 'white') }],
ibarra: [{ ...leaf('pink'), ...slim }], restrepo: [{ ...leaf('mustard'), ...slim }],
mehra: [{ ...hood('white', 'stone'), ...jog, ...tr }], moyo: [{ ...hood('lavender'), ...slim }], han: [{ shirt: 'polo', top: 'white', ...jog, ...tr }],
lynch: [{ ...tr, ...sock('crew', 'white') }], ellery: [{ ...tr, ...sock('crew', 'navy') }], ahn: [{ ...tr, ...sock('crew', 'yellow') }],
suwannarat: [{ ...tr, ...sock('none'), skirtCut: 'straight' }], dahl: [sock('knee', 'white')],
conti: [sock('none')], robles: [{ top: 'navy', ...sock('crew', 'red') }], vogt: [sock('knee', 'black')],
duarte: [{ top: 'sky' }], baird: [{ top: 'sky', skirtCut: 'straight' }], marchand: [{ top: 'navy' }], holm: [{ top: 'teal' }], pryce: [{ top: 'forest' }], kowalczyk: [{ top: 'red' }],
doherty: [{ top: 'forest' }], whitcombe: [{ top: 'lavender' }], mcallister: [{ top: 'mustard', top2: 'forest' }],
};
for (const id of ['tulloch', 'kamau', 'montoya', 'novotna', 'kaur', 'chen']) WEAR[id] = [{ skirtCut: 'straight' }];
const SWING = {
compact: ['okafor', 'mcallister', 'tanaka', 'gilchrist', 'hartigan', 'hendricks', 'albrecht', 'visser', 'seo', 'nowicki', 'raman', 'vatu'],
flowing: ['byrne', 'whitlock', 'pemberton', 'llewellyn', 'laroche', 'ibarra', 'roussel', 'hoshino', 'suwannarat', 'cardoso'],
upright: ['lindqvist', 'kovac', 'mokoena', 'ellery', 'haugen', 'novotna', 'kamau', 'tremblay'],
held: ['rennie', 'duarte', 'doherty', 'pryce', 'ferrante', 'arriaga', 'kowalczyk'],
};
for (const swing in SWING) for (const id of SWING[swing]) WEAR[id] = [{ ...(WEAR[id] || [])[0], swing }, (WEAR[id] || [])[1]];
const HABIT = {
showman: ['claes', 'ferrante', 'ibarra', 'lemos', 'duarte', 'bell'],
quiet: ['okafor', 'kovac', 'tanaka', 'holm', 'seo', 'moyo', 'novotna', 'whitcombe'],
fiery: ['lindqvist', 'sandoval', 'doherty', 'mokoena', 'nowicki', 'restrepo', 'rewiti'],
cool: ['whitlock', 'laroche', 'suwannarat', 'ahn', 'cardoso', 'raman', 'hartigan'],
joker: ['byrne', 'vatu', 'pryce', 'arriaga', 'reyes'],
oldschool: ['rennie', 'tulloch', 'gilchrist', 'albrecht', 'mcallister', 'hoshino', 'pemberton'],
};
for (const habit in HABIT) for (const id of HABIT[habit]) WEAR[id] = [{ ...(WEAR[id] || [])[0], habit }, (WEAR[id] || [])[1]];
const PRAC = { 0: ['lindqvist', 'whitlock', 'claes', 'sandoval', 'hartigan', 'vatu', 'lynch', 'visser', 'okonkwo', 'moyo', 'marchand', 'dahl'], 2: ['okafor', 'rennie', 'kovac', 'gilchrist', 'tanaka', 'albrecht', 'novotna', 'haugen', 'chen', 'ellery', 'bowen', 'endo'] };
for (const prac of [0, 2]) for (const id of PRAC[prac]) WEAR[id] = [(WEAR[id] || [{}])[0], { ...(WEAR[id] || [])[1], prac }];
for (const c of competitors) if (WEAR[c.id]) { const [lk, x] = WEAR[c.id]; c.look = look({ ...c.look, ...lk }); if (x) c.extra = { ...c.extra, ...x }; }
}
const rng = seed => { let s = (seed * 2654435761) >>> 0 || 1; return () => ((s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296); };
const ids = k => L.item(k).choices.filter(c => !c.late).map(c => c.v);
const COATS = ['#4f5233', '#a8875a', '#26304e', '#3a3a40', '#5b3a2a', '#7a2a26', '#75664e', '#2f4a3a'];
const SCARVES = [['#8e2a26', '#2e3d6b'], ['#2e3d6b', '#e8e4d8'], ['#3b6b39', '#2e3d6b'], ['#c9a03a', null], ['#5a2a4a', null], ['#a5312b', '#e8e4d8']];
const BRELLAS = [['#a5312b', '#e8e4d8'], ['#2e3d6b', '#e8e4d8'], ['#3b6b39', '#c9a03a'], ['#2b2b30', '#e8e4d8'], ['#2e3d6b', null], ['#c9a03a', '#2b2b30']];
const MUTED = ['navy', 'grey', 'black', 'tweed', 'khaki', 'forest', 'white', 'red', 'mustard', 'sky'];
const PARASOLS = [['#e8e4d8', '#c9a03a'], ['#f2d0d8', '#e8e4d8'], ['#e8e4d8', '#5f93c6'], ['#f2cf55', '#e8e4d8']];
const SUNNY = ['white', 'sky', 'khaki', 'pink', 'mustard', 'lavender', 'white', 'teal', 'red', 'navy'];
const DAYS = { fair: 1, cold: 2, rain: 3, hot: 4 };
function patron(seed, day = 'fair', now) {
const ri = rng(seed + 17), pk = a => a[Math.floor(ri() * a.length)], pi = q => ri() < q;
const kid = pi(0.12), hair0 = pk(['short', 'short', 'long', 'ponytail', 'shaved', 'buzz', 'curly', 'bun', 'afro', 'locs', 'braids', 'bob', 'receding', 'receding', 'cornrows', 'slick']);
const hair = kid && hair0 === 'receding' ? 'short' : hair0;
const who = { skin: pk(ids('skin')), hair, hairC: kid ? pk(['black', 'darkbrown', 'chestnut', 'blond', 'auburn', 'strawberry']) : pk(ids('hairC').concat('grey', 'white', 'grey')),
beard: !kid && !['long', 'ponytail', 'bun', 'braids', 'bob'].includes(hair) && pi(0.25) ? pk(['mous', 'short', 'full']) : 'none',
build: kid ? 'slim' : pk(['slim', 'regular', 'regular', 'broad']), height: pk(ids('height')), figure: pi(0.3) ? 'curved' : 'straight' };
const stance = pi(0.6) ? 'watch' : 'stand';
const r = rng(seed * 7 + (DAYS[day] || 1) * 7919), pick = a => a[Math.floor(r() * a.length)], p = q => r() < q;
const hot = day === 'hot', wet = day === 'rain', cold = day === 'cold' || wet, col = hot ? SUNNY : MUTED;
const hat = p(hot ? 0.1 : cold ? 0.15 : 0.3) ? 'none' : pick(hot ? ['bucket', 'bucket', 'visor', 'ball', 'ball', 'headband', 'cap2'] : cold ? ['flat', 'flat', 'beanie', 'pom', 'pom', 'bucket', 'tam'] : ['flat', 'flat', 'flat', 'ball', 'ball', 'beanie', 'bucket', 'visor', 'cap2']);
const legs = hot ? (p(0.4) ? 'shorts' : p(0.35) ? 'skirt' : p(0.2) ? 'dress' : 'long') : p(0.2) ? 'skirt' : !cold && p(0.12) ? 'shorts' : 'long';
const lk = look({ name: '', ...who, hat, hatC: hat === 'headband' ? 'white' : pick(col), hatC2: pick(['white', 'red', 'navy']), eyes: p(hot ? 0.45 : 0.1) ? pick(['shades', 'wrap']) : 'none',
shirt: hot ? pick(['polo', 'polo', 'sleeveless', 'polo']) : wet ? pick(['rain', 'rain', 'jumper', 'qzip']) : cold ? pick(['jumper', 'jumper', 'qzip', 'rain', 'slipover']) : pick(['polo', 'polo', 'jumper', 'qzip', 'slipover']),
top: pick(hot ? SUNNY : ids('top')), pattern: p(0.15) ? pick(['stripes', 'argyle']) : 'none', top2: pick(col),
collar: pick(['white', 'match']), legs, legsC: pick(col), shoes: pick(hot ? ['white', 'tan', 'brown'] : ['brown', 'black', 'white', 'tan']), glove: 'none' });
const carry = hot ? (p(0.15) ? pick(PARASOLS) : null) : p(wet ? 0.7 : cold ? 0.3 : 0.1) ? pick(BRELLAS) : null;
const sky = now || (wet ? 'rain' : 'dry'), up = carry && (sky === 'rain' || (hot && sky === 'dry'));
const sc = p(cold ? 0.45 : hot ? 0 : 0.08) ? pick(SCARVES) : null;
const extra = { coat: !kid && p(cold ? 0.5 : hot ? 0 : 0.15) ? pick(COATS) : null, scarf: sc && sc[0], scarf2: sc && sc[1],
umbrella: carry && carry[0], umbrella2: carry && carry[1], prop: carry && !up ? 'brolly' : undefined,
tights: lk.legs === 'skirt' && !hot && p(0.5) ? pick(['#2b2b30', '#3a2a24', '#2e3d6b']) : null, kid };
if (!up) { extra.umbrella2 = null; if (!carry) extra.umbrella = null; }
return { id: 'p' + seed, look: lk, extra, pose: up ? 'watch' : stance, kid, carries: !!carry, open: !!up };
}
const gallery = (n, seed = 1, day = 'fair', now) => Array.from({ length: n }, (_, i) => patron(seed * 1000 + i, day, now));
const CLUBS = {
links: { label: 'Links', primary: '#26304e', secondary: '#7a2a26', metal: 'gold', trophy: 'cup' },
parkland: { label: 'Parkland', primary: '#1f4a2e', secondary: '#c9a03a', metal: 'gold', trophy: 'jug' },
heath: { label: 'Heathland', primary: '#5a1e2a', secondary: '#e8e4d8', metal: 'silver', trophy: 'plate' },
coastal: { label: 'Coastal', primary: '#2f5f8a', secondary: '#e8e4d8', metal: 'silver', trophy: 'cup' },
desert: { label: 'Desert', primary: '#b0623a', secondary: '#2c6f69', metal: 'gold', trophy: 'plate' },
};
const club = c => (typeof c === 'string' ? CLUBS[c] || null : c && typeof c === 'object' && c.primary ? { metal: 'gold', trophy: 'cup', ...c } : null);
const SILVER = G.ramp(['#5a5e66', '#8e939c', '#c4c9d0', '#eef1f4', '#ffffff']);
const trophyFor = c => { const k = club(c) || CLUBS.links; return { prop: 'trophy', propShape: k.trophy, ...(k.metal === 'silver' ? { propC: SILVER } : {}) }; };
const hashId = id => { let h = 2166136261; for (const ch of id) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; };
const BIB = '#ece6d6', BIBNAME = '#2e3d6b';
function companion(comp) {
const r = rng(hashId(comp.id) % 100000 + 11), pick = a => a[Math.floor(r() * a.length)], parent = r() < 0.45;
const hair = parent ? pick(['short', 'receding', 'bob', 'short', 'bun', 'shaved']) : pick(['short', 'ponytail', 'buzz', 'curly', 'bun', 'shaved']);
const lk = look({ name: '', skin: parent && r() < 0.7 ? comp.look.skin : pick(ids('skin')), hair, hairC: parent ? pick(['grey', 'white', 'saltpepper', 'darkbrown']) : pick(ids('hairC')),
beard: !['ponytail', 'bun', 'bob'].includes(hair) && r() < 0.3 ? pick(['mous', 'short', 'full']) : 'none',
hat: parent ? pick(['flat', 'bucket', 'visor', 'none', 'ball']) : pick(['ball', 'ball', 'beanie', 'none']), hatC: pick(['navy', 'grey', 'khaki', 'black', 'white', 'forest']),
shirt: parent ? pick(['jumper', 'slipover', 'polo', 'rain']) : pick(['qzip', 'polo', 'jumper', 'rain']), top: pick(['navy', 'grey', 'forest', 'red', 'teal', 'mustard', 'white', 'black']),
legs: !parent && r() < 0.35 ? 'shorts' : 'long', legsC: pick(['navy', 'khaki', 'grey', 'black']), shoes: pick(['white', 'brown', 'black', 'tan']), glove: 'none', build: pick(['slim', 'regular', 'broad', 'broad']) });
return { id: 'caddie-' + comp.id, name: comp.name + "'s " + (parent ? 'parent' : 'friend'), look: lk, extra: { ...(comp.extra || {}) }, companion: parent ? 'parent' : 'friend' };
}
function caddieFor(comp, clb) {
if (comp && comp.hopeful) return companion(comp);
const r = rng(hashId(comp.id) % 100000 + 7), pick = a => a[Math.floor(r() * a.length)], hair = pick(['short', 'short', 'ponytail', 'buzz', 'curly', 'bun', 'shaved']);
const lk = look({ name: '', skin: pick(ids('skin')), hair, hairC: pick(ids('hairC')), beard: hair !== 'ponytail' && hair !== 'bun' && r() < 0.3 ? pick(['mous', 'short', 'full']) : 'none',
hat: pick(['ball', 'ball', 'bucket', 'beanie', 'none', 'flat']), hatC: pick(['navy', 'black', 'white', 'khaki', 'grey']),
shirt: pick(['rain', 'qzip', 'jumper', 'polo']), top: pick(['navy', 'black', 'grey', 'forest', 'white']), legsC: pick(['black', 'navy', 'grey', 'khaki']),
shoes: pick(['black', 'white', 'brown']), glove: 'none', eyes: r() < 0.15 ? 'wrap' : 'none' });
const k = club(clb);
return { id: 'caddie-' + comp.id, name: comp.name + "'s caddie", look: lk, extra: { ...(comp.extra || {}), bib: BIB, bibBand: k ? k.primary : BIBNAME } };
}
const HIVIS = '#d7dc2a', REFLECT = '#c4c8cc';
const staff = [
{ id: 'starter', role: 'starter', name: 'Mr Laing', pose: 'watch',
look: look({ name: 'Mr Laing', skin: 'light', hair: 'short', hairC: 'white', hat: 'none', top: 'white', collar: 'white', legsC: 'grey', shoes: 'black', glove: 'none' }),
extra: { coat: '#26304e', blazer: true, tie: '#7a2a26' } },
{ id: 'referee', role: 'referee', name: 'Ms Ritchie', pose: 'watch',
look: look({ name: 'Ms Ritchie', skin: 'fair', hair: 'bun', hairC: 'chestnut', hat: 'ball', hatC: 'navy', top: 'white', collar: 'white', legsC: 'navy', shoes: 'black', glove: 'none' }),
extra: { coat: '#2f4a3a', blazer: true, tie: '#c9a03a' } },
{ id: 'headgreenkeeper', role: 'greenkeeper', name: 'Gordon', pose: 'stand',
look: look({ name: 'Gordon', skin: 'light', hair: 'short', hairC: 'grey', beard: 'short', hat: 'beanie', hatC: 'black', shirt: 'rain', top: 'forest', legsC: 'forest', shoes: 'black', glove: 'none' }),
extra: { prop: 'rake' }, course: 'municipal' },
];
const writer = { id: 'writer', role: 'press', name: 'J. R. Woodson', pose: 'watch',
look: look({ name: 'J. R. Woodson', skin: 'light', hair: 'receding', hairC: 'saltpepper', eyes: 'specs', hat: 'none', shirt: 'jacket', top: 'tweed', collar: 'white', tie: 'club', legs: 'long', legsC: 'grey', shoes: 'brown', glove: 'none', build: 'regular' }),
extra: { prop: 'clipboard', propC: '#e8e4d8' } };
const ROOKIE_LOOK = { skin: 'medium', hair: 'short', hairC: 'black', hat: 'ball', hatC: 'navy', shirt: 'polo', top: 'sky', collar: 'white', legs: 'long', legsC: 'navy', shoes: 'white', glove: 'white', build: 'slim', height: 'average' };
const ROOKIE_NAME = { 'Japan': 'Mori', 'Vietnam': 'Lê', 'India': 'Lal',
'Spain': 'León', 'Mexico': 'León', 'Colombia': 'León', 'Argentina': 'León', 'Chile': 'León', 'Venezuela': 'León',
'Portugal': 'Lima', 'Brazil': 'Lima', 'Germany': 'Lenz', 'Switzerland': 'Lenz', 'Sweden': 'Lund', 'Norway': 'Lund', 'Poland': 'Lis',
'Saudi Arabia': 'Latif', 'United Arab Emirates': 'Latif', 'Egypt': 'Latif', 'Morocco': 'Latif' };
const rookieFor = from => { const at = typeof from === 'string' && FLAG[from] ? from : 'Scotland';
return c('rookie', 'Dara ' + (ROOKIE_NAME[at] || 'Lee'), at, ROOKIE_LOOK, '#1f3a7a', '#c8302c'); };
const ROLES = ['marshal', 'standard', 'forecaddie', 'greenkeeper', 'photographer', 'tv', 'boom', 'scorer', 'presenter'];
function official(role, seed = 1, clb) {
const r = rng(seed * 31 + ROLES.indexOf(role) + 101), pick = a => a[Math.floor(r() * a.length)], hair = pick(['short', 'short', 'ponytail', 'buzz', 'curly', 'bun', 'shaved', 'long']);
const base = { name: '', skin: pick(ids('skin')), hair, hairC: pick(ids('hairC').concat('grey', 'white')), glove: 'none', shoes: pick(['black', 'brown']),
beard: !['ponytail', 'bun', 'long'].includes(hair) && r() < 0.25 ? pick(['mous', 'short', 'full']) : 'none', build: pick(['slim', 'regular', 'regular', 'broad']) };
let lk, extra, pose = 'watch';
if (role === 'marshal') {
lk = look({ ...base, hat: pick(['ball', 'flat', 'bucket', 'none']), hatC: 'navy', shirt: 'rain', top: pick(['navy', 'forest']), legsC: pick(['black', 'navy', 'grey']) });
extra = { bib: HIVIS, bibBand: REFLECT, prop: r() < 0.6 ? 'paddle' : undefined, propC: pick([HIVIS, '#e8e4d8']) };
if (!extra.prop) pose = r() < 0.5 ? 'watch' : 'stand';
} else if (role === 'standard') {
lk = look({ ...base, hat: pick(['ball', 'none', 'visor']), hatC: 'white', shirt: pick(['qzip', 'rain']), top: 'navy', legsC: pick(['black', 'navy', 'khaki']) });
extra = { bib: BIB, bibBand: BIBNAME, prop: 'standard', propC: '#f2cf55' };
} else if (role === 'forecaddie') {
lk = look({ ...base, hat: pick(['ball', 'bucket']), hatC: 'red', shirt: 'rain', top: pick(['navy', 'black']), legsC: 'black' });
extra = { bib: '#a5312b', bibBand: '#e8e4d8', prop: 'signal', propC: pick(['#f2cf55', '#a5312b']) };
} else if (role === 'greenkeeper') {
lk = look({ ...base, hat: pick(['beanie', 'bucket', 'ball', 'none']), hatC: pick(['black', 'forest']), shirt: pick(['rain', 'jumper']), top: 'forest', legsC: pick(['forest', 'black']) });
extra = { prop: r() < 0.7 ? 'rake' : undefined }; pose = 'stand';
} else if (role === 'photographer') {
lk = look({ ...base, hat: pick(['ball', 'bucket', 'none', 'beanie']), hatC: pick(['black', 'khaki', 'navy']), shirt: pick(['rain', 'qzip', 'polo']), top: pick(['black', 'grey', 'navy']), legsC: pick(['black', 'khaki', 'grey']) });
extra = { bib: '#d8742a', bibBand: '#2b2b30', prop: 'camera', coat: r() < 0.2 ? '#3a3a40' : undefined };
} else if (role === 'tv' || role === 'boom') {
lk = look({ ...base, hat: pick(['ball', 'beanie', 'none']), hatC: 'black', shirt: pick(['rain', 'qzip']), top: 'black', legsC: pick(['black', 'grey']) });
extra = { headset: true, prop: role === 'tv' ? 'tvcam' : 'boom' };
} else if (role === 'presenter') {
lk = look({ ...base, hat: 'none', top: 'white', collar: 'white', legsC: pick(['grey', 'navy', 'black']), shoes: 'black' });
extra = { coat: pick(['#26304e', '#2f4a3a', '#4a2a2e', '#2a2a30']), blazer: true, tie: pick(['#7a2a26', '#c9a03a', '#2e4a7a', '#3a5a3a']) };
} else {
lk = look({ ...base, hat: pick(['ball', 'visor', 'none']), hatC: 'navy', shirt: pick(['qzip', 'polo']), top: pick(['navy', 'white']), legsC: pick(['navy', 'khaki']) });
extra = { bib: '#e8e4d8', bibBand: '#2e3d6b', prop: 'clipboard' };
}
const k = club(clb);
if (k) {
if (role === 'marshal' || role === 'greenkeeper') extra.topC = k.primary;
if (['standard', 'forecaddie', 'scorer'].includes(role)) { extra.bib = role === 'forecaddie' ? k.secondary : k.primary; extra.bibBand = role === 'forecaddie' ? k.primary : k.secondary; }
if (role === 'standard') extra.propC = k.secondary;
if (role === 'presenter') { extra.coat = k.primary; extra.tie = k.secondary; }
}
return { id: role + seed, role, look: lk, extra, pose };
}
const staffFor = clb => { const k = club(clb); if (!k) return staff;
return staff.map(st => st.role === 'starter' ? { ...st, extra: { ...st.extra, coat: k.primary, tie: k.secondary } } : st.role === 'greenkeeper' ? { ...st, extra: { ...st.extra, topC: k.primary } } : st); };
function tower(h = 40) {
const W = 30, H = h + 8, s = new G.Sprite(W, H, W >> 1, H - 1), deck = h - 4, top = H - 1 - deck;
const ST = G.ramp(['#3a3c42', '#5c6068', '#868b94', '#b0b5bd']), WOOD = G.ramp(['#3e2c1e', '#5c4430', '#7c5e40', '#9c7a54']), CLOTH = G.ramp(['#14161a', '#1e2126', '#2a2e34']);
const post = (x, y0, y1, z) => { for (let y = y0; y <= y1; y++) { s.set(x, y, ST[2], z); s.set(x + 1, y, ST[1], z); } };
post(5, top - 7, H - 4, 0); post(23, top - 7, H - 4, 0); post(2, top - 7, H - 1, 2); post(26, top - 7, H - 1, 2);
for (let y = top + 6; y < H - 2; y += 9) for (let i = 0; i <= 24; i++) { const x = 2 + i, yy = y + Math.round((i / 24) * 6 * ((y / 9) % 2 ? 1 : -1)); s.set(x, yy, ST[1], 1); }
for (let y = top; y <= top + 2; y++) for (let x = 1; x <= 28; x++) s.set(x, y, y === top ? WOOD[3] : WOOD[1 + (x % 2)], 3);
for (let x = 1; x <= 28; x++) { s.set(x, top - 6, ST[3], 3); s.set(x, top - 3, ST[2], 3); }
for (let y = top + 3; y <= top + 8; y++) for (let x = 3; x <= 26; x++) s.set(x, y, CLOTH[(x + y) % 3 ? 1 : 0], 2.5);
return { sprite: s.outline(G.hex('#120e10')), deck };
}
const FC = { r: '#c8282e', w: '#f4f1ea', b: '#1f3b8c', B: '#6fa4dc', y: '#f2c230', g: '#1f7a3a', k: '#1a1a1a', o: '#f08a24', n: '#8a5a2a' };
const at2 = (pts, x, y) => pts.some(([a, b]) => a === x && b === y);
const v3 = (a, b, c) => x => (x <= 3 ? a : x <= 6 ? b : c), h3 = (a, b, c) => (x, y) => (y <= 1 ? a : y <= 4 ? b : c);
const uj = (x, y) => (x <= 4 && y <= 2 ? (x === 2 || y === 1 ? 'r' : Math.abs(x - y * 2) < 1 || Math.abs(4 - x - y * 2) < 1 ? 'w' : 'b') : null);
const FLAG = {
'Sweden': (x, y) => (x === 3 || y === 3 ? 'y' : 'b'), 'Denmark': (x, y) => (x === 3 || y === 3 ? 'w' : 'r'), 'Finland': (x, y) => (x === 3 || y === 3 ? 'b' : 'w'),
'Norway': (x, y) => (x === 3 || y === 3 ? 'b' : (x >= 2 && x <= 4) || (y >= 2 && y <= 4) ? 'w' : 'r'),
'Scotland': (x, y) => (Math.abs(x - y * 10 / 6) < 1.1 || Math.abs(10 - x - y * 10 / 6) < 1.1 ? 'w' : 'b'),
'England': (x, y) => (x === 5 || y === 3 ? 'r' : 'w'),
'Wales': (x, y) => (at2([[6, 1], [3, 2], [4, 2], [5, 2], [6, 2], [7, 2], [4, 3], [5, 3], [6, 3], [7, 3], [8, 3], [3, 4], [5, 4], [7, 4]], x, y) ? 'r' : y <= 3 ? 'w' : 'g'),
'Ireland': v3('g', 'w', 'o'), 'France': v3('b', 'w', 'r'), 'Italy': v3('g', 'w', 'r'), 'Belgium': v3('k', 'y', 'r'), 'Nigeria': v3('g', 'w', 'g'),
'Mexico': (x, y) => (x === 5 && y === 3 ? 'n' : v3('g', 'w', 'r')(x)),
'Germany': h3('k', 'r', 'y'), 'Netherlands': h3('r', 'w', 'b'), 'Austria': h3('r', 'w', 'r'),
'Poland': (x, y) => (y <= 3 ? 'w' : 'r'),
'Croatia': (x, y) => (x >= 4 && x <= 6 && y >= 2 && y <= 4 ? ((x + y) % 2 ? 'r' : 'w') : h3('r', 'w', 'b')(x, y)),
'Colombia': (x, y) => (y <= 3 ? 'y' : y <= 5 ? 'b' : 'r'),
'Thailand': (x, y) => ['r', 'w', 'b', 'b', 'b', 'w', 'r'][y],
'Spain': (x, y) => (y <= 1 || y >= 5 ? 'r' : x === 2 && y === 3 ? 'r' : 'y'),
'Argentina': (x, y) => (x === 5 && y === 3 ? 'y' : h3('B', 'w', 'B')(x, y)),
'India': (x, y) => (x === 5 && y === 3 ? 'b' : h3('o', 'w', 'g')(x, y)),
'Japan': (x, y) => (Math.hypot(x - 5, y - 3) < 1.9 ? 'r' : 'w'),
'China': (x, y) => (at2([[1, 1], [2, 1], [1, 2], [2, 2], [4, 1], [5, 2], [5, 3], [4, 4]], x, y) ? 'y' : 'r'),
'South Korea': (x, y) => { const dx = x - 5, dy = y - 3; if (Math.hypot(dx, dy) < 1.8) return dy < 0 || (dy === 0 && dx < 0) ? 'r' : 'b';
return at2([[1, 1], [2, 1], [8, 1], [9, 1], [1, 5], [2, 5], [8, 5], [9, 5]], x, y) ? 'k' : 'w'; },
'United States': (x, y) => (x <= 4 && y <= 3 ? ((x + y) % 2 === 0 && y < 3 ? 'w' : 'b') : y % 2 === 0 ? 'r' : 'w'),
'Australia': (x, y) => uj(x, y) || (at2([[8, 1], [7, 3], [9, 3], [8, 5], [2, 5]], x, y) ? 'w' : 'b'),
'New Zealand': (x, y) => uj(x, y) || (at2([[8, 1], [7, 3], [9, 2], [8, 5]], x, y) ? 'r' : 'b'),
'Fiji': (x, y) => uj(x, y) || (x >= 7 && x <= 9 && y >= 2 && y <= 5 ? (y === 2 ? 'r' : 'w') : 'B'),
'Canada': (x, y) => (x <= 2 || x >= 8 ? 'r' : at2([[5, 1], [4, 2], [5, 2], [6, 2], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [4, 4], [5, 4], [6, 4], [5, 5]], x, y) ? 'r' : 'w'),
'Brazil': (x, y) => { const dx = Math.abs(x - 5), dy = Math.abs(y - 3); return Math.hypot(dx, dy) < 1.5 ? 'b' : dx / 5.5 + dy / 3.5 <= 1 ? 'y' : 'g'; },
'Chile': (x, y) => (y >= 4 ? 'r' : x <= 3 ? (at2([[2, 1], [1, 2]], x, y) ? 'w' : 'b') : 'w'),
'Czechia': (x, y) => (x < 4.5 - Math.abs(y - 3) * 1.4 ? 'b' : y <= 3 ? 'w' : 'r'),
'South Africa': (x, y) => { const dy = Math.abs(y - 3), arm = 4 - (dy * 4) / 3;
if (x < 2.2 - dy * 0.7) return 'k'; if (x < 3 - dy * 0.7) return 'y';
if ((dy === 0 && x >= 3) || (Math.abs(x - arm) < 0.8 && x <= 4)) return 'g';
if ((dy === 1 && x >= 4) || (Math.abs(x - arm) < 1.6 && x <= 5)) return 'w'; return y < 3 ? 'r' : 'b'; },
'Zimbabwe': (x, y) => (x <= 3 - Math.abs(y - 3) ? (x === 1 && y === 3 ? 'r' : 'w') : ['g', 'y', 'r', 'k', 'r', 'y', 'g'][y]),
'Kenya': (x, y) => (x >= 4 && x <= 6 && y >= 1 && y <= 5 && !((x === 4 || x === 6) && (y === 1 || y === 5)) ? (x === 5 ? 'r' : 'k') : ['k', 'k', 'w', 'r', 'w', 'g', 'g'][y]),
'Philippines': (x, y) => (x <= 4 - Math.abs(y - 3) * 1.3 ? (x === 1 && y === 3 ? 'y' : 'w') : y <= 2 ? 'b' : y === 3 ? (x < 6 ? 'w' : 'b') : 'r'),
'Morocco': (x, y) => (at2([[5, 1], [3, 2], [7, 2], [4, 3], [6, 3], [5, 3], [4, 4], [6, 4]], x, y) ? 'g' : 'r'),
'Venezuela': (x, y) => (at2([[3, 3], [4, 2], [5, 2], [6, 2], [7, 3]], x, y) ? 'w' : h3('y', 'b', 'r')(x, y)),
'Northern Ireland': (x, y) => (x === 5 && y === 1 ? 'y' : at2([[5, 2], [4, 3], [6, 3], [5, 4]], x, y) ? 'w' : x === 5 || y === 3 ? 'r' : 'w'),
'Portugal': (x, y) => (x === 4 && y === 3 ? 'w' : at2([[4, 2], [3, 3], [5, 3], [4, 4]], x, y) ? 'y' : x <= 3 ? 'g' : 'r'),
'Switzerland': (x, y) => ((x === 5 && y >= 1 && y <= 5) || (y === 3 && x >= 3 && x <= 7) ? 'w' : 'r'),
'Egypt': (x, y) => (at2([[5, 2], [4, 3], [5, 3], [6, 3]], x, y) ? 'y' : h3('r', 'w', 'k')(x, y)),
'Malaysia': (x, y) => (x <= 4 && y <= 3 ? (at2([[2, 0], [1, 1], [1, 2], [2, 3], [3, 1], [3, 2]], x, y) ? 'y' : 'b') : y % 2 ? 'w' : 'r'),
'Singapore': (x, y) => (y <= 3 ? (at2([[2, 0], [1, 1], [1, 2], [2, 3], [3, 1], [4, 2], [3, 3]], x, y) ? 'w' : 'r') : 'w'),
'Indonesia': (x, y) => (y <= 3 ? 'r' : 'w'),
'Vietnam': (x, y) => (at2([[5, 1], [3, 2], [4, 2], [5, 2], [6, 2], [7, 2], [4, 3], [5, 3], [6, 3], [4, 4], [6, 4]], x, y) ? 'y' : 'r'),
'United Arab Emirates': (x, y) => (x <= 2 ? 'r' : h3('g', 'w', 'k')(x, y)),
'Saudi Arabia': (x, y) => (at2([[2, 2], [3, 2], [5, 2], [6, 2], [8, 2], [3, 3], [4, 3], [6, 3], [7, 3], [8, 3], [8, 4], [2, 5], [3, 5], [4, 5], [5, 5], [6, 5], [7, 5], [8, 5]], x, y) ? 'w' : 'g'),
'Cambodia': (x, y) => (at2([[3, 2], [5, 2], [7, 2], [3, 3], [4, 3], [5, 3], [6, 3], [7, 3], [2, 4], [3, 4], [4, 4], [5, 4], [6, 4], [7, 4], [8, 4]], x, y) ? 'w' : h3('b', 'r', 'b')(x, y)),
'Laos': (x, y) => (Math.hypot(x - 5, y - 3) < 1.5 ? 'w' : h3('r', 'b', 'r')(x, y)),
'Turkey': (x, y) => (at2([[3, 1], [4, 1], [2, 2], [2, 3], [2, 4], [3, 5], [4, 5], [6, 2], [5, 3], [6, 3], [7, 3], [6, 4]], x, y) ? 'w' : 'r'),
};
const flags = new Map();
function flag(country) {
const fn = FLAG[country]; if (!fn) return null;
let f = flags.get(country); if (f) return f;
const rows = ['K'.repeat(13)];
for (let y = 0; y < 7; y++) { let r = 'K'; for (let x = 0; x < 11; x++) r += fn(x, y); rows.push(r + 'K'); }
rows.push('K'.repeat(13));
const pal = { K: '#120e10' }; for (const r of rows) for (const ch of r) if (FC[ch]) pal[ch] = FC[ch];
flags.set(country, (f = { rows, pal })); return f;
}
const PIECES = ['cap', 'coat', 'scarf', 'scarf2', 'umbrella', 'umbrella2', 'bag', 'bagTrim', 'tights', 'bib', 'bibBand', 'tie', 'propC', 'towel', 'yoke', 'cover', 'cover2'];
function outfit(who, sky) {
const x = who.extra || {}, base = who.base && G.Rig.outfits[who.base];
if (base && !Object.keys(x).length) return base;
const o = base ? { ...base } : L.build(sky ? L.dressFor(who.look, sky) : who.look);
if (x.topC) o.top = rp(x.topC);
if (x.trimC) { if (!o.tee) o.collar = rp(x.trimC); o.sleeveEdge = rp(x.trimC); o.toorie = o.brim || rp('#efece2'); }
for (const k of PIECES) if (x[k]) o[k] = rp(x[k]);
if (x.blazer) o.blazer = true;
if (x.bagStyle) o.bagStyle = x.bagStyle;
if (x.coverPom) o.coverPom = true;
if (x.belly) o.belly = x.belly;
if (x.headset) o.headset = true;
if (x.headsetC) { o.headset = true; o.headsetC = rp(x.headsetC); }
if (x.tee) o.tee = true;
if (x.prac !== undefined) o.prac = x.prac;
if (x.prop) o.prop = x.prop;
if (who.hand === 'left') o.lefty = true; else if (!base) delete o.lefty;
if (x.kid) o.build = { w: (o.build ? o.build.w : 1) * 0.82, h: 0.72 };
if (x.child) {
if (!o.topStyle) o.tee = true;
o.belt = o.top;
if (x.child === 'jeans' && !o.shorts) o.legs = rp(DENIM);
o.build = { w: CHILD_W, h: 1, s: CHILD_S };
}
return o;
}
const STAND = (() => { const o = { ...G.Rig.poses.stand }; delete o.bag; return o; })();
function pose(who) {
const p = who.pose || (caddies.includes(who) || (who.id && who.id.startsWith('caddie-')) ? 'bag' : 'stand');
return p === 'bag' ? G.Rig.poses.stand : p === 'watch' ? G.Rig.poses.watch : STAND;
}
const ACTIONS = ['carry', 'pin', 'umbrella', 'towel'];
function caddieAs(who, action = 'carry') {
const x = who.extra || {};
if (action === 'pin') return { ...who, pose: 'stand', extra: { ...x, prop: 'flagstick' } };
if (action === 'umbrella') return { ...who, pose: 'watch', extra: { ...x, umbrella: x.bag || '#203059', umbrella2: x.bagTrim || '#e8e4d8' } };
if (action === 'towel') return { ...who, pose: 'bag', extra: { ...x, towel: '#efece2' } };
return { ...who, pose: 'bag' };
}
const FACE_HW = { 7: 5.5, 8: 6.5, 9: 7, 10: 7, 11: 7, 12: 7, 13: 7, 14: 7, 15: 6.5, 16: 5.5, 17: 4 };
const inFace = (x, y) => FACE_HW[y] !== undefined && Math.abs(x + 0.5 - 12) <= FACE_HW[y];
const DOME = { 2: 4, 3: 6, 4: 7, 5: 7.5, 6: 8, 7: 8, 8: 8 };
const inDome = (x, y, grow = 0) => DOME[y] !== undefined && Math.abs(x + 0.5 - 12) <= DOME[y] + grow;
const MOODS = ['neutral', 'happy', 'focus', 'wince', 'shock'];
const SKINISH = new Set(['S', 'd', 's', 'p', 'h']);
function features(set, get, a, mood, o) {
const skinAt = (x, y) => SKINISH.has(get(x, y)), sk = (x, y, c) => { if (skinAt(x, y)) set(x, y, c); };
const [cl, cr] = a.cheekX, ey = a.eyeY, [m0, m1] = a.mouthX, my = a.mouthY, cx = (m0 + m1) >> 1;
const bY = o.browRow ?? ey - 1, browsOn = mood === 'neutral' || mood === 'happy' ? o.brows : true;
if (!o.mouthOnly) for (const ex of a.eyeX) {
const inner = ex === a.eyeX[0] ? ex + 1 : ex, outer = ex === a.eyeX[0] ? ex : ex + 1;
if (browsOn) {
if (mood === 'wince') { sk(outer, bY - 1, 'h'); sk(inner, bY, 'h'); sk(inner + (inner > outer ? 1 : -1), bY, 'h'); }
else if (mood === 'focus') { sk(ex - 1, bY, 'h'); sk(ex, bY, 'h'); sk(ex + 1, bY, 'h'); sk(ex + 2, bY, 'h'); }
else { const yb = mood === 'shock' ? bY - 2 : mood === 'happy' ? bY - 1 : bY; sk(ex, yb, 'h'); sk(ex + 1, yb, 'h'); }
}
if (o.glasses) continue;
if (mood === 'wince') { set(outer, ey - 1, 'e'); set(inner, ey, 'e'); }
else if (mood === 'happy') { set(ex, ey, 'e'); set(ex + 1, ey, 'e'); set(ex, ey + 1, 'd'); set(ex + 1, ey + 1, 'd'); }
else { set(ex, ey, 'e'); set(ex + 1, ey, 'e'); if (mood === 'shock') { set(ex, ey - 1, 'e'); set(ex + 1, ey - 1, 'e'); } }
}
if (!o.mouthOnly) set(cl, a.cheekY, 'p'), set(cr, a.cheekY, 'p');
if (mood === 'happy' && !o.mouthOnly) { set(cl + 1, a.cheekY, 'p'); set(cr - 1, a.cheekY, 'p'); }
if (mood === 'happy') { set(m0 - 1, my - 1, 'm'); set(m1 + 1, my - 1, 'm'); for (let x = m0; x <= m1; x++) set(x, my, 'm'); for (let x = m0 + 1; x <= m1 - 1; x++) set(x, my + 1, 'm'); }
else if (mood === 'wince') { for (let x = m0; x <= m1; x++) set(x, my, 'm'); set(m0 - 1, my + 1, 'm'); set(m1 + 1, my + 1, 'm'); }
else if (mood === 'focus') { for (let x = cx; x <= cx + 1; x++) set(x, my, 'm'); }
else if (mood === 'shock') { for (let y = my; y <= my + 1; y++) for (let x = cx; x <= cx + 1; x++) set(x, y, 'e'); }
else for (let x = m0; x <= m1; x++) set(x, my, 'm');
}
function expressDrawn(pt, a, mood) {
if (mood === 'neutral' || !MOODS.includes(mood)) return pt;
const g = pt.rows.map(r => [...r]), get = (x, y) => (g[y] ? g[y][x] : undefined), set = (x, y, c) => { if (g[y] && g[y][x] !== undefined) g[y][x] = c; };
for (let y = a.eyeY - 1; y <= a.mouthY + 1; y++) for (let x = 5; x <= 18; x++) if ('emp'.includes(get(x, y))) set(x, y, 'S');
features(set, get, a, mood, { brows: false });
const rows = g.map(r => r.join('')), pal = { ...pt.pal }; if (!pal.h) pal.h = pal.K;
return { rows, pal };
}
const MOIRA_AT = { eyeY: 11, eyeX: [7, 15], mouthY: 15, mouthX: [11, 13], cheekY: 13, cheekX: [6, 17] };
const FACE_AT = { eyeY: 12, eyeX: [7, 15], mouthY: 16, mouthX: [10, 13], cheekY: 14, cheekX: [6, 17] };
function portrait(who, mood = 'neutral') {
if (!MOODS.includes(mood)) mood = 'neutral';
if (who.portrait) return expressDrawn(who.portrait, who.portraitAt || MOIRA_AT, mood);
const lk = who.look, x0 = who.extra || {}, O = outfit({ look: lk, extra: { ...x0, kid: false } }), H = L.hexOf;
const at = (r, i) => H(r[Math.max(0, Math.min(r.length - 1, i < 0 ? r.length + i : i))]);
const mix = (a, b, t) => H(G.mix(G.hex(a), G.hex(b), t));
const over = O.boxy || O.puffer, cloth = O.coat || over || O.top, under = O.coat || over ? O.top : O.sleeve || O.top; const iv = x0.trimC && x0.topC ? 1 : 0;
const pal = {
K: '#1b1210', e: '#1b1210', S: at(O.skin, -1), d: at(O.skin, -2), s: at(O.skin, -3), p: mix(at(O.skin, -1), '#e0605a', 0.35), m: mix(at(O.skin, 1), '#a0302a', 0.35),
h: at(O.hair, 1), H: at(O.hair, 2), r: at(O.hair, 3),
b: at(O.cap, 2), B: at(O.cap, 3), c: at(O.cap, 4), f: at(O.cap, 1), q: at(O.brim || O.cap, 1), Q: at(O.brim || O.cap, 3), o: at(O.brim || O.cap, -2), t: O.toorie ? at(O.toorie, 3) : '#b8322e',
j: at(cloth, 1 + iv), J: at(cloth, 2 + iv), g: at(cloth, 3 + iv), u: at(under, 2 + iv), U: at(under, 3 + iv), w: at(O.collar, -2), W: at(O.collar, -3), z: '#e6e0cf',
A: '#2a2a30', P: at(O.pattern === 'leaf' && !O.leaf2 && O.top2 && G.Rig.softer ? G.Rig.softer(cloth, O.top2) : O.top2 || cloth, 3), X: at(O.bib || cloth, -2), Y: at(O.bibBand || O.bib || cloth, 2), T: at(O.tie || cloth, 2), V: at(O.tie || cloth, 1), R: at(O.tie2 || O.tie || cloth, 2), l: '#151a28', L: '#7fa6cc', n: at(O.scarf || cloth, 2), y: at(O.hoodC || cloth, 3), N: at(O.scarf2 || O.scarf || cloth, 3),
};
const g = Array.from({ length: 24 }, () => Array(24).fill('.'));
const set = (x, y, c) => { if (x >= 0 && y >= 0 && x < 24 && y < 24) g[y][x] = c; };
const each = (fn) => { for (let y = 0; y < 24; y++) for (let x = 0; x < 24; x++) fn(x, y); };
const hs = lk.hair, hat = lk.hat === 'none' ? null : lk.hat, cs = O.capStyle || lk.hat;
const hairTex = (x, y) => (hs === 'curly' || hs === 'afro' ? ((x * 5 + y * 3) % 4 < 2 ? 'h' : (x + y) % 3 ? 'H' : 'r') : hs === 'locs' ? (x % 2 ? 'h' : y % 4 ? 'H' : 'r')
: hs === 'slick' && y >= 3 && y <= 4 ? 'r' : x < 10 && y < 7 ? 'r' : x > 16 ? 'h' : 'H');
each((x, y) => { if (y < 19) return; const hw = y === 19 ? 8 : y === 20 ? 10.5 : 12; const dx = Math.abs(x + 0.5 - 12); if (dx > hw) return;
set(x, y, dx > hw - 1.2 ? 'j' : x < 9 && y < 21 ? 'g' : 'J'); });
const TT = lk.shirt;
if (!O.coat) {
if (lk.pattern === 'stripes' && TT !== 'rain') each((x, y) => { if (y >= 20 && y % 2 === 0 && g[y][x] === 'J') set(x, y, 'P'); });
if (lk.pattern === 'argyle' && TT !== 'rain') each((x, y) => { if (y >= 20 && g[y][x] !== '.' && g[y][x] !== 'j' && (Math.abs(x + 0.5 - 12) + Math.abs(y - 22) * 1.1 < 2.6 || Math.abs(Math.abs(x + 0.5 - 12) - 6) + Math.abs(y - 21) * 1.1 < 2.2)) set(x, y, 'P'); });
if (TT === 'slipover') each((x, y) => { const dx = Math.abs(x + 0.5 - 12); if (y >= 19 && dx > 9.5 && dx <= (y === 19 ? 8 : y === 20 ? 10.5 : 12)) set(x, y, 'u'); if (y >= 19 && dx < 23.5 - y) set(x, y, y < 20 ? 'w' : 'u'); });
} else {
each((x, y) => { const dx = Math.abs(x + 0.5 - 12); if (y >= 19 && dx < 24 - y) set(x, y, dx < 22.5 - y ? (O.blazer ? 'w' : 'U') : 'j'); });
}
if (O.bareArms && !O.coat) each((x, y) => { const dx = Math.abs(x + 0.5 - 12); if (y >= 20 && dx > 9 && g[y][x] !== '.') set(x, y, x < 12 ? 'S' : 'd'); });
if (O.bib) each((x, y) => { const dx = Math.abs(x + 0.5 - 12); if (y >= 20 && dx < 6.5 && g[y][x] !== '.') set(x, y, y === 21 && O.bibBand ? 'Y' : 'X'); });
for (let y = 16; y <= 19; y++) for (let x = 9; x <= 14; x++) set(x, y, y === 16 ? 'S' : 'd');
if (TT === 'qzip' && !O.coat) { for (let y = 17; y <= 19; y++) for (let x = 8; x <= 15; x++) set(x, y, x < 11 ? 'g' : 'J'); for (let y = 18; y <= 23; y++) set(12, y, 'z'); }
else if (TT === 'rain' && !O.coat) { for (let y = 16; y <= 19; y++) for (let x = 7; x <= 16; x++) if (y > 16 || (x > 7 && x < 16)) set(x, y, x < 10 ? 'g' : 'J'); for (let y = 18; y <= 23; y++) set(12, y, 'j'); }
else if (TT === 'jumper' && !O.coat) { for (let x = 8; x <= 15; x++) set(x, 19, 'j'); if (lk.collar !== 'match') { set(9, 18, 'w'); set(10, 19, 'w'); set(14, 18, 'w'); set(13, 19, 'w'); } }
else if (TT !== 'slipover' || O.coat) {
for (const [x, y] of [[8, 18], [9, 18], [9, 19], [10, 19], [15, 18], [14, 18], [14, 19], [13, 19], [8, 19], [15, 19]]) set(x, y, x < 12 ? 'w' : 'W');
if (!O.coat) { set(11, 20, 'W'); set(12, 20, 'W'); set(12, 21, 'W'); }
}
if (O.coat && !O.blazer) for (let y = 17; y <= 19; y++) for (const x of [6, 7, 16, 17]) set(x, y, x < 12 ? 'g' : 'J');
if (O.tie) for (let y = 19; y <= 23; y++) { const st = O.tie2 && y % 2; set(11, y, st ? 'R' : 'T'); set(12, y, y === 19 ? 'T' : st ? 'R' : 'V'); }
if (!O.coat && (over || (O.tee && TT === 'tee'))) for (let y = 18; y <= 21; y++) for (let x = 8; x <= 15; x++) { const dx = Math.abs(x + 0.5 - 12); set(x, y, y === 18 ? (dx > 3 ? 'u' : 'd') : y === 19 ? (dx < 2 ? 'd' : 'u') : 'U'); }
if (O.hood && !O.coat) { for (let y = 16; y <= 19; y++) for (const x of [5, 6, 7, 8, 15, 16, 17, 18]) if (y > 16 || (x > 5 && x < 18)) set(x, y, x === 8 || x === 15 ? 'y' : x < 12 ? 'g' : 'j'); for (let x = 9; x <= 14; x++) set(x, 19, x === 9 || x === 14 ? 'y' : 'J'); for (const x of [10, 13]) for (let y = 20; y <= 22; y++) set(x, y, 'z'); }
if (O.pattern === 'leaf' && !O.coat) for (const [x, y] of [[4, 21], [5, 20], [5, 22], [8, 21], [9, 22], [15, 21], [14, 22], [18, 20], [19, 21], [18, 22], [21, 22], [2, 22]]) if ('Jgj'.includes(g[y][x])) set(x, y, 'P');
if (over && !O.coat) { each((x, y) => { const dx = Math.abs(x + 0.5 - 12); if (y < 19 || g[y][x] === '.') return; if (O.puffer && dx > 9) set(x, y, x < 12 ? 'U' : 'u'); else if (dx > 3.4 && dx < 4.6) set(x, y, 'j'); else if (dx < 3.4 && y > 21) set(x, y, 'U'); });
if (O.puffer) for (let y = 17; y <= 19; y++) for (const x of [6, 7, 8, 15, 16, 17]) set(x, y, x < 12 ? 'g' : 'J'); }
if (O.scarf) { for (let x = 7; x <= 16; x++) { set(x, 18, (x & 1) && O.scarf2 ? 'N' : 'n'); set(x, 19, 'n'); } for (let y = 20; y <= 23; y++) { set(14, y, y & 1 && O.scarf2 ? 'N' : 'n'); set(15, y, 'n'); } }
if (hs === 'long') each((x, y) => { const dx = Math.abs(x + 0.5 - 12); if (y >= 8 && y <= 21 && dx <= 9.5 - Math.max(0, y - 17) * 0.4 && (y < 15 || dx > 4.5)) set(x, y, hairTex(x, y)); });
if (hs === 'ponytail') for (let y = 11; y <= 20; y++) for (const x of [19, 20]) set(x - (y > 17 ? 1 : 0), y, x === 19 ? 'H' : 'h');
if (hs === 'curly') each((x, y) => { const dx = Math.abs(x + 0.5 - 12); if (y >= 7 && y <= 14 && dx <= 9.5 && dx > 6) set(x, y, hairTex(x, y)); });
if (hs === 'afro') each((x, y) => { if (Math.hypot((x + 0.5 - 12) / 11, (y - (hat ? 7.5 : 6)) / 8) < 1 && y <= 15) set(x, y, hairTex(x, y)); });
if (hs === 'locs') each((x, y) => { const dx = Math.abs(x + 0.5 - 12); if (y >= 8 && y <= 22 && dx <= 10 - Math.max(0, y - 18) * 0.5 && (y < 15 || dx > 4.5)) set(x, y, hairTex(x, y)); });
if (hs === 'bob') each((x, y) => { const dx = Math.abs(x + 0.5 - 12); if (y >= 8 && y <= 16 && dx <= 9 && (y < 15 || dx > 5.5)) set(x, y, y === 16 ? 'h' : hairTex(x, y)); });
if (hs === 'braids') for (let y = 12; y <= 21; y++) for (const x of [3, 4, 19, 20]) set(x, y, y === 21 ? 'r' : (y + (x > 12 ? 1 : 0)) % 2 ? 'H' : 'h');
for (let y = 11; y <= 13; y++) { set(4, y, 'S'); set(19, y, 'd'); }
each((x, y) => { if (inFace(x, y)) set(x, y, x + 0.5 - 12 > FACE_HW[y] - 1.2 || y === 17 ? 'd' : 'S'); });
each((x, y) => { if (inDome(x, y)) set(x, y, hs === 'shaved' ? (x > 15 ? 'd' : 'S') : hs === 'buzz' ? ((x + 2 * y) % 3 === 0 ? 'S' : 'H')
: hs === 'receding' ? (y >= 5 && Math.abs(x + 0.5 - 12) > 5.5 ? hairTex(x, y) : x > 15 ? 'd' : 'S')
: hs === 'cornrows' ? (x % 2 ? 'h' : 'd') : hairTex(x, y)); });
if (hs === 'curly') each((x, y) => { if (inDome(x, y, 1.5) && y >= 1 && !inFace(x, y)) set(x, y, hairTex(x, y)); });
if (hs === 'bun' && (!hat || cs === 'visor')) for (let y = 0; y <= 3; y++) for (let x = 9; x <= 14; x++) if (Math.hypot(x + 0.5 - 12, y - 1.7) < 2.6) set(x, y, hairTex(x, y));
const swept = hs === 'bun' || hs === 'ponytail' || hs === 'braids' || hs === 'slick' || hs === 'cornrows';
if (hs === 'bob') for (let x = 5; x <= 18; x++) { set(x, 8, hairTex(x, 8)); set(x, 9, x === 5 || x === 18 ? 'h' : 'H'); }
else if (hs !== 'shaved' && hs !== 'buzz' && hs !== 'receding') {
for (let x = 5; x <= 18; x++) { if (swept ? x < 7 || x > 16 : (x + 1) % 5 || hs === 'afro' || hs === 'locs') set(x, 8, hairTex(x, 8)); }
if (!swept) for (let x = 6; x <= 11; x++) if ((x & 1) === 0) set(x, 9, 'H');
for (let y = 9; y <= (hs === 'long' || hs === 'locs' ? 16 : hs === 'bob' ? 15 : 11); y++) { set(5, y, 'h'); set(18, y, 'h'); }
}
if (hs === 'bob') for (let y = 10; y <= 15; y++) { set(5, y, 'h'); set(18, y, 'h'); }
if (hs === 'receding') for (let y = 9; y <= 11; y++) { set(5, y, 'h'); set(18, y, 'h'); }
const domeHat = (top, band) => each((x, y) => { if (y >= top && inDome(x, y, 0.6) && y <= band + 1) set(x, y, y >= band ? ((x & 1) ? 'f' : 'b') : x < 9 ? 'c' : x > 16 ? 'b' : 'B'); });
if (cs === 'beanie') { domeHat(1, 7); if (O.pom) for (let y = 0; y <= 2; y++) for (let x = 9; x <= 14; x++) if (Math.hypot(x + 0.5 - 12, y - 0.5) < 2.4) set(x, y, (x + y) & 1 ? 'o' : 'Q'); }
if (cs === 'flat') { each((x, y) => { if (y >= 3 && y <= 7 && inDome(x, y, y > 4 ? 0.8 : 0)) set(x, y, x < 9 ? 'c' : x > 16 ? 'b' : 'B'); }); for (let x = 3; x <= 19; x++) set(x, 8, 'f'); for (let x = 6; x <= 17; x++) if (g[9][x] === 'S' || g[9][x] === 'H') set(x, 9, 'd'); }
if (cs === 'ball') { each((x, y) => { if (y >= 2 && y <= 8 && inDome(x, y, 0.5)) set(x, y, x < 9 ? 'c' : x > 16 ? 'b' : x === 12 ? 'b' : 'B'); }); set(11, 2, 'b'); set(12, 2, 'b'); if (O.rope) for (let x = 7; x <= 16; x++) set(x, 7, x % 2 ? 'z' : 'w');
for (let x = 3; x <= 20; x++) { set(x, 8, x < 8 ? 'Q' : 'q'); if (x > 4 && x < 19) set(x, 9, 'q'); } for (let x = 6; x <= 17; x++) if (inFace(x, 10)) set(x, 10, 'd'); }
if (cs === 'headband') for (let x = 4; x <= 19; x++) for (const y of [6, 7]) if (g[y][x] !== '.') set(x, y, y === 6 ? (x < 9 ? 'c' : 'B') : 'b');
if (cs === 'visor') { for (let x = 4; x <= 19; x++) set(x, 7, x < 9 ? 'c' : 'B'); for (let x = 3; x <= 20; x++) { set(x, 8, 'b'); if (x > 4 && x < 19) set(x, 9, 'f'); } }
if (cs === 'bucket') { each((x, y) => { if (y >= 2 && y <= 7 && inDome(x, y, -0.5)) set(x, y, x < 9 ? 'c' : x > 16 ? 'b' : 'B'); }); for (let x = 1; x <= 22; x++) { set(x, 8, x < 6 ? 'B' : 'b'); if (x > 2 && x < 21) set(x, 9, 'f'); } }
if (cs === 'tam') { each((x, y) => { const dx = x + 0.5 - 13.2; if (y >= 1 && y <= 6 && Math.abs(dx) <= [0, 7, 10, 11, 11, 10, 8][y]) set(x, y, y > 4 ? 'b' : x < 9 ? 'c' : 'B'); });
for (let x = 5; x <= 18; x++) set(x, 7, 'f'); set(13, 0, 't'); set(14, 0, 't'); }
const cover = cs === 'ball' || cs === 'flat' || cs === 'bucket', specs = lk.eyes === 'shades' || lk.eyes === 'wrap', get = (x, y) => (g[y] ? g[y][x] : undefined);
set(11, 14, 'd'); set(12, 14, 'd');
const mo = MOODS.includes(mood) ? mood : 'neutral', faceOpts = { brows: !cover && hs !== 'shaved', glasses: specs, browRow: lk.eyes === 'wrap' && mo !== 'neutral' ? 10 : 11 };
features(set, get, FACE_AT, mo, faceOpts);
const bd = lk.beard;
if (bd && bd !== 'none') {
for (let x = 9; x <= 14; x++) set(x, 15, x < 11 ? 'H' : 'h');
if (bd === 'short') each((x, y) => { if (inFace(x, y) && y >= 16 && g[y][x] !== 'm' && (x + y) & 1) set(x, y, 'h'); });
if (bd === 'full') { each((x, y) => { if ((inFace(x, y) && y >= 14 && (y > 14 || x < 7 || x > 16)) && g[y][x] !== 'm') set(x, y, hairTex(x, y)); });
for (let x = 8; x <= 15; x++) { set(x, 18, hairTex(x, 18)); if (x > 8 && x < 15) set(x, 19, 'h'); } }
if (mo !== 'neutral') features(set, get, FACE_AT, mo, { mouthOnly: true });
}
if (lk.eyes === 'shades') { for (const ex of [6, 14]) for (let x = ex; x <= ex + 3; x++) { set(x, 12, x === ex ? 'L' : 'l'); set(x, 13, 'l'); } for (let x = 10; x <= 13; x++) set(x, 12, 'l'); }
if (lk.eyes === 'wrap') for (let x = 5; x <= 18; x++) { set(x, 11, x > 6 && x < 11 ? 'L' : 'l'); set(x, 12, 'l'); set(x, 13, x === 11 || x === 12 ? 'S' : 'l'); }
if (lk.eyes === 'specs') { for (const ex of [6, 14]) { for (let x = ex; x <= ex + 3; x++) { set(x, 11, 'L'); set(x, 13, 'L'); } set(ex, 12, 'L'); set(ex + 3, 12, 'L'); } for (let x = 10; x <= 13; x++) set(x, 11, 'L'); }
if (O.headset) { for (const x of [3, 4, 19, 20]) for (let y = 10; y <= 13; y++) set(x, y, 'A');
for (let x = 4; x <= 19; x++) for (let y = 0; y < 12; y++) if (g[y][x] !== '.') { set(x, y, 'A'); break; } }
const out = g.map(r => r.slice());
each((x, y) => { if (g[y][x] !== '.') return; for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const v = g[y + dy] && g[y + dy][x + dx]; if (v && v !== '.') { out[y][x] = 'K'; return; } } });
const rows = out.map(r => r.join(''));
const used = {}; for (const r of rows) for (const ch of r) if (ch !== '.' && pal[ch]) used[ch] = pal[ch];
return { rows, pal: used };
}
const key = (who, sky, clb) => [who.custom ? who.id + ':' + L.key(who.look) : who.id || 'look:' + L.key(who.look), who.pose || '', who.hand || '', sky || '', typeof clb === 'string' ? clb : clb ? JSON.stringify(clb) : '',
who.extra ? Object.keys(who.extra).filter(k => who.extra[k] != null && who.extra[k] !== false).sort().map(k => k + '=' + who.extra[k]).join(',') : ''].join('|');
function walker(seed, day = 'fair', now) {
const pt = patron(seed + 50000, day, now), r = rng(seed + 9);
return { person: { ...pt, id: 'walker' + seed, pose: 'stand', extra: { ...pt.extra, prop: 'lead', umbrella: null, umbrella2: null } },
dog: { species: 'dog', coat: G.Fauna ? G.Fauna.DOGS[Math.floor(r() * G.Fauna.DOGS.length)] : 'black' } };
}
const PARK = ['jogger', 'elder', 'pushchair', 'teen', 'dogwalker'];
const PRAMS = ['#2e4560', '#3b6b39', '#5a2a4a', '#2b2b30', '#a8875a', '#7a2a26'], PHONES = ['#f2f0ea', '#d8403a', '#f07aa0', '#5fb0e6', '#f2cf55', '#9ad04a'];
const BRIGHT = ['red', 'sky', 'pink', 'mustard', 'teal', 'lavender', 'white', 'black', 'navy'];
function parkgoer(kind, seed = 1, day = 'fair', now) {
const k = PARK.includes(kind) ? kind : PARK[Math.abs(seed | 0) % PARK.length];
const ri = rng(seed * 13 + 70001), pk = a => a[Math.floor(ri() * a.length)], pi = q => ri() < q;
const r = rng(seed * 7 + (DAYS[day] || 1) * 7919 + 333), pick = a => a[Math.floor(r() * a.length)], p = q => r() < q;
const hot = day === 'hot', wet = day === 'rain', cold = day === 'cold' || wet, col = hot ? SUNNY : MUTED;
const elder = k === 'elder', teen = k === 'teen';
const hair0 = elder ? pk(['short', 'receding', 'receding', 'bob', 'bun', 'shaved', 'curly']) : pk(['short', 'short', 'long', 'ponytail', 'buzz', 'curly', 'bun', 'afro', 'locs', 'braids', 'bob', 'cornrows', 'slick', 'shaved']);
const who = { skin: pk(ids('skin')), hair: hair0, hairC: elder ? pk(['grey', 'white', 'saltpepper', 'grey']) : pk(['black', 'darkbrown', 'chestnut', 'blond', 'auburn', 'strawberry', 'black', 'darkbrown']),
beard: !teen && !['long', 'ponytail', 'bun', 'braids', 'bob'].includes(hair0) && pi(elder ? 0.35 : 0.2) ? pk(['mous', 'short', 'full']) : 'none',
build: teen || k === 'jogger' ? pk(['slim', 'slim', 'regular']) : pk(['slim', 'regular', 'regular', 'broad']), height: teen ? pk(['short', 'average']) : pk(ids('height')), figure: pi(0.3) ? 'curved' : 'straight' };
const extra = {};
let wear;
if (k === 'jogger') {
const hat = cold ? pick(['beanie', 'headband', 'none']) : pick(['headband', 'none', 'none']);
wear = { hat, hatC: hat === 'headband' ? pick(['white', 'black', 'red', 'sky']) : pick(BRIGHT), shirt: cold ? (wet ? 'rain' : 'qzip') : pick(['polo', 'sleeveless', 'polo']), top: pick(BRIGHT),
legs: cold ? 'long' : 'shorts', legsC: pick(['black', 'black', 'navy', 'grey']), shoes: pick(['white', 'white', 'black']), eyes: !cold && p(0.3) ? 'wrap' : 'none' };
if (wear.shirt === 'polo') extra.tee = true;
} else if (k === 'elder') {
const skirt = who.figure === 'curved' && p(0.4);
wear = { hat: 'flat', hatC: pick(['tweed', 'tweed', 'grey', 'navy', 'khaki', 'black']), shirt: wet ? 'rain' : pick(['jumper', 'slipover', 'qzip', 'jumper']), top: pick(MUTED), pattern: p(0.15) ? 'argyle' : 'none', top2: pick(MUTED),
collar: 'white', legs: skirt ? 'skirt' : 'long', legsC: pick(['grey', 'khaki', 'navy', 'tweed', 'black']), shoes: pick(['brown', 'black', 'tan']), eyes: p(0.45) ? 'specs' : 'none' };
if (cold ? p(0.6) : !hot && p(0.25)) extra.coat = pick(COATS);
if (cold && p(0.5)) { const sc = pick(SCARVES); extra.scarf = sc[0]; extra.scarf2 = sc[1]; }
if (skirt) extra.tights = pick(['#2b2b30', '#3a2a24', '#2e3d6b']);
if (!wet && p(0.35)) { const b = pick(BRELLAS); extra.umbrella = b[0]; extra.prop = 'brolly'; }
} else if (k === 'pushchair') {
const hat = hot ? pick(['bucket', 'none', 'none']) : cold ? pick(['beanie', 'pom', 'none']) : 'none';
wear = { hat, hatC: pick(col), hatC2: pick(['white', 'navy']), shirt: wet ? 'rain' : cold ? pick(['jumper', 'qzip']) : pick(['polo', 'jumper', 'polo']), top: pick(hot ? SUNNY : ids('top')),
legs: hot && p(0.4) ? 'shorts' : p(0.25) ? 'skirt' : 'long', legsC: pick(col), shoes: pick(['white', 'brown', 'black', 'tan']), eyes: hot && p(0.4) ? 'shades' : 'none' };
if (wear.shirt === 'polo') extra.tee = true;
if (cold && p(0.4)) extra.coat = pick(COATS);
if (wear.legs === 'skirt' && !hot) extra.tights = pick(['#2b2b30', '#3a2a24']);
extra.prop = 'pushchair'; extra.propC = pick(PRAMS);
} else if (k === 'teen') {
const hat = cold ? pick(['beanie', 'beanie', 'none']) : 'none';
wear = { hat, hatC: pick(BRIGHT), shirt: wet ? 'rain' : hot ? 'polo' : pick(['jumper', 'jumper', 'polo']), top: pick(BRIGHT), legs: hot && p(0.5) ? 'shorts' : 'long',
legsC: pick(['navy', 'black', 'grey', 'khaki']), shoes: pick(['white', 'white', 'black']), eyes: 'none' };
if (wear.shirt === 'polo') extra.tee = true;
extra.headsetC = pick(PHONES);
} else {
const hat = cold ? pick(['beanie', 'flat', 'pom', 'none']) : hot ? pick(['bucket', 'none']) : pick(['none', 'none', 'flat', 'beanie']);
wear = { hat, hatC: pick(col), hatC2: pick(['white', 'red', 'navy']), shirt: wet ? 'rain' : cold ? pick(['jumper', 'qzip', 'rain']) : pick(['polo', 'jumper', 'qzip']), top: pick(hot ? SUNNY : ids('top')),
legs: hot && p(0.4) ? 'shorts' : 'long', legsC: pick(col), shoes: pick(['brown', 'black', 'white', 'tan']), eyes: hot && p(0.4) ? 'shades' : 'none' };
if (cold && p(0.4)) extra.coat = pick(COATS);
extra.prop = 'lead';
}
const lk = look({ name: '', ...who, ...wear, collar: wear.collar || pick(['white', 'match']), glove: 'none' });
const push = k === 'pushchair', out = { id: 'park-' + k + '-' + seed, kind: k, look: lk, extra, pose: push ? 'pushStand' : 'stand',
move: k === 'jogger' ? 'jog' : push ? 'push' : 'walk', idle: push ? 'pushGlance' : 'glance', w: push ? 48 : 30 };
if (k === 'dogwalker') out.dog = { species: 'dog', coat: G.Fauna ? G.Fauna.DOGS[Math.floor(ri() * G.Fauna.DOGS.length)] : 'black' };
return out;
}
const park = (n, seed = 1, day = 'fair', now) => { const r = rng(seed * 31 + 5), ks = PARK.slice(); for (let i = ks.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [ks[i], ks[j]] = [ks[j], ks[i]]; }
return Array.from({ length: n }, (_, i) => parkgoer(ks[i % ks.length], seed * 1000 + i, day, now)); };
function member(seed = 1, day = 'fair', now) {
const ri = rng(seed * 17 + 80021), pk = a => a[Math.floor(ri() * a.length)], pi = q => ri() < q;
const r = rng(seed * 11 + (DAYS[day] || 1) * 7919 + 555), pick = a => a[Math.floor(r() * a.length)], p = q => r() < q;
const hot = day === 'hot', wet = day === 'rain', cold = day === 'cold' || wet, woman = pi(0.35), older = pi(0.45);
const hair = woman ? pk(['bob', 'short', 'ponytail', 'bun', 'curly', 'long']) : older ? pk(['short', 'receding', 'receding', 'shaved', 'curly']) : pk(['short', 'short', 'buzz', 'curly', 'slick', 'afro', 'locs']);
const hat = wet ? 'bucket' : cold ? pick(['beanie', 'ball', 'flat', 'ball']) : hot ? pick(['visor', 'ball', 'bucket', 'ball']) : pick(['ball', 'ball', 'visor', 'none', 'flat']);
const shirt = wet ? 'rain' : cold ? pick(['jumper', 'qzip', 'slipover', 'qzip']) : hot ? 'polo' : pick(['polo', 'polo', 'qzip', 'slipover']);
const legs = woman ? (hot ? pick(['skirt', 'shorts', 'long']) : pick(['long', 'long', 'skirt'])) : hot ? pick(['shorts', 'long']) : 'long';
const lk = look({ name: '', skin: pk(ids('skin')), hair, hairC: older ? pk(['grey', 'white', 'saltpepper']) : pk(['black', 'darkbrown', 'chestnut', 'blond', 'auburn', 'black']),
beard: !woman && !['locs'].includes(hair) && pi(older ? 0.35 : 0.2) ? pk(['mous', 'short', 'full']) : 'none',
hat, hatC: pick([...PLAIN, 'red']), shirt, top: pick(hot ? SUNNY : PLAIN), pattern: shirt === 'jumper' && p(0.2) ? 'argyle' : 'none', top2: pick(MUTED),
collar: pick(['match', 'white']), legs, legsC: pick(['navy', 'grey', 'khaki', 'black', 'white', 'tweed']), shoes: pick(['white', 'white', 'brown', 'black']), glove: pick(['white', 'white', 'black']),
figure: woman ? 'curved' : 'straight', build: pk(['slim', 'regular', 'regular', 'broad']), height: pk(ids('height')) });
const [bag, bagTrim] = [pick(['#203059', '#2b2b30', '#7a1f24', '#e8e4d8', '#2f4a32', '#5b3a2a']), pick(['#bb9a55', '#85878c', '#e8e4d8', '#c94a3a'])];
const extra = { prop: 'trolley', bag, bagTrim };
if (cold && !wet && p(0.3)) { const sc = pick(SCARVES); extra.scarf = sc[0]; extra.scarf2 = sc[1]; }
if (legs === 'skirt' && cold) extra.tights = pick(['#2b2b30', '#3a2a24']);
return { id: 'member-' + seed, kind: 'member', look: lk, extra, pose: 'pushStand', move: 'push', idle: 'pushGlance', w: 52 };
}
const rookie = rookieFor('Scotland');
const find = id => customs.get(id) || caddies.find(c => c.id === id) || competitors.find(c => c.id === id) || staff.find(c => c.id === id) || [writer, rookie].find(c => c.id === id) || null;
const CHILD_S = 0.72, CHILD_W = 0.66, DENIM = '#3d5a87';
function childOf(lk, o = {}) {
const L0 = L.clean(lk), hair = L0.hair === 'receding' ? 'short' : L0.hair === 'shaved' ? 'buzz' : L0.hair;
const cap = o.cap ?? L0.hat !== 'none', legs = o.legs || (['shorts', 'skirt', 'dress'].includes(L0.legs) ? 'shorts' : 'jeans');
const lk2 = { ...L0, hair, beard: 'none', eyes: L0.eyes === 'specs' ? 'specs' : 'none', hat: cap ? 'ball' : 'none', shirt: 'polo', pattern: 'none', tie: 'none',
legs: legs === 'shorts' ? 'shorts' : 'long', legsP: 'none', shoes: 'white', glove: 'none', build: 'slim', height: 'average', ...L.PLAIN, stance: 'easy' };
return { id: 'child', name: L0.name || '', look: lk2, extra: { child: legs }, child: true };
}
const childOutfit = (lk, o, sky) => outfit(childOf(lk, o), sky);
const GREYER = { black: 'saltpepper', darkbrown: 'saltpepper', chestnut: 'saltpepper', auburn: 'saltpepper', blond: 'grey', strawberry: 'grey', saltpepper: 'grey', grey: 'white', white: 'white' };
const MAC_HAT = '#7fa391', MACK_HAT = MAC_HAT;
const MAC_TONES = ['light', 'medium', 'dark'], MAC_SKIN = { light: 'fair', medium: 'medium', dark: 'brown' };
function mentor(lk, o = {}) {
const skins = L.item('skin').choices.map(c => c.v), at = Math.max(0, skins.indexOf(L.clean(lk).skin));
const tone = MAC_TONES.includes(o.tone) ? o.tone : MAC_TONES[Math.min(2, Math.floor((at * 3) / skins.length))];
const lk2 = look({ skin: MAC_SKIN[tone], hair: 'short', hairC: 'auburn', beard: 'full', hat: 'bucket', hatC: 'tweed', shirt: 'slipover', top: 'tweed', collar: 'white',
pattern: 'none', legs: 'long', legsC: 'navy', shoes: 'brown', belt: 'shoes', glove: 'none', eyes: 'none', build: 'regular', height: 'average' });
return { id: 'mentor', name: 'Mac', role: 'mentor', tone, look: lk2, extra: { bag: '#6b5a3e', bagTrim: '#d8cfba', bagStyle: 'pencil', cap: MAC_HAT }, pose: 'bag' };
}
const customs = new Map();
const BAGPAIRS = [['#203059', '#e8e4d8'], ['#2b2b30', '#c9a03a'], ['#7a1f24', '#e8e4d8'], ['#2f4a32', '#e8e4d8'], ['#e8e4d8', '#a5312b'], ['#5f93c6', '#e8e4d8'], ['#3a3a40', '#c94a3a']];
function custom({ id, name = '', look: lk, hand = 'right' } = {}) {
if (!id) return null;
const sid = String(id), [bag, bagTrim] = BAGPAIRS[hashId('custom|' + sid) % BAGPAIRS.length];
const rec = { id: sid, name: String(name), from: '', hand: hand === 'left' ? 'left' : 'right', look: L.clean(lk), extra: { bag, bagTrim }, custom: true };
if (sid === 'rival' && G.Rig.NEW && rec.look.swing === 'classic') rec.look.swing = 'flowing';
if (sid === 'rival' && G.Rig.NEW && rec.look.habit === 'classic') rec.look.habit = 'cool';
customs.set(sid, rec); return rec;
}
const TEAM = { us: { top: 'cream', second: 'teal', extra: { topC: '#fbf4e2', trimC: '#2c6f69' } }, intl: { top: 'plum', second: 'stone', extra: { trimC: '#b9b2a2' } } };
function team(lk, side) {
const T = TEAM[side] || TEAM.intl, l = L.clean(lk);
Object.assign(l, { shirt: 'polo', top: T.top, collar: 'match', pattern: 'none', tie: 'none', jacket: 'none', tuck: 'in', belt: 'white', legsC: T.second, legsP: 'none', hatC: T.second, hatC2: 'white', shoes: 'white', sockC: 'white' });
if (l.legs === 'dress') l.legs = 'skirt'; else if (l.legs === 'plusfours') l.legs = 'long';
if (l.fit === 'jogger') l.fit = 'slim';
if (l.shoeS === 'trainers') l.shoeS = 'classic';
if (l.sockLen === 'knee') l.sockLen = 'crew';
if (l.glove === 'black') l.glove = 'white';
return { look: l, extra: { ...T.extra } };
}
const coaches = [
{ id: 'coach-lindqvist', role: 'coach', area: 'swing', name: 'Bea Lindqvist', from: 'Sweden', pose: 'watch',
look: look({ name: 'Bea Lindqvist', skin: 'fair', hair: 'ponytail', hairC: 'blond', hat: 'visor', hatC: 'white', shirt: 'qzip', top: 'navy', collar: 'white', legs: 'long', legsC: 'grey', shoes: 'white', glove: 'none', figure: 'curved', build: 'slim', height: 'tall' }), extra: {} },
{ id: 'coach-ode', role: 'coach', area: 'ball-striking', name: 'Marcus Ode', from: 'England', pose: 'stand',
look: look({ name: 'Marcus Ode', skin: 'deep', hair: 'buzz', hairC: 'saltpepper', beard: 'short', hat: 'flat', hatC: 'black', shirt: 'jumper', top: 'black', collar: 'white', legs: 'long', legsC: 'khaki', shoes: 'brown', glove: 'none', build: 'broad', height: 'tall' }), extra: {} },
{ id: 'coach-galvan', role: 'coach', area: 'short game and putting', name: 'Rosa Galván', from: 'Spain', pose: 'watch',
look: look({ name: 'Rosa Galván', skin: 'olive', hair: 'bun', hairC: 'black', hat: 'bucket', hatC: 'khaki', shirt: 'polo', top: 'teal', collar: 'match', legs: 'long', legsC: 'khaki', shoes: 'tan', glove: 'none', figure: 'curved', build: 'regular' }), extra: {} },
{ id: 'coach-aoki', role: 'coach', area: 'putting', name: 'Ken Aoki', from: 'Japan', pose: 'watch',
look: look({ name: 'Ken Aoki', skin: 'light', hair: 'short', hairC: 'white', eyes: 'specs', hat: 'none', shirt: 'slipover', top: 'grey', collar: 'white', legs: 'long', legsC: 'navy', shoes: 'black', glove: 'none', build: 'slim', height: 'short' }), extra: {} },
{ id: 'coach-rourke', role: 'coach', area: 'all-rounder', name: 'Sandy Rourke', from: 'Ireland', pose: 'stand',
look: look({ name: 'Sandy Rourke', skin: 'fair', hair: 'short', hairC: 'strawberry', beard: 'full', hat: 'flat', hatC: 'tweed', shirt: 'jumper', top: 'forest', collar: 'white', legs: 'plusfours', legsC: 'tweed', socksC: 'mustard', shoes: 'brown', glove: 'none', build: 'broad' }), extra: {} },
{ id: 'coach-grey', role: 'coach', area: 'the mind', name: 'Dr Hollis Grey', from: 'USA', pose: 'watch',
look: look({ name: 'Dr Hollis Grey', skin: 'brown', hair: 'bob', hairC: 'grey', eyes: 'specs', hat: 'none', top: 'white', collar: 'white', legs: 'long', legsC: 'grey', shoes: 'black', glove: 'none', figure: 'curved', build: 'regular' }),
extra: { coat: '#2e3d6b', blazer: true, prop: 'clipboard', propC: '#e8e4d8' } },
];
const coach = id => coaches.find(c => c.id === id || c.id === 'coach-' + id || c.name === id) || null;
const PLAIN = ['navy', 'white', 'grey', 'black', 'sky', 'forest', 'khaki'];
const CARRY = [['#2b2b30', '#85878c'], ['#1f3a5a', '#e8e4d8'], ['#5a1f24', '#e8e4d8'], ['#2f4a32', '#c9a03a'], ['#c8c8c4', '#2b2b30'], ['#3a3a40', '#c94a3a']];
function hopeful(seed, name = 'A. Hopeful', nat = '') {
const sd = Math.abs(Math.round(+seed || 0)), r = rng((sd % 2147483) + 4099), pick = a => a[Math.floor(r() * a.length)], woman = r() < 0.4;
const hair = woman ? pick(['ponytail', 'ponytail', 'bob', 'bun', 'long', 'braids', 'short', 'curly']) : pick(['short', 'short', 'buzz', 'curly', 'shaved', 'slick', 'locs', 'afro', 'cornrows', 'receding']);
const lk = look({ name, skin: pick(ids('skin')), hair, hairC: pick(['black', 'darkbrown', 'chestnut', 'auburn', 'blond', 'black', 'darkbrown', 'strawberry']),
hat: pick(['ball', 'ball', 'ball', 'bucket', 'visor', 'none', 'none']), hatC: pick([...PLAIN, 'red']), shirt: pick(['polo', 'polo', 'polo', 'qzip', 'jumper', 'slipover']),
top: pick(PLAIN), collar: pick(['match', 'white', 'match']), legs: woman ? pick(['long', 'shorts', 'skirt', 'long']) : pick(['long', 'long', 'shorts']),
legsC: pick(['navy', 'grey', 'black', 'khaki', 'white']), shoes: pick(['white', 'white', 'black', 'brown']), glove: pick(['white', 'white', 'black']), pattern: 'none',
figure: woman ? 'curved' : 'straight', build: pick(['slim', 'regular', 'regular', 'broad']), height: pick(['short', 'average', 'average', 'tall']),
beard: !woman && !['locs', 'cornrows'].includes(hair) && r() < 0.25 ? pick(['mous', 'short', 'full']) : 'none' });
const carry = r() < 0.28, [bag, bagTrim] = carry ? pick(CARRY) : [pick(['#203059', '#2b2b30', '#7a1f24', '#e8e4d8', '#2f4a32']), pick(['#bb9a55', '#85878c', '#e8e4d8', '#c94a3a'])];
return { id: 'hopeful-' + sd, name, from: nat, hand: r() < 0.1 ? 'left' : 'right', look: lk, extra: carry ? { bag, bagTrim, bagStyle: 'carry' } : { bag, bagTrim }, hopeful: true };
}
G.Cast = { team, walker, CLUBS, club, staffFor, trophyFor, key, caddies, competitors, caddieFor, caddieAs, ACTIONS, staff, official, ROLES, tower, patron, gallery, outfit, pose, find, portrait, MOODS, flag, FLAGS: Object.keys(FLAG), hopeful, coaches, coach, childOf, childOutfit, CHILD_S, mentor, MAC_HAT, MACK_HAT, custom, parkgoer, park, PARK, member, writer, rookie, rookieFor, ROOKIE_NAME };
})();
