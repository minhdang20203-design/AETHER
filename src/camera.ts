// AETHER · bộ phận DUY NHẤT giữ luồng camera.
import { state } from './store';

export type CamState = 'off' | 'starting' | 'on' | 'error';
export type CamError = 'insecure' | 'unsupported' | 'denied' | 'busy' | 'notfound' | null;

class CameraManager {
  video: HTMLVideoElement;
  stream: MediaStream | null = null;
  facing: 'user' | 'environment' = 'user';
  state: CamState = 'off';
  error: CamError = null;
  streamId = 0;
  private listeners = new Set<() => void>();
  private startToken = 0;

  constructor() {
    const v = document.createElement('video');
    v.setAttribute('playsinline', '');
    v.setAttribute('muted', '');
    v.muted = true;
    v.autoplay = true;
    v.className = 'cam-video';
    this.video = v;
  }

  on(fn: () => void) { this.listeners.add(fn); return () => this.listeners.delete(fn); }
  private emit() { for (const l of this.listeners) l(); }

  get mirrored() { return this.facing === 'user'; }

  async start(facing: 'user' | 'environment' = this.facing) {
    const token = ++this.startToken;
    this.stopTracks();
    this.facing = facing;
    this.error = null;
    if (!window.isSecureContext) return this.fail('insecure');
    if (!navigator.mediaDevices?.getUserMedia) return this.fail('unsupported');
    this.state = 'starting';
    this.emit();
    const hi = state.settings.quality !== 'lite';
    const size = hi ? { width: { ideal: 1280 }, height: { ideal: 720 } } : { width: { ideal: 640 }, height: { ideal: 480 } };
    let stream: MediaStream | null = null;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: { facingMode: { ideal: facing }, ...size } });
    } catch (e: any) {
      const n = e?.name;
      if (n === 'OverconstrainedError') {
        try { stream = await navigator.mediaDevices.getUserMedia({ audio: false, video: true }); } catch (e2: any) { return token === this.startToken ? this.fail(mapErr(e2?.name)) : undefined; }
      } else return token === this.startToken ? this.fail(mapErr(n)) : undefined;
    }
    if (token !== this.startToken) { stream!.getTracks().forEach((t) => t.stop()); return; }
    this.stream = stream;
    const s = stream!.getVideoTracks()[0]?.getSettings?.();
    if (s?.facingMode === 'user' || s?.facingMode === 'environment') this.facing = s.facingMode;
    this.video.srcObject = stream;
    try { await this.video.play(); } catch { /* iOS có thể cần thao tác; video vẫn chạy khi đã autoplay */ }
    await new Promise<void>((res) => {
      if (this.video.readyState >= 2 && this.video.videoWidth) return res();
      const h = () => { this.video.removeEventListener('loadeddata', h); res(); };
      this.video.addEventListener('loadeddata', h);
      setTimeout(res, 3000);
    });
    if (token !== this.startToken) return;
    this.streamId++;
    this.state = 'on';
    this.emit();
  }

  private fail(err: CamError) {
    this.state = 'error';
    this.error = err;
    this.emit();
  }

  private stopTracks() {
    if (this.stream) for (const t of this.stream.getTracks()) t.stop();
    this.stream = null;
    this.video.srcObject = null;
  }

  stop() {
    this.startToken++;
    const was = this.state;
    this.stopTracks();
    this.streamId++;
    this.state = 'off';
    if (was !== 'off') this.emit();
  }

  switch() { return this.start(this.facing === 'user' ? 'environment' : 'user'); }
}

function mapErr(name?: string): CamError {
  if (name === 'NotAllowedError' || name === 'SecurityError') return 'denied';
  if (name === 'NotReadableError' || name === 'AbortError') return 'busy';
  if (name === 'NotFoundError') return 'notfound';
  return 'busy';
}

export const camera = new CameraManager();
