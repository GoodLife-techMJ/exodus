// 出埃及記第六章：四幕。我的約 → 不肯聽 → 各家的名字 → 拙口笨舌
import { Actor, NIGHT2, age, bg, enter, fade, field, figure, glint, later, look, people, petals, plant, play, presence, release, rig, say, setMood, title, toMarker, tween, until, wait } from './kit.js';
import { WORK_DAY, buildingSite, labourers, overseers } from './egypt.js';
import { faceEveryone, israelites, nameTag, portraitScale, showName, skyHeight, walkTo } from './troupe.js';
import { callEach, familyRow, followedLantern } from './families.js';

// 夜裡，摩西在耶和華面前
function nightWithTheLord(environment = {}) {
  field({ ...NIGHT2, stars: 1.2, ...environment }, { x0: -34, w: 96, hill: 0.4, n: 500, fl: 0.1, cr: 0, sun: null }); setMood('light'); plant([[-8, -5.4, 'fig'], [21, -5.6, 'olive'], [-14, 5.8, 'bush:2'], [29, 5.8, 'rock:1', 0.6]]); [[2.4, 2], [24, 4]].forEach(([x, kind]) => new Actor('house:' + kind, x, -5, { scale: 0.92 }));
  const moses = people([['moses', 10.4, -1, 'dim']], { sp: 1.8 })[0], light = presence(12.4, -3, 0.5, 9); moses.face('side'); bg(light.to(0.5, 0.1)); return { moses, light };
}
const vision = (list, centre, height, size = 1, colour = '#ffe2a0') => { const scale = portraitScale(), shapes = list.map(([art, offset, k = 1]) => figure(art, centre + offset * scale, height, -3.2, { k: k * size * (scale + 0.12), color: colour })); shapes.show = (gap = 0.14) => shapes.forEach((shape, index) => later(index * gap, () => bg(shape.form(0.9)))); shapes.hide = (seconds = 1.2) => shapes.forEach(shape => bg(shape.fade(seconds))); return shapes; };

// ═════════ 一　我的約 ═════════
async function myCovenant() {
  const { moses, light } = nightWithTheLord(), low = skyHeight(6, 4.6); moses.face('glum'); enter(2, 1.9, -6, 24, 3.4); await title(1); await toMarker(7.2, 1.9, '走到摩西身邊', { color: '#ffe2a0' }); look(11.4, [6, 9.8, 8.2], { turn: 'side', up: [3.7, 3.2] });
  await say(1, { hold: 1, hooks: { 0: () => { play('light'); bg(light.to(1.1, 2)); moses.face('side'); }, 3: () => play('rumble'), 5: () => play('step') } }); await say(2, { hold: 1.2, hooks: { 1: () => { bg(light.to(1.7, 1.4)); play('light'); play('harp'); } } });
  const forefathers = vision([['human:abraham:down:wool', -3.2], ['human:isaacm:down:moss', 0], ['human:jacobm:down:teal', 3.2]], 11.4, low, 1.05); await say(3, { hold: 0.8, hooks: { 0: () => bg(forefathers[0].form(1)), 1: () => bg(forefathers[1].form(1)), 2: () => bg(forefathers[2].form(1)), 3: () => play('light'), 5: () => play('breath') } });
  await say(4, { hold: 1, hooks: { 1: () => play('harp'), 3: () => petals(30, 11.4, 14, ['#fff6d8', '#ffe2a0', '#d8f0a0']) } }); forefathers.hide();
  const toilers = vision([['human:man:glum:dim', -3], ['human:woman:glum:clay', -1.5], ['human:elder:glum:ochre', 0], ['human:youth:glum:moss', 1.5], ['human:man:glum:clay', 3]], 11.4, low, 0.95, '#ffd8b0'); await say(5, { hold: 0.8, hooks: { 1: () => { toilers.show(); play('low'); }, 3: () => play('heart'), 4: () => { bg(light.to(2, 1.4)); play('light'); } } });
  await say(6, { hold: 1, hooks: { 1: () => play('light'), 3: () => { play('rumble'); bg(tween(2, t => rig.shake = 0.18 * Math.sin(t * Math.PI))); }, 5: () => { toilers.forEach(shape => { bg(shape.to(1.1, 1)); glint(shape.shape.p.x, low + 1, -3, '#ffe9b0', 8); }); play('chime'); }, 6: () => play('rise') } }); toilers.hide(1.6);
  const nation = israelites(12, 5.4, { spacing: 1.05, z: -2.6, spread: 1.1, hidden: true }); faceEveryone(nation, 'down'); await say(7, { hold: 1.2, hooks: { 0: () => { nation.appear(0.7, 0.1); play('rise'); }, 2: () => { play('light'); play('harp'); }, 4: () => faceEveryone(nation, 'up'), 7: () => play('chime') } });
  const land = vision([['tree:olive:2', -3.4, 0.7], ['tree:palm:2', -1.2, 0.7], ['wheat:2', 0.9, 0.8], ['tree:fig:1', 3, 0.7]], 11.4, low, 1, '#ffe9b8'); await say(8, { hold: 2.4, hooks: { 1: () => play('star'), 2: () => play('star'), 3: () => play('star'), 5: () => { land.show(0.2); play('harp'); }, 8: () => { bg(light.to(2.4, 1.4)); play('light'); } } }); await fade(1, 1.8);
}

// ═════════ 二　不肯聽 ═════════
async function theyWouldNotListen() {
  { buildingSite({ ...WORK_DAY, top: '#6c6c88', mid: '#d8a07c', bot: '#ffc084', fog: '#cc9c78' }, { stage: 4, sun: [-0.2, 0.1] }); setMood('dust'); overseers([22], true); const crowd = israelites(10, 11, { spacing: 1.1, z: -1.2, spread: 1.2, adultsOnly: true }), moses = people([['moses', 3, -1, 'dim']], { sp: 2.2 })[0]; labourers(3, 22.6, { spacing: 2.6 }); faceEveryone(crowd, 'glum');
    enter(0, 1.9, -6, 28, 3.6); await title(2); bg(walkTo(moses, 9.2)); await toMarker(6, 1.9, '跟著摩西去見百姓', { color: '#ffd8a0' }); look(11.6, [6, 9.6, 7.6], { turn: 'side' }); await until(() => !moses.to);
    await say(9, { hold: 1.6, hooks: { 0: () => { moses.face('up'); play('breath'); later(1, () => moses.face('side')); }, 1: () => play('breath'), 2: () => play('low'), 3: () => { crowd.forEach((person, index) => later(index * 0.1, () => { person.face('side'); bg(walkTo(person, person.p.x + 7, person.p.z)); })); play('step'); }, 4: () => { moses.face('glum'); play('low'); } } }); await fade(1, 1.4); }
  const { moses, light } = nightWithTheLord(), low = skyHeight(6, 4.6); enter(6.4, 1.9, -6, 24, 3.4); look(11.4, [6, 9.8, 8.2], { d: 0.1, turn: 'side', up: [3.7, 3.2] }); await fade(0, 1.4); const king = vision([['human:pharaoh:down:royal', 1.6, 1.2]], 11.4, low);
  await say(10, { hold: 0.6, hooks: { 0: () => { play('light'); bg(light.to(1.2, 1.6)); } } }); await say(11, { hold: 0.8, hooks: { 0: () => play('step'), 1: () => king.show(), 3: () => play('chime') } });
  await say(12, { hold: 1.4, hooks: { 0: () => { moses.face('bow'); play('low'); }, 3: () => play('breath'), 5: () => { moses.face('glum'); king.hide(); } } }); const brothers = vision([['human:moses:side:dim', -2.4], ['human:aaron:side:sky', -1.2], ['human:pharaoh:side:royal', 2.8, 1.1]], 11.4, low, 1.05); brothers[2].shape.u.uFlip.value = 1;
  await say(13, { hold: 1.8, hooks: { 1: () => { play('light'); bg(light.to(1.8, 1.4)); bg(brothers[0].form(0.9)); bg(brothers[1].form(0.9)); moses.face('side'); }, 3: () => bg(brothers[2].form(1)), 5: () => play('rise'), 6: () => play('harp') } }); await fade(1, 1.6);
}

// ═════════ 三　各家的名字 ═════════
async function familiesOfLevi() {
  field({ ...NIGHT2, stars: 0.9, hemiI: 1.05 }, { x0: -34, w: 176, hill: 0.4, n: 1100, fl: 0.1, cr: 0, sun: null }); setMood('rest'); [-9, 17, 38, 58, 78, 99].forEach((x, index) => plant([[x, -5.6, index % 2 ? 'olive' : 'fig']])); [8, 28, 48, 68, 88].forEach((x, index) => new Actor(index % 2 ? 'tent:1' : 'house:2', x, -5, { scale: 0.94 }));
  // 依照經文十四到二十五節
  const families = familyRow([
    { father: ['reubenm', 'ochre', '流便'], children: ['哈諾', '法路', '希斯崙', '迦米'] }, { father: ['simeon', 'clay', '西緬'], children: ['耶母利', '雅憫', '阿轄', '雅斤', '瑣轄', '掃羅'] }, { father: ['levi', 'sky', '利未'], children: ['革順', '哥轄', '米拉利'] },
    { father: ['man', 'moss', '革順'], children: ['立尼', '示每'] }, { father: ['elder', 'teal', '哥轄'], children: ['暗蘭', '以斯哈', '希伯倫', '烏薛'] }, { father: ['man', 'rose', '米拉利'], children: ['抹利', '母示'] },
    { father: ['amram', 'sky', '暗蘭'], children: ['亞倫', '摩西'] }, { father: ['man', 'plum', '以斯哈'], children: ['可拉', '尼斐', '細基利'] }, { father: ['man', 'wool', '烏薛'], children: ['米沙利', '以利撒反', '西提利'] },
    { father: ['aaron', 'sky', '亞倫'], children: ['拿答', '亞比戶', '以利亞撒', '以他瑪'] }, { father: ['man', 'plum', '可拉'], children: ['亞惜', '以利加拿', '亞比亞撒'] }, { father: ['levi', 'teal', '以利亞撒'], children: ['非尼哈'] },
  ], 5), [reuben, simeon, levi, gershon, kohath, merari, amram, izhar, uzziel, aaron, korah, eleazar] = families; followedLantern(families);
  const wives = people([['jochebed', amram.x - 1.2, -1.7, 'rose'], ['asenath', aaron.x - 1.2, -1.7, 'teal'], ['woman', eleazar.x - 1.2, -1.7, 'sun']], { sp: 2 }), jochebed = nameTag(wives[0], '約基別', 2.9), elisheba = nameTag(wives[1], '以利沙巴', 2.9); faceEveryone(wives, 'down');
  enter(1.4, 1.9, -5, Math.min(134, eleazar.x + 8), 4.6); await title(3); release(1.2, [6, 9.6, 7.6]); let finished = false;
  // 名字念到哪一家，就走到哪一家
  const readTo = (family, verse, hooks) => (async () => { bg(say(verse, { hold: 0.5, hooks }).then(() => finished = true)); finished = false; await toMarker(family.centre, 1.9, '再往前走', { color: '#ffd8a0' }); await until(() => finished); })();
  await readTo(reuben, 14, { 4: () => reuben.callFather(), ...callEach(reuben, 5, 0, 4) }); await readTo(simeon, 15, { 0: () => simeon.callFather(), ...callEach(simeon, 1, 0, 5), 7: () => simeon.call(5) });
  await readTo(levi, 16, { 0: () => levi.callFather(), ...callEach(levi, 4, 0, 3), 8: () => { age('利未', 137); play('chime'); } }); age(); await readTo(gershon, 17, { 0: () => gershon.callFather(), ...callEach(gershon, 2, 0, 2) });
  await readTo(kohath, 18, { 0: () => kohath.callFather(), ...callEach(kohath, 1, 0, 4), 6: () => { age('哥轄', 133); play('chime'); } }); age(); await readTo(merari, 19, { 0: () => merari.callFather(), ...callEach(merari, 1, 0, 2) });
  await readTo(amram, 20, { 0: () => amram.callFather(), 2: () => { showName(jochebed, 3); play('chime'); }, 4: () => { amram.call(0); later(0.7, () => amram.call(1)); play('light'); }, 6: () => { age('暗蘭', 137); play('chime'); } }); age();
  await readTo(izhar, 21, { 0: () => izhar.callFather(), ...callEach(izhar, 1, 0, 3) }); await readTo(uzziel, 22, { 0: () => uzziel.callFather(), ...callEach(uzziel, 1, 0, 3) }); await readTo(aaron, 23, { 0: () => aaron.callFather(), 3: () => { showName(elisheba, 3); play('chime'); }, ...callEach(aaron, 5, 0, 4) });
  await readTo(korah, 24, { 0: () => korah.callFather(), ...callEach(korah, 1, 0, 3) }); await readTo(eleazar, 25, { 1: () => eleazar.callFather(), 5: () => eleazar.call(0), 7: () => play('harp') });
  look(eleazar.centre, [6, 9.8, 8.2], { turn: 'side', up: [3.7, 3.2] }); const pair = vision([['human:aaron:down:sky', -1.2], ['human:moses:down:dim', 1.2]], eleazar.centre, skyHeight(6, 4.6), 1.3); await say(26, { hold: 1, hooks: { 0: () => play('light'), 3: () => play('rise'), 4: () => { bg(pair[0].form(1)); play('chime'); }, 5: () => bg(pair[1].form(1)) } }); await say(27, { hold: 2, hooks: { 2: () => play('step'), 3: () => { pair.forEach(shape => bg(shape.to(1.15, 1))); play('harp'); } } }); await fade(1, 1.8);
}

// ═════════ 四　拙口笨舌 ═════════
async function uncircumcisedLips() {
  const { moses, light } = nightWithTheLord({ stars: 1.4 }); enter(2, 1.9, -6, 24, 3.4); await title(4); await toMarker(7.2, 1.9, '走到摩西身邊', { color: '#ffe2a0' }); look(11.4, [6, 9.8, 8.2], { turn: 'side', up: [3.7, 3.2] }); const king = vision([['human:pharaoh:down:royal', 2, 1.2]], 11.4, skyHeight(6, 4.6));
  await say(28, { hold: 0.6, hooks: { 0: () => { play('light'); bg(light.to(1.4, 2)); } } }); await say(29, { hold: 1.2, hooks: { 1: () => { bg(light.to(2, 1.2)); play('light'); play('harp'); }, 3: () => play('chime'), 4: () => king.show() } });
  await say(30, { hold: 2.2, hooks: { 0: () => { moses.face('bow'); play('low'); }, 3: () => { moses.face('glum'); play('breath'); }, 4: () => { king.hide(1.8); play('low'); } } }); await wait(0.8); await fade(1, 2);
}

export const SCENES = [myCovenant, theyWouldNotListen, familiesOfLevi, uncircumcisedLips];
