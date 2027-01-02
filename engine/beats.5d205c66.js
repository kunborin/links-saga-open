(function (W) {
'use strict';
const G = W.G = W.G || {};
const NUM = ['No', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen', 'Twenty'];
const gap = n => NUM[n] || String(n);
const num = v => typeof v === 'number' && Number.isFinite(v);
const both = (x, k, a, b) => !!(x[k] && num(x[k][a]) && num(x[k][b]));
const wf = x => !!(x.with && x.with.friend), wr = x => !!(x.with && x.with.rival);
const cnt = (x, k) => (x.count && x.count[k]) || { w: 0, l: 0 };
const B = (id, who, stop, when) => ({ id, who, stop, when });
const LIST = [
B('F1', 'friend', 'tee', x => x.q === 1 && wf(x) && "Drawn together. Either somebody likes us, or they want us both gone by lunch."),
B('F2', 'friend', 'turn', x => x.q === 1 && wf(x) && both(x, 'day', 'me', 'friend') && (x.day.friend === x.day.me ? "Tied with you at the turn. I'm having this card framed."
: x.day.friend < x.day.me ? "I'm ahead of you. Nobody say anything. Don't even look at me." : "You're beating me. That's fine. I'm pacing myself. For next year.")),
B('F3', 'friend', 'signed', x => x.q === 1 && wf(x) && "I don't read greens. I just look at the hole until it stops scaring me."),
B('F4', 'friend', 'tee', x => x.q === 2 && wf(x) && wr(x) && (x.lastOut === false ? "Last round, the three of us. Try to look like we belong." : "Final pairing, the three of us. Try to look like we belong.")),
B('F5', 'friend', 'signed', x => x.q === 2 && wf(x) && x.res && (x.res.card && x.res.friendCard ? "Tour cards. Both of us. Say nothing in case it's a mistake."
: x.res.miss ? "A year on the small tour, then. I'll drive. You're navigating."
: x.res.po || !!x.res.card !== !!x.res.friendCard ? "Not the tidy way to settle it. Either way, I'm driving us home." : null)),
B('F6', 'friend', 'tee', x => x.tour && wf(x) && "Our names are on a proper board. Mine's spelled right and everything."),
B('F7', 'friend', 'turn', x => x.tour && wf(x) && both(x, 'day', 'me', 'friend') && (x.day.friend < x.day.me ? "I'm ahead of you at the turn. Write it down. It won't last."
: x.day.friend > x.day.me ? "You're playing great. I'm playing outdoors." : "Tied at the turn. Let's both pretend we're not counting.")),
B('F8', 'friend', 'signed', x => x.tour && wf(x) && both(x, 'day', 'me', 'friend') && (x.day.friend < x.day.me ? "I won't mention it. Today. Much."
: x.day.friend > x.day.me ? (cnt(x, 'friend').w > 0 ? "You beat me again. I'm starting to take it personally. A bit." : null) : "Same score. A tie, which in my book is a win for me.")),
B('F9', 'friend', 'home', x => x.home && x.home.win && "You won. You actually won. I'm telling people we're related."),
B('F10', 'friend', 'home', x => x.home && x.home.bad && "Rough week. I've booked us nine holes at home and I'm not asking."),
B('F11', 'friend', 'home', x => { const e = x.home && x.home.end; if (!e) return null;
return e.top10 && e.n === 1 ? "Top ten in your first year. I'd like it noted that I knew you first." : e.keep && e.friendKeep ? "Cards kept, both of us. Next year we try winning. You, probably."
: !e.top10 ? "Season's done. Not our year. I've already bought next year's sunscreen." : null; }),
B('R1', 'rival', 'tee', x => x.q === 2 && wr(x) && (x.lastOut === false ? "So you are with me today. Good. I would rather beat someone I know." : "So you made the final pairing. Good. I would rather beat someone I know.")),
B('R2', 'rival', 'turn', x => x.q === 2 && wr(x) && both(x, 'tot', 'me', 'rival') && (x.tot.rival < x.tot.me ? `${gap(x.tot.me - x.tot.rival)} ahead. You are closer than I expected.`
: x.tot.rival > x.tot.me ? "You are ahead. Enjoy the view. It is a short walk." : "Tied. I did not plan for a tie.")),
B('R3', 'rival', 'signed', x => x.q === 2 && wr(x) && both(x, 'tot', 'me', 'rival') && (x.tot.rival === x.tot.me - 1 ? "One shot. You will want it back. Come and get it on tour."
: x.tot.me < x.tot.rival ? "Well played. I mean it. Do not expect it to be this easy again."
: x.tot.rival < x.tot.me - 1 ? "Not close today. Bring the rest of your game on tour. I will wait." : null)),
B('R4', 'rival', 'tee', x => x.tour && wr(x) && (x.half === undefined || x.half === 'top' ? "The tour, then. It suits you better than I thought it would." : x.half === 'low' ? "The tour, then. A hard start. It says less about you than the next one will." : null)),
B('R5', 'rival', 'turn', x => { if (!x.tour || !wr(x)) return null; const c = cnt(x, 'rival');
return c.l > c.w ? "I lead our little count. I assume you are keeping one too." : c.w > c.l ? "You lead our count. I check it more often than I should." : "Our count is tied. One of us will fix that. I have a guess."; }),
B('R6', 'rival', 'signed', x => wr(x) && both(x, 'day', 'me', 'rival') && x.day.me < x.day.rival && "You have improved. I noticed before today, for what it is worth."),
B('R7', 'rival', 'signed', x => wr(x) && both(x, 'day', 'me', 'rival') && x.day.rival < x.day.me && "Good round. Mine was better. That is all it was."),
B('R9', 'rival', 'tee', x => x.tour && wr(x) && x.won && "A win. Good. Now you know what the second one costs."),
B('R10', 'rival', 'tee', x => x.tour && wr(x) && x.theyWon && x.theyWon.rival && "You saw the result. I would rather you had been closer."),
B('R8', 'rival', 'tee', x => x.tour && wr(x) && x.met && x.met.rival >= 1 && "They keep putting us together. Somebody upstairs enjoys this."),
B('R11', 'rival', 'home', x => { const e = x.home && x.home.end, r = e && e.rank; if (!e) return null;
return r && num(r.me) && num(r.rival) && r.rival < r.me ? "Above you in the standings. For now. You are not a patient person." : r && num(r.me) && num(r.rival) && r.me < r.rival ? "You finished above me. I have written the number down."
: "The season is over. Our account is not. I will find you next year."; }),
B('M1', 'mac', 'tee', x => x.mac && x.q === 1 && "Same game as the park. Bigger parking lot."),
B('M2', 'mac', 'mid', x => x.mac && x.q && x.mid === 'double' && "That hole's finished. Don't carry it to the next tee."),
B('M3', 'mac', 'turn', x => x.mac && x.q === 1 && (x.line === 'in' ? "You're inside the line. Don't look at the board until I say." : x.line === 'out' ? "A few shots outside. Nine holes is a long time. Ask anyone." : null)),
B('M4', 'mac', 'signed', x => x.mac && x.q === 1 && "First card signed. Eat something that isn't a cookie."),
B('M5', 'mac', 'tee', x => x.mac && x.q === 2 && wf(x) && wr(x) && "Three of you on this tee. I only came to watch one."),
B('M6', 'mac', 'mid', x => x.mac && x.q === 2 && x.mid === 'nerves' && "Hands quick? Good. It means this matters. Breathe out, then go."),
B('M7', 'mac', 'last', x => x.mac && x.q === 2 && "One hole. Same swing you had at ten years old."),
B('M9', 'mac', 'out', x => x.mac && x.res && x.res.po && "Three holes for a card. You've played three holes before. I counted."),
B('M10', 'mac', 'out', x => x.mac && x.res && x.res.miss && "A year's not long. I've waited longer for a bus. We go again."),
B('M11', 'mac', 'home', x => x.home && x.home.top && "Top ten. The café asked who taught you. I said I'd rather not say."),
B('G1', 'mac', 'ground', x => x.ground === 'soft' && "Soft today. It'll run a little less than you're used to."),
B('G2', 'mac', 'ground', x => x.ground === 'firm' && "Firm today. It'll run like it owes money. Land it short."),
];
const WINTER = {
mac: ["The whole year, yours. Come home this winter and let the café pay.", "Card kept. Rest your hands this winter. The park's quiet. Come and see it.", "The card's gone. The park's still open, and so am I."],
friend: ["I won our count, you won the season. I'll tell it in that order.", "Card kept, and I won the year between us. Expect a loud winter.", "Your card's gone. I'd trade our count for it, if they'd let me."],
rival: ["You took the season. I took our count. I know which I would rather.", "You kept your card. I kept our count. Come back sharper. I insist.", "Your card is gone. I won our count, and it tastes of nothing."],
};
const E1 = () => (G.Era1 && Array.isArray(G.Era1.LIST) ? G.Era1 : null);
const stage2 = x => !!(x && num(x.cal) && x.cal >= 3 && num(x.season) && x.season >= 1);
const inEra = (b, s) => !b.era || (num(s) && s >= b.era[0] && s <= b.era[1]);
function winter(y) {
y = y || {}; const e = E1(); if (!e || !stage2(y)) return winter0(y);
const s = y.season, i = y.champ ? 0 : y.keep ? 1 : 2, base = winter0(y), out = [];
const m = s >= 2 && e.WINTER && e.WINTER.mac ? e.WINTER.mac[Math.min(s, 4)] : null;
out.push(m && m[i] ? { id: m[i][0], who: 'mac', text: m[i][1] } : base.find(b => b.who === 'mac'));
const c = e.WINTER && e.WINTER.starter && e.WINTER.starter[s]; if (c && c[i]) out.push({ id: c[i][0], who: 'cliff', text: c[i][1] });
out.push(...base.filter(b => b.who !== 'mac'));
return out.filter(Boolean);
}
function winter0(y) {
y = y || {}; const i = y.champ ? 0 : y.keep ? 1 : 2, c = k => (y.count && y.count[k]) || { w: 0, l: 0 }, lost = k => !!(y.has && y.has[k]) && c(k).l > c(k).w;
const out = [{ id: 'W' + (1 + i), who: 'mac', text: WINTER.mac[i] }], who = lost('rival') ? 'rival' : lost('friend') ? 'friend' : null;
if (who) out.push({ id: 'W' + ((who === 'friend' ? 4 : 7) + i), who, text: WINTER[who][i] });
return out;
}
const REACT = {
friend: { great: ['Fg', "Oh, come on. Leave some for the rest of us."], poor: ['Fp', "I've seen worse. I've hit worse. Today, even."], own: ['Fo', "Nobody saw that. Agreed?"] },
rival: { great: ['Rg', "Shot."], poor: ['Rp', "Hard luck. It is a difficult club to trust."], own: ['Ro', "That one is mine. The next one will not be."] },
};
const ORDER = ['friend', 'rival', 'mac'];
function due(stop, x, spent) {
const has = new Set(Array.isArray(spent) ? spent : []), out = [], e = E1(), s2 = !!e && stage2(x);
const L = s2 ? [...LIST, ...e.LIST] : LIST;
for (const who of ORDER) for (const b of L) {
if (b.who !== who || b.stop !== stop || has.has(b.id)) continue;
if (b.era !== undefined && !(s2 && inEra(b, x.season))) continue;
let t = null; try { t = b.when(x || {}); } catch (e) { t = null; }
if (typeof t === 'string' && t) { out.push({ id: b.id, who, text: t }); break; }
}
return out;
}
function react(who, kind, spent, x) {
const sp = Array.isArray(spent) ? spent : [], r = REACT[who] && REACT[who][kind]; if (!r) return null;
if (!sp.includes(r[0])) return { id: r[0], who, text: r[1] };
const e = E1(), r2 = e && stage2(x) && e.REACT && e.REACT[who] && e.REACT[who][kind];
if (!r2 || !inEra({ era: e.ERA }, x.season) || sp.includes(r2[0])) return null;
return { id: r2[0], who, text: r2[1] };
}
function scene4(x, temper, spent) {
const e = E1(), S4 = e && e.SCENE4; if (!S4 || !stage2(x)) return null;
const sp = Array.isArray(spent) ? spent : [], pl = (x.home && x.home.place) || {};
if (!(x.theyWon && x.theyWon.friend) || pl.friend !== 1 || !x.near || sp.includes(S4.friend1[0]) || sp.includes('K4.7')) return null;
const c = S4.caddie[temper] || S4.caddie.warm;
return [{ id: S4.friend1[0], who: 'friend', text: S4.friend1[1] }, { id: c[0], who: 'caddie', text: c[1] }, { id: S4.friend2[0], who: 'friend', text: S4.friend2[1] }];
}
function match(me, them, left) {
let up = 0, thru = 0, over = false, at = 0;
const n = Math.min(me.length, them.length), all = n + Math.max(0, left || 0);
for (let i = 0; i < n; i++) {
if (!num(me[i]) || !num(them[i])) continue;
thru = i + 1; if (me[i] < them[i]) up++; else if (me[i] > them[i]) up--;
if (Math.abs(up) > all - thru) { over = true; at = all - thru; break; }
}
if (!over && thru >= all && all > 0) { over = true; at = 0; }
const a = Math.abs(up);
const text = over ? (up === 0 ? 'Halved' : at > 0 ? `${up > 0 ? 'Won' : 'Lost'} ${a} and ${at}` : `${up > 0 ? 'Won' : 'Lost'} ${a} up`) : thru === 0 ? 'All square' : up === 0 ? `All square thru ${thru}` : `${a} ${up > 0 ? 'up' : 'down'} thru ${thru}`;
return { up, thru, over, res: over ? (up > 0 ? 'w' : up < 0 ? 'l' : 't') : null, text };
}
G.Beats = { LIST, REACT, WINTER, due, react, winter, match, gap, stage2, scene4, ids: () => [...LIST.map(b => b.id), ...ORDER.flatMap(w => (REACT[w] ? Object.values(REACT[w]).map(r => r[0]) : []))] };
})(typeof window !== 'undefined' ? window : globalThis);
