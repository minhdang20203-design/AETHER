import { t } from '../i18n';
import { coverTransform, project, HAND_CONNECTIONS, Cover } from '../project';
import type { NormLandmark } from '../ml/features';

type Attrs = Record<string, any> | null;
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, attrs?: Attrs, ...children: (Node | string | null | undefined | false)[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null || v === false) continue;
      if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
      else if (k === 'class') el.className = v;
      else if (k === 'style' && typeof v === 'object') for (const [p, x] of Object.entries(v)) { if (p.startsWith('--')) el.style.setProperty(p, String(x)); else (el.style as any)[p] = x; }
      else if (k === 'html') el.innerHTML = v;
      else el.setAttribute(k, v === true ? '' : String(v));
    }
  }
  for (const c of children) if (c != null && c !== false) el.append(c instanceof Node ? c : document.createTextNode(c));
  return el;
}

export function toast(msg: string, ms = 2200) {
  let box = document.getElementById('toast');
  if (!box) { box = h('div', { id: 'toast', role: 'status', 'aria-live': 'polite' }); document.body.append(box); }
  box.textContent = msg;
  box.classList.add('show');
  clearTimeout((box as any)._t);
  (box as any)._t = setTimeout(() => box!.classList.remove('show'), ms);
}

export function announce(msg: string) {
  const el = document.getElementById('sr-live');
  if (el) el.textContent = msg;
}

export function download(name: string, text: string, mime = 'text/plain') {
  const blob = new Blob([text], { type: mime + ';charset=utf-8' });
  const a = h('a', { href: URL.createObjectURL(blob), download: name });
  document.body.append(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}

export function fmtPct(x: number | null | undefined, digits = 1) { return x == null ? '—' : (x * 100).toFixed(digits) + '%'; }
export function fmtNum(x: number | null | undefined, digits = 1) { return x == null || !Number.isFinite(x) ? '—' : x.toFixed(digits); }

export function segmented<T extends string>(options: { value: T; label: string }[], value: T, onChange: (v: T) => void, label?: string) {
  const wrap = h('div', { class: 'seg', role: 'radiogroup', 'aria-label': label ?? '' });
  const render = (cur: T) => {
    wrap.replaceChildren(...options.map((o) => h('button', {
      class: 'seg-btn' + (o.value === cur ? ' on' : ''), role: 'radio', 'aria-checked': o.value === cur ? 'true' : 'false',
      onclick: () => { render(o.value); onChange(o.value); },
    }, o.label)));
  };
  render(value);
  return wrap;
}

/** Vẽ xương tay và mốc lên canvas 2D đã căn với video. */
export function drawHand(ctx: CanvasRenderingContext2D, lms: NormLandmark[], c: Cover, mirrored: boolean, color = '#52E5FF') {
  const P = lms.map((p) => project(p.x, p.y, c, mirrored));
  ctx.lineWidth = 2;
  ctx.strokeStyle = color + 'B0';
  ctx.beginPath();
  for (const [a, b] of HAND_CONNECTIONS) { ctx.moveTo(P[a].x, P[a].y); ctx.lineTo(P[b].x, P[b].y); }
  ctx.stroke();
  ctx.fillStyle = color;
  for (let i = 0; i < P.length; i++) {
    ctx.beginPath();
    ctx.arc(P[i].x, P[i].y, i === 0 ? 4 : 3, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function fitCanvas(cv: HTMLCanvasElement, w: number, h: number) {
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  if (cv.width !== Math.round(w * dpr) || cv.height !== Math.round(h * dpr)) {
    cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
    cv.style.width = w + 'px'; cv.style.height = h + 'px';
  }
  const ctx = cv.getContext('2d')!;
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return ctx;
}

export function stageCover(video: HTMLVideoElement, w: number, h: number): Cover | null {
  if (!video.videoWidth) return null;
  return coverTransform(video.videoWidth, video.videoHeight, w, h);
}

export function camErrorText(err: string | null) {
  return err ? t('err_' + err) : '';
}

const GLYPHS: Record<string, string> = {
  solaris: '<circle cx="12" cy="12" r="4.2"/><g stroke-linecap="round"><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M5.3 18.7l2.1-2.1M16.6 7.4l2.1-2.1"/></g>',
  abyss: '<circle cx="12" cy="12" r="3.6" fill="currentColor"/><ellipse cx="12" cy="12" rx="9.5" ry="3.4" transform="rotate(-18 12 12)"/>',
  glacia: '<path d="M12 2.5l3.2 6.2-3.2 12.8-3.2-12.8z"/><path d="M8.8 8.7h6.4"/><path d="M4.5 9l2.5 3-2.5 5M19.5 9l-2.5 3 2.5 5"/>',
  voltaris: '<path d="M13.5 2.5L5.5 13h5.2l-1.6 8.5 8.4-11.2h-5.3z" stroke-linejoin="round"/>',
  ignis: '<path d="M12 2.5c.8 3.6 5.8 5.8 5.8 11a5.8 5.8 0 0 1-11.6 0c0-2.3 1.2-3.8 2.3-5 .3 1.500 1 2.300 1.800 2.600C9.700 8 10.300 5 12 2.500z" stroke-linejoin="round"/><path d="M12 19.300a2.400 2.400 0 0 1-2.400-2.500c0-1.600 1.400-2.300 2.400-3.800 1 1.500 2.400 2.200 2.400 3.800a2.400 2.400 0 0 1-2.400 2.500z"/>',
  aqua: '<path d="M12 3c3.500 4.600 6 7.700 6 11a6 6 0 0 1-12 0c0-3.300 2.500-6.400 6-11z" stroke-linejoin="round"/><path d="M9 14.500a3 3 0 0 0 3 3" stroke-linecap="round"/>',
  sakura: '<g stroke-linejoin="round"><path d="M12 11.500c-2.300-1.700-3.200-4.800-1.700-7.700L12 5l1.700-1.200c1.500 2.900.6 6-1.700 7.700z"/><path d="M12 11.500c-2.300-1.700-3.200-4.800-1.700-7.700L12 5l1.700-1.200c1.500 2.900.6 6-1.700 7.700z" transform="rotate(72 12 12.500)"/><path d="M12 11.500c-2.300-1.700-3.200-4.800-1.700-7.700L12 5l1.700-1.200c1.500 2.900.6 6-1.700 7.700z" transform="rotate(144 12 12.500)"/><path d="M12 11.500c-2.300-1.700-3.200-4.800-1.700-7.700L12 5l1.700-1.200c1.500 2.900.6 6-1.700 7.700z" transform="rotate(216 12 12.500)"/><path d="M12 11.500c-2.300-1.700-3.200-4.800-1.700-7.700L12 5l1.700-1.200c1.500 2.900.6 6-1.700 7.700z" transform="rotate(288 12 12.500)"/></g>',
  portal: '<circle cx="12" cy="12" r="9.2" stroke-dasharray="4.200 1.600"/><circle cx="12" cy="12" r="6.300"/><path d="M12 12c1.500-1.700 3.600-.8 3.300 1.200-.4 2.400-3.600 3-5.300 1.200-2-2.100-.9-5.400 1.800-6.300" stroke-linecap="round"/>',
  unknown: '<circle cx="12" cy="12" r="8.5" stroke-dasharray="3 2.4"/><path d="M9.6 9.4a2.5 2.5 0 1 1 3.3 2.4c-.6.3-.9.8-.9 1.5v.5M12 16.6v.4" stroke-linecap="round"/>',
};
export function glyph(effect: string, size = 24, extraClass = '') {
  const span = h('span', { class: 'glyph ' + extraClass, 'aria-hidden': 'true' });
  span.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">${GLYPHS[effect] ?? GLYPHS.unknown}</svg>`;
  return span;
}

export function icon(name: 'home' | 'studio' | 'lab' | 'grimoire' | 'analytics' | 'settings' | 'back' | 'switch' | 'eye' | 'film' | 'sound' | 'mute', size = 22) {
  const P: Record<string, string> = {
    home: '<path d="M3.5 11L12 4l8.5 7v8.5h-5.5v-5h-6v5H3.5z" stroke-linejoin="round"/>',
    studio: '<rect x="3" y="6.5" width="18" height="13" rx="3"/><path d="M8.5 6.5l1.5-2.5h4l1.5 2.5"/><circle cx="12" cy="13" r="3.4"/>',
    lab: '<path d="M9.5 3.5v6L4.5 19a1.6 1.6 0 0 0 1.4 2.3h12.2a1.6 1.6 0 0 0 1.4-2.3L14.5 9.5v-6M8 3.5h8M7 15h10"/>',
    grimoire: '<path d="M12 3.5l8.5 4.3-8.5 4.3-8.5-4.3z"/><path d="M3.5 12l8.5 4.3 8.5-4.3M3.5 16.2l8.5 4.3 8.5-4.3"/>',
    analytics: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    settings: '<path d="M4 7h10M18 7h2M4 17h4M12 17h8"/><circle cx="16" cy="7" r="2"/><circle cx="10" cy="17" r="2"/>',
    back: '<path d="M15 4.5L7.5 12 15 19.5" stroke-linecap="round" stroke-linejoin="round"/>',
    switch: '<path d="M8 6l1.4-2h5.2L16 6h3a2 2 0 0 1 2 2v9.5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z" stroke-linejoin="round"/><path d="M8.3 12a3.9 3.9 0 0 1 7-1.7M15.7 13.4a3.9 3.9 0 0 1-7 1.7M15.6 8.2v2.3h-2.3M8.4 17.2v-2.3h2.3" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.4"/>',
    eye: '<path d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    sound: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" stroke-linejoin="round"/><path d="M15 9a4.200 4.200 0 0 1 0 6M17.500 6.500a8 8 0 0 1 0 11" stroke-linecap="round"/>',
    mute: '<path d="M4 9.500v5h3.500L12 18.500v-13L7.500 9.500z" stroke-linejoin="round"/><path d="M15.500 9.500l5 5M20.500 9.500l-5 5" stroke-linecap="round"/>',
    film: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 9h18M3 15h18M8 4v16M16 4v16"/>',
  };
  const span = h('span', { class: 'icon', 'aria-hidden': 'true' });
  span.innerHTML = `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">${P[name]}</svg>`;
  return span;
}
