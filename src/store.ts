// AETHER · trạng thái ứng dụng, lượt mẫu, phiên bản mô hình, lần đánh giá.
import * as DB from './db';
import { computeFeature, FeatureId } from './ml/features';
import { calibrate, baseThreshold, minVotesFor, predict, Sample, Prediction, looConfusion } from './ml/knn';
import { computeMetrics, UNKNOWN } from './ml/metrics';
import { Lang } from './i18n';

export type Split = 'train' | 'validation' | 'test';
export type Effect = 'solaris' | 'abyss' | 'glacia' | 'voltaris';
export type Quality = 'lite' | 'balanced' | 'ultra';

export interface ClassDef { id: string; name: string; effect: Effect; color: string; builtin: boolean; createdAt: number }

export interface Trial {
  id: string; createdAt: number; session: string; split: Split; label: string; participant: string;
  hand: string; facing: 'user' | 'environment'; distance: 'near' | 'far'; lighting: string;
  raw: number[]; validFrames: number; durationMs: number; palmFrac: number; srcW: number; srcH: number;
  detector: string; build: string; source: 'lab' | 'test'; evalId?: string;
}

export interface ModelVersion {
  id: string; name: string; createdAt: number; parent: string | null;
  classes: string[]; feature: FeatureId; k: number; voteRatio: number; minVotes: number;
  distMult: number | null; // null = tắt ngưỡng khoảng cách
  calib: { status: 'calibrated' | 'insufficient'; p95: number | null; floor?: number; n: number; why?: string };
  maxDist: number | null;
  samples: { id: string; label: string; raw: number[] }[]; // ảnh chụp bất biến của tập học
  detector: string; build: string;
}

export interface EvalRecord {
  id: string; modelId: string; createdAt: number; finishedAt: number | null; device: string; build: string;
  plan: { perClass: number; unknown: number };
  entries: { trialId: string; trueLabel: string; predicted: string | null; reason: string | null; votes: number; k: number; meanDist: number | null }[];
}

export interface PerfLog { id: string; at: number; quality: Quality; delegate: string; renderFps: number | null; detectHz: number | null; inferP50: number | null; inferP95: number | null; activationMs: number[]; durationS: number; ua: string }

export interface Settings {
  lang: Lang; quality: Quality; reduceMotion: boolean; grace: boolean; detectTwo: boolean; debug: boolean;
  participant: string; forceCPU: boolean; delegateChoice: 'GPU' | 'CPU' | null; facing: 'user' | 'environment'; activeModelId: string | null; sessionCounter: number; currentSession: string;
}

export const BUILTIN: ClassDef[] = [
  { id: 'solaris', name: 'Solaris', effect: 'solaris', color: '#FFB050', builtin: true, createdAt: 0 },
  { id: 'abyss', name: 'Abyss', effect: 'abyss', color: '#965FFF', builtin: true, createdAt: 0 },
  { id: 'glacia', name: 'Glacia', effect: 'glacia', color: '#9BE7FF', builtin: true, createdAt: 0 },
  { id: 'voltaris', name: 'Voltaris', effect: 'voltaris', color: '#7FA8FF', builtin: true, createdAt: 0 },
];

declare const __BUILD__: string;
export const BUILD = typeof __BUILD__ !== 'undefined' ? __BUILD__ : 'dev';
export const DETECTOR = 'mediapipe-tasks-vision@0.10.21/hand_landmarker-float16-v1';

const prefersReduced = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;

export const state = {
  settings: {
    lang: 'zh-Hant-TW', quality: 'balanced', reduceMotion: prefersReduced, grace: false, detectTwo: true, debug: false,
    participant: 'P01', forceCPU: false, delegateChoice: null, facing: 'user', activeModelId: null, sessionCounter: 1, currentSession: '',
  } as Settings,
  classes: [...BUILTIN] as ClassDef[],
  trials: [] as Trial[],
  models: [] as ModelVersion[],
  evals: [] as EvalRecord[],
  perf: [] as PerfLog[],
  saveError: false,
};

type Listener = () => void;
const listeners = new Set<Listener>();
export function subscribe(fn: Listener) { listeners.add(fn); return () => listeners.delete(fn); }
export function notify() { for (const l of listeners) l(); }

export function uid(prefix: string) {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

async function save(store: DB.StoreName, v: { id: string }) {
  try { await DB.put(store, v); } catch { state.saveError = true; notify(); }
}

function sessionName(n: number) {
  const d = new Date();
  return `S${String(n).padStart(2, '0')}-${d.getMonth() + 1}${String(d.getDate()).padStart(2, '0')}`;
}

export async function loadAll() {
  await DB.openDB();
  if (DB.memoryOnly) state.saveError = true;
  const metas = await DB.getAll<{ id: string; value: any }>('meta');
  const s = metas.find((m) => m.id === 'settings');
  if (s) Object.assign(state.settings, s.value);
  if (!state.settings.currentSession) state.settings.currentSession = sessionName(state.settings.sessionCounter);
  const cls = await DB.getAll<ClassDef>('classes');
  state.classes = [...BUILTIN, ...cls.filter((c) => !c.builtin).sort((a, b) => a.createdAt - b.createdAt)];
  state.trials = (await DB.getAll<Trial>('trials')).sort((a, b) => a.createdAt - b.createdAt);
  state.models = (await DB.getAll<ModelVersion>('models')).sort((a, b) => a.createdAt - b.createdAt);
  state.evals = (await DB.getAll<EvalRecord>('evals')).sort((a, b) => a.createdAt - b.createdAt);
  const perf = metas.find((m) => m.id === 'perf');
  if (perf) state.perf = perf.value;
  rebuildActive();
}

export async function saveSettings() { await save('meta', { id: 'settings', value: state.settings } as any); notify(); }
export async function savePerf(p: PerfLog) {
  state.perf = [...state.perf.slice(-49), p];
  await save('meta', { id: 'perf', value: state.perf } as any);
}

export function newSession() {
  state.settings.sessionCounter++;
  state.settings.currentSession = sessionName(state.settings.sessionCounter);
  return saveSettings();
}

export async function addTrial(tr: Trial) { state.trials.push(tr); await save('trials', tr); notify(); }
export async function deleteTrial(id: string) {
  state.trials = state.trials.filter((t) => t.id !== id);
  try { await DB.del('trials', id); } catch { state.saveError = true; }
  notify();
}

export async function addClass(c: ClassDef) { state.classes.push(c); await save('classes', c); notify(); }
export async function deleteClass(id: string) {
  const deps = state.models.filter((m) => m.classes.includes(id));
  for (const m of deps) { await DB.del('models', m.id).catch(() => {}); }
  state.models = state.models.filter((m) => !m.classes.includes(id));
  for (const tr of state.trials.filter((t) => t.label === id)) await DB.del('trials', tr.id).catch(() => {});
  state.trials = state.trials.filter((t) => t.label !== id);
  state.classes = state.classes.filter((c) => c.id !== id);
  await DB.del('classes', id).catch(() => {});
  if (state.settings.activeModelId && !state.models.find((m) => m.id === state.settings.activeModelId)) {
    state.settings.activeModelId = state.models.at(-1)?.id ?? null;
    await saveSettings();
  }
  rebuildActive();
  notify();
}

export function classById(id: string): ClassDef | undefined { return state.classes.find((c) => c.id === id); }
export function className(id: string, short = false): string {
  if (id === UNKNOWN) return '∅';
  const c = classById(id);
  if (!c) return id;
  return short ? c.name.slice(0, 3) : c.name;
}

// ───────── mô hình ─────────

export interface CompiledModel { m: ModelVersion; samples: Sample[] }
let active: CompiledModel | null = null;
export function activeModel() { return active; }

export function compile(m: ModelVersion): CompiledModel {
  const samples: Sample[] = [];
  for (const s of m.samples) {
    const v = computeFeature(s.raw, m.feature);
    if (v) samples.push({ id: s.id, label: s.label, vec: v });
  }
  return { m, samples };
}

export function rebuildActive() {
  const m = state.models.find((x) => x.id === state.settings.activeModelId) ?? null;
  active = m ? compile(m) : null;
}

export function predictWith(cm: CompiledModel, raw: number[]): Prediction | null {
  const q = computeFeature(raw, cm.m.feature);
  if (!q) return null;
  return predict(cm.samples, q, cm.m.k, cm.m.minVotes, cm.m.maxDist);
}

export function trainCounts(): Map<string, number> {
  const m = new Map<string, number>();
  for (const t of state.trials) if (t.split === 'train' && t.label !== UNKNOWN) m.set(t.label, (m.get(t.label) ?? 0) + 1);
  return m;
}

export function buildVersion(opts: { feature: FeatureId; k: number; distMult: number | null; classes?: string[]; voteRatio?: number; parent?: string | null; trials?: Trial[] }): { ok: true; m: ModelVersion } | { ok: false; reason: string; n?: number } {
  const pool = (opts.trials ?? state.trials).filter((t) => t.split === 'train' && t.label !== UNKNOWN && classById(t.label));
  const counts = new Map<string, number>();
  for (const t of pool) counts.set(t.label, (counts.get(t.label) ?? 0) + 1);
  const classes = (opts.classes ?? [...counts.keys()]).filter((c) => (counts.get(c) ?? 0) >= opts.k);
  if (classes.length < 2) return { ok: false, reason: 'need_classes' };
  const used = pool.filter((t) => classes.includes(t.label));
  const voteRatio = opts.voteRatio ?? 0.7;
  const m: ModelVersion = {
    id: uid('m'), name: `v${state.models.length + 1}`, createdAt: Date.now(), parent: opts.parent ?? state.settings.activeModelId,
    classes: state.classes.filter((c) => classes.includes(c.id)).map((c) => c.id),
    feature: opts.feature, k: opts.k, voteRatio, minVotes: minVotesFor(opts.k, voteRatio), distMult: opts.distMult,
    calib: { status: 'insufficient', p95: null, n: 0 }, maxDist: null,
    samples: used.map((t) => ({ id: t.id, label: t.label, raw: t.raw })), detector: DETECTOR, build: BUILD,
  };
  const cm = compile(m);
  const c = calibrate(cm.samples, m.k);
  m.calib = c;
  m.maxDist = c.status === 'calibrated' && m.distMult != null ? baseThreshold(c) * m.distMult : null;
  return { ok: true, m };
}

export async function commitVersion(m: ModelVersion) {
  state.models.push(m);
  await save('models', m);
  state.settings.activeModelId = m.id;
  await saveSettings();
  rebuildActive();
  notify();
}

export async function setActive(id: string) {
  state.settings.activeModelId = id;
  rebuildActive();
  await saveSettings();
}

export function overlapWarnings(m: ModelVersion): { a: string; b: string; frac: string }[] {
  const cm = compile(m);
  const conf = looConfusion(cm.samples, m.k);
  const out: { a: string; b: string; frac: string }[] = [];
  for (const [label, row] of conf) {
    const total = [...row.values()].reduce((a, b) => a + b, 0);
    for (const [pred, n] of row) {
      if (pred !== label && pred !== '—' && n / total >= 0.25) out.push({ a: label, b: pred, frac: `${n}/${total}` });
    }
  }
  return out;
}

// ───────── đánh giá ─────────

export async function saveEval(e: EvalRecord) {
  const i = state.evals.findIndex((x) => x.id === e.id);
  if (i >= 0) state.evals[i] = e; else state.evals.push(e);
  await save('evals', e);
  notify();
}

export function evalsFor(modelId: string) { return state.evals.filter((e) => e.modelId === modelId && e.entries.length > 0); }

export function evalMetrics(e: EvalRecord, m: ModelVersion) {
  return computeMetrics(e.entries.map((x) => ({ trueLabel: x.trueLabel, predicted: x.predicted })), m.classes);
}

/** Thí nghiệm ngoại tuyến E1/E2/E3: học trên train, chấm trên split đã chọn. */
export function offlineExperiment(feature: FeatureId, k: number, distMult: number | null, evalSplit: Split, distanceBand?: 'near' | 'far') {
  const r = buildVersion({ feature, k, distMult });
  if (!r.ok) return null;
  const cm = compile(r.m);
  const evalTrials = state.trials.filter((t) => t.split === evalSplit && (t.label === UNKNOWN || r.m.classes.includes(t.label)) && (!distanceBand || t.distance === distanceBand));
  const entries = evalTrials.map((t) => {
    const p = predictWith(cm, t.raw);
    return { trueLabel: t.label, predicted: p && p.status === 'accepted' ? p.label : null };
  });
  return { metrics: computeMetrics(entries, r.m.classes), n: entries.length, calib: r.m.calib, classes: r.m.classes };
}

export async function deleteAll() {
  await DB.clearAll().catch(() => {});
  state.trials = []; state.models = []; state.evals = []; state.perf = [];
  state.classes = [...BUILTIN];
  state.settings.activeModelId = null;
  await saveSettings();
  rebuildActive();
  notify();
}

export function exportJSON() {
  return JSON.stringify({
    format: 'aether-w15-backup', version: 1, exportedAt: new Date().toISOString(), build: BUILD,
    note: 'Contains hand landmark features (no images).',
    classes: state.classes.filter((c) => !c.builtin), trials: state.trials, models: state.models, evals: state.evals, perf: state.perf,
  }, null, 0);
}

export async function importJSON(text: string): Promise<{ trials: number; models: number; evals: number }> {
  const d = JSON.parse(text);
  if (d.format !== 'aether-w15-backup' || !Array.isArray(d.trials)) throw new Error('format');
  const ids = new Set(state.trials.map((t) => t.id));
  let nt = 0, nm = 0, ne = 0;
  for (const c of d.classes ?? []) if (!classById(c.id)) await addClass(c);
  for (const t of d.trials) {
    if (ids.has(t.id) || !Array.isArray(t.raw) || t.raw.length !== 63) continue;
    state.trials.push(t); await save('trials', t); nt++;
  }
  for (const m of d.models ?? []) if (!state.models.find((x) => x.id === m.id)) { state.models.push(m); await save('models', m); nm++; }
  for (const e of d.evals ?? []) if (!state.evals.find((x) => x.id === e.id)) { state.evals.push(e); await save('evals', e); ne++; }
  state.trials.sort((a, b) => a.createdAt - b.createdAt);
  notify();
  return { trials: nt, models: nm, evals: ne };
}

function csvCell(v: unknown) {
  if (v == null) return '';
  const s = String(v);
  return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
}

/** Cột khớp evidence/trials.csv, thêm các cột R0 đề xuất. */
export function exportTrialsCSV(): string {
  const cols = ['trial_id', 'session_id', 'split', 'participant_code', 'device', 'browser', 'hand', 'lighting', 'distance_band', 'true_label', 'model_id', 'feature_version', 'k', 'min_votes', 'max_distance', 'predicted_label', 'reject_reason', 'votes', 'valid_frames', 'inference_ms', 'activation_ms', 'evidence_ref', 'notes', 'build_id', 'camera_facing', 'timestamp', 'mean_distance', 'detector_version', 'palm_frac'];
  const ua = navigator.userAgent;
  const evByTrial = new Map<string, { e: EvalRecord; x: EvalRecord['entries'][number] }>();
  for (const e of state.evals) for (const x of e.entries) evByTrial.set(x.trialId, { e, x });
  const lines = [cols.join(',')];
  for (const t of state.trials) {
    const ev = evByTrial.get(t.id);
    const m = ev ? state.models.find((mm) => mm.id === ev.e.modelId) : undefined;
    const row = [t.id, t.session, t.split, t.participant, ua.includes('iPhone') ? 'iPhone' : ua.includes('Android') ? 'Android' : 'other', ua, t.hand, t.lighting, t.distance, t.label,
      m?.id ?? '', m?.feature ?? '', m?.k ?? '', m?.minVotes ?? '', m?.maxDist ?? '', ev ? (ev.x.predicted ?? '') : '', ev?.x.reason ?? '', ev?.x.votes ?? '', t.validFrames, '', '', '', '',
      t.build, t.facing, new Date(t.createdAt).toISOString(), ev?.x.meanDist ?? '', t.detector, t.palmFrac.toFixed(4)];
    lines.push(row.map(csvCell).join(','));
  }
  return lines.join('\n');
}

export function exportEvalCSV(): string {
  const lines = ['eval_id,model_id,model_name,feature,k,min_votes,max_distance,trial_id,true_label,predicted_label,reject_reason,votes,mean_distance,device,build'];
  for (const e of state.evals) {
    const m = state.models.find((x) => x.id === e.modelId);
    for (const x of e.entries) {
      lines.push([e.id, e.modelId, m?.name, m?.feature, m?.k, m?.minVotes, m?.maxDist, x.trialId, x.trueLabel, x.predicted ?? '', x.reason ?? '', x.votes, x.meanDist, e.device, e.build].map(csvCell).join(','));
    }
  }
  return lines.join('\n');
}

export { UNKNOWN };
