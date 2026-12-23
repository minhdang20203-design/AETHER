// Quản lý cử chỉ và lượt mẫu: xem hình từng lượt, xóa lượt, xóa hết mẫu, thêm/sửa/xóa cử chỉ.
import { t } from '../i18n';
import { HAND_CONNECTIONS } from '../project';
import {
  state, EFFECTS, EFFECT_COLOR, UNKNOWN, Trial, ClassDef, Effect, BUILTIN, className, addClass, updateClass, deleteClass, deleteTrial, deleteTrialsOf, restoreBuiltins, trainingIssues,
} from '../store';
import * as THREE from 'three';
import { VFX } from '../vfx/scene';
import { h, toast, glyph } from './dom';


export function modal(title: string, body: (Node | null)[], actions: (close: () => void) => Node[], onClose?: () => void) {
  const prev = document.activeElement as HTMLElement | null;
  let closed = false;
  const close = () => { if (closed) return; closed = true; onClose?.(); dlg.remove(); document.removeEventListener('keydown', onKey); window.removeEventListener('hashchange', close); prev?.focus?.(); };
  const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') close(); };
  const card = h('div', { class: 'modal-card', role: 'dialog', 'aria-modal': 'true', 'aria-label': title }, h('h3', null, title), ...body, h('div', { class: 'row gap8' }, ...actions(close)));
  const dlg = h('div', { class: 'modal', onclick: (e: Event) => { if (e.target === dlg) close(); } }, card);
  document.addEventListener('keydown', onKey);
  window.addEventListener('hashchange', close);
  document.body.append(dlg);
  return close;
}

/** Phép gợi ý kèm tư thế khác hẳn bốn phép gốc. */
const PRESETS: Effect[] = ['ignis', 'aqua', 'sakura', 'portal'];
const title = (e: Effect) => e[0].toUpperCase() + e.slice(1);

/** Khung xem trước hiệu ứng, neo cố định (không phải tay thật). */
function effectPreview(get: () => { effect: Effect; color: string }) {
  const box = h('div', { class: 'fx-preview' }, h('span', { class: 'fx-preview-tag' }, t('preview')));
  let vfx: VFX | null = null, raf = 0, last = 0, stop = false;
  requestAnimationFrame(() => {
    if (stop) return;
    try { vfx = new VFX(box, state.settings.quality === 'lite' ? 'lite' : 'balanced', state.settings.reduceMotion); } catch { return; }
    const w = box.clientWidth, hh = box.clientHeight, W = hh * 0.27, cx = w / 2, cy = hh * 0.56;
    vfx.resize(w, hh);
    const P = (x: number, y: number) => ({ x: cx + x * W, y: cy + y * W });
    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      const { effect, color } = get();
      // hai phép neo theo ngón được kéo vào giữa khung cho dễ nhìn
      const low = effect === 'glacia' || effect === 'voltaris' ? 0.75 : effect === 'ignis' ? 0.55 : 0;
      const a = { center: P(0, 0), W, tipA: P(-0.3, -0.75 + low), tipB: P(0.3, -0.8 + low), baseA: P(-0.15, 0.2 + low), baseB: P(0.15, 0.2 + low), tips: [[1.25, 0.15], [0.62, -0.35], [0, -0.5], [-0.62, -0.35], [-1.2, 0.05]].map(([x, y]) => P(x, y + low)) };
      vfx!.update(now, dt, {
        view: { active: effect, emitting: true, dimmed: false, pendingLabel: null, pendingProgress: 0, rejecting: false }, anchors: a,
        bind: () => ({ effect, tint: new THREE.Color(color), tintMix: color.toLowerCase() === EFFECT_COLOR[effect] ? 0 : 0.6 }),
      });
      vfx!.render();
    };
    raf = requestAnimationFrame(loop);
  });
  return { box, destroy: () => { stop = true; cancelAnimationFrame(raf); vfx?.dispose(); vfx = null; } };
}

/** Thêm cử chỉ mới, hoặc sửa cử chỉ cá nhân nếu truyền existing. */
export function gestureDialog(existing: ClassDef | null, done: (id: string) => void) {
  const free = (e: Effect) => !state.classes.some((c) => c.name.toLowerCase() === e);
  let effect: Effect = existing?.effect ?? PRESETS.find((e) => free(e)) ?? 'ignis';
  const name = h('input', { class: 'input', maxlength: '20', value: existing?.name ?? (free(effect) ? title(effect) : ''), placeholder: t('gesture_name'), 'aria-label': t('gesture_name') }) as HTMLInputElement;
  const err = h('p', { class: 'warn small', role: 'alert' });
  const color = h('input', { type: 'color', value: existing?.color ?? EFFECT_COLOR[effect], class: 'color', 'aria-label': t('color') }) as HTMLInputElement;
  const tip = h('p', { class: 'pose-hint' });
  const grid = h('div', { class: 'fx-grid', role: 'radiogroup', 'aria-label': t('effect_template') });
  const isPreset = () => PRESETS.includes(effect) && name.value.trim().toLowerCase() === effect;
  const refresh = () => {
    grid.replaceChildren(...EFFECTS.map((e) => h('button', {
      type: 'button', class: 'fx-opt' + (e === effect ? ' on' : ''), role: 'radio', 'aria-checked': String(e === effect), style: { '--c': EFFECT_COLOR[e] }, onclick: () => pick(e),
    }, glyph(e, 26), h('span', null, title(e)), h('small', null, t('spell_' + e)))));
    tip.textContent = existing ? '' : isPreset() ? `${t('suggest_pose')}: ${t('pose_' + effect)}` : t('add_tip');
  };
  const pick = (e: Effect) => {
    // Giữ nguyên tên và màu người dùng tự đặt; chỉ thay khi vẫn là giá trị gợi ý.
    const auto = !name.value.trim() || EFFECTS.some((x) => x === name.value.trim().toLowerCase());
    if (EFFECTS.some((x) => EFFECT_COLOR[x] === color.value.toLowerCase())) color.value = EFFECT_COLOR[e];
    effect = e;
    if (!existing && auto) name.value = free(e) ? title(e) : '';
    refresh();
  };
  name.addEventListener('input', refresh);
  const pv = effectPreview(() => ({ effect, color: color.value }));
  refresh();
  modal(existing ? t('edit_gesture') : t('add_gesture'), [
    pv.box, grid, name, err, tip,
    h('div', { class: 'row gap8 center-v' }, h('span', { class: 'label-sm' }, t('color')), color),
  ], (close) => [
    h('button', { class: 'btn-secondary grow', onclick: close }, t('cancel')),
    h('button', { class: 'btn-primary grow', onclick: async () => {
      const n = name.value.trim();
      if (!n) { err.textContent = t('name_empty'); name.focus(); return; }
      if (state.classes.some((c) => c.id !== existing?.id && c.name.toLowerCase() === n.toLowerCase())) { err.textContent = t('name_dup'); name.focus(); return; }
      let id = existing?.id;
      if (existing) await updateClass(existing.id, { name: n, effect, color: color.value });
      else { id = 'custom_' + Date.now().toString(36); await addClass({ id, name: n, effect, color: color.value, builtin: false, createdAt: Date.now(), pose: isPreset() ? effect : undefined }); }
      close();
      done(id!);
    } }, existing ? t('save') : t('create')),
  ], pv.destroy);
}

export function deleteGestureDialog(c: ClassDef, done: () => void) {
  const trials = state.trials.filter((x) => x.label === c.id).length;
  const models = state.models.filter((m) => m.classes.includes(c.id)).length;
  const withModels = h('input', { type: 'checkbox', id: 'del-models' }) as HTMLInputElement;
  modal(t('delete_gesture_q', { c: c.name }), [
    h('p', null, t('delete_gesture_body', { n: trials })),
    models ? h('label', { class: 'toggle', for: 'del-models' }, h('span', { class: 'small' }, t('delete_models_too', { n: models })), withModels) : null,
    c.builtin ? h('p', { class: 'dim small' }, t('restore_tip')) : null,
  ], (close) => [
    h('button', { class: 'btn-secondary grow', onclick: close }, t('cancel')),
    h('button', { class: 'btn-danger grow flat', onclick: async () => { await deleteClass(c.id, withModels.checked); close(); toast(t('deleted')); done(); } }, t('delete')),
  ]);
}

function confirmDialog(title: string, body: string, act: () => Promise<void>) {
  modal(title, [h('p', null, body)], (close) => [
    h('button', { class: 'btn-secondary grow', onclick: close }, t('cancel')),
    h('button', { class: 'btn-danger grow flat', onclick: async () => { await act(); close(); toast(t('deleted')); } }, t('delete')),
  ]);
}

/** Hình nhỏ của một lượt mẫu, vẽ từ 21 mốc đã lưu (app không lưu ảnh). */
function thumb(tr: Trial) {
  const xs = tr.raw.filter((_, i) => i % 3 === 0), ys = tr.raw.filter((_, i) => i % 3 === 1);
  const x0 = Math.min(...xs), y0 = Math.min(...ys), s = Math.max(Math.max(...xs) - x0, Math.max(...ys) - y0) || 1;
  const ox = (60 - ((Math.max(...xs) - x0) / s) * 48) / 2, oy = (60 - ((Math.max(...ys) - y0) / s) * 48) / 2;
  const flip = tr.facing === 'user';
  const P = xs.map((x, i) => { const px = ox + ((x - x0) / s) * 48; return [(flip ? 60 - px : px).toFixed(1), (oy + ((ys[i] - y0) / s) * 48).toFixed(1)]; });
  const el = h('span', { class: 'thumb', 'aria-hidden': 'true' });
  el.innerHTML = `<svg viewBox="0 0 60 60" width="60" height="60"><path d="${HAND_CONNECTIONS.map(([a, b]) => `M${P[a].join(' ')}L${P[b].join(' ')}`).join('')}" stroke="currentColor" stroke-width="1.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/>${[4, 8, 12, 16, 20].map((i) => `<circle cx="${P[i][0]}" cy="${P[i][1]}" r="2.4" fill="currentColor"/>`).join('')}</svg>`;
  return el;
}

let open: string | null = null;
export function openManager(id: string) { open = id; }

export function managerPanel(changed: (selectId?: string) => void) {
  const { odd } = trainingIssues();
  const rows = [...state.classes.map((c) => ({ id: c.id, c: c as ClassDef | null })), { id: UNKNOWN, c: null }];
  const list = rows.map(({ id, c }) => {
    const mine = state.trials.filter((x) => x.label === id);
    if (!c && !mine.length) return null;
    const bad = mine.filter((x) => odd.has(x.id)).length;
    const nTrain = mine.filter((x) => x.split === 'train').length;
    const isOpen = open === id;
    const name = c ? c.name : t('unknown_pose');
    return h('div', { class: 'mg' + (isOpen ? ' open' : ''), style: { '--c': c?.color ?? '#F1F4FF' } },
      h('button', { class: 'mg-head', 'aria-expanded': String(isOpen), onclick: () => { open = isOpen ? null : id; changed(); } },
        glyph(c?.effect ?? 'unknown', 24), h('span', { class: 'mg-name' }, name),
        h('span', { class: 'mono small ' + (bad ? 'warn' : 'dim') }, (c ? t('samples_n', { n: nTrain }) : t('samples_n', { n: mine.length })) + (bad ? ` · ⚠ ${bad}` : '')),
        h('span', { class: 'mg-caret', 'aria-hidden': 'true' }, isOpen ? '▴' : '▾')),
      isOpen ? h('div', { class: 'mg-body' },
        mine.length ? h('div', { class: 'samples' }, ...mine.map((tr, i) => {
          const like = odd.get(tr.id);
          return h('div', { class: 'sample' + (like ? ' odd' : '') }, thumb(tr),
            h('span', { class: 'sample-no mono' }, `#${i + 1}`),
            tr.split !== 'train' ? h('span', { class: 'sample-tag' }, t('split_' + tr.split)) : null,
            like ? h('span', { class: 'sample-tag warn' }, '≈ ' + className(like)) : null,
            h('button', { class: 'sample-x', 'aria-label': `${t('delete')} #${i + 1}`, onclick: async () => { await deleteTrial(tr.id); toast(t('deleted')); changed(); } }, '✕'));
        })) : h('p', { class: 'dim small' }, t('no_samples')),
        bad ? h('p', { class: 'warn small' }, t('odd_tip')) : null,
        h('div', { class: 'row gap8 wrap' },
          mine.length ? h('button', { class: 'btn-secondary small', onclick: () => confirmDialog(t('clear_samples_q', { c: name }), t('clear_samples_body', { n: mine.length }), async () => { await deleteTrialsOf(id); changed(id === UNKNOWN ? undefined : id); }) }, t('clear_samples')) : null,
          c && !c.builtin ? h('button', { class: 'btn-secondary small', onclick: () => gestureDialog(c, () => changed()) }, t('edit_gesture')) : null,
          c ? h('button', { class: 'btn-ghost small', onclick: () => deleteGestureDialog(c, () => { open = null; changed(); }) }, t('delete_gesture')) : null)) : null);
  });
  return h('section', { class: 'card manager', id: 'manager' },
    h('strong', null, t('manage')), h('p', { class: 'dim small' }, t('manage_tip')),
    ...list.filter((x): x is HTMLDivElement => !!x),
    h('div', { class: 'row gap8 wrap' },
      h('button', { class: 'chip add', onclick: () => gestureDialog(null, (id) => changed(id)) }, '+ ' + t('add_gesture')),
      state.settings.hidden.length ? h('button', { class: 'chip', onclick: async () => { await restoreBuiltins(); changed(); } }, t('restore_builtin', { c: BUILTIN.filter((b) => state.settings.hidden.includes(b.id)).map((b) => b.name).join(', ') })) : null));
}
