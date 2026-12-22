// AETHER · chỉ số đánh giá (EXPERIMENTS.md · Cách tính)

export const UNKNOWN = '__unknown__';
export const REJECT = '__reject__';

export interface EvalEntry { trueLabel: string; predicted: string | null }

export interface Metrics {
  classes: string[];
  rows: string[]; // classes + UNKNOWN (nếu có)
  cols: string[]; // classes + REJECT
  matrix: number[][];
  knownN: number;
  correct: number;
  accuracy: number | null;
  knownRejected: number;
  knownRejectRate: number | null;
  unknownN: number;
  unknownAccepted: number;
  unknownAcceptRate: number | null;
  perClass: { label: string; tp: number; fp: number; fn: number; support: number; precision: number | null; recall: number | null; f1: number | null }[];
  macroF1: number | null;
  classesWithData: number;
  partial: boolean;
}

export function computeMetrics(entries: EvalEntry[], classes: string[]): Metrics {
  const hasUnknown = entries.some((e) => e.trueLabel === UNKNOWN);
  const rows = hasUnknown ? [...classes, UNKNOWN] : [...classes];
  const cols = [...classes, REJECT];
  const matrix = rows.map(() => cols.map(() => 0));
  const ci = new Map(cols.map((c, i) => [c, i] as const));
  const ri = new Map(rows.map((r, i) => [r, i] as const));
  let knownN = 0, correct = 0, knownRejected = 0, unknownN = 0, unknownAccepted = 0;
  for (const e of entries) {
    const r = ri.get(e.trueLabel);
    if (r === undefined) continue; // lớp ngoài mô hình: bỏ qua
    const pc = e.predicted == null ? REJECT : e.predicted;
    const c = ci.get(pc) ?? ci.get(REJECT)!;
    matrix[r][c]++;
    if (e.trueLabel === UNKNOWN) {
      unknownN++;
      if (e.predicted != null) unknownAccepted++;
    } else {
      knownN++;
      if (e.predicted === e.trueLabel) correct++;
      if (e.predicted == null) knownRejected++;
    }
  }
  const perClass = classes.map((label, i) => {
    const tp = matrix[i][i];
    let fp = 0, support = 0;
    for (let r = 0; r < classes.length; r++) if (r !== i) fp += matrix[r][i];
    for (let c = 0; c < cols.length; c++) support += matrix[i][c];
    const fn = support - tp;
    const precision = tp + fp > 0 ? tp / (tp + fp) : null;
    const recall = support > 0 ? tp / support : null;
    const f1 = 2 * tp + fp + fn > 0 ? (2 * tp) / (2 * tp + fp + fn) : null;
    return { label, tp, fp, fn, support, precision, recall, f1 };
  });
  const withData = perClass.filter((p) => p.support > 0 && p.f1 != null);
  const macroF1 = withData.length ? withData.reduce((s, p) => s + (p.f1 as number), 0) / withData.length : null;
  return {
    classes, rows, cols, matrix, knownN, correct,
    accuracy: knownN ? correct / knownN : null,
    knownRejected, knownRejectRate: knownN ? knownRejected / knownN : null,
    unknownN, unknownAccepted, unknownAcceptRate: unknownN ? unknownAccepted / unknownN : null,
    perClass, macroF1, classesWithData: withData.length, partial: withData.length < classes.length,
  };
}

export function median(xs: number[]): number | null {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  const n = s.length;
  return n % 2 ? s[(n - 1) >> 1] : (s[n / 2 - 1] + s[n / 2]) / 2;
}

export function percentile(xs: number[], p: number): number | null {
  if (!xs.length) return null;
  const s = [...xs].sort((a, b) => a - b);
  return s[Math.max(0, Math.ceil(p * s.length) - 1)];
}
