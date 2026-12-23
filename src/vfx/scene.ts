// AETHER · kết xuất 3D. Một canvas WebGL trong suốt đặt trên <video> DOM, đơn vị = CSS px, trục y hướng xuống.
// Không tự sửa nhãn: chỉ nhận phép đang hoạt động, cường độ và điểm neo.
import * as THREE from 'three';
import type { Anchors, Cover } from '../project';
import type { ControlView } from '../control';
import type { Effect, Quality } from '../store';
import { Cinema, PALETTE, CinemaCue } from './cinema';

export const PARTICLES: Record<Quality, number> = { lite: 500, balanced: 2500, ultra: 10000 };
const MAX_PARTICLES = PARTICLES.ultra;
const EFFECT_INDEX: Record<Effect, number> = { solaris: 0, abyss: 1, glacia: 2, voltaris: 3, ignis: 4, aqua: 5, sakura: 6, portal: 7 };
const N_FX = 8;

const NOISE = /* glsl */ `
float h3(vec3 p){ p = fract(p*0.3183099 + 0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float n3(vec3 x){ vec3 i=floor(x); vec3 f=fract(x); f=f*f*(3.0-2.0*f);
  return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x), mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
             mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x), mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y), f.z); }
`;

const PARTICLE_VS = /* glsl */ `
uniform float uTime; uniform float uW; uniform float uPx; uniform float uIntensity; uniform float uReduce;
uniform vec2 uCenter; uniform vec2 uTipA; uniform vec2 uTipB; uniform vec2 uBaseA;
uniform vec2 uTrail[16];
uniform vec4 uWeights; uniform vec4 uWeights2; uniform vec2 uTips[5]; uniform float uPetals; uniform vec3 uTint; uniform float uTintMix;
attribute vec4 seed;
varying vec3 vColor; varying float vAlpha; varying vec2 vPetal; // vPetal: (mức cánh hoa, góc xoay)
float hash(float n){ return fract(sin(n)*43758.5453123); }
mat3 rX(float a){ float c=cos(a), s=sin(a); return mat3(1.,0.,0., 0.,c,s, 0.,-s,c); }
mat3 rY(float a){ float c=cos(a), s=sin(a); return mat3(c,0.,-s, 0.,1.,0., s,0.,c); }
mat3 rZ(float a){ float c=cos(a), s=sin(a); return mat3(c,s,0., -s,c,0., 0.,0.,1.); }

void solaris(out vec3 p, out vec3 c, out float a, out float sz){
  float st = floor(seed.x*3.0);
  float dir = st == 1.0 ? -1.0 : 1.0;
  float r = uW*(0.56 + 0.30*seed.w);
  float ang = seed.y*6.28318 + uTime*dir*(0.9 + 0.7*seed.z)*(1.0 - 0.6*uReduce);
  vec3 q = vec3(cos(ang)*r, sin(ang)*r, sin(ang*3.0 + seed.z*12.0)*uW*0.04);
  if (st == 0.0) q = rZ(0.35)*rX(1.15)*q; else if (st == 1.0) q = rX(0.45)*rY(1.05)*q; else q = rZ(-0.6)*rX(-1.3)*q;
  a = 1.0; sz = 1.0;
  c = mix(vec3(1.0,0.52,0.14), vec3(1.0,0.88,0.62), seed.z);
  if (seed.w > 0.8) {
    float life = fract(uTime*(0.35 + 0.3*seed.z)*(1.0 - 0.6*uReduce) + seed.y*7.0);
    vec2 d = normalize(vec2(seed.y - 0.5, seed.z - 0.5) + 1e-3);
    q = vec3(d*uW*(0.48 + life*0.85), (seed.x - 0.5)*uW*0.4);
    a = (1.0 - life)*0.9; sz = 0.8;
    c = vec3(1.0, 0.45 + 0.3*seed.z, 0.12);
  }
  if (seed.x > 0.94) c = vec3(0.65, 0.42, 1.0);
  p = q;
}
void abyss(out vec3 p, out vec3 c, out float a, out float sz){
  float life = fract(seed.w + uTime*0.16*(1.0 - 0.5*uReduce));
  float rr = mix(0.86, 0.40, life);
  float r = uW*rr;
  float ang = seed.y*6.28318 + uTime*(0.9/rr)*(1.0 - 0.6*uReduce);
  vec3 q = vec3(cos(ang)*r, sin(ang)*r, (seed.z - 0.5)*uW*0.05);
  q = rZ(0.32)*rX(1.22)*q;
  p = q;
  c = mix(vec3(0.58,0.34,1.0), vec3(1.0,0.80,0.46), smoothstep(0.45, 1.0, life));
  a = smoothstep(0.0, 0.12, life)*(1.0 - smoothstep(0.9, 1.0, life));
  sz = 0.9 + 0.4*life;
}
void glacia(out vec3 p, out vec3 c, out float a, out float sz){
  float life = fract(seed.w + uTime*0.22*(1.0 - 0.5*uReduce));
  vec2 anchor = seed.x < 0.4 ? uTipA : (seed.x < 0.8 ? uTipB : mix(uTipA, uTipB, 0.5));
  vec2 j = (vec2(hash(seed.y*91.7), hash(seed.y*37.3)) - 0.5)*uW*0.55;
  vec2 pp = anchor + j*(0.4 + 0.6*life) + vec2(0.0, life*uW*0.5);
  p = vec3(pp - uCenter, (seed.z - 0.5)*uW*0.4);
  c = mix(vec3(0.55,0.88,1.0), vec3(0.95,0.99,1.0), seed.z);
  a = (1.0 - life)*smoothstep(0.0, 0.1, life);
  sz = 0.75;
}
void voltaris(out vec3 p, out vec3 c, out float a, out float sz){
  vec2 dir = normalize(uTipA - uBaseA + vec2(1e-3, 0.0));
  vec2 nrm = vec2(-dir.y, dir.x);
  float fr = uReduce > 0.5 ? 0.0 : floor(uTime*13.0);
  vec2 pp; a = 1.0; sz = 0.8;
  if (seed.w < 0.3) {
    float u = seed.x*14.999;
    int i = int(floor(u));
    pp = mix(uTrail[i], uTrail[i + 1], fract(u)) + nrm*(hash(seed.y*13.1 + fr) - 0.5)*uW*0.06;
    a = (1.0 - seed.x)*0.8;
  } else {
    float u = seed.x;
    float len = uW*1.15;
    float g = u*8.0;
    float j0 = hash(floor(g) + fr*7.13) - 0.5;
    float j1 = hash(floor(g) + 1.0 + fr*7.13) - 0.5;
    float off = mix(j0, j1, smoothstep(0.0, 1.0, fract(g)))*uW*0.28*u;
    pp = uTipA + dir*u*len + nrm*off;
    if (seed.z > 0.7) {
      float bs = 0.25 + 0.45*hash(floor(seed.z*5.0) + fr*3.1);
      vec2 bd = normalize(dir + nrm*(seed.z > 0.85 ? 0.9 : -0.9));
      pp = uTipA + dir*bs*len + bd*u*len*0.45 + nrm*off*0.4;
      a = 0.7*(1.0 - u);
    }
    sz = 1.5 - 0.7*u;
  }
  p = vec3(pp - uCenter, 0.0);
  c = mix(vec3(0.35,0.6,1.0), vec3(0.92,0.96,1.0), hash(seed.y*5.3 + fr)*0.7);
  if (seed.y > 0.9) c = vec3(0.75, 0.5, 1.0);
}
// Lửa bốc lên từ cả năm đầu ngón tay
void ignis(out vec3 p, out vec3 c, out float a, out float sz){
  float life = fract(seed.w + uTime*(0.75 + 0.5*seed.z)*(1.0 - 0.6*uReduce));
  int i = int(floor(min(seed.x, 0.999)*5.0));
  vec2 tip = uTips[i];
  float ga = (seed.y + fract(seed.y*57.3) + fract(seed.y*191.7))/3.0 - 0.5; // dồn về giữa
  float spread = ga*uW*0.62*sin(3.1416*pow(life, 0.55)*0.92 + 0.25);
  float sway = sin(uTime*5.0 + seed.z*6.28 + life*6.0)*uW*0.06*life*(1.0 - uReduce);
  vec2 pp = tip + vec2(spread + sway, uW*0.07 - life*uW*(0.50 + 0.55*seed.z)*(1.0 - 1.2*abs(ga)));
  p = vec3(pp - uCenter, (seed.y - 0.5)*uW*0.3);
  c = life < 0.35 ? mix(vec3(1.0,0.95,0.70), vec3(1.0,0.66,0.16), life/0.35) : mix(vec3(1.0,0.60,0.12), vec3(0.85,0.10,0.03), (life - 0.35)/0.65);
  a = smoothstep(0.0, 0.12, life)*(1.0 - life)*0.6;
  sz = 3.4*(1.0 - 0.7*life);
}
// Dải nước cuộn quanh quả cầu và giọt bắn ra
void aqua(out vec3 p, out vec3 c, out float a, out float sz){
  float sp = 1.0 - 0.6*uReduce;
  if (seed.w < 0.72) {
    float band = seed.x < 0.5 ? 1.0 : -1.0;
    float ang = seed.y*6.28318 + uTime*1.3*band*sp;
    float r = uW*(0.70 + 0.05*sin(ang*3.0 + uTime*2.0*sp) + 0.10*(seed.z - 0.5));
    vec3 q = vec3(cos(ang)*r, sin(ang)*r, sin(ang*2.0 + uTime*sp)*uW*0.10);
    p = band > 0.0 ? rZ(0.5)*rX(1.15)*q : rZ(-0.7)*rX(1.0)*q;
    a = 0.75; sz = 0.95;
  } else {
    float life = fract(seed.y*5.0 + uTime*(0.45 + 0.3*seed.z)*sp);
    float an = seed.x*6.28318;
    vec2 d = vec2(cos(an), sin(an));
    p = vec3(d*uW*(0.5 + 0.65*life) + vec2(0.0, uW*0.75*life*life - uW*0.35*life), (seed.z - 0.5)*uW*0.4);
    a = 1.0 - life; sz = 1.25;
  }
  c = mix(vec3(0.10,0.52,1.0), vec3(0.72,0.97,1.0), seed.z*seed.z);
}
// Cánh hoa bay xoắn quanh bàn tay
void sakura(out vec3 p, out vec3 c, out float a, out float sz, out float petal){
  float sp = 1.0 - 0.65*uReduce;
  petal = seed.x < uPetals ? 1.0 : 0.0;
  float life = fract(seed.w + uTime*0.14*sp);
  float ang = seed.y*6.28318 + life*7.5 + uTime*0.35*sp;
  float r = uW*(0.35 + 0.95*life + 0.22*(seed.z - 0.5));
  p = vec3(cos(ang)*r, sin(ang)*r*0.42 + uW*(0.75 - 1.75*life), sin(ang)*uW*0.75);
  a = smoothstep(0.0, 0.1, life)*(1.0 - smoothstep(0.78, 1.0, life));
  if (petal > 0.5) { sz = 5.4; c = mix(vec3(1.0,0.52,0.70), vec3(1.0,0.78,0.87), seed.z); }
  else { sz = 0.55; a *= 0.55*(0.5 + 0.5*sin(uTime*4.0*sp + seed.y*40.0)); c = vec3(1.0,0.80,0.90); }
}
// Tia lửa bắn theo tiếp tuyến của vành cổng
void portal(out vec3 p, out vec3 c, out float a, out float sz){
  float sp = 1.0 - 0.6*uReduce;
  float life = fract(seed.w + uTime*(0.8 + 0.5*seed.z)*sp);
  float ang = seed.y*6.28318 + uTime*1.6*sp;
  vec2 rad = vec2(cos(ang), sin(ang)), tan1 = vec2(-rad.y, rad.x);
  float R = uW*0.98;
  if (seed.x < 0.45) { p = vec3(rad*R*(1.0 + 0.03*(seed.z - 0.5)), 0.0); a = 0.9; sz = 1.0; }
  else { p = vec3(rad*R + (tan1*0.55 + rad*0.35)*life*uW*(0.35 + 0.5*seed.z) + vec2(0.0, life*life*uW*0.2), 0.0); a = 1.0 - life; sz = 1.0 - 0.5*life; }
  c = mix(vec3(0.20,0.95,0.80), vec3(0.85,1.0,0.95), seed.z*seed.z);
}
#define ADD_FX(w) p += p1*(w); c += c1*(w); a += a1*(w); sz += s1*(w);
void main(){
  float tw = uWeights.x + uWeights.y + uWeights.z + uWeights.w + uWeights2.x + uWeights2.y + uWeights2.z + uWeights2.w;
  vPetal = vec2(0.0);
  vColor = vec3(0.0); vAlpha = 0.0;
  if (tw < 0.002 || uIntensity < 0.002) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); gl_PointSize = 0.0; return; }
  vec3 p = vec3(0.0); vec3 c = vec3(0.0); float a = 0.0; float sz = 0.0;
  vec3 p1; vec3 c1; float a1; float s1;
  if (uWeights.x > 0.002) { solaris(p1, c1, a1, s1); p += p1*uWeights.x; c += c1*uWeights.x; a += a1*uWeights.x; sz += s1*uWeights.x; }
  if (uWeights.y > 0.002) { abyss(p1, c1, a1, s1);   p += p1*uWeights.y; c += c1*uWeights.y; a += a1*uWeights.y; sz += s1*uWeights.y; }
  if (uWeights.z > 0.002) { glacia(p1, c1, a1, s1);  p += p1*uWeights.z; c += c1*uWeights.z; a += a1*uWeights.z; sz += s1*uWeights.z; }
  if (uWeights.w > 0.002) { voltaris(p1, c1, a1, s1);p += p1*uWeights.w; c += c1*uWeights.w; a += a1*uWeights.w; sz += s1*uWeights.w; }
  if (uWeights2.x > 0.002) { ignis(p1, c1, a1, s1); ADD_FX(uWeights2.x) }
  if (uWeights2.y > 0.002) { aqua(p1, c1, a1, s1); ADD_FX(uWeights2.y) }
  if (uWeights2.z > 0.002) { float pt; sakura(p1, c1, a1, s1, pt); ADD_FX(uWeights2.z) vPetal = vec2(pt*uWeights2.z/tw, seed.y*6.28 + uTime*(1.0 + 2.0*seed.z)*(1.0 - 0.7*uReduce)); }
  if (uWeights2.w > 0.002) { portal(p1, c1, a1, s1); ADD_FX(uWeights2.w) }
  p /= tw; c /= tw; a /= tw; sz /= tw;
  c = mix(c, uTint, uTintMix);
  vec3 world = vec3(uCenter + p.xy, p.z);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(world, 1.0);
  float depth = clamp(p.z / uW, -1.0, 1.0);
  gl_PointSize = uPx * max(1.5, (2.2 + seed.z*2.8) * sz * (uW/110.0) * (1.0 + 0.35*depth));
  vColor = c;
  vAlpha = a * uIntensity * min(tw, 1.0) * (0.75 + 0.25*depth) * (vPetal.x > 0.5 ? 1.0 : 0.72);
}`;

const PARTICLE_FS = /* glsl */ `
varying vec3 vColor; varying float vAlpha; varying vec2 vPetal;
void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d); if (r > 0.5) discard;
  if (vPetal.x > 0.5) { // cánh hoa: hình giọt có khía ở đầu, đục để nổi trên nền sáng
    float cs = cos(vPetal.y), sn = sin(vPetal.y); vec2 q = mat2(cs, sn, -sn, cs)*d*2.0;
    q.x /= 0.55 + 0.45*abs(cos(vPetal.y*0.7)); // nghiêng khi bay
    float w = 0.78*sqrt(max(0.0, 1.0 - q.y*q.y))*(0.72 + 0.35*q.y);
    float notch = smoothstep(0.0, 0.10, abs(q.x) + (0.80 - q.y)*0.8);
    float m = (1.0 - smoothstep(w - 0.10, w, abs(q.x)))*notch*vAlpha;
    if (m < 0.01) discard;
    vec3 c = mix(vColor, vec3(1.0,0.40,0.62), smoothstep(0.1, -0.9, q.y)*0.6)*m; gl_FragColor = vec4(c, m); return; }
 
  float m = pow(1.0 - r*2.0, 1.6); vec3 c = vColor*m*vAlpha; gl_FragColor = vec4(c, max(c.r, max(c.g, c.b))); }`;

const QUAD_VS = /* glsl */ `varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;

const CORE_FS = /* glsl */ `
uniform float uTime; uniform float uSol; uniform float uAby; uniform float uIntensity; uniform float uLite;
uniform vec3 uTint; uniform float uTintMix;
varying vec2 vUv;
${NOISE}
void main(){
  vec2 uv = vUv*2.0 - 1.0; float d = length(uv); if (d > 1.0) discard;
  vec3 n = vec3(uv, sqrt(1.0 - d*d));
  float tw = max(uSol + uAby, 1e-4); float ma = uAby/tw;
  float f = n3(n*3.2 + vec3(0.0, 0.0, uTime*0.6));
  if (uLite < 0.5) f = 0.6*f + 0.4*n3(n*7.0 - vec3(uTime*0.4));
  vec3 sol = mix(vec3(1.0,0.42,0.08), vec3(1.0,0.93,0.72), smoothstep(0.35, 0.85, f));
  sol *= 0.55 + 0.6*n.z;
  sol += vec3(0.6,0.35,1.0)*pow(1.0 - n.z, 4.0)*0.6;
  float fr = pow(1.0 - n.z, 2.5);
  vec3 aby = vec3(0.01, 0.0, 0.03) + mix(vec3(0.55,0.3,1.0), vec3(1.0,0.75,0.4), smoothstep(0.6, 1.0, fr))*fr*0.9;
  vec3 col = mix(sol, aby, ma);
  col = mix(col, uTint*(0.4 + 0.8*n.z), uTintMix*(1.0 - ma*0.6));
  float al = uIntensity*min(tw, 1.0);
  gl_FragColor = vec4(col*al, al);
}`;

const HALO_FS = /* glsl */ `
uniform float uSol; uniform float uAby; uniform float uIntensity; uniform vec3 uTint; uniform float uTintMix;
varying vec2 vUv;
void main(){
  vec2 uv = (vUv*2.0 - 1.0)*2.4; float d = length(uv); if (d < 1.0 || d > 2.4) discard;
  float tw = max(uSol + uAby, 1e-4); float ma = uAby/tw;
  vec3 glow = mix(vec3(1.0,0.5,0.15), uTint, uTintMix)*exp(-(d - 1.0)*3.2)*0.75;
  float ring = exp(-pow((d - 1.07)*16.0, 2.0));
  vec3 ab = mix(vec3(0.6,0.35,1.0), vec3(1.0,0.78,0.45), 0.5 + 0.5*uv.x/d)*ring*0.9 + vec3(0.35,0.18,0.7)*exp(-(d - 1.0)*5.0)*0.25;
  vec3 col = mix(glow, ab, ma)*uIntensity*min(tw, 1.0);
  gl_FragColor = vec4(col, max(col.r, max(col.g, col.b)));
}`;

// Cầu nước (Aqua) và cổng không gian (Portal) trên một mặt phẳng; uv tính theo đơn vị W
const DISC_FS = /* glsl */ `
uniform float uTime; uniform float uAqua; uniform float uPortal; uniform float uIntensity; uniform float uLite;
uniform vec3 uTint; uniform float uTintMix;
varying vec2 vUv;
${NOISE}
float ring(float d, float r, float w){ return exp(-pow((d - r)/w, 2.0)); }
vec4 water(vec2 uv){
  float R = 0.56*(1.0 + 0.025*sin(atan(uv.y, uv.x)*4.0 + uTime*3.0));
  float d = length(uv)/R; if (d > 1.0) return vec4(0.0);
  vec3 n = vec3(uv/R, sqrt(max(0.0, 1.0 - d*d)));
  float w = n3(n*3.0 + vec3(0.0, uTime*0.7, uTime*0.4));
  if (uLite < 0.5) w = 0.6*w + 0.4*n3(n*6.5 - vec3(uTime*0.8, 0.0, 0.0));
  float caustic = pow(1.0 - abs(2.0*w - 1.0), 5.0);
  float fr = pow(1.0 - n.z, 2.2);
  float sp = pow(max(dot(n, normalize(vec3(-0.45, -0.6, 0.66))), 0.0), 40.0);
  vec3 body = mix(vec3(0.02,0.24,0.62), vec3(0.08,0.62,0.98), 0.5 - 0.5*n.y);
  body = mix(body, uTint*0.8, uTintMix);
  vec3 col = body + vec3(0.55,0.95,1.0)*caustic*0.6 + vec3(0.6,0.95,1.0)*fr*0.8 + vec3(1.0)*sp;
  float al = clamp(0.42 + 0.45*fr + 0.35*caustic + sp, 0.0, 1.0);
  return vec4(col*al, al);
}
vec4 gate(vec2 uv){
  float d = length(uv); if (d > 1.35) return vec4(0.0);
  float an = atan(uv.y, uv.x);
  vec3 key = mix(vec3(0.20,0.95,0.80), uTint, uTintMix);
  vec4 o = vec4(0.0);
  if (d < 0.92) { // không gian phía sau cổng: xoáy sao
    float tw = an + 2.2*(1.0 - d) + uTime*0.5;
    vec2 q = vec2(cos(tw), sin(tw))*d;
    float neb = n3(vec3(q*3.2, uTime*0.25)); if (uLite < 0.5) neb = 0.6*neb + 0.4*n3(vec3(q*7.0, 3.0 - uTime*0.3));
    vec2 g = q*13.0; vec2 id = floor(g); float hs = h3(vec3(id, 7.0));
    float star = hs > 0.80 ? smoothstep(0.20, 0.0, length(fract(g) - 0.5))*(0.6 + 0.4*sin(uTime*3.0 + hs*40.0)) : 0.0;
    vec3 sky = vec3(0.01,0.02,0.07) + mix(vec3(0.16,0.10,0.50), key*0.75, neb)*pow(neb, 2.0)*1.1 + vec3(0.9,1.0,1.0)*star;
    float al = 0.93*(1.0 - smoothstep(0.88, 0.92, d));
    o = vec4(sky*al, al);
  }
  // hai vành quay ngược chiều, vạch khắc là hoa văn tự thiết kế
  float a1 = an + uTime*0.7, a2 = an - uTime*0.45;
  float t1 = step(0.35, fract(a1*24.0/6.28318)), t2 = step(0.5, fract(a2*9.0/6.28318));
  float gl = ring(d, 0.95, 0.022) + ring(d, 1.20, 0.014) + ring(d, 1.025, 0.024)*t1*0.8;
  float cell = fract(a2*9.0/6.28318) - 0.5; float rr = (d - 1.115)/0.05;
  gl += t2*0.0 + (1.0 - smoothstep(0.02, 0.06, abs(abs(cell)*2.2 + abs(rr)*0.5 - 0.42)))*step(abs(rr), 1.0)*0.9;
  gl += exp(-abs(d - 0.97)*9.0)*0.28;
  gl = min(gl, 1.2);
  vec3 lc = mix(key, vec3(0.92,1.0,0.97), clamp(gl - 0.55, 0.0, 1.0));
  o.rgb += lc*gl; o.a = max(o.a, min(gl, 1.0));
  return o;
}
void main(){
  vec2 uv = (vUv*2.0 - 1.0)*1.4;
  vec4 o = vec4(0.0);
  if (uAqua > 0.01) o += water(uv/max(uAqua, 0.2))*uAqua;
  if (uPortal > 0.01) o += gate(uv/max(uPortal, 0.15))*uPortal;
  if (o.a < 0.004) discard;
  gl_FragColor = o*uIntensity;
}`;

const CRYSTAL_VS = /* glsl */ `varying vec3 vN; void main(){ vN = normalize(normalMatrix*normal); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`;
const CRYSTAL_FS = /* glsl */ `
uniform float uAlpha; uniform vec3 uTint; uniform float uTintMix; varying vec3 vN;
void main(){
  vec3 L = normalize(vec3(-0.4, -0.6, 0.7));
  float di = max(dot(vN, L), 0.0); float fr = pow(1.0 - abs(vN.z), 2.0);
  float sp = pow(max(dot(reflect(-L, vN), vec3(0.0, 0.0, 1.0)), 0.0), 18.0);
  vec3 col = vec3(0.42, 0.78, 1.0)*(0.28 + 0.72*di) + vec3(0.9, 1.0, 1.0)*(fr*0.8 + sp);
  col = mix(col, uTint*(0.4 + 0.7*di) + vec3(sp), uTintMix);
  float al = uAlpha*(0.72 + 0.28*fr);
  gl_FragColor = vec4(col*al, al);
}`;

export interface EffectBinding { effect: Effect; tint: THREE.Color; tintMix: number }

export interface FrameInput {
  view: ControlView;
  bind: (label: string) => EffectBinding | null;
  anchors: Anchors | null;
}

/** Cộng sáng trên canvas trong suốt: rgb tiền nhân cộng dồn, alpha hợp (để video phía sau được thay bằng ánh sáng). */
function glowBlend(m: THREE.ShaderMaterial) {
  m.blending = THREE.CustomBlending;
  m.blendEquation = THREE.AddEquation;
  m.blendSrc = THREE.OneFactor; m.blendDst = THREE.OneFactor;
  m.blendSrcAlpha = THREE.OneFactor; m.blendDstAlpha = THREE.OneMinusSrcAlphaFactor;
  return m;
}

function v2(x = 0, y = 0) { return new THREE.Vector2(x, y); }

export class VFX {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  cam: THREE.OrthographicCamera;
  quality: Quality;
  reduce: boolean;
  lost = false;
  onLost: (() => void) | null = null;
  onAutoDown: ((q: Quality) => void) | null = null;
  private pts: THREE.Points;
  private pmat: THREE.ShaderMaterial;
  private core: THREE.Mesh;
  private cmat: THREE.ShaderMaterial;
  private halo: THREE.Mesh;
  private hmat: THREE.ShaderMaterial;
  private crystals: THREE.Mesh[] = [];
  private crmat: THREE.ShaderMaterial;
  private geoms: THREE.BufferGeometry[] = [];
  private w = 1; private h = 1;
  private weights = new Array<number>(N_FX).fill(0);
  private disc!: THREE.Mesh;
  private dmat!: THREE.ShaderMaterial;
  private tips: THREE.Vector2[] = Array.from({ length: 5 }, () => v2());
  private intensity = 0;
  private grow = 0;
  private sm: { c: THREE.Vector2; a: THREE.Vector2; b: THREE.Vector2; ba: THREE.Vector2; bb: THREE.Vector2; W: number } | null = null;
  private trail: THREE.Vector2[] = Array.from({ length: 16 }, () => v2());
  private trailT = 0;
  private time = 0;
  private tint = new THREE.Color(1, 1, 1);
  private tintMix = 0;
  // FPS
  frameTimes: number[] = [];
  private lowSince: number | null = null;
  cine!: Cinema;
  /** Báo cho âm thanh, rung. */
  onCue: ((c: CinemaCue, e: Effect | null) => void) | null = null;
  private parent: HTMLElement;
  private pr = 1;
  private bound: EffectBinding | null = null;

  constructor(parent: HTMLElement, quality: Quality, reduce: boolean) {
    this.quality = quality; this.reduce = reduce; this.parent = parent;
    this.renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: 'high-performance', premultipliedAlpha: true });
    this.renderer.setClearColor(0x000000, 0);
    const el = this.renderer.domElement;
    el.className = 'vfx-canvas';
    parent.appendChild(el);
    el.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost = true; this.onLost?.(); });
    this.cam = new THREE.OrthographicCamera(0, 1, 0, 1, -10000, 10000);

    // hạt
    const g = new THREE.BufferGeometry();
    const seeds = new Float32Array(MAX_PARTICLES * 4);
    for (let i = 0; i < seeds.length; i++) seeds[i] = Math.random();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(MAX_PARTICLES * 3), 3));
    g.setAttribute('seed', new THREE.BufferAttribute(seeds, 4));
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e9);
    this.geoms.push(g);
    this.pmat = new THREE.ShaderMaterial({
      vertexShader: PARTICLE_VS, fragmentShader: PARTICLE_FS, transparent: true, depthWrite: false, depthTest: true,
      uniforms: {
        uTime: { value: 0 }, uW: { value: 100 }, uPx: { value: 1 }, uIntensity: { value: 0 }, uReduce: { value: reduce ? 1 : 0 },
        uCenter: { value: v2() }, uTipA: { value: v2() }, uTipB: { value: v2() }, uBaseA: { value: v2() },
        uTrail: { value: this.trail }, uWeights: { value: new THREE.Vector4() }, uWeights2: { value: new THREE.Vector4() }, uTips: { value: this.tips }, uPetals: { value: 0.07 }, uTint: { value: this.tint }, uTintMix: { value: 0 },
      },
    });
    glowBlend(this.pmat);
    this.pts = new THREE.Points(g, this.pmat);
    this.pts.frustumCulled = false;
    this.pts.renderOrder = 3;
    this.scene.add(this.pts);

    // lõi
    const quad = new THREE.PlaneGeometry(2, 2);
    this.geoms.push(quad);
    this.cmat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VS, fragmentShader: CORE_FS, transparent: true, depthWrite: true, side: THREE.DoubleSide, premultipliedAlpha: true,
      uniforms: { uTime: { value: 0 }, uSol: { value: 0 }, uAby: { value: 0 }, uIntensity: { value: 0 }, uLite: { value: 0 }, uTint: { value: this.tint }, uTintMix: { value: 0 } },
    });
    this.core = new THREE.Mesh(quad, this.cmat);
    this.core.renderOrder = 1;
    this.core.frustumCulled = false;
    this.scene.add(this.core);
    this.hmat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VS, fragmentShader: HALO_FS, transparent: true, depthWrite: false, side: THREE.DoubleSide,
      uniforms: { uSol: { value: 0 }, uAby: { value: 0 }, uIntensity: { value: 0 }, uTint: { value: this.tint }, uTintMix: { value: 0 } },
    });
    glowBlend(this.hmat);
    this.halo = new THREE.Mesh(quad, this.hmat);
    this.halo.renderOrder = 2;
    this.halo.frustumCulled = false;
    this.scene.add(this.halo);

    this.dmat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VS, fragmentShader: DISC_FS, transparent: true, depthWrite: false, side: THREE.DoubleSide, premultipliedAlpha: true,
      uniforms: { uTime: { value: 0 }, uAqua: { value: 0 }, uPortal: { value: 0 }, uIntensity: { value: 0 }, uLite: { value: 0 }, uTint: { value: this.tint }, uTintMix: { value: 0 } },
    });
    this.disc = new THREE.Mesh(quad, this.dmat);
    this.disc.renderOrder = 1; this.disc.frustumCulled = false; this.disc.visible = false;
    this.scene.add(this.disc);

    // tinh thể Glacia
    const oct = new THREE.OctahedronGeometry(1, 0);
    this.geoms.push(oct);
    this.crmat = new THREE.ShaderMaterial({
      vertexShader: CRYSTAL_VS, fragmentShader: CRYSTAL_FS, transparent: true, depthWrite: false, side: THREE.DoubleSide, premultipliedAlpha: true,
      uniforms: { uAlpha: { value: 0 }, uTint: { value: this.tint }, uTintMix: { value: 0 } },
    });
    for (let i = 0; i < 3; i++) {
      const m = new THREE.Mesh(oct, this.crmat);
      m.rotation.order = 'ZYX';
      m.frustumCulled = false;
      m.renderOrder = 2;
      this.crystals.push(m);
      this.scene.add(m);
    }
    this.cine = new Cinema(this.scene, glowBlend);
    this.setQuality(quality);
  }

  setQuality(q: Quality) {
    this.quality = q;
    const dpr = window.devicePixelRatio || 1;
    const pr = q === 'lite' ? 1 : q === 'balanced' ? Math.min(dpr, 1.5) : Math.min(dpr, 2);
    this.renderer.setPixelRatio(pr);
    this.pr = pr;
    if (this.w > 1) this.resizeTargets();
    this.cmat.uniforms.uLite.value = this.dmat.uniforms.uLite.value = q === 'lite' ? 1 : 0;
    this.pts.geometry.setDrawRange(0, PARTICLES[q]);
    this.pmat.uniforms.uPetals.value = Math.min(0.24, 170 / PARTICLES[q]);
    this.lowSince = null;
    this.frameTimes = [];
  }

  private get fxScale() { return this.quality === 'ultra' ? 1.5 : 1; }
  private resizeTargets() { this.cine.resize(this.w, this.h); }
  /** Hình camera để ghép ánh sáng; cover và gương phải khớp thẻ video phía dưới. */
  setCamera(src: HTMLVideoElement | HTMLCanvasElement | null, cover: Cover | null, mirrored: boolean) { this.cine.setSource(src); this.cine.cover = cover; this.cine.mirrored = mirrored; }
  get charge() { return this.cine.dir.charge; }
  get phase() { return this.cine.dir.phase; }

  setReduce(r: boolean) { this.reduce = r; this.pmat.uniforms.uReduce.value = r ? 1 : 0; }

  resize(w: number, h: number) {
    this.w = w; this.h = h;
    this.renderer.setSize(w, h, true);
    this.cam.left = 0; this.cam.right = w; this.cam.top = 0; this.cam.bottom = h;
    this.cam.updateProjectionMatrix();
    this.resizeTargets();
    this.sm = null; // xoay máy: xóa vệt cũ
  }

  clear() { this.cine.dir.reset(); this.cine.dark = 0; this.weights.fill(0); this.intensity = 0; this.sm = null; this.grow = 0; }

  update(now: number, dt: number, inp: FrameInput) {
    this.time += dt * (this.reduce ? 0.6 : 1);
    const v = inp.view;
    // trọng số phép
    const target = new Array<number>(N_FX).fill(0);
    let bind: EffectBinding | null = null;
    if (v.active) {
      bind = inp.bind(v.active);
      if (bind) target[EFFECT_INDEX[bind.effect]] = 1;
    }
    const kW = 1 - Math.exp(-dt / 0.095); // ~280 ms cho 95%
    for (let i = 0; i < N_FX; i++) this.weights[i] += (target[i] - this.weights[i]) * kW;
    if (bind) { this.tint.copy(bind.tint); this.tintMix += (bind.tintMix - this.tintMix) * kW; }
    const act = v.active && v.emitting && bind ? v.active : null;
    if (bind) this.bound = bind;
    // cường độ: tụ 240 ms, tắt 250 ms
    const iT = v.active && v.emitting ? (v.dimmed ? 0.7 : 1) : 0;
    const rate = iT > this.intensity ? dt / 0.24 : dt / 0.25;
    this.intensity = iT > this.intensity ? Math.min(iT, this.intensity + rate) : Math.max(iT, this.intensity - rate);
    if (!v.active && this.intensity <= 0.001) this.weights.fill(0);

    // điểm neo (giảm rung theo thời gian, cập nhật cả khi nhãn không đổi)
    const A = inp.anchors;
    if (A) {
      if (!this.sm) {
        this.sm = { c: v2(A.center.x, A.center.y), a: v2(A.tipA.x, A.tipA.y), b: v2(A.tipB.x, A.tipB.y), ba: v2(A.baseA.x, A.baseA.y), bb: v2(A.baseB.x, A.baseB.y), W: A.W };
        for (const p of this.trail) p.set(A.tipA.x, A.tipA.y);
        A.tips.forEach((p, i) => this.tips[i].set(p.x, p.y));
      } else {
        const k = 1 - Math.exp(-dt * 22);
        this.sm.c.lerp(v2(A.center.x, A.center.y), k);
        this.sm.a.lerp(v2(A.tipA.x, A.tipA.y), k);
        this.sm.b.lerp(v2(A.tipB.x, A.tipB.y), k);
        this.sm.ba.lerp(v2(A.baseA.x, A.baseA.y), k);
        this.sm.bb.lerp(v2(A.baseB.x, A.baseB.y), k);
        this.sm.W += (A.W - this.sm.W) * k;
        A.tips.forEach((p, i) => this.tips[i].lerp(v2(p.x, p.y), k));
      }
    }
    const S = this.sm;
    if (this.bound) {
      const [pa, pb] = PALETTE[this.bound.effect];
      const ca = new THREE.Color(pa), cb = new THREE.Color(pb);
      if (this.bound.tintMix > 0) { ca.lerp(this.bound.tint, 0.8); cb.lerp(this.bound.tint, 0.35); }
      this.cine.setPalette(ca, cb, 1 - Math.exp(-dt * 9));
    }
    // tâm năng lượng nằm ở nơi phép mọc ra
    let focus: { x: number; y: number } = S ? S.c : { x: this.w / 2, y: this.h / 2 };
    if (S && this.bound) {
      const e = this.bound.effect;
      if (e === 'voltaris') focus = S.a;
      else if (e === 'glacia') focus = { x: (S.a.x + S.b.x) / 2, y: (S.a.y + S.b.y) / 2 };
      else if (e === 'ignis') focus = { x: this.tips.reduce((a, p) => a + p.x, 0) / 5, y: this.tips.reduce((a, p) => a + p.y, 0) / 5 };
    }
    this.cine.core = this.bound?.effect === 'voltaris' ? 0.16 : 0;
    this.cine.update(dt, this.time, S ? act : null, focus, S ? S.W : 0, this.intensity, this.reduce);
    if (this.onCue) for (const q of this.cine.dir.cues) this.onCue(q, this.bound?.effect ?? null);
    // nạp càng đầy, phép càng lớn
    const SW = S ? S.W * (1 + 0.45 * this.cine.dir.charge) : 0;
    const vis = S != null && this.intensity > 0.003;
    this.pts.visible = vis;
    if (!S) { this.core.visible = this.halo.visible = this.disc.visible = false; for (const c of this.crystals) c.visible = false; return; }

    // vệt Voltaris ~200 ms
    this.trailT += dt;
    if (this.trailT > 0.014) {
      this.trailT = 0;
      for (let i = this.trail.length - 1; i > 0; i--) this.trail[i].copy(this.trail[i - 1]);
      this.trail[0].copy(S.a);
    }

    const u = this.pmat.uniforms;
    u.uTime.value = this.time;
    u.uW.value = SW;
    u.uIntensity.value = this.intensity;
    u.uCenter.value.copy(S.c);
    u.uTipA.value.copy(S.a);
    u.uTipB.value.copy(S.b);
    u.uBaseA.value.copy(S.ba);
    u.uWeights.value.set(this.weights[0], this.weights[1], this.weights[2], this.weights[3]);
    u.uWeights2.value.set(this.weights[4], this.weights[5], this.weights[6], this.weights[7]);
    u.uTintMix.value = this.tintMix;
    // cánh hoa che nhau, còn hạt sáng thì cộng dồn
    this.pmat.blendDst = this.weights[6] > 0.5 ? THREE.OneMinusSrcAlphaFactor : THREE.OneFactor;

    // cầu nước và cổng không gian
    const aq = this.weights[5], po = this.weights[7];
    this.disc.visible = vis && aq + po > 0.02;
    if (this.disc.visible) {
      this.disc.position.set(S.c.x, S.c.y, -2);
      this.disc.scale.set(SW * 1.4, SW * 1.4, 1);
      const d = this.dmat.uniforms;
      d.uTime.value = this.time; d.uAqua.value = aq; d.uPortal.value = po; d.uIntensity.value = this.intensity; d.uTintMix.value = this.tintMix;
    }
    // lõi Solaris/Abyss — cùng tâm, đổi chất liệu liên tục
    const sol = this.weights[0], aby = this.weights[1];
    const sa = sol + aby;
    const coreOn = vis && sa > 0.02;
    this.core.visible = this.halo.visible = coreOn;
    if (coreOn) {
      const ma = aby / sa;
      const R = SW * (0.44 + (0.38 - 0.44) * ma) * Math.min(1, sa) ;
      this.core.position.set(S.c.x, S.c.y, 0);
      this.core.scale.set(R, R, 1);
      this.halo.position.set(S.c.x, S.c.y, -1);
      this.halo.scale.set(R * 2.4, R * 2.4, 1);
      for (const m of [this.cmat, this.hmat]) {
        m.uniforms.uSol.value = sol; m.uniforms.uAby.value = aby; m.uniforms.uIntensity.value = this.intensity; m.uniforms.uTintMix.value = this.tintMix;
      }
      this.cmat.uniforms.uTime.value = this.time;
    }

    // tinh thể Glacia: kết tinh từ gốc trong 300 ms
    const gw = this.weights[2];
    this.grow = gw > 0.5 && this.intensity > 0.3 ? Math.min(1, this.grow + dt / 0.3) : Math.max(0, this.grow - dt / 0.25);
    const crOn = vis && gw > 0.02 && this.grow > 0.01;
    this.crmat.uniforms.uAlpha.value = this.intensity * gw;
    this.crmat.uniforms.uTintMix.value = this.tintMix;
    const spots: [THREE.Vector2, THREE.Vector2, number][] = [
      [S.a, S.ba, 1], [S.b, S.bb, 1], [S.a.clone().add(S.b).multiplyScalar(0.5), S.ba.clone().add(S.bb).multiplyScalar(0.5), 0.6],
    ];
    this.crystals.forEach((m, i) => {
      m.visible = crOn;
      if (!crOn) return;
      const [tip, base, sc] = spots[i];
      const dir = tip.clone().sub(base);
      const theta = Math.atan2(dir.y, dir.x);
      const g = this.grow * sc;
      const len = SW * 0.5 * g;
      m.position.set(tip.x + Math.cos(theta) * len * 0.6, tip.y + Math.sin(theta) * len * 0.6, SW * 0.2);
      m.scale.set(Math.max(0.01, len), Math.max(0.01, SW * 0.15 * g), Math.max(0.01, SW * 0.15 * g));
      m.rotation.set(this.time * (this.reduce ? 0.2 : 0.8) + i, 0, theta);
    });

    // FPS và hạ chất lượng tự động
    this.frameTimes.push(now);
    while (this.frameTimes.length > 2 && now - this.frameTimes[0] > 3000) this.frameTimes.shift();
    const fps = this.fps();
    if (fps != null && fps < 26 && !document.hidden) {
      if (this.lowSince == null) this.lowSince = now;
      else if (now - this.lowSince > 3000 && this.quality !== 'lite') {
        const q: Quality = this.quality === 'ultra' ? 'balanced' : 'lite';
        this.setQuality(q);
        this.onAutoDown?.(q);
      }
    } else this.lowSince = null;
  }

  fps(): number | null {
    const f = this.frameTimes;
    if (f.length < 20) return null;
    const span = f[f.length - 1] - f[0];
    return span > 0 ? ((f.length - 1) * 1000) / span : null;
  }

  render() {
    if (this.lost) return;
    const on = this.cine.active || this.intensity > 0.003;
    // Lite, hoặc chưa có hình camera: vẽ thẳng lên canvas trong suốt, làm tối cảnh bằng nền CSS.
    if (on && this.quality !== 'lite') {
      this.setPx(this.fxScale);
      if (this.cine.render(this.renderer, this.scene, this.cam, this.fxScale)) { this.parent.style.background = ''; return; }
    }
    this.setPx(this.pr);
    this.renderer.setRenderTarget(null);
    const d = this.cine.dark * 0.72;
    this.parent.style.background = d > 0.01 ? `rgba(3,2,10,${d.toFixed(3)})` : '';
    this.renderer.render(this.scene, this.cam);
  }
  private setPx(px: number) { this.pmat.uniforms.uPx.value = px; this.cine.setPx(px); }

  dispose() {
    this.onLost = null;
    this.lost = true;
    for (const g of this.geoms) g.dispose();
    for (const m of [this.pmat, this.cmat, this.hmat, this.crmat, this.dmat]) m.dispose();
    this.cine.dispose();
    this.parent.style.background = '';
    this.renderer.dispose();
    this.renderer.forceContextLoss?.();
    this.renderer.domElement.remove();
  }
}
