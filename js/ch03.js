// 出埃及記第三章：四幕，都在何烈山。荊棘 → 下來救他們 → 自有永有 → 去見埃及王
import { Actor, DUSK2, G, GOLD, Glows, MORN, NIGHT2, P2, R, age, bg, carry, enter, fade, field, figure, flocks, glint, later, look, me, people, petals, plant, play, presence, release, rig, say, setMood, talk, tally, title, toMarker, tween, tweenEnv, until, wait, word } from './kit.js';
import { nameTag, portraitScale, showName, skyHeight, walkTo, weep } from './troupe.js';
import { burningBush } from './signs.js';

const BUSH_X = 14, HOREB_DAY = { ...GOLD, top: '#5470a8', mid: '#dca888', bot: '#ffcc98', fog: '#d8a48c', key: '#ffd0a0' }, HOREB_LIGHT = { ...DUSK2, top: '#2c3468', mid: '#8c5c74', bot: '#e89c74', fog: '#94687c', hemiI: 0.95, keyI: 0.9 };
// 何烈山的山坡，荊棘在 x = 14
function mountainside(environment, { lit = 1, sun = [-0.3, 0.12] } = {}) {
  field({ ...environment }, { x0: -34, w: 100, hill: 1.6, n: 240, fl: 0.02, cr: 0, sun }); plant([[-8, -5.4, 'olive'], [24, -5.6, 'olive'], [30, -4.6, 'rock:3', 0.9], [-14, 5.8, 'rock:2', 0.7], [31, 5.8, 'rock:1', 0.7]]); [[6.4, -4.8, 1.1, 2], [20.4, -5, 1.3, 4], [27, -5.2, 1.2, 1]].forEach(([x, z, scale, kind]) => new Actor('rock:' + kind, x, z, { scale }));
  const bush = burningBush(BUSH_X, -2.9, { scale: 1.05 }); if (lit) bg(bush.to(lit, 0.1)); return bush;
}
const mosesAt = (x, z = -0.9) => { const moses = people([['moses', x, z, 'dim']], { sp: 2.2 })[0]; moses.face('side'); return moses; };

// ═════════ 一　何烈山 ═════════
async function mountOfGod() {
  const bush = mountainside(HOREB_DAY, { lit: 0 }); setMood('dust'); const moses = mosesAt(3.4), mosesTag = nameTag(moses, '摩西'); carry('staff', moses, 0.42, 0.1, { scale: 0.8, sink: 0 }); flocks(8, 1.4, -2.4, 5);
  enter(-1.4, 1.9, -7, 26, 3.4); await title(1); let arrived = false; bg((async () => { await say(1, { hold: 1, hooks: { 0: () => showName(mosesTag, 2.4), 3: () => { play('sheep'); play('step'); bg(walkTo(moses, 7.4)); } } }); arrived = true; })());
  await toMarker(5.4, 1.9, '跟著摩西往山上走', { color: '#ffd8a0' }); await until(() => arrived); look(11.4, [6, 9.8, 8], { turn: 'side' }); const light = presence(BUSH_X, -3.4, 0.4, 6);
  await say(2, { hold: 1.4, hooks: { 0: () => { play('fire'); bg(bush.to(1, 2.4)); bg(tweenEnv({ ...HOREB_LIGHT }, 4)); }, 1: () => { bg(light.to(0.6, 2)); play('light'); }, 2: () => moses.face('side'), 3: () => moses.face('up'), 5: () => { play('fire'); moses.face('side'); }, 6: () => { glint(BUSH_X, 2.4, -2.6, '#a8e08a', 18); play('chime'); } } }); setMood('light');
  await say(3, { hold: 0.8, hooks: { 1: () => { bg(walkTo(moses, 10.6)); play('step'); }, 3: () => play('breath') } });
  await say(4, { hold: 1, hooks: { 2: () => { bg(bush.to(1.25, 1)); play('light'); }, 3: () => { play('heart'); moses.face('side'); }, 4: () => play('heart'), 6: () => { moses.face('down'); play('chime'); } } });
  // 把腳上的鞋脫下來
  await say(5, { hold: 1.8, hooks: { 1: () => { moses.stay(); play('low'); }, 2: () => play('breath'), 3: () => { const sandals = new Actor('sandals', moses.p.x - 0.8, moses.p.z + 0.35, { scale: 0.86, shadow: false, birth: 0.001 }); bg(sandals.birth(0.8)); play('pop'); }, 5: () => { play('harp'); petals(26, 12, 10, ['#ffe2a0', '#fff6d8']); } } });
  release(1.6); await toMarker(9.2, 1.8, '在這裡停下，也把鞋脫下來', { color: '#ffe2a0' }); const ownSandals = new Actor('sandals', me.p.x - 0.8, me.p.z + 0.3, { scale: 0.86, shadow: false, birth: 0.001 }); bg(ownSandals.birth(0.8)); play('chime'); look(11.6, [5.8, 9.4, 7.8], { turn: 'side' });
  await say(6, { hold: 2.2, hooks: { 1: () => { bg(bush.to(1.4, 1)); bg(light.to(1, 2)); play('light'); }, 2: () => play('star'), 3: () => play('star'), 4: () => play('star'), 5: () => { moses.face('bow'); play('low'); } } }); await fade(1, 1.8);
}

// ═════════ 二　下來救他們 ═════════
async function comeDownToRescue() {
  const bush = mountainside(HOREB_LIGHT); setMood('light'); const moses = mosesAt(10.4), light = presence(BUSH_X, -3.4, 0.4, 6); bg(light.to(0.8, 0.1)); moses.face('bow'); const scale = portraitScale(), low = skyHeight(6, 4.6);
  enter(4, 1.9, -6, 26, 3.4); await title(2); await toMarker(8.2, 1.9, '再走近一點', { color: '#ffe2a0' }); look(11.4, [6, 9.8, 8.2], { turn: 'side', up: [3.7, 3.2] });
  // 他看見的、聽見的
  const toilers = ['man:glum:dim', 'woman:glum:clay', 'elder:glum:ochre', 'youth:glum:moss', 'man:glum:clay'].map((art, index) => figure('human:' + art, 11.4 + (index - 2) * 1.5 * scale, low, -3.2, { k: 0.95 * (scale + 0.12), color: '#ffd0a0' })), wall = figure('storewall:4', 11.4, low - 0.6, -3.6, { k: 0.5 * (scale + 0.2), color: '#e0a878' });
  await say(7, { hold: 1.2, hooks: { 0: () => { bg(bush.to(1.25, 1)); play('light'); }, 1: () => { bg(wall.form(1.2)); toilers.forEach((shape, index) => later(index * 0.12, () => bg(shape.form(0.9)))); play('low'); }, 2: () => play('heart'), 3: () => play('thud'), 5: () => { play('breath'); }, 6: () => { weep(moses, 4); play('low'); } } }); toilers.forEach(shape => bg(shape.fade(1))); bg(wall.fade(1)); moses.face('side');
  const goodLand = [['tree:olive:2', -3.4], ['tree:palm:2', -1.5], ['wheat:2', 0.4], ['tree:fig:1', 2.2], ['jar', 3.7]].map(([art, offset], index) => figure(art, 11.4 + offset * scale, low + 0.2, -3.2, { k: (index === 4 ? 0.9 : index === 2 ? 0.8 : 0.62) * (scale + 0.12), color: '#ffe9b8' }));
  const PEOPLES = ['迦南人', '赫人', '亞摩利人', '比利洗人', '希未人', '耶布斯人'], peopleTags = PEOPLES.map((name, index) => talk(name, v => v.set(11.4 + (index % 3 - 1) * 3.2 * (scale + 0.1), low + (index < 3 ? 2.1 : 1.2), -3))), firstPeople = 7;
  await say(8, { hold: 1.6, hooks: { 0: () => { bg(light.to(1.5, 1.6)); play('light'); }, 3: () => { play('rise'); }, 4: () => goodLand.forEach((shape, index) => later(index * 0.2, () => bg(shape.form(1)))), 6: () => { play('harp'); petals(36, 11.4, 14, ['#fff6d8', '#ffe2a0', '#ffffff']); }, ...Object.fromEntries(PEOPLES.map((_, index) => [firstPeople + index, () => { if (index === 0) goodLand.forEach(shape => bg(shape.to(0.4, 1))); showName(peopleTags[index], 3); play('pop'); }])) } }); goodLand.forEach(shape => bg(shape.fade(1.2)));
  await say(9, { hold: 0.8, hooks: { 0: () => { play('low'); toilers.forEach(shape => bg(shape.to(0.9, 0.8))); }, 1: () => play('breath'), 3: () => { bg(wall.to(0.8, 0.8)); play('clang'); } } }); toilers.forEach(shape => bg(shape.fade(1))); bg(wall.fade(1));
  const king = figure('human:pharaoh:down:royal', 11.4, low, -3.2, { k: 1.2 * (scale + 0.12), color: '#ffd8a0' });
  await say(10, { hold: 1, hooks: { 1: () => { moses.face('down'); play('heart'); }, 2: () => bg(king.form(1)), 4: () => play('rise'), 5: () => { toilers.forEach(shape => bg(shape.to(0.7, 1))); play('chime'); } } });
  await say(11, { hold: 1, hooks: { 1: () => { moses.face('glum'); play('low'); }, 2: () => bg(king.to(0.6, 1)), 3: () => play('breath') } }); bg(king.fade(1)); toilers.forEach(shape => bg(shape.fade(1)));
  await say(12, { hold: 2.2, hooks: { 1: () => { bg(light.to(1.8, 1.6)); bg(bush.to(1.4, 1)); play('light'); moses.face('side'); }, 2: () => play('step'), 4: () => { play('harp'); bg(tweenEnv({ ...HOREB_DAY, stars: 0 }, 4)); glint(BUSH_X, 4, -4, '#ffe2a0', 24); }, 5: () => play('chime') } }); await fade(1, 1.6);
}

// ═════════ 三　自有永有 ═════════
async function iAmWhoIAm() {
  const bush = mountainside({ ...NIGHT2, stars: 1.2, hemiI: 0.85 }, { sun: null }); setMood('light'); const moses = mosesAt(10.4), light = presence(BUSH_X, -3.4, 0.42, 8); bg(light.to(0.8, 0.1)); const scale = portraitScale(), low = skyHeight(6, 4.6), elders = ['elder:down:wool', 'man:down:clay', 'elder:down:ochre', 'woman:down:teal', 'man:down:moss'].map((art, index) => figure('human:' + art, 11.4 + (index - 2) * 1.6 * scale, low, -3.2, { k: 0.95 * (scale + 0.12) }));
  enter(4, 1.9, -6, 26, 3.4); await title(3); await toMarker(8.2, 1.9, '走到荊棘前面', { color: '#ffe2a0' }); look(11.4, [6, 9.8, 8.2], { turn: 'side', up: [3.7, 3.2] });
  await say(13, { hold: 1, hooks: { 0: () => moses.face('side'), 1: () => { elders.forEach((shape, index) => later(index * 0.14, () => bg(shape.form(0.9)))); play('breath'); }, 5: () => play('low'), 6: () => play('heart'), 8: () => moses.face('glum') } }); elders.forEach(shape => bg(shape.fade(1.2)));
  const name = word('自有永有', 11.4, skyHeight(7, 5.1), -4.4, { size: P2() ? 0.24 : 0.32, color: '#ffe9b0', glow: 1.1 });
  await say(14, { hold: 2, hooks: { 0: () => { moses.face('bow'); play('breath'); }, 1: () => { name.form(1.6); bg(light.to(2, 2)); bg(bush.to(1.5, 1.6)); play('light'); play('harp'); bg(tweenEnv({ ...NIGHT2, stars: 1.4, top: '#22305c', mid: '#6c5470', bot: '#e8a878', fog: '#84687c' }, 3)); }, 3: () => moses.face('side'), 4: () => play('chime') } }); await wait(0.8); name.fade(1.4); await wait(1);
  const forefathers = [['human:abraham:down:wool', -3.2], ['human:isaacm:down:moss', 0], ['human:jacobm:down:teal', 3.2]].map(([art, offset]) => figure(art, 11.4 + offset * scale, low, -3.2, { k: 1.05 * (scale + 0.12) })), generations = new Glows(220);
  await say(15, { hold: 2.6, hooks: { 2: () => play('light'), 4: () => { bg(forefathers[0].form(1)); }, 5: () => bg(forefathers[1].form(1)), 6: () => bg(forefathers[2].form(1)), 7: () => play('step'), 9: () => { play('light'); bg(light.to(2, 1)); }, 10: () => { forefathers.forEach(shape => bg(shape.fade(1.6))); play('rise'); for (let index = 0; index < 160; index++) { const t = index / 159; generations.add(BUSH_X - t * (P2() ? 8 : 15) + Math.sin(t * 9) * 0.3, 2 + t * skyHeight(8.4, 6.2) + Math.sin(t * 6) * 0.5, -3.4 - t * 6, index % 5 ? '#ffe2a0' : '#ffffff', G.time + t * 4.6, 0.12 + R() * 0.12); } }, 12: () => play('harp') } }); await fade(1, 1.8);
}

// ═════════ 四　去見埃及王 ═════════
async function goToTheKing() {
  mountainside({ ...HOREB_LIGHT, ...MORN }, { sun: [0.28, 0.1] }); setMood('light'); const moses = mosesAt(10.4), light = presence(BUSH_X, -3.4, 0.4, 7), scale = portraitScale(), low = skyHeight(6, 4.6); bg(light.to(0.8, 0.1));
  const show = (list, size, colour) => list.map(([art, offset, k = 1]) => figure(art, 11.4 + offset * scale, low, -3.2, { k: k * size * (scale + 0.12), color: colour })), formAll = shapes => shapes.forEach((shape, index) => later(index * 0.13, () => bg(shape.form(0.9)))), fadeAll = shapes => shapes.forEach(shape => bg(shape.fade(1)));
  enter(4, 1.9, -6, 26, 3.4); await title(4); await toMarker(8.2, 1.9, '走到摩西身邊', { color: '#ffe2a0' }); look(11.4, [6, 9.8, 8.2], { turn: 'side', up: [3.7, 3.2] });
  const elders = show([['human:elder:down:wool', -3], ['human:man:down:ochre', -1.5], ['human:crone:down:plum', 0], ['human:elder:down:clay', 1.5], ['human:man:down:moss', 3]], 0.95, '#ffe2a0'); await say(16, { hold: 1, hooks: { 0: () => play('step'), 1: () => formAll(elders), 4: () => play('light'), 5: () => play('star'), 6: () => play('star'), 7: () => play('star'), 9: () => { play('heart'); }, 11: () => play('low') } }); fadeAll(elders);
  const land = show([['tree:olive:2', -3.2, 0.7], ['tree:palm:2', -1.2, 0.7], ['wheat:2', 0.8, 0.8], ['tree:fig:1', 2.8, 0.7]], 1, '#ffe9b8'); await say(17, { hold: 1, hooks: { 1: () => play('rise'), 3: () => formAll(land), 9: () => { play('harp'); petals(30, 11.4, 14, ['#fff6d8', '#ffe2a0']); } } }); fadeAll(land);
  const audience = show([['human:pharaoh:down:royal', 2.4, 1.2], ['human:moses:side:dim', -1.2], ['human:elder:side:wool', -2.6], ['human:elder:side:clay', -3.9]], 0.95, '#ffd8a0'); await say(18, { hold: 1, hooks: { 0: () => play('chime'), 1: () => formAll(audience), 4: () => play('light'), 7: () => { play('step'); bg(tally('曠野的路程', 0, 3, '天', 1.4)); }, 8: () => play('breath') } }); age();
  await say(19, { hold: 0.8, hooks: { 1: () => play('low'), 3: () => { bg(audience[0].to(0.5, 1)); play('clang'); } } }); fadeAll(audience);
  await say(20, { hold: 1, hooks: { 0: () => { bg(light.to(1.8, 1.4)); play('rumble'); bg(tween(2.4, t => rig.shake = 0.2 * Math.sin(t * Math.PI))); }, 2: () => play('light'), 4: () => play('chime') } }); bg(light.to(1, 2));
  const travellers = show([['human:woman:side:rose', -3.6], ['human:man:side:ochre', -2], ['human:boy:side:sky', -0.8, 0.62], ['human:elder:side:wool', 0.6], ['beast:sheep', 2.2, 0.9], ['beast:donkey', 4, 0.8]], 0.95, '#ffe2a0'); await say(21, { hold: 0.8, hooks: { 0: () => formAll(travellers), 2: () => play('step'), 3: () => play('chime') } });
  const treasures = show([['trove:gold', -2.6, 0.9], ['trove:silver', 0, 0.9], ['robe:linen', 2.8, 0.9]], 0.9, '#ffe9b0'); fadeAll(travellers); await say(22, { hold: 2, hooks: { 1: () => play('step'), 4: () => { formAll(treasures); play('chime'); }, 7: () => play('harp'), 8: () => play('star') } }); fadeAll(treasures); moses.face('side'); await wait(0.6); await fade(1, 1.8);
}

export const SCENES = [mountOfGod, comeDownToRescue, iAmWhoIAm, goToTheKing];
