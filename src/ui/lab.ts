import { t } from '../i18n';
import { camera } from '../camera';
import { tracker, FrameResult } from '../tracker';
import { componentMedian, FeatureId, FEATURES } from '../ml/features';
import { MIN_PER_CLASS } from '../ml/knn';
import {
  state, UNKNOWN, Split, Trial, addTrial, deleteTrial, newSession, classById, className, uid, BUILD, DETECTOR,
  buildVersion, commitVersion, trainingIssues, modelStale, activeModel, setActive, trainCounts, saveEval, EvalRecord, predictWith, notify,
} from '../store';
import { h, icon, toast, announce, drawHand, fitCanvas, stageCover, segmented, glyph } from './dom';
import { createStage } from './stage';
import { navBar, topBar, go } from './shell';
import { managerPanel, gestureDialog, openManager } from './manage';

const GOAL = MIN_PER_CLASS; // lượt tối thiểu mỗi cử chỉ
type CapState = 'idle' | 'arming' | 'collecting';
const POSE_KEY: Record<string, string> = { solaris: 'pose_solaris', abyss: 'pose_abyss', glacia: 'pose_glacia', voltaris: 'pose_voltaris' };

// Trạng thái giữ qua các lần vào Lab trong cùng phiên trình duyệt
const ui = { label: 'solaris', split: 'train' as Split, distance: 'near' as 'near' | 'far', feature: 'F3' as FeatureId, k: 3, distMult: 1 as number | null };
let advancedOpen = false;
const rejected: Record<string, number> = {};

function shuffle<T>(a: T[]): T[] { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

export function mountLab(root: HTMLElement, params: URLSearchParams) {
  let cap: CapState = 'idle';
  let released = true;
  let absentSince: number | null = null;
  let frames: number[][] = [];
  let palmFracs: number[] = [];
  let capStart = 0;
  let armStart = 0;
  let wristHist: [number, number][] = [];
  let lastFrame: FrameResult | null = null;
  let lastSaved: string | null = null;
  let hint = '';
  // chế độ kiểm thử độc lập
  let test: { rec: EvalRecord; plan: string[]; i: number } | null = null;

  const stage = createStage({ className: 'lab-stage', onFrame, onCamera: () => {
    // đổi camera: hủy lượt đang thu dở và mọi khung của luồng cũ
    cap = 'idle'; frames = []; palmFracs = []; wristHist = []; lastFrame = null; absentSince = null; hint = '';
  } });
  const guide = h('div', { class: 'stage-guide', 'aria-live': 'polite' });
  const capRing = h('div', { class: 'cap-ring' });
  const diag = h('div', { class: 'diag mono' });
  let diagT = 0;
  // nút thu ngay trên khung camera: vừa thấy tay vừa bấm được
  const shutter = h('button', { class: 'shutter', onclick: () => onCollect() });
  stage.el.append(guide, capRing, diag, shutter, stage.switchBtn);

  const panel = h('div', { class: 'lab-panel' });
  const screen = h('div', { class: 'screen lab' }, topBar(t('lab_title'), { back: 'home' }), stage.el, panel, navBar('lab'));
  root.append(screen);

  if (params.get('test') === '1') {
    let plan = { perClass: 5, unknown: 5 };
    try { plan = { ...plan, ...JSON.parse(sessionStorage.getItem('aether_test_plan') || '{}') }; } catch { /* mặc định */ }
    startTest(plan.perClass, plan.unknown);
  }
  if (params.get('manage')) { openManager(params.get('manage')!); if (classById(params.get('manage')!)) ui.label = params.get('manage')!; }
  render();
  if (params.get('manage')) requestAnimationFrame(() => document.getElementById('manager')?.scrollIntoView({ block: 'start' }));

  function currentLabel() { return test ? test.plan[test.i] : ui.label; }
  function currentSplit(): Split { return test ? 'test' : ui.split; }

  function render() {
    if (ui.label !== UNKNOWN && !classById(ui.label)) ui.label = state.classes[0]?.id ?? UNKNOWN;
    panel.replaceChildren(...(test ? [testPanel()] : [coachPanel(), collectPanel(), managerPanel((id) => { if (id) { ui.label = id; ui.split = 'train'; } render(); }), advancedPanel()]));
  }

  // ───────── hướng dẫn từng bước ─────────
  function coachPanel() {
    const counts = trainCounts();
    const n = (id: string) => counts.get(id) ?? 0;
    const ready = state.classes.filter((c) => n(c.id) >= GOAL);
    const partial = state.classes.filter((c) => n(c.id) > 0 && n(c.id) < GOAL);
    const enough = ready.length >= 2;
    const stale = modelStale();
    const cur = classById(ui.label);
    const curShort = !!cur && ui.split === 'train' && n(cur.id) < GOAL;
    const next = enough ? null : state.classes.find((c) => n(c.id) < GOAL) ?? null;
    const step = (i: number, done: boolean, on: boolean, text: string) => h('li', { class: (done ? 'done' : '') + (on ? ' cur' : '') }, h('b', null, done ? '✓' : String(i)), text);
    const body: (Node | null)[] = [];
    if (curShort) body.push(h('p', { class: 'coach-tip' }, t('coach_collect', { c: `${cur!.name} ${n(cur!.id)}/${GOAL}`, pose: cur!.builtin ? t(POSE_KEY[cur!.id]) : t('coach_own_pose') })));
    else if (next) body.push(h('button', { class: 'btn-primary', onclick: () => { ui.label = next.id; ui.split = 'train'; render(); } }, t('coach_next', { c: next.name })));
    else if (!enough) body.push(h('button', { class: 'btn-primary', onclick: () => gestureDialog(null, (id) => { ui.label = id; ui.split = 'train'; render(); }) }, '+ ' + t('add_gesture')));
    if (enough && stale) body.push(h('button', { class: curShort ? 'btn-secondary' : 'btn-primary', onclick: trainAndGo }, activeModel() ? t('coach_update') : t('coach_train')));
    else if (enough) body.push(h('button', { class: curShort ? 'btn-secondary' : 'btn-primary', onclick: () => go('studio') }, t('coach_studio')));
    if (partial.length) body.push(h('p', { class: 'dim small' }, t('coach_partial', { c: partial.map((c) => `${c.name} ${n(c.id)}/${GOAL}`).join(', ') })));
    const { pairs, odd } = trainingIssues();
    for (const p of pairs) body.push(h('p', { class: 'warn small', role: 'alert' }, '⚠ ' + t('pair_warn', { a: className(p.a), b: className(p.b) })));
    if (!pairs.length && odd.size) body.push(h('p', { class: 'warn small' }, '⚠ ' + t('odd_warn', { n: odd.size })));
    if (pairs.length || odd.size) body.push(h('button', { class: 'btn-secondary small', onclick: () => {
      const first = pairs[0] ? [pairs[0].a, pairs[0].b].find((id) => !classById(id)?.builtin) ?? pairs[0].b : state.trials.find((x) => odd.has(x.id))?.label;
      if (first) openManager(first);
      render();
      document.getElementById('manager')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } }, t('manage')));
    return h('section', { class: 'card coach' },
      h('ol', { class: 'coach-steps three' },
        step(1, enough, !enough, `${t('coach_s1')} ${Math.min(ready.length, 2)}/2`),
        step(2, enough && !stale, enough && stale, t('coach_s3')),
        step(3, false, enough && !stale, t('coach_s4'))),
      ...body.filter((x): x is Node => !!x));
  }
  async function trainAndGo() {
    const r = buildVersion({ feature: ui.feature, k: ui.k, distMult: ui.distMult });
    if (!r.ok) { toast(t(r.reason, { n: ui.k })); return; }
    await commitVersion(r.m);
    toast(t('model_saved', { v: r.m.name }));
    if (trainingIssues().pairs.length) { render(); return; } // ở lại để người dùng thấy cảnh báo trùng
    go('studio');
  }

  // ───────── thu mẫu ─────────
  function collectPanel() {
    const chips = h('div', { class: 'chips', role: 'radiogroup', 'aria-label': t('choose_class') },
      ...state.classes.map((c) => h('button', {
        class: 'chip class-chip' + (ui.label === c.id ? ' on' : ''), role: 'radio', 'aria-checked': String(ui.label === c.id),
        style: { '--c': c.color }, onclick: () => { ui.label = c.id; render(); },
      }, glyph(c.effect, 18), c.name, h('span', { class: 'chip-n mono' + ((trainCounts().get(c.id) ?? 0) >= GOAL ? ' ok' : '') }, String(trainCounts().get(c.id) ?? 0)))),
      h('button', { class: 'chip class-chip' + (ui.label === UNKNOWN ? ' on' : ''), onclick: () => { ui.label = UNKNOWN; if (ui.split === 'train') ui.split = 'validation'; render(); } }, glyph('unknown', 18), t('unknown_pose')),
      h('button', { class: 'chip add', onclick: () => gestureDialog(null, (id) => { ui.label = id; ui.split = 'train'; render(); }) }, '+ ' + t('add_gesture')));
    const cls = classById(ui.label);
    const poseText = ui.label === UNKNOWN ? t('unknown_hint') : cls?.builtin ? t(POSE_KEY[cls.id]) : t('coach_own_pose');
    const rej = Object.entries(rejected).filter(([, n]) => n > 0).map(([k, n]) => `${t(k)} ${n}`).join(' · ');
    return h('section', { class: 'card' },
      h('div', { class: 'label-sm' }, t('choose_class')), chips,
      h('p', { class: 'pose-hint' }, poseText),
      ui.split !== 'train' ? h('p', { class: 'small' }, `${t('split')}: ${t('split_' + ui.split)}`) : null,
      h('div', { class: 'row gap8' },
        h('button', { class: 'btn-primary grow', id: 'collect-btn', onclick: onCollect, disabled: ui.split === 'train' && ui.label === UNKNOWN }, icon('lab', 20), t('collect')),
        h('button', { class: 'btn-secondary', onclick: undo, disabled: !lastSaved }, t('undo_last'))),
      rej ? h('p', { class: 'dim small' }, `${t('rejected_trials')}: ${rej}`) : null);
  }

  // Vai trò, khoảng cách, phiên và tham số mô hình: chỉ cần khi làm thí nghiệm cho báo cáo.
  function advancedPanel() {
    const d = h('details', { class: 'card adv', open: advancedOpen || ui.split !== 'train', ontoggle: () => { advancedOpen = d.open; } },
      h('summary', null, t('advanced')),
      h('div', { class: 'row wrap gap12' },
        h('div', null, h('div', { class: 'label-sm' }, t('split')), segmented([
          { value: 'train', label: t('split_train') }, { value: 'validation', label: t('split_validation') }, { value: 'test', label: t('split_test') },
        ], ui.split, (v) => { ui.split = v; if (v === 'train' && ui.label === UNKNOWN) ui.label = state.classes[0]?.id ?? UNKNOWN; render(); }, t('split'))),
        h('div', null, h('div', { class: 'label-sm' }, t('distance')), segmented([{ value: 'near', label: t('near') }, { value: 'far', label: t('far') }], ui.distance, (v) => { ui.distance = v; }, t('distance')))),
      h('div', { class: 'row gap8 session-row' },
        h('span', { class: 'mono dim' }, `${t('session')} ${state.settings.currentSession} · ${state.settings.participant}`),
        h('button', { class: 'chip small', onclick: async () => { await newSession(); render(); toast(state.settings.currentSession); } }, t('new_session'))),
      countTable(), modelPanel()) as HTMLDetailsElement;
    return d;
  }

  function countTable() {
    const rows = [...state.classes.map((c) => c.id), UNKNOWN];
    const n = (lbl: string, sp: Split) => state.trials.filter((x) => x.label === lbl && x.split === sp).length;
    return h('table', { class: 'counts mono' },
      h('thead', null, h('tr', null, h('th', null, ''), h('th', null, t('split_train')), h('th', null, t('split_validation')), h('th', null, t('split_test')))),
      h('tbody', null, ...rows.map((r) => h('tr', { class: r === ui.label ? 'on' : '' },
        h('th', null, r === UNKNOWN ? t('unknown_pose') : className(r)), h('td', null, String(n(r, 'train'))), h('td', null, String(n(r, 'validation'))), h('td', null, String(n(r, 'test')))))));
  }

  function onCollect() {
    if (camera.state !== 'on' || tracker.state !== 'ready') { toast(t('cam_off')); return; }
    if (!released) { toast(t('lower_hand')); hint = 'lower_hand'; return; }
    cap = 'arming';
    armStart = performance.now();
    wristHist = [];
    frames = []; palmFracs = [];
    hint = 'hold_pose';
  }

  function failCapture(reason: string) {
    rejected[reason] = (rejected[reason] ?? 0) + 1;
    cap = 'idle';
    hint = reason;
    toast(t(reason));
    if (!test) render();
  }

  function onFrame(r: FrameResult) {
    lastFrame = r;
    if (r.hands === 0) {
      if (absentSince == null) absentSince = r.t;
      if (r.t - absentSince > 300) { released = true; if (hint === 'lower_hand') hint = ''; }
    } else absentSince = null;

    if (cap === 'arming') {
      if (r.issue === 'multi') return failCapture('one_hand');
      if (r.t - armStart > Math.max(3000, 10 * tracker.interval())) return failCapture(r.hands ? (r.issue === 'tooFar' ? 'too_far' : 'hold_pose') : 'show_hand');
      if (r.issue === 'ok' && r.lms) {
        wristHist.push([r.lms[0].x, r.lms[0].y]);
        if (wristHist.length > 3) wristHist.shift();
        const stable = wristHist.length === 3 && Math.hypot(wristHist[2][0] - wristHist[0][0], wristHist[2][1] - wristHist[0][1]) < 0.04; // đặc trưng tính theo cổ tay nên máy cầm tay rung nhẹ không ảnh hưởng
        if (stable) { cap = 'collecting'; capStart = r.t; }
      }
    } else if (cap === 'collecting') {
      if (r.hands === 0) return failCapture('show_hand'); // tay ra khỏi khung: hủy lượt dở
      if (r.issue === 'multi') return failCapture('one_hand');
      if (r.issue === 'ok' && r.raw) { frames.push(r.raw); palmFracs.push(r.palmFrac); }
      const el = r.t - capStart;
      if (el >= 500 && frames.length >= 5) finishCapture(r, el);
      else if (el >= Math.max(1500, 8 * tracker.interval())) failCapture(r.issue === 'tooFar' ? 'too_far' : r.issue === 'edge' ? 'at_edge' : 'hold_pose');
    }
  }

  async function finishCapture(r: FrameResult, durationMs: number) {
    cap = 'idle';
    released = false;
    const raw = componentMedian(frames);
    const pf = componentMedian(palmFracs.map((x) => [x]))[0];
    const label = currentLabel();
    const tr: Trial = {
      id: uid('tr'), createdAt: Date.now(), session: state.settings.currentSession, split: currentSplit(), label,
      participant: state.settings.participant, hand: r.handedness, facing: camera.facing, distance: ui.distance, lighting: 'normal',
      raw, validFrames: frames.length, durationMs: Math.round(durationMs), palmFrac: pf, srcW: r.srcW, srcH: r.srcH,
      detector: DETECTOR, build: BUILD, source: test ? 'test' : 'lab',
    };
    if (test) {
      const cm = activeModel()!;
      const p = predictWith(cm, raw);
      tr.evalId = test.rec.id;
      test.rec.entries.push({
        trialId: tr.id, trueLabel: label, predicted: p && p.status === 'accepted' ? p.label : null, reason: p ? p.reason : 'invalid',
        votes: p?.votes ?? 0, k: cm.m.k, meanDist: p?.meanDist ?? null,
      });
      test.i++;
      if (test.i >= test.plan.length) test.rec.finishedAt = Date.now();
      await addTrial(tr);
      await saveEval(test.rec);
      if (test.rec.finishedAt) { toast(t('test_done')); const id = cm.m.id; test = null; go('analytics', 'model=' + id); return; }
    } else {
      await addTrial(tr);
      lastSaved = tr.id;
    }
    hint = 'lower_hand';
    announce(t('saved_trial'));
    const like = test ? undefined : trainingIssues().odd.get(tr.id);
    toast(like ? t('trial_odd', { a: className(like), b: className(label) }) : t('saved_trial'), like ? 4500 : 2200);
    render();
  }

  async function undo() {
    if (!lastSaved) return;
    await deleteTrial(lastSaved);
    lastSaved = null;
    render();
  }

  // ───────── mô hình ─────────
  function modelPanel() {
    const counts = trainCounts();
    const am = activeModel();
    const kOpts = [3, 5, 7];
    const usable = [...counts.entries()].filter(([, n]) => n >= ui.k).length;
    const reason = usable < 2 ? (counts.size < 2 ? t('need_classes') : t('need_more', { n: ui.k })) : '';
    const fSel = h('select', { class: 'select', 'aria-label': t('feature_label'), onchange: (e: Event) => { ui.feature = (e.target as HTMLSelectElement).value as FeatureId; } },
      ...FEATURES.map((f) => h('option', { value: f, selected: f === ui.feature }, f)));
    const kSel = h('select', { class: 'select', 'aria-label': t('k_label'), onchange: (e: Event) => { ui.k = +(e.target as HTMLSelectElement).value; render(); } },
      ...kOpts.map((k) => h('option', { value: String(k), selected: k === ui.k }, `k=${k}`)));
    const dSel = h('select', { class: 'select', 'aria-label': t('dist_mult'), onchange: (e: Event) => { const v = (e.target as HTMLSelectElement).value; ui.distMult = v === 'off' ? null : +v; } },
      ...['off', '0.75', '1', '1.25', '1.5', '2'].map((v) => h('option', { value: v, selected: (ui.distMult == null ? 'off' : String(ui.distMult)) === v }, v === 'off' ? t('off') : '×' + v)));
    const result = h('div', { class: 'model-result' });
    const update = async () => {
      const r = buildVersion({ feature: ui.feature, k: ui.k, distMult: ui.distMult });
      if (!r.ok) { toast(t(r.reason, { n: ui.k })); return; }
      await commitVersion(r.m);
      toast(t('model_saved', { v: r.m.name }));
      render();
      const res = panel.querySelector('.model-result');
      res?.replaceChildren(
        h('p', null, `${r.m.name} · ${r.m.feature} · k=${r.m.k} · ${r.m.classes.map((c) => className(c)).join(', ')}`),
        h('p', { class: r.m.calib.status === 'calibrated' ? 'ok' : 'warn' }, `${t('calib_status')}: ${r.m.calib.status === 'calibrated' ? t('calibrated') : t('uncalibrated')}`),
        h('p', { class: 'badge-inline' }, t('not_tested')));
    };
    return h('div', { class: 'adv-model' },
      h('div', { class: 'row space' }, h('strong', null, t('update_model')), h('span', { class: 'mono dim' }, am ? `${t('active')}: ${am.m.name}` : t('none'))),
      h('div', { class: 'row gap8 wrap' }, fSel, kSel, dSel),
      h('p', { class: 'dim small' }, [...counts.entries()].map(([c, n]) => t('trials_of', { c: className(c), n })).join(' · ') || t('first_hint')),
      reason ? h('p', { class: 'warn small' }, reason) : null,
      h('div', { class: 'row gap8' },
        h('button', { class: 'btn-primary grow', onclick: update, disabled: !!reason }, t('update_model')),
        am?.m.parent ? h('button', { class: 'btn-secondary', onclick: async () => { await setActive(am.m.parent!); render(); toast(t('active') + ': ' + (state.models.find((m) => m.id === am.m.parent)?.name ?? '')); } }, t('back_to_original')) : null),
      result);
  }

  // ───────── kiểm thử độc lập ─────────
  function startTest(perClass = 5, unknown = 5) {
    const cm = activeModel();
    if (!cm) { toast(t('no_model')); return; }
    const plan = shuffle([...cm.m.classes.flatMap((c) => Array(perClass).fill(c)), ...Array(unknown).fill(UNKNOWN)]);
    test = {
      rec: { id: uid('ev'), modelId: cm.m.id, createdAt: Date.now(), finishedAt: null, device: navigator.userAgent, build: BUILD, plan: { perClass, unknown }, entries: [] },
      plan, i: 0,
    };
  }

  function testPanel() {
    const tt = test!;
    const lbl = tt.plan[tt.i];
    const c = classById(lbl);
    return h('section', { class: 'card test-card' },
      h('div', { class: 'row space' }, h('strong', null, t('test_running')), h('span', { class: 'mono' }, t('test_progress', { i: tt.i + 1, n: tt.plan.length }))),
      h('p', { class: 'dim' }, `${activeModel()?.m.name} · ${t('test_prompt')}`),
      h('div', { class: 'test-target' }, glyph(c?.effect ?? 'unknown', 40), h('span', null, lbl === UNKNOWN ? t('unknown_pose') : className(lbl))),
      h('p', { class: 'pose-hint' }, lbl === UNKNOWN ? t('unknown_hint') : c?.builtin ? t(POSE_KEY[c.id]) : ''),
      h('div', { class: 'row gap8' },
        h('div', null, h('div', { class: 'label-sm' }, t('distance')), segmented([{ value: 'near', label: t('near') }, { value: 'far', label: t('far') }], ui.distance, (v) => { ui.distance = v; }))),
      h('div', { class: 'row gap8' },
        h('button', { class: 'btn-primary grow', onclick: onCollect }, icon('lab', 20), t('collect')),
        h('button', { class: 'btn-secondary', onclick: async () => { tt.rec.finishedAt = Date.now(); await saveEval(tt.rec); const id = tt.rec.modelId; test = null; go('analytics', 'model=' + id); } }, t('finish_early'))));
  }

  // ───────── vòng vẽ lớp phủ ─────────
  let raf = 0;
  const loop = () => {
    raf = requestAnimationFrame(loop);
    const { w, h: hh } = stage.size();
    const ctx = fitCanvas(stage.overlay, w, hh);
    ctx.clearRect(0, 0, w, hh);
    const cover = stageCover(camera.video, w, hh);
    const r = lastFrame;
    const now = performance.now();
    const fresh = tracker.isFresh(r, now);
    if (now - diagT > 300) {
      diagT = now;
      const on = camera.state === 'on' && tracker.state === 'ready';
      diag.hidden = !on;
      shutter.hidden = !on;
      shutter.disabled = cap !== 'idle';
      const lbl = currentLabel(), sp = currentSplit();
      const txt = test ? t('collect') : `${t('collect')} · ${state.trials.filter((x) => x.label === lbl && x.split === sp).length}`;
      if (shutter.textContent !== txt) shutter.textContent = txt;
      if (on) diag.textContent = tracker.lastError ? `⚠ ${tracker.lastError}` : `${tracker.delegate} · ${fresh ? Math.round(tracker.detectHz() ?? 0) : 0} Hz · ${Math.round(r?.inferMs ?? 0)} ms · ${t('hand')} ${fresh ? r!.hands : '–'}`;
    }
    if (cover && fresh && r!.lms) drawHand(ctx, r!.lms, cover, camera.mirrored, cap === 'collecting' ? '#46EAB0' : '#52E5FF');
    // hướng dẫn
    let g = '';
    if (camera.state === 'on' && tracker.state === 'ready') {
      if (cap === 'arming') g = t('hold_pose');
      else if (cap === 'collecting') g = t('collecting');
      else if (!fresh) g = t('detecting');
      else if (r!.hands === 0) g = released ? (test ? `${t('test_prompt')} ${currentLabel() === UNKNOWN ? t('unknown_pose') : className(currentLabel())}` : t('show_hand')) : t('show_hand');
      else if (r!.issue === 'multi') g = t('one_hand');
      else if (r!.issue === 'tooFar') g = t('too_far');
      else if (r!.issue === 'edge') g = t('at_edge');
      else if (!released) g = t('lower_hand');
      else g = hint === 'lower_hand' ? t('lower_hand') : `${currentLabel() === UNKNOWN ? t('unknown_pose') : className(currentLabel())} · ${t('collect')}`;
    }
    if (guide.textContent !== g) guide.textContent = g;
    const prog = cap === 'collecting' && r ? Math.min(1, (r.t - capStart) / 500) : 0;
    capRing.style.setProperty('--p', String(prog));
    capRing.hidden = cap !== 'collecting';
  };
  raf = requestAnimationFrame(loop);

  const unsub = () => {};
  return () => {
    cancelAnimationFrame(raf);
    unsub();
    if (test && test.rec.entries.length) { test.rec.finishedAt = Date.now(); saveEval(test.rec); }
    stage.destroy();
    notify();
  };
}

export { shuffle };
