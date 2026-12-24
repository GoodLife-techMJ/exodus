// 出埃及記第四章：五幕。你手裡是甚麼 → 口才 → 回埃及去 → 住宿的地方 → 亞倫
import { Actor, Beast, DUSK2, GOLD, MORN, NIGHT2, P, R, bg, carry, enter, fade, field, figure, fire, flocks, fly, glint, glow, groundAt, later, look, onUpdate, people, petals, plant, play, presence, release, rig, say, setMood, sunTo, talk, title, toMarker, tween, tweenEnv, until, wait } from './kit.js';
import { GREEN_DAY } from './egypt.js';
import { faceEveryone, israelites, nameTag, portraitScale, showName, skyHeight, tremble, walkEveryone, walkTo } from './troupe.js';
import { burningBush } from './signs.js';

const BUSH_X = 14, HOREB_LIGHT = { ...DUSK2, top: '#2c3468', mid: '#8c5c74', bot: '#e89c74', fog: '#94687c', hemiI: 1, keyI: 1 };
function horeb(environment = HOREB_LIGHT, { sun = [-0.3, 0.1], bushStrength = 1 } = {}) {
  field({ ...environment }, { x0: -34, w: 100, hill: 1.6, n: 200, fl: 0.02, cr: 0, sun }); plant([[-8, -5.4, 'olive'], [24, -5.6, 'olive'], [-14, 5.8, 'rock:2', 0.7], [31, 5.8, 'rock:1', 0.7]]); [[4.6, -4.8, 1.1, 2], [20.4, -5, 1.3, 4], [27, -5.2, 1.2, 1]].forEach(([x, z, scale, kind]) => new Actor('rock:' + kind, x, z, { scale }));
  if (!bushStrength) return null; const bush = burningBush(BUSH_X, -2.9, { scale: 1.05 }), light = presence(BUSH_X, -3.4, 0.4, 7); bg(bush.to(bushStrength, 0.1)); bg(light.to(0.8, 0.1)); return { bush, light };
}
const mosesAt = (x, z = -0.9, faceLeft = false) => { const moses = people([['moses', x, z, 'dim']], { sp: 2.4 })[0]; moses.face('side', faceLeft); moses.holdStaff = () => { moses.staff = carry('staff', moses, 0.42, 0.1, { scale: 0.8, sink: 0 }); return moses.staff; }; return moses; };

// 三個神蹟：杖變作蛇、手變白、水變作血。摩西看見一次，亞倫在百姓面前又行一次
async function throwStaff(person, snakeX) { person.staff.off(); const staff = person.staff; await fly(staff, () => [snakeX, groundAt(snakeX, 0.2) - 0.3, 0.2], 0.6, 1.2); staff.remove(); play('thud'); const snake = new Actor('snake:crawl', snakeX, 0.2, { anim: true, fps: 7, birth: 0.2, edge: '#a8f0a0' }); bg(snake.birth(0.5)); let direction = 1; onUpdate(dt => { snake.frame(dt); if (!snake.held) { snake.p.x += dt * 0.5 * direction; if (Math.abs(snake.p.x - snakeX) > 1) direction = snakeX > snake.p.x ? 1 : -1; snake.flip = direction < 0; } }); person.snake = snake; }
async function takeSnake(person) { const { snake } = person; snake.held = true; await tween(0.8, t => { snake.p.y = groundAt(snake.p.x, 0.2) + t * 0.8; snake.u.uBirth.value = Math.max(0.001, 1 - t); }); snake.remove(); person.holdStaff(); glint(person.p.x + 0.5, person.p.y + 1.4, person.p.z + 0.3, '#ffe2a0', 16); play('chime'); }

// ═════════ 一　你手裡是甚麼 ═════════
async function whatIsInYourHand() {
  const { light } = horeb(); setMood('light'); const moses = mosesAt(9.8); moses.holdStaff(); const scale = portraitScale(), low = skyHeight(5.8, 4.4), doubters = ['man:glum:ochre', 'elder:glum:wool', 'woman:glum:teal', 'man:glum:clay'].map((art, index) => figure('human:' + art, 11.4 + (index - 1.5) * 1.6 * scale, low, -3.2, { k: 0.95 * (scale + 0.12) }));
  enter(2, 1.9, -6, 26, 3.4); await title(1); await toMarker(7, 1.9, '走到摩西身邊', { color: '#ffe2a0' }); look(11.4, [6, 9.8, 8], { turn: 'side', up: [3.6, 3.1] });
  await say(1, { hold: 1, hooks: { 0: () => moses.face('down'), 1: () => { doubters.forEach((shape, index) => later(index * 0.14, () => bg(shape.form(0.8)))); play('low'); }, 4: () => { moses.face('glum'); play('breath'); } } }); doubters.forEach(shape => bg(shape.fade(1)));
  await say(2, { hold: 1, hooks: { 0: () => moses.face('side'), 1: () => { play('light'); bg(light.to(1.2, 1)); }, 3: () => { play('chime'); glint(moses.p.x + 0.4, moses.p.y + 1.6, moses.p.z + 0.2, '#ffe2a0', 14); } } });
  await say(3, { hold: 1, hooks: { 2: () => bg(throwStaff(moses, 12)), 3: () => play('breath'), 4: () => { moses.sp = 4; bg(walkTo(moses, 6.2, -1.3, true)); play('heart'); later(1.4, () => moses.face('side')); } } });
  await say(4, { hold: 0.8, hooks: { 1: () => { moses.sp = 2; bg(walkTo(moses, 11, -0.4)); }, 3: () => bg(until(() => !moses.to).then(() => takeSnake(moses))) } }); await until(() => !moses.to); await wait(0.6);
  await say(5, { hold: 1.2, hooks: { 1: () => { play('light'); bg(light.to(1.5, 1.4)); }, 3: () => play('star'), 4: () => play('star'), 5: () => play('star'), 6: () => play('harp') } });
  const hand = kind => figure('hand:' + kind, 11.4, low - 0.2, -3.2, { k: 0.86 * (scale + 0.2), color: kind === 'snow' ? '#ffffff' : '#ffe2c0' }), before = hand('skin'), whitened = hand('snow'), restored = hand('skin');
  await say(6, { hold: 1.2, hooks: { 1: () => { moses.face('down'); bg(before.form(1)); }, 2: () => { bg(before.fade(0.8)); play('breath'); }, 4: () => { bg(whitened.form(1)); play('low'); }, 6: () => { tremble([moses]); play('heart'); }, 7: () => bg(whitened.to(1.1, 1)) } });
  await say(7, { hold: 1.2, hooks: { 1: () => play('light'), 2: () => { bg(whitened.fade(0.9)); play('breath'); }, 5: () => { bg(restored.form(1)); }, 7: () => { play('chime'); glint(11.4, low + 1.4, -3, '#ffe9b0', 20); moses.face('side'); } } }); bg(restored.fade(1.2));
  await say(8, { hold: 0.8, hooks: { 2: () => play('low'), 5: () => play('chime') } }); const jar = figure('jar', 11.4, low + 1.2, -3.1, { k: 0.9 * (scale + 0.2) }), water = new Actor('puddle:water', 11.6, 0.5, { scale: 1.2, shadow: false, birth: 0.001 }), blood = new Actor('puddle:blood', 11.6, 0.52, { scale: 1.2, shadow: false, birth: 0.001 });
  const pour = (colour, seconds) => bg(tween(seconds, () => { for (let index = 0; index < 2; index++) P().emit({ x: 11.6 + (R() - 0.5) * 0.4, y: low + 1.2, z: 0.4, vy: -1.6, g: 5, life: 1.2, size: 0.07, color: colour, bright: 1.1 }); }));
  await say(9, { hold: 2, hooks: { 0: () => play('low'), 3: () => bg(jar.form(1)), 5: () => { pour('#a8dcf4', 1.6); play('splash'); later(0.6, () => bg(water.birth(0.8))); }, 7: () => { bg(blood.birth(1.4)); pour('#c84040', 1); }, 8: () => { play('low'); bg(jar.fade(1.2)); } } }); await fade(1, 1.6);
}

// ═════════ 二　口才 ═════════
async function slowOfSpeech() {
  const { bush, light } = horeb({ ...NIGHT2, stars: 1, hemiI: 0.9 }, { sun: null }); setMood('light'); const moses = mosesAt(10.4), scale = portraitScale(), low = skyHeight(6, 4.6); moses.holdStaff(); moses.face('glum');
  enter(3, 1.9, -6, 26, 3.4); await title(2); await toMarker(7.6, 1.9, '走到摩西身邊', { color: '#ffe2a0' }); look(11.4, [6, 9.8, 8.2], { turn: 'side', up: [3.7, 3.2] });
  await say(10, { hold: 1, hooks: { 1: () => play('low'), 3: () => tremble([moses]), 7: () => { moses.face('glum'); play('breath'); } } }); moses.face('side');
  const faces = ['man:down:ochre', 'woman:down:rose', 'elder:down:wool', 'youth:down:sky', 'crone:down:plum'].map((art, index) => figure('human:' + art, 11.4 + (index - 2) * 1.6 * scale, low, -3.2, { k: 0.95 * (scale + 0.12) }));
  await say(11, { hold: 1.4, hooks: { 0: () => { play('light'); bg(light.to(1.3, 1.4)); }, 1: () => { bg(faces[0].form(0.8)); play('heart'); }, 2: () => bg(faces[1].form(0.8)), 3: () => bg(faces[2].form(0.8)), 4: () => bg(faces[3].form(0.8)), 5: () => bg(faces[4].form(0.8)), 6: () => { bg(light.to(1.9, 1.4)); bg(bush.to(1.4, 1)); play('light'); }, 7: () => play('harp') } }); faces.forEach(shape => bg(shape.fade(1.2)));
  await say(12, { hold: 1, hooks: { 0: () => play('step'), 1: () => { play('chime'); glint(moses.p.x, moses.p.y + 1.6, moses.p.z + 0.3, '#ffe2a0', 18); } } }); await say(13, { hold: 1, hooks: { 1: () => { moses.face('bow'); play('low'); }, 3: () => play('breath') } });
  // 發怒：火光猛然亮起來
  const aaron = figure('human:aaron:side:sky', 11.4 - 3.4 * scale, low, -3.2, { k: 1.15 * (scale + 0.12) }), aaronTag = talk('亞倫', v => v.set(aaron.shape.p.x, low + 2.5 * (scale + 0.12), -3));
  await say(14, { hold: 1.2, hooks: { 0: () => { play('rumble'); bg(bush.to(1.7, 0.6)); bg(light.to(2.3, 0.6)); bg(tween(1.6, t => rig.shake = 0.3 * Math.sin(t * Math.PI))); }, 1: () => play('thunder'), 3: () => { bg(aaron.form(1)); showName(aaronTag, 3); }, 4: () => { play('chime'); bg(bush.to(1.1, 2)); bg(light.to(1.1, 2)); moses.face('side'); }, 5: () => { play('step'); bg(tween(4, t => aaron.shape.p.x = 11.4 - 3.4 * scale + t * 2.6 * scale, t => t)); }, 7: () => play('harp') } });
  const people2 = ['man:up:ochre', 'woman:up:teal', 'elder:up:wool'].map((art, index) => figure('human:' + art, 11.4 + (index * 1.3 + 0.9) * scale, low - 0.2, -3.2, { k: 0.85 * (scale + 0.12) }));
  await say(15, { hold: 1, hooks: { 0: () => play('chime'), 2: () => play('light') } }); await say(16, { hold: 1.4, hooks: { 0: () => people2.forEach((shape, index) => later(index * 0.15, () => bg(shape.form(0.8)))), 1: () => play('say2'), 4: () => play('light') } }); people2.forEach(shape => bg(shape.fade(1))); bg(aaron.fade(1));
  await say(17, { hold: 2, hooks: { 0: () => { moses.face('down'); play('chime'); moses.staff.u.uTint.value.set('#ffb860').multiplyScalar(0.5); glint(moses.p.x + 0.5, moses.p.y + 1.8, moses.p.z + 0.3, '#ffe9b0', 26); }, 1: () => play('harp') } }); await fade(1, 1.6);
}

// ═════════ 三　回埃及去 ═════════
async function returnToEgypt() {
  { field({ ...GOLD, top: '#5c88c0' }, { x0: -34, w: 100, hill: 1, n: 240, fl: 0.02, cr: 0, sun: [-0.24, 0.16] }); setMood('rest'); new Actor('tent:3', 10, -4.4, { scale: 1.16 }); new Actor('tent:1', 18.4, -4.6, { scale: 1 }); plant([[-8, -5.4, 'palm'], [26, -5.4, 'fig'], [-14, 5.8, 'rock:2', 0.7]]); flocks(6, 21, -2.6, 4); const jethro = people([['jethro', 12.6, -1.2, 'ochre']], { sp: 2 })[0], jethroTag = nameTag(jethro, '葉忒羅'), moses = mosesAt(3.4); moses.holdStaff(); jethro.face('side', true);
    enter(0, 1.9, -6, 26, 3.6); await title(3); bg(walkTo(moses, 11)); await toMarker(7.2, 1.9, '跟著摩西回到岳父那裡', { color: '#ffd8a0' }); look(11.6, [5.6, 9, 7.2], { turn: 'side' });
    await say(18, { hold: 1.4, hooks: { 1: () => showName(jethroTag, 2.6), 4: () => play('breath'), 6: () => { moses.face('glum'); play('low'); }, 7: () => { moses.face('side'); jethro.face('down'); }, 9: () => { jethro.face('side', true); play('harp'); } } }); await fade(1, 1.4); }
  // 帶著妻子和兩個兒子上路
  field({ ...MORN }, { x0: -34, w: 118, hill: 1.1, n: 220, fl: 0.02, cr: 0, sun: [0.26, 0.12], path: 0.6 }); setMood('dust'); plant([[-8, -5.4, 'palm'], [19, -5.6, 'fig'], [40, -5.4, 'olive'], [-14, 5.8, 'rock:2', 0.7], [28, 5.8, 'rock:1', 0.7]]); const moses = mosesAt(6.4, -0.8), staff = moses.holdStaff(), light = presence(8, -3, 0.36, 7);
  const donkey = new Beast('donkey', 2.6, -1.4, { sp: 1.9 }), elder = people([['gershom', 4.4, -1.1, 'sky', 0.6]], { sp: 1.9 })[0]; elder.face('side'); moses.sp = 1.9; carry('human:zipporah:side:clay', donkey, -0.1, 0.96, { scale: 0.84, sink: 0 }); carry('human:eliezer:side:moss', donkey, 0.5, 1.04, { scale: 0.46, sink: 0 });
  enter(1.4, 1.9, -5, 44, 3.2); look(7.4, [6, 9.8, 8], { d: 0.1, turn: 'side' }); await fade(0, 1.4); bg(light.to(0.7, 2));
  await say(19, { hold: 0.8, hooks: { 0: () => play('light'), 3: () => play('breath'), 5: () => play('low') } }); bg(light.to(0, 1.4)); const familyTag = nameTag({ p: { get x() { return donkey.p.x; }, get y() { return donkey.p.y + 0.6; }, get z() { return donkey.p.z; } } }, '西坡拉'); release(1.2, [6, 9.6, 7.8]);
  const march = distance => { bg(walkTo(moses, moses.p.x + distance)); bg(walkTo(elder, elder.p.x + distance)); donkey.to = [donkey.p.x + distance, donkey.p.z]; }; march(20); let told = false;
  bg(say(20, { hold: 1, hooks: { 0: () => { showName(familyTag, 2.4); play('step'); }, 4: () => { staff.u.uTint.value.set('#ffb860').multiplyScalar(0.5); play('chime'); glint(moses.p.x + 0.5, moses.p.y + 1.8, moses.p.z + 0.3, '#ffe9b0', 20); } } }).then(() => told = true)); await toMarker(23, 1.9, '跟著他們往埃及走', { color: '#ffd8a0' }); await until(() => told && !moses.to);
  look(26.4, [6, 9.8, 8.2], { turn: 'side', up: [3.7, 3.2] }); const scale = portraitScale(), low = skyHeight(6, 4.6), king = figure('human:pharaoh:down:royal', 26.4 + 2.4 * scale, low, -3.2, { k: 1.2 * (scale + 0.12), color: '#ffd8a0' }), child = figure('human:boy:down:wool', 26.4 - 2.4 * scale, low, -3.2, { k: 0.9 * (scale + 0.12) }); light.x = 26.4; bg(light.to(0.9, 2)); moses.face('up');
  await say(21, { hold: 1, hooks: { 0: () => play('light'), 3: () => { bg(king.form(1)); play('rise'); }, 5: () => play('low'), 7: () => { bg(king.to(0.6, 1)); play('thud'); } } });
  await say(22, { hold: 1, hooks: { 1: () => { bg(light.to(1.3, 1)); play('light'); }, 2: () => { bg(child.form(1)); play('harp'); }, 3: () => play('chime') } });
  bg(tweenEnv({ ...DUSK2 }, 4)); bg(sunTo(0.26, 0.02, 4, 1)); await say(23, { hold: 2, hooks: { 1: () => bg(child.to(1.1, 1)), 3: () => { play('low'); bg(king.to(0.9, 1)); }, 5: () => { play('low'); bg(king.fade(2)); bg(child.fade(2)); moses.face('glum'); } } }); await fade(1, 1.8);
}

// ═════════ 四　住宿的地方 ═════════
async function lodgingPlace() { // 照經文念，畫面只留一盞燈和一道光
  field({ ...NIGHT2, stars: 0.6, hemiI: 0.8 }, { x0: -34, w: 96, hill: 1, n: 180, fl: 0, cr: 0, sun: null }); setMood('hold'); new Actor('house:2', 13.4, -4.8, { scale: 1.04 }); plant([[-8, -5.4, 'palm'], [23, -5.6, 'fig'], [-14, 5.8, 'rock:2', 0.7]]); const fireplace = fire(7.4, -1.6, 0.75, 0.56, 1); glow(7.4, 2.4, -0.8, () => fireplace.k, { k: 22, dist: 15 });
  new Beast('donkey', 18.6, -2.4, { sp: 1 }); const moses = mosesAt(11.4, -1.1), wife = people([['zipporah', 9.6, -1.2, 'clay']], { sp: 2.2 })[0], sons = people([['gershom', 8.6, -1.6, 'sky', 0.6], ['eliezer', 5.6, -1.4, 'moss', 0.5]], { sp: 2 }), wifeTag = nameTag(wife, '西坡拉'), light = presence(13.6, -3, 0.5, 9); moses.face('sit'); wife.face('sit'); faceEveryone(sons, 'sit');
  enter(0, 1.9, -6, 24, 3.2); await title(4); await toMarker(5, 1.9, '走到他們住宿的地方', { color: '#c8d8f0' }); look(10, [5.8, 9.2, 7.6], { turn: 'side' });
  await say(24, { hold: 1.4, hooks: { 0: () => play('breath'), 2: () => { bg(light.to(1.4, 1)); play('thunder'); moses.face('bow'); wife.face('side'); }, 3: () => { play('heart'); bg(tween(3, t => fireplace.k = 1 - 0.7 * t)); } } });
  await say(25, { hold: 1.4, hooks: { 0: () => { showName(wifeTag, 2.4); play('step'); }, 1: () => { const flint = new Actor('flint', wife.p.x + 0.6, -0.8, { y: 2, scale: 0.8, shadow: false }); glint(wife.p.x + 0.6, 2.2, -0.7, '#d8e8f8', 12); play('clang'); later(1.4, () => flint.remove()); }, 2: () => { bg(fade(0.8, 0.8)); play('low'); }, 3: () => { play('thud'); bg(fade(0.1, 1.8)); bg(walkTo(wife, 10.4, -1)); }, 5: () => play('heart') } });
  await say(26, { hold: 2.2, hooks: { 1: () => { bg(light.to(0, 2.4)); play('breath'); bg(tween(2.4, t => fireplace.k = 0.3 + 0.7 * t)); moses.face('glum'); later(1.6, () => moses.face('down')); }, 2: () => wife.face('down'), 4: () => play('low') } }); await fade(1, 1.8);
}

// ═════════ 五　亞倫 ═════════
async function aaronComes() {
  { horeb({ ...GOLD, top: '#5c80b8', mid: '#e0b08c' }, { bushStrength: 0, sun: [-0.24, 0.16] }); setMood('life'); const moses = mosesAt(16.4, -0.9, true), aaron = people([['aaron', 0, -1, 'sky']], { sp: 2.6 })[0], aaronTag = nameTag(aaron, '亞倫'); moses.holdStaff(); aaron.face('side');
    enter(-3, 1.9, -7, 26, 3.8); await title(5); let called = false; bg((async () => { await say(27, { to: 2, hold: 0.4, hooks: { 0: () => { play('light'); showName(aaronTag, 2.4); }, 1: () => aaron.face('up'), 2: () => aaron.face('side') } }); called = true; })()); await toMarker(4, 1.9, '跟亞倫一起往曠野去', { color: '#ffd8a0' }); await until(() => called); look(10.8, [6, 9.6, 7.6], { turn: 'side' }); bg(walkTo(aaron, 10.2)); bg(walkTo(moses, 11.2, -0.9, true));
    await say(27, { from: 3, hold: 1.2, hooks: { 3: () => play('step'), 5: () => { play('harp'); petals(26, 10.8, 8, ['#ffe9b0', '#ffc6d4', '#fff6d8']); } } }); await until(() => !aaron.to && !moses.to);
    await say(28, { hold: 1.4, hooks: { 1: () => { play('breath'); moses.face('down'); later(1, () => moses.face('side', true)); }, 4: () => { moses.staff.u.uTint.value.set('#ffb860').multiplyScalar(0.4); play('chime'); }, 5: () => aaron.face('up') } }); await fade(1, 1.4); }
  // 埃及，以色列的眾長老和百姓面前
  field({ ...GREEN_DAY, ...DUSK2, hemiI: 1.15 }, { x0: -34, w: 104, hill: 0.3, n: 700, fl: 0.2, cr: 0.03, sun: [-0.26, 0.05] }); setMood('hold'); plant([[-9, -5.4, 'fig'], [28, -5.6, 'olive'], [-14, 5.8, 'bush:2']]); [[4, 2], [18, 4]].forEach(([x, kind]) => new Actor('house:' + kind, x, -4.8, { scale: 0.96 })); const aaron = people([['aaron', 9.6, -1, 'sky']], { sp: 2.4 })[0], moses = mosesAt(8.2, -1.2), elders = people([['elder', 13.6, -1.2, 'wool'], ['man', 14.8, -1.6, 'ochre'], ['elder', 16, -1.1, 'clay'], ['israel', 17.2, -1.6, 'plum'], ['man', 18.4, -1.1, 'moss']], { sp: 2.4 }), crowd = israelites(14, 13, { spacing: 1.05, z: -2.3, spread: 1, hidden: true, offset: 1 }); aaron.face('side'); faceEveryone(elders, 'side', true); faceEveryone(crowd, 'side', true);
  aaron.holdStaff = () => { aaron.staff = carry('staff', aaron, 0.42, 0.1, { scale: 0.8, sink: 0 }); }; aaron.holdStaff(); elders.forEach(person => { person.p.x += 9; }); enter(3.4, 1.9, -5, 28, 3.6); await fade(0, 1.4); bg(walkEveryone(elders, 13.6, { spacing: 1.2, faceLeft: true }));
  let gathered = false; bg(say(29, { hold: 0.8, hooks: { 1: () => play('step'), 2: () => play('chime') } }).then(() => gathered = true)); await toMarker(6.4, 1.9, '走到摩西和亞倫身邊', { color: '#ffd8a0' }); await until(() => gathered && !elders[4].to); look(12.6, [6, 9.8, 8], { turn: 'side' }); crowd.appear(0.7, 0.1);
  await say(30, { hold: 1.2, hooks: { 1: () => play('breath'), 3: () => play('say2'), 4: () => { bg(throwStaff(aaron, 11.6)); }, 5: () => { tremble(elders); play('heart'); later(1.6, () => bg(takeSnake(aaron))); } } }); await wait(1.6); const light = presence(13, -3.4, 0.5, 9);
  await say(31, { hold: 3, hooks: { 0: () => { play('rise'); faceEveryone(elders, 'down'); faceEveryone(crowd, 'down'); }, 2: () => { bg(light.to(1.2, 2)); play('light'); }, 4: () => { faceEveryone(elders, 'up'); faceEveryone(crowd, 'up'); play('heart'); }, 5: () => { [...elders, ...crowd].forEach((person, index) => later(index * 0.07, () => person.face('bow', true))); aaron.face('bow'); moses.face('bow'); play('harp'); petals(36, 13, 16, ['#ffe9b0', '#fff6d8']); } } }); await fade(1, 2);
}

export const SCENES = [whatIsInYourHand, slowOfSpeech, returnToEgypt, lodgingPlace, aaronComes];
