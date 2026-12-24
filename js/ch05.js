// 出埃及記第五章：四幕。容我的百姓去 → 不給你們草 → 你們是懶惰的 → 主啊
import { Actor, DUSK2, NIGHT2, NILE, R, bg, enter, fade, field, figure, fly, gather, later, look, me, memphis, people, plant, play, presence, release, say, setMood, sunTo, title, toMarker, tween, tweenEnv, until, wait } from './kit.js';
import { PALACE_DUSK, WORK_DAY, buildingSite, courtroom, labourers, overseers } from './egypt.js';
import { faceEveryone, israelites, nameTag, portraitScale, showName, skyHeight, tremble, walkEveryone, walkTo, weep } from './troupe.js';

// ═════════ 一　容我的百姓去 ═════════
async function letMyPeopleGo() {
  const { palace, pharaoh, pharaohTag, moses, aaron, mosesTag, aaronTag } = courtroom({ hemiI: 1, keyI: 1 }); setMood('hold');
  enter(1, 1.8, -6, 30, 3.8); await title(1); await toMarker(6.4, 1.8, '跟著摩西和亞倫進宮', { color: '#ffd8a0' }); look(13, [5.8, 9.4, 7.6], { turn: 'side' }); const scale = portraitScale(), low = skyHeight(5.8, 4.4);
  await say(1, { hold: 1.2, hooks: { 0: () => { showName(mosesTag); showName(aaronTag); }, 1: () => play('breath'), 4: () => { play('light'); aaron.face('up'); later(1, () => aaron.face('side')); }, 5: () => play('harp') } });
  await say(2, { hold: 1.2, hooks: { 0: () => { showName(pharaohTag); pharaoh.face('up'); play('low'); }, 1: () => pharaoh.face('side', true), 3: () => play('clang'), 4: () => { bg(tween(2, t => palace.lit.k = 1 - 0.35 * t)); play('low'); }, 5: () => pharaoh.face('down') } });
  const road = [['human:elder:side:wool', -3], ['human:man:side:ochre', -1.6], ['human:woman:side:rose', -0.2], ['beast:sheep', 1.4], ['beast:goat', 2.8]].map(([art, offset]) => figure(art, 12 + offset * scale, low, -2.8, { k: 0.9 * (scale + 0.12) }));
  await say(3, { hold: 1, hooks: { 1: () => { moses.face('side'); play('chime'); }, 3: () => road.forEach((shape, index) => later(index * 0.15, () => bg(shape.form(0.8)))), 5: () => { play('step'); road.forEach(shape => bg(tween(5, t => { shape.shape.p.x += 0.004; }, t => t))); }, 8: () => { play('low'); road.forEach(shape => bg(shape.to(0.4, 1))); } } }); road.forEach(shape => bg(shape.fade(1)));
  await say(4, { hold: 1, hooks: { 0: () => { pharaoh.face('side', true); play('thud'); }, 2: () => play('clang'), 4: () => { moses.face('glum'); aaron.face('glum'); } } });
  await say(5, { hold: 1.6, hooks: { 1: () => pharaoh.face('up'), 3: () => play('low'), 5: () => { pharaoh.face('side', true); play('thud'); } } }); await fade(1, 1.6);
}

// ═════════ 二　不給你們草 ═════════
async function noStraw() {
  buildingSite({ ...WORK_DAY }, { stage: 3 }); setMood('dust'); const masters = overseers([12.4, 14], true), people1 = israelites(9, 2.6, { spacing: 1.05, z: -1, spread: 1, adultsOnly: true }), workers = labourers(5, 16.6, { spacing: 3 }); faceEveryone(people1, 'side'); const straw = [6.4, 17.6].map(x => new Actor('straw', x, -3.4, { scale: 1.3 }));
  enter(-1.6, 1.9, -7, 34, 3.8); await title(2); await toMarker(5.4, 2, '走到做磚的人中間', { color: '#ffd8a0' }); look(9.6, [6, 9.6, 7.6], { turn: 'side' }); const king = figure('human:pharaoh:side:royal', 11, skyHeight(6, 4.5), -3.2, { k: 1.2 * (portraitScale() + 0.12), color: '#ffd8a0', flip: true });
  await say(6, { hold: 0.6, hooks: { 0: () => bg(king.form(1)), 1: () => { play('low'); masters.forEach(master => master.face('up')); } } });
  await say(7, { hold: 0.6, hooks: { 0: () => play('clang'), 1: () => straw.forEach(pile => { bg(tween(1.4, t => { pile.u.uBirth.value = Math.max(0.001, 1 - t); }).then(() => pile.remove())); }), 2: () => play('breath') } });
  await say(8, { hold: 0.6, hooks: { 2: () => play('thud'), 3: () => play('clang'), 4: () => play('low'), 6: () => play('breath') } }); await say(9, { hold: 1, hooks: { 0: () => play('thud'), 2: () => { bg(king.fade(1.4)); play('low'); } } });
  masters.forEach(master => master.face('side', true)); await say(10, { hold: 0.6, hooks: { 0: () => { play('step'); showName(nameTag(masters[0], '督工的', 2.5), 2.4); }, 3: () => { tremble(people1); play('heart'); faceEveryone(people1, 'glum'); } } });
  await say(11, { hold: 0.8, hooks: { 1: () => play('breath'), 4: () => play('clang') } });
  // 散在遍地撿碎秸
  release(1.4, [6, 9.8, 7.8]); people1.forEach((person, index) => { bg(walkTo(person, -4 + index * 4 + R() * 2, -2 + (index % 3) * 0.7, index % 2 === 0).then(() => { if (index % 2) person.face('glum'); })); }); const stubble = [[13.4, 1.5], [18, 2.2], [22.6, 1.4], [27, 2.1], [30.4, 1.4]].map(([x, z]) => new Actor('straw', x, z, { scale: 0.7 }));
  let scattered = false; bg(say(12, { hold: 1, hooks: { 0: () => play('low'), 1: () => play('step'), 2: () => play('breath') } }).then(() => scattered = true)); bg(tweenEnv({ ...WORK_DAY, top: '#5c5c80', mid: '#d8946c', bot: '#ffb474', fog: '#cc9470', key: '#ffb878' }, 14)); bg(sunTo(-0.18, 0.08, 14, 1));
  await gather(stubble, '撿碎秸當作草', stalk => { bg(fly(stalk, () => [me.p.x, me.p.y + 1.9, me.p.z], 0.5, 0.6).then(() => stalk.remove())); }, 1.3); await until(() => scattered);
  look(26, [6, 9.6, 7.6], { turn: 'side' }); const foremen = people([['levi', 23.4, -1.2, 'sky'], ['judah', 24.7, -1.5, 'plum'], ['issa', 26, -1.2, 'teal']], { sp: 2.4 }); masters.forEach((master, index) => { master.p.x = 34 + index * 1.4; bg(walkTo(master, 27.8 + index * 1.4, master.p.z, true)); }); faceEveryone(foremen, 'side');
  await say(13, { hold: 0.8, hooks: { 0: () => play('step'), 2: () => play('clang') } }); await until(() => !masters[1].to);
  await say(14, { hold: 1.8, hooks: { 1: () => { bg(tween(0.6, t => masters[0].rod.dx = 0.42 + Math.sin(t * Math.PI) * 0.5)); play('thud'); tremble(foremen, 0.12); }, 2: () => { faceEveryone(foremen, 'bow', false); showName(nameTag(foremen[1], '以色列人的官長', 1.9), 2.6); }, 3: () => play('clang'), 5: () => { play('low'); workers.forEach(worker => { worker.busy = false; }); }, 6: () => weep(foremen[0], 4) } }); await fade(1, 1.6);
}

// ═════════ 三　你們是懶惰的 ═════════
async function youAreIdle() {
  { const { palace, pharaoh, moses, aaron, pharaohTag } = courtroom({ ...PALACE_DUSK }); setMood('hold'); [moses, aaron].forEach(person => { person.a.mesh.visible = false; person.staff.drop(); }); const foremen = people([['levi', 10, -1.2, 'sky'], ['judah', 11.2, -1.6, 'plum'], ['issa', 12.4, -1.1, 'teal'], ['dan', 8.8, -1.6, 'moss']], { sp: 2.2 }); faceEveryone(foremen, 'bow');
    enter(1, 1.8, -6, 30, 3.8); await title(3); await toMarker(6.4, 1.8, '走到官長身邊', { color: '#ffd8a0' }); look(13, [5.8, 9.4, 7.4], { turn: 'side' });
    await say(15, { hold: 0.6, hooks: { 0: () => play('step'), 2: () => { foremen[2].face('pray'); play('breath'); } } }); await say(16, { hold: 1, hooks: { 1: () => foremen[2].face('side'), 3: () => play('clang'), 5: () => { play('thud'); foremen[0].face('glum'); }, 6: () => play('low') } });
    await say(17, { hold: 0.8, hooks: { 0: () => { showName(pharaohTag); pharaoh.face('up'); }, 1: () => { play('clang'); pharaoh.face('side', true); }, 2: () => { play('thud'); tremble(foremen); }, 4: () => play('low') } });
    await say(18, { hold: 1, hooks: { 0: () => play('thud'), 1: () => { bg(tween(1.6, t => palace.lit.k = 1 - 0.5 * t)); play('low'); }, 2: () => play('clang') } }); await say(19, { hold: 1.4, hooks: { 0: () => faceEveryone(foremen, 'glum'), 3: () => play('heart'), 4: () => { play('low'); weep(foremen[1], 4); } } }); await fade(1, 1.4); }
  memphis({ ...NILE, top: '#5c84b0', mid: '#d8c8a8' }); setMood('dust'); const foremen = people([['levi', 20, -1.1, 'sky'], ['judah', 21.2, -1.5, 'plum'], ['issa', 22.4, -1, 'teal'], ['dan', 23.6, -1.5, 'moss']], { sp: 2.6 }), [moses, aaron] = people([['moses', 9.4, -1, 'dim'], ['aaron', 8.2, -1.3, 'sky']], { sp: 2.4 }); faceEveryone([moses, aaron], 'side');
  enter(6.4, 2, -5, 30, 3.6); look(12.4, [5.8, 9.4, 7.4], { d: 0.1, turn: 'side' }); await fade(0, 1.4); bg(walkEveryone(foremen, 12.6, { spacing: 1.2, faceLeft: true }));
  await say(20, { hold: 0.8, hooks: { 0: () => play('step'), 1: () => { showName(nameTag(moses, '摩西'), 2); showName(nameTag(aaron, '亞倫', 2.8), 2); } } }); await until(() => !foremen[3].to);
  await say(21, { hold: 1.8, hooks: { 1: () => { foremen[0].face('up'); play('low'); }, 2: () => foremen[0].face('side', true), 3: () => { play('clang'); moses.face('glum'); }, 5: () => aaron.face('glum'), 6: () => { play('low'); bg(tweenEnv({ ...DUSK2 }, 4)); bg(sunTo(-0.3, 0.03, 4, 1)); } } }); bg(walkEveryone(foremen, 30, { spacing: 1.2 })); await wait(1.2); await fade(1, 1.6);
}

// ═════════ 四　主啊 ═════════
async function lordWhy() {
  field({ ...NIGHT2, stars: 1 }, { x0: -34, w: 96, hill: 0.4, n: 500, fl: 0.1, cr: 0, sun: null }); setMood('grief'); plant([[-8, -5.4, 'fig'], [21, -5.6, 'olive'], [-14, 5.8, 'bush:2'], [29, 5.8, 'rock:1', 0.6]]); [[2.4, 2], [24, 4]].forEach(([x, kind]) => new Actor('house:' + kind, x, -5, { scale: 0.92 })); const moses = people([['moses', 11, -1, 'dim']], { sp: 1.8 })[0], light = presence(11, -3, 0.4, 8); moses.face('pray');
  enter(1, 1.9, -6, 24, 3.2); await title(4); await toMarker(7.4, 1.9, '走到摩西身邊', { color: '#c8d8f0' }); look(11, [5.8, 9.4, 7.8], { turn: 'side' }); const toilers = ['man:glum:dim', 'woman:glum:clay', 'elder:glum:ochre', 'youth:glum:moss'].map((art, index) => figure('human:' + art, 11 + (index - 1.5) * 1.7 * portraitScale(), skyHeight(6, 4.6), -3.2, { k: 0.95 * (portraitScale() + 0.12), color: '#c8d0f0' }));
  await say(22, { hold: 1.4, hooks: { 0: () => { moses.face('pray'); play('breath'); }, 1: () => { play('low'); moses.face('up'); }, 2: () => toilers.forEach((shape, index) => later(index * 0.2, () => bg(shape.form(1)))), 4: () => { moses.face('glum'); play('heart'); } } });
  await say(23, { hold: 2.4, hooks: { 0: () => play('low'), 2: () => { toilers.forEach(shape => bg(shape.to(0.6, 1))); weep(moses, 6); }, 3: () => { moses.face('bow'); play('low'); toilers.forEach(shape => bg(shape.fade(2.4))); bg(light.to(0.7, 3)); play('breath'); } } }); await wait(1); await fade(1, 2);
}

export const SCENES = [letMyPeopleGo, noStraw, youAreIdle, lordWhy];
