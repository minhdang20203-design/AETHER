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

export function predict(samples: Sample[], q: number[], k: number, minVotes: number, limit: number | Record<string, number> | null, excludeId?: string): Prediction {
  const nb = nearest(samples, q, k, excludeId);
  const base = { k, minVotes, neighbors: nb, maxDist: typeof limit === 'number' ? limit : null };
  if (nb.length === 0) {
    return { ...base, status: 'rejected', label: null, top: null, votes: 0, voteTable: [], meanDist: null, reason: 'empty' };
  }
  const counts = new Map<string, number>();
  for (const n of nb) counts.set(n.label, (counts.get(n.label) ?? 0) + 1);
  const table = [...counts.entries()].sort((a, b) => b[1] - a[1] || (a[0] < b[0] ? -1 : 1));
  const [top, votes] = table[0];
  const own = nb.filter((n) => n.label === top);
  const meanDist = own.reduce((s, n) => s + n.dist, 0) / own.length;
  const maxDist = limit == null ? null : typeof limit === 'number' ? limit : limit[top] ?? null;
  const r = { ...base, maxDist, top, votes, voteTable: table, meanDist };
  if (table.length > 1 && table[1][1] === votes) return { ...r, status: 'rejected', label: null, reason: 'tie' };
  if (votes < minVotes) return { ...r, status: 'rejected', label: null, reason: 'votes' };
  if (maxDist != null && meanDist > maxDist) return { ...r, status: 'rejected', label: null, reason: 'distance' };
  return { ...r, status: 'accepted', label: top, reason: null };
}

export interface Calibration {
  status: 'calibrated' | 'insufficient';
  limits: Record<string, number>; // ngưỡng khoảng cách riêng cho từng lớp, trước hệ số nhân
  p95: number | null; // độ phân tán lớn nhất trong cùng lớp, để hiển thị
  floor?: number; // khoảng cách trung vị tới lớp khác gần nhất, để hiển thị
  n: number;
  why?: 'perClass' | 'degenerate';
}

export const OWN_RATIO = 1.5; // cho phép tư thế trực tiếp lệch hơn mẫu
export const GAP_RATIO = 0.7; // nhưng luôn gần lớp mình hơn hẳn lớp khác
export const MIN_PER_CLASS = 3;

const med = (xs: number[]) => { const s = [...xs].sort((a, b) => a - b); return s.length ? s[s.length >> 1] : 0; };

/** Khoảng cách trung bình tới các lượt khác cùng lớp, và tới lượt gần nhất của lớp khác. */
function spread(samples: Sample[], k: number) {
  return samples.map((a) => {
    const own: number[] = [];
    let gap = Infinity;
    for (const b of samples) {
      if (b === a) continue;
      const d = dist(a.vec, b.vec);
      if (b.label === a.label) own.push(d); else gap = Math.min(gap, d);
    }
    own.sort((x, y) => x - y);
    const near = own.slice(0, k);
    return { label: a.label, own: near.length ? near.reduce((x, y) => x + y, 0) / near.length : 0, gap };
  });
}

/**
 * Ngưỡng từ chối riêng cho từng lớp: lớn hơn giữa 1,5 × độ phân tán của lớp (bỏ-một-lượt)
 * và 0,7 × khoảng cách tới lớp khác gần nhất; cap chặn trên khi có ít lớp nên khoảng cách giữa các lớp quá rộng.
 */
export function calibrate(samples: Sample[], k: number, cap = Infinity): Calibration {
  const none: Calibration = { status: 'insufficient', limits: {}, p95: null, n: 0 };
  const labels = [...new Set(samples.map((s) => s.label))];
  const sp = spread(samples, k);
  const limits: Record<string, number> = {};
  for (const c of labels) {
    const mine = sp.filter((x) => x.label === c);
    if (mine.length < MIN_PER_CLASS) return { ...none, why: 'perClass' };
    const own = Math.max(...mine.map((x) => x.own));
    const gap = med(mine.map((x) => x.gap).filter(Number.isFinite));
    limits[c] = Math.min(cap, Math.max(OWN_RATIO * own, GAP_RATIO * gap));
    if (!(limits[c] > 1e-9)) return { ...none, why: 'degenerate' };
  }
  return { status: 'calibrated', limits, p95: Math.max(...sp.map((x) => x.own)), floor: med(sp.map((x) => x.gap).filter(Number.isFinite)), n: samples.length };
}

/** Cặp cử chỉ quá giống nhau: lượt của lớp này nằm gần lớp kia ngang với gần chính lớp mình. */
export function similarPairs(samples: Sample[], k: number): { a: string; b: string; n: number; total: number }[] {
  const hit = new Map<string, number>(), total = new Map<string, number>();
  for (const s of samples) {
    total.set(s.label, (total.get(s.label) ?? 0) + 1);
    const by = new Map<string, number[]>();
    for (const o of samples) if (o !== s) by.set(o.label, [...(by.get(o.label) ?? []), dist(s.vec, o.vec)]);
    const avg = (xs?: number[]) => { if (!xs?.length) return Infinity; const v = xs.sort((x, y) => x - y).slice(0, k); return v.reduce((x, y) => x + y, 0) / v.length; };
    const own = avg(by.get(s.label));
    if (!Number.isFinite(own)) continue;
    for (const [lbl, ds] of by) if (lbl !== s.label && avg(ds) <= own * 1.15) { const key = [s.label, lbl].sort().join('\u0000'); hit.set(key, (hit.get(key) ?? 0) + 1); }
  }
  const out: { a: string; b: string; n: number; total: number }[] = [];
  for (const [key, n] of hit) { const [a, b] = key.split('\u0000'); const tot = total.get(a)! + total.get(b)!; if (n / tot >= 0.3) out.push({ a, b, n, total: tot }); }
  return out;
}

/** Các lượt đáng ngờ: nằm gần một lớp khác hơn lớp của chính nó. */
export function suspicious(samples: Sample[], k: number): Map<string, string> {
  const out = new Map<string, string>();
  for (const s of samples) {
    if (samples.filter((o) => o.label === s.label).length < 2) continue;
    const p = predict(samples, s.vec, Math.min(k, samples.filter((o) => o.label === s.label).length - 1), 1, null, s.id);
    if (p.top && p.top !== s.label && p.reason !== 'tie') out.set(s.id, p.top);
  }
  return out;
}
