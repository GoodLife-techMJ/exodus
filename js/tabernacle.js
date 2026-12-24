// 會幕和院子：照第二十六、二十七章的尺寸做的立體建築。一肘 = CUBIT 個單位
// 自己的座標：x 從門口（東）往裡走（西），z 往北，y 往上。turn 是整座建築轉的角度
import { Actor, T, bg, clamp, easeOut, glint, later, lerp, onUpdate, play, shared, stage, texOf, tween, wait } from './kit.js';
import { E, C, P, newCanvas, paint, rng } from './art.js';

export const CUBIT = 0.47;
const PIXELS = 16, LENGTH = 30, WIDTH = 10, HEIGHT = 10, HALF = 5.6, VEIL_AT = 20;   // 帳幕長三十肘、寬十肘、高十肘；幔子在二十肘的地方

// ═════════ 材質：每一種畫一小張像素圖，照實際大小重複鋪 ═════════
const painted = {}, canvasOf = (name, w, h, draw) => painted[name] ||= (() => { const canvas = newCanvas(w, h), pen = canvas.getContext('2d'); draw((x, y, width, height, colour) => { pen.fillStyle = colour; pen.fillRect(x, y, width, height); }, rng(name.length * 7 + w), pen); return canvas; })();
const BLUE = ['#24448c', '#3c70c0', '#5c90dc'], PURPLE = ['#5c2c7c', '#7c44a0', '#a064c4'], SCARLET = ['#9c2424', '#cc3c34', '#ec6450'], GOLDS = ['#a8741a', '#d8a030', '#f4cc58', '#fff0a8'];
const speckle = (fill, random, w, h, colours, amount) => { for (let i = 0; i < w * h * amount; i++) fill(Math.floor(random() * w), Math.floor(random() * h), 1, 1, colours[Math.floor(random() * colours.length)]); };
const metal = ramp => (fill, random) => { fill(0, 0, 32, 32, ramp[1]); for (let y = 0; y < 32; y++) if (random() < 0.4) fill(0, y, 32, 1, random() < 0.5 ? ramp[2] : ramp[1]); speckle(fill, random, 32, 32, [ramp[0], ramp[2], ramp[3]], 0.08); fill(0, 0, 1, 32, ramp[0]); fill(1, 0, 1, 32, ramp[3]); };
const SURFACES = {
  gold: () => canvasOf('gold', 32, 32, metal(['#c08a24', '#dca838', '#ecc04c', '#ffe890'])), silver: () => canvasOf('silver', 32, 32, metal(['#8c98a8', '#b4c0cc', '#d0dae2', '#ffffff'])), bronze: () => canvasOf('bronze', 32, 32, metal(['#8c4c24', '#b46c34', '#cc8444', '#f4bc7c'])),
  acacia: () => canvasOf('acacia', 32, 32, (fill, random) => { fill(0, 0, 32, 32, '#a06c40'); for (let x = 0; x < 32; x++) if (random() < 0.5) fill(x, 0, 1, 32, random() < 0.5 ? '#8c5832' : '#b48050'); speckle(fill, random, 32, 32, ['#784a28', '#c89460'], 0.05); fill(0, 0, 1, 32, '#54301a'); fill(1, 0, 1, 32, '#c89460'); }),
  // 十幅幔子：細麻，藍色紫色朱紅色線，繡上基路伯
  linen: () => canvasOf('linen', 30, 60, (fill, random, pen) => { fill(0, 0, 30, 60, '#ece4d0'); speckle(fill, random, 30, 60, ['#dcd2ba', '#fffaf0'], 0.16); [[0, BLUE], [15, PURPLE], [30, SCARLET], [45, BLUE]].forEach(([y, ramp]) => { fill(0, y, 30, 4, ramp[1]); fill(0, y, 30, 1, ramp[2]); fill(0, y + 3, 30, 1, ramp[0]); for (let x = 1; x < 30; x += 4) fill(x, y + 1, 2, 1, GOLDS[2]); }); [[8, 7], [22, 22], [8, 37], [22, 52]].forEach(([x, y]) => { fill(x - 1, y, 3, 6, GOLDS[1]); fill(x - 1, y - 2, 3, 2, GOLDS[2]); for (let i = 1; i < 6; i++) { fill(x - 1 - i, y + 1 - (i >> 1), 1, 3, GOLDS[i % 2 ? 1 : 2]); fill(x + 1 + i, y + 1 - (i >> 1), 1, 3, GOLDS[i % 2 ? 1 : 2]); } }); fill(0, 0, 1, 60, '#c8bca0'); }),
  goathair: () => canvasOf('goathair', 30, 32, (fill, random) => { fill(0, 0, 30, 32, '#5c4a40'); for (let x = 0; x < 30; x++) fill(x, 0, 1, 32, ['#4c3c34', '#5c4a40', '#6c584c', '#7e6a5a'][Math.floor(random() * 4)]); speckle(fill, random, 30, 32, ['#2c201c', '#80685a'], 0.1); fill(0, 0, 1, 32, '#241a16'); }),
  ramskin: () => canvasOf('ramskin', 30, 32, (fill, random) => { fill(0, 0, 30, 32, '#bc4636'); speckle(fill, random, 30, 32, ['#a83c2e', '#cc5442', '#dc6c56'], 0.3); fill(0, 0, 1, 32, '#5c1814'); fill(0, 15, 30, 1, '#6c1c18'); fill(15, 16, 1, 16, '#6c1c18'); }),
  sealskin: () => canvasOf('sealskin', 30, 32, (fill, random) => { fill(0, 0, 30, 32, '#7488a0'); speckle(fill, random, 30, 32, ['#667a90', '#869ab0', '#a0b4c6'], 0.34); fill(0, 0, 1, 32, '#303c48'); fill(0, 0, 30, 1, '#3c4854'); fill(15, 1, 1, 15, '#3c4854'); fill(0, 16, 30, 1, '#3c4854'); }),
  hanging: () => canvasOf('hanging', 32, 38, (fill, random) => { fill(0, 0, 32, 38, '#ece6d8'); for (let x = 0; x < 32; x++) fill(x, 0, 1, 38, ['#fffcf4', '#f4eee0', '#e4dcca', '#d4cab4', '#e4dcca', '#f4eee0'][x % 6]); speckle(fill, random, 32, 38, ['#dcd2be'], 0.05); fill(0, 0, 32, 1, '#c4d0dc'); fill(0, 1, 32, 1, '#8c9cac'); }),
};
const embroidered = (name, w, h, withCherubim) => canvasOf(name, w, h, (fill, random, pen) => { const bands = [...BLUE.slice(0, 2), ...PURPLE.slice(0, 2), ...SCARLET.slice(0, 2)]; for (let y = 0; y < h; y++) { const ramp = [BLUE, PURPLE, SCARLET][Math.floor(y / 6) % 3]; fill(0, y, w, 1, ramp[y % 6 === 0 ? 2 : y % 6 === 5 ? 0 : 1]); } for (let x = 0; x < w; x += 6) fill(x, 0, 1, h, 'rgba(0,0,0,.18)'); for (let y = 5; y < h; y += 18) for (let x = 3; x < w; x += 6) fill(x, y, 2, 1, GOLDS[2]);
  if (withCherubim) { const figure = side => { const s = side, x = 22, y = 40, parts = []; for (let i = 0; i < 7; i++) parts.push(C(x, y - 20 + i, x + s * (19 - i * 1.6), y - 37 + i * 5.4, 1.8, 0.9, GOLDS, { bias: 0.08 - i * 0.04, noInk: i % 2 })); for (let i = 0; i < 6; i++) parts.push(C(x, y - 18 + i, x - s * (17 - i * 1.8), y - 30 + i * 5.6, 1.6, 0.8, GOLDS, { bias: -0.04, noInk: i % 2 })); parts.push(P([[x - 7, y + 4], [x - 4, y - 16], [x + 4, y - 16], [x + 7, y + 4]], GOLDS), E(x, y - 21, 4.8, 5, GOLDS, { bias: 0.14 })); return paint(44, 46, parts); }; const [left, right] = [figure(1), figure(-1)]; pen.drawImage(left, w * 0.27 - 22, h * 0.36 - 23); pen.drawImage(right, w * 0.73 - 22, h * 0.36 - 23); } fill(0, 0, w, 2, GOLDS[1]); fill(0, h - 2, w, 2, GOLDS[1]); });
SURFACES.loop = () => canvasOf('loop', 8, 8, fill => { fill(0, 0, 8, 8, '#3c70c0'); fill(0, 0, 8, 2, '#7cacec'); });
Object.assign(SURFACES, { veil: () => embroidered('veil', 76, 75, true), screen: () => embroidered('screen', 76, 75, false), gateway: () => embroidered('gateway', 150, 38, false) });
const materials = {}, surface = (name, options = {}) => materials[name + JSON.stringify(options)] ||= new T.MeshLambertMaterial({ map: texOf(SURFACES[name](), { repeat: true }), side: T.DoubleSide, ...(['gold', 'veil', 'linen'].includes(name) ? { emissive: name === 'gold' ? '#4a2c04' : '#1c1410', emissiveIntensity: name === 'gold' ? 0.8 : 0.5 } : {}), ...options });
// 每一面的貼圖都照實際大小鋪，像素才會一樣大
function block(width, height, depth, name) { const geometry = new T.BoxGeometry(width, height, depth), { uv, normal } = geometry.attributes, { width: tw, height: th } = SURFACES[name](); for (let i = 0; i < uv.count; i++) { const across = Math.abs(normal.getX(i)) > 0.5 ? depth : width, up = Math.abs(normal.getY(i)) > 0.5 ? depth : height; uv.setXY(i, uv.getX(i) * across * PIXELS / tw, uv.getY(i) * up * PIXELS / th); } return geometry; }

// ═════════ 一批一樣的零件（板、座、柱子……）：一塊一塊落到定位 ═════════
class Pieces {
  constructor(parent, geometry, material, spots, { drop = [0, 3, 0], grow = false } = {}) { this.mesh = new T.InstancedMesh(geometry, material, spots.length); this.mesh.castShadow = this.mesh.receiveShadow = true; this.mesh.frustumCulled = false; this.spots = spots; this.drop = drop; this.grow = grow; this.level = spots.map(() => 0); this.pose = new T.Object3D(); parent.add(this.mesh); spots.forEach((_, index) => this.place(index, 0)); }
  place(index, k) { const [x, y, z, turn = 0] = this.spots[index], away = 1 - easeOut(clamp(k, 0, 1)), { pose, drop } = this; this.level[index] = k; pose.position.set(x + drop[0] * away, y + drop[1] * away, z + drop[2] * away); pose.rotation.y = turn; const size = k <= 0 ? 0 : Math.min(1, 0.2 + k * 2); pose.scale.set(size, this.grow ? Math.max(0.001, 1 - away) * (k > 0) : size, size); if (k <= 0) pose.scale.setScalar(0.0001); pose.updateMatrix(); this.mesh.setMatrixAt(index, pose.matrix); this.mesh.instanceMatrix.needsUpdate = true; }
  // 從第 first 件到第 last 件，一件接一件
  show({ first = 0, last = this.spots.length, seconds = 0.7, gap = 0.08, sound = 'thud', every = 4 } = {}) { const jobs = []; for (let index = first; index < last; index++) jobs.push(wait((index - first) * gap + 0.001).then(() => { if (sound && (index - first) % every === 0) play(sound); return tween(seconds, t => this.place(index, t)); })); return Promise.all(jobs); }
  hide(seconds = 0.8) { return tween(seconds, t => this.spots.forEach((_, index) => this.place(index, 1 - t))); }
  all(k = 1) { this.spots.forEach((_, index) => this.place(index, k)); return this; }
}
// 一大片布：從上面放下來。k = 0 看不見，1 掛好了
function cloth(parent, mesh, { from = 2.4 } = {}) { const home = mesh.position.y, sheet = { mesh, k: 0 }; mesh.castShadow = mesh.receiveShadow = true; mesh.visible = false; parent.add(mesh); sheet.set = k => { sheet.k = k; mesh.visible = k > 0.01; mesh.position.y = home + from * (1 - easeOut(k)); mesh.scale.y = Math.max(0.02, Math.min(1, k * 1.4)); }; sheet.to = (value, seconds = 1.2) => { const start = sheet.k; return tween(seconds, t => sheet.set(lerp(start, value, t))); }; return sheet; }
// 蓋在帳幕上的一幅：兩邊垂下來，上面是平的
function drape(from, to, { half, top, bottom, name, back = 0 }) {
  const x0 = from * CUBIT, x1 = to * CUBIT, z = half * CUBIT, y1 = top * CUBIT, y0 = bottom * CUBIT, profile = [[-z - 0.02, y0], [-z, y1], [z, y1], [z + 0.02, y0]], positions = [], uvs = [], normals = [], index = [], { width: tw, height: th } = SURFACES[name]();
  const quad = (corners, normal, wide, tall, offset) => { const k = positions.length / 3; corners.forEach((corner, i) => { positions.push(...corner); normals.push(...normal); uvs.push([0, wide, wide, 0][i] * PIXELS / tw, ([0, 0, tall, tall][i] + offset) * PIXELS / th); }); index.push(k, k + 2, k + 1, k, k + 3, k + 2); }; let along = 0;  // 朝外的一面是正面
  for (let i = 0; i < 3; i++) { const [za, ya] = profile[i], [zb, yb] = profile[i + 1], tall = Math.hypot(zb - za, yb - ya); quad([[x0, ya, za], [x1, ya, za], [x1, yb, zb], [x0, yb, zb]], i === 0 ? [0, 0, -1] : i === 1 ? [0, 1, 0] : [0, 0, 1], x1 - x0, tall, along); along += tall; }
  if (back) quad([[x1 + 0.02, y1 - back * CUBIT, -z], [x1 + 0.02, y1 - back * CUBIT, z], [x1, y1, z], [x1, y1, -z]], [1, 0, 0], z * 2, back * CUBIT, 0);
  const geometry = new T.BufferGeometry(); geometry.setAttribute('position', new T.Float32BufferAttribute(positions, 3)); geometry.setAttribute('normal', new T.Float32BufferAttribute(normals, 3)); geometry.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2)); geometry.setIndex(index); return geometry;
}
const row = (count, make) => Array.from({ length: count }, (_, index) => make(index));

// ═════════ 帳幕：座、豎板、閂、四層的蓋、幔子、門簾 ═════════
export function buildTabernacle(x, z, { y = 0.75, scale = 1, turn = 0 } = {}) {
  const group = new T.Group(); group.position.set(x, y, z); group.scale.setScalar(scale); group.rotation.y = turn; stage.add(group); const u = CUBIT, tent = { group, x, z, scale };
  const south = -HALF * u, north = HALF * u, rise = 0.5 * u, boardX = index => (index * 1.5 + 0.75) * u, westX = (LENGTH + 0.35) * u, westZ = index => (index - 3.5) * 1.5 * u;
  // 四十個銀座和二十塊板在南面、北面也一樣；西面六塊、拐角兩塊，十六個座
  const socket = block(0.68 * u, rise, 0.9 * u, 'silver'), sideSockets = side => row(40, i => [(i * 0.75 + 0.375) * u, rise / 2, side]), board = block(1.42 * u, HEIGHT * u, 0.34 * u, 'acacia'), boardGold = surface('gold'), boardWood = surface('acacia');
  tent.sockets = { south: new Pieces(group, socket, surface('silver'), sideSockets(south), { drop: [0, 1.6, 0] }), north: new Pieces(group, socket, surface('silver'), sideSockets(north), { drop: [0, 1.6, 0] }), west: new Pieces(group, socket, surface('silver'), row(16, i => [westX, rise / 2, (i - 7.5) * 0.75 * u, Math.PI / 2]), { drop: [0, 1.6, 0] }) };
  const boardRow = (spots) => new Pieces(group, board, boardWood, spots, { drop: [0, 3.4, 0] }), middle = rise + HEIGHT * u / 2;
  tent.boards = { south: boardRow(row(20, i => [boardX(i), middle, south])), north: boardRow(row(20, i => [boardX(i), middle, north])), west: boardRow([1, 2, 3, 4, 5, 6, 0, 7].map(i => [westX, middle, westZ(i), Math.PI / 2])) };
  // 閂：每一面五閂，中閂從這一頭通到那一頭
  const bars = (length, place) => { const short = new Pieces(group, block(length / 2 - 0.1, 0.36 * u, 0.36 * u, 'acacia'), boardWood, [[-0.25, 2.2], [0.25, 2.2], [-0.25, 7.8], [0.25, 7.8]].map(([k, h]) => place(k * length, rise + h * u)), { drop: [0, 0, 0] }), long = new Pieces(group, block(length, 0.4 * u, 0.4 * u, 'acacia'), boardWood, [place(0, rise + 5 * u)], { drop: [0, 0, 0] }); return { short, long, async show() { await short.show({ gap: 0.3, every: 1 }); await long.show({ sound: 'creak' }); }, all(k = 1) { short.all(k); long.all(k); } }; };
  tent.bars = { south: bars(LENGTH * u, (dx, h) => [LENGTH * u / 2 + dx, h, south - 0.32 * u]), north: bars(LENGTH * u, (dx, h) => [LENGTH * u / 2 + dx, h, north + 0.32 * u]), west: bars(12 * u, (dx, h) => [westX + 0.32 * u, h, dx, Math.PI / 2]) };
  // 用金子包裹
  tent.gild = (seconds = 1.6) => { const pieces = [...Object.values(tent.boards), ...Object.values(tent.bars).flatMap(({ short, long }) => [short, long])]; const shine = boardWood.clone(); pieces.forEach(piece => { piece.mesh.material = shine; }); return tween(seconds, t => { shine.color.setRGB(1 + t * 0.9, 1 + t * 0.62, 1 + t * 0.1); shine.emissive.setRGB(0.5 * t, 0.32 * t, 0.06 * t); }).then(() => pieces.forEach(piece => { piece.mesh.material = boardGold; })); };
  // 十幅幔子、十一幅山羊毛、公羊皮、海狗皮
  const roof = HEIGHT + 0.6, layer = (count, each, name, half, top, bottom, from, back) => row(count, i => cloth(group, new T.Mesh(drape(from + i * each, from + (i + 1) * each, { half, top, bottom, name, back: i === count - 1 ? back : 0 }), surface(name))));
  tent.curtains = layer(8, 3.8, 'linen', HALF + 0.3, roof, 1.6, 0, 9); tent.goathair = layer(8, 4, 'goathair', HALF + 0.55, roof + 0.3, 0.5, -1.2, 9.9); tent.ramskins = layer(8, 4, 'ramskin', HALF + 0.8, roof + 0.55, 2.6, -1, 6); tent.sealskins = layer(8, 4, 'sealskin', HALF + 1.05, roof + 0.8, 4.4, -0.8, 4);
  tent.cover = (sheets, { gap = 0.24, seconds = 1.1, sound = 'creak' } = {}) => Promise.all(sheets.map(async (sheet, index) => { await wait(index * gap + 0.001); if (sound && index % 3 === 0) play(sound); await sheet.to(1, seconds); }));
  // 幔子掛在四根包金的柱子上，門簾掛在五根柱子上
  const post = block(0.6 * u, HEIGHT * u, 0.6 * u, 'gold'), across = (count, px, base) => row(count, i => [px, base, (i - (count - 1) / 2) * (WIDTH - 1) / (count - 1) * u]);
  tent.veilPosts = new Pieces(group, post, boardGold, across(4, VEIL_AT * u, middle)); tent.veilSockets = new Pieces(group, block(0.9 * u, rise, 0.9 * u, 'silver'), surface('silver'), across(4, VEIL_AT * u, rise / 2)); tent.screenPosts = new Pieces(group, post, boardGold, across(5, -0.2 * u, middle)); tent.screenSockets = new Pieces(group, block(0.9 * u, rise, 0.9 * u, 'bronze'), surface('bronze'), across(5, -0.2 * u, rise / 2));
  const hanging = (px, name) => { const width = WIDTH * u, height = HEIGHT * u, sheet = new T.PlaneGeometry(width, height); sheet.translate(0, -height / 2, 0); sheet.rotateY(-Math.PI / 2); const mesh = new T.Mesh(sheet, surface(name)); mesh.position.set(px, rise + height, 0); return cloth(group, mesh, { from: 0 }); };
  tent.veil = hanging((VEIL_AT - 0.45) * u, 'veil'); tent.screen = hanging(-0.6 * u, 'screen');
  // 帳幕裡面的一個點，換成畫面上的位置（單位：肘）
  tent.at = (along, up = 0, side = 0) => group.localToWorld(new T.Vector3(along * u, up * u, side * u));
  // 器具是平的圖，永遠面向鏡頭，跟著建築一起轉
  tent.furnish = (art, along, side, { size = 1, up = 0 } = {}) => { const piece = new Actor(art, 0, 0, { scale: size * scale, birth: 0.001, sink: 0 }); const follow = () => { const spot = tent.at(along, up, side); piece.p.copy(spot); }; follow(); onUpdate(follow); piece.show = (seconds = 0.8) => { play('chime'); return piece.birth(seconds); }; return piece; };
  tent.stand = () => { Object.values(tent.sockets).forEach(p => p.all()); Object.values(tent.boards).forEach(p => p.all()); Object.values(tent.bars).forEach(p => p.all()); [...Object.values(tent.boards), ...Object.values(tent.bars).flatMap(({ short, long }) => [short, long])].forEach(piece => { piece.mesh.material = boardGold; }); [tent.veilPosts, tent.veilSockets, tent.screenPosts, tent.screenSockets].forEach(p => p.all()); [tent.curtains, tent.goathair, tent.ramskins, tent.sealskins].flat().forEach(sheet => sheet.set(1)); return tent; };
  tent.turnTo = (angle, seconds = 3) => { const start = group.rotation.y; return tween(seconds, t => { group.rotation.y = lerp(start, angle, t); }); }; return tent;
}

// ═════════ 院子：長一百肘、寬五十肘、高五肘；門在東面 ═════════
// 院子的中心在帳幕門口東邊 (centre 是院子東面到帳幕門口的距離，單位肘)
export function buildCourt(tent, { gateAt = 50 } = {}) {
  const u = CUBIT, { group } = tent, east = -gateAt * u, west = east + 100 * u, side = 25 * u, high = 5 * u, base = 0.4 * u, court = {}; const post = block(0.5 * u, high, 0.5 * u, 'acacia'), foot = block(0.95 * u, base, 0.95 * u, 'bronze');
  const run = (count, place) => { const spots = row(count, place); return { posts: new Pieces(group, post, surface('acacia'), spots.map(([px, pz]) => [px, base + high / 2, pz]), { drop: [0, 2, 0] }), feet: new Pieces(group, foot, surface('bronze'), spots.map(([px, pz]) => [px, base / 2, pz]), { drop: [0, 1.2, 0] }) }; };
  // 帷子：一格一格掛上去；柱子之間有銀杆
  const sheets = (list, name) => list.map(([x0, z0, x1, z1]) => { const width = Math.hypot(x1 - x0, z1 - z0), sheet = new T.PlaneGeometry(width, high * 0.94), { uv } = sheet.attributes, { width: tw, height: th } = SURFACES[name](); for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) * width * PIXELS / tw, uv.getY(i) * high * PIXELS / th); sheet.translate(0, -high * 0.47, 0); const mesh = new T.Mesh(sheet, surface(name)); mesh.position.set((x0 + x1) / 2, base + high * 0.97, (z0 + z1) / 2); mesh.rotation.y = -Math.atan2(z1 - z0, x1 - x0); const rod = new T.Mesh(block(width, 0.18 * u, 0.18 * u, 'silver'), surface('silver')); rod.position.y = 0.02; mesh.add(rod); return cloth(group, mesh, { from: 0 }); });
  const spans = (count, from, to) => row(count, i => { const a = i / count, b = (i + 1) / count; return [lerp(from[0], to[0], a), lerp(from[1], to[1], a), lerp(from[0], to[0], b), lerp(from[1], to[1], b)]; });
  court.south = { ...run(20, i => [lerp(east, west, i / 19), -side]), sheets: sheets(spans(19, [east, -side], [west, -side]), 'hanging') }; court.north = { ...run(20, i => [lerp(east, west, i / 19), side]), sheets: sheets(spans(19, [east, side], [west, side]), 'hanging') };
  court.west = { ...run(10, i => [west, lerp(-side, side, (i + 0.5) / 10)]), sheets: sheets(spans(10, [west, -side], [west, side]), 'hanging') };
  court.eastLeft = { ...run(3, i => [east, lerp(-side, -10 * u, (i + 0.5) / 3)]), sheets: sheets(spans(3, [east, -side], [east, -10 * u]), 'hanging') }; court.eastRight = { ...run(3, i => [east, lerp(side, 10 * u, (i + 0.5) / 3)]), sheets: sheets(spans(3, [east, side], [east, 10 * u]), 'hanging') };
  court.gate = { ...run(4, i => [east, lerp(-10 * u, 10 * u, (i + 0.5) / 4)]), sheets: sheets(spans(4, [east, -10 * u], [east, 10 * u]), 'gateway') };
  court.raise = async (part, { gap = 0.07 } = {}) => { const { posts, feet, sheets: hung } = court[part]; bg(feet.show({ gap, sound: 'clang', every: 6 })); await posts.show({ gap, sound: 'thud', every: 5 }); await Promise.all(hung.map((sheet, index) => wait(index * gap + 0.001).then(() => sheet.to(1, 0.7)))); };
  court.parts = ['south', 'north', 'west', 'eastLeft', 'eastRight', 'gate']; court.stand = () => { court.parts.forEach(part => { const { posts, feet, sheets: hung } = court[part]; posts.all(); feet.all(); hung.forEach(sheet => sheet.set(1)); }); return court; }; court.size = { east, west, side }; return court;
}

// ═════════ 鋪在地上的幔子：一幅一幅鋪開、相連、扣起來 ═════════
// split 是分成兩組的地方（五幅和五幅、五幅和六幅），count 幅、每幅寬 each 肘、長 long 肘
export function layCurtains(x, z, { count = 10, split = 5, each = 4, long = 28, name = 'linen', clasp = 'gold', scale = 0.5, y = 0.8, gap = 1.6 } = {}) {
  const u = CUBIT, group = new T.Group(); group.position.set(x, y, z); group.scale.setScalar(scale); stage.add(group); const { width: tw, height: th } = SURFACES[name](), weave = { group, gap }, halves = [new T.Group(), new T.Group()]; halves.forEach(half => group.add(half));
  weave.strips = row(count, i => { const geometry = new T.PlaneGeometry(each * u, long * u), { uv } = geometry.attributes; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * each * u * PIXELS / tw, uv.getY(k) * long * u * PIXELS / th); geometry.rotateX(-Math.PI / 2); geometry.translate(0, 0, -long * u / 2); const mesh = new T.Mesh(geometry, surface(name)); mesh.castShadow = mesh.receiveShadow = true; mesh.position.set((i - split + 0.5) * each * u, 0, long * u / 2); mesh.visible = false; halves[i < split ? 0 : 1].add(mesh); return { mesh, x: x + ((i - split + 0.5) * each * u + (i < split ? -gap : gap) * u) * scale, open(seconds = 0.8) { mesh.visible = true; return tween(seconds, t => { mesh.scale.z = Math.max(0.02, easeOut(t)); mesh.position.y = Math.sin(t * Math.PI) * 0.3; }); }, set() { mesh.visible = true; } }; });
  const spread = value => { halves[0].position.x = -value * u; halves[1].position.x = value * u; }; spread(gap); weave.spread = spread;
  // 五十個鈕扣在這一邊，五十個在那一邊；五十個鉤把兩邊扣起來
  const along = i => ((i + 0.5) / 50 - 0.5) * long * u; weave.loops = [-1, 1].map((side, index) => new Pieces(halves[index], block(0.5 * u, 0.16 * u, 0.34 * u, 'loop'), surface('loop'), row(50, i => [side * 0.34 * u, 0.1 * u, along(i)]), { drop: [0, 0.5, 0] })); weave.clasps = new Pieces(group, block(1 * u, 0.24 * u, 0.3 * u, clasp), surface(clasp), row(50, i => [0, 0.26 * u, along(i)]), { drop: [0, 1, 0] });
  weave.join = (seconds = 2) => tween(seconds, t => spread(lerp(gap, 0, t))); weave.lift = (height, seconds = 2) => { const from = group.position.y; return tween(seconds, t => { group.position.y = lerp(from, height, t); }); };
  // 最後一幅摺起一半
  weave.fold = (seconds = 1.6) => { const last = weave.strips.at(-1).mesh, half = new T.Mesh(last.geometry, last.material), pivot = new T.Group(); half.castShadow = true; pivot.position.set(last.position.x, 0.05, 0); half.position.set(0, 0, last.position.z); half.scale.x = 0.5; half.position.x = each * u / 4; pivot.add(half); halves[1].add(pivot); last.scale.x = 0.5; last.position.x -= each * u / 4; return tween(seconds, t => { pivot.rotation.z = Math.PI * 0.985 * t; }); };
  weave.size = { width: count * each * u * scale, depth: long * u * scale }; return weave;
}

// ═════════ 立好的會幕和院子，從門口往裡看 ═════════（gate 是院子門的 z）
export function standingCourt(centre, gate, { withFurniture = true, covers = true } = {}) {
  const tent = buildTabernacle(centre, gate - 50 * CUBIT, { turn: Math.PI / 2 }).stand(), court = buildCourt(tent).stand(); tent.screen.set(1); tent.veil.set(1); const places = { altar: tent.at(-28), laver: tent.at(-10), door: tent.at(-2) }; if (!covers) [tent.goathair, tent.ramskins, tent.sealskins].flat().forEach(sheet => sheet.set(0));
  const altar = withFurniture ? tent.furnish('bronzealtar:4', -28, 0, { size: 0.5 }) : null, laver = withFurniture ? tent.furnish('laver:3', -10, 0, { size: 0.46 }) : null; [altar, laver].forEach(piece => { if (piece) piece.u.uBirth.value = 1; }); return { tent, court, altar, laver, places };
}

// 給造會幕的那幾章用的零件
export { Pieces, block as buildingBlock, cloth as hangingSheet, surface as buildingSurface };
