(function (W) {
'use strict';
const G = W.G = W.G || {};
const num = v => typeof v === 'number' && Number.isFinite(v);
const both = (x, k, a, b) => !!(x[k] && num(x[k][a]) && num(x[k][b]));
const wf = x => !!(x.with && x.with.friend), wr = x => !!(x.with && x.with.rival);
const cnt = (x, k) => (x.count && x.count[k]) || { w: 0, l: 0 };
const pl = x => (x.home && x.home.place) || {};
const met0 = (x, k) => !!(x.met && x.met[k] === 0);
const fwin = x => !!(x.theyWon && x.theyWon.friend);
const ERA = [2, 4];
const B = (id, who, stop, when, era = ERA) => ({ id, who, stop, when, era });
const inEra = (b, s) => !b.era || (num(s) && s >= b.era[0] && s <= b.era[1]);
const LIST = [
B('K4.7', 'friend', 'home', x => fwin(x) && pl(x).friend === 1 && !x.near && "I won, and you missed it. I'll describe it slowly, twice.", null),
B('K4.8', 'mac', 'home', x => fwin(x) && pl(x).friend === 1 && "Your friend won, and the whole clubhouse stood up for them. Pass that on.", null),
B('K4.9', 'friend', 'tee', x => x.tour && wf(x) && fwin(x) && "I'm a winner now. Apparently I have to stand differently.", null),
B('K4.10', 'rival', 'tee', x => x.tour && wr(x) && fwin(x) && "Your friend won. I sent a short note, and I meant every word.", null),
B('F12', 'friend', 'tee', x => x.tour && wf(x) && x.season === 2 && met0(x, 'friend') && "New glove, same hands. Don't tell the glove."),
B('F26', 'friend', 'tee', x => x.tour && wf(x) && x.season === 3 && met0(x, 'friend') && "I've stopped bowing to the starter. Personal growth."),
B('F27', 'friend', 'tee', x => x.tour && wf(x) && x.season === 4 && met0(x, 'friend') && "Same nerves as ever, but they've moved the restrooms. Big year."),
B('F13', 'friend', 'turn', x => x.tour && wf(x) && both(x, 'day', 'me', 'friend') && x.day.friend < x.day.me && (x.top != null && x.tot && x.tot.friend > x.top ? "Look at me, ahead of you today. Somebody fetch a camera, quietly." : "Look at me, leading at the turn. Somebody fetch a camera, quietly.")),
B('F14', 'friend', 'turn', x => x.tour && wf(x) && both(x, 'day', 'me', 'friend') && x.day.me <= x.day.friend - 4 && "You're miles ahead. I've stopped watching your ball; it's bad for me."),
B('F25', 'friend', 'last', x => x.tour && wf(x) && x.final && x.lead && "Last hole. Don't look at the board; I'm looking for both of us."),
B('F15', 'friend', 'signed', x => x.tour && wf(x) && x.final && both(x, 'tot', 'me', 'friend') && x.tot.me < 0 && x.tot.friend < 0 && "Both under par. Somebody check the scoreboard's plugged in."),
B('F16', 'friend', 'signed', x => x.tour && wf(x) && both(x, 'day', 'me', 'friend') && x.day.friend <= x.day.me - 4 && "I beat you by a mile. I'll be unbearable until Thursday at least."),
B('F17', 'friend', 'signed', x => { const c = cnt(x, 'friend'); return x.tour && wf(x) && c.w === c.l && c.w >= 3 && "Tied on our count again. We're so evenly matched it's exhausting."; }),
B('F28', 'friend', 'home', x => x.season === 2 && x.ev === 1 && num(pl(x).friend) && "Back again. I've told my family this is a real job now."),
B('F22', 'friend', 'home', x => { const e = x.home && x.home.end; return e && x.season >= 2 && e.keep && e.friendKeep && "Another year, both cards. I'm starting to think we belong here."; }),
B('F23', 'friend', 'home', x => { const e = x.home && x.home.end; return e && e.keep && !e.friendKeep && "My card's gone. I'll be back, so nobody sit in my seat."; }),
B('F24', 'friend', 'home', x => { const e = x.home && x.home.end; return e && !e.keep && e.friendKeep && "You lost your card and I kept mine. I'm sulking on your behalf."; }),
B('F18', 'friend', 'home', x => x.home && x.home.win && x.wins === 2 && "Another win. I've run out of ways to act calm about it."),
B('F19', 'friend', 'home', x => num(pl(x).friend) && pl(x).friend <= 10 && "Me, top ten. I've called everyone, including people I don't like."),
B('F20', 'friend', 'home', x => { const p = pl(x); return num(p.friend) && num(p.me) && p.friend > 30 && p.me <= 30 && "My week was a disaster and yours was fine. Let's only discuss yours."; }),
B('F21', 'friend', 'home', x => { const p = pl(x); return num(p.friend) && num(p.me) && p.friend > 30 && p.me > 30 && "We were both dreadful. At least we were dreadful together."; }),
B('R12', 'rival', 'tee', x => x.tour && wr(x) && x.season === 2 && met0(x, 'rival') && "A new season. I spent the winter on your weaknesses, and some of mine."),
B('R13', 'rival', 'tee', x => x.tour && wr(x) && x.season === 3 && met0(x, 'rival') && "Together again, good. I was beginning to worry they had split us up."),
B('R14', 'rival', 'tee', x => x.tour && wr(x) && x.season === 4 && met0(x, 'rival') && "We are a habit now. I have decided not to fight it."),
B('R20', 'rival', 'tee', x => x.tour && wr(x) && x.week === 'final' && "Everyone is nervous at the Final. I have decided to be nervous later."),
B('R19', 'rival', 'tee', x => x.tour && wr(x) && x.wins === 2 && "You won again. I stopped calling it luck some weeks ago."),
B('R26', 'rival', 'tee', x => { const c = cnt(x, 'rival'); return x.tour && wr(x) && c.w - c.l >= 3 && "You lead our count by too much. I have hired someone to watch you."; }),
B('R27', 'rival', 'tee', x => { const c = cnt(x, 'rival'); return x.tour && wr(x) && c.l - c.w >= 3 && "I lead our count comfortably, yet it does not feel comfortable. Explain that."; }),
B('R15', 'rival', 'turn', x => x.tour && wr(x) && both(x, 'day', 'me', 'rival') && x.day.rival <= x.day.me - 3 && "You are chasing today. Chasing makes people swing quickly; I would know."),
B('R16', 'rival', 'turn', x => x.tour && wr(x) && both(x, 'day', 'me', 'rival') && x.day.me <= x.day.rival - 3 && "You are well clear. The back nine will need to be unkind."),
B('R21', 'rival', 'last', x => x.tour && wr(x) && x.week === 'final' && x.final && both(x, 'tot', 'me', 'rival') && x.tot.me === x.tot.rival && "Tied on the last tee. My hands know, even if my face does not."),
B('R22', 'rival', 'last', x => x.tour && wr(x) && x.final && both(x, 'tot', 'me', 'rival') && x.tot.rival < x.tot.me && (x.top != null && x.tot.rival > x.top ? "I am ahead of you on the last tee. Do something dramatic; the crowd has paid." : "I lead on the last tee. Do something dramatic; the crowd has paid.")),
B('R23', 'rival', 'signed', x => x.tour && wr(x) && x.week === 'final' && x.final && both(x, 'tot', 'me', 'rival') && x.tot.rival < x.tot.me && "You made me work for that. I would rather you had not."),
B('R17', 'rival', 'signed', x => x.tour && wr(x) && x.final && both(x, 'tot', 'me', 'rival') && x.tot.me < x.tot.rival && "You finished above me this week. I will be at the range early."),
B('R18', 'rival', 'signed', x => { const c = cnt(x, 'rival'); return x.tour && wr(x) && both(x, 'day', 'me', 'rival') && x.day.me === x.day.rival && c.w + c.l >= 3 && "The same score again. We are wasting a good rivalry on ties."; }),
B('R24', 'rival', 'home', x => { const e = x.home && x.home.end, r = e && e.rank; return r && x.season >= 2 && num(r.me) && num(r.rival) && r.rival < r.me && "Above you again, but do not mistake it for comfort. I check behind me."; }),
B('R25', 'rival', 'home', x => { const e = x.home && x.home.end, r = e && e.rank; return r && x.season >= 2 && num(r.me) && num(r.rival) && r.me < r.rival && "You finished above me. I have moved the number to my mirror."; }),
B('M17', 'mac', 'home', x => x.home && x.season === 2 && x.ev === 1 && "They know your name now. Make them spell it right."),
B('M18', 'mac', 'home', x => x.home && x.season === 3 && x.ev === 1 && "New season. Everybody's forgotten last year except you, so copy them."),
B('M19', 'mac', 'home', x => x.home && x.season === 4 && x.ev === 1 && "Same hat, same chair, same TV. Off you go."),
B('M16', 'mac', 'home', x => x.home && x.week === 'final' && x.home.win && "Won the Final. I watched it standing up, and my knees have complained."),
B('M15', 'mac', 'home', x => x.home && x.week === 'final' && num(pl(x).me) && pl(x).me <= 10 && "Top ten in the Final. The shop TV's never worked so hard."),
B('M13', 'mac', 'home', x => x.home && x.home.win && x.wins === 2 && "Again. The café's named a sandwich after you, and I'm not eating it."),
B('M14', 'mac', 'home', x => { const p = pl(x); return num(p.me) && num(p.rival) && p.me < p.rival && "Saw you beat the polished one. Don't gloat, or only a bit."; }),
B('M12', 'mac', 'home', x => x.home && (num(pl(x).me) ? pl(x).me > 30 : x.home.bad) && "Bad weeks pass. I've had whole decades of them, and look at me."),
B('G3', 'mac', 'ground', x => x.ground === 'soft' && "Soft again. Throw it at the flag and keep your feet quiet."),
B('G4', 'mac', 'ground', x => x.ground === 'firm' && "Firm again. Land it short and let the ground walk it on."),
];
const SCENE4 = {
friend1: ['K4.1', "Don't look at me. If you look, I'll cry on TV."],
caddie: { warm: ['K4.2', "Go on, get in the photo. They'll want you there."], dry: ['K4.3', "Photo. Go on, you."], chatty: ['K4.4', "Get in the photo! Fix your hair, there's a breeze."], precise: ['K4.5', "Photo's in two minutes. Stand on their left."] },
friend2: ['K4.6', "You were the first person I looked for. Don't make it weird."],
};
const REACT = {
friend: { great: ['Fg2', "Again? I'll start teeing off first so I don't have to watch."], poor: ['Fp2', "Shake it off. I've shaken off worse since breakfast."], own: ['Fo2', "That one's going on my highlights reel. The other reel."] },
rival: { great: ['Rg2', "Shot. I am starting to say that too often."], poor: ['Rp2', "Unlucky. That swing deserved better than the bounce."], own: ['Ro2', "Ignore that. I already have."] },
};
const FIRST = { great: 'g', poor: 'p', own: 'o' };
const WINTER = {
mac: {
2: [['W10', "The season's yours, and the clubhouse is planning a party. Come early, leave late."], ['W11', "Card kept again. The shed's warm, the kettle works, and there's a chair."], ['W12', "No card. We'll fetch it back at the Qualifier; your old bag's ready."]],
3: [['W13', "Another season yours. I've stopped acting surprised, mostly."], ['W14', "Your swing's grown up, but your putting's still a teenager. Come and practice."], ['W15', "Card's gone. I lost one once and got a shed out of it."]],
4: [['W16', "The season's yours. The clubhouse has run out of ways to celebrate; help them."], ['W17', "Card kept, and the park's in bloom. Come home and smell it."], ['W18', "No card this year, but plenty of park. The net's where you left it."]],
},
starter: {
1: [['C1', "Still the full fee, champion."], ['C2', "Tour player, is it? Full fee, same as the dog walkers."], ['C3', "Full fee, same as ever. The course doesn't care about cards."]],
2: [['C4', "Champion again? The fee's gone up for everyone, and it's your fault."], ['C5', "Full fee. I don't care what the TV says about you."], ['C6', "Full fee, card or no card. The tea's free, but keep that quiet."]],
3: [['C7', "Full fee, champion. I've had a word with the register, and it won't budge."], ['C8', "Full fee. The kettle remembers you, even if the register doesn't."], ['C9', "Back early this year. Full fee; early birds pay the same."]],
},
};
const ORDER = ['friend', 'rival', 'mac'];
function due(stop, x, spent) {
x = x || {}; const has = new Set(Array.isArray(spent) ? spent : []), out = [];
for (const who of ORDER) for (const b of LIST) {
if (b.who !== who || b.stop !== stop || has.has(b.id) || !inEra(b, x.season)) continue;
let t = null; try { t = b.when(x); } catch (e) { t = null; }
if (typeof t === 'string' && t) { out.push({ id: b.id, who, text: t }); break; }
}
return out;
}
function react(who, kind, spent, season) {
const a = G.Beats && G.Beats.react ? G.Beats.react(who, kind, spent) : null; if (a) return a;
const r = REACT[who] && REACT[who][kind], s = Array.isArray(spent) ? spent : [];
if (!r || !inEra({ era: ERA }, season) || s.includes(r[0])) return null;
if (!s.includes((who === 'friend' ? 'F' : 'R') + FIRST[kind])) return null;
return { id: r[0], who, text: r[1] };
}
function winter(y) {
y = y || {}; const s = num(y.season) ? y.season : 1, i = y.champ ? 0 : y.keep ? 1 : 2;
const base = G.Beats && G.Beats.winter ? G.Beats.winter(y) : [], out = [];
const m = s >= 2 ? WINTER.mac[Math.min(s, 4)][i] : null;
out.push(m ? { id: m[0], who: 'mac', text: m[1] } : base.find(b => b.who === 'mac'));
const c = WINTER.starter[s]; if (c) out.push({ id: c[i][0], who: 'cliff', text: c[i][1] });
out.push(...base.filter(b => b.who !== 'mac'));
return out.filter(Boolean);
}
function scene4(x, caddieId) {
x = x || {}; if (!fwin(x) || pl(x).friend !== 1 || !x.near) return null;
const t = (G.Composure && G.Composure.TEMPER[caddieId]) || 'warm', c = SCENE4.caddie[t];
return [{ id: SCENE4.friend1[0], who: 'friend', text: SCENE4.friend1[1] }, { id: c[0], who: 'caddie', text: c[1] },
{ id: SCENE4.friend2[0], who: 'friend', text: SCENE4.friend2[1] }];
}
const ids = () => [...LIST.map(b => b.id), ...ORDER.flatMap(w => (REACT[w] ? Object.values(REACT[w]).map(r => r[0]) : [])),
...Object.values(WINTER).flatMap(o => Object.values(o).flat().map(r => r[0])), SCENE4.friend1[0], ...Object.values(SCENE4.caddie).map(r => r[0]), SCENE4.friend2[0]];
G.Era1 = { v: 1, ERA, LIST, REACT, WINTER, SCENE4, inEra, due, react, winter, scene4, ids };
})(typeof window !== 'undefined' ? window : globalThis);
