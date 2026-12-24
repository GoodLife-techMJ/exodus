// 出埃及記第十章：五幕。到幾時呢 → 要去的是誰 → 東風 → 西風 → 黑暗
import { Actor, DAWN, DAY, MORN, NIGHT2, NIGHTFALL, P, P2, R, age, bg, enter, fade, field, figure, herd, later, look, memphis, moonTo, onUpdate, people, plant, play, presence, rig, say, setMood, sunTo, tally, title, toMarker, tween, tweenEnv, until, wait } from './kit.js';
import { PALACE_DUSK, PALACE_MORNING, PALACE_NIGHT, courtroom, humbleRoom } from './egypt.js';
import { faceEveryone, israelites, portraitScale, showName, skyHeight, tremble, walkTo } from './troupe.js';
import { giveStaff } from './signs.js';
import { darkness, locusts } from './plagues.js';

const HAZY_DAY = { ...DAY, top: '#7ca0b8', mid: '#e4d0a4', bot: '#fce0b0', fog: '#e0cc9c' };
const vision = (list, centre, height, colour = '#ffe2a0') => { const scale = portraitScale(), shapes = list.map(([art, offset, size = 1]) => figure(art, centre + offset * scale, height, -2.9, { k: size * (scale + 0.12), color: colour })); shapes.show = (gap = 0.14) => shapes.forEach((shape, index) => later(index * gap, () => bg(shape.form(0.8)))); shapes.hide = (seconds = 1.2) => shapes.forEach(shape => bg(shape.fade(seconds))); return shapes; };
// 冰雹以後剩下的田：樹還有葉子，麥子還小
function survivingFields(environment = {}) {
  field({ ...HAZY_DAY, ...environment }, { x0: -34, w: 110, hill: 0.3, n: 420, fl: 0.05, cr: 0.3, sun: [-0.18, 0.3] }); plant([[-9, -5.4, 'palm'], [36, -5.4, 'palm']]);
  const trees = [[4, 'fig'], [16.6, 'olive'], [24, 'fig']].map(([x, kind]) => new Actor(`tree:${kind}:1`, x, -4.6, { sway: 0.05, scale: 0.9 })), crops = [6.8, 7.9, 9, 12.4, 13.5, 14.6, 19, 20.1, 21.2].map((x, index) => new Actor('sprout:' + (1 + index % 2), x, -2.4 - (index % 2) * 0.6, { scale: 1.2, sway: 0.06 })); return { trees, crops };
}

// ═════════ 一　到幾時呢 ═════════
async function howLong() {
  { field({ ...NIGHT2, stars: 1.1 }, { x0: -34, w: 96, hill: 0.4, n: 500, fl: 0.1, cr: 0, sun: null }); setMood('light'); plant([[-8, -5.4, 'fig'], [21, -5.6, 'olive'], [-14, 5.8, 'bush:2']]); [[2.4, 2], [24, 4]].forEach(([x, kind]) => new Actor('house:' + kind, x, -5, { scale: 0.92 })); const [aaron, moses] = people([['aaron', 10.8, -1, 'sky'], ['moses', 9.6, -1.2, 'dim']], { sp: 2.2 }), light = presence(13, -3, 0.5, 9); faceEveryone([aaron, moses], 'side'); bg(light.to(0.6, 0.1));
    enter(1, 1.9, -6, 24, 3.4); await title(1); let told = false; bg(say(1, { hold: 0.6, hooks: { 0: () => { play('light'); bg(light.to(1.3, 1.6)); }, 1: () => play('step'), 5: () => play('chime') } }).then(() => told = true)); await toMarker(6.6, 1.9, '走到摩西身邊', { color: '#ffe2a0' }); await until(() => told); look(11.4, [6, 9.8, 8.2], { turn: 'side', up: [3.7, 3.2] });
    const generations = vision([['human:elder:side:dim', -2.4, 1], ['human:man:side:ochre', -0.4, 1], ['human:boy:side:sky', 1.4, 0.7], ['human:boy:side:moss', 2.6, 0.56]], 11.4, skyHeight(6, 4.6)); await say(2, { hold: 1.4, hooks: { 2: () => play('chime'), 4: () => play('chime'), 5: () => { bg(generations[0].form(0.7)); bg(generations[1].form(0.7)); bg(generations[2].form(0.7)); }, 6: () => bg(generations[3].form(0.7)), 8: () => { bg(light.to(2, 1.2)); play('light'); play('harp'); } } }); await fade(1, 1.4); }
  const { palace, pharaoh, officials, moses, aaron } = courtroom({ ...PALACE_DUSK }), both = [aaron, moses]; setMood('hold'); enter(7.4, 1.8, -5, 30, 3.6); look(12.8, [6, 9.6, 7.6], { d: 0.1, turn: 'side' }); await fade(0, 1.4);
  await say(3, { hold: 0.8, hooks: { 0: () => play('step'), 3: () => play('light'), 5: () => { bg(tween(1.6, t => palace.lit.k = 1 + 0.35 * t)); play('low'); }, 6: () => pharaoh.face('glum', true), 7: () => pharaoh.face('side', true), 8: () => play('harp') } }); await say(4, { hold: 0.6, hooks: { 2: () => play('wind') } });
  await say(5, { hold: 0.7, hooks: { 0: () => play('low'), 3: () => play('breath') } }); await say(6, { hold: 1.4, hooks: { 0: () => faceEveryone(officials, 'down'), 3: () => { play('low'); tremble(officials); }, 9: () => { both.forEach(person => person.face('side', true)); play('step'); }, 10: () => both.forEach((person, index) => bg(walkTo(person, -6 - index * 1.3, person.p.z, true))) } }); await wait(0.8); await fade(1, 1.6);
}

// ═════════ 二　要去的是誰 ═════════
async function whoIsToGo() {
  const { pharaoh, pharaohTag, officials, moses, aaron } = courtroom({ ...PALACE_MORNING }), both = [aaron, moses]; setMood('hold'); both.forEach((person, index) => { person.p.x = -9 - index * 1.3; }); pharaoh.face('side');
  enter(0, 1.8, -6, 30, 3.6); await title(2); await toMarker(P2() ? 8.5 : 5.4, 1.8, '走進宮裡', { color: '#ffd8a0' }); look(14, [6, 9.8, 7.6], { turn: 'side' });
  await say(7, { hold: 1, hooks: { 0: () => { bg(walkTo(officials[0], 17.7, officials[0].p.z, true)); play('step'); }, 1: () => officials[0].face('side', true), 2: () => play('low'), 4: () => play('chime'), 7: () => { faceEveryone(officials, 'glum', true); play('low'); }, 8: () => pharaoh.face('up') } });
  bg(walkTo(aaron, 11.4)); bg(walkTo(moses, 10)); await say(8, { hold: 0.7, hooks: { 0: () => play('step'), 2: () => { pharaoh.face('side', true); showName(pharaohTag); }, 6: () => play('low') } }); await until(() => !moses.to);
  const travellers = vision([['human:elder:side:wool', -4.4], ['human:youth:side:moss', -3.3], ['human:boy:side:sky', -2.3, 0.7], ['human:girl:side:rose', -1.4, 0.7], ['beast:sheep', -0.1, 0.8], ['beast:goat', 1.2, 0.8], ['beast:ox', 3, 0.9]].map(([art, offset, size]) => [art, offset * 0.95, size]), 14, skyHeight(5.8, 4.4)); const show = (...indexes) => indexes.forEach((index, order) => later(order * 0.15, () => bg(travellers[index].form(0.7))));
  await say(9, { hold: 1.2, hooks: { 1: () => play('chime'), 2: () => show(0, 1), 3: () => show(2, 3), 4: () => { show(4, 5, 6); play('sheep'); }, 7: () => { play('harp'); travellers.forEach(shape => bg(shape.to(1.15, 1))); } } });
  await say(10, { hold: 0.8, hooks: { 0: () => { pharaoh.face('up'); play('thud'); }, 5: () => { pharaoh.face('side', true); play('clang'); }, 6: () => { play('low'); travellers.slice(2).forEach(shape => bg(shape.fade(1.2))); } } });
  await say(11, { hold: 1.6, hooks: { 0: () => play('thud'), 1: () => { pharaoh.face('side', true); play('low'); }, 4: () => { travellers.slice(0, 2).forEach(shape => bg(shape.fade(0.8))); officials.forEach((person, index) => bg(walkTo(person, 13.4 + index * 1.2, person.p.z, true))); play('clang'); }, 5: () => play('step'), 6: () => both.forEach((person, index) => bg(walkTo(person, -6 - index * 1.4, person.p.z, true))) } }); await wait(0.8); await fade(1, 1.6);
}

// ═════════ 三　東風 ═════════
async function eastWind() {
  const { trees, crops } = survivingFields({ top: '#7c98ac', mid: '#d8c49c' }); setMood('dust'); const cloud = locusts({ wind: -3.6 }), moses = giveStaff(people([['moses', 9.6, -1.2, 'dim']], { sp: 2 })[0]), light = presence(10.4, -3.6, 0.4, 8); moses.face('side'); bg(light.to(0.7, 0.1));
  enter(1, 1.9, -6, 30, 3.4); await title(3); let told = false; bg(say(12, { hold: 0.7, hooks: { 0: () => { play('light'); bg(light.to(1.1, 1.2)); }, 1: () => play('step'), 4: () => play('low') } }).then(() => told = true)); await toMarker(6.4, 1.9, '走到摩西身邊', { color: '#ffe2a0' }); await until(() => told); bg(light.to(0, 1.4)); look(12, [6, 9.8, 8], { turn: 'side' });
  // 一晝一夜的東風：從右邊（東）往左邊（西）颳
  let blowing = true; onUpdate(dt => { if (blowing && R() < dt * 30) P().emit({ x: rig.x + 12, y: 1 + R() * 6, z: -6 + R() * 8, vx: -9 - R() * 4, vy: (R() - 0.5) * 0.6, life: 2.6, size: 0.05, color: '#f0dcb4', bright: 0.8, sw: 0.4 }); });
  const NIGHTFALL = { top: '#101838', mid: '#38304c', bot: '#6c4c54', fog: '#44384c', hemiI: 0.8, keyI: 0.7, stars: 1 }, DAWN = { ...MORN, hemiI: 1.15, keyI: 1.4, stars: 0 };
  await say(13, { hold: 1.2, hooks: { 0: () => { moses.staff.dy = 0.7; play('breath'); }, 1: () => { bg(tweenEnv(NIGHTFALL, 2.4)); bg(sunTo(-0.5, -0.1, 1.6, 0)); bg(moonTo(0.16, 0.22, 2, 1)); play('wind'); moses.staff.dy = 0; }, 2: () => { play('wind'); trees.forEach(tree => { bg(tween(4, t => { tree.mesh.rotation.z = Math.sin(t * 16) * 0.04 + 0.05; })); }); }, 4: () => { bg(tweenEnv(DAWN, 2)); bg(moonTo(0.6, -0.15, 1.4, 1)); bg(sunTo(0.2, 0.09, 1.8, 1)); play('chime'); }, 5: () => { bg(cloud.to(0.5, 2.4)); play('low'); } } }); blowing = false;
  await say(14, { hold: 1, hooks: { 0: () => { bg(cloud.to(1, 2)); cloud.land(); play('rumble'); }, 3: () => play('low'), 5: () => play('breath') } }); setMood('grief');
  await say(15, { hold: 2.2, hooks: { 0: () => { bg(tweenEnv({ top: '#3c3424', mid: '#5c4c30', bot: '#7c6840', fog: '#54482c', hemiI: 0.72, keyI: 0.6 }, 3)); bg(sunTo(0.2, 0.12, 2.4, 0)); }, 2: () => play('low'), 3: () => crops.forEach((crop, index) => later(index * 0.2, () => { bg(tween(0.8, t => { crop.u.uBirth.value = Math.max(0.001, 1 - t); }).then(() => crop.remove())); })), 6: () => trees.forEach((tree, index) => later(index * 0.6, () => { tree.setArt('bare:1'); play('crack'); })), 8: () => play('low'), 10: () => play('breath') } }); await fade(1, 1.8);
}

// ═════════ 四　西風 ═════════
async function westWind() {
  { const { pharaoh, moses, aaron } = courtroom({ ...PALACE_NIGHT, hemiI: 0.8 }); setMood('hold'); const cloud = locusts({ wind: 1.2, width: 26 }); cloud.land(); pharaoh.face('up'); enter(0, 1.8, -6, 30, 3.6); await title(4); await toMarker(5.8, 1.8, '跟著摩西和亞倫進宮', { color: '#ffd8a0' }); look(12.8, [6, 9.6, 7.6], { turn: 'side' });
    await say(16, { hold: 0.8, hooks: { 0: () => { pharaoh.face('side', true); play('step'); }, 2: () => { pharaoh.face('bow', true); play('low'); }, 4: () => play('breath') } }); await say(17, { hold: 1, hooks: { 0: () => pharaoh.face('up'), 2: () => play('chime'), 6: () => { pharaoh.face('glum', true); play('low'); } } }); faceEveryone([aaron, moses], 'side', true); await fade(1, 1.4); }
  const { trees, crops } = survivingFields({ top: '#3c3424', mid: '#5c4c30', bot: '#7c6840', fog: '#54482c', hemiI: 0.72, keyI: 0.6 }); trees.forEach(tree => tree.setArt('bare:1')); crops.forEach(crop => crop.remove()); setMood('grief'); const cloud = locusts({ wind: -1.6 }), moses = people([['moses', 3.4, -1.2, 'dim']], { sp: 2.6 })[0], light = presence(11, -3, 0.44, 8); bg(cloud.to(0.9, 0.1)); bg(sunTo(-0.18, 0.2, 0.05, 0)); cloud.land(); bg(walkTo(moses, 9.8));
  enter(5.7, 1.9, -6, 30, 3.4); look(11, [6, 9.8, 8], { d: 0.1, turn: 'side' }); await fade(0, 1.4); await until(() => !moses.to); await say(18, { hold: 1, hooks: { 0: () => play('step'), 1: () => { moses.face('pray'); bg(light.to(1.3, 1.6)); play('light'); } } });
  let blowing = true; onUpdate(dt => { if (blowing) for (let n = 0; n < 2; n++) if (R() < dt * 40) P().emit({ x: rig.x - 12, y: 1 + R() * 7, z: -6 + R() * 8, vx: 13 + R() * 6, vy: (R() - 0.5) * 0.8, life: 2.2, size: 0.05, color: '#e8f0f4', bright: 0.9, sw: 0.4 }); });
  // 西風從左邊（西）颳來，把蝗蟲往右邊（東）颳進紅海
  await say(19, { hold: 1.6, hooks: { 0: () => { play('wind'); cloud.wind = 9; }, 1: () => play('wind'), 2: () => { cloud.lift(1); play('rise'); }, 3: () => { bg(cloud.to(0, 2.6)); play('splash'); }, 4: () => { bg(tweenEnv({ ...HAZY_DAY, hemiI: 1.15, keyI: 1.5 }, 3)); bg(sunTo(-0.18, 0.2, 2.4, 1)); }, 5: () => { play('bird'); moses.face('up'); } } }); blowing = false; bg(light.to(0, 2));
  const pharaoh = people([['pharaoh', 24, -1.6, 'royal']], { sp: 2.2 })[0]; bg(rig.target.pan(13.4, 2)); bg(walkTo(pharaoh, 17, -1.6, true)); await until(() => !pharaoh.to); await say(20, { hold: 2, hooks: { 1: () => { pharaoh.face('up'); play('thud'); }, 2: () => { pharaoh.face('side'); play('low'); } } }); await fade(1, 1.6);
}

// ═════════ 五　黑暗 ═════════
async function darknessToBeFelt() {
  { memphis({ ...HAZY_DAY }); setMood('dust'); const moses = giveStaff(people([['moses', 9.4, -1.2, 'dim']], { sp: 2 })[0]), light = presence(10.2, -3.6, 0.4, 8), townsfolk = people([['egypt', 14.4, -1.5, 'linen'], ['egyptw', 16, -1.1, 'linen'], ['egypt', 18.4, -1.7, 'linen']], { sp: 1.8 }); moses.face('side'); bg(light.to(0.7, 0.1));
    enter(1, 1.9, -6, 30, 3.4); await title(5); let told = false; bg(say(21, { hold: 0.8, hooks: { 0: () => { play('light'); bg(light.to(1.1, 1.2)); }, 1: () => play('step'), 3: () => play('low') } }).then(() => told = true)); await toMarker(6, 1.9, '走到摩西身邊', { color: '#ffe2a0' }); await until(() => told); bg(light.to(0, 1.2)); look(12.4, [6, 9.6, 7.8], { turn: 'side' });
    await say(22, { hold: 1.4, hooks: { 0: () => { moses.staff.dy = 0.7; play('breath'); }, 1: () => { bg(tweenEnv(darkness, 3.4)); bg(sunTo(-0.18, 0.2, 2, 0)); play('rumble'); setMood('void'); }, 2: () => { faceEveryone(townsfolk, 'glum'); play('low'); } } });
    const litHomes = vision([['house:4', -3, 0.42], ['human:woman:down:rose', -1.5, 0.8], ['lamp:lit', -0.5, 0.9], ['human:man:down:ochre', 0.4, 0.8], ['human:girl:down:sun', 1.3, 0.6], ['house:2', 3, 0.42]], 12.4, skyHeight(6, 4.6), '#ffd890');
    await say(23, { hold: 1.6, hooks: { 0: () => bg(tally('', 1, 3, '天', 3)), 1: () => play('breath'), 2: () => { faceEveryone(townsfolk, 'bow'); play('low'); }, 4: () => { age(); litHomes.show(0.1); play('light'); }, 5: () => { litHomes.forEach(shape => bg(shape.to(1.2, 1))); play('harp'); } } }); await fade(1, 1.4); }
  // 以色列人家中都有亮光
  humbleRoom({ hemiI: 0.95, keyI: 0.85 }, { lampsAt: [5, 11, 16] }); setMood('rest'); const family = israelites(7, 6.4, { spacing: 1.35, z: -1.2 }); faceEveryone(family, 'down'); new Actor('meal', 10.6, 0.6, { scale: 1 }); enter(3, 1.8, -5, 22, 3.4); look(10.4, [5.8, 9.4, 7.4], { d: 0.1, turn: 'side' }); await fade(0, 1.6); play('harp'); await wait(3.4); await fade(1, 1.4);
  const { palace, pharaoh, moses, officials } = courtroom({ hemiI: 0.34, keyI: 0.2, top: '#08080c', mid: '#0c0c12', bot: '#14141a', fog: '#0a0a0e' }); setMood('hold'); palace.lit.k = 0.8; enter(7.4, 1.8, -5, 30, 3.6); look(12.8, [6, 9.6, 7.6], { d: 0.1, turn: 'side' }); await fade(0, 1.4);
  await say(24, { hold: 0.8, hooks: { 0: () => { pharaoh.face('side', true); play('low'); }, 2: () => play('clang'), 4: () => play('chime') } }); await say(25, { hold: 0.8, hooks: { 0: () => moses.face('side'), 5: () => { play('light'); play('harp'); } } });
  const herd = vision([['beast:ox', -3, 0.9], ['beast:sheep', -0.9, 0.85], ['beast:goat', 0.7, 0.85], ['beast:donkey', 2.6, 0.9]], 12.8, skyHeight(5.8, 4.4)); await say(26, { hold: 1, hooks: { 0: () => herd.show(), 2: () => { play('thud'); herd.forEach(shape => bg(shape.to(1.15, 0.8))); }, 5: () => play('harp'), 9: () => play('chime') } }); herd.hide();
  await say(27, { hold: 0.8, hooks: { 1: () => { pharaoh.face('up'); play('thud'); }, 2: () => pharaoh.face('side', true) } }); await say(28, { hold: 0.9, hooks: { 1: () => { play('clang'); tremble(officials); }, 3: () => { play('thud'); bg(tween(1.4, t => palace.lit.k = 0.8 - 0.3 * t)); }, 5: () => play('low') } });
  await say(29, { hold: 2.2, hooks: { 0: () => moses.face('side'), 1: () => play('chime'), 2: () => { moses.face('up'); play('low'); }, 3: () => { bg(walkTo(moses, -6, moses.p.z, true)); play('step'); } } }); await wait(1); await fade(1, 1.8);
}

export const SCENES = [howLong, whoIsToGo, eastWind, westWind, darknessToBeFelt];
