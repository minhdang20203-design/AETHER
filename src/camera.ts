// AETHER · bộ phận DUY NHẤT giữ luồng camera.
import { state, saveSettings } from './store';

export type CamState = 'off' | 'starting' | 'on' | 'error';
export type CamError = 'insecure' | 'unsupported' | 'denied' | 'busy' | 'notfound' | null;

class CameraManager {
  video: HTMLVideoElement;
  stream: MediaStream | null = null;
  facing: 'user' | 'environment' = 'user';
  private deviceId = '';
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

  /** Mở camera. strict = bắt buộc đúng hướng (dùng khi đổi trước/sau); trả false nếu máy không có hướng đó. */
  async start(facing: 'user' | 'environment' = this.facing, strict = false): Promise<boolean> {
    const token = ++this.startToken;
    const prevDevice = this.deviceId;
    this.stopTracks(); // luôn dừng luồng cũ trước: nhiều điện thoại không mở được hai camera cùng lúc
    this.facing = facing;
    this.error = null;
    if (!window.isSecureContext) return this.fail('insecure');
    if (!navigator.mediaDevices?.getUserMedia) return this.fail('unsupported');
    const md = navigator.mediaDevices;
    this.state = 'starting';
    this.emit();
    const hi = state.settings.quality !== 'lite';
    const size = hi ? { width: { ideal: 1280 }, height: { ideal: 720 } } : { width: { ideal: 640 }, height: { ideal: 480 } };
    const open = async (video: MediaTrackConstraints | boolean) => {
      try { return await md.getUserMedia({ audio: false, video }); } catch (e: any) {
        // Camera vừa nhả có thể còn bận trong chốc lát (hay gặp trên Android): chờ rồi thử lại một lần.
        if (e?.name !== 'NotReadableError' && e?.name !== 'AbortError') throw e;
        await new Promise((r) => setTimeout(r, 400));
        if (token !== this.startToken) throw e;
        return md.getUserMedia({ audio: false, video });
      }
    };
    let stream: MediaStream | null = null;
    try {
      stream = await open({ facingMode: strict ? { exact: facing } : { ideal: facing }, ...size });
    } catch (e: any) {
      if (token !== this.startToken) return false;
      if (e?.name !== 'OverconstrainedError') return this.fail(mapErr(e?.name));
      try {
        if (strict) {
          // Trình duyệt không khai báo hướng: chọn một camera khác theo danh sách thiết bị.
          const other = (await md.enumerateDevices()).find((d) => d.kind === 'videoinput' && d.deviceId && d.deviceId !== prevDevice);
          if (token !== this.startToken) return false;
          if (!other || !prevDevice) return false;
          stream = await open({ deviceId: { exact: other.deviceId }, ...size });
        } else stream = await open(true);
      } catch (e2: any) { return token === this.startToken ? this.fail(mapErr(e2?.name)) : false; }
    }
    if (token !== this.startToken) { stream!.getTracks().forEach((t) => t.stop()); return false; }
    this.stream = stream;
    const s = stream!.getVideoTracks()[0]?.getSettings?.();
    this.deviceId = s?.deviceId ?? '';
    if (s?.facingMode === 'user' || s?.facingMode === 'environment') this.facing = s.facingMode;
    this.video.srcObject = stream;
    try { await this.video.play(); } catch { /* iOS có thể cần thao tác; video vẫn chạy khi đã autoplay */ }
    await new Promise<void>((res) => {
      if (this.video.readyState >= 2 && this.video.videoWidth) return res();
      const h = () => { this.video.removeEventListener('loadeddata', h); res(); };
      this.video.addEventListener('loadeddata', h);
      setTimeout(res, 3000);
    });
    if (token !== this.startToken) return false;
    this.streamId++;
    this.state = 'on';
    if (state.settings.facing !== this.facing) { state.settings.facing = this.facing; saveSettings(); }
    this.emit();
    return true;
  }

  private fail(err: CamError): false {
    this.state = 'error';
    this.error = err;
    this.emit();
    return false;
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

  /** Đổi trước/sau. Trả false (và mở lại camera cũ) nếu máy chỉ có một camera. */
  async switch(): Promise<boolean> {
    if (this.state !== 'on') return true; // đang mở dở: bỏ qua chạm lặp
    const prev = this.facing;
    if (await this.start(prev === 'user' ? 'environment' : 'user', true)) return true;
    if ((this.state as CamState) !== 'starting') return true; // lỗi thật đã hiện trên cổng camera, hoặc đã rời màn hình
    await this.start(prev);
    return false;
  }
}

function mapErr(name?: string): CamError {
  if (name === 'NotAllowedError' || name === 'SecurityError') return 'denied';
  if (name === 'NotReadableError' || name === 'AbortError') return 'busy';
  if (name === 'NotFoundError') return 'notfound';
  return 'busy';
}

export const camera = new CameraManager();
