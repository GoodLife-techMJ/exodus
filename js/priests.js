// 祭司和獻祭：亞倫和他四個兒子、從旁邊看的院子、壇上的火和煙。第二十八到三十章共用
import { P, R, field, fire, glint, lerp, onUpdate, people, play, tween, wait } from './kit.js';
import { walkTo } from './troupe.js';
import { buildCourt, buildTabernacle } from './tabernacle.js';

// ── 亞倫和他四個兒子（照出生的次序：拿答、亞比戶、以利亞撒、以他瑪）──
export const PRIEST_SONS = [['nadab', 'teal', '拿答'], ['abihu', 'clay', '亞比戶'], ['eleazar', 'moss', '以利亞撒'], ['ithamar', 'ochre', '以他瑪']];
export function priesthood(x, { z = -1, spacing = 1.1, robed = false, speed = 2.2, stagger = 0.4 } = {}) {
  const dressed = kind => robed ? kind + 'Robed' : kind, [aaron, ...sons] = people([[dressed('aaron'), x, z, robed ? 'azure' : 'sky'], ...PRIEST_SONS.map(([kind, garb], index) => [dressed(kind), x + (index + 1) * spacing, z - (index % 2 ? 0 : stagger), robed ? 'linen' : garb])], { sp: speed }); const all = [aaron, ...sons];
  return { aaron, sons, all, face: (pose, left = false) => all.forEach(person => person.face(pose, left)), move: (toX, toZ = z, left = false) => Promise.all(all.map((person, index) => walkTo(person, toX + index * spacing, toZ - (index % 2 ? 0 : stagger * (index > 0)), left))) };
}
// 穿上聖衣：換成穿好的樣子
export function robe(person) { if (person.kind.endsWith('Robed')) return Promise.resolve(); person.kind += 'Robed'; glint(person.p.x, person.p.y + 1.2, person.p.z + 0.3, '#fff0c0', 22); return person.wear(person.kind === 'aaronRobed' ? 'azure' : 'linen'); }
// 把手按在頭上：站到牲口旁邊低頭
export const layHands = group => group.forEach(person => { person.face('side'); });

// ── 從旁邊看的院子：壇在左邊，會幕門口在右邊。靠近我們的那一面帷子不掛，好看見裡面 ──
export function courtFromSide(door, environment, { z = -5.4, size = 0.5, far = true, ...options } = {}) {
  field(environment, { x0: door - 58, w: 130, z0: -74, d: 104, hill: 0.24, n: 0, fl: 0, cr: 0, sun: null, ...options }); const tent = buildTabernacle(door, z, { turn: 0 }).stand(), court = buildCourt(tent); tent.screen.set(1); tent.veil.set(1);
  if (far) ['south', 'west', 'eastLeft'].forEach(part => { const { posts, feet, sheets } = court[part]; posts.all(); feet.all(); sheets.forEach(sheet => sheet.set(1)); });
  const place = (art, along, side, scale) => { const piece = tent.furnish(art, along, side, { size: scale }); piece.u.uBirth.value = 1; return piece; }, altar = place('bronzealtar:4', -20, 5.4, size), laver = place('laver:3', -9, 3.4, size * 0.9); return { tent, court, altar, laver, door, altarX: tent.at(-20).x, laverX: tent.at(-9).x, altarZ: tent.at(-20, 0, 5.4).z };
}
// ── 壇上的火和煙：只看得見火和往上升的煙 ──
export function altarFire(altar, { size = 1, smoke = '#d8c8b4' } = {}) {
  const { x, y, z } = altar.p, flame = fire(x, z + 0.05, y + altar.h * 0.72, size), burning = { k: 0, flame }; flame.k = 0; onUpdate(dt => { if (R() < dt * 22 * burning.k) P().emit({ x: x + (R() - 0.5) * altar.w * 0.3, y: y + altar.h * 1.1, z: z + 0.1, vx: 0.24, vy: 1.4 + R() * 0.8, life: 6, size: 0.07 + R() * 0.07, color: smoke, bright: 0.75, solid: 0.55, sw: 0.6 }); });
  burning.to = (value, seconds = 1.6) => { if (value > burning.k) play('fire'); const from = burning.k; return tween(seconds, t => { burning.k = lerp(from, value, t); flame.k = Math.min(1.4, burning.k); }); }; return burning;
}
// ── 遠處的一道煙（營外）──
export function distantSmoke(x, y, z, { colour = '#a89c94' } = {}) { const column = { k: 0 }; onUpdate(dt => { if (R() < dt * 16 * column.k) P().emit({ x: x + (R() - 0.5) * 0.8, y, z, vx: 0.3, vy: 1 + R() * 0.6, life: 8, size: 0.1 + R() * 0.1, color: colour, bright: 0.7, solid: 0.5, sw: 0.4 }); }); column.to = (value, seconds = 2) => { const from = column.k; return tween(seconds, t => { column.k = lerp(from, value, t); }); }; return column; }
// ── 袍子上的鈴鐺：走動的時候一直響 ──
export function ringing(person, { every = 0.42 } = {}) { const bells = { on: true }; let wait = 0, x = person.p.x, z = person.p.z; onUpdate(dt => { const moved = Math.hypot(person.p.x - x, person.p.z - z); x = person.p.x; z = person.p.z; wait -= dt; if (bells.on && moved > 0.002 && wait < 0) { wait = every; play('chime'); if (person.a.mesh.visible) glint(x, person.p.y + 0.3, z + 0.3, '#ffe2a0', 3); } }); return bells; }
// ── 洗手洗腳時濺起來的水 ──
export function droplets(x, z, count = 16, { y = 1.1, colour = '#cfeaf8' } = {}) { play('splash'); P().burst(count, (index, random) => ({ x: x + (random() - 0.5) * 0.5, y, z, vx: (random() - 0.5) * 1.8, vy: 1 + random() * 1.4, vz: random() * 0.5, g: 5, life: 1, size: 0.055, color: colour, bright: 1.2, solid: 0.7 })); }
