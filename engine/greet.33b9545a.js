(function (W) {
'use strict';
const G = W.G = W.G || {};
const ORDER = ['win', 'final', 'major', 'bad'];
const OCC = {
moira: {
win: ["There's the winner. Let it go to your head, just a little."],
bad: ["Yesterday's gone. {c}'s new, and so are you."],
major: ["Major week. Same swing as always, and {c} doesn't know you're nervous."],
final: ["The Final. Whatever the points say, I'd carry for you anywhere."],
},
hamish: {
win: ["Forty years, and the walk in after a win is still my favorite."],
bad: ["I've carried through thousands of bad days. The hollows forget, and so do I."],
major: ["Major week. Walk slow and let them rush; they always do."],
final: ["The Final at {c}. I've seen it won from every corner, even yours."],
},
priya: {
win: ["Good win. I've already written down the three shots that nearly cost it."],
bad: ["Yesterday's card had two fixable mistakes; the rest was luck. We fix two."],
major: ["Major week at {c}. Same plan as always; that's the point of a plan."],
final: ["The Final counts double. I've done the math, so you just play."],
},
callum: {
win: ["A winner, and I always said so. Probably."],
bad: ["Yesterday's forgotten, and the wind's off the left today. Probably."],
major: ["Major week, and I've got a good feeling about it. Could be breakfast."],
final: ["The Final, and I know every inch of {c}. Most inches."],
},
dougie: {
win: ["Won, then. Kettle's on, and there's no rush to come down from it."],
bad: ["Bad one yesterday. It always looks smaller after a cup of tea."],
major: ["Major week, they tell me. {c} will still be there after your tea."],
final: ["The Final. Everyone's rushing. We'll be the ones who aren't."],
},
agnes: {
win: ["A win, how lovely. Do sign neatly now; people will want to see it."],
bad: ["Chin up, and stand up straight. Nobody can see yesterday from here."],
major: ["Major week: best shirt, best manners, and the golf will follow."],
final: ["The Final. Whatever happens, you'll shake every hand at the end."],
},
kwame: {
win: ["Enjoy the win today. Tomorrow we read the greens again, calmly."],
bad: ["The putts didn't drop yesterday, but the reads were right. Keep them."],
major: ["Major week. The greens are faster; your stroke stays the same speed."],
final: ["The Final. One putt at a time, and the last one counts the same."],
},
mei: {
win: ["Wins go in green ink. You're running me low."],
bad: ["Yesterday's in red ink. Today's page is clean, and it's blue."],
major: ["Major week. Every color is out, and every yardage is checked twice."],
final: ["The Final. I've filled the whole book. Now we just play it."],
},
rab: {
win: ["Good win. Let's go."],
bad: ["Forget it. Let's go."],
major: ["Major week. Same bag."],
final: ["The Final. Let's go."],
},
isla: {
win: ["You won! I played it in my head and you still did better!"],
bad: ["I've replayed yesterday in my head, and today goes much better."],
major: ["A major! I've played {c} in my head all week, so you'll love it."],
final: ["The Final! I couldn't sleep, so I hope one of us did."],
},
tomasz: {
win: ["Good win. I barely had to look for a single ball."],
bad: ["Yesterday I found balls in places I didn't know existed. Today, fairways."],
major: ["Major week at {c}, same deal as ever: you hit it, I'll find it."],
final: ["The Final. I've walked {c} twice this week, so I know every hollow."],
},
eilidh: {
win: ["Oh, a winner! I'll talk about nothing else, except over the putts."],
bad: ["Never mind yesterday. I've got a good feeling, and I'm mostly right."],
major: ["A major! I'll be quiet all week. Well, quieter."],
final: ["The Final! Whatever happens, it's been a lovely season to talk through."],
},
};
const ORDINARY = {
moira: { line: "{light}. {c} is ready when you are.", named: "{light}, {n}. {c} is ready when you are." },
priya: { line: "Firm fairways at {c} {now}: plan on fifteen yards of roll. Card's ready.", named: "Firm fairways at {c} {now}, {n}: plan on fifteen yards of roll. Card's ready." },
agnes: { line: "Good day. {c} {now}. Shoulders square, and do write neatly on the card.", named: "Good day, {n}. {c} {now}. Shoulders square, and do write neatly on the card." },
kwame: { line: "{c} {now}. Trust the read, and the second putt takes care of itself.", named: "{c} {now}, {n}. Trust the read, and the second putt takes care of itself." },
eilidh: { line: "Oh, {c} {now}! Lovely. I'll talk you all the way around. Not over the putts, mind.", named: "Oh, {c} {now}, {n}! Lovely. I'll talk you all the way around. Not over the putts, mind." },
};
const LIGHT = {
morning: { light: 'Morning', now: 'this morning' },
afternoon: { light: 'Afternoon', now: 'this afternoon' },
evening: { light: 'Evening', now: 'tonight' },
};
function occasion(x, shown) {
x = x || {}; const used = new Set(shown ? Array.from(shown) : []);
const due = { win: !!x.won, final: x.week === 'final', major: x.week === 'major', bad: !!x.bad };
for (const k of ORDER) if (due[k] && !used.has(k)) return k;
return null;
}
function line(id, occ, k) {
const L = OCC[id] && OCC[id][occ]; if (!L || !L.length) return null;
const i = Math.max(0, Math.round(+k || 0)); return L[i % L.length];
}
function fill(s, v) {
v = v || {}; const l = LIGHT[v.light] || LIGHT.evening;
return String(s).replace(/\{c\}/g, v.c == null ? '' : v.c).replace(/\{n\}/g, v.n == null ? '' : v.n)
.replace(/\{light\}/g, l.light).replace(/\{now\}/g, l.now);
}
G.Greet = { v: 1, ORDER, OCC, ORDINARY, LIGHT, occasion, line, fill };
})(typeof window !== 'undefined' ? window : globalThis);
