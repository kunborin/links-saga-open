(function (W) {
'use strict';
const G = W.G = W.G || {};
const TEMPER = {
moira: 'warm', eilidh: 'warm', agnes: 'warm',
hamish: 'dry', dougie: 'dry', rab: 'dry',
callum: 'chatty', tomasz: 'chatty', isla: 'chatty',
priya: 'precise', kwame: 'precise', mei: 'precise',
};
const LINES = {
warm: {
rattled: [
"Hey. Look at me, not the scoreboard.",
"Breathe with me. In, and out. There's my golfer.",
"That's gone now. The next one's the only one that's ours.",
"You've a lovely swing. It's still in there; let it out.",
"Shoulders down. You're carrying more than the bag is.",
"Whatever just happened, I'm still glad I'm on this bag.",
],
zone: [
"Don't you dare change a thing.",
"Same breakfast tomorrow, please.",
"Oh, I could watch this all day. Keep going.",
"Just like that. Exactly like that.",
"Don't look at me, I'm only enjoying it.",
"That's the swing I've been waiting all season to see.",
],
},
dry: {
rattled: [
"Bad hole. I've seen worse. Mostly from you.",
"Well. The course has had its fun. Our turn.",
"Nobody died. Next shot.",
"The ball doesn't know what it did. Neither should you.",
"Put the face back on. The scowl's not helping your putting.",
"I've carried through worse. So have you, as it happens.",
],
zone: [
"Quiet. Don't jinx it.",
"I'll say nothing. That's how good it is.",
"Keep walking. Don't look at the board.",
"Hm. Not bad. Don't tell anyone I said that.",
"Same again. I'm not touching the bag.",
"Steady. More of the same, and less talk from me.",
],
},
chatty: {
rattled: [
"New plan: that never happened. I'm very good at that.",
"Right, I've forgotten that hole already. Which hole? Exactly.",
"Fun fact: every pro on tour has made that score. Some twice!",
"Talk to me about anything. Lunch. Ducks. Not that putt.",
"Big breath. Bigger. Okay, too big. That's the one.",
"I once saw a pro do worse on telly. Probably.",
],
zone: [
"I'm not saying anything. I'm not. Just... shoot.",
"I've stopped talking. Look at me, not talking.",
"Keep this up and I'll run out of things to say. Unlikely, but.",
"Shh. I'm being superstitious. Very, very quietly.",
"That one's going in my notes. In capitals.",
"Don't mind me. I'm just here for the view, and what a view.",
],
},
precise: {
rattled: [
"One bad hole costs a shot. Two cost a round. Let's not do two.",
"The miss was small. The fix is smaller. Same target, smoother tempo.",
"Reset. Pick the yardage, pick the target, then commit to both.",
"That was a bad outcome, not a bad decision. Keep the decisions.",
"Slow your walk to the ball. Your swing speeds up with it.",
"The numbers still favour you. Let them.",
],
zone: [
"Five fairways running. I've stopped writing them down.",
"Your tempo's the same on every swing. Don't think about it.",
"Same routine, same timing. I'm only reading yardages now.",
"Good decisions, good strikes. The scoring is a side effect.",
"I have nothing to correct. I'll just hold the bag.",
"Keep committing. The data agrees with your gut today.",
],
},
};
const KEY = { 'down:rattled': 'rattled', 'up:zone': 'zone', rattled: 'rattled', zone: 'zone' };
function line(id, key, i) {
const t = TEMPER[id], m = KEY[key], L = t && m && LINES[t][m]; if (!L) return null;
const n = Math.max(0, Math.round(+i || 0)); return L[n % L.length];
}
G.Composure = { v: 1, TEMPER, LINES, KEY, line };
})(typeof window !== 'undefined' ? window : globalThis);
