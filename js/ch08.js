// 出埃及記第八章：五幕。青蛙 → 明天 → 塵土 → 歌珊地 → 不要走得很遠
import { Actor, Beast, DAY, MORN, age, bg, dustUp, enter, fade, field, figure, glint, later, look, memphis, people, petals, plant, play, presence, rig, ripple, say, setMood, tally, title, toMarker, tween, until, wait } from './kit.js';
import { GREEN_DAY, PALACE_DUSK, PALACE_NIGHT, courtroom, nileBank } from './egypt.js';
import { faceEveryone, israelites, nameTag, portraitScale, showName, skyHeight, tremble, walkTo } from './troupe.js';
import { giveStaff } from './signs.js';
import { frogs, insects } from './plagues.js';

const HAZY_DAY = { ...DAY, top: '#7ca0b8', mid: '#e4d0a4', bot: '#fce0b0', fog: '#e0cc9c' };
// 亞倫拿著杖，摩西在他旁邊
const brothersAt = (x, z = -1.4) => { const [aaron, moses] = people([['aaron', x + 1.2, z, 'sky'], ['moses', x, z - 0.2, 'dim']], { sp: 2.4 }); giveStaff(aaron); faceEveryone([aaron, moses], 'side'); return { aaron, moses, both: [aaron, moses] }; };
const raiseStaff = async aaron => { play('breath'); aaron.staff.dy = 0.7; await wait(0.5); return tween(0.5, t => aaron.staff.dy = 0.7 - 0.7 * t); };

// ═════════ 一　青蛙 ═════════
async function frogsComeUp() {
  nileBank({ ...GREEN_DAY }, { sun: [0.2, 0.26] }); setMood('sea'); plant([[-9, -2.8, 'palm'], [26, -2.6, 'palm'], [-14, 5.8, 'bush:2']]); const { aaron, both } = brothersAt(8.6), light = presence(9.4, -3.6, 0.44, 8), army = frogs(46, 0, 24, { z: -0.4, depth: 3.6 }), scale = portraitScale(), low = skyHeight(5.9, 4.5); bg(light.to(0.8, 0.1));
  enter(1, 1.6, -6, 28, 3.4); await title(1); let told = false; bg((async () => { await say(1, { hold: 0.5, hooks: { 0: () => play('light'), 1: () => play('step') } }); told = true; })()); await toMarker(5.6, 1.6, '走到摩西和亞倫身邊', { color: '#ffe2a0' }); await until(() => told); look(11.4, [6, 9.8, 8], { turn: 'side' });
  await say(2, { hold: 0.5, hooks: { 1: () => play('pop'), 2: () => play('low') } });
  const places = [['throne', -3, 0.5], ['bed', -0.9, 0.6], ['house:2', 1.4, 0.3], ['oven', 3.4, 0.7]].map(([art, offset, size]) => figure(art, 11.4 + offset * scale, low, -3.2, { k: size * (scale + 0.12), color: '#ffe2a0' }));
  await say(3, { hold: 0.5, hooks: { 1: () => play('pop'), 2: () => bg(places[0].form(0.6)), 4: () => bg(places[1].form(0.6)), 5: () => bg(places[2].form(0.6)), 6: () => play('pop'), 7: () => bg(places[3].form(0.6)) } }); await say(4, { hold: 0.8, hooks: { 0: () => play('low'), 1: () => places.forEach(place => bg(place.fade(1.2))) } });
  await say(5, { hold: 0.8, hooks: { 0: () => { play('light'); bg(light.to(1.3, 1.2)); }, 2: () => { aaron.face('up'); play('step'); }, 6: () => play('pop') } }); bg(light.to(0, 1.6));
  await say(6, { hold: 1.4, hooks: { 0: () => bg(raiseStaff(aaron)), 1: () => { play('bigsplash'); [6, 11, 15].forEach((x, index) => later(index * 0.2, () => ripple(x, -6.4, 2))); }, 2: () => army.appear(3), 3: () => { play('pop'); tremble(both); faceEveryone(both, 'down'); } } });
  const sorcerers = people([['sage', 25, -1.2, 'linen'], ['sageb', 26.2, -1.7, 'linen']], { sp: 3 }); sorcerers.forEach((person, index) => { giveStaff(person); bg(walkTo(person, 15.4 + index * 1.2, -1.6, true)); });
  await say(7, { hold: 1.8, hooks: { 0: () => play('step'), 1: () => sorcerers.forEach(person => { person.staff.dy = 0.6; }), 2: () => { play('low'); sorcerers.forEach(person => { person.staff.dy = 0; }); }, 3: () => frogs(14, 12, 25, { z: 0.8, depth: 1.4 }).appear(1.4) } }); await fade(1, 1.6);
}

// ═════════ 二　明天 ═════════
async function tomorrow() {
  { const { palace, pharaoh, officials, moses } = courtroom({ hemiI: 0.95, keyI: 0.9 }); setMood('hold'); const army = frogs(26, 0, 26, { z: 0.6, depth: 3.4 }); army.appear(0.2); tremble(officials);
    enter(0, 1.8, -6, 30, 3.6); await title(2); await toMarker(5.8, 1.8, '跟著摩西和亞倫進宮', { color: '#ffd8a0' }); look(12.8, [6, 9.6, 7.6], { turn: 'side' });
    await say(8, { hold: 0.6, hooks: { 0: () => play('step'), 1: () => { pharaoh.face('up'); play('breath'); }, 3: () => { play('pop'); tremble([pharaoh]); }, 5: () => pharaoh.face('side', true) } }); await say(9, { hold: 0.8, hooks: { 1: () => { moses.face('side'); play('chime'); }, 3: () => faceEveryone(officials, 'glum', true), 5: () => play('pop'), 7: () => play('splash') } });
    await say(10, { hold: 1.4, hooks: { 0: () => pharaoh.face('down'), 1: () => { showName(nameTag(pharaoh, '明天', 2.7), 2.4); play('clang'); }, 3: () => play('chime'), 5: () => { bg(tween(2, t => palace.lit.k = 1 + 0.35 * t)); play('light'); }, 6: () => play('harp') } }); await say(11, { hold: 1, hooks: { 0: () => play('pop'), 4: () => play('splash') } }); await fade(1, 1.4); }
  memphis({ ...HAZY_DAY }); setMood('dust'); const { both, moses } = brothersAt(19.4, -1.2), army = frogs(40, 0, 27, { z: 0.8, depth: 3.4 }), light = presence(12.4, -3, 0.4, 8); army.appear(0.1); both.forEach((person, index) => bg(walkTo(person, 11.8 - index * 1.2, person.p.z, true)));
  enter(5, 1.9, -5, 30, 3.6); look(12.2, [6, 9.6, 7.8], { d: 0.1, turn: 'side' }); await fade(0, 1.4); await until(() => !both[1].to); await say(12, { hold: 0.8, hooks: { 0: () => play('step'), 2: () => { faceEveryone(both, 'pray'); }, 3: () => { moses.face('pray'); play('breath'); }, 4: () => { bg(light.to(0.9, 2)); play('light'); } } });
  await say(13, { hold: 1, hooks: { 1: () => bg(light.to(1.4, 1)), 2: () => { army.die(); play('low'); }, 4: () => play('breath') } }); const sweepers = people([['egypt', 5, -1.6, 'linen'], ['egyptw', 21, -1.8, 'linen'], ['egypt', 23, -1.2, 'linen']], { sp: 2.2 }); bg(light.to(0, 2)); faceEveryone(sweepers, 'glum');
  await say(14, { hold: 1.2, hooks: { 0: () => { army.heap([7.6, 13.2, 18.4], 2.2); play('step'); bg(walkTo(sweepers[0], 6)); bg(walkTo(sweepers[1], 15, sweepers[1].p.z, true)); bg(walkTo(sweepers[2], 20, sweepers[2].p.z, true)); }, 2: () => { [7.6, 13.2, 18.4].forEach(x => dustUp(x, 0.4, 14)); play('low'); faceEveryone(sweepers, 'glum'); } } });
  const pharaoh = people([['pharaoh', 26, -2, 'royal']], { sp: 1.6 })[0]; pharaoh.face('side', true); bg(rig.target.pan(17.4, 2.4)); bg(walkTo(pharaoh, 21.6, -1.8, true)); await say(15, { hold: 1.8, hooks: { 1: () => { pharaoh.face('up'); play('thud'); }, 2: () => pharaoh.face('side', false), 3: () => play('low') } }); await fade(1, 1.6);
}

// ═════════ 三　塵土 ═════════
async function dustOfTheEarth() {
  memphis({ ...HAZY_DAY, top: '#8c94a0', mid: '#dcc090', bot: '#f4d098', fog: '#d8bc88' }); setMood('dust'); const { aaron } = brothersAt(8), light = presence(8.8, -3.4, 0.4, 7), swarm = insects({ colour: '#6c5430', size: 0.045, rate: 150, around: () => [rig.x, 1.5, -0.8, 17, 1.6, 3] }), crowd = people([['egypt', 12.6, -1.4, 'linen'], ['egyptw', 14, -1.8, 'linen'], ['egypt', 20.6, -1.5, 'linen']], { sp: 2 }); new Beast('ox', 16.4, -2.2, { flip: true }); bg(light.to(0.7, 0.1)); faceEveryone(crowd, 'down');
  enter(0, 1.9, -6, 30, 3.6); await title(3); let told = false; bg(say(16, { hold: 0.7, hooks: { 0: () => { play('light'); bg(light.to(1.1, 1.2)); }, 2: () => play('step'), 4: () => play('breath') } }).then(() => told = true)); await toMarker(5, 1.9, '走到亞倫身邊', { color: '#ffe2a0' }); await until(() => told); bg(light.to(0, 1.4)); look(11.6, [6, 9.6, 7.8], { turn: 'side' });
  await say(17, { hold: 1.4, hooks: { 0: () => aaron.face('side'), 1: () => bg(raiseStaff(aaron)), 2: () => { play('thud'); dustUp(10, 1.4, 40); dustUp(12, 0.8, 24); }, 3: () => { bg(swarm.to(0.7, 2)); tremble(crowd); play('breath'); }, 4: () => { play('low'); }, 6: () => { [4, 8, 14, 18].forEach(x => dustUp(x, 0.6, 18)); bg(swarm.to(1, 2)); }, 7: () => { tremble(crowd); faceEveryone(crowd, 'glum'); } } });
  const sorcerers = people([['sage', 26, -1.1, 'linen'], ['sageb', 27.2, -1.5, 'linen']], { sp: 3.2 }); sorcerers.forEach((person, index) => { giveStaff(person); bg(walkTo(person, 15.2 + index * 1.2, person.p.z, true)); });
  await say(18, { hold: 1.2, hooks: { 0: () => play('step'), 2: () => { sorcerers.forEach(person => { person.staff.dy = 0.6; }); dustUp(14.6, 0.8, 16); play('breath'); }, 3: () => { sorcerers.forEach(person => { person.staff.dy = 0; person.face('glum', true); }); play('low'); }, 5: () => tremble([...crowd, ...sorcerers]) } });
  const pharaoh = people([['pharaoh', 28, -1.8, 'royal']], { sp: 2.4 })[0]; bg(rig.target.pan(14.4, 2)); bg(walkTo(pharaoh, 19, -1.7, true)); await until(() => !pharaoh.to); await say(19, { hold: 2, hooks: { 0: () => faceEveryone(sorcerers, 'side'), 1: () => play('step'), 2: () => { play('light'); play('harp'); glint(16, 4, -1, '#ffe2a0', 20); }, 3: () => { pharaoh.face('up'); play('thud'); }, 4: () => { pharaoh.face('side'); play('low'); } } }); await fade(1, 1.6);
}

// ═════════ 四　歌珊地 ═════════
async function landOfGoshen() {
  { nileBank({ ...GREEN_DAY, ...MORN }, { sun: [0.24, 0.09] }); setMood('light'); plant([[-9, -2.8, 'palm'], [26, -2.6, 'palm']]); const moses = giveStaff(people([['moses', 9.4, -1.3, 'dim']], { sp: 2 })[0]), pharaoh = people([['pharaoh', 26, -1.6, 'royal']], { sp: 2 })[0], light = presence(10.2, -3.6, 0.44, 8), scale = portraitScale(), low = skyHeight(6, 4.6); moses.face('side'); bg(light.to(0.8, 0.1));
    enter(1, 1.6, -6, 28, 3.4); await title(4); let told = false; bg((async () => { await say(20, { hold: 0.6, hooks: { 0: () => play('light'), 2: () => bg(walkTo(pharaoh, 16.4, -1.6, true)), 5: () => play('harp') } }); told = true; })()); await toMarker(6, 1.6, '走到水邊', { color: '#ffe2a0' }); await until(() => told); look(12, [6, 9.8, 8], { turn: 'side' });
    await say(21, { hold: 0.7, hooks: { 1: () => play('low'), 4: () => play('breath'), 7: () => { pharaoh.face('down'); play('low'); } } });
    const goshen = [['house:4', -3.2, 0.5], ['human:woman:down:rose', -1.9, 0.8], ['human:man:down:ochre', -0.9, 0.8], ['human:boy:down:sky', 0, 0.6], ['beast:sheep', 1.3, 0.8], ['tree:olive:2', 3, 0.5]].map(([art, offset, size]) => figure(art, 12 + offset * scale, low, -3.2, { k: size * (scale + 0.14), color: '#ffe9b0' }));
    await say(22, { hold: 0.8, hooks: { 1: () => play('chime'), 2: () => goshen.forEach((shape, index) => later(index * 0.12, () => bg(shape.form(0.8)))), 6: () => { play('light'); bg(light.to(1.5, 1.2)); play('harp'); } } }); await say(23, { hold: 1.2, hooks: { 0: () => goshen.forEach(shape => bg(shape.to(1.15, 1))), 3: () => { play('star'); goshen.forEach(shape => bg(shape.fade(2))); } } }); await fade(1, 1.4); }
  // 法老的宮裡滿了蒼蠅
  { const { pharaoh, officials } = courtroom({ ...PALACE_NIGHT, hemiI: 0.8 }), swarm = insects({ rate: 260, around: () => [rig.x, 2.6, -1, 18, 4, 3] }); setMood('hold'); enter(7, 1.8, -5, 28, 3.6); look(14, [6, 9.6, 7.6], { d: 0.1, turn: 'side' }); bg(swarm.to(1, 2)); await fade(0, 1.2);
    await say(24, { hold: 1.4, hooks: { 0: () => play('low'), 1: () => play('breath'), 2: () => { pharaoh.face('glum', true); tremble([pharaoh]); }, 3: () => { tremble(officials); faceEveryone(officials, 'glum', true); }, 5: () => play('low') } }); await fade(1, 1.2); }
  // 歌珊地：沒有成群的蒼蠅
  field({ ...GREEN_DAY }, { x0: -34, w: 96, hill: 0.4, n: 700, fl: 0.6, cr: 0.1, sun: [-0.2, 0.26] }); setMood('rest'); plant([[-8, -5.4, 'fig'], [22, -5.6, 'olive'], [28, -5.2, 'palm']]); [[3, 2], [15.4, 4]].forEach(([x, kind]) => new Actor('house:' + kind, x, -5, { scale: 0.94 })); const crowd = israelites(8, 6.4, { spacing: 1.3, z: -1.2 }); [9.6, 12.8, 17].forEach((x, index) => new Beast('sheep', x, 0.6, { flip: index % 2 === 0 })); faceEveryone(crowd, 'down');
  enter(3.4, 1.9, -5, 26, 3.6); look(10.4, [6, 9.8, 8], { d: 0.1, turn: 'side' }); await fade(0, 1.4); play('bird'); petals(16, 10.4, 12, ['#f0b8c8', '#fff6d8']); await wait(3.6); await fade(1, 1.4);
}

// ═════════ 五　不要走得很遠 ═════════
async function notVeryFar() {
  { const { pharaoh, moses, aaron } = courtroom({ ...PALACE_DUSK }), swarm = insects({ rate: 200, around: () => [rig.x, 2.8, -1, 18, 3.6, 3] }), scale = portraitScale(), low = skyHeight(5.8, 4.4); setMood('hold'); bg(swarm.to(0.8, 0.1));
    enter(0, 1.8, -6, 30, 3.6); await title(5); await toMarker(5.8, 1.8, '跟著摩西和亞倫進宮', { color: '#ffd8a0' }); look(12.8, [6, 9.6, 7.6], { turn: 'side' }); await say(25, { hold: 0.7, hooks: { 0: () => play('step'), 1: () => { pharaoh.face('down'); play('clang'); }, 2: () => pharaoh.face('side', true) } });
    await say(26, { hold: 0.7, hooks: { 0: () => moses.face('side'), 1: () => play('low'), 4: () => play('breath'), 7: () => aaron.face('down'), 9: () => { play('thud'); tremble([moses, aaron]); }, 10: () => aaron.face('side') } });
    const road = [['human:moses:side:dim', -3], ['human:aaron:side:sky', -1.9], ['human:man:side:ochre', -0.8], ['human:woman:side:rose', 0.2], ['beast:sheep', 1.5], ['beast:ox', 3]].map(([art, offset]) => figure(art, 12.8 + offset * scale, low, -2.8, { k: 0.85 * (scale + 0.12) })); await say(27, { hold: 0.7, hooks: { 0: () => { road.forEach((shape, index) => later(index * 0.1, () => bg(shape.form(0.7)))); play('step'); }, 1: () => bg(tally('走', 0, 3, '天的路程', 1.4)), 3: () => { age(); play('chime'); } } }); road.forEach(shape => bg(shape.fade(1.4)));
    await say(28, { hold: 0.8, hooks: { 1: () => pharaoh.face('up'), 4: () => { pharaoh.face('side', true); play('low'); }, 5: () => play('breath') } }); await say(29, { hold: 1, hooks: { 1: () => play('step'), 3: () => play('chime'), 6: () => { moses.face('up'); play('low'); }, 8: () => moses.face('side') } }); await fade(1, 1.4); }
  memphis({ ...HAZY_DAY }); setMood('dust'); const moses = people([['moses', 18.4, -1.2, 'dim']], { sp: 2.4 })[0], light = presence(12.4, -3, 0.4, 8), swarm = insects({ rate: 260, around: () => [rig.x, 2.8, -1, 20, 4, 3] }); bg(swarm.to(1, 0.1)); bg(walkTo(moses, 11.8, -1.2, true));
  enter(5, 1.9, -5, 30, 3.6); look(12.4, [6, 9.6, 7.8], { d: 0.1, turn: 'side' }); await fade(0, 1.4); await until(() => !moses.to); await say(30, { hold: 1, hooks: { 0: () => play('step'), 1: () => { moses.face('pray'); bg(light.to(1, 2)); play('light'); } } });
  await say(31, { hold: 1.2, hooks: { 0: () => bg(light.to(1.5, 1)), 2: () => { bg(swarm.to(0, 3)); play('breath'); }, 6: () => { play('bird'); moses.face('up'); } } }); bg(light.to(0, 2)); const pharaoh = people([['pharaoh', 27, -2, 'royal']], { sp: 1.8 })[0]; pharaoh.face('side', true); bg(rig.target.pan(16.4, 2.4)); bg(walkTo(pharaoh, 21.4, -1.8, true));
  await until(() => !pharaoh.to); await say(32, { hold: 2.2, hooks: { 1: () => { pharaoh.face('up'); play('thud'); }, 2: () => { pharaoh.face('side'); play('low'); moses.face('bow'); } } }); await fade(1, 1.8);
}

export const SCENES = [frogsComeUp, tomorrow, dustOfTheEarth, landOfGoshen, notVeryFar];
