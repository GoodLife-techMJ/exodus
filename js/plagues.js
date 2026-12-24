// 十災的畫面：青蛙、飛蟲、冰雹、蝗蟲。都用 .to(強度, 秒) 開始和停下
import { Actor, P, R, bg, flash, groundAt, later, lerp, onUpdate, play, rig, tween, tweenEnv, vanish, wind } from './kit.js';

const dial = effect => { effect.k = 0; effect.to = (value, seconds = 1.5) => { const from = effect.k; return tween(seconds, t => { effect.k = lerp(from, value, t); }); }; return effect; };
// 河水變作血
export const turnToBlood = (seconds = 3) => tweenEnv({ deep: '#5e0c16', shallow: '#c23a34', glow: '#ff9a80', refl: 0.28, spark: 0.2 }, seconds);

// ── 青蛙：一隻一隻跳上來 ──
export function frogs(count, fromX, toX, { z = -0.6, depth = 3.2, y } = {}) {
  const army = Array.from({ length: count }, (_, index) => { const frog = new Actor('frog:sit', lerp(fromX, toX, (index + R() * 0.8) / count), z - R() * depth, { scale: 0.62 + R() * 0.3, birth: 0.001 }); frog.homeY = y; frog.timer = R() * 2; frog.alive = true; frog.flip = R() < 0.5; frog.mesh.visible = false; return frog; });
  onUpdate(dt => army.forEach(frog => { if (!frog.mesh.visible) return; frog.frame(0); if (!frog.alive) return; frog.timer -= dt; if (frog.timer < 0 && !frog.jump) { frog.jump = { t: 0, from: frog.p.x, to: Math.max(fromX, Math.min(toX, frog.p.x + (R() - 0.5) * 2.4)) }; frog.flip = frog.jump.to < frog.jump.from; frog.setArt('frog:jump'); }
    const ground = frog.homeY ?? groundAt(frog.p.x, frog.p.z); if (frog.jump) { frog.jump.t += dt * 2.2; const t = Math.min(1, frog.jump.t); frog.p.x = lerp(frog.jump.from, frog.jump.to, t); frog.p.y = ground + Math.sin(t * Math.PI) * 0.7; if (t >= 1) { frog.jump = null; frog.timer = 0.5 + R() * 2.4; frog.setArt('frog:sit'); } } else frog.p.y = ground; }));
  army.appear = (seconds = 3) => army.forEach((frog, index) => later(index / count * seconds, () => { frog.mesh.visible = true; bg(frog.birth(0.4)); if (index % 5 === 0) play('pop'); }));
  army.die = () => army.forEach(frog => { frog.alive = false; frog.jump = null; frog.setArt('frog:sit'); frog.p.y = frog.homeY ?? groundAt(frog.p.x, frog.p.z); frog.mesh.scale.y = 0.55; });
  army.heap = (heaps, seconds = 2) => army.forEach((frog, index) => { const x = heaps[index % heaps.length] + (R() - 0.5) * 1.8, start = frog.p.x, height = (frog.homeY ?? groundAt(x, frog.p.z)) + R() * 0.6; later(R() * 0.8, () => bg(tween(seconds, t => { frog.p.x = lerp(start, x, t); frog.p.y = lerp(frog.p.y, height, t); }))); });
  army.leave = (seconds = 2) => army.forEach((frog, index) => later(index / count * seconds, () => { bg(vanish({ a: frog }, 0.5)); })); return army;
}
// ── 飛蟲：蒼蠅、虱子；around 決定在哪裡飛 ──
export function insects({ colour = '#1c1612', size = 0.06, rate = 160, around = () => [rig.x, 2.2, -1, 18, 3.4, 3] } = {}) {
  const swarm = dial({}); onUpdate(dt => { for (let n = rate * swarm.k * dt; n > 0; n--) if (R() < n) { const [x, y, z, w, h, d] = around(); P().emit({ x: x + (R() - 0.5) * w, y: Math.max(0.8, y + (R() - 0.5) * h), z: z + (R() - 0.5) * d, vx: (R() - 0.5) * 5, vy: (R() - 0.5) * 2.4, vz: (R() - 0.5) * 1.6, drag: 0.5, life: 0.9 + R() * 0.8, size: size * (0.7 + R() * 0.6), color: colour, bright: 0.5, solid: 1, sw: 1.6 }); } }); return swarm;
}
// ── 冰雹：雷、火、下雹 ──
export function hailstorm({ width = 30 } = {}) {
  const storm = dial({}); let thunder = 1;
  onUpdate(dt => { if (storm.k < 0.02) return; for (let n = 460 * storm.k * dt; n > 0; n--) if (R() < n) P().emit({ x: rig.x + (R() - 0.5) * width, y: 7 + R() * 5, z: -5 + R() * 8, vx: -2.4, vy: -13, g: 5, floor: 0.8, life: 1.1, size: 0.035 + R() * 0.05, color: '#eaf6ff', bright: 0.95, solid: 0.9 });
    thunder -= dt * storm.k; if (thunder < 0) { thunder = 1.4 + R() * 2; play('thunder'); const x = rig.x + (R() - 0.5) * width * 0.6; bg(tween(0.5, t => flash.white = 0.42 * storm.k * (t < 0.15 || (t > 0.3 && t < 0.42) ? 1 : 0), t => t).then(() => { flash.white = 0; })); P().burst(34, (index, random) => ({ x: x + Math.sin(index * 1.7) * 0.4, y: 8 - index * 0.22, z: -4, vx: (random() - 0.5), life: 0.5, size: 0.12, color: index % 3 ? '#ffd080' : '#ffffff', bright: 2 })); P().burst(18, (index, random) => ({ x: x + (random() - 0.5) * 2, y: 0.9, z: -3, vx: (random() - 0.5) * 3, vy: 1 + random() * 2, life: 0.9, size: 0.08, color: '#ff9040', bright: 1.8 })); } });
  return storm;
}
// ── 蝗蟲：遮滿天空，也落在地上 ──
export function locusts({ width = 34, wind = 3.4 } = {}) {
  const cloud = dial({ wind }), settled = Array.from({ length: 26 }, () => { const locust = new Actor('locust', rig.x + (R() - 0.5) * width * 0.8, -3.4 + R() * 4.4, { scale: 0.5 + R() * 0.3, shadow: false, birth: 0.001 }); locust.flip = R() < 0.5; locust.mesh.visible = false; locust.timer = R(); return locust; });
  onUpdate(dt => { for (let n = 420 * cloud.k * dt; n > 0; n--) if (R() < n) P().emit({ x: rig.x + (R() - 0.5) * width, y: 1.4 + R() * 9, z: -7 + R() * 8, vx: cloud.wind * (0.6 + R() * 0.8), vy: (R() - 0.5) * 1.6, life: 1.4 + R(), size: 0.06 + R() * 0.07, color: R() < 0.5 ? '#3c2e14' : '#5c4820', bright: 0.6, solid: 1, sw: 0.9 });
    settled.forEach(locust => { if (!locust.mesh.visible) return; locust.frame(0); locust.timer -= dt; if (locust.timer < 0) { locust.timer = 0.6 + R() * 1.6; const from = locust.p.x, to = from + (R() - 0.5) * 1.6; locust.flip = to < from; const ground = groundAt(from, locust.p.z); bg(tween(0.4, t => { locust.p.x = lerp(from, to, t); locust.p.y = ground + Math.sin(t * Math.PI) * 0.5; })); } }); });
  cloud.land = () => settled.forEach((locust, index) => later(index * 0.06, () => { locust.mesh.visible = true; bg(locust.birth(0.4)); }));
  cloud.lift = direction => settled.forEach((locust, index) => later(index * 0.05, () => { locust.timer = 99; const { x, y } = locust.p; bg(tween(1.4, t => { locust.p.x = x + direction * t * 14; locust.p.y = y + t * 5; }).then(() => locust.remove())); })); return cloud;
}
// 天黑下來，只剩旅人身邊看得見
export const darkness = { top: '#020204', mid: '#040408', bot: '#08080e', fog: '#050508', hemi: '#3a3c50', ground: '#0c0c12', key: '#404460', hemiI: 0.2, keyI: 0.05, stars: 0, fogN: 5, fogF: 26, vig: 0.95, bloom: 0.7 };
