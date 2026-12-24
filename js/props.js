// 出埃及記的道具：畫法和 scenery.js 一樣，一個名字畫一張像素圖
import { C, E, P, PLUG, X, paint, rng } from './art.js';

const MUD = ['#4a3424', '#6e4e34', '#94704a', '#b89468'], REED = ['#5a4a24', '#84703a', '#b09a54', '#d8c684'], PITCH = ['#141018', '#241c28', '#3a3040'], THORN = ['#2c2a1c', '#4a4a2a', '#6e7038', '#9a9c50'], WOOD = ['#33211f', '#523529', '#775038', '#a0744e'];
const SKIN = ['#8a4e38', '#c07f58', '#e0a87c', '#f6d2a8'], SNOW = ['#9aa4b8', '#ccd4e0', '#eef2f6', '#ffffff'], LEATHER = ['#4a2c20', '#704628', '#9a683a', '#c08c54'];

Object.assign(PLUG, {
  // 積貨城的牆：1 剛起頭 … 5 蓋好
  storewall: stage => { const level = Math.max(1, +stage || 1), random = rng(17), parts = [], rows = level * 3 + 1, W = 150, H = 106;
    for (let row = 0; row < rows; row++) for (let i = 0; i < 10; i++) { const ragged = level < 5 && row > rows - 3 && random() < 0.34; if (ragged) continue; const x = 4 + i * 14.2 + (row % 2) * 4, y = H - 7 - row * 6; parts.push(P([[x, y], [x + 13.6, y], [x + 13.6, y + 6], [x, y + 6]], MUD, { bias: (random() - 0.5) * 0.18 + 0.04, noInk: 1 })); }
    if (level === 5) for (let i = 0; i < 7; i++) parts.push(P([[6 + i * 20.6, 4], [18 + i * 20.6, 4], [18 + i * 20.6, 11], [6 + i * 20.6, 11]], MUD, { bias: 0.12 }));
    parts.push(P([[62, H], [62, H - 26], [67, H - 33], [83, H - 33], [88, H - 26], [88, H]], ['#1a1214', '#2c2020', '#443228'])); return paint(W, H, parts); },
  mudpit: () => { const random = rng(5), parts = [E(38, 12, 36, 10.4, MUD, { bias: -0.14 }), E(38, 12.6, 31, 8, ['#38261c', '#523a28', '#6e5038'], { noInk: 1 })]; for (let i = 0; i < 9; i++) parts.push(E(14 + random() * 48, 9 + random() * 7, 2 + random() * 3, 1 + random(), ['#6e5038', '#8c6a48', '#b08c60'], { noInk: 1 })); return paint(76, 25, parts); },
  // 蒲草箱
  reedbox: state => { const parts = [P([[2, 10], [32, 10], [29, 21], [5, 21]], REED)]; for (let i = 0; i < 6; i++) parts.push(C(4 + i * 5.4, 10.5, 6 + i * 4.8, 20.5, 0.6, 0.6, PITCH, { noInk: 1 })); parts.push(C(5, 20.4, 29, 20.4, 1.2, 1.2, PITCH));
    if (state === 'open') parts.push(P([[4, 9.6], [30, 9.6], [28, 12], [6, 12]], ['#c8bca4', '#e8dfca', '#fdf8ea']), E(11, 8.8, 3.4, 3, SKIN, { bias: 0.2 }), E(19, 9.6, 7, 2.8, ['#8c9cb4', '#c0ccdc', '#f0f4f8']), X([[10, 9], [12, 9]], '#5a3028')); else parts.push(E(17, 9.6, 15.4, 5, REED, { bias: 0.08 }), C(4, 9.6, 30, 9.6, 0.7, 0.7, PITCH, { noInk: 1 }), C(17, 4.8, 17, 10, 0.7, 0.7, PITCH, { noInk: 1 }));
    return paint(34, 23, parts); },
  // 何烈山的荊棘
  thornbush: () => { const random = rng(9), parts = [C(34, 55, 33, 34, 2.6, 1.8, WOOD), C(33, 42, 18, 24, 1.6, 1, WOOD), C(34, 40, 52, 22, 1.6, 1, WOOD), C(33, 36, 30, 12, 1.5, 0.9, WOOD), C(34, 46, 10, 38, 1.4, 0.8, WOOD), C(34, 46, 58, 40, 1.4, 0.8, WOOD)];
    for (let i = 0; i < 40; i++) { const angle = random() * 6.283, reach = Math.sqrt(random()); parts.push(E(34 + Math.cos(angle) * reach * 27, 27 + Math.sin(angle) * reach * 19, 2.4 + random() * 2.6, 1.8 + random() * 1.8, THORN, { bias: (random() - 0.4) * 0.3, noInk: random() < 0.6 ? 1 : 0 })); }
    for (let i = 0; i < 22; i++) { const x = 8 + random() * 52, y = 8 + random() * 38; parts.push(C(x, y, x + (random() - 0.5) * 6, y - 2 - random() * 2, 0.55, 0.4, ['#b8a878', '#e4d8a8'], { noInk: 1 })); } return paint(68, 57, parts); },
  // 伸出來的手：skin 原來的樣子，snow 像雪那樣白
  hand: kind => { const flesh = kind === 'snow' ? SNOW : SKIN, sleeve = ['#5a4a3c', '#84705a', '#b09a7c', '#d8c4a4']; return paint(40, 58, [P([[12, 57], [13, 42], [28, 42], [30, 57]], sleeve), C(20.5, 44, 20.5, 31, 5.6, 5.4, flesh), E(20.5, 27, 8.8, 8.4, flesh), C(13.6, 23, 11.4, 9, 2.1, 1.8, flesh), C(18.2, 20, 17.4, 4, 2.2, 1.8, flesh), C(22.8, 20, 23.4, 4.6, 2.2, 1.8, flesh), C(27, 22, 29, 8.6, 2, 1.7, flesh), C(28, 30, 35.4, 21, 2.3, 1.8, flesh), C(12, 42.4, 29.4, 42.4, 1.5, 1.5, sleeve, { bias: 0.16 })]); },
  sandals: () => paint(24, 10, [E(6, 7, 5, 2.4, LEATHER), E(17, 6, 5, 2.4, LEATHER), C(3, 6, 8, 5, 0.7, 0.7, WOOD, { noInk: 1 }), C(14, 5, 19, 4, 0.7, 0.7, WOOD, { noInk: 1 })]),
  flint: () => paint(14, 10, [P([[1, 6], [5, 1], [12, 3], [13, 7], [6, 9]], ['#3c4048', '#646c78', '#98a4b0', '#d4dce4'])]),
  // 地上的一灘：倒出來的水變作血
  puddle: kind => paint(40, 12, [E(20, 6, 18, 4.6, kind === 'blood' ? ['#4a0c14', '#7c1820', '#b03030', '#e06850'] : ['#2c5c88', '#5494bc', '#94cce0', '#e0f8fc'], { bias: 0.1 }), E(33, 8.6, 5, 2, kind === 'blood' ? ['#4a0c14', '#7c1820', '#b03030'] : ['#2c5c88', '#5494bc', '#94cce0'], { noInk: 1 })]),
});
