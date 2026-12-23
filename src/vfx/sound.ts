// AETHER · âm thanh tổng hợp bằng WebAudio, không tải tệp nào. Chỉ phát sau khi người dùng đã chạm.
import type { Effect } from '../store';
import type { CinemaCue } from './cinema';

const ROOT: Record<Effect, number> = { solaris: 98, abyss: 55, glacia: 196, voltaris: 147, ignis: 82, aqua: 131, sakura: 165, portal: 73 };

export class Sfx {
  enabled = true;
  private ctx: AudioContext | null = null;
  private out!: GainNode;
  private noise!: AudioBuffer;
  private hum: { o: OscillatorNode[]; f: BiquadFilterNode; g: GainNode } | null = null;
  private onTouch = () => { if (this.enabled) this.unlock(); };

  constructor() { document.addEventListener('pointerdown', this.onTouch); if ((navigator as any).userActivation?.hasBeenActive) this.onTouch(); }

  private unlock() {
    if (!this.ctx) {
      const AC = window.AudioContext ?? (window as any).webkitAudioContext;
      if (!AC) return;
      const c: AudioContext = (this.ctx = new AC());
      const comp = c.createDynamicsCompressor();
      this.out = c.createGain(); this.out.gain.value = 0.5;
      this.out.connect(comp).connect(c.destination);
      this.noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
      const d = this.noise.getChannelData(0);
      for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume().catch(() => {});
  }

  /** Tiếng ngân khi giữ phép, dày và sáng dần theo mức nạp. */
  hold(e: Effect | null, charge: number) {
    const c = this.ctx;
    if (!c) return;
    if (!e || !this.enabled) {
      if (this.hum) { const h = this.hum; this.hum = null; h.g.gain.cancelScheduledValues(c.currentTime); h.g.gain.setTargetAtTime(0, c.currentTime, 0.06); h.o.forEach((o) => o.stop(c.currentTime + 0.5)); }
      return;
    }
    if (!this.hum) {
      const f = c.createBiquadFilter(), g = c.createGain(); f.type = 'lowpass'; f.Q.value = 5; g.gain.value = 0;
      const o = [0, 1, 2].map((i) => { const x = c.createOscillator(); x.type = i === 2 ? 'sine' : 'sawtooth'; x.detune.value = [-9, 9, 0][i]; x.connect(f); x.start(); return x; });
      f.connect(g).connect(this.out);
      this.hum = { o, f, g };
    }
    const t = c.currentTime, base = ROOT[e] * (1 + 0.5 * charge);
    this.hum.o.forEach((o, i) => o.frequency.setTargetAtTime(i === 2 ? base * 2 : base, t, 0.08));
    this.hum.f.frequency.setTargetAtTime(160 + 1500 * charge * charge, t, 0.1);
    this.hum.g.gain.setTargetAtTime(0.05 + 0.11 * charge, t, 0.1);
  }

  private burst(o: { dur: number; gain: number; type: BiquadFilterType; f0: number; f1: number; q?: number; delay?: number }) {
    const c = this.ctx!, t = c.currentTime + (o.delay ?? 0);
    const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain();
    s.buffer = this.noise; s.loop = true; f.type = o.type; f.Q.value = o.q ?? 1;
    f.frequency.setValueAtTime(o.f0, t); f.frequency.exponentialRampToValueAtTime(o.f1, t + o.dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(o.gain, t + Math.min(0.03, o.dur * 0.2)); g.gain.exponentialRampToValueAtTime(0.0001, t + o.dur);
    s.connect(f).connect(g).connect(this.out); s.start(t); s.stop(t + o.dur + 0.05);
  }
  private tone(f0: number, f1: number, dur: number, gain: number, type: OscillatorType = 'sine') {
    const c = this.ctx!, t = c.currentTime, o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur);
    g.gain.setValueAtTime(gain, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(g).connect(this.out); o.start(t); o.stop(t + dur + 0.05);
  }

  cue(q: CinemaCue, e: Effect | null) {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running') return;
    const r = ROOT[e ?? 'solaris'];
    if (q === 'ignite') { this.burst({ dur: 0.5, gain: 0.35, type: 'bandpass', f0: 300, f1: 2600, q: 1.5 }); this.tone(r * 2, r * 4, 0.35, 0.18, 'triangle'); }
    else if (q === 'wave') this.burst({ dur: 0.8, gain: 0.10, type: 'bandpass', f0: 1800, f1: 260, q: 1.2 });
    else if (q === 'charged') { this.tone(r * 4, r * 8, 0.5, 0.2, 'triangle'); this.burst({ dur: 0.35, gain: 0.25, type: 'highpass', f0: 2500, f1: 6000 }); }
    else if (q === 'fusion') { this.tone(r * 4, r, 0.7, 0.3, 'sawtooth'); this.burst({ dur: 0.7, gain: 0.4, type: 'lowpass', f0: 3000, f1: 200 }); }
    else if (q === 'launch') { this.burst({ dur: 0.55, gain: 0.45, type: 'bandpass', f0: 500, f1: 5200, q: 2 }); this.tone(r * 3, r * 9, 0.5, 0.16, 'sawtooth'); }
    else if (q === 'boom') { this.tone(150, 28, 1.3, 1.0); this.burst({ dur: 1.5, gain: 0.9, type: 'lowpass', f0: 4200, f1: 70 }); this.burst({ dur: 0.9, gain: 0.2, type: 'highpass', f0: 5000, f1: 1800, delay: 0.05 }); }
  }

  dispose() { document.removeEventListener('pointerdown', this.onTouch); void this.ctx?.close().catch(() => {}); this.ctx = null; this.hum = null; }
}
