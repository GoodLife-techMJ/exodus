// 出埃及記第二章：五幕。三個月 → 法老的女兒 → 埃及人 → 米甸的井 → 哀聲
import { Actor, DUSK2, G, GOLD, Glows, MORN, NIGHT2, P2, R, age, baby, bg, enter, fade, field, figure, fire, flock, flocks, fly, gather, glint, glow, groundAt, hall, input, later, look, mapwalk, onUpdate, pail, people, petals, plant, play, presence, rain, release, rig, ripple, say, setMood, sunTo, tally, title, toMarker, tween, tweenEnv, until, wait, wind, word } from './kit.js';
import { GREEN_DAY, WORK_DAY, buildingSite, humbleRoom, labourers, nileBank, overseers } from './egypt.js';
import { faceEveryone, israelites, nameTag, portraitScale, shiftEveryone, showName, skyHeight, tremble, walkEveryone, walkTo, weep } from './troupe.js';

const BOX_X = 13.4, BOX_Z = -3.9; // 箱子擱在蘆荻中的位置
const floatingBox = (state = 'shut') => { const box = new Actor('reedbox:' + state, BOX_X, BOX_Z, { y: 0.05, sink: 0, shadow: false, scale: 0.86 }); box.floating = true; onUpdate(() => { if (box.floating) box.p.y = 0.05 + Math.sin(G.time * 1.6) * 0.05; }); return box; };
const princessParty = (x, faceLeft = true) => { const [princess, ...maids] = people([['princess', x, -1.5, 'fine'], ['egyptw', x + 1.4, -1.8, 'linen'], ['egyptw', x + 2.7, -1.3, 'rose'], ['egyptw', x + 4, -1.8, 'linen']], { sp: 2 }); [princess, ...maids].forEach(person => person.face('side', faceLeft)); return { princess, maids, everyone: [princess, ...maids] }; };

// ═════════ 一　三個月 ═════════
async function threeMonths() {
  const home = humbleRoom({ hemiI: 0.62 }, { lampsAt: [7, 15] }); setMood('rest'); new Actor('bed', 13, -2.5, { scale: 1.06 }); [[4.4, 'jar'], [5.4, 'jar']].forEach(([x, name]) => new Actor(name, x, -2.8, { scale: 0.7 }));
  const [father, mother] = people([['amram', 8, -1.3, 'sky'], ['jochebed', 9.4, -1.3, 'rose']], { sp: 2.2 }), sister = people([['miriam', 14.8, -1.1, 'sun', 0.72]], { sp: 2.6 })[0]; father.face('side'); mother.face('side', true); sister.face('side', true);
  enter(1, 1.8, -5, 23, 3.4); await title(1); let begun = false; bg(say(1, { hold: 0.8, hooks: { 0: () => father.face('down'), 1: () => { mother.face('down'); play('chime'); } } }).then(() => begun = true)); await toMarker(6.2, 1.8, '走進他們的家', { color: '#ffd8a0' }); await until(() => begun); let child; look(11, [5.2, 8.4, 6.8], { turn: 'side' });
  await say(2, { hold: 1.4, hooks: { 1: () => { child = baby(mother, 'wool'); play('chime'); }, 2: () => { play('star'); sister.face('down'); petals(16, 9.6, 5, ['#ffe9b0', '#ffc6d4']); }, 3: () => { bg(tally('藏了', 0, 3, '個月', 2)); bg(tween(2.6, t => home.lit.k = 1 - 0.55 * Math.sin(t * Math.PI * 3) ** 2)); play('low'); } } }); age(); release(1.4);
  // 蒲草、石漆、石油：把箱子做好
  const box = new Actor('reedbox:open', 11, -0.7, { scale: 0.9, birth: 0.001, shadow: false }), materials = [[4.6, 1.7, 'reeds:1', 0.5], [15.4, 1.9, 'pot', 0.62], [18.4, 1.3, 'jar', 0.62]].map(([x, z, name, scale]) => new Actor(name, x, z, { scale })); let made = false;
  bg(say(3, { hold: 0.6, to: 2, hooks: { 0: () => { play('low'); mother.face('glum'); }, 1: () => play('breath') } }).then(() => made = true));
  await gather(materials, '找來做箱子的東西', (item, count) => { bg(fly(item, () => [11, 1, -0.7], 0.8, 1.2).then(() => { item.remove(); if (count === 0) bg(box.birth(1)); play(count === 0 ? 'pop' : 'splash'); glint(11, 1.4, -0.5, '#ffe2a0', 8); })); }, 1.3); await until(() => made); await wait(0.8);
  input.lock = true; bg(walkTo(mother, 10.2, -1.2)); await until(() => !mother.to); child?.drop(); play('heart'); await wait(0.8); await fade(1, 1.4);
  nileBank({ ...GREEN_DAY, ...MORN }, { sun: [-0.24, 0.12] }); setMood('sea'); const [motherOutside] = people([['jochebed', BOX_X - 1.4, -2, 'rose']], { sp: 1.6 }), watcher = people([['miriam', 6, -1.6, 'sun', 0.72]], { sp: 2.2 })[0]; floatingBox('shut'); motherOutside.face('glum'); watcher.face('side'); plant([[-9, -2.8, 'palm'], [24, -2.6, 'palm']]);
  enter(7.6, 1.8, -5, 24, 3.2); look(11, [5.6, 9, 7.2], { d: 0.1, turn: 'side' }); await fade(0, 1.6);
  await say(3, { from: 3, hold: 1.6, hooks: { 3: () => { play('heart'); }, 5: () => { play('splash'); ripple(BOX_X, BOX_Z, 0.8); weep(motherOutside, 4); } } }); bg(walkTo(motherOutside, -14, -2.2, true));
  await say(4, { hold: 2, hooks: { 0: () => showName(nameTag(watcher, '孩子的姊姊', 1.9), 3), 1: () => { play('breath'); watcher.face('side'); }, 2: () => bg(rig.target.pan(9.6, 2)) } }); await fade(1, 1.6);
}

// ═════════ 二　法老的女兒 ═════════
async function pharaohsDaughter() {
  nileBank({ ...GREEN_DAY }, { sun: [-0.2, 0.3] }); setMood('sea'); plant([[-9, -2.8, 'palm'], [27, -2.6, 'palm'], [-14, 5.8, 'bush:2']]); const box = floatingBox('shut'), { princess, maids, everyone } = princessParty(23), princessTag = nameTag(princess, '法老的女兒', 2.5), watcher = people([['miriam', 5.4, -1.8, 'sun', 0.72]], { sp: 3.2 })[0]; watcher.face('side');
  enter(1, 1.9, -6, 28, 3.6); await title(2); bg(shiftEveryone(everyone, -6.6)); await toMarker(8.4, 1.8, '走到蘆荻旁邊', { color: '#ffe2a0' }); look(14, [5.8, 9.2, 7.4], { turn: 'side' }); await until(() => !maids[2].to);
  await say(5, { hold: 1, hooks: { 0: () => showName(princessTag, 2.6), 1: () => { play('splash'); ripple(17, -5.4, 1); }, 2: () => { bg(walkTo(maids[2], 21.4, -1.4)); play('step'); }, 4: () => { princess.face('side', true); play('chime'); glint(BOX_X, 0.8, BOX_Z + 0.3, '#fff0c0', 12); }, 6: () => bg(walkTo(maids[0], BOX_X + 0.8, -2.8, true)), 7: () => { box.floating = false; play('splash'); ripple(BOX_X, BOX_Z, 1); bg(fly(box, () => [15.2, groundAt(15.2, -1), -0.9], 1.2, 0.9)); } } });
  await say(6, { hold: 1.4, hooks: { 0: () => { box.setArt('reedbox:open'); play('creak'); }, 1: () => princess.face('glum', true), 2: () => { play('heart'); bg(tween(1.6, t => box.p.x = 15.2 + Math.sin(t * 30) * 0.05 * (1 - t))); }, 3: () => { princess.face('down'); play('chime'); }, 4: () => princess.face('side', true) } });
  bg(walkTo(watcher, 13.2, -1.1)); await say(7, { hold: 1, hooks: { 0: () => play('step'), 2: () => { watcher.face('side'); play('breath'); }, 5: () => play('star') } });
  await say(8, { hold: 0.8, hooks: { 1: () => { princess.face('down'); play('chime'); }, 2: () => bg(walkTo(watcher, 2, -1.3, true)) } }); const mother = people([['jochebed', 1.4, -1.2, 'rose']], { sp: 3 })[0]; bg(walkTo(watcher, 11.8, -1.6)); bg(walkTo(mother, 13.4, -1)); await until(() => !mother.to);
  await say(9, { hold: 1.8, hooks: { 0: () => { princess.face('side', true); showName(princessTag, 1.6); }, 1: () => play('breath'), 3: () => play('chime'), 4: () => { box.setArt('reedbox:shut'); baby(mother, 'wool'); play('harp'); mother.face('down'); petals(24, 13.4, 8, ['#ffe9b0', '#ffc6d4']); }, 5: () => { watcher.face('down'); } } }); await fade(1, 1.6);
  // 孩子漸長，帶到宮裡
  hall({ hemiI: 1.1, keyI: 1.1 }, { x1: 32, at: 14 }); setMood('light'); const { princess: lady, maids: attendants } = princessParty(15.4), nurse = people([['jochebed', 6, -1.3, 'rose']], { sp: 1.8 })[0], boy = people([['mosesboy', 7.2, -1.1, 'linen', 0.6]], { sp: 1.8 })[0]; faceEveryone(attendants, 'down'); nurse.face('side'); boy.face('side');
  enter(3, 1.8, -5, 26, 3.4); look(11.6, [5.4, 9, 7.2], { d: 0.1, turn: 'side' }); await fade(0, 1.4); const nameInSky = word('摩西', 11.6, skyHeight(6.6, 4.9), -3.2, { size: P2() ? 0.26 : 0.24, color: '#9fdcf4', glow: 0.9 });
  await say(10, { hold: 2.4, hooks: { 0: () => { bg(tally('孩子', 0, 3, '歲', 1.4)); }, 1: () => { age(); bg(walkTo(nurse, 12.4)); bg(walkTo(boy, 13.9)); play('step'); }, 3: () => { nurse.face('glum'); lady.face('down'); play('chime'); }, 4: () => boy.face('down'), 5: () => { nameInSky.form(1.2); play('light'); }, 7: () => { play('splash'); rain(26, () => ({ x: 11.6 + (R() - 0.5) * 7, y: 5.4 + R() * 1.4, z: -2.8, vy: -1.2, g: 2.4, life: 1.6, size: 0.06, color: '#bfe8ff', bright: 1.3 })); } } }); await fade(1, 1.8);
}

// ═════════ 三　埃及人 ═════════
async function theEgyptian() {
  const atSite = () => { buildingSite({ ...WORK_DAY }, { stage: 4 }); setMood('dust'); return people([['mosesyoung', 5.4, -0.6, 'fine']], { sp: 2.6 })[0]; };
  { const moses = atSite(), mosesTag = nameTag(moses, '摩西'), workers = labourers(6, 7.6, { spacing: 3.4 }), master = overseers([20.4], true)[0], [victim] = people([['elder', 18.8, -1.3, 'dim']], { sp: 2 }); moses.face('side'); victim.face('bow');
    enter(-1, 1.9, -6, 30, 3.8); await title(3); bg(walkTo(moses, 14.6)); await toMarker(11, 1.9, '跟著摩西走到工地', { color: '#ffd8a0' }); look(16.4, [5.8, 9.2, 7.4], { turn: 'side' });
    await say(11, { hold: 1, hooks: { 1: () => showName(mosesTag, 2.4), 3: () => play('step'), 4: () => { play('low'); moses.face('down'); }, 5: () => { play('clang'); master.face('side', true); bg(tween(0.5, t => master.rod.dx = 0.42 + Math.sin(t * Math.PI) * 0.4)); }, 6: () => { tremble([victim]); play('thud'); }, 7: () => moses.face('side') } });
    // 不描繪：光暗下去，只剩風沙
    bg(tweenEnv({ ...WORK_DAY, top: '#3c3440', mid: '#7c5848', bot: '#a87850', fog: '#8a6450', hemiI: 0.6, keyI: 0.5 }, 3)); workers.forEach(worker => { worker.busy = false; });
    await say(12, { hold: 1.8, hooks: { 0: () => { play('breath'); moses.face('down'); later(0.9, () => moses.face('side')); }, 1: () => play('low'), 2: () => { bg(fade(0.86, 0.8)); play('thud'); }, 3: () => { wind(80, 22); master.a.mesh.visible = false; master.rod.mesh.visible = false; victim.a.mesh.visible = false; bg(fade(0.25, 1.6)); play('low'); } } }); await fade(1, 1.2); }
  const moses = atSite(), mosesTag = nameTag(moses, '摩西'), quarrel = people([['dan', 15, -1.2, 'clay'], ['naph', 16.5, -1.2, 'moss']], { sp: 2.4 }); labourers(4, 19.6, { spacing: 2.6 }).forEach(worker => { worker.busy = false; }); moses.p.x = 9; moses.face('side'); quarrel[0].face('side'); quarrel[1].face('side', true);
  enter(7, 1.9, -6, 30, 3.8); look(13.6, [5.6, 9, 7.2], { d: 0.1, turn: 'side' }); await fade(0, 1.2);
  await say(13, { hold: 0.8, hooks: { 0: () => { bg(walkTo(moses, 12.8)); play('step'); }, 1: () => { tremble(quarrel, 0.14); play('thud'); }, 3: () => { moses.face('side'); showName(mosesTag); play('breath'); } } });
  await say(14, { hold: 1.4, hooks: { 0: () => { quarrel[0].face('side', true); play('low'); }, 1: () => play('breath'), 4: () => play('clang'), 6: () => { moses.face('glum'); tremble([moses]); play('heart'); }, 7: () => { moses.face('down'); play('low'); } } });
  await say(15, { to: 1, hold: 0.6, hooks: { 0: () => { bg(walkTo(moses, -16, -0.6, true)); play('step'); }, 1: () => { play('clang'); play('low'); } } }); await fade(1, 1.2);
  // 地圖上：從埃及往東，一直到米甸
  const journey = mapwalk({ ...NIGHT2, deep: '#0c2450', shallow: '#2c5c8c', hemiI: 1.05, keyI: 1.1, stars: 0 }, [[31.6, 30.3], [32.8, 29.9], [34, 29.7], [34.9, 29.3], [35.4, 28.5]], { n: 1, kind: 'human:mosesyoung:side:fine', half: P2() ? 5.4 : 8, s: 0.6 }); setMood('dust'); const egyptTag = journey.name('埃及', 0), midianTag = journey.name('米甸', 4, 2.2); await fade(0, 1.4); egyptTag.on = true; bg(journey.to(1, 7.5).then(() => { midianTag.on = true; play('chime'); }));
  await say(15, { from: 2, hold: 2.4, hooks: { 2: () => play('step'), 3: () => play('breath') } }); await until(() => journey.k > 0.99); await wait(1.2); await fade(1, 1.6);
}

// ═════════ 四　米甸的井 ═════════
async function wellInMidian() {
  const desert = (environment, options) => field({ ...environment }, { x0: -34, w: 104, hill: 1, n: 260, fl: 0, cr: 0, sun: [-0.24, 0.2], ...options });
  { desert({ ...GOLD, top: '#5c90c4' }); setMood('dust'); plant([[-8, -5.4, 'palm'], [21, -5.4, 'fig'], [-14, 5.8, 'rock:2', 0.7], [30, 5.8, 'rock:1', 0.7]]); new Actor('cistern:open', 11, -1.9, { scale: 1.1 }); [[7.4, -0.6], [14.8, -0.6]].forEach(([x, z]) => new Actor('trough', x, z, { scale: 0.9 }));
    const moses = people([['mosesmid', 9.2, -1.3, 'dim']], { sp: 3 })[0], mosesTag = nameTag(moses, '摩西'), DAUGHTERS = [['zipporah', 'clay'], ['woman', 'rose'], ['girl', 'sun', 0.76], ['wife', 'teal'], ['rachel', 'plum'], ['girl', 'moss', 0.7], ['leah', 'wool']], daughters = people(DAUGHTERS.map(([kind, garb, scale = 1], index) => [kind, 17 + index * 1.15, -1.2 - (index % 2) * 0.6, garb, scale]), { sp: 2.6 }), flock = flocks(9, 21, -2.6, 6); moses.face('sit'); faceEveryone(daughters, 'side', true); const jugs = daughters.slice(0, 5).map(daughter => pail(daughter));
    enter(0, 1.9, -6, 28, 3.8); await title(4); await toMarker(6.8, 1.9, '走到井旁', { color: '#ffd8a0' }); look(12, [6, 9.6, 7.6], { turn: 'side' });
    await say(16, { hold: 0.8, hooks: { 1: () => showName(mosesTag, 2.4), 3: () => { play('chime'); bg(walkEveryone(daughters, 12.4, { spacing: 1.15, faceLeft: true })); }, 4: () => play('step'), 5: () => play('splash'), 6: () => play('sheep') } }); jugs.forEach(jug => jug.drop());
    const shepherds = people([['hirah', 27, -1.4, 'clay'], ['man', 28.4, -1, 'dim'], ['youth', 29.6, -1.6, 'ochre']], { sp: 4 });
    await say(17, { hold: 0.6, to: 1, hooks: { 0: () => { bg(walkEveryone(shepherds, 19.4, { spacing: 1.2, faceLeft: true })); play('low'); }, 1: () => { play('clang'); tremble(daughters); bg(walkEveryone(daughters, 1.6, { spacing: 1.05, faceLeft: true })); } } });
    bg(walkTo(moses, 17.4, -1.1)); await say(17, { from: 2, to: 3, hold: 0.8, hooks: { 2: () => { play('thud'); later(1, () => bg(walkEveryone(shepherds, 34, { spacing: 1.2 }))); }, 3: () => play('chime') } });
    // 幫忙打水飲羊
    release(1.4); bg(walkEveryone(daughters, 9.8, { spacing: 1.2 })); bg(walkTo(moses, 12.4, -1.4, true)); const buckets = [[9.4, 1.6], [13.6, 2.1], [17.6, 1.5]].map(([x, z]) => new Actor('jar', x, z, { scale: 0.62, birth: 0.001 })); buckets.forEach(bucket => bg(bucket.birth(0.6)));
    await gather(buckets, '打水飲羊群', bucket => { const target = bucket.p.x < 12 ? 7.4 : 14.8; bg(fly(bucket, () => [target, 1.2, -0.5], 0.8, 1.2).then(() => { bucket.remove(); play('splash'); glint(target, 1.2, -0.3, '#bfe8ff', 14); })); }, 1.3);
    flock.forEach?.((sheep, index) => { sheep.goto = { x: index % 2 ? 7.4 + (index - 4) * 0.4 : 14.8 + (index - 4) * 0.4, z: 0.1 }; }); look(12, [6, 9.6, 7.6], { turn: 'side' }); await say(17, { from: 4, hold: 1.2, hooks: { 4: () => { play('sheep'); play('splash'); } } }); await fade(1, 1.4); }
  // 流珥的帳棚
  { desert({ ...DUSK2 }, { sun: [-0.26, 0.05] }); setMood('rest'); new Actor('tent:3', 9, -4.4, { scale: 1.16 }); new Actor('tent:1', 17, -4.6, { scale: 1 }); plant([[-8, -5.4, 'palm'], [25, -5.4, 'fig'], [-14, 5.8, 'rock:2', 0.7]]); const reuel = people([['jethro', 11, -1.3, 'ochre']], { sp: 2.2 })[0], reuelTag = nameTag(reuel, '流珥'), daughters = people([['zipporah', 13.4, -1.2, 'clay'], ['woman', 14.5, -1.6, 'rose'], ['girl', 15.5, -1, 'sun', 0.76], ['wife', 16.6, -1.6, 'teal']], { sp: 2.4 }); reuel.face('side'); faceEveryone(daughters, 'side', true); fire(6.4, -1.4, 0.75, 0.6, 1); glow(6.4, 2.6, -0.6, () => 1, { k: 20, dist: 15 });
    enter(7.4, 1.9, -5, 26, 3.6); look(12, [5.6, 9, 7.2], { d: 0.1, turn: 'side' }); await fade(0, 1.4);
    await say(18, { hold: 0.6, hooks: { 0: () => showName(reuelTag, 2.6), 3: () => play('breath') } }); await say(19, { hold: 0.6, hooks: { 1: () => { daughters[0].face('down'); play('chime'); }, 3: () => daughters[0].face('side', true) } });
    await say(20, { hold: 0.8, hooks: { 1: () => { reuel.face('up'); later(0.8, () => reuel.face('side')); }, 3: () => { bg(walkTo(daughters[2], 26)); play('step'); } } });
    const moses = people([['mosesmid', 25, -1.2, 'dim']], { sp: 2.8 })[0]; bg(walkTo(moses, 12.4, -1.1, true)); await say(21, { hold: 1.2, hooks: { 0: () => play('step'), 2: () => showName(nameTag(daughters[0], '西坡拉'), 3), 3: () => { bg(walkTo(daughters[0], 13.5, -1.1, true)); play('harp'); petals(36, 13, 12, ['#ffe9b0', '#ffc6d4', '#fff6d8']); } } });
    await wait(0.6); moses.face('down'); daughters[0].face('down'); const son = nameTag({ p: { get x() { return daughters[0].p.x + 0.3; }, get y() { return daughters[0].p.y - 0.4; }, get z() { return daughters[0].p.z; } } }, '革舜');
    await say(22, { hold: 2.2, hooks: { 1: () => { baby(daughters[0], 'sky'); play('chime'); }, 3: () => showName(son, 2.6), 5: () => { bg(tweenEnv({ ...NIGHT2, stars: 1 }, 4)); bg(sunTo(-0.3, -0.12, 4, 0)); moses.face('up'); play('low'); } } }); await fade(1, 1.6); }
}

// ═════════ 五　哀聲 ═════════
async function theCry() {
  buildingSite({ ...NIGHT2, stars: 0.5 }, { stage: 5, sun: null }); setMood('grief'); const workers = israelites(13, 3.4, { spacing: 1.45, z: -1, spread: 1.2 }); overseers([23.4], true); faceEveryone(workers, 'glum'); [3, 8, 11].forEach(index => workers[index].face('pray')); fire(9.4, -2.4, 0.75, 0.5, 1); glow(9.4, 2.4, -1.4, () => 1, { k: 18, dist: 15 });
  enter(-1, 1.9, -6, 26, 3.4); await title(5); await toMarker(7.4, 1.9, '走到做苦工的人中間', { color: '#c8d8f0' }); look(11, [6, 9.8, 8], { turn: 'side', up: [3.6, 3.1] }); const cries = new Glows(260); let crying = false, timer = 0; onUpdate(dt => { if (crying && (timer -= dt) < 0) { timer = 0.1; const x = 3 + R() * 18; const start = 2 + R() * 0.9, slope = (R() - 0.5) * 0.7; for (let step = 0; step < 5; step++) cries.add(x + step * slope * 0.4, start + step * (P2() ? 1.5 : 0.95) * (0.8 + R() * 0.4), -1.6 - step * 0.7, step % 2 ? '#ffd9a0' : '#ffe9c8', G.time + step * 0.35, 0.05 + R() * 0.06); } });
  await say(23, { hold: 1.6, hooks: { 1: () => play('low'), 2: () => { play('thud'); weep(workers[4], 6); weep(workers[9], 6); }, 3: () => { workers.forEach((person, index) => later(index * 0.12, () => person.face(index % 3 ? 'pray' : 'up'))); play('breath'); }, 4: () => { crying = true; play('rise'); } } }); crying = false;
  const scale = portraitScale(), promises = [['human:abraham:down:wool', -3.2], ['human:isaacm:down:moss', 0], ['human:jacobm:down:teal', 3.2]].map(([art, offset]) => figure(art, 11 + offset * scale, skyHeight(6.4, 4.7), -3, { k: 1.05 * (scale + 0.12) })), light = presence(11, -3, 0.5, 9);
  await say(24, { hold: 1.6, hooks: { 0: () => { play('light'); bg(light.to(0.8, 2)); }, 1: () => play('heart'), 2: () => bg(promises[0].form(1)), 3: () => bg(promises[1].form(1)), 4: () => { bg(promises[2].form(1)); play('harp'); } } });
  await say(25, { hold: 3, hooks: { 0: () => { bg(light.to(1.5, 2)); play('light'); promises.forEach(shape => bg(shape.to(0.55, 2))); bg(tweenEnv({ ...NIGHT2, stars: 1.2, top: '#1c2a60', mid: '#5c5488', bot: '#c89078', fog: '#7c6c88' }, 4)); }, 1: () => { workers.forEach(person => person.face('up')); play('chime'); } } }); await fade(1, 2);
}

export const SCENES = [threeMonths, pharaohsDaughter, theEgyptian, wellInMidian, theCry];
