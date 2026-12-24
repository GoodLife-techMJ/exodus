// 樣式：把器具一步一步組起來給人看的地方。地上一圈光，東西浮在光的上面
import { Actor, G, NIGHT2, P, P2, T, bg, eyeAt, field, fly, glow, goal, groundAt, input, later, lerp, me, onUpdate, play, pointer, rig, shared, snapCamera, stage, tween, until } from './kit.js';
import { labelAt } from './troupe.js';

export const PATTERN_NIGHT = { ...NIGHT2, top: '#060a28', mid: '#142060', bot: '#4454a0', fog: '#1c2860', hemi: '#d8dcff', hemiI: 1.1, keyI: 1, stars: 1.2 };

// ── 地上一圈一圈的光 ──
export function circleOfLight(x, z, radius = 5, { colour = '#ffd890', strength = 0 } = {}) {
  const uniforms = { uTime: shared.uTime, radius: { value: radius }, strength: { value: strength }, colour: { value: new T.Color(colour) } }, material = new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, blending: T.AdditiveBlending, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 vUv;uniform float uTime,radius,strength;uniform vec3 colour;
    float line(float d,float at,float w){return 1.-smoothstep(w*.4,w,abs(d-at));}
    void main(){vec2 p=floor((vUv-.5)*2.*radius*12.)/12.;float d=length(p)/radius,angle=atan(p.y,p.x);float a=line(d,.94,.020)+line(d,.86,.010)*.6+line(d,.52,.010)*.5;
      float tick=step(.86,d)*step(d,.94)*step(.86,cos(angle*40.+uTime*.6));a+=tick*.5;float ray=step(.52,d)*step(d,.86)*step(.985,cos(angle*12.-uTime*.25));a+=ray*.4;a+=.13*(1.-smoothstep(0.,.95,d));if(d>.98)discard;gl_FragColor=vec4(colour*a*strength,1.);}` });
  material.uniforms.uTime = shared.uTime; const geometry = new T.PlaneGeometry(radius * 2, radius * 2); geometry.rotateX(-Math.PI / 2); const mesh = new T.Mesh(geometry, material); mesh.position.set(x, groundAt(x, z) + 0.04, z); mesh.renderOrder = 1; stage.add(mesh);
  const circle = { mesh, k: strength, to(value, seconds = 1.6) { const from = circle.k; return tween(seconds, t => { circle.k = lerp(from, value, t); uniforms.strength.value = circle.k; }); } }; return circle;
}
// ── 平坦的曠野，夜空，中間一圈光 ──
export function patternGround(centre, environment = {}, { radius = 4.6, colour, z = -1.6, ...options } = {}) {
  field({ ...PATTERN_NIGHT, ...environment }, { x0: -36, w: 100, hill: 0.4, n: 60, fl: 0, cr: 0, sun: null, ...options }); const circle = circleOfLight(centre, z, radius, { colour }); glow(centre, 4.4, 2.6, () => circle.k, { c: '#ffe0b0', k: 20, dist: 15 }); return { circle, centre, z };
}
// ── 組裝中的器具：step(n) 換到下一步 ──
export function assembly(name, x, { z = -1.7, y = 1.1, size = 0.8, sway = 0.05 } = {}) {
  const scale = size * (P2() ? 0.86 : 1), piece = new Actor(name + ':1', x, z, { y, scale, birth: 0.001, sink: 0, edge: '#fff0b0', shadow: true }), item = { piece, x, y, z, stage: 0, height: piece.h, width: piece.w };
  onUpdate(() => { piece.p.y = y + Math.sin(G.time * 1.1) * sway; }); piece.mesh.visible = false;
  item.appear = (seconds = 1.2) => { piece.mesh.visible = true; item.stage = 1; play('rise'); return piece.birth(seconds); };
  item.step = (stage, { sound = 'clang', colour = '#ffe2a0', sparks = 34, extra = '' } = {}) => { item.stage = stage; piece.mesh.visible = true; piece.setArt(`${name}:${stage}${extra}`); play(sound); P().burst(sparks, (index, random) => ({ x: x + (random() - 0.5) * item.width * 0.9, y: y + random() * item.height, z: z + 0.3, vx: (random() - 0.5) * 1.6, vy: 0.4 + random() * 1.4, drag: 1.2, life: 1.3, size: 0.06, color: colour, bright: 1.6 })); return tween(0.4, t => { piece.u.uTint.value.set(colour).multiplyScalar(0.5 * (1 - t)); }); };
  // 零件飛上來，到了就換成下一步
  item.receive = async (actor, dx = 0, dy = item.height * 0.4, seconds = 0.7) => { await fly(actor, () => [x + dx, y + dy, z + 0.2], seconds, 0.7); actor.remove(); }; return item;
}
// ── 量尺寸：一條金線和一個名牌。from、to 是 [x, y] ──
export function dimension(from, to, text, { z = -1.3, seconds = 3.4, lift = 0.5 } = {}) {
  const [x0, y0] = from, [x1, y1] = to, upright = Math.abs(y1 - y0) > Math.abs(x1 - x0), length = Math.hypot(x1 - x0, y1 - y0), material = new T.MeshBasicMaterial({ color: '#ffe2a0', transparent: true, opacity: 0 }), bar = new T.Mesh(new T.BoxGeometry(upright ? 0.06 : length, upright ? length : 0.06, 0.04), material); bar.position.set((x0 + x1) / 2, (y0 + y1) / 2, z); bar.renderOrder = 6; stage.add(bar);
  [[x0, y0], [x1, y1]].forEach(([x, y]) => { const end = new T.Mesh(new T.BoxGeometry(upright ? 0.34 : 0.06, upright ? 0.06 : 0.34, 0.04), material); end.position.set(x, y, z); end.renderOrder = 6; stage.add(end); }); const tag = labelAt(text, (x0 + x1) / 2, upright ? Math.max(y0, y1) + 0.5 : (y0 + y1) / 2 + lift, z);
  play('chime'); tag.on = true; bg(tween(0.5, t => { material.opacity = t; })); later(seconds, () => { tag.on = false; bg(tween(0.6, t => { material.opacity = 1 - t; })); }); return tag;
}
// ── 從高處往下看整座建築 ──
export function overlook(x, z, { half, dist = 40, pitch = 32, up = 0.8, seconds = 0, y = 0.75 }) {
  const wide = P2() ? half[0] : half[1]; let view = rig.target; input.lock = true; if (seconds <= 0 || view === me.p || !view?.overlooking) { view = eyeAt(x, y, z); view.overlooking = true; } rig.shiftX = 0;
  if (seconds <= 0) { Object.assign(view, { x, y, z }); Object.assign(rig, { half: wide, dist, pitch, up }); snapCamera(); return Promise.resolve(view); }
  const from = { x: view.x, y: view.y, z: view.z, half: rig.half, dist: rig.dist, pitch: rig.pitch, up: rig.up }; return tween(seconds, t => { view.x = lerp(from.x, x, t); view.y = lerp(from.y, y, t); view.z = lerp(from.z, z, t); rig.half = lerp(from.half, wide, t); rig.dist = lerp(from.dist, dist, t); rig.pitch = lerp(from.pitch, pitch, t); rig.up = lerp(from.up, up, t); }).then(() => view);
}
// ── 一邊走，一邊有事情發生：走過 spots 裡的每一個 x，就執行一次 action ──
export async function asYouWalk(spots, label, action, { backwards = false } = {}) {
  let done = 0; goal(label); const passed = x => backwards ? me.p.x <= x + 0.3 : me.p.x >= x - 0.3, off = onUpdate(() => { while (done < spots.length && passed(spots[done])) { action(done); done++; } pointer(done < spots.length ? { x: spots.at(-1) + (backwards ? -0.6 : 0.6), y: me.p.y, z: me.p.z } : null); }); await until(() => done >= spots.length); off(); pointer(null); goal('');
}
