// AETHER · đặc trưng bàn tay (ML_SPEC §3)
// raw = 63 số: 21 mốc × (x, y, z) theo "đơn vị chiều rộng" của khung gốc, chưa lật.
//   x giữ nguyên, y nhân H/W, z giữ quy ước tương đối của MediaPipe (gần đúng cùng tỷ lệ x).

export type FeatureId = 'F0' | 'F05' | 'F1' | 'F2';
export const FEATURES: FeatureId[] = ['F0', 'F05', 'F1', 'F2'];
export const FEATURE_DIMS: Record<FeatureId, number> = { F0: 63, F05: 63, F1: 63, F2: 78 };
export const FEATURE_NOTE: Record<FeatureId, string> = {
  F0: 'raw image coords (position + scale)',
  F05: 'wrist-relative, no scale',
  F1: 'wrist-relative / |5–17|',
  F2: 'F1 + 15 distances/angles',
};

export interface NormLandmark { x: number; y: number; z: number }

export function toWidthUnits(lms: NormLandmark[], srcW: number, srcH: number): number[] {
  const ar = srcH / srcW;
  const out = new Array<number>(63);
  for (let i = 0; i < 21; i++) {
    out[3 * i] = lms[i].x;
    out[3 * i + 1] = lms[i].y * ar;
    out[3 * i + 2] = lms[i].z;
  }
  return out;
}

export function allFinite(v: number[]): boolean {
  for (let i = 0; i < v.length; i++) if (!Number.isFinite(v[i])) return false;
  return true;
}

function pt(raw: number[], i: number): [number, number, number] {
  return [raw[3 * i], raw[3 * i + 1], raw[3 * i + 2]];
}
function sub(a: number[], b: number[]) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }
function norm(a: number[]) { return Math.hypot(a[0], a[1], a[2]); }

/** Thang đo lòng bàn tay: khoảng cách 3D giữa mốc 5 và 17. */
export function palmScale(raw: number[]): number {
  return norm(sub(pt(raw, 5), pt(raw, 17)));
}

export const MIN_SCALE = 1e-4;

/** Trả null nếu mốc không hữu hạn hoặc mẫu số suy biến. Không bao giờ trả NaN/Infinity. */
export function computeFeature(raw: number[], id: FeatureId): number[] | null {
  if (raw.length !== 63 || !allFinite(raw)) return null;
  if (id === 'F0') return raw.slice();
  const w = pt(raw, 0);
  const rel = new Array<number>(63);
  for (let i = 0; i < 21; i++) {
    rel[3 * i] = raw[3 * i] - w[0];
    rel[3 * i + 1] = raw[3 * i + 1] - w[1];
    rel[3 * i + 2] = raw[3 * i + 2] - w[2];
  }
  if (id === 'F05') return rel;
  const s = palmScale(raw);
  if (!(s > MIN_SCALE)) return null;
  const f1 = rel.map((v) => v / s);
  if (id === 'F1') return f1;

  const P = (i: number) => pt(f1, i);
  const extra: number[] = [];
  for (const t of [4, 8, 12, 16, 20]) extra.push(norm(P(t))); // cổ tay ở gốc
  for (const [a, b] of [[4, 8], [8, 12], [12, 16], [16, 20], [4, 20]]) extra.push(norm(sub(P(a), P(b))));
  for (const [a, b, c] of [[2, 3, 4], [5, 6, 7], [9, 10, 11], [13, 14, 15], [17, 18, 19]]) {
    const u = sub(P(a), P(b));
    const v = sub(P(c), P(b));
    const nu = norm(u), nv = norm(v);
    let cos = nu > 1e-9 && nv > 1e-9 ? (u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (nu * nv) : 1;
    cos = Math.max(-1, Math.min(1, cos));
    extra.push(Math.acos(cos) / Math.PI);
  }
  const out = f1.concat(extra);
  return allFinite(out) ? out : null;
}

/** Trung vị từng thành phần qua nhiều khung. */
export function componentMedian(frames: number[][]): number[] {
  const n = frames.length;
  const d = frames[0].length;
  const out = new Array<number>(d);
  const col = new Array<number>(n);
  for (let j = 0; j < d; j++) {
    for (let i = 0; i < n; i++) col[i] = frames[i][j];
    col.sort((a, b) => a - b);
    out[j] = n % 2 ? col[(n - 1) >> 1] : (col[n / 2 - 1] + col[n / 2]) / 2;
  }
  return out;
}

export type QualityIssue = 'ok' | 'nan' | 'tooFar' | 'edge' | 'degenerate';

/** Kiểm tra chất lượng một khung (ML_SPEC §1). palmFrac = bề rộng 5–17 trên ảnh / cạnh ngắn. */
export function frameQuality(lms: NormLandmark[], srcW: number, srcH: number, minPalmFrac = 0.08): { issue: QualityIssue; palmFrac: number } {
  for (const p of lms) if (!Number.isFinite(p.x) || !Number.isFinite(p.y) || !Number.isFinite(p.z)) return { issue: 'nan', palmFrac: 0 };
  const dx = (lms[5].x - lms[17].x) * srcW;
  const dy = (lms[5].y - lms[17].y) * srcH;
  const palmPx = Math.hypot(dx, dy);
  const palmFrac = palmPx / Math.min(srcW, srcH);
  const raw = toWidthUnits(lms, srcW, srcH);
  if (!(palmScale(raw) > MIN_SCALE)) return { issue: 'degenerate', palmFrac };
  for (const i of [0, 5, 9, 13, 17]) {
    const p = lms[i];
    if (p.x < -0.02 || p.x > 1.02 || p.y < -0.02 || p.y > 1.02) return { issue: 'edge', palmFrac };
  }
  if (palmFrac < minPalmFrac) return { issue: 'tooFar', palmFrac };
  return { issue: 'ok', palmFrac };
}
