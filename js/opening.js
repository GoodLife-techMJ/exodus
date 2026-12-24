// 開場畫面：夜裡的海。點一下，海就分開，露出中間的乾地；章節清單出現時，書名移到上方
import { T, rig, camera, view, tween, wait, bg, onUpdate, clamp, lerp, flash, lampA, lampB, abortAll, NOISE } from './engine.js';
import { stage, shared, GLYPH, makeWater, makeTerrain, ripple } from './world.js';
import { newCanvas } from './art.js';
import { wipeUI, measure } from './story.js';
import { spawn, face, input } from './hero.js';
import { R, P, VOID, begin } from './stagecraft.js';
import { play, setMood } from './audio.js';
import { BOOK } from './book.js';
import { partingSea, pillar } from './signs.js';

const TITLE = BOOK.name, { uTime } = shared, BOUNDS = [-9, 9, -3, 4];
// ── 鏡頭：場景不動，用畫面平移把書名擺到想要的位置 ──
const lens = { x: 0, y: 0 };
export const leave = () => { camera.clearViewOffset(); camera.updateProjectionMatrix(); measure(); };
function cam(o) { const u = o.up ?? 0; rig.target = null; Object.assign(rig, { x: 0, y: 0, z: 0, reserve: -4000, res: -4000, shiftX: 0, ...o, up: view.portrait ? (u - 2) / 0.75 : u }); lens.x = o.lx || 0; lens.y = o.ly || 0; onUpdate(() => { rig.reserve = rig.res = -4000; camera.setViewOffset(view.w, view.h, -lens.x * view.w, -lens.y * view.h, view.w, view.h); }); } // 開場沒有字幕，不必替字幕留位置
const move = (o, d = 1.5) => { const a = { x: lens.x, y: lens.y, half: rig.half, dist: rig.dist }, b = { ...a, ...o }; return tween(d, t => { lens.x = lerp(a.x, b.x, t); lens.y = lerp(a.y, b.y, t); rig.half = lerp(a.half, b.half, t); rig.dist = lerp(a.dist, b.dist, t); }); };
// 量出畫面上的空位：字級、瀏海、螢幕大小每支手機都不同，所以書名和人物的位置用算的
const $ = id => document.getElementById(id), eye = new T.PerspectiveCamera(), V = new T.Vector3();
function spot(y, z, half = rig.half, dist = rig.dist) { // 世界上 (0,y,z) 這一點（不含平移）在畫面多高、那裡一單位是幾個像素
  const t = Math.tan(camera.fov * Math.PI / 360), d = Math.max(dist, half / (t * camera.aspect)), a = rig.pitch * Math.PI / 180, ty = rig.y + 0.9, up = view.portrait ? rig.up * 0.75 + 2 : rig.up; eye.fov = camera.fov; eye.aspect = camera.aspect; eye.updateProjectionMatrix();
  eye.position.set(0, ty + Math.sin(a) * d, Math.cos(a) * d); eye.lookAt(0, ty + up, 0); eye.updateMatrixWorld(); V.set(0, y, z).project(eye); const py = (1 - V.y) / 2 * view.h; V.set(1, y, z).project(eye); return { py, u: V.x * view.w / 2 };
}
function dock(b, d = 1.5) { // 章節頁：書名縮放、移動到清單以外的空位。b = 書名中心的高度、深度、寬、高
  const H = $('home'), first = [...H.children].find(e => e.offsetHeight > 4 && getComputedStyle(e).display !== 'none'), r = first.getBoundingClientRect(), top = parseFloat(getComputedStyle(H).paddingTop) || 20; let half = rig.half, box = view.portrait ? { x: view.w / 2, y: (top + r.top - 14) / 2, w: view.w * 0.86, h: r.top - 14 - top } : { x: r.left / 2 + 6, y: view.h * 0.46, w: r.left * 0.88, h: view.h * 0.8 };
  const want = Math.max(90, Math.min(box.w, box.h * b.w / b.h)); for (let i = 0; i < 9; i++) half *= b.w * spot(b.y, b.z, half, 6).u / want; return move({ half, dist: 6, x: box.x / view.w - 0.5, y: (box.y - spot(b.y, b.z, half, 6).py) / view.h }, d);
}
const start = () => { abortAll(); wipeUI(); flash.white = 0; flash.black = 1; };
const dawn = (d = 1) => bg(tween(d, t => flash.black = 1 - t));

// ── 書名的格子：每一格知道自己上下左右有沒有鄰居 ──
function cells({ gap = 1.7, vertical = false } = {}) {
  const gs = [...TITLE].map(c => GLYPH[c]), W = 11, H = 11, m = gs.length - 1, out = [];
  gs.forEach((g, n) => { const ox = vertical ? 0 : (n - m / 2) * (W + gap), oy = vertical ? (m / 2 - n) * (H + gap) : 0, has = (i, j) => g[j]?.[i] === '#';
    g.forEach((r, j) => [...r].forEach((c, i) => { if (c === '#') out.push({ n, i, j, x: ox + i - (W - 1) / 2, y: oy + (H - 1) / 2 - j, l: has(i - 1, j), r: has(i + 1, j), u: has(i, j - 1), d: has(i, j + 1), dr: has(i + 1, j + 1) && !has(i + 1, j) && !has(i, j + 1), dl: has(i - 1, j + 1) && !has(i - 1, j) && !has(i, j + 1) }); })); });
  const count = gs.length, span = (size) => size * count + gap * (count - 1); out.w = vertical ? W : span(W); out.h = vertical ? span(H) : H; return out;
}
// ═════════ 夜裡的海：書名亮在天上，火柱在遠遠的對岸 ═════════
const TEXEL = 7; // 書名每一格畫成幾個像素
function titleTexture() { // 每一格是一塊發亮的方磚；紅 = 有磚，綠 = 磚的明暗，藍 = 從左到右亮起來的次序
  const grid = cells({ gap: 1.6 }), pad = 3, w = Math.ceil((grid.w + pad * 2) * TEXEL), h = Math.ceil((grid.h + pad * 2) * TEXEL), canvas = newCanvas(w, h), pen = canvas.getContext('2d');
  for (const cell of grid) { const x = Math.round((cell.x + grid.w / 2 + pad) * TEXEL - TEXEL / 2), y = Math.round((grid.h / 2 - cell.y + pad) * TEXEL - TEXEL / 2), order = Math.round((cell.x + grid.w / 2) / grid.w * 200 + 20);
    for (let j = 0; j < TEXEL; j++) for (let i = 0; i < TEXEL; i++) { const edge = j === 0 || i === 0 ? 255 : j === TEXEL - 1 || i === TEXEL - 1 ? 96 : 176; pen.fillStyle = `rgb(255,${edge},${order})`; pen.fillRect(x + i, y + j, 1, 1); } }
  const texture = new T.CanvasTexture(canvas); texture.magFilter = texture.minFilter = T.NearestFilter; texture.generateMipmaps = false; return { texture, w, h };
}
let titleArt;
export function openingScene() {
  start(); const tall = view.portrait; titleArt ||= titleTexture();
  begin({ ...VOID, chaos: 0, top: '#050a20', mid: '#101f4a', bot: '#3a3f78', fog: '#1d2750', deep: '#050c22', shallow: '#1c3a6c', hemi: '#8ea2e6', ground: '#1c2140', key: '#a8bcff', hemiI: 0.85, keyI: 0.8, bloom: 0.62, vig: 0.55, dof: 0.12, refl: 0.92, spark: 0.5, rays: 0, stars: 1, fogN: 26, fogF: 92, glow: '#ffd9a0', keyX: -6, keyY: 9, keyZ: 5 }, { pitch: 7 }); setMood('sea');
  const shoreline = x => -1.4 + Math.sin(x * 0.7) * 0.25, ground = (x, z) => z > shoreline(x) ? 0.25 : Math.abs(x) < 4.4 ? -2.4 : -2;
  makeTerrain({ x0: -26, w: 52, z0: -12, d: 44, h: ground, green: 0, sandTo: 3 }); const water = makeWater({ y: 0 }); water.u.wob.value = 0.5;
  const sea = partingSea(water, { halfWidth: tall ? 2.5 : 3.4, height: tall ? 5.2 : 4.4, shore: -1.8 }), fire = pillar(0, -46, { width: 4.6, height: tall ? 13 : 10, y: -1.4 }); bg(fire.to(0.9, 3));
  spawn(0, 0.8, { bounds: BOUNDS }); face('up'); input.lock = true; cam({ half: tall ? 5.4 : 10, dist: 9, pitch: 9, up: tall ? 4.4 : 2.6 });
  // 書名：擺在火柱前面的天上，大小跟著畫面算
  const width = 13, height = width * titleArt.h / titleArt.w, depth = -15, y0 = tall ? 8.6 : 6.4, uniforms = { map: { value: titleArt.texture }, uTime, lit: { value: 0 }, texels: { value: new T.Vector2(titleArt.w, titleArt.h) } };
  const title = new T.Mesh(new T.PlaneGeometry(width, height), new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 vUv;uniform sampler2D map;uniform float uTime,lit;uniform vec2 texels;${NOISE}
    void main(){vec2 cell=(floor(vUv*texels)+.5)/texels;vec4 brick=texture2D(map,cell);if(brick.a<.5){float rim=0.;for(int i=0;i<8;i++){float a=float(i)*.785;rim=max(rim,texture2D(map,cell+vec2(cos(a),sin(a))*3.2/texels).a);}if(rim<.5||lit<.95)discard;gl_FragColor=vec4(.05,.03,.08,.82);return;}
    float turn=clamp(lit*1.5-brick.b*.62,0.,1.);if(turn<=0.)discard;float n=vn(cell*vec2(34.,14.)+vec2(0.,-uTime*.7));vec3 ember=mix(vec3(.86,.34,.10),vec3(1.,.86,.48),clamp(cell.y*1.1+(n-.5)*.7,0.,1.));vec3 c=ember*(.62+brick.g*.62);c+=vec3(1.,.8,.45)*(1.-turn)*1.4;gl_FragColor=vec4(c,turn);}` }));
  title.position.set(0, y0, depth); title.renderOrder = 6; stage.add(title);
  const top = parseFloat(getComputedStyle($('cover')).paddingTop) || 20, want = view.w * (tall ? 0.86 : 0.5); for (let i = 0; i < 9; i++) rig.half *= spot(y0, depth).u * width / want; lens.y = (top + (tall ? view.h * 0.17 : height * want / width / 2 + 6) - spot(y0, depth).py) / view.h;
  onUpdate(dt => { lampA.position.set(0, 3.4, -4); lampA.color.set('#ffb060'); lampA.distance = 20; lampA.intensity = 16 * uniforms.lit.value; lampB.position.set(0, 2, -9); lampB.color.set('#ff9a48'); lampB.distance = 22; lampB.intensity = 30 * sea.k; sea.uniforms.glow.value = 0.5 + 0.5 * sea.k; if (R() < dt * 5) P().emit({ x: (R() - 0.5) * 12, y: 0.4, z: -4 - R() * 10, vy: 0.5, life: 4, size: 0.045, color: '#ffc070', bright: 1.3, sw: 0.3 }); });
  dawn(1.4); bg((async () => { await wait(0.8); play('light'); await tween(2.2, t => uniforms.lit.value = t, t => t); })());
  let opened = false;
  const partTheSea = () => { if (opened) return; opened = true; play('rumble'); play('breath'); ripple(0, -3, 1); bg(tween(2.6, t => rig.shake = 0.25 * Math.sin(t * Math.PI))); bg(sea.part(1, 2.8)); };
  return { partTheSea, enter: () => {
    if (uniforms.lit.value < 1) bg(tween(0.6, t => uniforms.lit.value = Math.max(uniforms.lit.value, t)));
    partTheSea();
    return dock({ y: y0, z: depth, w: width, h: tall ? height * 1.5 : height * 2.6 }, 1.8);
  } };
}
