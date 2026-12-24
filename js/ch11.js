// 出埃及記第十一章：兩幕。再一樣的災殃 → 約到半夜
import { Actor, DUSK2, NIGHT2, bg, enter, fade, field, figure, fly, later, look, memphis, people, plant, play, presence, say, setMood, title, toMarker, tween, wait } from './kit.js';
import { courtroom } from './egypt.js';
import { faceEveryone, israelites, portraitScale, skyHeight, tremble, walkTo } from './troupe.js';

const vision = (list, centre, height, colour = '#ffe2a0') => { const scale = portraitScale(), shapes = list.map(([art, offset, size = 1]) => figure(art, centre + offset * scale, height, -2.9, { k: size * (scale + 0.12), color: colour })); shapes.show = (gap = 0.14) => shapes.forEach((shape, index) => later(index * gap, () => bg(shape.form(0.8)))); shapes.hide = (seconds = 1.2) => shapes.forEach(shape => bg(shape.fade(seconds))); return shapes; };

// ═════════ 一　再一樣的災殃 ═════════
async function oneMorePlague() {
  { field({ ...NIGHT2, stars: 1.3 }, { x0: -34, w: 96, hill: 0.4, n: 500, fl: 0.1, cr: 0, sun: null }); setMood('light'); plant([[-8, -5.4, 'fig'], [21, -5.6, 'olive'], [-14, 5.8, 'bush:2']]); [[2.4, 2], [24, 4]].forEach(([x, kind]) => new Actor('house:' + kind, x, -5, { scale: 0.92 })); const moses = people([['moses', 10, -1.1, 'dim']], { sp: 2.2 })[0], light = presence(12.6, -3, 0.5, 9); moses.face('side'); bg(light.to(0.6, 0.1));
    enter(1, 1.9, -6, 24, 3.4); await title(1); await toMarker(6.8, 1.9, '走到摩西身邊', { color: '#ffe2a0' }); look(11.4, [6, 9.8, 8.2], { turn: 'side', up: [3.7, 3.2] }); await say(1, { hold: 1, hooks: { 0: () => { play('light'); bg(light.to(1.4, 1.6)); }, 1: () => play('low'), 4: () => play('chime'), 6: () => { bg(light.to(1.9, 1)); play('step'); } } });
    const gifts = vision([['human:woman:down:teal', -2.6], ['silvercup', -1.1, 0.9], ['gem:gold', 0.2, 0.9], ['silvercup', 1.4, 0.9], ['human:man:down:ochre', 2.9]], 11.4, skyHeight(6, 4.6)); await say(2, { hold: 1.2, hooks: { 0: () => play('chime'), 1: () => { bg(gifts[0].form(0.7)); bg(gifts[4].form(0.7)); }, 2: () => { [1, 2, 3].forEach((index, order) => later(order * 0.2, () => { bg(gifts[index].form(0.6)); play('star'); })); } } }); await fade(1, 1.4); }
  // 百姓向鄰舍要金器銀器
  memphis({ ...DUSK2, hemiI: 1.05, keyI: 1.1 }); setMood('rest'); const neighbours = people([['egypt', 8.6, -1.2, 'linen'], ['egyptw', 12.6, -1.4, 'linen'], ['egypt', 16.4, -1.2, 'linen']], { sp: 1.8 }), guests = people([['woman', 2.4, -1, 'rose'], ['man', 3.6, -1.6, 'ochre'], ['wife', 4.6, -1, 'teal']], { sp: 2.4 }), moses = people([['moses', 27, -1.6, 'dim']], { sp: 1.8 })[0]; faceEveryone(neighbours, 'side', true); [7.2, 11.2, 15].forEach((x, index) => bg(walkTo(guests[2 - index], x)));
  enter(6.9, 1.9, -5, 30, 3.4); look(12.2, [6, 9.6, 7.8], { d: 0.1, turn: 'side' }); await fade(0, 1.4); await say(3, { hold: 2, hooks: { 0: () => play('chime'), 1: () => { neighbours.forEach((person, index) => later(index * 0.3, () => { const gift = new Actor(index === 1 ? 'silvercup' : 'gem:gold', person.p.x, person.p.z + 0.1, { y: person.p.y + 1.1, shadow: false, scale: 0.8 }), guest = guests[2 - index]; bg(fly(gift, () => [guest.p.x + 0.2, guest.p.y + 1, guest.p.z + 0.1], 0.9, 0.6)); play('star'); })); }, 2: () => { bg(walkTo(moses, 19.4, -1.5, true)); play('step'); }, 3: () => faceEveryone(neighbours, 'side'), 5: () => { play('harp'); neighbours[2].face('bow'); } } }); await fade(1, 1.6);
}

// ═════════ 二　約到半夜 ═════════
async function aboutMidnight() {
  const { palace, pharaoh, officials, moses, aaron } = courtroom({ hemiI: 0.62, keyI: 0.5, top: '#1c1828', mid: '#2c2434', bot: '#443438', fog: '#2c2430' }), scale = portraitScale(), high = skyHeight(5.8, 4.4); setMood('hold');
  enter(0, 1.8, -6, 30, 3.6); await title(2); await toMarker(5.8, 1.8, '站到摩西身邊', { color: '#c8d0f0' }); look(12.8, [6, 9.6, 7.6], { turn: 'side' }); const moon = figure('moon', 12.8, high + 0.4, -2.9, { k: 1.1 * scale, color: '#d8e0ff' });
  await say(4, { hold: 1, hooks: { 0: () => moses.face('up'), 1: () => play('low'), 2: () => { bg(moon.form(1.6)); play('light'); bg(tween(2.4, t => palace.lit.k = 1 - 0.45 * t)); }, 4: () => play('breath') } });
  await say(5, { hold: 1.2, hooks: { 0: () => moses.face('side'), 1: () => { play('low'); pharaoh.face('up'); }, 4: () => play('low'), 6: () => { play('low'); faceEveryone(officials, 'glum', true); } } }); await say(6, { hold: 1.4, hooks: { 1: () => { tremble(officials); play('low'); }, 3: () => play('breath') } });
  await say(7, { hold: 1.2, hooks: { 0: () => play('chime'), 2: () => play('breath'), 5: () => { play('light'); play('harp'); } } }); await say(8, { hold: 1.4, hooks: { 0: () => play('low'), 1: () => { faceEveryone(officials, 'bow', true); play('step'); }, 2: () => play('chime'), 4: () => play('step'), 6: () => { bg(moon.fade(1.4)); play('thud'); moses.face('side', true); aaron.face('side', true); }, 7: () => { bg(walkTo(moses, -7, moses.p.z, true)); bg(walkTo(aaron, -5.6, aaron.p.z, true)); play('step'); } } });
  await wait(0.6); await fade(1, 1.4);
  // 摩西和亞倫走出去，在夜裡
  field({ ...NIGHT2, stars: 1.4 }, { x0: -34, w: 96, hill: 0.4, n: 500, fl: 0.1, cr: 0, sun: null }); setMood('night'); plant([[-8, -5.4, 'fig'], [22, -5.6, 'olive']]); [[3, 2], [14, 4], [19, 2]].forEach(([x, kind]) => new Actor('house:' + kind, x, -5, { scale: 0.92 })); const [brother, leader] = people([['aaron', 9.6, -1, 'sky'], ['moses', 8.4, -1.2, 'dim']], { sp: 2.2 }), light = presence(12, -3, 0.44, 8), crowd = israelites(6, 14.4, { spacing: 1.1, z: -1.4, adultsOnly: true }); faceEveryone([brother, leader], 'side'); faceEveryone(crowd, 'side', true);
  enter(2.6, 1.9, -5, 26, 3.4); look(11.4, [6, 9.8, 8.2], { d: 0.1, turn: 'side' }); await fade(0, 1.4); await say(9, { hold: 1, hooks: { 0: () => { play('light'); bg(light.to(1.3, 1.6)); }, 2: () => play('chime') } }); await say(10, { hold: 2.4, hooks: { 1: () => play('step'), 2: () => play('star'), 4: () => { play('low'); bg(light.to(0.5, 2)); }, 6: () => { faceEveryone(crowd, 'glum'); play('breath'); } } }); await fade(1, 1.8);
}

export const SCENES = [oneMorePlague, aboutMidnight];
