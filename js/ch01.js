// 出埃及記第一章：四幕。雅各的眾子 → 新王 → 收生婆 → 河
import { Actor, DUSK2, G, GOLD, Glows, NIGHT2, P2, age, baby, bg, camTo, cart, dustUp, enter, fade, field, figure, fit, fly, gather, glint, glow, lampV, later, look, people, petals, plant, play, presence, rig, say, setMood, sunTo, tally, title, toMarker, tween, tweenEnv, until, vanish, view, wait } from './kit.js';
import { GREEN_DAY, PALACE_NIGHT, WORK_DAY, buildingSite, humbleRoom, labourers, nileBank, overseers, throneHall } from './egypt.js';
import { faceEveryone, israelites, nameTag, portraitScale, showName, skyHeight, tremble, walkTo, weep } from './troupe.js';
import { SONS } from './priests.js';

// ═════════ 一　雅各的眾子 ═════════
async function sonsOfJacob() {
  field({ ...GREEN_DAY }, { x0: -34, w: 112, hill: 0.4, n: 900, fl: 0.3, cr: 0.04, sun: [-0.24, 0.24] }); setMood('life'); plant([[-9, -5.4, 'fig'], [24, -5.6, 'olive'], [35, -5.4, 'fig'], [-14, 5.8, 'bush:2'], [33, 5.8, 'bush:1']]); new Actor('tent:2', 3, -4.4, { scale: 1.1 }); new Actor('tent:1', 17.4, -4.6, { scale: 1.02 }); cart('wagon:1', 27, -3.4, { flip: true });
  // 經文的次序：流便、西緬、利未、猶大；以薩迦、西布倫、便雅憫；但、拿弗他利、迦得、亞設
  const SONS = [['reubenm', 'ochre', '流便'], ['simeon', 'clay', '西緬'], ['levi', 'sky', '利未'], ['judah', 'plum', '猶大'], ['issa', 'teal', '以薩迦'], ['zebu', 'wool', '西布倫'], ['benjamin', 'moss', '便雅憫'], ['dan', 'moss', '但'], ['naph', 'rose', '拿弗他利'], ['gad', 'ash', '迦得'], ['asher', 'sun', '亞設']];
  const sons = people(SONS.map(([kind, garb], index) => [kind, 5 + index * 1.35, -1.1 - (index % 2) * 0.5, garb]), { sp: 2.4 }), tags = sons.map((son, index) => nameTag(son, SONS[index][2], 2.3 + (index % 2) * 0.55)), households = israelites(9, 5.6, { spacing: 1.7, z: -2.7, spread: 0.6 }); faceEveryone(sons, 'down'); faceEveryone(households, 'down');
  enter(0, 1.8, -5, 32, 3.8); await title(1); let introduced = false; bg(say(1, { hold: 0.8, hooks: { 0: () => play('chime'), 4: () => play('step') } }).then(() => introduced = true)); await toMarker(7.4, 1.8, '走到雅各的眾子那裡', { color: '#ffd8a0' }); await until(() => introduced);
  const callSon = index => { showName(tags[index], 2.2); play('pop'); sons[index].face('down'); glint(sons[index].p.x, sons[index].p.y + 1.6, sons[index].p.z + 0.2, '#ffe2a0', 6); }, callFrom = first => Object.fromEntries([0, 1, 2, 3].map(offset => [offset, () => { if (first + offset < SONS.length) callSon(first + offset); }]));
  const view = look(7.2, [5.4, 8.4, 6.8]); await say(2, { hold: 0.6, hooks: callFrom(0) }); bg(view.pan(12.2, 1.6)); await say(3, { hold: 0.6, hooks: { 0: () => callSon(4), 1: () => callSon(5), 2: () => callSon(6) } }); bg(view.pan(16.4, 1.6)); await say(4, { hold: 0.8, hooks: callFrom(7) });
  bg(view.pan(12, 2)); bg(camTo({ half: fit(P2() ? 6.6 : 10.4, 7.6), dist: 22 }, 2)); const joseph = figure('human:josephr:down:fine', 12, skyHeight(5.6, 4.3), -3, { k: 1.1 * portraitScale() });
  await say(5, { hold: 1.4, hooks: { 1: () => bg(tally('雅各所生的', 0, 70, '人', 1.6)), 2: () => bg(joseph.form(1.4)) } }); age();
  // 那一代的人都死了：人影一個一個淡去，燈火換成星星
  bg(tweenEnv({ ...NIGHT2, stars: 1.1 }, 5)); bg(sunTo(-0.3, -0.16, 5, 0)); setMood('still'); const starLights = new Glows(30);
  await say(6, { hold: 1.8, hooks: { 0: () => { play('low'); bg(joseph.fade(2)); }, 1: () => sons.forEach((son, index) => later(index * 0.26, () => { bg(vanish(son, 1.6)); starLights.add(son.p.x, skyHeight(7.6, 5.6) + (index % 3) * 0.6, -6, '#ffe8c0', G.time + 0.6, 0.3); play('star'); })), 2: () => faceEveryone(households, 'glum') } });
  bg(tweenEnv({ ...GREEN_DAY }, 3)); bg(sunTo(-0.24, 0.24, 3, 1)); bg(tween(2, t => starLights.u.k.value = 1 - t)); setMood('life'); faceEveryone(households, 'down'); const people1 = israelites(16, 1.6, { spacing: 1.36, z: -0.8, spread: 1.4, hidden: true }), people2 = israelites(14, 2.4, { spacing: 1.6, z: -3.2, spread: 0.6, hidden: true, offset: 5 }); await wait(1.4);
  await say(7, { hold: 2, hooks: { 0: () => { people1.appear(0.7, 0.12); play('rise'); }, 1: () => { people2.appear(0.7, 0.1); petals(30, 12, 20, ['#ffe9b0', '#d8f0a0']); }, 2: () => play('chime'), 3: () => bg(camTo({ half: fit(P2() ? 8 : 12.4, 8.4), dist: 25 }, 2)) } }); await fade(1, 1.6);
}

// ═════════ 二　新王 ═════════
async function newKing() {
  { const { palace, pharaoh, pharaohTag } = throneHall({ hemiI: 0.95, keyI: 1 }); setMood('hold'); const court = people([['vizier', 9.6, -1.3, 'linen'], ['egypt', 11.4, -1.6, 'linen'], ['egypt', 20, -1.4, 'linen'], ['potiphar', 21.8, -1.6, 'linen']], { sp: 2.4 }); court.forEach((person, index) => person.face('side', index > 1));
    enter(1, 1.8, -6, 30, 3.8); await title(2); await toMarker(6.8, 1.8, '走進埃及王的宮', { color: '#ffd8a0' }); look(14, [5.8, 9.4, 7.4], { turn: 'side' }); await say(8, { hold: 1.2, hooks: { 0: () => { play('low'); showName(pharaohTag, 2.6); }, 1: () => pharaoh.face('up'), 2: () => pharaoh.face('down') } });
    const scale = portraitScale(), crowd = ['man:down:ochre', 'woman:down:rose', 'youth:down:moss', 'man:down:clay', 'boy:down:sky', 'woman:down:teal', 'elder:down:wool'].map((art, index) => figure('human:' + art, 14 + (index - 3) * 1.35 * scale, skyHeight(5.8, 4.4) + (index % 2) * 0.25, -2.7, { k: 0.8 * (scale + 0.14), color: '#ffe0b8' }));
    await say(9, { hold: 0.8, hooks: { 1: () => play('breath'), 2: () => crowd.forEach((shape, index) => later(index * 0.12, () => bg(shape.form(0.8)))), 3: () => play('low') } });
    await say(10, { hold: 1.4, hooks: { 0: () => { faceEveryone(court, 'glum'); play('breath'); }, 2: () => { crowd.forEach(shape => bg(shape.to(0.5, 1))); pharaoh.face('up'); }, 4: () => play('heart'), 6: () => play('clang'), 7: () => { crowd.forEach(shape => bg(shape.fade(1.4))); bg(tween(2, t => palace.lit.k = 1 - 0.4 * t)); play('low'); } } }); await fade(1, 1.4); }
  const site = buildingSite({ ...WORK_DAY }, { stage: 1 }); setMood('dust'); const workers = labourers(8, 0.6, { spacing: 3.1 }), masters = overseers([9.4, 21]); masters[1].face('side', true);
  enter(1.6, 2, -5, 34, 3.6); await fade(0, 1.4); const bricks = [[5.4, 1.6], [9.6, 2.2], [16.4, 1.6], [21.6, 2.2]].map(([x, z]) => new Actor('pile:raw', x, z, { scale: 0.62 })); let told = false;
  bg(say(11, { hold: 0.8, hooks: { 0: () => play('step'), 1: () => { play('clang'); masters.forEach(master => master.face('down')); }, 3: () => { play('thud'); masters.forEach((master, index) => master.face('side', index > 0)); }, 5: () => play('low') } }).then(() => told = true));
  await gather(bricks, '把磚搬到牆邊', (pile, count) => { bg(fly(pile, () => [pile.p.x < 18 ? 13 : 25, 1.6, -4.3], 0.8, 1.4).then(() => { pile.remove(); site.raise(count + 2); dustUp(pile.p.x < 18 ? 13 : 25, 5, 16); })); }, 1.3); await until(() => told);
  look(16, [6, 9.6, 7.6], { turn: 'side' }); const newcomers = israelites(14, 7.4, { spacing: 1.3, z: -0.5, spread: 1.2, hidden: true, speed: 2 });
  await say(12, { hold: 1.2, hooks: { 0: () => { play('clang'); tremble(workers.filter(worker => !worker.busy)); }, 1: () => { newcomers.appear(0.6, 0.12); play('rise'); }, 2: () => play('chime'), 3: () => { masters.forEach(master => { master.face('glum'); }); play('low'); } } });
  bg(tweenEnv({ ...WORK_DAY, top: '#5c5c80', mid: '#d8946c', bot: '#ffb474', fog: '#cc9470', key: '#ffb878' }, 3)); bg(sunTo(-0.2, 0.1, 3, 1)); site.raise(5);
  await say(13, { hold: 0.8, hooks: { 0: () => { play('clang'); faceEveryone(newcomers, 'glum'); }, 1: () => play('thud') } });
  await say(14, { hold: 2, hooks: { 0: () => { play('low'); weep(newcomers[4], 5); weep(newcomers[8], 5); }, 2: () => { bg(rig.target.pan(12, 2)); play('splash'); }, 3: () => play('thud'), 5: () => { bg(rig.target.pan(16, 2.4)); play('clang'); }, 6: () => play('low') } }); await fade(1, 1.8);
}

// ═════════ 三　收生婆 ═════════
async function midwives() {
  const audience = (environment) => { const { palace, pharaoh, pharaohTag } = throneHall(environment), women = people([['shiphrah', 9.4, -1.2, 'wool'], ['puah', 10.8, -1.5, 'teal']], { sp: 2.4 }); faceEveryone(women, 'side'); pharaoh.face('side', true); return { palace, pharaoh, pharaohTag, women, tags: [nameTag(women[0], '施弗拉'), nameTag(women[1], '普阿', 2.8)] }; };
  { const { pharaoh, pharaohTag, women, tags } = audience({ ...PALACE_NIGHT, hemiI: 0.9 }); setMood('hold'); enter(1.4, 1.8, -6, 28, 3.6); await title(3); await toMarker(6.6, 1.8, '走到收生婆身邊', { color: '#ffd8a0' }); look(13, [5.6, 9, 7.2], { turn: 'side' });
    await say(15, { hold: 0.8, hooks: { 1: () => play('chime'), 2: () => showName(tags[0], 2.4), 3: () => showName(tags[1], 2.4), 4: () => { showName(pharaohTag); play('low'); } } });
    await say(16, { hold: 1.6, hooks: { 0: () => pharaoh.face('down'), 3: () => play('heart'), 4: () => { play('low'); tremble(women); faceEveryone(women, 'glum'); }, 5: () => play('breath'), 6: () => pharaoh.face('side', true) } }); await fade(1, 1.4); }
  // 夜裡，一個希伯來人的家
  { humbleRoom({}, { lampsAt: [6, 14] }); setMood('rest'); new Actor('bed', 12, -2.5, { scale: 1.1 }); const mother = people([['woman', 11.4, -1.6, 'rose']], { sp: 2 })[0], father = people([['man', 15.4, -1.2, 'ochre']], { sp: 2 })[0], women = people([['shiphrah', 8.6, -1.1, 'wool'], ['puah', 13.6, -1.3, 'teal']], { sp: 2.2 }); mother.face('down'); father.face('side', true); women[0].face('side'); women[1].face('side', true);
    enter(2, 1.8, -5, 22, 3.4); await fade(0, 1.4); const light = presence(11.6, -2.8, 0.42, 9); let obeyed = false; bg(say(17, { hold: 1.2, hooks: { 0: () => { faceEveryone(women, 'pray'); play('light'); bg(light.to(0.7, 2)); }, 2: () => play('breath'), 3: () => { baby(mother, 'sky'); play('chime'); faceEveryone(women, 'side'); women[1].face('side', true); father.face('down'); } } }).then(() => obeyed = true));
    await toMarker(8, 1.7, '走近那個孩子', { color: '#ffe2a0' }); await until(() => obeyed); glint(11.6, 2, -1, '#ffe9b0', 16); await wait(0.6); await fade(1, 1.4); }
  { const { pharaoh, pharaohTag, women } = audience({ hemiI: 1, keyI: 1 }); setMood('hold'); enter(6.2, 1.8, -6, 28, 3.6); look(13, [5.6, 9, 7.2], { d: 0.1, turn: 'side' }); await fade(0, 1.2);
    await say(18, { hold: 1, hooks: { 0: () => showName(pharaohTag), 1: () => { pharaoh.face('up'); play('low'); }, 2: () => pharaoh.face('side', true) } });
    await say(19, { hold: 1.6, hooks: { 0: () => women[0].face('up'), 1: () => { women[0].face('side'); play('chime'); }, 3: () => play('breath'), 5: () => { women[1].face('down'); play('star'); }, 7: () => { play('chime'); pharaoh.face('glum'); } } }); await fade(1, 1.4); }
  // 家室成立
  field({ ...GOLD }, { x0: -34, w: 100, hill: 0.4, n: 700, fl: 0.3, cr: 0.04, sun: [-0.26, 0.12] }); setMood('life'); plant([[-9, -5.4, 'olive'], [26, -5.6, 'olive'], [-14, 5.8, 'bush:2']]); [[3.4, 1], [9.4, 4], [15.4, 2]].forEach(([x, kind]) => new Actor('house:' + kind, x, -4.8, { scale: 0.96 })); const women = people([['shiphrah', 7.6, -1.2, 'wool'], ['puah', 12.4, -1.2, 'teal']], { sp: 2.4 }), family = people([['elder', 6.2, -1.5, 'ochre'], ['girl', 8.6, -0.8, 'sun', 0.62], ['boy', 9.4, -1, 'sky', 0.56], ['man', 13.8, -1.5, 'moss'], ['boy', 14.8, -0.9, 'ochre', 0.6], ['girl', 11.4, -0.8, 'rose', 0.52]], { sp: 2.2, birth: 0.001 }), neighbours = israelites(8, 16.6, { spacing: 1.2, z: -1.6, hidden: true });
  enter(3.6, 1.9, -5, 26, 3.4); look(10.4, [5.6, 9, 7.2], { d: 0.1, turn: 'side' }); await fade(0, 1.4); const light = presence(10, -3, 0.46, 9);
  await say(20, { hold: 1, hooks: { 0: () => { play('light'); bg(light.to(1, 2)); }, 1: () => { neighbours.appear(); play('rise'); } } });
  await say(21, { hold: 2.4, hooks: { 0: () => faceEveryone(women, 'pray'), 1: () => play('harp'), 2: () => { family.forEach((member, index) => later(index * 0.25, () => { bg(member.a.birth(0.8)); play('pop'); })); faceEveryone(women, 'down'); petals(30, 10, 14, ['#ffe9b0', '#ffc6d4']); } } }); await fade(1, 1.6);
}

// ═════════ 四　河 ═════════
async function theRiver() {
  nileBank({ ...DUSK2 }, { sun: [-0.3, 0.05] }); setMood('grief'); const guards = overseers([14, 20]), families = israelites(7, 4.6, { spacing: 1.2, z: -1, adultsOnly: true }), mother = people([['jochebed', 9.8, 0.2, 'rose']], { sp: 1.8 })[0]; faceEveryone(families, 'glum'); mother.face('glum'); guards[0].face('side', true); guards[1].face('side', true); new Actor('house:2', 0.6, -3.4, { scale: 0.9 }); const window = lampV(3.2, -2.4);
  glow(3.2, 2.6, -1, () => window.k, { k: 18, dist: 13 }); enter(-2, 1.9, -6, 26, 3.4); await title(4); await toMarker(6.8, 2, '走到河邊', { color: '#c8d8f0' }); look(11, [6, 9.6, 7.6], { turn: 'side' }); const pharaoh = figure('human:pharaoh:down:royal', 11, skyHeight(6, 4.5), -3.4, { k: 1.4 * portraitScale() + 0.3, color: '#ffd8a0' });
  await say(22, { hold: 3, hooks: { 0: () => { bg(pharaoh.form(1.4)); play('low'); }, 2: () => { tremble(families); play('heart'); }, 4: () => { bg(pharaoh.fade(2)); play('low'); weep(mother, 7); families.forEach((person, index) => { if (index % 2) weep(person, 5); }); bg(tweenEnv({ ...NIGHT2, stars: 0.4 }, 4)); bg(sunTo(-0.3, -0.12, 4, 0)); }, 6: () => play('breath'), 7: () => { bg(rig.target.pan(5.4, 3)); bg(walkTo(mother, 4.4, 0.1, true)); } } }); await wait(1); await fade(1, 2);
}

export const SCENES = [sonsOfJacob, newKing, midwives, theRiver];
