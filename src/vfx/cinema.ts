// AETHER · lớp dàn dựng: tích năng lượng, sóng, phóng, va chạm, nổ; và hậu kỳ (bloom, chiếu sáng lên hình camera).
// Chỉ nhận trạng thái phép, không ảnh hưởng nhận diện.
import * as THREE from 'three';
import type { Effect } from '../store';
import type { Cover } from '../project';

/** Hai màu năng lượng của mỗi phép: màu thân và màu nóng. */
export const PALETTE: Record<Effect, [number, number]> = {
  solaris: [0xff7a1c, 0xffe2a0], abyss: [0x7a35ff, 0xffa8e8], glacia: [0x2fa8ff, 0xe2faff], voltaris: [0x3a6bff, 0xd6e4ff],
  ignis: [0xff3a0a, 0xffc860], aqua: [0x0f8cff, 0x9ff6ff], sakura: [0xff4a92, 0xffd6e8], portal: [0x10d8a8, 0xc0ffec],
};

const N3 = /* glsl */ `
float h3(vec3 p){ p = fract(p*0.3183099 + 0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i=floor(x); vec3 f=fract(x); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x), mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x), mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y), f.z); }`;

const FULL_VS = /* glsl */ `varying vec2 vP; void main(){ vec4 w = modelMatrix*vec4(position, 1.0); vP = w.xy; gl_Position = projectionMatrix*viewMatrix*w; }`;

const ENERGY_FS = /* glsl */ `
varying vec2 vP;
uniform vec2 uC; uniform vec2 uRes; uniform float uW; uniform float uI; uniform float uCharge; uniform float uTime; uniform float uReduce;
uniform vec3 uA; uniform vec3 uB;
uniform vec4 uRing[4]; uniform vec4 uRing2[4]; // (tâm x, tâm y, bán kính, độ sáng) · (độ răng cưa, mầm, gai, 0)
uniform vec4 uOrb; uniform vec2 uOrbDir; uniform vec4 uBoom; // boom: (x, y, tiến độ, bật)
${N3}
void main(){
  vec3 col = vec3(0.0);
  if (uI > 0.01) {
    vec2 p = vP - uC; float r = length(p) + 1e-3; vec2 dir = p/r;
    float a = n3(vec3(dir*2.8, uTime*0.55)), b = n3(vec3(dir*8.0, uTime*0.9 + 5.0));
    float rays = pow(clamp(a*1.35, 0.0, 1.0), 3.5)*(0.45 + b);
    float reach = uW*(0.8 + 2.0*uCharge);
    col += mix(uA, uB, rays*0.7)*rays*exp(-r/reach)*(0.35 + 0.85*uCharge)*uI;
    col += uA*exp(-r/(uW*(0.55 + 0.5*uCharge)))*(0.10 + 0.13*uCharge)*uI;
    // tia điện phóng quanh lõi khi đã nạp
    if (uCharge > 0.35 && uReduce < 0.5) {
      float fr = floor(uTime*13.0);
      for (int i = 0; i < 4; i++) {
        float fi = float(i); float hh = h3(vec3(fr, fi*3.7, 1.3)); if (hh < 0.35) continue;
        float an = 6.28318*h3(vec3(floor(uTime*13.0/3.0), fi, 9.1)) + hh*0.5;
        vec2 d0 = vec2(cos(an), sin(an)); float al = dot(p, d0); if (al < uW*0.35) continue;
        float pe = p.x*d0.y - p.y*d0.x; float len = uW*(1.1 + 1.2*uCharge*hh);
        float off = (n3(vec3(al/uW*5.5, fr, fi)) - 0.5)*uW*0.75 + (n3(vec3(al/uW*17.0, fr, fi + 9.0)) - 0.5)*uW*0.22;
        float d = abs(pe - off*smoothstep(uW*0.3, uW*0.9, al));
        float k = min(1.6, 1.5/(d + 0.6))*(1.0 - smoothstep(len*0.55, len, al));
        col += (uB*k + uA*exp(-d/(uW*0.07))*0.5*(1.0 - smoothstep(len*0.5, len, al)))*uI*smoothstep(0.35, 0.8, uCharge);
      }
    }
  }
  for (int i = 0; i < 4; i++) {
    float al = uRing[i].w; if (al < 0.01) continue;
    vec2 p = vP - uRing[i].xy; float r = length(p) + 1e-3; vec2 dir = p/r; float R = uRing[i].z;
    if (abs(r - R) > uW*1.6) continue;
    float jag = uRing2[i].x, sd = uRing2[i].y;
    float el = jag > 0.01 ? ((n3(vec3(dir*22.0, sd + floor(uTime*18.0))) - 0.5)*1.5 + (n3(vec3(dir*55.0, sd)) - 0.5))*jag*uW*0.20 : (n3(vec3(dir*30.0, sd + uTime*6.0)) - 0.5)*uW*0.025;
    float d = r - R - el, ad = abs(d);
    float line = min(1.5, (1.3 + 1.6*step(0.01, jag))/(ad + 0.9));
    float gl = exp(-ad/(uW*0.08))*0.42 + exp(-ad/(uW*0.35))*0.07;
    float sp = pow(n3(vec3(dir*42.0, sd*1.7)), 7.0)*9.0*exp(-max(d, 0.0)/(uW*0.30))*step(0.0, d)*uRing2[i].z;
    vec2 g = floor(vP/2.5); float du = step(0.93, h3(vec3(g, floor(uTime*9.0))))*exp(-ad/(uW*0.075))*0.9;
    col += (mix(uA, uB, clamp(line*0.8, 0.0, 1.0))*line + uA*gl + mix(uA, uB, 0.6)*(sp + du))*al;
  }
  if (uOrb.w > 0.01) {
    vec2 q = vP - uOrb.xy; float r = length(q) + 1e-3, R = uOrb.z; vec2 dir = q/r;
    float st = pow(n3(vec3(dir*7.0, uTime*3.0)), 3.0)*exp(-r/(R*3.2))*2.2;
    float al0 = dot(q, -uOrbDir), along = max(al0, 0.0), pe = abs(q.x*uOrbDir.y - q.y*uOrbDir.x);
    float tail = step(0.0, al0)*exp(-pe/(R*(0.30 + 0.05*along/R)))*exp(-along/(R*7.0));
    col += (vec3(1.0)*exp(-pow(r/(R*0.32), 2.0))*1.3 + uB*exp(-r/(R*0.32))*0.8 + uA*exp(-r/(R*1.1))*0.8 + mix(uA, uB, 0.4)*(st + tail*0.9))*uOrb.w;
  }
  if (uBoom.w > 0.5) {
    vec2 p = vP - uBoom.xy; float r = length(p) + 1e-3; vec2 dir = p/r; float t = uBoom.z, M = max(uRes.x, uRes.y);
    float env = pow(1.0 - t, 1.25)*smoothstep(0.0, 0.05, t);
    float s1 = n3(vec3(dir*15.0, 3.0 + t*1.2)), s2 = n3(vec3(dir*48.0, 8.0 + t*2.0)), s3 = n3(vec3(dir*110.0, 1.0));
    float ray = smoothstep(0.45, 0.78, s1)*0.50 + smoothstep(0.46, 0.74, s2)*0.85 + smoothstep(0.60, 0.88, s3)*0.60;
    float open = smoothstep(0.0, 1.0, (0.12 + t*7.0) - r/M); // tia lan từ tâm ra mép
    col += (uA*(0.10 + ray*1.05) + mix(uA, uB, 0.55)*ray*ray*0.75*(0.25 + exp(-r/(M*0.38))))*env*open;
    col += (uB*exp(-r/(M*0.060)) + vec3(1.0)*exp(-pow(r/(M*0.050*(1.0 + 0.6*sin(t*3.14))), 1.5)))*env*1.35;
  }
  col = clamp(col, 0.0, 4.0);
  gl_FragColor = vec4(col, clamp(max(col.r, max(col.g, col.b)), 0.0, 1.0));
}`;

const DEBRIS_VS = /* glsl */ `
attribute vec4 seed; uniform vec4 uBoom; uniform vec2 uRes; uniform float uPx; varying float vA; varying float vS; varying float vR;
void main(){
  float t = uBoom.z; float M = max(uRes.x, uRes.y);
  float an = seed.x*6.28318; float sp = (0.18 + 0.95*seed.y*seed.y + 0.25*seed.z);
  float e = 1.0 - pow(1.0 - t, 2.4);
  vec2 p = uBoom.xy + vec2(cos(an), sin(an))*M*(0.03 + sp*e*0.85) + vec2(0.0, M*0.22*t*t);
  gl_Position = projectionMatrix*viewMatrix*vec4(p, 6.0, 1.0);
  gl_PointSize = uPx*(5.0 + 30.0*seed.w*seed.w)*(0.55 + 0.9*e);
  vA = 1.0 - smoothstep(0.55, 0.95, t); vS = seed.z; vR = seed.x*20.0 + t*(6.0 + 14.0*seed.y)*(seed.z > 0.5 ? 1.0 : -1.0);
}`;
const DEBRIS_FS = /* glsl */ `
uniform vec3 uA; varying float vA; varying float vS; varying float vR;
void main(){
  vec2 q = (gl_PointCoord - 0.5)*2.0; float c = cos(vR), s = sin(vR); q = mat2(c, s, -s, c)*q; q.x *= 1.5 + 0.8*vS;
  float d = max(abs(q.x)*0.9 + abs(q.y)*0.35, abs(q.y)*0.95 + q.x*0.25*(vS - 0.5)); // mảnh đá góc cạnh
  if (d > 0.72) discard;
  float rim = smoothstep(0.50, 0.70, d); vec3 col = mix(vec3(0.015, 0.01, 0.03), uA*0.75, rim*0.6);
  gl_FragColor = vec4(col*vA, vA);
}`;

const QUAD = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;
const BLUR_FS = /* glsl */ `
varying vec2 vUv; uniform sampler2D t; uniform vec2 d;
void main(){ vec3 c = texture2D(t, vUv).rgb*0.2042;
  c += (texture2D(t, vUv + d*1.4076).rgb + texture2D(t, vUv - d*1.4076).rgb)*0.3040*0.9999;
  c += (texture2D(t, vUv + d*3.2941).rgb + texture2D(t, vUv - d*3.2941).rgb)*0.0939; gl_FragColor = vec4(c, 1.0); }`;

const COMP_FS = /* glsl */ `
varying vec2 vUv;
uniform sampler2D tVid; uniform sampler2D tFx; uniform sampler2D tB1; uniform sampler2D tB2;
uniform vec4 uVid; uniform float uMirror; uniform vec2 uRes; uniform vec2 uShake; uniform float uDark; uniform float uW;
uniform vec3 uLight; uniform vec3 uLightCol; uniform float uInk; uniform vec3 uInkCol; uniform vec4 uWarp[4];
vec3 vid(vec2 px){ if (uMirror > 0.5) px.x = uRes.x - px.x; vec2 u = abs(vec2((px.x - uVid.x)/uVid.z, 1.0 - (px.y - uVid.y)/uVid.w)); return texture2D(tVid, 1.0 - abs(1.0 - u)).rgb; }
float lum(vec3 c){ return dot(c, vec3(0.299, 0.587, 0.114)); }
void main(){
  vec2 px = vec2(vUv.x, 1.0 - vUv.y)*uRes + uShake;
  vec2 fu = vec2(px.x/uRes.x, 1.0 - px.y/uRes.y);
  vec2 q = px;
  for (int i = 0; i < 4; i++) { if (uWarp[i].w < 0.01) continue; // không khí bị sóng bẻ cong
    vec2 d = px - uWarp[i].xy; float r = length(d) + 1e-3; float k = (r - uWarp[i].z)/(uW*0.32); q -= d/r*exp(-k*k)*uWarp[i].w*uW*0.16; }
  vec3 V = vid(q); vec4 fx = texture2D(tFx, fu); vec3 b1 = texture2D(tB1, fu).rgb, b2 = texture2D(tB2, fu).rgb;
  float L = lum(V); vec2 e = vUv - 0.5; float vig = dot(e, e)*1.6;
  vec3 g = mix(V, vec3(L)*vec3(0.88, 0.94, 1.08), uDark*0.5)*(1.0 - min(0.97, uDark*(0.92 + 0.35*vig)));
  float dl = distance(px, uLight.xy)/(uW*(1.15 + 1.2*max(0.0, uLight.z - 1.2))); float li = uLight.z/(1.0 + dl*dl*dl);
  g += V*(mix(uLightCol, vec3(1.0), 0.12)*li*0.95 + b2*0.75);            // ánh sáng phép nhân với màu thật của tay và đồ vật
  g += uLightCol*li*0.02;
  float solid = fx.a*(1.0 - smoothstep(0.05, 0.4, max(fx.r, max(fx.g, fx.b)))); // vật đen (lõi Abyss, mảnh vỡ) phải giữ đen
  vec3 col = g*(1.0 - fx.a) + fx.rgb + (b1*0.42 + b2*0.28)*(1.0 - 0.85*solid);
  if (uInk > 0.01) { // khung va chạm: nét sáng trên nền tối, một lần, không chớp trắng
    vec2 o = vec2(1.6, 0.0);
    float gx = lum(vid(q + o.xy)) - lum(vid(q - o.xy)), gy = lum(vid(q + o.yx)) - lum(vid(q - o.yx));
    float ed = smoothstep(0.035, 0.16, length(vec2(gx, gy)));
    vec2 rd = normalize(px - uLight.xy + 1e-3); float sl = fract(sin(floor(atan(rd.y, rd.x)*46.0)*12.9898)*43758.5453);
    float speed = step(0.90, sl)*smoothstep(uW*1.0, uW*6.0, distance(px, uLight.xy))*0.35;
    vec3 ink = vec3(0.01, 0.0, 0.03) + uInkCol*(ed*0.95 + step(0.62, L)*0.16 + speed) + fx.rgb*0.9;
    col = mix(col, ink, uInk);
  }
  vec3 hi = 0.8 + (1.0 - exp(-(col - 0.8)*4.0))*0.2; col = mix(col, hi, step(0.8, col));
  gl_FragColor = vec4(col, 1.0);
}`;

export type CinemaCue = 'ignite' | 'wave' | 'charged' | 'fusion' | 'launch' | 'impact' | 'boom';

interface Ring { x: number; y: number; t: number; dur: number; max: number; a: number; jag: number; seed: number; spike: number; delay: number }

/** Trạng thái dàn dựng, thuần thời gian nên kiểm thử được. */
export class Director {
  charge = 0;
  phase: 'idle' | 'hold' | 'launch' | 'ink' | 'boom' = 'idle';
  t = 0;
  from = { x: 0, y: 0 };
  to = { x: 0, y: 0 };
  pal: [THREE.Color, THREE.Color] = [new THREE.Color(1, 1, 1), new THREE.Color(1, 1, 1)];
  rings: Ring[] = [];
  cues: CinemaCue[] = [];
  shake = 0;
  private last: string | null = null;
  private wave = 0;
  private wasFull = false;
  static LAUNCH = 0.5; static INK = 0.14; static BOOM = 1.4; static FILL = 2.2;

  reset() { this.charge = 0; this.phase = 'idle'; this.last = null; this.rings = []; this.cues = []; this.shake = 0; this.wasFull = false; }

  get busy() { return this.phase === 'launch' || this.phase === 'ink' || this.phase === 'boom'; }

  ring(x: number, y: number, max: number, dur: number, o: Partial<Ring> = {}) {
    if (this.rings.length >= 4) this.rings.shift();
    this.rings.push({ x, y, t: 0, dur, max, a: 1, jag: 0, seed: Math.random() * 50, spike: 1, delay: 0, ...o });
  }

  /** act = phép đang phát (null nếu đã cắt); c = tâm lòng bàn tay; w,h = khung hình. */
  step(dt: number, act: string | null, c: { x: number; y: number }, W: number, w: number, h: number, reduce: boolean) {
    this.cues = [];
    const M = Math.max(w, h);
    for (const r of this.rings) { if (r.delay > 0) r.delay -= dt; else r.t += dt; }
    this.rings = this.rings.filter((r) => r.t < r.dur);
    this.shake *= Math.exp(-dt * 5.5);
    if (act) {
      if (act !== this.last) {
        if (this.last && this.charge > 0.3) { // đổi phép khi đang có năng lượng: hai luồng hòa vào nhau
          this.cues.push('fusion'); this.ring(c.x, c.y, M * 0.6, 0.9, { jag: 0.6 }); this.ring(c.x, c.y, M * 0.75, 1.1, { delay: 0.12 });
          this.shake = Math.max(this.shake, 0.5);
        } else { this.cues.push('ignite'); this.ring(c.x, c.y, W * 3.2, 0.8); }
        this.charge = 0; this.wave = 0; this.wasFull = false;
      }
      this.charge = Math.min(1, this.charge + dt / Director.FILL);
      if (this.charge >= 1 && !this.wasFull) { this.wasFull = true; this.cues.push('charged'); this.ring(c.x, c.y, M * 0.7, 1.0, { jag: 0.25 }); this.shake = Math.max(this.shake, 0.3); }
      this.wave += dt;
      if (this.charge > 0.25 && this.wave > (this.wasFull ? 0.95 : 1.35)) { this.wave = 0; this.cues.push('wave'); this.ring(c.x, c.y, M * (0.35 + 0.3 * this.charge), 1.25, { a: 0.55 + 0.45 * this.charge }); }
      if (!this.busy) this.phase = 'hold';
    } else if (this.last && this.charge >= 1 && !this.busy) {
      this.phase = 'launch'; this.t = 0; this.from = { ...c };
      // bay ra xa, về phía trên khung hình
      this.to = { x: w * 0.5 + (c.x - w * 0.5) * 0.25, y: h * 0.27 };
      this.charge = 0; this.cues.push('launch');
      this.ring(c.x, c.y, W * 4, 0.5, { jag: 0.2 });
    } else if (!this.busy) { this.phase = 'idle'; this.charge = Math.max(0, this.charge - dt * 4); }
    this.last = act;
    if (this.busy) {
      this.t += dt;
      if (this.phase === 'launch' && this.t >= Director.LAUNCH) { this.t = 0; this.phase = reduce ? 'boom' : 'ink'; this.cues.push(reduce ? 'boom' : 'impact'); if (reduce) this.explode(M); }
      else if (this.phase === 'ink' && this.t >= Director.INK) { this.t = 0; this.phase = 'boom'; this.cues.push('boom'); this.explode(M); this.shake = 1; }
      else if (this.phase === 'boom' && this.t >= Director.BOOM) { this.phase = act ? 'hold' : 'idle'; this.t = 0; }
    }
  }
  private explode(M: number) {
    this.rings = [];
    this.ring(this.to.x, this.to.y, M * 0.72, 1.15, { jag: 1, spike: 0.4 });
    this.ring(this.to.x, this.to.y, M * 0.95, 1.2, { jag: 1, spike: 0.4, delay: 0.13 });
  }
  /** Vị trí và cỡ (theo W) của quả cầu đang bay. */
  orb() {
    if (this.phase !== 'launch') return null;
    const k = this.t / Director.LAUNCH, e = k * k * (1.6 - 0.6 * k);
    return { x: this.from.x + (this.to.x - this.from.x) * e, y: this.from.y + (this.to.y - this.from.y) * e, s: 0.62 * (1 - 0.72 * e) };
  }
}

const mkQuad = (fs: string, uniforms: Record<string, THREE.IUniform>) => new THREE.ShaderMaterial({ vertexShader: QUAD, fragmentShader: fs, uniforms, depthTest: false, depthWrite: false, blending: THREE.NoBlending });
const v4s = () => Array.from({ length: 4 }, () => new THREE.Vector4());

export class Cinema {
  dir = new Director();
  dark = 0;
  energy: THREE.Mesh;
  private emat: THREE.ShaderMaterial;
  private debris: THREE.Points;
  private demat: THREE.ShaderMaterial;
  private quadScene = new THREE.Scene();
  private quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  private quad: THREE.Mesh;
  private blur: THREE.ShaderMaterial;
  private comp: THREE.ShaderMaterial;
  private rt: THREE.WebGLRenderTarget[] = [];
  private tex: THREE.Texture | null = null;
  private source: HTMLVideoElement | HTMLCanvasElement | null = null;
  private srcKey = '';
  private lastFrame = -1;
  private geo = new THREE.PlaneGeometry(2, 2);
  private dgeo = new THREE.BufferGeometry();
  private w = 1; private h = 1; private W = 100;
  private light = new THREE.Vector3();
  private lightI = 0;
  cover: Cover | null = null;
  mirrored = false;
  core = 0; // cỡ lõi sáng tại tâm, cho phép không có quả cầu riêng

  constructor(scene: THREE.Scene, glow: (m: THREE.ShaderMaterial) => THREE.ShaderMaterial) {
    this.emat = glow(new THREE.ShaderMaterial({
      vertexShader: FULL_VS, fragmentShader: ENERGY_FS, transparent: true, depthWrite: false, depthTest: false, side: THREE.DoubleSide,
      uniforms: {
        uC: { value: new THREE.Vector2() }, uRes: { value: new THREE.Vector2(1, 1) }, uW: { value: 100 }, uI: { value: 0 }, uCharge: { value: 0 }, uTime: { value: 0 }, uReduce: { value: 0 },
        uA: { value: new THREE.Color() }, uB: { value: new THREE.Color() }, uRing: { value: v4s() }, uRing2: { value: v4s() },
        uOrb: { value: new THREE.Vector4() }, uOrbDir: { value: new THREE.Vector2(0, -1) }, uBoom: { value: new THREE.Vector4() },
      },
    }));
    this.energy = new THREE.Mesh(this.geo, this.emat);
    this.energy.frustumCulled = false; this.energy.renderOrder = 0; this.energy.visible = false;
    const N = 84, seed = new Float32Array(N * 4);
    for (let i = 0; i < seed.length; i++) seed[i] = Math.random();
    this.dgeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    this.dgeo.setAttribute('seed', new THREE.BufferAttribute(seed, 4));
    this.demat = new THREE.ShaderMaterial({
      vertexShader: DEBRIS_VS, fragmentShader: DEBRIS_FS, transparent: true, depthWrite: false, depthTest: false, premultipliedAlpha: true,
      uniforms: { uBoom: this.emat.uniforms.uBoom, uRes: this.emat.uniforms.uRes, uA: this.emat.uniforms.uA, uPx: { value: 1 } },
    });
    this.debris = new THREE.Points(this.dgeo, this.demat);
    this.debris.frustumCulled = false; this.debris.renderOrder = 6; this.debris.visible = false;
    scene.add(this.energy, this.debris);
    this.blur = mkQuad(BLUR_FS, { t: { value: null }, d: { value: new THREE.Vector2() } });
    this.comp = mkQuad(COMP_FS, {
      tVid: { value: null }, tFx: { value: null }, tB1: { value: null }, tB2: { value: null }, uVid: { value: new THREE.Vector4() }, uMirror: { value: 0 }, uRes: this.emat.uniforms.uRes,
      uShake: { value: new THREE.Vector2() }, uDark: { value: 0 }, uW: { value: 100 }, uLight: { value: this.light }, uLightCol: this.emat.uniforms.uA, uInk: { value: 0 }, uInkCol: this.emat.uniforms.uB, uWarp: { value: v4s() },
    });
    this.quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.comp);
    this.quad.frustumCulled = false;
    this.quadScene.add(this.quad);
  }

  setSource(s: HTMLVideoElement | HTMLCanvasElement | null) { this.source = s; }

  get active() { return this.dir.phase !== 'idle' || this.dark > 0.012 || this.dir.rings.length > 0; }

  resize(w: number, h: number) { this.w = w; this.h = h; this.emat.uniforms.uRes.value.set(w, h); this.energy.position.set(w / 2, h / 2, 0); this.energy.scale.set(w / 2, h / 2, 1); this.freeTargets(); }

  setPalette(a: THREE.Color, b: THREE.Color, k: number) { if (this.dir.busy) return; this.emat.uniforms.uA.value.lerp(a, k); this.emat.uniforms.uB.value.lerp(b, k); }

  update(dt: number, time: number, act: string | null, c: { x: number; y: number }, W: number, intensity: number, reduce: boolean) {
    const D = this.dir;
    D.step(dt, act, c, W, this.w, this.h, reduce);
    if (W > 1) this.W = W;
    const u = this.emat.uniforms;
    const target = D.busy ? (D.phase === 'boom' ? 0.86 * (1 - Math.pow(D.t / Director.BOOM, 3)) : 0.9) : act ? 0.62 + 0.22 * D.charge : 0;
    this.dark += (target - this.dark) * (1 - Math.exp(-dt * (target > this.dark ? 5 : 7)));
    u.uTime.value = time; u.uW.value = this.W; u.uReduce.value = reduce ? 1 : 0; u.uCharge.value = D.charge;
    u.uC.value.set(c.x, c.y); u.uI.value = intensity;
    for (let i = 0; i < 4; i++) {
      const r = D.rings[i], a = u.uRing.value[i] as THREE.Vector4, b = u.uRing2.value[i] as THREE.Vector4, wp = this.comp.uniforms.uWarp.value[i] as THREE.Vector4;
      if (!r || r.delay > 0) { a.w = 0; wp.w = 0; continue; }
      const k = r.t / r.dur, R = r.max * (1 - Math.pow(1 - k, 2.1)), al = r.a * Math.pow(1 - k, 0.9) * Math.min(1, k * 12);
      a.set(r.x, r.y, R, al); b.set(r.jag, r.seed, r.spike, 0);
      wp.set(r.x, r.y, R, reduce ? 0 : al * (r.jag > 0.5 ? 1.3 : 0.8));
    }
    const orb = D.orb();
    if (orb) { u.uOrb.value.set(orb.x, orb.y, this.W * orb.s, 1); u.uOrbDir.value.set(D.to.x - D.from.x, D.to.y - D.from.y).normalize(); }
    else if (D.phase === 'ink') u.uOrb.value.set(D.to.x, D.to.y, this.W * 0.2, 1);
    else if (this.core > 0 && act) { u.uOrb.value.set(c.x, c.y, this.W * this.core * (1 + 0.9 * D.charge), intensity); u.uOrbDir.value.set(0, -1); }
    else u.uOrb.value.w = 0;
    u.uBoom.value.set(D.to.x, D.to.y, D.phase === 'boom' ? D.t / Director.BOOM : 0, D.phase === 'boom' ? 1 : 0);
    this.debris.visible = D.phase === 'boom' && !reduce;
    this.energy.visible = this.active;
    // nguồn sáng chính
    const boomI = D.phase === 'boom' ? 2.2 * Math.pow(1 - D.t / Director.BOOM, 1.5) : 0;
    const li = D.busy ? (orb ? 0.8 : boomI) : intensity * (0.8 + 0.5 * D.charge) * (1 + 0.08 * Math.sin(time * 11));
    this.lightI += (li - this.lightI) * (1 - Math.exp(-dt * 18));
    const lp = orb ?? (D.busy ? D.to : c);
    this.light.set(lp.x, lp.y, this.lightI);
    const s = reduce ? 0 : D.shake * D.shake * 13;
    this.comp.uniforms.uShake.value.set(Math.sin(time * 71) * s, Math.cos(time * 59 + 1) * s);
    this.comp.uniforms.uDark.value = Math.min(0.92, this.dark);
    this.comp.uniforms.uInk.value = D.phase === 'ink' ? 1 : 0;
  }

  private freeTargets() { for (const r of this.rt) r.dispose(); this.rt = []; }

  private syncTexture(): boolean {
    const s = this.source;
    if (!s || !this.cover) return false;
    const isVid = s instanceof HTMLVideoElement;
    const sw = isVid ? s.videoWidth : s.width, sh = isVid ? s.videoHeight : s.height;
    if (!sw || (isVid && s.readyState < 2)) return false;
    const key = sw + 'x' + sh;
    if (!this.tex || key !== this.srcKey) {
      this.tex?.dispose();
      this.tex = isVid ? new THREE.VideoTexture(s as HTMLVideoElement) : new THREE.Texture(s as any);
      this.tex.colorSpace = THREE.NoColorSpace;
      this.tex.minFilter = this.tex.magFilter = THREE.LinearFilter; this.tex.generateMipmaps = false;
      this.srcKey = key; this.lastFrame = -1;
      this.comp.uniforms.tVid.value = this.tex;
    }
    if (!isVid && this.lastFrame !== 0) { this.lastFrame = 0; this.tex.needsUpdate = true; }
    return true;
  }

  /** Kết xuất có hậu kỳ. Trả false nếu chưa có hình camera để ghép. */
  render(r: THREE.WebGLRenderer, scene: THREE.Scene, cam: THREE.Camera, scale: number): boolean {
    if (!this.syncTexture()) return false;
    if (!this.rt.length) {
      const mk = (k: number, depth = false) => new THREE.WebGLRenderTarget(Math.max(2, Math.round(this.w * k)), Math.max(2, Math.round(this.h * k)), { depthBuffer: depth, stencilBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
      this.rt = [mk(scale, true), mk(0.28), mk(0.28), mk(0.07), mk(0.07)];
    }
    const [fx, a, b, c, d] = this.rt;
    r.setRenderTarget(fx); r.clear(); r.render(scene, cam);
    const pass = (src: THREE.WebGLRenderTarget, dst: THREE.WebGLRenderTarget, dx: number, dy: number) => {
      this.quad.material = this.blur; this.blur.uniforms.t.value = src.texture; this.blur.uniforms.d.value.set(dx / dst.width, dy / dst.height);
      r.setRenderTarget(dst); r.render(this.quadScene, this.quadCam);
    };
    pass(fx, a, 1, 0); pass(a, b, 0, 1); pass(b, a, 1.7, 0); pass(a, b, 0, 1.7);
    pass(b, c, 1, 0); pass(c, d, 0, 1); pass(d, c, 1.8, 0); pass(c, d, 0, 1.8);
    const u = this.comp.uniforms, cv = this.cover!;
    u.tFx.value = fx.texture; u.tB1.value = b.texture; u.tB2.value = d.texture; u.uW.value = this.W;
    u.uVid.value.set(cv.ox, cv.oy, cv.dw, cv.dh); u.uMirror.value = this.mirrored ? 1 : 0;
    this.quad.material = this.comp;
    r.setRenderTarget(null); r.render(this.quadScene, this.quadCam);
    return true;
  }

  setPx(px: number) { this.demat.uniforms.uPx.value = px; }
  dispose() { this.freeTargets(); this.tex?.dispose(); this.geo.dispose(); this.dgeo.dispose(); this.quad.geometry.dispose(); for (const m of [this.emat, this.demat, this.blur, this.comp]) m.dispose(); }
}
