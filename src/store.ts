// AETHER · trạng thái ứng dụng, lượt mẫu, phiên bản mô hình, lần đánh giá.
import * as DB from './db';
import { computeFeature, FeatureId } from './ml/features';
import { calibrate, minVotesFor, predict, Sample, Prediction, similarPairs, suspicious, MIN_PER_CLASS } from './ml/knn';
import { computeMetrics, UNKNOWN } from './ml/metrics';
import { Lang } from './i18n';

export type Split = 'train' | 'validation' | 'test';
export type Effect = 'solaris' | 'abyss' | 'glacia' | 'voltaris' | 'ignis' | 'aqua' | 'sakura' | 'portal';
export const EFFECTS: Effect[] = ['solaris', 'abyss', 'glacia', 'voltaris', 'ignis', 'aqua', 'sakura', 'portal'];
/** Màu gốc của hiệu ứng: cử chỉ cá nhân giữ màu này thì không bị nhuộm. */
export const EFFECT_COLOR: Record<Effect, string> = {
  solaris: '#ffb050', abyss: '#965fff', glacia: '#9be7ff', voltaris: '#7fa8ff', ignis: '#ff7a2a', aqua: '#3fc4ff', sakura: '#ff9ec7', portal: '#52e5c8',
};
export type Quality = 'lite' | 'balanced' | 'ultra';

export interface ClassDef { id: string; name: string; effect: Effect; color: string; builtin: boolean; createdAt: number; pose?: Effect }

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
  limits?: Record<string, number> | null; // ngưỡng riêng từng lớp, đã nhân hệ số
  names?: Record<string, string>; // tên lớp lúc tạo, để đọc lại khi cử chỉ đã bị xóa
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
  lang: Lang; quality: Quality; reduceMotion: boolean; sound: boolean; grace: boolean; detectTwo: boolean; debug: boolean;
  participant: string; forceCPU: boolean; delegateChoice: 'GPU' | 'CPU' | null; facing: 'user' | 'environment'; hidden: string[]; rev: number; activeModelId: string | null; sessionCounter: number; currentSession: string;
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
    lang: 'zh-Hant-TW', quality: 'balanced', reduceMotion: prefersReduced, sound: true, grace: true, detectTwo: true, debug: false,
    participant: 'P01', forceCPU: false, delegateChoice: null, facing: 'user', hidden: [], rev: 3, activeModelId: null, sessionCounter: 1, currentSession: '',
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
  if (s) {
    Object.assign(state.settings, s.value);
    if (!s.value.rev) state.settings.grace = true; // bản cũ tắt mặc định, làm phép chập chờn
    // Bản cũ tự hạ xuống Lite khi nhận diện còn làm nghẽn màn hình, rồi lưu luôn: trả về mức chuẩn.
    if ((s.value.rev ?? 0) < 3) { state.settings.quality = 'balanced'; state.settings.rev = 3; }
  }
  if (!state.settings.currentSession) state.settings.currentSession = sessionName(state.settings.sessionCounter);
  const cls = await DB.getAll<ClassDef>('classes');
  state.classes = [...BUILTIN.filter((c) => !state.settings.hidden.includes(c.id)), ...cls.filter((c) => !c.builtin).sort((a, b) => a.createdAt - b.createdAt)];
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
export async function updateClass(id: string, patch: Partial<Pick<ClassDef, 'name' | 'effect' | 'color' | 'pose'>>) {
  const c = classById(id);
  if (!c || c.builtin) return;
  Object.assign(c, patch);
  await save('classes', c);
  notify();
}

export async function deleteTrialsOf(label: string) {
  for (const tr of state.trials.filter((t) => t.label === label)) await DB.del('trials', tr.id).catch(() => { state.saveError = true; });
  state.trials = state.trials.filter((t) => t.label !== label);
  notify();
}

/** Xóa cử chỉ và mọi lượt mẫu của nó. withModels = xóa luôn các phiên bản mô hình từng dùng cử chỉ này. */
export async function deleteClass(id: string, withModels: boolean) {
  for (const m of state.models.filter((x) => x.classes.includes(id))) {
    if (withModels) {
      await DB.del('models', m.id).catch(() => {});
      for (const e of state.evals.filter((x) => x.modelId === m.id)) await DB.del('evals', e.id).catch(() => {});
    } else if (!m.names?.[id]) { m.names = { ...m.names, [id]: className(id) }; await save('models', m); }
  }
  if (withModels) {
    const gone = new Set(state.models.filter((m) => m.classes.includes(id)).map((m) => m.id));
    state.models = state.models.filter((m) => !gone.has(m.id));
    state.evals = state.evals.filter((e) => !gone.has(e.modelId));
  }
  await deleteTrialsOf(id);
  if (BUILTIN.some((c) => c.id === id)) state.settings.hidden = [...new Set([...state.settings.hidden, id])];
  else await DB.del('classes', id).catch(() => {});
  state.classes = state.classes.filter((c) => c.id !== id);
  // Không để mô hình đang dùng còn nhận ra cử chỉ đã xóa.
  const act = state.models.find((m) => m.id === state.settings.activeModelId);
  if (!act || act.classes.includes(id)) {
    const r = buildVersion({ feature: 'F3', k: MIN_PER_CLASS, distMult: 1, parent: null });
    if (r.ok) { await commitVersion(r.m); return; }
    state.settings.activeModelId = null;
  }
  await saveSettings();
  rebuildActive();
  notify();
}

export async function restoreBuiltins() {
  state.classes = [...BUILTIN, ...state.classes.filter((c) => !c.builtin)];
  state.settings.hidden = [];
  await saveSettings();
}

export function classById(id: string): ClassDef | undefined { return state.classes.find((c) => c.id === id); }
export function className(id: string, short = false): string {
  if (id === UNKNOWN) return '∅';
  const c = classById(id);
  if (!c) return state.models.find((m) => m.names?.[id])?.names![id] ?? BUILTIN.find((b) => b.id === id)?.name ?? id;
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
  return predict(cm.samples, q, cm.m.k, cm.m.minVotes, cm.m.limits ?? cm.m.maxDist);
}

export function trainCounts(): Map<string, number> {
  const m = new Map<string, number>();
  for (const t of state.trials) if (t.split === 'train' && t.label !== UNKNOWN) m.set(t.label, (m.get(t.label) ?? 0) + 1);
  return m;
}

/** Trần ngưỡng cho F3 (đơn vị đặc trưng), chọn trên dữ liệu mốc tay công khai. */
export const F3_CAP = 1.5;

export function buildVersion(opts: { feature: FeatureId; k: number; distMult: number | null; classes?: string[]; voteRatio?: number; parent?: string | null; trials?: Trial[] }): { ok: true; m: ModelVersion } | { ok: false; reason: string; n?: number } {
  const pool = (opts.trials ?? state.trials).filter((t) => t.split === 'train' && t.label !== UNKNOWN && classById(t.label));
  const counts = new Map<string, number>();
  for (const t of pool) counts.set(t.label, (counts.get(t.label) ?? 0) + 1);
  const classes = (opts.classes ?? [...counts.keys()]).filter((c) => (counts.get(c) ?? 0) >= opts.k);
  if (classes.length < 2) return { ok: false, reason: counts.size < 2 ? 'need_classes' : 'need_more' };
  const used = pool.filter((t) => classes.includes(t.label));
  const voteRatio = opts.voteRatio ?? 0.6; // k=3 cần 2 phiếu, k=5 cần 3
  const m: ModelVersion = {
    id: uid('m'), name: `v${state.models.length + 1}`, createdAt: Date.now(), parent: opts.parent ?? state.settings.activeModelId,
    classes: state.classes.filter((c) => classes.includes(c.id)).map((c) => c.id),
    feature: opts.feature, k: opts.k, voteRatio, minVotes: minVotesFor(opts.k, voteRatio), distMult: opts.distMult,
    calib: { status: 'insufficient', p95: null, n: 0 }, maxDist: null,
    samples: used.map((t) => ({ id: t.id, label: t.label, raw: t.raw })), detector: DETECTOR, build: BUILD,
  };
  const cm = compile(m);
  const c = calibrate(cm.samples, m.k, m.feature === 'F3' ? F3_CAP : Infinity);
  m.names = Object.fromEntries(m.classes.map((id) => [id, className(id)]));
  m.calib = c;
  m.limits = c.status === 'calibrated' && m.distMult != null ? Object.fromEntries(Object.entries(c.limits).map(([id, v]) => [id, v * (m.distMult as number)])) : null;
  m.maxDist = m.limits ? Math.max(...Object.values(m.limits)) : null;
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

function trainSamples(): Sample[] {
  const out: Sample[] = [];
  for (const t of state.trials) {
    if (t.split !== 'train' || t.label === UNKNOWN || !classById(t.label)) continue;
    const v = computeFeature(t.raw, 'F3');
    if (v) out.push({ id: t.id, label: t.label, vec: v });
  }
  return out;
}
/** Cặp cử chỉ quá giống nhau và các lượt đáng ngờ trong tập học hiện tại. */
export function trainingIssues() {
  const S = trainSamples();
  const n = trainCounts();
  return { pairs: similarPairs(S.filter((x) => (n.get(x.label) ?? 0) >= 2), 3), odd: suspicious(S, 3) };
}

/** Mô hình đang dùng có khớp với tập học hiện tại không. */
export function modelStale(): boolean {
  if (!active) return true;
  if (!active.m.limits && active.m.distMult != null) return true; // tạo bằng cách học cũ
  const n = trainCounts();
  const want = new Set(state.trials.filter((t) => t.split === 'train' && t.label !== UNKNOWN && classById(t.label) && (n.get(t.label) ?? 0) >= active!.m.k).map((t) => t.id));
  return want.size !== active.m.samples.length || active.m.samples.some((x) => !want.has(x.id));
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
  state.settings.hidden = [];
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
