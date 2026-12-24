// 典章：第二十一到二十三章反覆用到的地方和動作（幽暗之中、城門口、交東西、一天一年地過）
import { Actor, NIGHT2, bg, carry, enter, field, fly, groundAt, later, look, me, people, plant, play, presence, tweenEnv, wait } from './kit.js';
import { walkTo } from './troupe.js';
import { giveStaff } from './signs.js';
import { cloudBank } from './sinai.js';

// ── 神所在的幽暗之中：只有摩西在那裡，旅人看不見自己 ──
export function insideTheDarkness({ mosesX = 8.6, lightX = 14.2, centre = 11, from = 1 } = {}) {
  field({ ...NIGHT2, top: '#08080f', mid: '#141220', bot: '#2c2030', fog: '#120f1a', hemi: '#a8a0c0', hemiI: 0.72, keyI: 0.5, stars: 0, fogN: 14, fogF: 44 }, { x0: -34, w: 90, hill: 0.6, n: 30, fl: 0, cr: 0, sun: null, sky: 0 });
  [[-4, -6, 14], [6, -7.4, 16], [17, -6.4, 15], [27, -7, 14], [12, 4.6, 20]].forEach(([x, z, width], index) => cloudBank(x, z, width, { seed: index + 9, y: z > 0 ? -1.6 : 2.2, dark: '#07060c', pale: '#3a3044' }));
  const moses = giveStaff(people([['moses', mosesX, -0.8, 'dim']], { sp: 2 })[0]), light = presence(lightX, -3.2, 0.6, 14); moses.face('side'); bg(light.to(from, 0.1));
  enter(5, 1.9, -4, 24, 3.4); me.a.mesh.visible = false; look(centre, [6, 9.8, 8.4], { d: 0.1, turn: 'side', up: [3.8, 3.3] });
  return { moses, light, centre };
}

// ── 城門口：長老坐在那裡斷事 ──
export function townGate(x, environment, { judges = [['elder', -0.9, 'wool'], ['levi', 0.9, 'plum']], ...options } = {}) {
  field(environment, { x0: -34, w: 110, hill: 0.8, n: 240, fl: 0.08, cr: 0, sun: [-0.2, 0.28], ...options });
  [[x - 6.7, 'x'], [x, 'gate'], [x + 6.7, 'x']].forEach(([wallX, kind]) => new Actor('citywall:' + kind, wallX, -4.8, { scale: 1.14 })); [x - 10.4, x + 10.4].forEach((towerX, index) => new Actor('tower:' + (index + 1), towerX, -4.7, { scale: 1.02 }));
  [['house:4', -6, 1.4], ['house:1', -2.4, 2], ['house:3', 3.2, 1.8], ['house:6', 7, 1.3]].forEach(([name, dx, y]) => new Actor(name, x + dx, -7.8, { y, scale: 0.98 })); plant([[x - 14.6, -5.4, 'olive'], [x + 15, -5.6, 'olive']]);
  const seated = people(judges.map(([kind, dx, garb]) => [kind, x + dx, -2.5, garb]), { sp: 1.8 }); seated.forEach(judge => { new Actor('seat', judge.p.x, -2.62); judge.p.y = groundAt(judge.p.x, -2.5) + 0.34; judge.face('down'); });
  return { judges: seated, hear(side) { seated.forEach(judge => judge.face(side ? 'side' : 'down', side === 'left')); } };
}

// ── 把東西交到另一個人手裡 ──
export async function handOver(art, giver, receiver, { scale = 0.8, height = 0.86, keep = true, sound = 'clang' } = {}) {
  const item = new Actor(art, giver.p.x, giver.p.z + 0.25, { y: giver.p.y + height, scale, shadow: false, sink: 0 }); await fly(item, () => [receiver.p.x + 0.3, receiver.p.y + height - 0.1, receiver.p.z + 0.25], 1, 0.5); play(sound); item.remove();
  return keep ? receiver.holding = carry(art, receiver, 0.34, height - 0.2, { scale, sink: 0 }) : null;
}
export const letGo = person => { person.holding?.drop(); person.holding = null; };
// 一群人走進來、走出去
export const comeForward = (group, positions, z = -0.6) => Promise.all(group.map((person, index) => walkTo(person, positions[index], z - (index % 2) * 0.3, positions[index] < person.p.x)));
export const goAway = (group, x, step = 1.1) => group.forEach((person, index) => later(index * 0.18, () => bg(walkTo(person, x + Math.sign(x) * index * step, person.p.z, x < person.p.x))));

// ── 日子一天一天過、一年一年過：天色暗一下又亮起來 ──
export async function passDays(count, show, { day, night, half = 0.55, pause = 0.35 }) { for (let index = 1; index <= count; index++) { show(index); await wait(pause); await tweenEnv(night, half); await tweenEnv(day, half); } }

// ── 躺下、起來 ──（躺著的圖比較寬，用另一張圖代替站著的人）
export function lieDown(person) { person.to = null; person.a.mesh.visible = false; person.lying = new Actor(`human:${person.kind}:lie:${person.garb}`, person.p.x, person.p.z, { sink: 0.1 }); return person; }
export function getUp(person, pose = 'side', faceLeft = false) { person.lying?.remove(); person.lying = null; person.a.mesh.visible = true; person.face(pose, faceLeft); return person; }
