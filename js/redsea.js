// 紅海：海邊、分開的海底、埃及的車輛。第十三到十五章用
import { Actor, NOISE, P, P2, R, T, bg, cart, clamp, env, field, lerp, onUpdate, plant, play, refs, rig, shared, stage, tween, veil, warm, wind } from './kit.js';
import { partingSea } from './signs.js';

const smooth = t => { const k = Math.max(0, Math.min(1, t)); return k * k * (3 - 2 * k); };

// ── 海邊：近處是沙灘，x = 0 的地方是等一下分開的路 ──
export function seaShore(environment = {}, options = {}) {
  const shoreline = x => -2.1 - Math.sin(x * 0.35) * 0.25, halfWidth = P2() ? 2.8 : 4, floor = -0.5;
  field({ deep: '#12406c', shallow: '#4c94b8', ...environment }, { x0: -44, w: 104, n: 70, fl: 0, cr: 0, sun: null, water: true, h: (x, z) => z > shoreline(x) ? 0.75 : Math.abs(x) < halfWidth + 0.6 ? lerp(0.7, floor, smooth((shoreline(x) - z) / 4)) : -1.7, cam: { pitch: 15, up: 2.9 }, ...options });
  return partingSea(refs.water, { halfWidth, floor, height: P2() ? 6.6 : 6.4, shore: -2.3, far: -60, spread: 17, seaColours: () => [env.deep, env.shallow] });
}

// ── 從旁邊看的水牆：立在後面的高、前面的矮 ──
export function seaWall(z, { height = 9, x0 = -44, width = 120, base = 0.4, opacity = 1, lean = 0.9 } = {}) {
  const uniforms = { uTime: shared.uTime, rise: { value: 0 }, wallHeight: { value: height }, baseY: { value: base }, leanBy: { value: lean }, opacity: { value: opacity }, warmX: { value: 0 }, warmK: { value: 0 }, bright: { value: 0.84 }, fogColour: { value: env.fog }, fogNear: { value: env.fogN }, fogFar: { value: env.fogF } };
  const material = new T.ShaderMaterial({ uniforms, transparent: opacity < 1, side: T.DoubleSide, vertexShader: `varying vec3 vWorld;varying float vUp,vDepth;uniform float uTime,rise,wallHeight,baseY,leanBy;${NOISE}
    void main(){float up=uv.y,x=(modelMatrix*vec4(position,1.)).x,top=wallHeight*rise*(.9+.16*vn(vec2(x*.26,uTime*.4)));vec4 w=vec4(x,baseY+up*top,modelMatrix[3].z+up*up*leanBy+(vn(vec2(x*.5,up*3.+uTime*.6))-.5)*.35,1.);vWorld=w.xyz;vUp=up;vec4 v=viewMatrix*w;vDepth=-v.z;gl_Position=projectionMatrix*v;}`,
    fragmentShader: `varying vec3 vWorld;varying float vUp,vDepth;uniform float uTime,rise,opacity,warmX,warmK,bright,fogNear,fogFar;uniform vec3 fogColour;${NOISE}
    void main(){if(rise<.02)discard;vec2 p=floor(vWorld.xy*12.)/12.;float n=vn(vec2(p.x*.7,p.y*.6-uTime*.8))*.55+vn(vec2(p.x*2.1,p.y*1.3-uTime*1.5))*.45,streak=vn(vec2(p.x*4.6,p.y*.4+uTime*2.2));
      vec3 deep=vec3(.016,.075,.18),middle=vec3(.07,.27,.45),crest=vec3(.66,.86,.94);vec3 c=mix(deep,middle,floor((n*.75+vUp*.5)*6.)/6.);float ripples=vn(vec2(p.x*.9+uTime*.3,p.y*3.4-uTime*.5));c+=crest*(.09*step(.76,streak)+.028*step(.76,ripples))*smoothstep(.05,.8,vUp);c*=.62+.62*vUp;
      float foam=step(.965,vUp+n*.07)+step(vUp,.018+n*.028);c=mix(c,crest,clamp(foam,0.,1.)*.88);c+=vec3(1.,.62,.28)*warmK*exp(-abs(p.x-warmX)*.13)*(.16+.1*step(.6,n));c*=bright;
      float fog=smoothstep(fogNear,fogFar,vDepth)*.5;gl_FragColor=vec4(mix(c,fogColour,fog),opacity);}` });
  material.uniforms.uTime = shared.uTime; const mesh = new T.Mesh(new T.PlaneGeometry(width, 1, 140, 14), material); mesh.position.set(x0 + width / 2, 0, z); mesh.frustumCulled = false; mesh.renderOrder = opacity < 1 ? 5 : 1; stage.add(mesh);
  onUpdate(() => { uniforms.fogColour.value = env.fog; uniforms.fogNear.value = env.fogN; uniforms.fogFar.value = env.fogF; });
  const wall = { k: 0, uniforms, mesh }; wall.to = (value, seconds = 2) => { const from = wall.k; return tween(seconds, t => { wall.k = lerp(from, value, t); uniforms.rise.value = wall.k; }); }; return wall;
}
// 海底的乾地：水在左右作了牆垣（從旁邊看，一道在後面、一道在前面）
export function seaBed(environment = {}) {
  field({ ...environment }, { x0: -44, w: 130, n: 0, fl: 0, cr: 0, sun: null, h: (x, z) => 0.5 + (z < -4.4 ? 0 : 0.14 * Math.sin(x * 0.7) * Math.sin(z * 1.3)) }); plant([[-8, -3.6, 'rock:1', 0.4], [9, -3.8, 'rock:1', 0.3], [24, -3.5, 'rock:1', 0.42], [40, -3.7, 'rock:1', 0.34]]);
  const back = seaWall(-4.8, { height: P2() ? 9.4 : 8.4 }), front = seaWall(4.9, { height: 1.15, opacity: 0.86, lean: -0.3, base: 0.3 }); bg(back.to(1, 0.05)); bg(front.to(1, 0.05));
  const shoal = Array.from({ length: 9 }, (_, index) => { const fish = new Actor('sea:fish' + 'ABC'[index % 3], -10 + index * 6 + R() * 3, -4.0, { y: 2.6 + R() * 4, scale: 0.8, shadow: false, anim: true }); fish.pace = (index % 2 ? 1 : -1) * (0.5 + R() * 0.7); fish.flip = fish.pace < 0; fish.u.uTint.value.setRGB(-0.16, -0.06, 0.1); return fish; });
  onUpdate(dt => shoal.forEach((fish, index) => { fish.p.x += fish.pace * dt; fish.p.y += Math.sin(shared.uTime.value * 0.8 + index) * dt * 0.12; if (Math.abs(fish.p.x - rig.x) > 22) fish.p.x = rig.x - Math.sign(fish.pace) * 21; fish.frame(dt); }));
  onUpdate(dt => { if (R() < dt * 26) P().emit({ x: rig.x + (R() - 0.5) * 24, y: 1 + R() * 7, z: -4.2, vy: -1.4 - R(), vz: 0.6, g: 2.4, life: 1.3, size: 0.06, color: '#d8f2fc', bright: 1, solid: 0.7 }); });
  return { back, front, warm(x, strength) { [back, front].forEach(wall => { wall.uniforms.warmX.value = x; wall.uniforms.warmK.value = strength; }); } };
}

// ── 一邊黑暗：埃及營那一邊的幕 ──
export function darkVeil(x, { width = 13, z = 2.4, height = 26 } = {}) {
  const uniforms = { uTime: shared.uTime, strength: { value: 0 } }, material = new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vUv;varying vec3 vWorld;void main(){vUv=uv;vec4 w=modelMatrix*vec4(position,1.);vWorld=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}', fragmentShader: `varying vec2 vUv;varying vec3 vWorld;uniform float uTime,strength;${NOISE}
    void main(){vec2 p=floor(vWorld.xy*8.)/8.;float n=vn(vec2(p.x*.5-uTime*.2,p.y*.4))*.6+vn(p*1.3+uTime*.15)*.4;float a=smoothstep(1.04,.8,vUv.x+(n-.5)*.22)*strength;gl_FragColor=vec4(.018,.022,.05,floor(a*9.)/9.*.95);}` });
  material.uniforms.uTime = shared.uTime; const mesh = new T.Mesh(new T.PlaneGeometry(width, height), material); mesh.position.set(x - width / 2, height / 2 - 3, z); mesh.renderOrder = 7; stage.add(mesh); const veil = { k: 0, p: mesh.position };
  veil.to = (value, seconds = 2) => { const from = veil.k; return tween(seconds, t => uniforms.strength.value = veil.k = lerp(from, value, t)); }; return veil;
}

// ── 法老的車輛 ──
export const chariots = (positions, { speed = 4.6, flip = false, scale = 0.9 } = {}) => positions.map(([x, z], index) => cart('chariot', x, z, { sp: speed + (index % 3) * 0.25, flip, beast: 'horse', s: scale, riders: [[index === 0 ? 'pharaoh' : 'egypt', index === 0 ? 'royal' : 'linen', 0.1, 1.05]] }));
// 車輪脫落：車子歪下去，輪子滾到一邊
export function loseWheel(chariot, direction = 1) {
  chariot.to = null; play('crack'); const wheel = new Actor('wheel', chariot.p.x, chariot.p.z + 0.3, { scale: 0.8 }), startX = wheel.p.x; bg(tween(1.4, t => { wheel.p.x = startX + direction * t * 2.4; wheel.mesh.rotation.z = -direction * t * 5; })); bg(tween(0.7, t => { chariot.w.mesh.rotation.z = -direction * 0.24 * t; })); return wheel;
}
// 大東風：從右邊（東）往左邊颳
export function eastWind({ strength = 34 } = {}) {
  const wind = { k: 0, to: (value, seconds = 2) => { const from = wind.k; return tween(seconds, t => { wind.k = lerp(from, value, t); }); } };
  onUpdate(dt => { for (let n = strength * wind.k * dt; n > 0; n--) if (R() < n) P().emit({ x: rig.x + 13, y: 0.9 + R() * 8, z: -10 + R() * 14, vx: -10 - R() * 5, vy: (R() - 0.5) * 0.6, life: 2.6, size: 0.05, color: '#d8e8f4', bright: 0.8, sw: 0.4 }); }); return wind;
}

