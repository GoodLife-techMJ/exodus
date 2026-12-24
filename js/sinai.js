// 西奈山：大山、密雲、火、煙、雷轟閃電、角聲。第十九章以後反覆出現
import { Actor, G, NOISE, P, P2, R, T, at, bg, clamp, env, face, field, fire, flash, lerp, onUpdate, plant, play, ridge, rig, shared, stage, tween, veil } from './kit.js';
import { newCanvas, rng } from './art.js';

const GRANITE = ['#1c1420', '#30212a', '#4a3236', '#664640', '#845c4c', '#a47a62', '#c89e80'], PIXELS = 16;
const dial = apply => { const control = { k: 0 }; control.to = (value, seconds = 2) => { const from = control.k; return tween(seconds, t => { control.k = lerp(from, value, t); apply(control.k); }); }; return control; };

// ── 山：從山頂往下散開的溝和稜，一格一格畫成像素 ──
let mountainArt;
function paintMountain() {
  const W = 480, H = 236, random = rng(41), canvas = newCanvas(W, H), pen = canvas.getContext('2d'), image = pen.createImageData(W, H), colours = GRANITE.map(hex => [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)));
  const table = Array.from({ length: 4096 }, random), hash = (x, y) => table[((x * 73 + y * 179) % 4096 + 4096) % 4096], ease = t => t * t * (3 - 2 * t);
  const noise = (x, y) => { const i = Math.floor(x), j = Math.floor(y), u = ease(x - i), v = ease(y - j); return lerp(lerp(hash(i, j), hash(i + 1, j), u), lerp(hash(i, j + 1), hash(i + 1, j + 1), u), v); };
  const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5];
  // 三層：後面的主峰、左右的肩、前面的山腳。peak = 山頂的位置，width = 半寬，top = 山頂的高度
  const layers = [{ peak: 238, width: 236, top: 6, power: 1.22, jag: 22, light: 0.05 }, { peak: 128, width: 150, top: 92, power: 1.05, jag: 16, light: -0.04 }, { peak: 356, width: 146, top: 80, power: 1.05, jag: 16, light: 0.02 }, { peak: 220, width: 250, top: 150, power: 0.8, jag: 20, light: -0.1 }];
  layers.forEach((layer, order) => {
    const ridge = Array.from({ length: W }, (_, x) => { const away = Math.abs(x - layer.peak) / layer.width; if (away >= 1) return H + 9; const slope = Math.pow(away, layer.power); const broken = (noise(x / 26, order * 7) - 0.5) * layer.jag * 1.3 + (noise(x / 9, order * 7 + 3) - 0.5) * layer.jag * 0.7 + (noise(x / 3, order * 7 + 5) - 0.5) * 3; return Math.round(layer.top + slope * (H - layer.top) + broken * Math.min(1, away * 5 + 0.25)); });
    for (let x = 0; x < W; x++) for (let y = Math.max(0, ridge[x]); y < H; y++) {
      const depth = y - ridge[x], angle = (x - layer.peak) / (y - layer.top + 34), gully = (a, b) => 1 - Math.abs(noise(a * 6 + 40 + noise(a * 3 + 9, b / 22) * 0.9, b / 40 + order * 11) * 2 - 1), here = gully(angle, y), beside = gully(angle + 0.03, y);
      // 岩石的面：一塊一塊斜斜的，每塊分成亮的和暗的兩半
      const u = angle * 15 + noise(x / 14, y / 11 + order * 3) * 1.7, v = y / 15 + noise(x / 17 + 5, y / 19) * 2.2 + Math.abs(angle) * 3, cell = hash(Math.floor(u) + order * 31, Math.floor(v)), face = (u - Math.floor(u)) > (v - Math.floor(v)) ? cell : 1 - cell * 0.9, crack = noise(x / 3.4 + 3, y / 6.5) > 0.77 ? -0.13 : 0;
      let tone = 0.46 + layer.light + (here - beside) * 1.25 + (here - 0.5) * 0.3 + (face - 0.5) * 0.36 + crack - angle * 0.14; tone += (noise(x / 4, y / 3 + order * 5) - 0.5) * 0.16; if (depth < 3) tone += 0.2; if (noise(x / 40 + 7, y / 5) > 0.78) tone -= 0.08; tone -= Math.max(0, y - H + 26) / 130;
      const step = Math.max(0, Math.min(colours.length - 1, Math.floor(tone * colours.length + (BAYER[(y % 4) * 4 + x % 4] / 16 - 0.5) * 0.9))), at = (y * W + x) * 4, colour = colours[depth === 0 ? Math.max(0, step - 2) : step]; image.data[at] = colour[0]; image.data[at + 1] = colour[1]; image.data[at + 2] = colour[2]; image.data[at + 3] = 255;
    }
  });
  pen.putImageData(image, 0, 0); return { canvas, W, H };
}
export function mountSinai(x, z = -11, { scale = 1, y = 0.2 } = {}) {
  mountainArt ||= paintMountain(); const { canvas, W, H } = mountainArt, width = W / PIXELS * scale, height = H / PIXELS * scale, texture = new T.CanvasTexture(canvas); texture.magFilter = T.NearestFilter; texture.minFilter = T.LinearMipmapLinearFilter; texture.colorSpace = T.SRGBColorSpace;
  const shape = { uTime: shared.uTime, size: { value: new T.Vector2(width, height) }, burning: { value: 0 }, lightning: { value: 0 } };
  const rock = new T.ShaderMaterial({ uniforms: { ...shape, map: { value: texture }, tone: { value: new T.Color() }, haze: { value: env.fog }, hazeK: { value: 0.12 } }, transparent: true, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 vUv;uniform sampler2D map;uniform vec2 size;uniform vec3 tone,haze;uniform float hazeK,burning,lightning,uTime;${NOISE}
    void main(){vec4 rock=texture2D(map,vUv);if(rock.a<.5)discard;vec2 p=(vUv-vec2(.496,.96))*size;float reach=length(p*vec2(1.,.8));float flicker=.8+.2*vn(vec2(uTime*3.,p.x*.4));vec3 c=rock.rgb*tone;
      c+=rock.rgb*vec3(1.6,.62,.2)*burning*flicker*exp(-reach*.30)*2.2;c+=rock.rgb*vec3(.8,.9,1.2)*lightning*exp(-reach*.12)*1.5;c=mix(c,haze,hazeK*(.5+.9*smoothstep(.5,0.,vUv.y)));gl_FragColor=vec4(c,1.);}` });
  rock.uniforms.uTime = shared.uTime; const mesh = new T.Mesh(new T.PlaneGeometry(width, height), rock); mesh.position.set(x, y + height / 2, z); mesh.renderOrder = -0.5; stage.add(mesh);
  const summit = { x: x - width * 0.004, y: y + height * 0.96, z };
  // ── 山頂的密雲、火和煙：同一片畫布 ──
  const crownW = width * 1.25, crownH = height * 1.5, crown = new T.ShaderMaterial({ uniforms: { ...shape, size: { value: new T.Vector2(crownW, crownH) }, peak: { value: height * 0.72 }, cloud: { value: 0 }, smoke: { value: 0 }, tone: { value: new T.Color() } }, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 vUv;uniform vec2 size;uniform float uTime,peak,cloud,smoke,burning,lightning;uniform vec3 tone;${NOISE}
    float billow(vec2 q){return vn(q)*.5+vn(q*2.1+3.)*.3+vn(q*4.3+9.)*.2;}
    void main(){vec2 p=floor((vUv-vec2(.5,0.))*size*8.)/8.;p.y-=peak;float t=uTime;
      // 密雲：罩住山頂，慢慢翻動
      float puff=billow(vec2(p.x*.34-t*.06,p.y*.62+t*.03));float cover=1.-length(vec2(p.x/(size.x*.42),(p.y+.5)/(size.y*.25)));float cloudy=smoothstep(.02,.2,cover+(puff-.5)*1.1)*cloud;
      // 煙：從山頂往上衝，像燒窯
      float up=max(0.,p.y+1.2),wide=.9+up*.42,rising=billow(vec2((p.x+sin(p.y*.5-t*.7)*.5)*.7,p.y*.5-t*.95));float smoky=smoothstep(.1,.5,(1.-abs(p.x+sin(p.y*.4-t*.5)*.4*up*.3)/wide)+(rising-.5)*1.3)*step(-1.4,p.y)*smoke*(1.-smoothstep(size.y*.42,size.y*.56,p.y));
      float shade=floor((puff*.62+rising*.34*smoky+.12+p.y*.02)*6.)/6.;vec3 dark=vec3(.10,.09,.16),pale=vec3(.46,.43,.52);vec3 c=mix(dark,pale,clamp(shade*1.15,0.,1.))*tone;
      // 火在雲裡：山頂上一排火舌，把旁邊的雲照紅
      float heart=exp(-length(p*vec2(.24,.34)));c=mix(c,c*vec3(1.9,.92,.5)+vec3(.16,.04,.0),clamp(burning*heart*1.25,0.,.92));
      float flame=billow(vec2(p.x*1.5,p.y*1.05-t*2.1)),hot=(1.-abs(p.x)/3.4)*1.05+.30-max(0.,p.y+1.1)*.36+(flame-.5)*1.7;hot=(hot-max(0.,-1.0-p.y+(flame-.5)*1.6)*1.1)*burning;
      vec3 fire=hot<.42?vec3(.50,.12,.05):hot<.62?vec3(.82,.29,.08):hot<.86?vec3(.95,.53,.16):vec3(1.,.80,.44);
      float body=max(cloudy,smoky),tongue=step(.24,hot);c=mix(c,fire,tongue*(1.-cloudy*.22));body=max(body,tongue*.97);
      c+=vec3(.75,.82,1.)*lightning*(.3+step(.55,puff)*.8)*.6;float a=floor(clamp(body,0.,1.)*7.+.5)/7.;if(a<.05)discard;gl_FragColor=vec4(c,a*.97);}` });
  crown.uniforms.uTime = shared.uTime; crown.uniforms.burning = rock.uniforms.burning; crown.uniforms.lightning = rock.uniforms.lightning; const veil = new T.Mesh(new T.PlaneGeometry(crownW, crownH), crown); veil.position.set(summit.x, y + height * 0.96 - height * 0.72 + crownH / 2, z + 0.3); veil.renderOrder = -0.4; stage.add(veil);
  const tone = new T.Color(); onUpdate(() => { tone.copy(env.hemi).multiplyScalar(0.36 * env.hemiI).add(new T.Color(env.key).multiplyScalar(0.24 * env.keyI)); rock.uniforms.tone.value.copy(tone); crown.uniforms.tone.value.copy(tone).multiplyScalar(0.72).addScalar(0.05); rock.uniforms.haze.value = env.fog; });
  const sinai = { mesh, summit, width, height, x, cloud: dial(k => { crown.uniforms.cloud.value = k; }), smoke: dial(k => { crown.uniforms.smoke.value = k; }), fire: dial(k => { rock.uniforms.burning.value = k; }), storm: { k: 0 } };
  // ── 雷轟閃電 ──
  let next = 0.6; sinai.storm.to = (value, seconds = 1) => { const from = sinai.storm.k; return tween(seconds, t => { sinai.storm.k = lerp(from, value, t); }); };
  sinai.strike = () => { play('thunder'); const boltX = summit.x + (R() - 0.5) * width * 0.42, top = summit.y + 2.4; bg(tween(0.7, t => { const flare = t < 0.12 || (t > 0.24 && t < 0.4) ? 1 : 0; rock.uniforms.lightning.value = 0.62 * flare; flash.white = 0.05 * flare; }, t => t).then(() => { rock.uniforms.lightning.value = 0; flash.white = 0; })); let offset = 0; P().burst(46, (index, random) => { offset += (random() - 0.5) * 0.5; return { x: boltX + offset, y: top - index * 0.13, z: z + 0.6, vx: 0, vy: 0, life: 0.34, size: 0.11, color: index % 4 ? '#dfe8ff' : '#ffffff', bright: 2.2 }; }); };
  onUpdate(dt => { next -= dt * sinai.storm.k; if (next < 0) { next = 1.6 + R() * 2.6; sinai.strike(); } });
  // 火星和灰
  onUpdate(dt => { if (R() < dt * 22 * sinai.fire.k) P().emit({ x: summit.x + (R() - 0.5) * 5, y: summit.y - 0.6 + R(), z: z + 0.7, vx: (R() - 0.5) * 1.2, vy: 1 + R() * 2, life: 2.6, size: 0.08, color: R() < 0.5 ? '#ff9a40' : '#ffd890', bright: 1.7, sw: 0.6 }); });
  sinai.quake = (seconds = 3, strength = 0.3) => { play('rumble'); return tween(seconds, t => { rig.shake = strength * Math.sin(t * Math.PI); }); };
  return sinai;
}
// 山下的曠野：山在 x 的位置
export function footOfSinai(environment = {}, { x = 12, scale, plants = true, ...options } = {}) {
  field({ ...environment }, { x0: -34, w: 110, hill: 0.3, n: 90, fl: 0, cr: 0, sun: null, cam: { pitch: 9, up: P2() ? 3.6 : 3.2 }, ...options }); if (plants) plant([[x - 21, -5.6, 'rock:1', 0.9], [x + 20, -5.4, 'rock:1', 0.8], [x - 15, 5.8, 'rock:1', 0.5]]);
  return mountSinai(x, -11, { scale: scale ?? (P2() ? 0.8 : 0.62) });
}
// 一團一團的雲：山頂上的雲海，和神所在的幽暗
export function cloudBank(x, z, width, { seed = 0, height = 8, y = 1.6, dark = '#3d2633', pale = '#db9475', strength = 1 } = {}) {
  const uniforms = { uTime: shared.uTime, size: { value: new T.Vector2(width, height) }, seed: { value: seed * 7.3 }, dark: { value: new T.Color(dark) }, pale: { value: new T.Color(pale) }, strength: { value: strength } };
  const material = new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 vUv;uniform float uTime,seed,strength;uniform vec2 size;uniform vec3 dark,pale;${NOISE}
    void main(){vec2 p=floor(vUv*size*8.)/8.;float n=vn(p*vec2(.5,.7)+vec2(seed-uTime*.07,uTime*.03))*.6+vn(p*vec2(1.2,1.6)+seed)*.4,edge=(1.-length((vUv-vec2(.5,.36))*vec2(2.,2.1)))+(n-.5)*.9;if(edge<.16)discard;float shade=floor((n*.7+vUv.y*.5)*6.)/6.;gl_FragColor=vec4(mix(dark,pale,shade),floor(smoothstep(.16,.4,edge)*6.)/6.*.94*strength);}` });
  material.uniforms.uTime = shared.uTime; const mesh = new T.Mesh(new T.PlaneGeometry(width, height), material); mesh.position.set(x, y, z); mesh.renderOrder = z < 0 ? -0.3 : 3; stage.add(mesh); mesh.fadeTo = (value, seconds = 2) => { const from = uniforms.strength.value; return tween(seconds, k => { uniforms.strength.value = lerp(from, value, k); }); }; return mesh;
}

// 山頂：岩石的平台，四面都是雲。sparks 是從火裡飛上來的火星
export function summitOfSinai(environment, { dark, pale, sparks = true } = {}) {
  field(environment, { x0: -34, w: 90, hill: 0, n: 0, fl: 0, cr: 0, sun: null, sky: 0, h: (x, z) => z < -4.4 - Math.sin(x * 0.7) * 0.5 || z > 6 ? -3 : 0.75 + (z < -3 && Math.sin(x * 1.3) > 0.4 ? 0.5 : 0) }); plant([[-7, -3.4, 'rock:1', 0.9], [21, -3.6, 'rock:1', 1], [26, -2.8, 'rock:1', 0.8]]);
  const banks = [[-6, -8, 13], [6, -9.4, 16], [18, -8.4, 14], [29, -9, 13], [-14, -9, 12]].map(([x, z, width], index) => cloudBank(x, z, width, { seed: index, ...(dark && { dark, pale }) }));
  onUpdate(dt => { banks.forEach((bank, index) => { bank.position.x += Math.sin(G.time * 0.2 + index * 2) * dt * 0.3; }); if (sparks && R() < dt * 9) P().emit({ x: rig.x + (R() - 0.5) * 20, y: 0.8 + R() * 5, z: -4 + R() * 4, vx: 0.4, vy: 0.8 + R(), life: 2.6, size: 0.06, color: R() < 0.6 ? '#ff9a40' : '#ffd890', bright: 1.5, sw: 0.6 }); }); return banks;
}
// 平鋪的藍寶石：一格一格往遠處鋪開，像天色那樣明淨。上面只有光，不畫任何形像
export function sapphirePavement(x, y, z, width, height) {
  const uniforms = { uTime: shared.uTime, size: { value: new T.Vector2(width, height) }, strength: { value: 0 } };
  const material = new T.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, vertexShader: 'varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: `varying vec2 vUv;uniform float uTime,strength;uniform vec2 size;${NOISE}
    void main(){vec2 p=floor(vUv*size*12.)/12.;float up=p.y/size.y,away=1./(1.1-up),across=p.x-size.x*.5;vec2 tile=vec2(across*away*.62,away*2.6),cell=floor(tile),inside=fract(tile);
      float tint=vn(cell*1.7+4.),shine=vn(cell*2.3+uTime*.35),seam=step(inside.x,.05+up*.06)+step(inside.y,.09);
      vec3 c=mix(vec3(.05,.17,.56),vec3(.20,.47,.92),floor((tint*.7+inside.y*.3)*5.)/5.);c+=vec3(.5,.68,.8)*step(.76,shine)*.45;c=mix(c,vec3(.55,.80,1.),min(1.,seam)*.62);
      c=mix(c,vec3(.86,.95,1.),smoothstep(.45,1.,up)*.85);float edge=1.-smoothstep(.30,.5,abs(vUv.x-.5)+(vn(p*1.3)-.5)*.08);edge*=smoothstep(0.,.10,vUv.y+(vn(p*2.1)-.5)*.06)*(1.-smoothstep(.93,1.,vUv.y));
      float a=floor(edge*7.+.5)/7.*strength;if(a<.02)discard;gl_FragColor=vec4(c,a);}` });
  material.uniforms.uTime = shared.uTime; const mesh = new T.Mesh(new T.PlaneGeometry(width, height), material); mesh.position.set(x, y + height / 2, z); mesh.renderOrder = -0.2; stage.add(mesh);
  const pavement = dial(k => { uniforms.strength.value = k; }); pavement.mesh = mesh; return pavement;
}
// 山坡上小小的人影，一步一步往上走。往上走到第幾成（0 山腳、1 山頂）
export function climber(sinai, art, { scale = 0.42, offset = 0, start = 0.06 } = {}) {
  const shape = new Actor(art, 0, 0, { scale, shadow: false, anim: true, fps: 6 }), place = k => { shape.p.set(sinai.summit.x + offset + Math.sin(k * 9) * 1.1 * (1 - k), lerp(0.7, sinai.summit.y - 0.3, k), sinai.mesh.position.z + 0.2); }; let level = start; place(level); shape.mesh.renderOrder = -0.45;
  onUpdate(dt => shape.frame(dt)); return { shape, to(target, seconds = 3) { const from = level; return tween(seconds, t => { level = lerp(from, target, t); place(level); }, t => t); } };
}
