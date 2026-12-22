// Khung camera dùng chung cho Lab và Studio: một <video> (từ CameraManager), lớp vẽ 2D, cổng xin quyền.
import { t } from '../i18n';
import { camera } from '../camera';
import { tracker, FrameResult } from '../tracker';
import { h, icon, camErrorText } from './dom';

let grantedThisSession = false;

export interface Stage {
  el: HTMLElement;
  overlay: HTMLCanvasElement;
  layer: HTMLElement; // nơi gắn canvas WebGL
  size(): { w: number; h: number };
  destroy(): void;
}

export function createStage(opts: { className?: string; onFrame: (r: FrameResult) => void; onCamera?: () => void }): Stage {
  const layer = h('div', { class: 'stage-layer' });
  const overlay = h('canvas', { class: 'stage-overlay' });
  const gate = h('div', { class: 'cam-gate' });
  const el = h('div', { class: 'stage ' + (opts.className ?? '') }, layer, overlay, gate);
  const video = camera.video;
  el.prepend(video);

  const renderGate = () => {
    gate.replaceChildren();
    const ts = tracker.state;
    const cs = camera.state;
    video.classList.toggle('mirrored', camera.mirrored);
    if (cs === 'on' && ts === 'ready') { gate.hidden = true; return; }
    gate.hidden = false;
    if (cs === 'off' || cs === 'error') {
      gate.append(
        h('div', { class: 'gate-card' },
          h('p', { class: 'gate-title' }, t('privacy_title')),
          h('p', { class: 'gate-body' }, t('privacy_body')),
          cs === 'error' ? h('p', { class: 'gate-err', role: 'alert' }, camErrorText(camera.error)) : null,
          h('button', { class: 'btn-primary', onclick: () => start() }, icon('studio', 20), cs === 'error' ? t('retry') : t('enable_camera')),
        ));
    } else if (cs === 'starting') {
      gate.append(h('p', { class: 'gate-status' }, t('cam_starting')));
    } else if (ts === 'loading' || ts === 'idle') {
      gate.append(h('p', { class: 'gate-status' }, t('model_loading')), h('p', { class: 'gate-body dim' }, t('offline_note')));
    } else if (ts === 'error') {
      gate.append(h('div', { class: 'gate-card' }, h('p', { class: 'gate-err', role: 'alert' }, t('model_error')),
        h('button', { class: 'btn-primary', onclick: () => { tracker.state = 'idle'; tracker.init(); } }, t('retry'))));
    }
  };

  const start = async () => {
    tracker.init();
    await camera.start();
    if (camera.state === 'on') grantedThisSession = true;
  };

  const offCam = camera.on(() => { renderGate(); opts.onCamera?.(); });
  const offTr = tracker.onState(renderGate);
  const offFrame = tracker.subscribe(opts.onFrame);
  const onVis = () => {
    if (document.hidden) camera.stop(); // tab ẩn: dừng camera; mở lại bằng thao tác chủ động
  };
  document.addEventListener('visibilitychange', onVis);
  renderGate();
  if (grantedThisSession) start();
  else tracker.init();

  return {
    el, overlay, layer,
    size: () => ({ w: el.clientWidth, h: el.clientHeight }),
    destroy() {
      offCam(); offTr(); offFrame();
      document.removeEventListener('visibilitychange', onVis);
      camera.stop();
      video.remove();
    },
  };
}
