// Trang thử hiệu ứng (chỉ dùng khi phát triển, không nằm trong bản dựng). Neo tổng hợp, không phải tay thật.
import { VFX } from './vfx/scene';
import * as THREE from 'three';
const el = document.getElementById('s')!;
const q = new URLSearchParams(location.search);
const vfx = new VFX(el, (q.get('q') as any) ?? 'balanced', false);
vfx.resize(innerWidth, innerHeight);
const cx = innerWidth / 2, cy = innerHeight * 0.55, W = 120;
const anchors = { center: { x: cx, y: cy }, W, tipA: { x: cx - 25, y: cy - 190 }, tipB: { x: cx + 25, y: cy - 195 }, baseA: { x: cx - 30, y: cy - 60 }, baseB: { x: cx + 5, y: cy - 65 }, tips: [[95, -70], [35, -165], [0, -185], [-38, -165], [-80, -120]].map(([x, y]) => ({ x: cx + x, y: cy + y })) };
const bind = (l: string) => ({ effect: l as any, tint: new THREE.Color('#fff'), tintMix: 0 });
let label = q.get('fx') ?? 'solaris';
let t = 0;
(window as any).step = (ms: number, newLabel?: string, emitting = true) => {
  if (newLabel) label = newLabel;
  const n = Math.round(ms / 16.67);
  for (let i = 0; i < n; i++) {
    t += 16.67;
    vfx.update(t, 1 / 60, { view: { active: label, emitting, dimmed: false, pendingLabel: null, pendingProgress: 0, rejecting: false }, bind, anchors });
  }
  vfx.render();
};
(window as any).ready = true;
