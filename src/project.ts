// AETHER · ánh xạ mốc → CSS px (VFX_SPEC · Neo từ camera sang cảnh)
// Video hiển thị kiểu object-fit: cover. Lật gương đúng MỘT lần, tại đây.

export interface Cover { s: number; ox: number; oy: number; dw: number; dh: number; cw: number; ch: number }

export function coverTransform(vw: number, vh: number, cw: number, ch: number): Cover {
  const s = Math.max(cw / vw, ch / vh);
  const dw = vw * s, dh = vh * s;
  return { s, dw, dh, ox: (cw - dw) / 2, oy: (ch - dh) / 2, cw, ch };
}

export function project(xn: number, yn: number, c: Cover, mirrored: boolean): { x: number; y: number } {
  let x = c.ox + xn * c.dw;
  const y = c.oy + yn * c.dh;
  if (mirrored) x = c.cw - x;
  return { x, y };
}

export interface Anchors {
  center: { x: number; y: number }; // trung bình mốc 0, 5, 9, 13, 17
  W: number; // độ dài chiếu 5–17
  tipA: { x: number; y: number }; // mốc 8
  tipB: { x: number; y: number }; // mốc 12
  baseA: { x: number; y: number }; // mốc 5
  baseB: { x: number; y: number }; // mốc 9
  tips: { x: number; y: number }[]; // mốc 4, 8, 12, 16, 20
}

export function computeAnchors(lms: { x: number; y: number }[], c: Cover, mirrored: boolean): Anchors {
  const P = (i: number) => project(lms[i].x, lms[i].y, c, mirrored);
  const ids = [0, 5, 9, 13, 17];
  let cx = 0, cy = 0;
  for (const i of ids) { const p = P(i); cx += p.x; cy += p.y; }
  const a = P(5), b = P(17);
  const minSide = Math.min(c.cw, c.ch);
  const W = Math.max(28, Math.min(0.5 * minSide, Math.hypot(a.x - b.x, a.y - b.y)));
  return { center: { x: cx / 5, y: cy / 5 }, W, tipA: P(8), tipB: P(12), baseA: a, baseB: P(9), tips: [4, 8, 12, 16, 20].map(P) };
}

export const HAND_CONNECTIONS: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6], [6, 7], [7, 8], [5, 9], [9, 10], [10, 11], [11, 12],
  [9, 13], [13, 14], [14, 15], [15, 16], [13, 17], [0, 17], [17, 18], [18, 19], [19, 20],
];
