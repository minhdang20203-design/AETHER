// AETHER · KNN có quyền từ chối (ML_SPEC §4)

export interface Sample { id: string; label: string; vec: number[] }

export type RejectReason = 'votes' | 'distance' | 'tie' | 'empty';

export interface Neighbor { id: string; label: string; dist: number }

export interface Prediction {
  status: 'accepted' | 'rejected';
  label: string | null; // nhãn được chấp nhận
  top: string | null; // nhãn nhiều phiếu nhất (kể cả khi bị từ chối)
  votes: number;
  k: number;
  minVotes: number;
  voteTable: [string, number][];
  neighbors: Neighbor[];
  meanDist: number | null; // trung bình khoảng cách tới láng giềng thuộc lớp đứng đầu
  maxDist: number | null;
  reason: RejectReason | null;
}

export function minVotesFor(k: number, ratio = 0.7): number {
  return Math.max(1, Math.ceil(k * ratio - 1e-9));
}

function dist(a: number[], b: number[]): number {
  let s = 0;
  for (let i = 0; i < a.length; i++) { const d = a[i] - b[i]; s += d * d; }
  return Math.sqrt(s);
}

export function nearest(samples: Sample[], q: number[], k: number, excludeId?: string): Neighbor[] {
  const all: Neighbor[] = [];
  for (const s of samples) {
    if (s.id === excludeId) continue;
    all.push({ id: s.id, label: s.label, dist: dist(s.vec, q) });
  }
  all.sort((a, b) => a.dist - b.dist || (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  return all.slice(0, Math.min(k, all.length));
}

export function predict(samples: Sample[], q: number[], k: number, minVotes: number, maxDist: number | null, excludeId?: string): Prediction {
  const nb = nearest(samples, q, k, excludeId);
  const base = { k, minVotes, neighbors: nb, maxDist };
  if (nb.length === 0) {
    return { ...base, status: 'rejected', label: null, top: null, votes: 0, voteTable: [], meanDist: null, reason: 'empty' };
  }
  const counts = new Map<string, number>();
  for (const n of nb) counts.set(n.label, (counts.get(n.label) ?? 0) + 1);
  const table = [...counts.entries()].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
  const [top, votes] = table[0];
  const own = nb.filter((n) => n.label === top);
  const meanDist = own.reduce((s, n) => s + n.dist, 0) / own.length;
  const r = { ...base, top, votes, voteTable: table, meanDist };
  if (table.length > 1 && table[1][1] === votes) return { ...r, status: 'rejected', label: null, reason: 'tie' };
  if (votes < minVotes) return { ...r, status: 'rejected', label: null, reason: 'votes' };
  if (maxDist != null && meanDist > maxDist) return { ...r, status: 'rejected', label: null, reason: 'distance' };
  return { ...r, status: 'accepted', label: top, reason: null };
}

export interface Calibration {
  status: 'calibrated' | 'insufficient';
  p95: number | null;
  floor?: number; // mức sàn = FLOOR_RATIO × khoảng cách trung vị tới lớp khác gần nhất
  n: number; // số dự đoán bỏ-một-lượt có nhãn đứng đầu đúng
  why?: 'perClass' | 'fewCorrect' | 'degenerate';
}

/**
 * Khi các lượt học quá giống nhau, p95 nhỏ hơn cả độ rung của tay lúc chạy trực tiếp và tư thế đúng cũng bị từ chối.
 * Mức sàn gắn với khoảng cách giữa các lớp nên không phụ thuộc đơn vị của đặc trưng.
 */
export const FLOOR_RATIO = 0.2;
export function classGapFloor(samples: Sample[]): number {
  const gaps: number[] = [];
  for (const a of samples) {
    let m = Infinity;
    for (const b of samples) if (b.label !== a.label) m = Math.min(m, dist(a.vec, b.vec));
    if (Number.isFinite(m)) gaps.push(m);
  }
  if (!gaps.length) return 0;
  gaps.sort((x, y) => x - y);
  return FLOOR_RATIO * gaps[gaps.length >> 1];
}

/** Ngưỡng khoảng cách thực dùng, trước hệ số nhân. */
export function baseThreshold(c: Calibration): number { return Math.max(c.p95 ?? 0, c.floor ?? 0); }

/** Ngưỡng khoảng cách = phân vị 95 (nearest-rank) của meanDist trên các dự đoán bỏ-một-lượt có nhãn đầu đúng. */
export function calibrate(samples: Sample[], k: number): Calibration {
  const per = new Map<string, number>();
  for (const s of samples) per.set(s.label, (per.get(s.label) ?? 0) + 1);
  // Mỗi lớp cần ≥ k+1 lượt để khi bỏ một lượt vẫn còn đủ k láng giềng cùng lớp.
  for (const c of per.values()) if (c < k + 1) return { status: 'insufficient', p95: null, n: 0, why: 'perClass' };
  const ds: number[] = [];
  for (const s of samples) {
    const p = predict(samples, s.vec, k, 1, null, s.id);
    if (p.top === s.label && p.reason !== 'tie' && p.meanDist != null) ds.push(p.meanDist);
  }
  if (ds.length < Math.max(6, 2 * per.size)) return { status: 'insufficient', p95: null, n: ds.length, why: 'fewCorrect' };
  ds.sort((a, b) => a - b);
  const p95 = ds[Math.max(0, Math.ceil(0.95 * ds.length) - 1)];
  const floor = classGapFloor(samples);
  if (!(Math.max(p95, floor) > 1e-9)) return { status: 'insufficient', p95: null, n: ds.length, why: 'degenerate' };
  return { status: 'calibrated', p95, floor, n: ds.length };
}

/** Dự đoán chéo bỏ-một-lượt: dùng để cảnh báo lớp mới quá gần lớp cũ. */
export function looConfusion(samples: Sample[], k: number): Map<string, Map<string, number>> {
  const m = new Map<string, Map<string, number>>();
  for (const s of samples) {
    const p = predict(samples, s.vec, k, 1, null, s.id);
    const row = m.get(s.label) ?? new Map<string, number>();
    const key = p.top ?? '—';
    row.set(key, (row.get(key) ?? 0) + 1);
    m.set(s.label, row);
  }
  return m;
}
