// AETHER · MediaPipe Hand Landmarker + vòng nhận diện dùng chung cho Lab và Studio.
import { FilesetResolver, HandLandmarker } from '@mediapipe/tasks-vision';
import { camera } from './camera';
import { frameQuality, NormLandmark, QualityIssue, toWidthUnits } from './ml/features';
import { state, saveSettings } from './store';
import { median } from './ml/metrics';

const REMOTE_MODEL = 'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task';
const LOCAL_MODEL = './models/hand_landmarker.task';

export type TrackerState = 'idle' | 'loading' | 'ready' | 'error';

export interface FrameResult {
  t: number; // lúc lấy khung
  done: number; // lúc có kết quả (suy luận chậm thì cách t khá xa)
  streamId: number;
  hands: number;
  lms: NormLandmark[] | null; // tay đầu tiên, tọa độ chuẩn hóa của khung gốc (chưa lật)
  raw: number[] | null; // đơn vị chiều rộng
  handedness: string;
  issue: QualityIssue | 'none' | 'multi';
  palmFrac: number;
  srcW: number;
  srcH: number;
  inferMs: number;
}

class Tracker {
  lm: HandLandmarker | null = null;
  state: TrackerState = 'idle';
  delegate: 'GPU' | 'CPU' | '' = '';
  modelSource = '';
  numHands = 2;
  private listeners = new Set<(r: FrameResult) => void>();
  private stateListeners = new Set<() => void>();
  private running = false;
  private lastTs = 0;
  private rvfcHandle = 0;
  private rafHandle = 0;
  // thống kê
  inferMs: number[] = [];
  detectTimes: number[] = [];
  lastError = '';
  handsSeen = 0; // số khung có tay kể từ khi nạp bộ nhận diện hiện tại
  private make: ((d: 'GPU' | 'CPU') => Promise<HandLandmarker>) | null = null;
  private probe: HandLandmarker | null = null; // bộ CPU dùng để đối chiếu với GPU
  private probeState: 'off' | 'loading' | 'on' | 'done' = 'off';
  private probeMs: number[] = [];
  private lastProbe = 0;
  private framesSinceInit = 0;
  private worker: Worker | null = null;
  private inFlight: { id: number; t: number; sid: number; at: number; srcW: number; srcH: number } | null = null;
  private frameId = 0;
  private nextAt = 0;

  constructor() {
    // Camera đổi luồng → đặt lại lịch khung (requestVideoFrameCallback gắn với luồng cũ có thể không bao giờ gọi lại).
    camera.on(() => {
      if (!this.running) return;
      const v = camera.video as any;
      if (this.rvfcHandle && v.cancelVideoFrameCallback) v.cancelVideoFrameCallback(this.rvfcHandle);
      cancelAnimationFrame(this.rafHandle);
      this.schedule();
    });
  }

  onState(fn: () => void) { this.stateListeners.add(fn); return () => this.stateListeners.delete(fn); }
  private emitState() { for (const l of this.stateListeners) l(); }

  sim = false;

  async init() {
    if (this.state === 'ready' || this.state === 'loading') return;
    // Chế độ mô phỏng CHỈ có ở bản phát triển: mốc tay tổng hợp để thử luồng giao diện, không dùng cho số liệu.
    if (import.meta.env.DEV && new URLSearchParams(location.search).get('sim') === '1') {
      this.sim = true; this.state = 'ready'; this.delegate = 'CPU'; this.modelSource = 'SIMULATED'; this.emitState(); return;
    }
    this.state = 'loading';
    this.emitState();
    if (await this.initWorker()) { this.state = 'ready'; this.emitState(); return; }
    // Dự phòng: trình duyệt không chạy được bản nền thì nhận diện trên luồng chính.
    try {
      const fileset = await FilesetResolver.forVisionTasks(new URL('./mediapipe/wasm', document.baseURI).href);
      let modelPath = REMOTE_MODEL;
      try {
        const r = await fetch(LOCAL_MODEL, { method: 'HEAD' });
        const ct = r.headers.get('content-type') ?? '';
        if (r.ok && !ct.includes('text/html') && (r.headers.get('content-length') ?? '1') !== '0') modelPath = LOCAL_MODEL;
      } catch { /* dùng bản từ xa */ }
      this.modelSource = modelPath === LOCAL_MODEL ? 'local' : 'googleapis';
      this.numHands = 1;
      const make = this.make = (delegate: 'GPU' | 'CPU') => HandLandmarker.createFromOptions(fileset, {
        baseOptions: { modelAssetPath: modelPath, delegate },
        runningMode: 'VIDEO', numHands: this.numHands,
        minHandDetectionConfidence: 0.5, minHandPresenceConfidence: 0.5, minTrackingConfidence: 0.5,
      });
      const cpu = state.settings.forceCPU || state.settings.delegateChoice === 'CPU';
      this.probeState = cpu ? 'done' : 'off';
      this.framesSinceInit = 0; this.handsSeen = 0;
      if (cpu) { this.lm = await make('CPU'); this.delegate = 'CPU'; }
      else { try { this.lm = await make('GPU'); this.delegate = 'GPU'; } catch { this.lm = await make('CPU'); this.delegate = 'CPU'; } }
      this.state = 'ready';
    } catch (e) {
      console.error(e);
      this.lastError = String((e as any)?.message ?? e).slice(0, 120);
      this.state = 'error';
    }
    this.emitState();
  }

  private initWorker(): Promise<boolean> {
    if (typeof Worker === 'undefined' || typeof createImageBitmap === 'undefined' || typeof OffscreenCanvas === 'undefined') return Promise.resolve(false);
    return new Promise((resolve) => {
      let done = false;
      const finish = (ok: boolean) => {
        if (done) return;
        done = true;
        clearTimeout(timer);
        if (!ok) { w.terminate(); this.worker = null; }
        resolve(ok);
      };
      const w = new Worker(new URL('./mediapipe/hand-worker.js', document.baseURI));
      const timer = setTimeout(() => finish(false), 40000);
      w.onerror = (e) => { console.warn('worker', e.message); if (!done) finish(false); else this.dropWorker(e.message); };
      w.onmessage = (e) => {
        const d = e.data;
        if (d.type === 'ready') { this.worker = w; this.delegate = d.delegate; this.modelSource = 'local'; finish(true); }
        else if (d.type === 'fatal') { console.warn('worker', d.error); finish(false); }
        else if (d.type === 'settled') { if (!state.settings.forceCPU) { state.settings.delegateChoice = d.delegate; void saveSettings(); } }
        else if (d.type === 'result' || d.type === 'error') {
          const f = this.inFlight;
          if (!f || f.id !== d.id) return;
          this.inFlight = null;
          if (d.type === 'error') { this.lastError = d.error.slice(0, 120); return; }
          this.lastError = '';
          this.delegate = d.delegate;
          if (f.sid === camera.streamId && camera.state === 'on') this.deliver(d.landmarks, d.handedness, f.t, d.ms, f.sid, f.srcW, f.srcH);
        }
      };
      w.postMessage({
        type: 'init', wasm: new URL('./mediapipe/wasm', document.baseURI).href, model: new URL(LOCAL_MODEL, document.baseURI).href,
        delegate: state.settings.forceCPU ? 'CPU' : state.settings.delegateChoice ?? 'auto', two: state.settings.detectTwo,
      });
    });
  }

  /** Bản nền hỏng giữa chừng: nạp lại bằng luồng chính. */
  private dropWorker(why: string) {
    this.worker?.terminate();
    this.worker = null; this.inFlight = null; this.lastError = why;
    this.initWorker = () => Promise.resolve(false);
    this.state = 'idle';
    void this.init();
  }

  private async sendFrame(v: HTMLVideoElement) {
    const now = performance.now();
    if (this.inFlight) { if (now - this.inFlight.at > 10000) this.dropWorker('worker timeout'); return; }
    const f = { id: ++this.frameId, t: now, sid: camera.streamId, at: now, srcW: v.videoWidth, srcH: v.videoHeight };
    this.inFlight = f;
    const k = Math.min(1, 640 / Math.max(f.srcW, f.srcH)); // mô hình chỉ cần ảnh nhỏ
    try {
      const bmp = await createImageBitmap(v, { resizeWidth: Math.round(f.srcW * k), resizeHeight: Math.round(f.srcH * k), resizeQuality: 'low' })
        .catch(() => createImageBitmap(v));
      if (this.inFlight !== f || !this.worker) { bmp.close(); return; }
      this.worker.postMessage({ type: 'frame', id: f.id, bmp }, [bmp]);
    } catch (e) { this.inFlight = null; this.lastError = String((e as any)?.message ?? e).slice(0, 120); }
  }

  async setNumHands(n: number) {
    this.worker?.postMessage({ type: 'two', two: n === 2 });
    this.numHands = n;
    if (this.lm) await this.lm.setOptions({ numHands: n });
  }

  subscribe(fn: (r: FrameResult) => void) {
    this.listeners.add(fn);
    this.ensureLoop();
    return () => { this.listeners.delete(fn); if (!this.listeners.size) this.stopLoop(); };
  }

  resetStats() { this.inferMs = []; this.detectTimes = []; }

  private ensureLoop() {
    if (this.running) return;
    this.running = true;
    this.schedule();
  }
  private stopLoop() {
    this.running = false;
    const v = camera.video as any;
    if (this.rvfcHandle && v.cancelVideoFrameCallback) v.cancelVideoFrameCallback(this.rvfcHandle);
    cancelAnimationFrame(this.rafHandle);
  }
  private schedule() {
    if (!this.running) return;
    const v = camera.video as any;
    if (typeof v.requestVideoFrameCallback === 'function' && camera.state === 'on') {
      this.rvfcHandle = v.requestVideoFrameCallback(() => this.frame());
    } else {
      this.rafHandle = requestAnimationFrame(() => this.frame());
    }
  }

  /** Khoảng cách trung vị giữa các lần nhận diện gần đây (ms); 0 khi chưa đủ dữ liệu. */
  interval(): number {
    const d = this.detectTimes.slice(-8);
    if (d.length < 3) return 0;
    return median(d.slice(1).map((x, i) => x - d[i])) ?? 0;
  }

  /** Kết quả còn mới hay không. Máy chậm được chờ lâu hơn, thay vì vứt kết quả. */
  isFresh(r: FrameResult | null, now: number): boolean {
    return !!r && now - r.done < Math.max(250, 2.5 * this.interval());
  }

  /**
   * GPU của trình duyệt trên một số máy chạy rất chậm hoặc không trả về tay nào.
   * Đối chiếu với CPU trên chính khung hình đang có, rồi giữ bộ chạy được và nhanh hơn.
   */
  private checkDelegate(v: HTMLVideoElement, gpuHands: number) {
    if (this.sim || this.delegate !== 'GPU' || this.probeState === 'done') return;
    const gpuMs = median(this.inferMs.slice(-8)) ?? 0;
    const slow = this.framesSinceInit >= 6 && gpuMs > 90;
    if (gpuHands > 0 && this.framesSinceInit >= 6 && !slow) { this.settle('GPU'); return; }
    const blind = this.handsSeen === 0 && performance.now() - this.firstFrameAt > 1500;
    if (!slow && !blind) return;
    if (this.probeState === 'off') {
      this.probeState = 'loading';
      this.make!('CPU').then((lm) => { this.probe = lm; this.probeMs = []; this.probeState = 'on'; }).catch(() => { this.probeState = 'done'; });
      return;
    }
    if (this.probeState !== 'on' || performance.now() - this.lastProbe < (gpuHands > 0 ? 0 : 700)) return;
    const t0 = performance.now();
    const res = this.probe!.detectForVideo(v, t0);
    this.lastProbe = performance.now();
    this.probeMs.push(this.lastProbe - t0);
    const cpuHands = res.landmarks?.length ?? 0;
    if (cpuHands > 0 && gpuHands === 0) { if (++this.cpuOnly >= 2) this.settle('CPU'); }
    else if (cpuHands > 0 && gpuHands > 0 && this.probeMs.length >= 4) this.settle((median(this.probeMs.slice(-3)) ?? 1e9) < gpuMs ? 'CPU' : 'GPU');
  }
  private cpuOnly = 0;
  private firstFrameAt = 0;

  private settle(d: 'GPU' | 'CPU') {
    this.probeState = 'done';
    if (d === 'CPU' && this.probe) {
      this.lm?.close();
      this.lm = this.probe; this.delegate = 'CPU';
      if (this.numHands !== 2) void this.lm.setOptions({ numHands: this.numHands });
      this.inferMs = []; this.detectTimes = [];
    } else this.probe?.close();
    this.probe = null;
    if (state.settings.delegateChoice !== d) { state.settings.delegateChoice = d; void saveSettings(); }
  }

  private frame() {
    if (!this.running) return;
    try { this.detect(); if (!this.worker) this.lastError = ''; } catch (e) { console.warn(e); this.lastError = String((e as any)?.message ?? e).slice(0, 120); }
    this.schedule();
  }

  private detect() {
    const v = camera.video;
    if ((!this.lm && !this.sim && !this.worker) || this.state !== 'ready' || camera.state !== 'on' || v.readyState < 2 || !v.videoWidth) return;
    if (document.hidden) return;
    if (this.worker) { void this.sendFrame(v); return; }
    if (performance.now() < this.nextAt) return; // chừa thời gian cho vòng vẽ khi suy luận chậm
    const sid = camera.streamId;
    let t = performance.now();
    if (t <= this.lastTs) t = this.lastTs + 1; // timestamp đơn điệu
    this.lastTs = t;
    const t0 = performance.now();
    const res = this.sim ? simDetect() : this.lm!.detectForVideo(v, t);
    const done = performance.now();
    const ms = done - t0;
    this.nextAt = done + Math.min(ms * 0.4, 40);
    if (sid !== camera.streamId) return; // kết quả của luồng cũ
    this.deliver(res.landmarks ?? [], res.handedness, t, ms, sid, v.videoWidth, v.videoHeight);
    this.checkDelegate(v, res.landmarks?.length ?? 0);
  }

  private deliver(landmarks: any[], handedness: any, t: number, ms: number, sid: number, srcW: number, srcH: number) {
    const done = performance.now();
    this.inferMs.push(ms); if (this.inferMs.length > 600) this.inferMs.shift();
    this.detectTimes.push(t); if (this.detectTimes.length > 120) this.detectTimes.shift();
    const hands = landmarks.length;
    if (!this.framesSinceInit++) this.firstFrameAt = done;
    if (hands) this.handsSeen++;
    const out: FrameResult = { t, done, streamId: sid, hands, lms: null, raw: null, handedness: '?', issue: 'none', palmFrac: 0, srcW, srcH, inferMs: ms };
    if (hands >= 1) {
      const lms = landmarks[0] as NormLandmark[];
      out.lms = lms;
      out.handedness = handedness?.[0]?.[0]?.categoryName ?? '?';
      if (hands > 1) out.issue = 'multi';
      else {
        const q = frameQuality(lms, srcW, srcH);
        out.issue = q.issue;
        out.palmFrac = q.palmFrac;
        if (q.issue === 'ok') out.raw = toWidthUnits(lms, srcW, srcH);
      }
    }
    for (const l of this.listeners) l(out);
  }

  detectHz(): number | null {
    const d = this.detectTimes;
    if (d.length < 5) return null;
    const span = d[d.length - 1] - d[0];
    return span > 0 ? ((d.length - 1) * 1000) / span : null;
  }
}

export const tracker = new Tracker();

// ── mô phỏng (dev) ──
function simHand(pose: string, ox: number, scale: number) {
  const pts: NormLandmark[] = [{ x: 0.5, y: 0.78, z: 0 }];
  const mcp = [[-0.09, -0.06], [-0.045, -0.16], [0, -0.17], [0.045, -0.16], [0.085, -0.13]];
  const ext: Record<string, boolean[]> = { open: [true, true, true, true, true], fist: [false, false, false, false, false], v: [false, true, true, false, false], point: [false, true, false, false, false], thumb: [true, false, false, false, false], rock: [false, true, false, false, true], pinky: [false, false, false, false, true], three: [false, true, true, true, false] };
  const e = ext[pose] ?? ext.open;
  for (let f = 0; f < 5; f++) {
    const [mx, my] = mcp[f];
    for (let j = 1; j <= 4; j++) {
      let x: number, y: number;
      if (j === 1) { x = mx * 0.8; y = my * 0.6; }
      else if (e[f]) { x = mx * (1 + 0.25 * (j - 1)); y = my - (f === 0 ? 0.03 : 0.055) * (j - 1); }
      else { x = mx * (1 - 0.15 * (j - 1)); y = my * (1 - 0.18 * (j - 1)) + 0.01 * (j - 1); }
      pts.push({ x, y, z: -0.01 * j });
    }
  }
  const jit = () => (Math.random() - 0.5) * 0.004;
  return pts.map((p, i) => i === 0 ? { x: 0.5 + ox, y: 0.78, z: 0 } : { x: 0.5 + ox + p.x * scale + jit(), y: 0.78 + p.y * scale + jit(), z: p.z + jit() });
}
function simDetect(): any {
  const w = window as any;
  const pose: string = w.__simPose ?? 'none';
  const scale: number = w.__simScale ?? 1.6;
  if (pose === 'none') return { landmarks: [], handedness: [] };
  if (pose === 'two') return { landmarks: [simHand('open', -0.2, scale), simHand('open', 0.2, scale)], handedness: [[{ categoryName: 'Right' }], [{ categoryName: 'Left' }]] };
  return { landmarks: [simRotate(simHand(pose, w.__simX ?? 0, scale), w.__simRot ?? 0)], handedness: [[{ categoryName: 'Right' }]] };
}
function simRotate(p: NormLandmark[], deg: number): NormLandmark[] {
  const r = (deg * Math.PI) / 180, v = camera.video, ar = v.videoWidth ? v.videoHeight / v.videoWidth : 1;
  return p.map((q) => { const x = q.x - p[0].x, y = (q.y - p[0].y) * ar; return { x: p[0].x + x * Math.cos(r) - y * Math.sin(r), y: p[0].y + (x * Math.sin(r) + y * Math.cos(r)) / ar, z: q.z }; });
}
