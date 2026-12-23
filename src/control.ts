// AETHER · bộ điều khiển thời gian thực (ML_SPEC §5)
// Luật thời gian, tách khỏi ML và kết xuất để thử độc lập.

export interface ControlParams {
  holdMs: number; // giữ cùng nhãn
  minPreds: number; // số dự đoán mới tối thiểu trong lúc giữ
  cutMs: number; // mất tay/thiếu khung → ngừng phát hạt (≤150 ms theo đặc tả)
  fadeMs: number; // phần dư tắt trong thời gian này
  gapMs: number; // khoảng gián đoạn dài hủy thời gian chờ
  graceEnabled: boolean; // R0 · rủi ro A: giữ phép khi bị từ chối nhưng tay vẫn còn
  graceMs: number;
}

export const DEFAULT_PARAMS: ControlParams = {
  holdMs: 300, minPreds: 3, cutMs: 100, fadeMs: 250, gapMs: 400, graceEnabled: false, graceMs: 450,
};

export interface ControlInput { hand: boolean; multi?: boolean; label: string | null }

export type ControlEvent =
  | { type: 'activate'; label: string; t: number }
  | { type: 'switch'; from: string; to: string; t: number }
  | { type: 'cut'; label: string; t: number; cause: 'loss' | 'reject' | 'multi' | 'stale' }
  | { type: 'end'; label: string; t: number };

export interface ControlView {
  active: string | null; // phép đang hiển thị (kể cả đang tắt dần)
  emitting: boolean;
  dimmed: boolean; // đang chờ nhãn mới hoặc đang trong thời gian ân hạn
  pendingLabel: string | null;
  pendingProgress: number; // 0..1
  rejecting: boolean; // tay có nhưng dự đoán bị từ chối
}

export class SpellController {
  p: ControlParams;
  active: string | null = null;
  emitting = false;
  pending: { label: string; since: number; count: number } | null = null;
  lossSince: number | null = null; // mất tay / nhiều tay / bị từ chối (khi không có ân hạn)
  lossCause: 'loss' | 'reject' | 'multi' | 'stale' = 'loss';
  rejectSince: number | null = null; // bị từ chối khi có ân hạn
  cutAt: number | null = null;
  lastInput: number | null = null;
  rejecting = false;
  private pendingOk = 0;
  events: ControlEvent[] = [];
  /** Nhịp nhận diện thực tế (ms). Máy chậm: không coi khoảng nghỉ bình thường giữa hai kết quả là mất tay. */
  interval = 0;

  constructor(p: Partial<ControlParams> = {}) { this.p = { ...DEFAULT_PARAMS, ...p }; }

  reset() {
    this.active = null; this.emitting = false; this.pending = null; this.lossSince = null;
    this.rejectSince = null; this.cutAt = null; this.lastInput = null; this.rejecting = false;
  }

  private gap() { return Math.max(this.p.gapMs, 2.5 * this.interval); }

  private emit(e: ControlEvent) { this.events.push(e); }

  private cut(t: number, cause: 'loss' | 'reject' | 'multi' | 'stale') {
    if (this.active && this.emitting) {
      this.emitting = false;
      this.cutAt = t;
      this.emit({ type: 'cut', label: this.active, t, cause });
    }
    this.lossSince = null; this.rejectSince = null;
  }

  update(t: number, inp: ControlInput): ControlEvent[] {
    this.events = [];
    if (this.lastInput != null && t - this.lastInput > this.gap()) this.pending = null;
    this.lastInput = t;
    this.rejecting = inp.hand && !inp.multi && inp.label == null;

    if (!inp.hand || inp.multi) {
      this.pending = null;
      this.rejectSince = null;
      if (this.active && this.emitting && this.lossSince == null) { this.lossSince = t; this.lossCause = inp.multi ? 'multi' : 'loss'; }
      this.step(t);
      return this.events;
    }

    if (inp.label == null) {
      if (!this.p.graceEnabled || !this.pending || t - this.pendingOk > Math.max(200, 1.5 * this.interval)) this.pending = null;
      if (this.active && this.emitting) {
        if (this.p.graceEnabled) {
          this.lossSince = null;
          if (this.rejectSince == null) this.rejectSince = t;
        } else if (this.lossSince == null) { this.lossSince = t; this.lossCause = 'reject'; }
      }
      this.step(t);
      return this.events;
    }

    const L = inp.label;
    if (this.active === L && this.emitting) {
      this.pending = null; this.lossSince = null; this.rejectSince = null;
      return this.events;
    }
    // Nhãn hợp lệ khác xuất hiện: không cắt, làm mờ phép cũ và chờ nhãn mới ổn định.
    this.lossSince = null;
    this.rejectSince = null;
    if (this.pending && this.pending.label === L) this.pending.count++;
    else this.pending = { label: L, since: t, count: 1 };
    this.pendingOk = t;
    if (t - this.pending.since >= this.p.holdMs && this.pending.count >= this.p.minPreds) {
      if (this.active && this.emitting) this.emit({ type: 'switch', from: this.active, to: L, t });
      else this.emit({ type: 'activate', label: L, t });
      this.active = L; this.emitting = true; this.pending = null; this.rejectSince = null; this.cutAt = null;
    }
    this.step(t);
    return this.events;
  }

  /** Gọi mỗi khung vẽ để xử lý thời gian chờ khi không có dự đoán mới. */
  tick(t: number): ControlEvent[] {
    this.events = [];
    return this.step(t);
  }

  private step(t: number): ControlEvent[] {
    if (this.active && this.emitting) {
      if (this.lossSince != null && t - this.lossSince >= Math.max(this.p.cutMs, Math.min(1.4 * this.interval, 180))) this.cut(t, this.lossCause);
      else if (this.rejectSince != null && t - this.rejectSince >= this.p.graceMs) this.cut(t, 'reject');
      else if (this.lastInput != null && t - this.lastInput >= Math.max(this.p.cutMs + 50, 2.5 * this.interval)) this.cut(t, 'stale');
    }
    if (this.active && !this.emitting && this.cutAt != null && t - this.cutAt >= this.p.fadeMs) {
      this.emit({ type: 'end', label: this.active, t });
      this.active = null; this.cutAt = null;
    }
    if (this.pending && this.lastInput != null && t - this.lastInput > this.gap()) this.pending = null;
    return this.events;
  }

  view(t: number): ControlView {
    const pr = this.pending ? Math.min(1, (t - this.pending.since) / this.p.holdMs) : 0;
    return {
      active: this.active,
      emitting: this.emitting,
      dimmed: !!(this.emitting && (this.rejectSince != null || (this.pending && this.pending.label !== this.active))),
      pendingLabel: this.pending?.label ?? null,
      pendingProgress: pr,
      rejecting: this.rejecting,
    };
  }
}
