// 造會幕：第三十五到四十章共用。工場、禮物堆、豎板、掛起來的幔子、一塊一塊數的金銀銅、四圍的營
import { Actor, G, P, P2, R, T, bg, fire, glint, glow, groundAt, later, lerp, onUpdate, people, play, stage, tween, wait, work } from './kit.js';
import { C, E, P as POLY, PLUG, X, paint } from './art.js';
import { CUBIT, Pieces, buildingBlock, buildingSurface, hangingSheet, layCurtains } from './tabernacle.js';

const GOLD = ['#6e440c', '#a8741a', '#dca832', '#f8d868', '#fff6c0'], BRONZE = ['#4a2414', '#7c4020', '#b06830', '#dc9850', '#f8cc88'], WOOD = ['#3c2014', '#623820', '#8c5832', '#b48050', '#d8ac78'], plain = { noInk: 1 };
const box = (x0, y0, x1, y1, ramp, options) => POLY([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], ramp, options);
Object.assign(PLUG, {
  // 婦人的銅鏡：磨得發亮的圓面，下面有柄
  bronzemirror: () => paint(20, 32, [E(10, 10, 9, 9.4, BRONZE, { bias: 0.06 }), E(10, 10, 6.6, 7, ['#c88c50', '#ecc088', '#ffe8c0', '#fffaf0'], { ...plain, bias: 0.1 }), C(6, 7, 9, 4, 0.8, 0.6, ['#ffffff'], plain), C(10, 19, 10, 29, 1.9, 1.7, BRONZE), E(10, 29.6, 2.6, 1.8, BRONZE, { bias: 0.1 })]),
  // 金子錘成薄片，再剪出線來：1 薄片 2 剪開 3 一捲金線
  goldleaf: value => { const n = +value || 1; return n === 1 ? paint(50, 22, [POLY([[4, 16], [9, 5], [46, 4], [42, 17]], GOLD, { bias: 0.12 }), C(12, 8, 40, 7, 0.6, 0.6, ['#fff6c0'], plain), C(10, 13, 38, 12.6, 0.6, 0.6, ['#a8741a'], plain)]) : n === 2 ? paint(50, 26, [...[3, 7, 11, 15, 19, 23].map((y, i) => C(4 + (i % 2) * 2, y, 45 - (i % 3), y + (i % 2 ? 1 : -1), 0.9, 0.9, GOLD, { bias: 0.1 }))]) : paint(26, 26, [E(13, 13, 11.4, 9, GOLD, { bias: 0.06 }), ...[-6, -3, 0, 3, 6].map(dx => C(13 + dx, 5, 13 + dx * 0.5 + 2, 21, 0.5, 0.5, ['#fff6c0'], plain)), E(13, 13, 3, 2.4, WOOD)]); },
  tentpeg: () => paint(14, 26, [C(7, 6, 7, 24, 2.6, 1, BRONZE), E(7, 5, 5, 3, BRONZE, { bias: 0.16 }), E(7, 11, 3.4, 1.6, BRONZE, { bias: -0.1 })]),
  ropecoil: () => paint(28, 18, [E(14, 10, 12, 6.8, ['#6c5024', '#a08040', '#d0b06c', '#f0dca8']), E(14, 9.4, 7, 3.4, ['#3c2c14', '#6c5024'], plain), ...[0, 1, 2, 3, 4, 5].map(i => C(4 + i * 4, 6 + (i % 2), 6 + i * 4, 13 + (i % 2), 0.5, 0.5, ['#6c5024'], plain)), C(24, 13, 27, 17, 1.4, 1.1, ['#a08040', '#d0b06c'])]),
  spindle: () => paint(14, 34, [C(7, 2, 7, 32, 0.9, 0.7, WOOD), E(7, 13, 5, 7, ['#a89c84', '#d0c6ae', '#f0e8d4', '#fffcf0']), E(7, 24, 5.4, 1.8, WOOD, { bias: 0.1 })]),
  bellows: () => paint(48, 26, [POLY([[4, 12], [28, 3], [34, 11], [28, 20]], WOOD, { bias: 0.08 }), POLY([[8, 13], [28, 8], [30, 16], [10, 16]], ['#4c1414', '#842420', '#b83c30'], plain), C(33, 12, 46, 13, 2, 1.4, BRONZE), C(2, 11, 7, 12, 1.4, 1.4, WOOD)]),
  anvilblock: () => paint(36, 26, [box(8, 12, 28, 25, WOOD), POLY([[2, 6], [34, 5], [30, 12], [7, 12]], ['#3c4048', '#5c646c', '#848c94', '#b0b8c0'], { bias: 0.1 })]),
  // 做工的棚子：四根柱子撐一片布
  workshade: () => paint(150, 92, [C(12, 90, 14, 22, 2, 1.7, WOOD), C(138, 90, 136, 22, 2, 1.7, WOOD), C(50, 88, 51, 18, 1.5, 1.3, WOOD, { bias: -0.2 }), C(100, 88, 99, 18, 1.5, 1.3, WOOD, { bias: -0.2 }), POLY([[2, 26], [20, 9], [130, 9], [148, 26], [142, 32], [112, 27], [75, 31], [38, 27], [8, 32]], ['#8c7450', '#b89c70', '#dcc698', '#f4e6c4'], { bias: 0.05 }), ...[28, 52, 76, 100, 122].map((x, i) => C(x, 11, x + (x - 75) * 0.1, 27, 0.6, 0.6, [i % 2 ? '#9c4434' : '#3c5c90'], plain))]),
});

// ═════════ 工場：棚子和做工的人。tasks 是 [人, 衣服, 離中心多遠, 姿勢] ═════════
export function workshopYard(centre, tasks = [], { shade = true, noise = 0.3 } = {}) {
  if (shade) new Actor('workshade', centre, -3.7, { scale: 1.02 }); return tasks.map(([kind, garb, dx, pose = 'smith'], index) => { const [worker] = people([[kind, centre + dx, -1.3 - (index % 2) * 0.3, garb]], { sp: 2 }); hammering(worker, pose, dx > 0, noise); return worker; });
}
// 一直做工：槌子落下的時候冒火花。.rest 換成別的姿勢就停
export function hammering(worker, pose = 'smith', left = false, noise = 0.3) { if (pose === 'smith') work(worker, 'smith', 6, frame => { if (frame !== 2) return; glint(worker.p.x + (left ? -0.7 : 0.7), worker.p.y + 0.8, worker.p.z + 0.25, '#ffd890', 4); if (R() < noise) play('clang'); }); worker.face(pose, left); return worker; }
// ═════════ 爐火、鐵砧和風箱：pump() 拉一下，火就旺起來 ═════════
export function forge(x, z = -2.2, { size = 0.9, side = 1 } = {}) {
  new Actor('rock:1', x - 0.5, z - 0.1, { scale: 0.34 }); new Actor('rock:1', x + 0.6, z - 0.14, { scale: 0.3 }); const y = groundAt(x, z) + 0.16, flame = fire(x, z + 0.06, y, size, 0.6), anvil = new Actor('anvilblock', x + 1.9 * side, z + 0.3, { scale: 0.62 }), bellows = new Actor('bellows', x - 1.9 * side, z + 0.4, { scale: 0.62, flip: side < 0 }), hearth = { x, z, flame, anvil, bellows, heat: 0.6 }; glow(x, y + 1.6, z + 1.8, () => hearth.heat, { c: '#ffb060', k: 22, dist: 13 });
  hearth.pump = () => { play('breath'); play('fire'); bg(tween(0.7, t => { bellows.mesh.scale.y = 1 - 0.4 * Math.sin(t * Math.PI); })); P().burst(26, (index, random) => ({ x: x + (random() - 0.5) * 0.7, y: y + 0.6, z: z + 0.2, vx: (random() - 0.5) * 1.4, vy: 2 + random() * 2, life: 1.6, size: 0.055, color: index % 2 ? '#ffd070' : '#ff9040', bright: 2 })); return tween(0.8, t => { hearth.heat = 0.6 + 0.8 * Math.sin(t * Math.PI / 2); flame.k = 0.6 + 0.7 * Math.sin(t * Math.PI / 2); }); }; hearth.settle = (value = 0.6, seconds = 2) => { const from = hearth.heat; return tween(seconds, t => { hearth.heat = flame.k = lerp(from, value, t); }); }; return hearth;
}
// ═════════ 禮物堆：越堆越高 ═════════
const GIFT_ARTS = ['metalbar:gold', 'yarn:blue', 'hide:ram', 'metalbar:silver', 'clothroll:linen', 'acacialog', 'yarn:scarlet', 'metalbar:bronze', 'spices', 'hide:seal', 'yarn:purple', 'oiljar', 'hide:goat', 'onyx', 'ornament:1', 'jewel:5'];
export function giftHeap(x, z, { rows = 6, base = 11, scale = 0.8 } = {}) {
  const items = []; for (let level = 0; level < rows; level++) for (let index = 0; index < base - level * 2; index++) items.push(new Actor(GIFT_ARTS[(index * 5 + level * 3) % GIFT_ARTS.length], x + (index - (base - level * 2 - 1) / 2) * 0.72 * scale + (level % 2) * 0.1, z - 0.06 * level + (index % 3) * 0.05, { y: groundAt(x, z) + level * 0.46 * scale, scale: 0.86 * scale, birth: 0.001, shadow: level === 0, sink: 0 })); items.forEach(item => { item.mesh.visible = false; });
  const heap = { x, z, items, shown: 0, grow(count, gap = 0.05) { const from = heap.shown; heap.shown = Math.min(items.length, from + count); items.slice(from, heap.shown).forEach((item, index) => later(index * gap, () => { item.mesh.visible = true; bg(item.birth(0.4)); if (index % 5 === 0) play('pop'); })); } }; return heap;
}
// ═════════ 照數量堆起來的金屬塊：一塊就是一他連得 ═════════
export function talentStack(x, z, count, metal, { columns = 8, deep = 1, size = 0.62 } = {}) {
  const width = 0.94 * size, height = 0.4 * size, depth = 0.6 * size, spots = []; for (let index = 0, level = 0; index < count; level++) { for (let line = 0; line < deep && index < count; line++) for (let column = 0; column < columns && index < count; column++, index++) spots.push([(column - (columns - 1) / 2 + (level % 2) * 0.18) * width * 1.04, height * (level + 0.5), -line * depth * 1.05]); }
  const group = new T.Group(); group.position.set(x, groundAt(x, z), z); stage.add(group); const pieces = new Pieces(group, buildingBlock(width, height, depth, metal), buildingSurface(metal), spots, { drop: [0, 2.2, 0] }); pieces.top = groundAt(x, z) + height * Math.ceil(count / (columns * deep)); pieces.group = group; return pieces;
}
// ═════════ 帶卯的座排成一片 ═════════
export function socketField(x, z, count, metal, { columns = 10, size = 0.5 } = {}) { const group = new T.Group(); group.position.set(x, groundAt(x, z), z); stage.add(group); const pieces = new Pieces(group, buildingBlock(0.7 * size, 0.4 * size, 0.7 * size, metal), buildingSurface(metal), Array.from({ length: count }, (_, index) => [((index % columns) - (columns - 1) / 2) * size, 0.2 * size, -Math.floor(index / columns) * size]), { drop: [0, 1.4, 0] }); return pieces; }

// ═════════ 豎板排在地上：南面二十塊、北面二十塊、後面八塊，下面是銀座 ═════════
export function boardsOnTheGround(x, z, { scale = 0.6 } = {}) {
  const u = CUBIT, group = new T.Group(); group.position.set(x, groundAt(x, z) + 0.06, z); group.scale.setScalar(scale); stage.add(group); const wood = buildingSurface('acacia'), gold = buildingSurface('gold'), silver = buildingSurface('silver'), board = buildingBlock(1.4 * u, 0.36 * u, 10 * u, 'acacia'), socket = buildingBlock(0.62 * u, 0.5 * u, 0.8 * u, 'silver'), rest = { drop: [0, 2.6, 0] };
  const line = (count, left, far) => ({ boards: new Pieces(group, board, wood, Array.from({ length: count }, (_, i) => [left + (i + 0.5) * 1.5 * u, 0.2 * u, far]), rest), sockets: new Pieces(group, socket, silver, Array.from({ length: count * 2 }, (_, i) => [left + (i * 0.75 + 0.375) * u, 0.26 * u, far + 5.7 * u]), rest) }), left = -(20 * 1.5 + 3 + 8 * 1.5) * u / 2, yard = { group, south: line(20, left, -6.6 * u), north: line(20, left, 6.6 * u), west: line(8, left + 33 * u, -6.6 * u) };
  const pale = wood.clone(), dim = gold.clone(); pale.color.setRGB(1.7, 1.6, 1.4); dim.color.setRGB(0.72, 0.62, 0.5); const bar = (length, px, pz, count) => new Pieces(group, buildingBlock(length, 0.34 * u, 0.56 * u, 'acacia'), pale, Array.from({ length: count }, (_, i) => [px, 0.56 * u, pz + (i - (count - 1) / 2) * 1.9 * u]), { drop: [0, 1.6, 0] }); yard.bars = { south: bar(30 * u, left + 15 * u, -6.6 * u, 5), north: bar(30 * u, left + 15 * u, 6.6 * u, 5), west: bar(12 * u, left + 39 * u, -6.6 * u, 5) };
  yard.gild = (seconds = 2) => { const shine = wood.clone(), parts = [yard.south.boards, yard.north.boards, yard.west.boards], rods = Object.values(yard.bars); parts.forEach(part => { part.mesh.material = shine; }); return tween(seconds, t => { shine.color.setRGB(1 + t * 0.9, 1 + t * 0.62, 1 + t * 0.1); shine.emissive.setRGB(0.5 * t, 0.32 * t, 0.06 * t); }).then(() => { parts.forEach(part => { part.mesh.material = gold; }); rods.forEach(rod => { rod.mesh.material = dim; }); }); }; yard.size = { width: 45 * u * scale, depth: 26 * u * scale }; return yard;
}
// ═════════ 掛在柱子上的幔子：name 是 veil 或 screen ═════════
export function clothOnPosts(x, z, name, { posts = 4, base = 'silver', scale = 1 } = {}) {
  const u = CUBIT, group = new T.Group(); group.position.set(x, groundAt(x, z), z); group.scale.setScalar(scale); stage.add(group); const width = 10 * u, height = 10 * u, foot = 0.5 * u, across = i => (i - (posts - 1) / 2) * (width - 0.6 * u) / (posts - 1), rest = { drop: [0, 2.4, 0] }, stand = { group, width: width * scale, height: height * scale, x, z };
  stand.posts = new Pieces(group, buildingBlock(0.6 * u, height, 0.6 * u, 'gold'), buildingSurface('gold'), Array.from({ length: posts }, (_, i) => [across(i), foot + height / 2, -0.1]), rest); stand.sockets = new Pieces(group, buildingBlock(1 * u, foot, 1 * u, base), buildingSurface(base), Array.from({ length: posts }, (_, i) => [across(i), foot / 2, -0.1]), { drop: [0, 1.2, 0] });
  const sheet = new T.PlaneGeometry(width, height); sheet.translate(0, -height / 2, 0); const mesh = new T.Mesh(sheet, buildingSurface(name)); mesh.position.set(0, foot + height, 0.12); stand.sheet = hangingSheet(group, mesh, { from: 0 }); return stand;
}
// ═════════ 每次說到「是照耶和華所吩咐摩西的」：一聲鈴、一圈光 ═════════
export function asCommanded(x, y = 2.4, z = -1.2) { play('chime'); later(0.35, () => play('harp')); P().burst(36, (index, random) => { const angle = index / 36 * Math.PI * 2; return { x: x + Math.cos(angle) * 0.3, y: y + Math.sin(angle) * 0.3, z, vx: Math.cos(angle) * 2.6, vy: Math.sin(angle) * 1.8, life: 1.1, size: 0.06, color: '#ffe8b0', bright: 1.8 }; }); }

// ═════════ 圍著會幕的營：晚上一盞一盞亮起來 ═════════
export function campAround(tent, { rings = 2, each = 34 } = {}) {
  const lamps = []; for (let ring = 0; ring < rings; ring++) for (let index = 0; index < each; index++) { const angle = index / each * Math.PI * 2 + ring * 0.09, spot = tent.group.localToWorld(new T.Vector3(Math.cos(angle) * (34 + ring * 8) - 0.4, 0, Math.sin(angle) * (21 + ring * 7))), home = new Actor('tent:' + (1 + (index + ring) % 2), spot.x, spot.z, { scale: 0.8 + (index % 3) * 0.08 }); lamps.push({ x: spot.x, y: home.p.y + 0.7, z: spot.z + 0.5, lit: 0 }); }
  onUpdate(dt => lamps.forEach(lamp => { if (lamp.lit && R() < dt * 4) P().emit({ x: lamp.x + (R() - 0.5) * 0.5, y: lamp.y + R() * 0.5, z: lamp.z, vy: 0.25, life: 1.2, size: 0.16, color: '#ffc060', bright: 1.9 }); })); lamps.light = (seconds = 3) => lamps.forEach((lamp, index) => later((index * 0.37) % seconds, () => { lamp.lit = 1; if (index % 9 === 0) play('star'); })); return lamps;
}
// ═════════ 蓋住會幕的雲彩：一大片在上面，慢慢降下來 ═════════
export function gloryCloud(x, z, { width = 11, height = 6, y = 9 } = {}) {
  const cloud = { x, y, z, k: 0, fire: 0, width, height }; onUpdate(dt => { for (let count = dt * 90 * cloud.k; count > 0; count--) { if (R() > count) continue; const across = (R() + R() - 1) * cloud.width / 2, up = (R() + R() - 1) * cloud.height / 2, hot = R() < cloud.fire; P().emit({ x: cloud.x + across, y: cloud.y + up, z: cloud.z + 0.4 + R(), vx: (R() - 0.5) * 0.4, vy: hot ? 0.7 + R() * 0.6 : (R() - 0.4) * 0.3, life: 2.6 + R(), size: hot ? 0.12 + R() * 0.12 : 0.24 + R() * 0.3, color: hot ? ['#ffb050', '#ffe2a0', '#ff8c3c'][R() * 3 | 0] : ['#ffffff', '#f0ecf4', '#d8d8ec', '#fff4e0'][R() * 4 | 0], bright: hot ? 1.8 : 0.62, solid: hot ? 0.2 : 0.86, sw: 0.4 }); } });
  cloud.to = (value, seconds = 2) => { const from = cloud.k; return tween(seconds, t => { cloud.k = lerp(from, value, t); }); }; cloud.move = (to, seconds = 3) => { const from = { x: cloud.x, y: cloud.y, z: cloud.z, width: cloud.width, height: cloud.height, fire: cloud.fire }; return tween(seconds, t => { for (const key in to) cloud[key] = lerp(from[key], to[key], t); }); }; return cloud;
}

// ═════════ 掛在木架上的幔子：一幅一幅從上面放下來，在中間扣起來 ═════════
export function curtainFrame(x, z, { scale = 0.42, foot = 0.5, gap = 1.1, ...options } = {}) {
  const ground = groundAt(x, z), weave = layCurtains(x, z, { scale, gap, y: 0, ...options }), { group } = weave, high = weave.size.depth, wide = weave.size.width + gap * 2 * CUBIT * scale; group.scale.z = -scale; group.rotation.x = Math.PI / 2; group.position.y = ground + foot + high / 2; const top = ground + foot + high, wood = buildingSurface('acacia');
  const beam = new T.Mesh(buildingBlock(wide + 1.1, 0.2, 0.2, 'acacia'), wood); beam.position.set(x, top + 0.08, z - 0.16); beam.castShadow = true; stage.add(beam); [-1, 1].forEach(side => { const pole = new T.Mesh(buildingBlock(0.22, foot + high + 0.5, 0.22, 'acacia'), wood); pole.position.set(x + side * (wide / 2 + 0.36), ground + (foot + high + 0.5) / 2, z - 0.18); pole.castShadow = true; stage.add(pole); });
  return Object.assign(weave, { x, z, top, wide, high, bottom: ground + foot });
}
// ═════════ 撐在架上曬的皮：name 是 ramskin 或 sealskin ═════════
export function stretchedSkin(x, z, name, { width = 5, height = 3.6, foot = 0.5 } = {}) {
  const ground = groundAt(x, z), group = new T.Group(), wood = buildingSurface('acacia'); group.position.set(x, ground, z); stage.add(group); [[0, foot + height + 0.12, width + 0.7, 0.2], [0, foot - 0.08, width + 0.7, 0.2], [-width / 2 - 0.3, (foot + height) / 2 + 0.1, 0.2, foot + height + 0.5], [width / 2 + 0.3, (foot + height) / 2 + 0.1, 0.2, foot + height + 0.5]].forEach(([dx, y, w, h]) => { const stick = new T.Mesh(buildingBlock(w, h, 0.2, 'acacia'), wood); stick.position.set(dx, y, -0.12); stick.castShadow = true; group.add(stick); });
  const { map } = buildingSurface(name), sheet = new T.PlaneGeometry(width, height), { uv } = sheet.attributes; for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * width * 16 / map.image.width, uv.getY(i) * height * 16 / map.image.height); sheet.translate(0, -height / 2, 0); const mesh = new T.Mesh(sheet, buildingSurface(name)); mesh.position.set(0, foot + height, 0.02); return Object.assign(hangingSheet(group, mesh, { from: 0 }), { x, width, height });
}

// ═════════ 掛衣服的木架：兩根柱子一根橫木，hang(圖, 離中心多遠) 把衣服掛上去 ═════════
export function garmentRail(x, z, { width = 5, height = 3.7 } = {}) {
  const ground = groundAt(x, z), wood = buildingSurface('acacia'), bar = (w, h, px, py) => { const mesh = new T.Mesh(buildingBlock(w, h, 0.16, 'acacia'), wood); mesh.position.set(px, py, z - 0.12); mesh.castShadow = true; stage.add(mesh); }; bar(width + 0.6, 0.16, x, ground + height); [-1, 1].forEach(side => bar(0.18, height + 0.3, x + side * width / 2, ground + (height + 0.3) / 2));
  return { x, z, top: ground + height, hang(art, dx = 0, { scale = 1, seconds = 0.8 } = {}) { const garment = new Actor(art, x + dx, z, { scale, birth: 0.001, shadow: false, sink: 0 }); garment.p.y = ground + height - garment.h + 0.05; garment.show = (time = seconds) => { play('creak'); return garment.birth(time); }; return garment; } };
}
// ═════════ 疊起來的金板和前面一排銀座 ═════════
export function stackOfBoards(x, z, { scale = 0.62, rows = 5 } = {}) {
  const u = CUBIT, group = new T.Group(); group.position.set(x, groundAt(x, z), z); group.scale.setScalar(scale); stage.add(group); const none = { drop: [0, 1.6, 0] }, stack = { boards: new Pieces(group, buildingBlock(10 * u, 0.36 * u, 1.42 * u, 'gold'), buildingSurface('gold'), Array.from({ length: rows * 2 }, (_, index) => [(index % 2 ? 0.14 : -0.14), (0.3 + Math.floor(index / 2) * 0.5) * u, (index % 2 ? 0.8 : -0.8) * u]), none), bars: new Pieces(group, buildingBlock(9 * u, 0.34 * u, 0.34 * u, 'gold'), buildingSurface('gold'), Array.from({ length: 4 }, (_, index) => [0.3, (0.3 + rows * 0.5 + (index > 1 ? 0.36 : 0)) * u, (index % 2 - 0.5) * u * 1.2]), none), sockets: new Pieces(group, buildingBlock(0.68 * u, 0.5 * u, 0.8 * u, 'silver'), buildingSurface('silver'), Array.from({ length: 12 }, (_, index) => [(index - 5.5) * 0.92 * u, 0.25 * u, 3 * u]), none) }; Object.values(stack).forEach(pieces => pieces.all()); stack.group = group; return stack;
}
