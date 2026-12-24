// 埃及的場景：法老的宮、做工的地方、以色列人的家
import { Actor, DAY, above, carry, field, hall, onUpdate, people, plant, play, river, room, stage, talk, work } from './kit.js';

// ── 天色 ──
export const PALACE_NIGHT = { hemi: '#a8b4dc', key: '#b8c8f0', hemiI: 0.72, keyI: 0.6, top: '#241c2c', mid: '#3c3040', bot: '#5c4848', fog: '#40343c' };
export const WORK_DAY = { ...DAY, top: '#7c9cb8', mid: '#e8cc9c', bot: '#fcd8a0', fog: '#e4c898', key: '#ffe0a8' };
export const GREEN_DAY = { ...DAY, top: '#4c98d8', mid: '#dce0c0', bot: '#fff0bc', fog: '#e4e0b4' };
const COLUMNS = [-5.6, 3.4, 12.4, 21.4, 30];

// 法老的宮裡：法老坐在 x = 16
export function throneHall(environment = {}, options = {}) {
  const palace = hall(environment, { x1: 36, cols: COLUMNS, at: 15, ...options }); new Actor('throne', 16, -2.8, { scale: 1.06 });
  const pharaoh = people([['pharaoh', 16, -1.7, 'royal']], { sp: 2 })[0]; pharaoh.face('down'); return { palace, pharaoh, pharaohTag: talk('埃及王', above(pharaoh.p, 2.7)) };
}
// 積貨城的工地：牆在 x = 13 和 26，前面有泥坑和磚
export function buildingSite(environment = WORK_DAY, { stage = 1, ...options } = {}) {
  field({ ...environment }, { x0: -34, w: 110, hill: 0.2, n: 160, fl: 0, cr: 0, sun: [-0.12, 0.3], ...options }); plant([[-10, -5.6, 'olive'], [38, -5.6, 'olive'], [-15, 5.8, 'rock:1', 0.6], [34, 5.8, 'bush:1']]);
  const walls = [13, 25].map((x, index) => new Actor('storewall:' + (index ? Math.max(1, stage - 1) : stage), x, -4.6, { scale: 1.12 })); new Actor('mudpit', 4.4, -2.6, { scale: 1, shadow: false }); [[7.4, -3.2], [19, -3]].forEach(([x, z]) => new Actor('pile:raw', x, z, { scale: 0.8 }));
  return { walls, raise(level) { walls.forEach((wall, index) => wall.setArt('storewall:' + Math.max(1, level - index))); play('thud'); } };
}
// 做苦工的人：搬磚的來回走，和泥的彎著腰
export function labourers(count, startX, { spacing = 2.3, z = -1.4, garbs = ['ochre', 'clay', 'moss', 'dim', 'sky', 'ash'], range = 3.4 } = {}) {
  return people(Array.from({ length: count }, (_, index) => [['man', 'youth', 'elder', 'dan', 'gad', 'man'][index % 6], startX + index * spacing, z - (index % 3) * 0.7, garbs[index % garbs.length]]), { sp: 1.5 + (count % 3) * 0.1 }).map((worker, index) => {
    if (index % 3 === 1) { work(worker, 'glum', 2.4); worker.busy = false; return worker; }
    const load = carry('brick:raw', worker, 0.1, 1.62, { scale: 0.8, sink: 0 }), homeX = worker.p.x; let outward = index % 2 === 0; worker.busy = true;
    onUpdate(() => { load.mesh.visible = worker.a.mesh.visible; if (worker.busy && !worker.to) { outward = !outward; worker.rest = ['side', !outward]; worker.to = { x: homeX + (outward ? range : -range * 0.3), z: worker.p.z }; } }); worker.load = load; return worker;
  });
}
export const overseers = (positions, faceLeft = false) => people(positions.map(x => ['overseer', x, -1.9, 'linen']), { sp: 2 }).map(person => { person.rod = carry('staff', person, 0.42, 0.1, { scale: 0.72, sink: 0 }); person.face('side', faceLeft); return person; });
// 以色列人的家：泥磚屋，有燈
export const humbleRoom = (environment = {}, options = {}) => { const home = room({ hemiI: 0.7, keyI: 0.6, ...environment }, { door: 20, x1: 26, warmK: 30, lampsAt: [2, 12], ...options }); return home; };
export const nileBank = (environment, options = {}) => river({ ...GREEN_DAY, ...environment }, { sun: [-0.2, 0.26], ...options });
