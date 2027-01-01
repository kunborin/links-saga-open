(function (root) {
'use strict';
const A = {};
let ctx = null, M = null, base = '', master = null, space = null;
const buses = {}, busBase = {}, sends = {}, cache = new Map(), pending = new Map(), lastUse = new Map();
const PLACE_BUS = new Set(['amb', 'crowd']), placeLive = new Set();
let leftRound = false;
const amb = new Map();
let music = null;
let duckDepth = 1, sceneTimer = null, walkTimer = null, roll = null, meterH = null, whooshH = null, hushed = false, muted = false;
let still = 1, stillTimer = null;
const rnd = (a, b) => a + Math.random() * (b - a);
const pick = a => a[Math.floor(Math.random() * a.length)];
const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const tri = (x, a, b, c, d) => x <= a || x >= d ? 0 : x < b ? (x - a) / (b - a) : x <= c ? 1 : (d - x) / (d - c);
const warn = (...m) => console.warn('[GolfAudio]', ...m);
A.LIE = { 1: 'tee', 2: 'fairway', 3: 'fringe', 4: 'green', 5: 'rough', 6: 'fescue', 7: 'gorse', 8: 'sand', 9: 'road', 10: 'path', 11: 'wall', 12: 'ob', 13: 'water', 14: 'bare' };
let P = null;
const surf = (s, underTrees) => {
let x = (typeof s === 'number' ? A.LIE[s] : s) || 'fairway';
x = (P && P.lies && P.lies[x]) || x;
if (underTrees && P && P.trees === 'pines' && (x === 'rough' || x === 'fescue' || x === 'waste')) x = 'pinestraw';
return x;
};
const LAND = { tee: 'sfx_land_fairway', fairway: 'sfx_land_fairway', fringe: 'sfx_land_fairway', green: 'sfx_land_green', rough: 'sfx_land_rough',
fescue: 'sfx_land_fescue', gorse: 'sfx_land_gorse', sand: 'sfx_land_sand', road: 'sfx_land_hard', path: 'sfx_land_hard', wall: 'sfx_hit_wall',
ob: 'sfx_land_rough', pinestraw: 'sfx_land_pinestraw', waste: 'sfx_land_waste', shrub: 'sfx_land_shrub', azalea: 'sfx_land_shrub',
palmetto: 'sfx_land_palmetto', bare: 'sfx_land_waste', bulkhead: 'sfx_hit_bulkhead', rocks: 'sfx_ball_rocks', tree: 'sfx_hit_tree', branches: 'sfx_ball_branches' };
const ROLL = { green: 'sfx_roll_green_loop', fringe: 'sfx_roll_green_loop', road: 'sfx_roll_hard_loop', path: 'sfx_roll_hard_loop' };
const STEP = { green: 'sfx_step_green', fringe: 'sfx_step_green', sand: 'sfx_step_sand', road: 'sfx_step_gravel', path: 'sfx_step_gravel', stone: 'sfx_step_stone',
pinestraw: 'sfx_step_pinestraw', waste: 'sfx_step_sand', bare: 'sfx_step_sand' };
const CLUB = { driver: 'sfx_hit_driver', wood: 'sfx_hit_wood', hybrid: 'sfx_hit_wood', iron: 'sfx_hit_iron', wedge: 'sfx_hit_wedge', chip: 'sfx_hit_chip', putter: 'sfx_hit_putter' };
const PURE_Q = 1 - 1 / 7.5 - 1e-9;
const PURE = { driver: 'sfx_pure_driver', wood: 'sfx_pure_driver', hybrid: 'sfx_pure_driver', iron: 'sfx_pure_iron', wedge: 'sfx_pure_wedge', chip: 'sfx_pure_wedge' };
A.GROUPS = {
first: ['ui_meter_tone_loop', 'ui_meter_mark', 'ui_meter_top', 'ui_meter_overswing', 'ui_putt_zone', 'sfx_backswing_rustle', 'sfx_swing_whoosh_full',
'sfx_swing_whoosh_half', 'sfx_swing_whoosh_chip', 'sfx_hit_driver', 'sfx_hit_iron', 'sfx_hit_wedge', 'sfx_hit_putter', 'sfx_pure_driver', 'sfx_ball_flight',
'sfx_land_fairway', 'sfx_land_green', 'sfx_roll_fairway_loop', 'sfx_roll_green_loop', 'sfx_cup_drop'],
core: ['sfx_backswing_rustle', 'sfx_swing_whoosh_full', 'sfx_swing_whoosh_half', 'sfx_swing_whoosh_chip', 'sfx_hit_driver', 'sfx_hit_wood', 'sfx_hit_iron',
'sfx_hit_wedge', 'sfx_hit_chip', 'sfx_hit_putter', 'sfx_hit_rough', 'sfx_hit_sand', 'sfx_hit_mishit', 'sfx_pure_driver', 'sfx_pure_iron', 'sfx_pure_wedge', 'sfx_ball_flight',
'sfx_land_fairway', 'sfx_land_green', 'sfx_land_rough', 'sfx_land_fescue', 'sfx_land_gorse', 'sfx_land_sand', 'sfx_land_hard', 'sfx_hit_wall',
'sfx_roll_fairway_loop', 'sfx_roll_green_loop', 'sfx_roll_hard_loop', 'sfx_cup_drop', 'sfx_lip_out', 'sfx_flagstick_hit', 'sfx_splash_water', 'ppl_fore', 'ppl_fore_left', 'ppl_fore_right', 'ppl_gasp', 'ui_tick', 'ui_select',
'ui_confirm', 'ui_back', 'ui_meter_tone_loop', 'ui_meter_mark', 'ui_meter_top',
'ui_meter_overswing', 'ui_putt_zone', 'ui_bubble_pop', 'ui_banner', 'vox_moira', 'vox_august'],
course: ['mus_course', 'amb_links_breeze', 'wx_wind_light', 'bird_skylark', 'bird_gull', 'bird_oystercatcher', 'bird_crow', 'bird_curlew'],
green: ['mus_green', 'amb_flag_light', 'amb_flag_flap', 'amb_flag_strong', 'wx_flag_snap', 'ppl_ooh_rising', 'ppl_aww_miss'],
scoring: ['jng_par', 'jng_birdie', 'jng_bogey', 'jng_eagle', 'jng_double_bogey', 'jng_penalty', 'ppl_applause_polite', 'ppl_applause_big', 'ppl_golf_clap_few', 'ppl_groan'],
story: ['mus_moira', 'mus_rival', 'mus_talk', 'mus_tension', 'jng_rival', 'amb_clubhouse_room', 'amb_fireside'],
finish: ['mus_pressure', 'mus_playoff', 'jng_playoff', 'jng_champion', 'ppl_ooh_rising', 'ppl_winning_roar', 'ppl_applause_warm_loop'],
season: ['jng_card', 'jng_season_champion', 'jng_season_over', 'jng_cut_made', 'jng_cut_missed',
'jng_major', 'jng_final', 'jng_sunday_lead', 'ui_letter', 'ui_paper'],
growth: ['ui_xp_tick_loop', 'ui_xp_settle', 'ui_skill_buy', 'ui_flaw_step', 'ui_coach_hired'],
nerves: ['sfx_nerve_beat_soft', 'sfx_nerve_beat_hard'],
gear: ['ui_gear_buy', 'ui_gear_equip', 'ui_prize_chip'],
living: ['amb_mower', 'sfx_step_grass', 'sfx_step_gravel', 'sfx_step_green', 'sfx_step_sand', 'sfx_step_stone', 'sfx_step_pinestraw'],
municipal: ['amb_municipal', 'mus_flashback', 'sfx_pure_memory', 'jng_wow', 'amb_lake_lapping', 'amb_trees_leaves'],
old: ['amb_links_breeze', 'amb_sea_distant', 'amb_sea_shore', 'bird_skylark', 'bird_gull', 'bird_oystercatcher', 'bird_crow', 'bird_curlew', 'amb_stream_burn', 'amb_road_traffic', 'wx_foghorn'],
pebble: ['amb_parkland_breeze', 'amb_ocean_cliffs', 'amb_pines_wind', 'sea_wave_crash', 'sea_bell_buoy', 'wild_sea_lion', 'bird_gull', 'bird_crow',
'bird_osprey', 'sfx_splash_sea_far', 'sfx_ball_rocks', 'sfx_hit_tree', 'sfx_ball_branches', 'wx_foghorn'],
sandpine: ['amb_parkland_breeze', 'amb_pines_wind', 'amb_cicadas', 'bird_cardinal', 'bird_mourning_dove', 'bird_woodpecker', 'bird_crow',
'sfx_land_pinestraw', 'sfx_land_waste', 'sfx_step_pinestraw', 'sfx_hit_tree', 'sfx_ball_branches', 'amb_lake_lapping', 'amb_stream_burn'],
saltmarsh: ['amb_parkland_breeze', 'amb_palms_wind', 'amb_cicadas', 'amb_lake_lapping', 'bird_osprey', 'bird_redwing', 'bird_cardinal',
'bird_mourning_dove', 'wild_frog', 'sfx_land_palmetto', 'sfx_hit_bulkhead', 'sfx_hit_tree', 'sfx_ball_branches'],
piedmont: ['amb_parkland_breeze', 'amb_pines_wind', 'amb_stream_burn', 'bird_cardinal', 'bird_mourning_dove', 'bird_woodpecker', 'bird_crow',
'sfx_land_shrub', 'sfx_land_pinestraw', 'sfx_splash_creek', 'sfx_hit_tree', 'sfx_ball_branches', 'ppl_roar_distant', 'amb_lake_lapping'],
ironvale: ['amb_links_breeze', 'bird_skylark', 'bird_mourning_dove', 'bird_crow',
'bird_redwing', 'sfx_splash_creek', 'amb_stream_burn'],
twinburns: ['amb_links_breeze', 'amb_sea_distant', 'amb_sea_shore', 'amb_stream_burn', 'bird_skylark', 'bird_gull', 'bird_oystercatcher', 'bird_crow', 'bird_curlew',
'bird_gull_close', 'bird_lapwing', 'bird_jackdaw', 'wild_sheep', 'sea_gannet_dive', 'sfx_splash_creek'],
kahiko: ['amb_parkland_breeze', 'amb_palms_wind', 'amb_trade_wind', 'amb_ocean_cliffs', 'sea_wave_crash', 'bird_nene', 'bird_myna', 'bird_plover',
'bird_zebra_dove', 'wild_gecko', 'sea_whale_blow', 'sea_whale_breach', 'sfx_splash_sea_far', 'sfx_ball_rocks', 'sfx_hit_tree', 'sfx_ball_branches', 'sfx_land_palmetto'],
saguarowash: ['amb_parkland_breeze', 'amb_lake_lapping', 'bird_mourning_dove', 'bird_crow', 'bird_woodpecker', 'sfx_land_waste', 'sfx_step_sand',
'sfx_land_gorse', 'sfx_splash_water'],
hinoki: ['amb_parkland_breeze', 'amb_pines_wind', 'amb_stream_burn', 'bird_crow', 'bird_woodpecker', 'bird_mourning_dove', 'sfx_splash_creek',
'sfx_land_shrub', 'sfx_land_pinestraw', 'sfx_hit_tree', 'sfx_ball_branches'],
redgum: ['amb_parkland_breeze', 'amb_gums_wind', 'amb_scrub_wind', 'amb_cicadas', 'bird_magpie', 'bird_kookaburra', 'bird_honeyeater', 'bird_cockatoo_flock',
'bird_boobook', 'sfx_land_shrub', 'sfx_hit_tree', 'sfx_ball_branches'],
hollin: ['amb_parkland_breeze', 'amb_pines_wind', 'amb_trees_leaves', 'amb_scrub_wind', 'amb_grass_insects', 'bird_skylark', 'bird_stonechat', 'bird_woodlark',
'bird_cuckoo', 'bird_nightjar', 'bird_pheasant', 'bird_buzzard', 'sfx_land_gorse', 'sfx_hit_tree', 'sfx_ball_branches'],
};
A.init = async function ({ base: b = '', manifest = 'manifest.json' } = {}) {
base = b && !b.endsWith('/') ? b + '/' : b;
initing = true;
M = typeof manifest === 'string' ? await (await fetch(base + manifest)).json() : manifest;
sprFiles = null; heavy = null;
if (tapped) A.unlock();
return A;
};
A.manifest = () => M;
let sndStep = true; try { sndStep = new URLSearchParams(root.location.search).get('sndstep') !== '0'; } catch (e) { }
function makeCtx() {
const AC = root.AudioContext || root.webkitAudioContext;
try { const n = root.navigator; if (n && n.audioSession) n.audioSession.type = 'ambient'; } catch (e) { }
return new AC({ latencyHint: 'interactive' });
}
function ensure() {
if (ctx) return ctx;
ctx = pre || makeCtx(); pre = null;
const lim = ctx.createDynamicsCompressor();
lim.threshold.value = -4; lim.knee.value = 6; lim.ratio.value = 8; lim.attack.value = 0.002; lim.release.value = 0.2;
master = ctx.createGain(); master.connect(lim); lim.connect(ctx.destination);
space = ctx.createConvolver(); space.connect(master); outdoorIR(space);
for (const [k, v] of Object.entries(M.buses)) {
const g = ctx.createGain(); g.gain.value = v; g.connect(master); buses[k] = g; busBase[k] = v;
const w = ctx.createGain(); w.gain.value = 1; w.connect(space); sends[k] = w;
}
document.addEventListener('visibilitychange', () => {
if (!ctx) return;
if (document.hidden) { remember(music); hiddenHold = true; ctx.suspend().catch(() => {}); } else { hiddenHold = false; ctx.resume().catch(() => {}); }
});
ctx.addEventListener('statechange', () => { if (ctx.state !== 'running' && ctx.state !== 'closed' && !hiddenHold) setTimeout(wake, 250); });
addEventListener('pagehide', () => remember(music));
return ctx;
}
function outdoorIR(node) {
const n = Math.floor(ctx.sampleRate * 1.1), b = ctx.createBuffer(2, n, ctx.sampleRate), D = [b.getChannelData(0), b.getChannelData(1)];
let c = 0, i = 0, lp = 0;
const step = m => { const d = D[c], e = Math.min(n, i + m), sr = ctx.sampleRate;
for (; i < e; i++) { const t = i / sr; lp += 0.35 * ((Math.random() * 2 - 1) - lp); d[i] = lp * Math.exp(-t * 6.3) * (t < 0.012 ? 0 : 0.5); }
if (i === n) { c++; i = 0; lp = 0; }
if (c === 2) { node.buffer = b; return true; } return false; };
if (sndStep) { const go = () => { if (!step(8000)) setTimeout(go, 0); }; setTimeout(go, 0); } else while (!step(n)) { }
}
A.unlock = function () {
if (!M) return;
ensure();
if (ctx.state !== 'running') ctx.resume().catch(() => {});
poke(ctx);
if (!firstDone && M) { firstDone = true; gate = A.load(A.GROUPS.first.filter(id => M.sounds[id]), { now: true }); }
};
let firstDone = false;
A.context = () => ensure();
let pre = null, tapped = false, hiddenHold = false, initing = false;
function poke(c) { try { const s = c.createBufferSource(); s.buffer = c.createBuffer(1, 1, 22050); s.connect(c.destination); s.start(0); } catch (e) { } }
function wake() { if (ctx && !hiddenHold && ctx.state !== 'running' && ctx.state !== 'closed' && !(typeof document !== 'undefined' && document.hidden)) ctx.resume().catch(() => {}); }
function kick() {
tapped = true;
if (!initing) {
try { const P = root.parent; if (P && P !== root && P.GolfAudio && P.GolfAudio !== A && P.GolfAudio._tap) { P.GolfAudio._tap(); return; } } catch (e) { }
}
if (!M) {
if (!(root.AudioContext || root.webkitAudioContext)) return;
if (!pre) pre = makeCtx();
if (pre.state !== 'running') { pre.resume().catch(() => {}); poke(pre); }
return;
}
if (!ctx || ctx.state !== 'running' || !firstDone) { hiddenHold = false; A.unlock(); }
}
A._tap = kick;
if (typeof root.addEventListener === 'function') {
for (const e of ['pointerdown', 'pointerup', 'touchend', 'mousedown', 'keydown', 'click']) root.addEventListener(e, kick, { capture: true, passive: true });
root.addEventListener('pageshow', wake); root.addEventListener('focus', wake);
}
let busy = false, busyTimer = null, qRunning = false, heavy = null, gate = null, away = false;
const queue = [], held = [], BUSY_SAFETY = 20000;
const idle = fn => root.requestIdleCallback ? root.requestIdleCallback(fn, { timeout: 2000 }) : setTimeout(fn, 50);
const isHeavy = url => { if (!heavy) { heavy = new Set();
for (const [id, s] of Object.entries(M.sounds)) if (!(s.regions && s.regions.length) && !id.startsWith('jng_') && (s.stems || s.duration > 10))
for (const f of [...(s.files || []), ...Object.values(s.stems || {})]) heavy.add(f); }
return heavy.has(url); };
function start(url) {
return fetch(base + url).then(r => { if (!r.ok) throw new Error(url + ' ' + r.status); return r.arrayBuffer(); })
.then(ab => busy && isHeavy(url) ? new Promise(go => held.push(() => go(ab))) : ab)
.then(ab => new Promise((res, rej) => ensure().decodeAudioData(ab, res, rej)))
.then(buf => { if (spriteFiles().has(url)) sync(url, buf); cache.set(url, buf); lastUse.set(url, Date.now()); return buf; });
}
function pump() {
if (away || qRunning || busy || !queue.length) return;
if (gate) { const g = gate; g.then(() => { if (gate === g) gate = null; pump(); }); return; }
qRunning = true;
const run = () => {
if (away || busy || !queue.length) { qRunning = false; return; }
const it = queue.shift();
start(it.url).then(it.res, it.rej).then(() => { qRunning = false; pump(); });
};
queue[0].now ? run() : idle(run);
}
function decode(url, now = true) {
if (cache.has(url)) return Promise.resolve(cache.get(url));
const q = queue.find(x => x.url === url);
if (q) {
if (now && !q.now) { queue.splice(queue.indexOf(q), 1); q.now = true;
if (!isHeavy(url)) start(url).then(q.res, q.rej); else { const i = queue.findIndex(x => !x.now); queue.splice(i < 0 ? queue.length : i, 0, q); pump(); } }
return pending.get(url);
}
if (pending.has(url)) return pending.get(url);
let p;
if (now && !isHeavy(url)) p = start(url);
else p = new Promise((res, rej) => { const it = { url, now, res, rej }, i = now ? queue.findIndex(x => !x.now) : -1; queue.splice(i < 0 ? queue.length : i, 0, it); });
p = p.then(buf => { pending.delete(url); return buf; }, e => { pending.delete(url); warn(e); throw e; });
pending.set(url, p);
pump();
return p;
}
A.busy = function (on) {
if (on === undefined) return busy;
if (on && !busy) addrT = Date.now();
busy = !!on; clearTimeout(busyTimer);
if (busy) busyTimer = setTimeout(() => A.busy(false), BUSY_SAFETY); else { held.splice(0).forEach(go => go()); pump(); }
return busy;
};
A.away = on => { away = !!on; if (!away) pump(); };
A.loading = () => ({ busy, decoded: cache.size, decoding: pending.size - queue.length, queued: queue.map(x => x.url) });
const vars = s => s.regions && s.regions.length ? s.regions : s.files.length ? s.files : Object.values(s.stems || {});
const fileOf = v => typeof v === 'string' ? v : M.sprites[v.sprite].file;
const nameOf = f => String(f).replace(/^.*\//, '').replace(/\.mp3$/i, '');
const fileName = v => typeof v === 'string' ? v : v.name + '.mp3';
function variant(s, f) {
if (!f) return pick(vars(s));
if (typeof f === 'object') return f;
const n = nameOf(f), list = s.regions && s.regions.length ? s.regions : null;
if (list) return list.find(r => r.name === n) || (warn('no such variant', f), pick(list));
return f.includes('/') ? f : s.files.find(x => nameOf(x) === n) || f;
}
let sprFiles = null;
const spriteFiles = () => sprFiles || (sprFiles = new Map(Object.entries((M && M.sprites) || {}).map(([k, v]) => [v.file, Object.assign({ name: k }, v)])));
const SYNC = { db: -50, scan: 0.3, max: 0.06, deadband: 0.002 }, shift = new Map(), syncInfo = {};
function sync(url, buf) {
const sp = spriteFiles().get(url), thr = 10 ** (SYNC.db / 20), n = Math.min(buf.length, Math.ceil(SYNC.scan * buf.sampleRate));
let first = n;
for (let c = 0; c < buf.numberOfChannels; c++) { const d = buf.getChannelData(c); for (let i = 0; i < first; i++) if (Math.abs(d[i]) > thr) { first = i; break; } }
if (first >= n) { warn('no onset found in', url); shift.set(url, 0); return; }
const measured = first / buf.sampleRate, d = measured - sp.onset;
const sh = Math.abs(d) < SYNC.deadband ? 0 : clamp(d, -SYNC.max, SYNC.max);
shift.set(url, sh);
syncInfo[sp.name] = { onset: sp.onset, measured: +measured.toFixed(6), shift: sh, sampleRate: buf.sampleRate };
if (A.debug) console.info('[GolfAudio] sprite', sp.name, 'measured onset', (measured * 1000).toFixed(2), 'ms, manifest', (sp.onset * 1000).toFixed(2), 'ms, shift', (sh * 1000).toFixed(2), 'ms');
}
A.spriteSync = () => JSON.parse(JSON.stringify(syncInfo));
A.debug = false;
const urls = id => { const s = M.sounds[id]; if (!s) { warn('unknown sound', id); return []; }
return s.regions && s.regions.length ? [...new Set(s.regions.map(fileOf))] : [...s.files, ...Object.values(s.stems || {})]; };
A.load = (ids, { now = false } = {}) => Promise.all([...new Set([].concat(ids).flatMap(urls))].map(u => decode(u, now).catch(() => null)));
A.preload = (g, o) => A.load(A.GROUPS[g] || [g], o);
function ramp(param, v, t) { const now = ctx.currentTime; param.cancelScheduledValues(now); param.setValueAtTime(param.value, now); param.linearRampToValueAtTime(v, now + Math.max(0.01, t)); }
const busParams = k => buses[k] ? [[buses[k].gain, 1], [sends[k].gain, 1 / (M.buses[k] || 1)]] : [];
function busRamp(k, v, t) { for (const [p, sc] of busParams(k)) ramp(p, v * sc, t); }
A.play = function (id, o = {}) {
const s = M && M.sounds[id];
if (!s) { warn('unknown sound', id); return null; }
ensure();
const h = { id, ended: false, stop() { h._stop = true; }, setVolume() {}, setRate() {} };
if (PLACE_BUS.has(o.bus || s.bus)) placeLive.add(h);
const v = variant(s, o.file), url = fileOf(v), reg = typeof v === 'object' ? v : null;
lastUse.set(url, Date.now());
const go = buf => {
if (h._stop) { placeLive.delete(h); return; }
const src = ctx.createBufferSource(); src.buffer = buf;
const det = o.detune ? 2 ** (rnd(-o.detune, o.detune) / 12) : 1;
src.playbackRate.value = (o.rate || 1) * det;
const g = ctx.createGain(); g.gain.value = (o.volume ?? 1) * s.volume;
if (reg && s.channels === 1 && buf.numberOfChannels === 2) { g.channelCount = 1; g.channelCountMode = 'explicit'; g.channelInterpretation = 'speakers'; }
let node = g; src.connect(g);
if (o.lowpass) { const f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = o.lowpass; node.connect(f); node = f; }
if (o.pan && ctx.createStereoPanner) { const p = ctx.createStereoPanner(); p.pan.value = clamp(o.pan, -1, 1); node.connect(p); node = p;
if (s.channels === 1) { const k = ctx.createGain(); k.gain.value = Math.SQRT2; node.connect(k); node = k; } }
node.connect(o.out || buses[o.bus || s.bus] || master);
if (o.space && !o.out) { const sg = ctx.createGain(); sg.gain.value = o.space; node.connect(sg); sg.connect(sends[o.bus || s.bus] || space); }
const when = o.at != null ? Math.max(ctx.currentTime, o.at) : ctx.currentTime + (o.delay || 0);
if (s.loop) { src.loop = true; src.loopStart = s.loopStart; src.loopEnd = s.loopEnd; src.start(when, s.loopStart + (o.offset || 0)); }
else if (reg) { const off = clamp(o.offset || 0, 0, reg.dur); src.start(when, reg.start + (shift.get(url) || 0) + off, reg.dur - off); }
else src.start(when, o.offset || 0);
if (o.fadeIn) { g.gain.setValueAtTime(0, when); g.gain.linearRampToValueAtTime((o.volume ?? 1) * s.volume, when + o.fadeIn); }
src.onended = () => { h.ended = true; placeLive.delete(h); o.onended && o.onended(); };
if (o.caption !== false) setTimeout(() => { if (!h._stop) caption(id, { pan: o.pan || 0 }); }, (when - ctx.currentTime) * 1000);
Object.assign(h, { src, gain: g,
stop(f = 0.06) { h._stop = true; const t = ctx.currentTime; ramp(g.gain, 0, f); try { src.stop(t + f + 0.02); } catch (e) {} },
setVolume(v, f = 0.1) { ramp(g.gain, v * s.volume, f); },
setRate(r, f = 0.05) { src.playbackRate.setTargetAtTime(r, ctx.currentTime, f); } });
};
const buf = cache.get(url);
if (buf) go(buf); else decode(url).then(go).catch(() => { placeLive.delete(h); });
return h;
};
const MUSIC_KEY = 'GolfAudio.music', MUSIC_TTL = 10 * 60 * 1000;
let musicMem = {}, musicTimer = null;
const musicLoad = () => { try { return JSON.parse(sessionStorage.getItem(MUSIC_KEY) || '{}'); } catch (e) { return musicMem; } };
const musicSave = all => { musicMem = all; try { sessionStorage.setItem(MUSIC_KEY, JSON.stringify(all)); } catch (e) {} };
function musicPos(m) {
if (!m || m.t0 === undefined || !ctx) return null;
const s = M.sounds[m.id];
let p = m.off0 + Math.max(0, ctx.currentTime - m.t0);
if (s.loop && s.loopEnd && p >= s.loopEnd) p = s.loopStart + (p - s.loopStart) % (s.loopEnd - s.loopStart);
return p;
}
function remember(m) {
const p = musicPos(m);
if (p === null || !M.sounds[m.id].loop) return;
const all = musicLoad();
all[m.id] = { pos: Math.round(p * 1000) / 1000, at: Date.now() };
musicSave(all);
}
A.musicTime = () => musicPos(music);
A.music = function (id, { fade = 2.5, stems = null, onended = null, resume = true } = {}) {
ensure();
if (music && music.id === id) { if (stems) A.stems(stems); return; }
const old = music;
if (old) { remember(old); ramp(old.gain.gain, 0, fade); setTimeout(() => old.srcs.forEach(x => { try { x.stop(); } catch (e) {} }), fade * 1000 + 200); }
if (!musicTimer) musicTimer = setInterval(() => remember(music), 2000);
music = null;
if (!id) return;
const s = M.sounds[id];
const g = ctx.createGain(); g.gain.value = 0; g.connect(buses.music);
const cur = music = { id, gain: g, srcs: [], stems: {}, want: Object.assign({}, stems || {}) };
const list = s.stems ? Object.entries(s.stems) : [['mix', s.files[0]]];
Promise.all(list.map(([, u]) => decode(u))).then(bufs => {
if (music !== cur) return;
const t = ctx.currentTime + 0.06, was = s.loop && resume !== false && musicLoad()[id];
const off = was && Date.now() - was.at < MUSIC_TTL && was.pos < (s.loopEnd || s.duration) ? was.pos : s.loop ? s.loopStart : 0;
cur.t0 = t; cur.off0 = off;
list.forEach(([k], i) => {
const src = ctx.createBufferSource(); src.buffer = bufs[i];
if (s.loop) { src.loop = true; src.loopStart = s.loopStart; src.loopEnd = s.loopEnd; }
else if (i === 0) src.onended = () => { if (music !== cur) return; music = null; onended && onended(); };
const sg = ctx.createGain(); sg.gain.value = k in cur.want ? cur.want[k] : 1;
src.connect(sg); sg.connect(g); src.start(t, off); cur.srcs.push(src); cur.stems[k] = sg;
});
ramp(g.gain, s.volume, fade);
if (!was || off === s.loopStart) caption(id, { kind: 'music' });
}).catch(() => {});
};
A.stems = function (levels, fade = 1.2) {
if (!music) return;
Object.assign(music.want, levels);
for (const [k, v] of Object.entries(levels)) if (music.stems[k]) ramp(music.stems[k].gain, v, fade);
};
A.currentMusic = () => music && music.id;
A.duck = function (depth = 0.35, fade = 0.25) { if (!ctx) return; duckDepth = depth; busRamp('music', busBase.music * depth * still, fade); };
A.unduck = fade => A.duck(1, fade || 1.2);
A.stinger = function (id, { duck = 0.2, back = 1.6, delay = 0, onended } = {}) {
setTimeout(() => A.duck(duck, 0.2), delay * 1000);
return A.play(id, { delay, onended: () => { A.unduck(back); onended && onended(); } });
};
A.COURSES = {
old: { name: 'Whinmouth Links', access: 'public', aliases: ['whinmouth'], region: 'scotland', base: 'links', sea: 'links', coastal: true, trees: 'leaves', water: 'pond', grassInsects: true },
pebble: { name: 'Coastal Links', access: 'resort', region: 'westcliffs', base: 'parkland', sea: 'cliffs', coastal: true, trees: 'pines', treesAround: 0.2, water: 'cliff', season: 'summer', grassInsects: true },
sandpine: { name: 'Sandpine', access: 'private', region: 'pinesouth', base: 'parkland', trees: 'pines', treesAround: 0.35, water: 'pond', insects: 'cicadas',
season: 'summer', lies: { fescue: 'waste', gorse: 'waste' } },
saltmarsh: { name: 'Saltmarsh', access: 'private', region: 'marshsouth', base: 'parkland', trees: 'palms', treesAround: 0.25, water: 'lake', insects: 'cicadas',
season: 'summer', lies: { gorse: 'palmetto', wall: 'bulkhead' } },
piedmont: { name: 'Piedmont Pines', access: 'private', aliases: ['dogwood', 'piedmont'], region: 'hillsouth', base: 'parkland', trees: 'pines', treesAround: 0.4, water: 'pond', season: 'spring', lies: { gorse: 'shrub' } },
municipal: { name: 'Greenwood Municipal (the flashback)', access: 'public', aliases: ['flashback', 'green city', 'green_city', 'greencity', 'green-city'], region: 'municipal', base: 'municipal', trees: 'leaves', water: 'pond' },
ironvale: { name: 'Ironvale', access: 'private', region: 'northvalley', base: 'links', water: 'creek', season: 'summer', grassInsects: true },
twinburns: { name: 'Twin Burns Links', access: 'public', aliases: ['twin burns', 'twin_burns', 'twin-burns'], region: 'scotland', base: 'links', sea: 'links', coastal: true,
trees: 'leaves', water: 'creek', wind: 22, grassInsects: true,
wild: [['bird_gull_close', 0.6, 0.35, 'clubhouse'], ['bird_lapwing', 0.6, 0.5], ['bird_jackdaw', 0.8, 0.45],
['wild_sheep', 1.0, 0.85, 'sheep', { gap: [40, 60], vol: 0.7 }], ['bird_oystercatcher', 0.25, 0.6, null, { gap: 120 }], ['sea_gannet_dive', 0.4, 0.85, 'shore']],
holes: { 1: { clubhouse: 0.5 }, 8: { sheep: 1 }, 9: { sheep: 0.6 }, 12: { shore: 0.5 }, 13: { shore: 0.6 }, 14: { shore: 0.6 },
15: { shore: 0.6 }, 16: { shore: 0.5 }, 18: { clubhouse: 0.5 } } },
kahiko: { name: 'Kahiko Ridge', access: 'resort', aliases: ['kahiko'], region: 'hawaii', base: 'parkland', sea: 'cliffs', coastal: true, trees: 'palms', treesAround: 0.3,
water: 'cliff', tradeWind: true, wind: 15, lies: { gorse: 'palmetto' },
wild: [['bird_myna', 1.4, 0.4, null, { roost: true }], ['bird_zebra_dove', 1.5, 0.5, 'trees'], ['bird_nene', 0.4, 0.45], ['bird_plover', 0.6, 0.5, null, { off: 'summer' }],
['wild_gecko', 0.8, 0.3, 'clubhouse', { times: ['golden', 'night'], day: 0.3 }], ['sea_whale_blow', 0.5, 0.9, 'shore', { off: 'summer' }],
['sea_whale_breach', 0.15, 0.85, 'shore', { off: 'summer', gap: 150 }]],
holes: { 1: { clubhouse: 0.5 }, 3: { shore: 0.45 }, 4: { shore: 0.5 }, 5: { shore: 0.5 }, 6: { shore: 0.45 }, 10: { shore: 0.5 },
11: { shore: 0.75 }, 18: { clubhouse: 0.5 } } },
saguarowash: { name: 'Saguaro Wash', access: 'private', aliases: ['saguaro'], region: 'drywest', base: 'parkland', sea: null, coastal: false, trees: 'scrub',
water: 'lake', season: 'winter', wind: 6, lies: { fescue: 'waste' } },
hinoki: { name: 'Hinoki Vale', access: 'private', aliases: ['hinoki'], region: 'japan', base: 'parkland', sea: null, coastal: false, trees: 'pines', treesAround: 0.45,
water: 'creek', insects: 'cicadas', season: 'autumn', wind: 8, lies: { gorse: 'shrub' } },
redgum: { name: 'Redgum Sands', access: 'private', aliases: ['redgum', 'red gum'], region: 'australia', base: 'parkland', sea: null, coastal: false, trees: 'gums',
treesAround: 0.3, heath: 0.4, water: 'pond', insects: 'cicadas', season: 'summer', wind: 12, lies: { gorse: 'shrub' } },
hollin: { name: 'Lingbourne Heath', access: 'private', aliases: ['hollin', 'lingbourne'], region: 'england', base: 'parkland', sea: null, coastal: false,
trees: 'pines', trees2: ['leaves', 0.6], treesAround: 0.25, heath: 0.3, water: 'creek', grassInsects: true, season: 'summer', wind: 10, lies: {} },
};
const COURSE_DEFAULT = { region: 'scotland', base: 'links', sea: null, coastal: false, trees: 'leaves', treesAround: 0, water: 'pond', lies: {} };
function findCourse(c) {
if (c && typeof c === 'object') return Object.assign({}, COURSE_DEFAULT, c);
const s = String(c || 'municipal').toLowerCase().trim(), keys = Object.keys(A.COURSES).filter(k => k !== 'old').concat('old');
const hit = keys.find(k => s === k) || keys.find(k => (A.COURSES[k].aliases || []).some(a => s.includes(a))) || keys.find(k => s.includes(k));
if (hit) return Object.assign({ key: hit }, COURSE_DEFAULT, A.COURSES[hit]);
if (/links/.test(s)) return Object.assign({ key: 'twinburns' }, COURSE_DEFAULT, A.COURSES.twinburns);
warn('unknown course', c, '- using Greenwood Municipal');
return Object.assign({ key: 'municipal' }, COURSE_DEFAULT, A.COURSES.municipal);
}
P = findCourse('municipal');
A.course = function (c, patch = {}) {
if (c === undefined) return P;
return A.scene(Object.assign({ course: c }, patch));
};
const S = { time: 'golden', sun: null, am: null, weather: 'clear', wind: 8, coastal: true, location: 'links', crowd: 'none', indoor: false, season: null, water: null,
near: { green: 0, road: 0, hotel: 0, burn: 0, shore: 0, trees: 0, gorse: 0, lake: 0, highway: 0, railway: 0, sheep: 0, clubhouse: 0, mower: 0 }, pans: {}, hole: null, holeNear: {} };
A.scene = function (patch = {}, fade = 3) {
ensure();
patch = Object.assign({}, patch);
if (leftRound) {
if (!('course' in patch)) return Object.assign({ course: P.key || P.name, left: true }, S, { near: Object.assign({}, S.near) });
leftRound = false;
}
if ('course' in patch) {
const was = P.key || P.name;
P = findCourse(patch.course); delete patch.course;
{ const f = flushMem || (() => { try { return JSON.parse(sessionStorage.getItem(FLUSH_KEY) || 'null'); } catch (e) { return null; } })(); if (f && f.course !== (P.key || P.name)) flushSet(null); }
if (!('coastal' in patch)) S.coastal = !!P.coastal;
if (!('location' in patch)) S.location = P.base === 'links' ? 'links' : 'parkland';
if (P.wind && !('wind' in patch) && (P.key || P.name) !== was) S.wind = P.wind;
if ((P.key || P.name) !== was) {
courseJust = true;
for (const k in S.near) S.near[k] = 0;
S.water = null; S.pans = {}; S.holeNear = {};
if (P.key && A.GROUPS[P.key]) A.preload(P.key);
}
}
if ('hole' in patch && P.holes) {
const h = P.holes[patch.hole] || {}, keys = new Set(Object.values(P.holes).flatMap(Object.keys));
S.holeNear = {}; for (const k of keys) { S.holeNear[k] = h[k] || 0; if (!(patch.near && k in patch.near)) S.near[k] = h[k] || 0; }
}
if (patch.near) { Object.assign(S.near, patch.near); delete patch.near; }
const newCourse = courseJust;
courseJust = false;
if ('time' in patch || 'sun' in patch || 'am' in patch) {
const t = { time: 'time' in patch ? patch.time : S.time, sun: 'sun' in patch ? patch.sun : 'time' in patch ? null : S.sun, am: 'am' in patch ? patch.am : 'time' in patch ? null : S.am };
delete patch.time; delete patch.sun; delete patch.am;
if (!Number.isFinite(t.sun)) t.sun = null;
if (t.sun !== null && typeof t.am !== 'boolean') t.am = false;
if (t.sun === null) t.am = null;
const same = t.time === S.time && t.sun === S.sun && t.am === S.am;
if (same) todPending = null;
else if (!newCourse && todInit && todBusy()) todPending = t;
else { todPending = null; todSet(t, newCourse || !todInit ? 0 : TIME_FADE); }
todInit = true;
} else if (todPending && !todBusy()) { const t = todPending; todPending = null; todSet(t, TIME_FADE); }
for (const k in S.holeNear) S.near[k] = Math.max(S.near[k] || 0, S.holeNear[k]);
Object.assign(S, patch);
const left = todLeft(), tw = todTarget(), Ln = windFn && left > 0 ? layers() : null, L = layers(tw);
const f = id => windFn && SYNC_IDS.has(id) ? Math.min(fade, WS.ramp) : left > 0 && TOD_IDS.has(id) ? Math.max(fade, left) : fade;
for (const [id, v0] of Object.entries(L)) { const v = Ln && SYNC_IDS.has(id) ? Ln[id] || 0 : v0; layer(id, v, f(id)); }
if (Ln) for (const [id, v] of Object.entries(Ln)) if (!(id in L)) layer(id, v, f(id));
for (const id of [...amb.keys()]) if (!(id in L) && !(Ln && id in Ln)) layer(id, 0, f(id), standby.has(id));
for (const id of standby) if (!(id in L) && !amb.has(id)) layer(id, 0, fade, true);
if (!sceneTimer) { sceneTimer = setInterval(spots, 1000); setInterval(gcBeds, 2000); }
return Object.assign({ course: P.key || P.name }, S, { near: Object.assign({}, S.near) });
};
A.timeAt = (sun, am) => !Number.isFinite(sun) ? 'golden' : sun < -4 ? 'night' : am ? (sun < 26 ? 'dawn' : 'day') : sun < 20 ? 'golden' : 'day';
const TIME_FADE = 6, TOD_SETTLE = 4500;
const TOD_IDS = new Set(['amb_links_breeze', 'amb_parkland_breeze', 'amb_municipal', 'amb_dawn_chorus', 'amb_dawn_chorus_short', 'amb_night_crickets', 'amb_cicadas',
'amb_grass_insects', 'amb_trade_wind']);
const SUN_OF = { dawn: [10, true], day: [45, false], golden: [10, false], night: [-10, false] };
function todW(time, sun, am) {
if (!Number.isFinite(sun)) [sun, am] = SUN_OF[time] || SUN_OF.golden;
const night = clamp((-2 - sun) / 6, 0, 1);
return {
night,
chorus: am ? clamp((34 - sun) / 20, 0, 1) * (1 - night) : 0,
cb: am ? clamp((24 - sun) / 10, 0, 1) * (1 - night) : 0,
heat: clamp((sun - 28) / 20, 0, 1),
eve: am ? 0 : clamp((24 - sun) / 20, 0, 1),
dusk: am ? 0 : clamp(-sun / 6, 0, 1),
gloam: am ? 0 : clamp((-1 - sun) / 3, 0, 1) * clamp((8 + sun) / 2, 0, 1),
cic: am ? clamp((sun - 20) / 15, 0, 1) : sun >= 10 ? Math.min(1, 0.7 + 0.3 * (sun - 10) / 18) : 0.7 * clamp(sun / 10, 0, 1),
ins: am ? clamp((sun - 30) / 15, 0, 1) : clamp((sun - 4) / 24, 0, 1),
};
}
let TOD = null, todPending = null, todInit = false, courseJust = false, swingT = 0;
let addrT = 0, lastClub = '';
const stroking = () => (busy || hushed === true) && swingT < addrT;
const puttRolling = () => busy && lastClub === 'putter' && swingT >= addrT;
const FLUSH_KEY = 'golfaudio.flush.v1';
let flushMem = null;
function flushGet() {
let f = flushMem; try { const v = sessionStorage.getItem(FLUSH_KEY); if (v) f = JSON.parse(v); } catch (e) { }
if (!f) return null;
const course = P.key || P.name, hole = S.hole;
if (f.course !== course || (hole != null && f.hole != null && hole < f.hole) || Date.now() - f.t > 6 * 3600e3) { flushSet(null); return null; }
return f;
}
function flushSet(f) { flushMem = f; try { if (f) sessionStorage.setItem(FLUSH_KEY, JSON.stringify(f)); else sessionStorage.removeItem(FLUSH_KEY); } catch (e) { } }
const todTarget = () => TOD ? TOD.to : todW(S.time, S.sun, S.am);
const todLeft = () => TOD ? Math.max(0, (TOD.t0 + TOD.dur * 1000 - Date.now()) / 1000) : 0;
function todNow() {
if (!TOD) return todW(S.time, S.sun, S.am);
const a = TOD.dur ? clamp((Date.now() - TOD.t0) / (TOD.dur * 1000), 0, 1) : 1;
if (a >= 1) return TOD.to;
const o = {}; for (const k in TOD.to) o[k] = TOD.from[k] + (TOD.to[k] - TOD.from[k]) * a; return o;
}
function todSet(t, dur) {
const from = todNow(); S.time = t.time; S.sun = t.sun; S.am = t.am;
TOD = { from, to: todW(t.time, t.sun, t.am), t0: Date.now(), dur };
}
const todBusy = () => !!hushed || busy || Date.now() - swingT < TOD_SETTLE;
const birdK = W => (1 + W.chorus) * (1 - 0.3 * W.heat) * (1 - 0.4 * W.eve);
const roostK = W => 1 + 1.2 * W.eve;
const todK = (o, W) => (1 + (o.dawn || 0) * W.chorus) * (1 + (o.eve || 0) * W.eve);
A._tod = () => ({ now: todNow(), target: todTarget(), left: +todLeft().toFixed(2), pending: todPending, busy: todBusy(),
rates: spotRates().map(([id, r]) => [id, +r.toFixed(3)]), gains: [...amb].map(([k, l]) => [k, l.h.gain ? +l.h.gain.gain.value.toFixed(4) : null]),
speeds: [...amb].map(([k, l]) => [k, l.h.src ? +l.h.src.playbackRate.value.toFixed(4) : null]) });
A.ambient = function (list, x, y, { S: scale = 6, fade = 2 } = {}) {
const near = { highway: 0, railway: 0 };
for (const a of list || []) {
const k = /rail|train/i.test(a.kind) ? 'railway' : /turnpike|highway|motorway|road/i.test(a.kind) ? 'highway' : null;
const pts = (a.line || []).map(p => Array.isArray(p) ? p : [p.x, p.y]);
if (!k || pts.length < 2) continue;
let best = Infinity, bx = 0;
for (let i = 1; i < pts.length; i++) {
const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], dx = x1 - x0, dy = y1 - y0;
const t = clamp(((x - x0) * dx + (y - y0) * dy) / (dx * dx + dy * dy || 1), 0, 1), px = x0 + t * dx, py = y0 + t * dy;
const d = Math.hypot(x - px, y - py);
if (d < best) { best = d; bx = px; }
}
const yd = best / scale, v = clamp(Math.sqrt(30 / Math.max(yd, 1)), 0, 1);
if (v > near[k]) { near[k] = v; S.pans[k] = clamp((bx - x) / (scale * 120), -0.8, 0.8); }
}
A.scene({ near }, fade);
return near;
};
const shoreNear = () => Math.max(S.near.shore, S.water === 'ocean' && (P.sea || S.coastal) ? 0.6 : 0);
const TREE_BED = { leaves: 'amb_trees_leaves', pines: 'amb_pines_wind', palms: 'amb_palms_wind', scrub: 'amb_scrub_wind', gums: 'amb_gums_wind' };
let bedRate = {};
const WIND_DB = [[0, -19], [5, -16], [10, -12.3], [20, -8.7], [30, -5.8]];
const WIND_IDS = new Set(['amb_links_breeze', 'amb_parkland_breeze', 'amb_municipal', 'amb_trees_leaves', 'amb_pines_wind', 'amb_palms_wind',
'amb_scrub_wind', 'amb_gums_wind', 'amb_trade_wind', 'wx_wind_light', 'wx_wind_moderate', 'wx_wind_strong']);
const WIND_DUCK = 0.67;
let windDuckUntil = 0, windDuckT = null;
function windDb(w) {
if (w >= WIND_DB[WIND_DB.length - 1][0]) return WIND_DB[WIND_DB.length - 1][1];
for (let i = 1; i < WIND_DB.length; i++) if (w <= WIND_DB[i][0]) { const [a, da] = WIND_DB[i - 1], [b, db] = WIND_DB[i]; return da + (db - da) * (Math.max(w, 0) - a) / (b - a); }
}
const windGain = w => Math.pow(10, (windDb(w) - 0.9) / 20);
const windMix = (w, light, mod, strong) => windGain(w) / Math.hypot(0.9 * 0.8, light * 0.6, mod * 0.7, strong * 0.8);
function duckWind(sec) {
if (!ctx) return;
const until = Date.now() + sec * 1000; if (until <= windDuckUntil) return;
windDuckUntil = until;
if (windFn) { windTick(); return; }
A.scene({}, 0.12);
clearTimeout(windDuckT); windDuckT = setTimeout(() => A.scene({}, 0.9), sec * 1000 + 30);
}
const WS = { tick: 100, step: 50, win: 16500, ramp: 0.1, look: 0.085, peakEvery: 250, lookMax: 0.25, ahead: 5000, scan: 5000, stats: 1000, gap: 6000,
lead: { gust: 1.5, tree: 1.15, snap: 0.4 } };
const WIND_TRI = [['wx_wind_light', [5, 9, 13, 18]], ['wx_wind_moderate', [12, 17, 22, 28]], ['wx_wind_strong', [20, 27, 999, 1000]]];
const FLAG_TRI = [['amb_flag_light', [-1, 0, 6, 11]], ['amb_flag_flap', [6, 11, 14, 20]], ['amb_flag_strong', [14, 20, 999, 1000]]];
const SYNC_IDS = new Set([...WIND_IDS, ...FLAG_TRI.map(x => x[0]), 'amb_lake_lapping']);
const TREE_GUST = { leaves: 'wx_treegust_leaves', pines: 'wx_treegust_pines', palms: 'wx_treegust_palms', scrub: 'wx_treegust_scrub', gums: 'wx_treegust_gums' };
let windFn = null, windTimer = null, windLive = null, windLo = 0, windHi = 0, windBase = 0, windDuck = 1, standby = new Set();
let wsStatT = 0, wsLastT = 0, wsPrev = null, wsArmed = true, wsLastGust = 0, wsFails = 0, wsNeedT = 0, wsPeakT = 0, wsPeak = null;
const wsLog = [];
const windRead = dt => { try { const v = +windFn(dt); return Number.isFinite(v) ? Math.max(0, v) : null; } catch (e) { return null; } };
const treesNear = () => S.location === 'woods' ? 0.9 : Math.max(S.near.trees, P.treesAround || 0);
A.windSource = function (fn, owner) {
if (!fn && typeof owner === 'function' && owner !== windFn) return !!windFn;
windFn = typeof fn === 'function' ? fn : null;
clearInterval(windTimer); windTimer = null; wsPrev = null; wsArmed = true; wsFails = 0; wsLastT = 0; wsPeak = null; wsPeakT = 0;
if (windFn) { windStats(); const v = windRead(0); windLive = v; windTimer = setInterval(windTick, WS.tick); windTick(); }
else { windLive = null; windDuck = 1; if (ctx) A.scene({}, 1.5); }
return !!windFn;
};
function windStats(now = Date.now()) {
wsStatT = now; let sum = 0, n = 0, lo = Infinity, hi = -Infinity;
for (let t = -WS.win; t <= WS.ahead; t += WS.step) { const v = windRead(t); if (v === null) continue;
if (t <= 0) { sum += v; n++; } if (v < lo) lo = v; if (v > hi) hi = v; }
if (n) { windBase = sum / n; windLo = lo; windHi = hi; }
}
function windTick() {
if (!windFn) return;
const now = Date.now(), x = windRead(0), gap = wsLastT ? now - wsLastT : 0;
if (x === null) { if (++wsFails >= Math.ceil(500 / WS.tick)) { warn('the wind source stopped answering: back to the scene wind'); A.windSource(null); } return; }
wsFails = 0; wsLastT = now;
if (now - wsStatT >= WS.stats) windStats(now);
const dt = clamp(gap / 1000, 0, 0.5), dT = now < windDuckUntil ? WIND_DUCK : 1;
windDuck = dT < windDuck ? dT : Math.min(dT, windDuck + (1 - WIND_DUCK) * dt / 0.9);
if (!ctx || ctx.state !== 'running' || !M) { wsPrev = null; return; }
const v = windRead(1000 * Math.min(WS.lookMax, WS.look + (ctx.outputLatency || ctx.baseLatency || 0)));
windLive = v === null ? x : v;
if (!S.indoor) {
const L = layers(), keys = new Set([...Object.keys(L), ...amb.keys(), ...standby]);
for (const k of keys) {
if (!SYNC_IDS.has(k)) continue;
const l = amb.get(k), t = L[k] || 0, hold = standby.has(k);
if (l ? Math.abs(l.target - t) > 0.001 || (!t && !hold) : t > 0 || hold) layer(k, t, WS.ramp, hold);
}
}
if (gap > 250) { wsPrev = null; wsPeak = null; }
const span = windHi - windBase;
if (!wsArmed && x < windBase + 0.15 * span) wsArmed = true;
if (wsPrev !== null && wsArmed && span >= 1.5 && windHi >= 8 && now - wsLastGust >= WS.gap && !S.indoor) {
if (now - wsPeakT >= WS.peakEvery) { wsPeakT = now; const pk = nextPeak(span); wsPeak = pk && { at: now + pk.t, v: pk.v }; }
const due = wsPeak ? wsPeak.at - now : Infinity;
if (due <= WS.lead.gust * 1000 + WS.tick * 1.5) { wsArmed = false; const pk = wsPeak; wsPeak = null; if (due >= 700) { wsLastGust = now; gustEdge(x, pk.v, Math.round(due), span); } }
}
wsPrev = x;
if (now - wsNeedT >= 1000) { wsNeedT = now; windNeed(); }
}
function nextPeak(span) {
const thr = windBase + 0.4 * span; let best = null;
for (let t = 0; t <= WS.scan; t += WS.step) { const v = windRead(t); if (v === null) return null;
if (v >= thr && (!best || v > best.v)) best = { t, v };
else if (best && v < best.v - 0.15 * span) return best; }
return null;
}
function gustEdge(x, peak, tp, span) {
const ps = tp / 1000, size = clamp(0.55 + (peak - windBase) / 6, 0.55, 1), g = windGain(peak) * windDuck * 0.8 * size, ev = { t: Date.now(), x: +x.toFixed(2), peak: +peak.toFixed(2), tp, ids: [] };
if (A.play('wx_gust', { delay: Math.max(0, ps - WS.lead.gust), pan: rnd(-0.5, 0.5), volume: g / 0.6, space: 0.15 })) ev.ids.push('wx_gust');
const tv = treesNear(), tid = TREE_GUST[P.trees];
if (tv >= 0.1 && tid && M.sounds[tid]) { A.play(tid, { delay: Math.max(0, ps - WS.lead.tree), pan: S.pans.trees ?? rnd(-0.6, 0.6), volume: g / 0.45 * tv, caption: false }); ev.ids.push(tid); }
const gn = S.near.green || 0;
if (gn > 0.3 && peak >= 14 && M.sounds.wx_flag_snap) {
A.play('wx_flag_snap', { delay: Math.max(0, ps - WS.lead.snap), pan: S.pans.green ?? 0, volume: gn * clamp((peak - 10) / 10, 0.4, 1) * windDuck, caption: false });
ev.ids.push('wx_flag_snap');
}
wsLog.push(ev); if (wsLog.length > 30) wsLog.shift();
}
function windNeed() {
const reach = Math.max(windHi, S.wind);
if (reach >= 10) A.load('wx_wind_moderate');
if (reach >= 18) A.load('wx_wind_strong');
if (windHi >= 8 && windHi - windBase >= 1.5) {
A.load('wx_gust');
if (treesNear() >= 0.1 && TREE_GUST[P.trees]) A.load(TREE_GUST[P.trees]);
if ((S.near.green || 0) > 0.3 && windHi >= 14) A.load('wx_flag_snap');
}
}
A.windState = () => ({ source: !!windFn, live: windLive, base: +windBase.toFixed(2), lo: +windLo.toFixed(2), hi: +windHi.toFixed(2), duck: +windDuck.toFixed(3),
held: [...standby], gusts: wsLog.slice() });
const TIME_BEDS = new Set(['amb_dawn_chorus', 'amb_dawn_chorus_short', 'amb_night_crickets', 'amb_cicadas', 'amb_grass_insects']);
A.TIME_BED_IDLE = 15000;
A.BED_IDLE = 120000;
let fileIdMap = null;
const fileId = url => (fileIdMap || (fileIdMap = new Map(Object.entries(M.sounds).flatMap(([id, s]) => (s.files || []).map(f => [f, id]))))).get(url);
const liveUrls = () => { const u = new Set(); for (const k of amb.keys()) urls(k.split('|')[0]).forEach(x => u.add(x));
if (music) urls(music.id).forEach(x => u.add(x)); return u; };
function gcBeds() {
if (!M) return;
const now = Date.now(), live = liveUrls();
for (const url of [...cache.keys()]) {
const id = fileId(url), s = id && M.sounds[id];
if (!s || !s.loop || !/^(amb|wx)_/.test(id)) continue;
if (live.has(url)) { lastUse.set(url, now); continue; }
if (now - (lastUse.get(url) || now) > (TIME_BEDS.has(id) ? A.TIME_BED_IDLE : A.BED_IDLE)) { cache.delete(url); lastUse.delete(url); }
}
}
A.unload = function (ids) {
if (!M) return 0;
const live = liveUrls(); let n = 0;
for (const u of new Set([].concat(ids).flatMap(id => A.GROUPS[id] ? A.GROUPS[id].flatMap(urls) : urls(id))))
if (!live.has(u) && cache.delete(u)) { lastUse.delete(u); n++; }
return n;
};
A.memory = ({ files = false } = {}) => { let b = 0; const f = [];
for (const [url, buf] of cache) { const n = buf.length * buf.numberOfChannels * 4; b += n; if (files) f.push([nameOf(url), +(n / 1048576).toFixed(2)]); }
const r = { bytes: b, mb: +(b / 1048576).toFixed(2), buffers: cache.size }; if (files) r.files = f.sort((x, y) => y[1] - x[1]); return r; };
function layers(W = todNow()) {
bedRate = {}; standby = new Set();
const L = {}, w = windFn && windLive !== null ? windLive : S.wind, n = Object.assign({}, S.near, { shore: shoreNear() });
const wet = S.weather === 'rain' || S.weather === 'storm';
if (S.indoor) {
L[S.indoor === 'fireside' ? 'amb_fireside' : 'amb_clubhouse_room'] = 1;
if (S.weather === 'rain') L['wx_rain_light|in'] = 0.35;
if (S.weather === 'storm') { L['wx_rain_heavy|in'] = 0.4; L['wx_wind_strong|in'] = 0.3; }
else if (w >= 20) L['wx_wind_strong|in'] = 0.25;
return L;
}
const base = P.base === 'links' ? 'amb_links_breeze' : P.base === 'municipal' ? 'amb_municipal' : 'amb_parkland_breeze', scot = P.region === 'scotland';
const season = S.season || P.season, summer = season === 'summer';
let bv = S.weather === 'fog' ? 0.6 : 0.9;
if (scot && !wet) { const c = W.cb; if (c) { const id = Number.isFinite(S.sun) ? 'amb_dawn_chorus_short' : 'amb_dawn_chorus'; L[id] = 0.85 * c; bv -= 0.3 * c;
if (id === 'amb_dawn_chorus_short') { const t = Date.now() / 1000; bedRate[id] = 1 + 0.02 * Math.sin(2 * Math.PI * t / 37) + 0.01 * Math.sin(2 * Math.PI * t / 23); } } }
L[base] = bv + (0.45 - bv) * W.night;
const cr = Math.max((wet ? 0.25 : 0.85) * W.night, summer && !wet && !scot && P.region !== 'municipal' ? 0.35 * W.dusk : 0);
if (cr) L.amb_night_crickets = cr;
const tv = S.location === 'woods' ? 0.9 : Math.max(n.trees, P.treesAround || 0);
if (tv) L[TREE_BED[P.trees] || 'amb_trees_leaves'] = tv;
if (tv && P.trees2) { const id2 = TREE_BED[P.trees2[0]]; if (id2) L[id2] = Math.max(L[id2] || 0, tv * P.trees2[1]); }
if (P.heath) L.amb_scrub_wind = Math.max(L.amb_scrub_wind || 0, P.heath * (1 - 0.3 * W.night));
if (P.tradeWind) L.amb_trade_wind = clamp(0.55 + w / 40, 0.5, 1) * (1 - 0.3 * W.night);
const ww = S.weather === 'storm' ? Math.max(w, 18) : w;
const wl = tri(ww, ...WIND_TRI[0][1]), wm = tri(ww, ...WIND_TRI[1][1]), ws = tri(ww, ...WIND_TRI[2][1]);
if (wl) L.wx_wind_light = wl; if (wm) L.wx_wind_moderate = wm; if (ws) L.wx_wind_strong = ws;
if (windFn && S.weather !== 'storm') for (const [id, r] of WIND_TRI) if (r[0] < windHi && r[3] > windLo) standby.add(id);
const wk = windMix(ww, wl, wm, ws) * (windFn ? windDuck : Date.now() < windDuckUntil ? WIND_DUCK : 1);
for (const k in L) if (WIND_IDS.has(k)) L[k] *= wk;
if (S.weather === 'rain') L.wx_rain_light = 1;
if (S.weather === 'storm') L.wx_rain_heavy = 1;
if (P.sea === 'cliffs') { L['amb_ocean_cliffs|far'] = 0.75 * (1 - n.shore); if (n.shore) L.amb_ocean_cliffs = n.shore; }
else if (S.coastal) { L.amb_sea_distant = 0.5 * (1 - n.shore); if (n.shore) L.amb_sea_shore = n.shore; }
if (P.insects === 'cicadas' && summer && !wet && W.cic > 0.001)
L.amb_cicadas = Math.min(1, 0.55 + 0.45 * Math.max(n.trees, P.treesAround || 0)) * W.cic;
if (P.grassInsects && (season || 'summer') === 'summer' && !wet && S.weather !== 'fog' && W.ins > 0.001) {
const g = W.ins * clamp((14 - S.wind) / 5, 0, 1); if (g) L.amb_grass_insects = 0.8 * g; }
if (n.lake) { const g = clamp((ww - 10) / 18, 0, 1);
L.amb_lake_lapping = n.lake * (1 + 0.6 * g); bedRate.amb_lake_lapping = 1 + 0.1 * g; }
const hw = Math.max(n.highway, P.highway || 0);
if (hw) L.amb_highway = hw;
if (n.green) {
const fw = FLAG_TRI.map(([, r]) => tri(w, ...r)), fh = Math.hypot(...fw) || 1, fg = n.green * clamp(w / 20, 0.08, 1);
FLAG_TRI.forEach(([id], i) => { if (fw[i]) L[id] = fg * fw[i] / fh; });
if (windFn) for (const [id, r] of FLAG_TRI) if (r[0] < windHi && r[3] > windLo) standby.add(id);
}
if (n.road) L.amb_road_traffic = n.road;
if (n.hotel && S.time !== 'dawn') L.ppl_hotel_terrace = n.hotel * (wet ? 0.3 : 1);
if (n.burn) L.amb_stream_burn = n.burn;
const gal = hushed === true ? 0.1 : hushed === 'aim' ? 0.4 : Date.now() < ringUntil ? 1.25 : 1;
if (S.crowd === 'small') L.ppl_gallery_small = gal;
if (S.crowd === 'large') L.ppl_gallery_large = gal;
if (n.mower && P.access !== 'public' && hushed !== true && !wet && S.time !== 'night' && !S.indoor) L.amb_mower = clamp(n.mower, 0, 1);
for (const k in L) if (!(L[k] > 0.001)) delete L[k];
return L;
}
function layer(key, v, fade, hold = false) {
let l = amb.get(key);
const id = key.split('|')[0], muffled = key.endsWith('|in'), far = key.endsWith('|far');
if (!l) {
if ((v <= 0 && !hold) || !M.sounds[id]) return;
const h = A.play(id, { volume: 0, offset: Math.random() * (M.sounds[id].duration * 0.9), lowpass: muffled ? 650 : far ? 1200 : 0, caption: false,
pan: id === 'amb_mower' ? S.pans.mower : undefined });
l = { h, target: Math.max(v, 0), rate: bedRate[id] || 1, t0: Date.now() }; amb.set(key, l);
if (v >= 0.25) caption(id, { kind: 'ambience', suffix: muffled ? ', outside' : '' });
const wait = () => { if (amb.get(key) !== l) return; if (!h.gain) return setTimeout(wait, 100);
const f = Date.now() - l.t0 > 200 ? Math.max(fade, 1.5) : fade; h.setVolume(l.target, f); h.rateSet = l.rate; h.setRate(l.rate, Math.max(f / 3, 0.05)); }; wait();
return;
}
l.target = Math.max(v, 0); l.rate = bedRate[id] || 1;
if (l.h.gain) { l.h.setVolume(l.target, fade); if (l.h.rateSet !== l.rate) { l.h.rateSet = l.rate; l.h.setRate(l.rate, Math.max(fade / 3, 0.05)); } }
if (v <= 0 && !hold) { amb.delete(key); setTimeout(() => l.h.stop(0.05), fade * 1000 + 100); }
}
function spotRates() {
const r = [], w = S.wind, day = S.time === 'day' || S.time === 'golden', wet = S.weather === 'rain' || S.weather === 'storm', W = todNow();
if (S.indoor) return S.weather === 'storm' ? [['wx_thunder', 1.2, { far: 0, indoor: true }]] : r;
const calm = w < 22 ? 1 : 0.4;
if (P.region !== 'scotland') return regionSpots(r, day, wet, calm, W);
const lit = 1 - W.night, bk = birdK(W);
if (lit > 0.5 && !wet && S.weather !== 'fog') r.push(['bird_skylark', 2.0 * calm * (1 - 0.5 * W.dusk), { far: 0.6 }]);
if (S.coastal) r.push(['bird_gull', (wet ? 2.2 : 1.4) + (w > 15 ? 0.6 : 0), { far: 0.5 }]);
if (S.coastal && !wet && lit > 0.5) r.push(['bird_oystercatcher', 0.8 + 1.5 * shoreNear(), { far: 0.5 }]);
if (lit > 0.5 && !wet) r.push(['bird_crow', 0.7, { far: 0.6 }]);
r.push(['bird_curlew', 0.8 * (S.weather === 'fog' || W.chorus > 0.3 || W.eve > 0.2 ? 1 : 0.3), { far: 0.75 }]);
const ch = W.chorus * lit;
if (ch) r.push(['bird_blackbird', 2.5 * ch, { far: 0.5 }], ['bird_robin', 2 * ch, { far: 0.4 }], ['bird_wren', 1.5 * ch, { far: 0.4 }]);
if (ch < 1 && lit > 0.5 && !wet) {
const t = Math.max(S.near.trees, S.location === 'woods' ? 1 : 0), g = S.near.gorse, k = (1 - ch) * bk / (1 + W.chorus);
if (t) r.push(['bird_blackbird', 1.2 * t * k, { far: 0.4 }]);
if (t + g) r.push(['bird_robin', 0.8 * (t + g) * k, { far: 0.3 }]);
if (g) r.push(['bird_wren', 1.0 * g * k, { far: 0.3 }], ['insect_bee_pass', S.weather === 'clear' && !ch ? 0.7 * g * (1 - 0.5 * W.eve) : 0, { far: 0 }]);
}
if (W.night) r.push(['bird_owl', 1.0 * W.night, { far: 0.6 }]);
if (S.weather === 'fog') r.push(['wx_foghorn', 0.9, { far: 0 }]);
courseWild(r, wet, W);
common(r, w);
return r;
}
const REGION = {
westcliffs: [['bird_gull', 1.2, 0.5], ['bird_crow', 0.6, 0.6], ['bird_osprey', 0.25, 0.7]],
pinesouth: [['bird_cardinal', 1.3, 0.45, 'trees'], ['bird_mourning_dove', 0.9, 0.5], ['bird_woodpecker', 0.5, 0.6, 'trees'], ['bird_crow', 0.5, 0.6]],
hillsouth: [['bird_cardinal', 1.3, 0.45, 'trees'], ['bird_mourning_dove', 1.0, 0.5], ['bird_woodpecker', 0.5, 0.6, 'trees'], ['bird_crow', 0.4, 0.6]],
marshsouth: [['bird_osprey', 0.8, 0.6], ['bird_redwing', 1.0, 0.4, 'water'], ['bird_cardinal', 0.8, 0.45, 'trees'], ['bird_mourning_dove', 0.6, 0.5],
['wild_frog', 0.5, 0.45, 'water']],
northvalley: [['bird_mourning_dove', 0.8, 0.5], ['bird_crow', 0.7, 0.6],
['bird_redwing', 0.4, 0.45, 'water'], ['bird_skylark', 1.4, 0.6, null, { dawn: 1 }]],
hawaii: [],
drywest: [['bird_mourning_dove', 1.4, 0.5], ['bird_crow', 0.5, 0.75], ['bird_woodpecker', 0.25, 0.7]],
japan: [['bird_crow', 0.9, 0.6, null, { roost: true }], ['bird_woodpecker', 0.5, 0.6, 'trees'], ['bird_mourning_dove', 0.7, 0.55, 'trees']],
australia: [['bird_magpie', 0.5, 0.5, null, { dawn: 2, eve: 1 }], ['bird_kookaburra', 0.15, 0.55, null, { dawn: 4, eve: 4, gap: [60, 120] }],
['bird_honeyeater', 1.4, 0.4, 'trees'], ['bird_cockatoo_flock', 0.3, 0.8, null, { eve: 2, gap: [120, 240] }]],
england: [['bird_skylark', 1.4, 0.6, null, { dawn: 1 }], ['bird_stonechat', 1.0, 0.35, 'heath'], ['bird_woodlark', 0.35, 0.55, 'trees', { dawn: 3, eve: 1 }],
['bird_cuckoo', 0.15, 0.85, null, { dawn: 2, gap: [120, 240] }], ['bird_nightjar', 2.0, 0.5, null, { tod: 'gloam', gap: [15, 40] }],
['insect_bee_pass', 0.5, 0, 'heath', { tod: 'ins' }], ['bird_pheasant', 0.1, 0.5, 'heath', { dawn: 2, eve: 1, gap: [180, 360] }],
['bird_buzzard', 0.15, 0.75, null, { tod: 'heat', gap: [150, 300] }]],
};
function regionSpots(r, day, wet, calm, W = todNow()) {
const n = Object.assign({}, S.near, { shore: shoreNear() }), trees = Math.max(n.trees, P.treesAround || 0), water = Math.max(n.lake, n.burn);
const heath = Math.max(n.gorse || 0, P.heath || 0);
if (W.night < 1 && !(wet && S.weather === 'storm')) {
const k0 = birdK(W) * (1 - W.night) * (wet ? 0.3 : 1) * calm;
for (const [id, rate, far, where, o = {}] of REGION[P.region] || []) {
const k = where === 'trees' ? 0.3 + trees : where === 'water' ? 0.25 + water : where === 'heath' ? 0.3 + heath : 1;
if (o.tod) { if (!wet && W[o.tod] > 0.001) r.push([id, rate * k * W[o.tod] * calm, { far, gap: o.gap }]); }
else if (id === 'bird_gull') r.push([id, rate * (wet ? 1.6 : 1) * (1 - W.night), { far }]);
else r.push([id, rate * k * k0 * (o.roost ? roostK(W) : 1) * todK(o, W), { far, gap: o.gap }]);
}
}
if (P.sea === 'cliffs') {
r.push(['sea_wave_crash', 0.4 + 1.6 * n.shore, { far: 0.45 * (1 - n.shore) }]);
if (P.region === 'westcliffs') {
if (S.weather !== 'storm') r.push(['wild_sea_lion', (0.4 + 1.2 * n.shore) * (1 - 0.6 * W.night), { far: 0.7 }]);
r.push(['sea_bell_buoy', S.weather === 'fog' ? 0.8 : 0.3 + 0.5 * clamp(Math.max(W.eve, W.night) / 0.7, 0, 1), { far: 0.8 }]);
}
}
if (W.night) {
r.push([P.region === 'australia' ? 'bird_boobook' : 'bird_owl', 0.8 * W.night, { far: 0.6 }]);
if (P.region === 'marshsouth' || P.region === 'pinesouth' || P.region === 'hillsouth') r.push(['wild_frog', (1.2 + 2 * water) * W.night, { far: 0.5 }]);
}
if (S.weather === 'fog' && S.coastal) r.push(['wx_foghorn', 0.9, { far: 0 }]);
const rw = Math.max(n.railway, P.railway || 0);
if (rw) r.push(['env_freight_train', 0.12, { far: 0.85 - 0.75 * rw, gap: 240, pan: S.pans.railway }]);
courseWild(r, wet, W);
common(r, S.wind);
return r;
}
function courseWild(r, wet, W = todNow()) {
if (!P.wild || S.weather === 'storm') return;
const season = S.season || P.season, near = { shore: shoreNear(), clubhouse: Math.max(S.near.hotel, S.near.clubhouse || 0), trees: Math.max(S.near.trees, P.treesAround || 0), sheep: S.near.sheep || 0 };
for (const [id, rate, far, where, o = {}] of P.wild) {
if (o.off && o.off === season) continue;
const t = (o.times || ['dawn', 'day', 'golden']).includes(S.time) ? 1 : o.day || 0;
if (!t) continue;
const nv = where ? near[where] || 0 : 0, bk = id.startsWith('bird_') ? birdK(W) * (o.roost ? roostK(W) : 1) * todK(o, W) : 1;
r.push([id, rate * t * bk * (where ? 0.3 + nv : 1) * (wet ? 0.4 : 1), { far: far * (1 - 0.6 * nv), gap: o.gap, vol: o.vol }]);
}
}
function common(r, w) {
const ww = S.weather === 'storm' ? Math.max(w, 18) : w;
if (ww >= 9 && !windFn) r.push(['wx_gust', Math.min(6, (ww - 6) / 3), { far: 0, vol: windGain(ww) / 0.6 * (Date.now() < windDuckUntil ? WIND_DUCK : 1) }]);
if (S.weather === 'storm') r.push(['wx_thunder', 1.8, { far: 0 }]);
if (S.crowd === 'large' && !hushed) r.push(['ppl_roar_distant', 0.45, { far: 0.3 }]);
}
const lastSpot = {}, waitSpot = {};
function spots() {
if (leftRound) return;
if (todPending && !todBusy()) A.scene({}, 3);
if (!ctx || ctx.state !== 'running' || (muted && ccMode === 'off')) return;
const now = Date.now();
for (const [id, perMin, o] of spotRates()) {
if (o.gap && now - (lastSpot[id] || 0) < (Array.isArray(o.gap) ? waitSpot[id] || 0 : o.gap) * 1000) continue;
if (Math.random() >= perMin / 60) continue;
lastSpot[id] = now; if (Array.isArray(o.gap)) waitSpot[id] = rnd(o.gap[0], o.gap[1]);
let sid = id;
if (id === 'wx_thunder') sid = Math.random() < 0.25 ? 'wx_thunder_near' : 'wx_thunder_distant';
const far = o.far * rnd(0.5, 1.2);
A.play(sid, { file: sid === 'bird_pheasant' ? 'bird_pheasant_1' : undefined, pan: o.pan !== undefined ? clamp(o.pan + rnd(-0.15, 0.15), -1, 1) : rnd(-0.9, 0.9), volume: rnd(0.45, 1) * (1 - 0.5 * far) * (o.indoor ? 0.6 : 1) * (o.vol || 1),
lowpass: o.indoor ? 500 : far ? 14000 - 9000 * clamp(far, 0, 1) : 0, space: o.indoor ? 0 : 0.15 + 0.5 * far, detune: /^(bird|wild)_/.test(sid) ? 0.6 : 0 });
}
}
const ANIMAL = [['seal', null], ['nene', 'bird_nene'], ['nēnē', 'bird_nene'], ['myna', 'bird_myna'],
['plover', 'bird_plover'], ['kolea', 'bird_plover'], ['gecko', 'wild_gecko'], ['zebra dove', 'bird_zebra_dove'], ['dove', 'bird_zebra_dove'],
['herring gull', 'bird_gull_close'], ['gull', 'bird_gull_close'], ['oystercatcher', 'bird_oystercatcher'], ['curlew', 'bird_curlew'],
['lapwing', 'bird_lapwing'], ['skylark', 'bird_skylark'], ['jackdaw', 'bird_jackdaw'], ['crow', 'bird_crow'], ['gannet', 'sea_gannet_dive'],
['sheep', 'wild_sheep'], ['bee', 'insect_bee_pass'], ['magpie', 'bird_magpie'], ['kookaburra', 'bird_kookaburra'], ['honeyeater', 'bird_honeyeater'],
['cockatoo', 'bird_cockatoo_flock'], ['galah', 'bird_cockatoo_flock'], ['corella', 'bird_cockatoo_flock'], ['boobook', 'bird_boobook'], ['kangaroo', null],
['stonechat', 'bird_stonechat'], ['woodlark', 'bird_woodlark'], ['cuckoo', 'bird_cuckoo'], ['nightjar', 'bird_nightjar'], ['owl', 'bird_owl'],
['pheasant', 'bird_pheasant'], ['buzzard', 'bird_buzzard'], ['hawk', 'bird_buzzard']];
A.animal = function (name, { near = 0.5, pan, action = '', volume = 1 } = {}) {
const s = String(name || '').toLowerCase();
let id = /humpback|whale/.test(s) ? (/breach|jump/.test(action) ? 'sea_whale_breach' : 'sea_whale_blow') : (ANIMAL.find(([k]) => s.includes(k)) || [])[1] || null;
if (id === 'bird_zebra_dove' && P.region !== 'hawaii') id = 'bird_mourning_dove';
if (id === 'bird_gull_close' && P.key !== 'twinburns') id = 'bird_gull';
if (id === 'bird_owl' && P.region === 'australia') id = 'bird_boobook';
if (id === 'bird_buzzard' && P.region !== 'england') id = null;
if (!id || !M || !M.sounds[id]) return null;
const far = 1 - clamp(near, 0, 1), now = Date.now();
lastSpot[id] = now; waitSpot[id] = Math.max(waitSpot[id] || 0, 60);
const flush = id === 'bird_pheasant' && /flee|flush|fly/.test(action);
if (flush) {
if (stroking() || puttRolling()) return { id, silent: true, why: stroking() ? 'swing' : 'putt', stop() {}, ended: true };
if (flushGet()) return null;
flushSet({ course: P.key || P.name, hole: S.hole, t: now });
}
const file = id === 'bird_pheasant' ? (flush ? 'bird_pheasant_2' : 'bird_pheasant_1') : undefined;
return A.play(id, { file, pan: pan !== undefined ? clamp(pan, -1, 1) : rnd(-0.6, 0.6), volume: volume * (1 - 0.5 * far), lowpass: far > 0.3 ? 14000 - 9000 * far : 0,
space: 0.15 + 0.5 * far, detune: /^(bird|wild)_/.test(id) ? 0.6 : 0 });
};
A.swing = {
back() { A.play('sfx_backswing_rustle', { volume: 0.8 }); },
down(power = 1) {
const id = power >= 0.7 ? 'sfx_swing_whoosh_full' : power >= 0.35 ? 'sfx_swing_whoosh_half' : 'sfx_swing_whoosh_chip';
if (whooshH) whooshH.stop(0.05);
whooshH = A.play(id, { volume: 0.6 + 0.4 * clamp(power, 0, 1) });
duckWind(2.4);
if (nv) ramp(nv.g.gain, 0.5, 0.08);
if (music && music.stems.lead) A.stems({ lead: 0 }, 0.5);
},
impact({ club = 'iron', quality = 0.8, lie = 'fairway', strength = 0.5, power = 1, underTrees = false, pure = null, memory = false } = {}) {
const l = surf(lie, underTrees);
A.meter.quiet();
duckWind(club === 'putter' ? 1 : 1.8);
swingT = Date.now(); lastClub = club;
nervesOff(0.025);
if (whooshH) { whooshH.stop(0.07); whooshH = null; }
if (club === 'putter') { A.play('sfx_hit_putter', { volume: 0.4 + 0.6 * clamp(strength, 0, 1), detune: 0.3 }); return; }
if (l === 'sand') A.play('sfx_hit_sand', { volume: 0.7 + 0.3 * power });
else if (quality < 0.35) A.play('sfx_hit_mishit');
else {
const p = clamp(power, 0, 1), isPure = (pure ?? quality >= PURE_Q) && !!PURE[club];
const grass = l === 'rough' || l === 'fescue' || l === 'gorse' || l === 'shrub' || l === 'palmetto';
A.play(CLUB[club] || 'sfx_hit_iron', { volume: (0.55 + 0.45 * p) * (isPure ? 0.65 : 1), detune: 0.4, caption: !isPure });
if (grass) A.play('sfx_hit_rough', { volume: 0.7, caption: !isPure });
else if (l === 'pinestraw') A.play('sfx_hit_rough', { volume: 0.4, caption: !isPure });
else if (l === 'waste') A.play('sfx_hit_sand', { volume: 0.3, caption: !isPure });
if (isPure) {
A.play(memory ? 'sfx_pure_memory' : PURE[club], { volume: (0.6 + 0.4 * p) * (club === 'chip' ? 0.6 : 1) * (grass ? 0.6 : 1), lowpass: grass ? 5000 : undefined, detune: memory ? 0 : 0.3, space: 0.2 });
if (memory) A.still(true); else if (club !== 'chip') focus();
}
}
if (power > 0.5 && club !== 'chip') A.play('sfx_ball_flight', { delay: 0.06, fadeIn: 0.12, volume: 0.8 * clamp(power, 0, 1) });
if (hushed) setTimeout(() => A.hush(false), 1200);
},
};
A.ball = {
land(lie, { speed = 1, pan = 0, underTrees = false } = {}) {
release();
const l = surf(lie, underTrees);
if (l === 'water') return A.ball.water({ pan });
if (l === 'bulkhead') return A.ball.bulkhead({ pan, intoWater: false });
A.play(LAND[l] || 'sfx_land_fairway', { volume: clamp(0.25 + 0.75 * speed, 0, 1), pan, detune: 0.8, space: 0.15 });
},
tree({ trunk = false, pan = 0, speed = 1 } = {}) {
A.play(trunk ? 'sfx_hit_tree' : 'sfx_ball_branches', { volume: clamp(0.4 + 0.6 * speed, 0, 1), pan, detune: 0.6, space: 0.15 });
},
bulkhead({ pan = 0, intoWater = true } = {}) {
release();
A.play('sfx_hit_bulkhead', { pan, detune: 0.5, space: 0.15 });
if (intoWater) A.play('sfx_splash_water', { pan, delay: 0.35 });
},
roll(lie, speed) {
const l = surf(lie), id = ROLL[l] || 'sfx_roll_fairway_loop', k = clamp(speed / 6, 0, 1);
if (!roll || roll.id !== id) { if (roll) roll.h.stop(0.1); if (k <= 0) { roll = null; return; } roll = { id, h: A.play(id, { volume: 0, offset: Math.random() }) }; }
roll.h.setVolume(k <= 0 ? 0 : 0.2 + 0.8 * Math.sqrt(k), 0.08);
roll.h.setRate(0.75 + 0.5 * k, 0.05);
if (k <= 0) { const r = roll; roll = null; setTimeout(() => r.h.stop(0.05), 150); }
},
stop() { if (roll) { roll.h.stop(0.12); roll = null; } },
cup() { release(); A.ball.stop(); A.play('sfx_cup_drop'); },
lipOut() { A.ball.stop(); A.play('sfx_lip_out'); },
flagstick() { A.play('sfx_flagstick_hit'); },
water({ pan = 0, kind } = {}) {
release();
A.ball.stop();
let w = kind || S.water || P.water || 'pond';
if (w === 'ocean') w = P.sea === 'cliffs' ? 'cliff' : 'lake';
if (w === 'cliff') {
if (Math.random() < 0.5) { A.play('sfx_ball_rocks', { pan, space: 0.3 }); A.play('sfx_splash_sea_far', { pan, delay: 1.1, space: 0.4 }); }
else A.play('sfx_splash_sea_far', { pan, delay: 0.6, space: 0.4 });
} else if (w === 'creek' || w === 'ditch' || w === 'burn') A.play('sfx_splash_creek', { pan, detune: 0.5 });
else A.play('sfx_splash_water', { pan });
},
};
A.score = function (strokes, par, { gallery = S.crowd, chipIn = false } = {}) {
const d = strokes - par, crowd = gallery !== 'none';
let j, c;
if (strokes === 1 || d <= -3) { j = 'jng_hole_in_one'; c = gallery === 'small' ? 'ppl_cheer_small' : 'ppl_cheer_roar'; }
else if (d === -2) { j = 'jng_eagle'; c = gallery === 'small' ? 'ppl_cheer_small' : 'ppl_cheer_roar'; }
else if (d === -1) { j = 'jng_birdie'; c = 'ppl_applause_big'; }
else if (d === 0) { j = 'jng_par'; c = 'ppl_applause_polite'; }
else if (d === 1) { j = 'jng_bogey'; c = 'ppl_golf_clap_few'; }
else { j = 'jng_double_bogey'; c = null; }
if (crowd && c) A.play(c, { volume: gallery === 'small' ? 0.7 : 1, space: 0.2 });
if (chipIn) { A.play('jng_chip_in'); return A.stinger(j, { delay: 0.6 }); }
return A.stinger(j);
};
A.crowd = function (kind, o = {}) { if (S.crowd === 'none' && !o.force) return null; return A.play('ppl_' + kind, Object.assign({ space: 0.2 }, o)); };
A.fore = function (side = '', { who, gallery = S.crowd, pan = 0, delay = 0 } = {}) {
const id = side === 'left' || side === 'right' ? 'ppl_fore_' + side : 'ppl_fore', s = M && M.sounds[id];
if (!s) return null;
const all = vars(s), half = Math.ceil(all.length / 2);
const takes = who === 'august' || who === 'low' ? all.slice(0, half) : who === 'moira' || who === 'high' ? all.slice(half) : all;
const h = A.play(id, { file: fileName(pick(takes)), pan, delay, space: 0.25 });
if (gallery && gallery !== 'none')
A.play('ppl_gasp', { pan: side === 'left' ? -0.6 : side === 'right' ? 0.6 : 0, delay: delay + 0.9, volume: gallery === 'small' ? 0.6 : 1, space: 0.3 });
return h;
};
A.playoff = function ({ fade = 1.2 } = {}) {
A.music(null, { fade });
return A.stinger('jng_playoff', { delay: fade * 0.5, onended: () => A.music('mus_playoff', { resume: false, fade: 1.5 }) });
};
A.winningPutt = function ({ gallery, pan = 0 } = {}) {
gallery = gallery || (S.crowd === 'none' ? 'large' : S.crowd);
A.music(null, { fade: 1.5 });
if (gallery === 'none') return null;
return A.play('ppl_winning_roar', { pan, volume: gallery === 'small' ? 0.6 : 1, space: 0.2 });
};
A.champion = function ({ delay = 0, onended } = {}) { return A.stinger('jng_champion', { delay, onended }); };
let applause = null;
A.warmApplause = function (on = true, { gallery = S.crowd, fadeIn = 0.5, fade = 2, volume = 1 } = {}) {
const live = applause && !applause.ended && !applause._stop;
if (!on) { if (live) applause.stop(fade); applause = null; return null; }
if (gallery === 'none') return null;
const v = volume * (gallery === 'small' ? 0.6 : 1);
if (live) { applause.setVolume(v, fadeIn); return applause; }
return applause = A.play('ppl_applause_warm_loop', { fadeIn, volume: v, space: 0.2 });
};
const SEASON = { card: 'jng_card', champion: 'jng_season_champion', over: 'jng_season_over', cut_made: 'jng_cut_made', cut_missed: 'jng_cut_missed',
major: 'jng_major', final: 'jng_final', sunday_lead: 'jng_sunday_lead' };
A.season = function (moment, { delay = 0, onended } = {}) {
const id = SEASON[moment] || moment;
if (!M || !M.sounds[id]) { warn('unknown season moment', moment); return null; }
return A.stinger(id, { delay, onended });
};
let xpH = null;
A.xp = {
start({ volume } = {}) { A.xp.stop(0.02); xpH = A.play('ui_xp_tick_loop', { volume, rate: 0.9, fadeIn: 0.03 }); return xpH; },
update(p) { if (xpH) xpH.setRate(0.9 + 0.4 * clamp(p, 0, 1), 0.05); },
settle({ volume } = {}) { A.xp.stop(0.04); return A.play('ui_xp_settle', { volume }); },
stop(f = 0.06) { if (xpH) { xpH.stop(f); xpH = null; } },
};
const GROWTH = { skill: 'ui_skill_buy', flaw: 'ui_flaw_step', coach: 'ui_coach_hired' };
A.growth = function (what, o = {}) {
const id = GROWTH[what] || what;
if (!M || !M.sounds[id]) { warn('unknown growth moment', what); return null; }
return A.play(id, o);
};
A.hush = function (on = true) {
if (on === true && hushed !== true) addrT = Math.max(addrT, Date.now());
hushed = on === 'aim' ? 'aim' : !!on;
if (hushed === true && S.crowd !== 'none') A.crowd('shush', { volume: 0.6 });
A.scene({}, hushed === true ? 1.2 : hushed === 'aim' ? 1.5 : 2.5);
};
A.walk = function (lie, on = true, { underTrees = false } = {}) {
clearInterval(walkTimer); walkTimer = null;
if (!on) return;
const id = STEP[surf(lie, underTrees)] || 'sfx_step_grass';
const step = () => A.play(id, { volume: rnd(0.7, 1), detune: 1, pan: rnd(-0.1, 0.1) });
step(); walkTimer = setInterval(step, 450);
};
let ringUntil = 0, ringTimer = null, lastScuffle = 0, stepTimes = [];
A.living = {
access: () => P.access || 'private',
step(surface = 'grass', { dist = 8, pan = 0, volume = 1 } = {}) {
if (!M || S.crowd !== 'none' || hushed === true || dist > 15) return null;
const now = Date.now(); stepTimes = stepTimes.filter(t => now - t < 1000);
if (stepTimes.length >= 6) return null;
stepTimes.push(now);
const x = surf(surface), id = STEP[x] || 'sfx_step_grass', far = clamp(dist / 15, 0, 1);
return A.play(id, { volume: volume * 0.3 * (1 - 0.7 * far) * rnd(0.8, 1), detune: 1, pan: clamp(pan, -1, 1), lowpass: 9000 - 5000 * far, space: 0.1, caption: false });
},
scuffle({ pan = 0, near = 0.6, volume = 1 } = {}) {
const now = Date.now();
if (!M || now - lastScuffle < 1500) return null;
lastScuffle = now;
const far = 1 - clamp(near, 0, 1), o = { detune: 1.5, lowpass: far > 0.3 ? 12000 - 7000 * far : 0, space: 0.15 + 0.3 * far, caption: false };
let t = 0, h = null;
for (let i = 0; i < 3; i++) {
h = A.play('sfx_step_grass', Object.assign({ delay: t, pan: clamp(pan + rnd(-0.15, 0.15), -1, 1), volume: volume * (0.75 - 0.15 * i) * (1 - 0.5 * far) * rnd(0.85, 1) }, o));
t += rnd(0.09, 0.15);
}
return h;
},
dog() { return null; },
mower(level = 0.5, { pan = 0, fade = 3 } = {}) {
S.pans.mower = clamp(pan, -1, 1);
A.scene({ near: { mower: clamp(level, 0, 1) } }, fade);
return P.access !== 'public';
},
ring({ hold = 3 } = {}) {
if (S.crowd === 'none') return;
ringUntil = Date.now() + hold * 1000;
A.scene({}, 0.6);
clearTimeout(ringTimer); ringTimer = setTimeout(() => A.scene({}, 2), hold * 1000 + 50);
},
};
function focus(depth = 0.5, hold = 0.35, back = 1.1) {
if (!ctx) return;
const t = ctx.currentTime;
for (const k of ['music', 'amb', 'crowd']) {
const vb = busBase[k] * (k === 'music' ? duckDepth : 1) * still;
for (const [g, sc] of busParams(k)) {
const v = vb * sc;
g.cancelScheduledValues(t); g.setValueAtTime(g.value, t);
g.linearRampToValueAtTime(v * depth, t + 0.02); g.setValueAtTime(v * depth, t + 0.02 + hold); g.linearRampToValueAtTime(v, t + 0.02 + hold + back);
}
}
}
const STILL = ['music', 'amb', 'crowd'];
A.still = function (on = true, { depth = 0.06, down = 0.08, up = 2.5, hold = 12 } = {}) {
if (!ctx || (!on && still === 1)) return;
still = on ? clamp(depth, 0.001, 1) : 1;
clearTimeout(stillTimer); stillTimer = on ? setTimeout(() => A.still(false), hold * 1000) : null;
const t = ctx.currentTime, f = Math.max(0.01, on ? down : up);
for (const k of STILL) {
const vb = busBase[k] * (k === 'music' ? duckDepth : 1) * still;
for (const [g, sc] of busParams(k)) {
const v = vb * sc, v0 = g.value;
g.cancelScheduledValues(t); g.setValueAtTime(v0, t);
if (v0 > 1e-4 && v > 1e-4) g.exponentialRampToValueAtTime(v, t + f); else g.linearRampToValueAtTime(v, t + f);
}
}
};
const release = () => { if (still < 1) A.still(false); };
const meterOne = new Set();
const mOne = id => { const h = A.play(id); if (h) { meterOne.add(h); setTimeout(() => meterOne.delete(h), 2500); } return h; };
A.meter = {
start() { A.meter.stop(); meterH = A.play('ui_meter_tone_loop', { volume: 0, rate: 0.75 }); A.swing.back(); },
update(fill) { if (!meterH) return; meterH.setVolume(0.25 + 0.75 * clamp(fill, 0, 1.15), 0.04); meterH.setRate(0.75 + 0.6 * clamp(fill, 0, 1.15), 0.03); },
mark() { mOne('ui_meter_mark'); },
overswing() { mOne('ui_meter_overswing'); },
top() { mOne('ui_meter_top'); if (meterH) { meterH.stop(0.15); meterH = null; } },
result(r) { mOne(r === 'perfect' ? 'ui_meter_perfect' : r === 'good' ? 'ui_meter_good' : 'ui_meter_miss'); },
puttZone() { A.play('ui_putt_zone'); },
beat(weight = 'soft') { if (nv) return null; return mOne(weight === 'hard' ? 'sfx_nerve_beat_hard' : 'sfx_nerve_beat_soft'); },
quiet(f = 0.03) { for (const h of meterOne) h.stop(f); meterOne.clear(); if (meterH) { meterH.stop(0.05); meterH = null; } },
stop() { if (meterH) { meterH.stop(0.1); meterH = null; } },
};
const NERVE = { steady: { bpm: 72, w: 'soft', v: 0.55, rate: 0.94 }, uneasy: { bpm: 92, w: 'soft', v: 1 }, rattled: { bpm: 120, w: 'hard', v: 1 }, zone: null, confident: null };
let nv = null;
function nervesTick() {
if (!nv) return;
const now = ctx.currentTime;
if (nv.next < now) nv.next += Math.ceil((now - nv.next) / nv.period) * nv.period;
while (nv.next < now + 0.3) {
A.play(nv.def.w === 'hard' ? 'sfx_nerve_beat_hard' : 'sfx_nerve_beat_soft',
{ out: nv.g, at: nv.next + rnd(-0.006, 0.006), volume: nv.def.v * nv.vol * rnd(0.89, 1.12), rate: nv.def.rate || 1, caption: nv.say });
nv.say = false; nv.next += nv.period;
}
nv.timer = setTimeout(nervesTick, 90);
}
function nervesOff(f = 0.6) {
if (!nv) return;
const n = nv; nv = null;
clearTimeout(n.timer); clearTimeout(n.safety);
ramp(n.g.gain, 0, f);
setTimeout(() => { try { n.g.disconnect(); } catch (e) {} }, (f + 0.5) * 1000);
}
A.nerves = function (state, { pressure = false, bpm, since, volume = 1, fade = 0.6 } = {}) {
if (state != null && !Object.prototype.hasOwnProperty.call(NERVE, state)) warn('unknown nerves state', state);
const key = state === 'uneasy' || state === 'rattled' ? state : state && pressure && Object.prototype.hasOwnProperty.call(NERVE, state) ? 'steady' : null;
const def = key && NERVE[key];
if (!def) { nervesOff(fade); return null; }
ensure();
if (!ctx) return null;
const now = ctx.currentTime, period = 60 / clamp(bpm || def.bpm, 40, 180);
if (!nv) {
const g = ctx.createGain(); g.connect(buses[(M.sounds.sfx_nerve_beat_soft || {}).bus || 'sfx'] || master);
nv = { g, next: now + 0.05, say: true };
} else if (nv.state !== key) nv.say = true;
ramp(nv.g.gain, 1, 0.05);
if (since != null) {
const t0 = now - Math.max(0, (performance.now() - since) / 1000);
const k = Math.max(1, Math.ceil((now + 0.02 - t0) / period + 0.25));
nv.next = t0 + (k - 0.25) * period;
} else if (nv.period) nv.next = Math.max(now + 0.02, nv.next - nv.period + period);
Object.assign(nv, { state: key, def, period, vol: clamp(volume, 0, 2) });
clearTimeout(nv.timer); clearTimeout(nv.safety);
nv.safety = setTimeout(() => nervesOff(1.5), 90000);
nervesTick();
return { state: key, bpm: Math.round(60 / period) };
};
const VOWEL = { a: 0, e: 1, i: 2, o: 3, u: 4 };
A.blip = function (who, ch = 'a', o = {}) {
const s = M.sounds['vox_' + who];
if (!s) return null;
const c = ch.toLowerCase(), idx = c in VOWEL ? VOWEL[c] : 5 + (c.charCodeAt(0) % 3);
const all = vars(s);
return A.play('vox_' + who, Object.assign({ file: fileName(all[idx % all.length]), rate: rnd(0.97, 1.03) }, o));
};
A.say = function (who, text, { cps = 38, every = who === 'elder' ? 3 : 2, bubble = true, rate = 1 } = {}) {
if (bubble) A.play('ui_bubble_pop');
duckWind(Math.min(8, [...String(text)].length / cps + 0.6));
const ts = [];
let n = 0;
const q = /\?\s*$/.test(text), bang = /!\s*$/.test(text);
const letters = [...text];
letters.forEach((ch, i) => {
if (!/[a-z0-9]/i.test(ch)) return;
if (n++ % every) return;
const last = !letters.slice(i + 1).some(x => /[a-z0-9]/i.test(x));
ts.push(setTimeout(() => A.blip(who, ch, { rate: rate * rnd(0.97, 1.03) * (last && q ? 1.12 : 1), volume: bang ? 1 : 0.85 }), (i / cps) * 1000 + 60));
});
return { duration: letters.length / cps, stop() { ts.forEach(clearTimeout); } };
};
let ccMode = 'off';
const ccListeners = [], ccLast = new Map(), LEVEL = { off: 0, key: 1, all: 2 };
A.captions = function (mode) { if (mode !== undefined) ccMode = mode in LEVEL ? mode : 'off'; return ccMode; };
A.onCaption = function (fn) { ccListeners.push(fn); return () => { const i = ccListeners.indexOf(fn); if (i >= 0) ccListeners.splice(i, 1); }; };
function caption(id, { pan = 0, kind, suffix = '' } = {}) {
const s = M && M.sounds[id];
if (!s || !s.caption || !ccListeners.length || !LEVEL[ccMode] || LEVEL[s.captionLevel] > LEVEL[ccMode]) return;
const now = Date.now();
if (now - (ccLast.get(id) || 0) < 4000) return;
ccLast.set(id, now);
kind = kind || (s.category === 'music' ? 'music' : s.loop ? 'ambience' : 'sound');
const ev = { id, text: s.caption + suffix, kind, level: s.captionLevel, dir: pan < -0.35 ? 'left' : pan > 0.35 ? 'right' : '',
duration: kind === 'sound' ? clamp(s.duration + 1, 2, 4) : 3.5 };
ccListeners.forEach(fn => { try { fn(ev); } catch (e) { warn(e); } });
}
A.setVolume = function (bus, v) { ensure(); busBase[bus] = v; busRamp(bus, v * (bus === 'music' ? duckDepth : 1) * (STILL.includes(bus) ? still : 1), 0.1); };
A.volume = bus => busBase[bus];
A.mute = function (on = true) { ensure(); muted = on; ramp(master.gain, on ? 0 : 1, 0.2); };
A.stopAll = function (fade = 1) { A.music(null, { fade }); for (const id of [...amb.keys()]) layer(id, 0, fade); A.ball.stop(); A.meter.stop(); A.xp.stop(); A.walk(null, false); A.warmApplause(false, { fade }); nervesOff(fade); };
A.state = () => ({ context: ctx && ctx.state, left: leftRound, flush: !!flushGet(), stroke: stroking() ? 'swing' : puttRolling() ? 'putt' : null, place: [...placeLive].filter(h => h.src && !h.ended).map(h => h.id), music: music && music.id, stems: music && music.want, ambience: [...amb].map(([k, l]) => [k, +l.target.toFixed(2)]), course: P.key || P.name, scene: S, nerves: nv && nv.state, captions: ccMode, cached: cache.size, hush: hushed, wind: A.windState(), memory: A.memory() });
A.leave = function (fade = 0.6) {
fade = Math.max(0, +fade || 0);
leftRound = true; flushSet(null);
todPending = null; clearTimeout(windDuckT); windDuckT = null; clearTimeout(ringTimer); ringTimer = null; windDuckUntil = 0; ringUntil = 0;
windFn = null; clearInterval(windTimer); windTimer = null; windLive = null; windDuck = 1; standby.clear();
S.weather = 'clear'; S.crowd = 'none'; S.indoor = false; S.water = null; S.hole = null; S.holeNear = {}; S.pans = {};
for (const k in S.near) S.near[k] = 0;
if (!ctx) { placeLive.clear(); return 0; }
const f = Math.max(fade, 0.02);
if (music && music.srcs) { const t = ctx.currentTime + f + 0.02; music.srcs.forEach(x => { try { x.stop(t); } catch (e) { } }); }
A.stopAll(f);
for (const l of amb.values()) if (l.h) l.h.stop(f);
amb.clear();
let n = 0;
for (const h of placeLive) { if (h.src && !h.ended) n++; h.stop(f); }
for (const h of [...placeLive]) if (!h.src) placeLive.delete(h);
return n;
};
A.left = () => leftRound;
root.GolfAudio = A;
})(typeof window !== 'undefined' ? window : this);
