import * as THREE from 'three';
import { t } from '../i18n';
import { camera } from '../camera';
import { tracker, FrameResult } from '../tracker';
import { SpellController } from '../control';
import { computeAnchors, Anchors } from '../project';
import { componentMedian } from '../ml/features';
import type { Prediction } from '../ml/knn';
import { state, activeModel, predictWith, classById, className, saveSettings, savePerf, EFFECT_COLOR, modelStale, buildVersion, commitVersion, uid, evalsFor } from '../store';
import { median, percentile } from '../ml/metrics';
import { VFX, EffectBinding } from '../vfx/scene';
import { Sfx } from '../vfx/sound';
import { h, icon, toast, announce, drawHand, fitCanvas, stageCover, fmtNum } from './dom';
import { createStage } from './stage';
import { go } from './shell';

const SPELL_KEY: Record<string, string> = { solaris: 'spell_solaris', abyss: 'spell_abyss', glacia: 'spell_glacia', voltaris: 'spell_voltaris' };

export function mountStudio(root: HTMLElement) {
  const s = state.settings;
  const cm = activeModel();
  if (!cm) {
    root.append(h('div', { class: 'screen' },
      h('header', { class: 'topbar' }, h('a', { href: '#/home', class: 'icon-btn', 'aria-label': t('back') }, icon('back')), h('h1', { class: 'topbar-title' }, t('nav_studio')), h('span', { class: 'icon-btn ghost' })),
      h('main', { class: 'page' }, h('section', { class: 'card' }, h('p', null, t('no_model')), h('p', { class: 'dim small' }, t('first_hint')),
        h('button', { class: 'btn-primary', onclick: () => go('lab') }, icon('lab', 20), t('cta_first'))))));
    return () => {};
  }
  const ctl = new SpellController({ graceEnabled: s.grace });
  let aiVision = false;
  let cinema = false;
  let lastFrame: FrameResult | null = null;
  let lastPred: Prediction | null = null;
  let anchors: Anchors | null = null;
  let hintKey = 'show_hand';
  const win: { t: number; raw: number[] }[] = [];
  let handAppearT: number | null = null;
  const activationMs: number[] = [];
  let activations = 0, switches = 0, cuts = 0;
  const startedAt = performance.now();
  tracker.resetStats();

  // ── giao diện
  const spellName = h('div', { class: 'spell-name' });
  const spellSub = h('div', { class: 'spell-sub' });
  const stateLine = h('div', { class: 'state-line', 'aria-live': 'off' });
  const badge = h('span', { class: 'badge' });
  const band = h('div', { class: 'studio-band' }, h('div', { class: 'band-row' }, h('div', null, spellName, spellSub), badge), stateLine);
  const aiPanel = h('div', { class: 'ai-panel', hidden: true });
  const debug = h('div', { class: 'debug mono', hidden: !s.debug });
  const btnAI = h('button', { class: 'pill', 'aria-pressed': 'false', onclick: () => { aiVision = !aiVision; btnAI.setAttribute('aria-pressed', String(aiVision)); btnAI.classList.toggle('on', aiVision); aiPanel.hidden = !aiVision; } }, icon('eye', 18), t('ai_vision'));
  const btnCinema = h('button', { class: 'icon-btn glass', 'aria-label': t('cinema'), onclick: () => setCinema(true) }, icon('film'));
  const btnSound = h('button', { class: 'icon-btn glass', 'aria-label': t('sound'), 'aria-pressed': String(s.sound), onclick: () => {
    s.sound = !s.sound; sfx.enabled = s.sound; saveSettings();
    btnSound.setAttribute('aria-pressed', String(s.sound)); btnSound.replaceChildren(icon(s.sound ? 'sound' : 'mute'));
  } }, icon(s.sound ? 'sound' : 'mute'));
  const exitCinema = h('button', { class: 'icon-btn glass cinema-exit', 'aria-label': t('cinema'), onclick: () => setCinema(false) }, icon('back'));
  const topRow = h('div', { class: 'studio-top' },
    h('a', { href: '#/home', class: 'icon-btn glass', 'aria-label': t('back') }, icon('back')),
    h('div', { class: 'row gap8' }, btnSound, btnCinema));

  let vfx: VFX | null = null;
  const sfx = new Sfx();
  sfx.enabled = s.sound;
  const stage = createStage({ className: 'studio-stage', onFrame, onCamera: () => resetLive() });
  topRow.lastElementChild!.append(stage.switchBtn);
  const screen = h('div', { class: 'screen studio' }, stage.el, topRow, h('div', { class: 'studio-bottom' }, h('div', { class: 'row center' }, btnAI), aiPanel, band), exitCinema, debug);
  root.append(screen);


  // Tập mẫu đã đổi hoặc mô hình tạo bằng cách học cũ: mời cập nhật ngay tại đây.
  if (modelStale()) {
    const bar = h('div', { class: 'stale-bar' }, h('span', null, t('stale')), h('button', { class: 'chip small on', onclick: async () => {
      const r = buildVersion({ feature: 'F3', k: 3, distMult: 1 });
      if (!r.ok) { toast(t(r.reason, { n: 3 })); return; }
      await commitVersion(r.m);
      toast(t('model_saved', { v: r.m.name }));
      window.dispatchEvent(new Event('aether:rerender'));
    } }, t('update_model')));
    screen.append(bar);
  }

  // ── 3D
  const makeVfx = () => {
    try {
      vfx = new VFX(stage.layer, s.quality, s.reduceMotion);
      vfx.onCue = (q, e) => {
        sfx.cue(q, e);
        if (navigator.vibrate && !s.reduceMotion) { if (q === 'charged') navigator.vibrate([15, 40, 25]); else if (q === 'boom') navigator.vibrate([90, 40, 60]); }
      };
      vfx.onLost = () => { toast(t('webgl_off')); };
      vfx.onAutoDown = (q) => { toast(t('auto_down') + ' · ' + t('quality_' + q)); };
      resize();
    } catch { vfx = null; toast(t('webgl_off')); }
  };
  const resize = () => { const { w, h: hh } = stage.size(); vfx?.resize(w, hh); vfx?.clear(); };
  window.addEventListener('resize', resize);
  makeVfx();

  function setCinema(on: boolean) { cinema = on; screen.classList.toggle('cinema', on); }

  function resetLive() {
    ctl.reset(); win.length = 0; lastPred = null; anchors = null; handAppearT = null; vfx?.clear();
  }

  const bind = (label: string): EffectBinding | null => {
    const c = classById(label);
    if (!c) return null;
    return { effect: c.effect, tint: new THREE.Color(c.color), tintMix: c.builtin || c.color.toLowerCase() === EFFECT_COLOR[c.effect] ? 0 : 0.6 };
  };

  // ── mỗi khung nhận diện
  function onFrame(r: FrameResult) {
    lastFrame = r;
    ctl.interval = tracker.interval();
    const st = stage.size();
    const cover = stageCover(camera.video, st.w, st.h);
    let ev: ReturnType<SpellController['update']> = [];
    if (r.hands === 0) {
      win.length = 0; lastPred = null; anchors = null; handAppearT = null; hintKey = 'show_hand';
      ev = ctl.update(r.done, { hand: false, label: null });
    } else {
      if (handAppearT == null) handAppearT = r.t;
      if (r.lms && cover) anchors = computeAnchors(r.lms, cover, camera.mirrored);
      if (r.issue === 'multi') { hintKey = 'one_hand'; lastPred = null; ev = ctl.update(r.done, { hand: true, multi: true, label: null }); }
      else if (r.issue !== 'ok' || !r.raw) {
        hintKey = r.issue === 'tooFar' ? 'too_far' : r.issue === 'edge' ? 'at_edge' : 'show_hand';
        lastPred = null;
        ev = ctl.update(r.done, { hand: true, label: null });
      } else if (!cm) {
        hintKey = 'no_model';
      } else {
        // cửa sổ ngắn gồm các khung gần nhất để giảm rung
        win.push({ t: r.t, raw: r.raw });
        while (win.length > 3 || (win.length && r.t - win[0].t > 160)) win.shift();
        const q = componentMedian(win.map((x) => x.raw));
        const p = predictWith(cm, q);
        lastPred = p;
        const label = p && p.status === 'accepted' ? p.label : null;
        hintKey = label ? 'hold_pose' : p?.reason === 'distance' ? 'too_far_samples' : p?.reason === 'tie' ? 'tie' : 'too_few_votes';
        ev = ctl.update(r.done, { hand: true, label });
      }
    }
    handleEvents(ev);
  }

  function handleEvents(ev: ReturnType<SpellController['update']>) {
    for (const e of ev) {
      if (e.type === 'activate' || e.type === 'switch') {
        if (e.type === 'activate') activations++; else switches++;
        if (handAppearT != null && e.type === 'activate') activationMs.push(e.t - handAppearT);
        const lbl = e.type === 'activate' ? e.label : e.to;
        announce(className(lbl));
        if (navigator.vibrate && !s.reduceMotion) navigator.vibrate(12);
      } else if (e.type === 'cut') cuts++;
    }
  }

  // ── vòng vẽ duy nhất
  let raf = 0;
  let last = performance.now();
  let hudT = 0;
  const loop = (now: number) => {
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    handleEvents(ctl.tick(now));
    const view = ctl.view(now);
    if (vfx && !vfx.lost) {
      const st = stage.size();
      vfx.setCamera(camera.state === 'on' ? camera.video : null, stageCover(camera.video, st.w, st.h), camera.mirrored);
      vfx.update(now, dt, { view, bind, anchors: view.active ? anchors : null }); vfx.render();
      const he = view.active && view.emitting ? classById(view.active)?.effect ?? null : null;
      sfx.hold(he, vfx.charge);
    }
    drawOverlay(view, now);
    if (now - hudT > 120) { hudT = now; updateHud(view); }
  };
  raf = requestAnimationFrame(loop);

  function drawOverlay(view: ReturnType<SpellController['view']>, now: number) {
    const { w, h: hh } = stage.size();
    const ctx = fitCanvas(stage.overlay, w, hh);
    ctx.clearRect(0, 0, w, hh);
    const cover = stageCover(camera.video, w, hh);
    if (!cover || !lastFrame || !tracker.isFresh(lastFrame, now)) return;
    if (aiVision && lastFrame.lms) drawHand(ctx, lastFrame.lms, cover, camera.mirrored);
    if (!anchors || cinema) return;
    const { center, W } = anchors;
    const R = W * 0.95;
    ctx.lineWidth = 3;
    const ch = vfx && view.emitting ? vfx.charge : 0;
    if (ch > 0.03 && view.active) { // 21 chấm quanh tay sáng dần theo mức nạp
      const full = ch >= 1, r21 = Math.min(W * 1.5, Math.min(w, hh) * 0.46);
      ctx.setLineDash([]);
      for (let i = 0; i < 21; i++) {
        const on = i / 21 < ch, an = -Math.PI / 2 + (i / 21) * Math.PI * 2 + (s.reduceMotion ? 0 : now / 2600);
        ctx.globalAlpha = on ? 1 : 0.25;
        ctx.fillStyle = on ? '#FFFFFF' : '#F1F4FF';
        ctx.beginPath(); ctx.arc(center.x + Math.cos(an) * r21, center.y + Math.sin(an) * r21, full ? 3.2 + Math.sin(now / 90 + i) * 0.9 : on ? 2.8 : 1.8, 0, Math.PI * 2); ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    if (view.pendingLabel && view.pendingLabel !== view.active) {
      ctx.strokeStyle = '#965FFF';
      ctx.setLineDash([]);
      ctx.beginPath(); ctx.arc(center.x, center.y, R, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * view.pendingProgress); ctx.stroke();
    } else if (view.rejecting && !view.emitting) {
      ctx.strokeStyle = 'rgba(241,244,255,0.75)';
      ctx.setLineDash([6, 8]);
      ctx.beginPath(); ctx.arc(center.x, center.y, R, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.font = '600 14px system-ui, sans-serif'; ctx.textAlign = 'center';
      ctx.fillStyle = 'rgba(5,7,17,0.7)';
      const txt = t('unrecognized');
      const tw = ctx.measureText(txt).width + 16;
      ctx.fillRect(center.x - tw / 2, center.y + R + 8, tw, 24);
      ctx.fillStyle = '#F1F4FF';
      ctx.fillText(txt, center.x, center.y + R + 25);
    }
  }

  function updateHud(view: ReturnType<SpellController['view']>) {
    // dải tên phép
    const act = view.active && view.emitting ? view.active : null;
    const c = act ? classById(act) : null;
    spellName.textContent = c ? c.name.toUpperCase() : '—';
    spellSub.textContent = c ? (c.builtin ? t(SPELL_KEY[c.id]) : t('spell_' + c.effect)) : '';
    const hk = camera.state !== 'on' ? 'cam_off' : (!lastFrame || lastFrame.hands === 0) ? 'show_hand' : hintKey;
    stateLine.textContent = act && hk === 'hold_pose' ? (vfx && vfx.charge >= 1 ? '✦ ' + t('release_tip') : t('charging', { n: Math.round((vfx?.charge ?? 0) * 100) })) : vfx && vfx.phase !== 'idle' && vfx.phase !== 'hold' ? '✦✦✦' : t(hk);
    stateLine.classList.toggle('full', !!act && !!vfx && vfx.charge >= 1);
    if (cm) {
      const tested = evalsFor(cm.m.id).length > 0;
      badge.textContent = `${cm.m.name} · ${cm.m.calib.status === 'calibrated' ? (tested ? '' : t('not_tested')) : t('uncalibrated')}`.replace(/ · $/, '');
    } else badge.textContent = t('none');
    // AI 視覺
    if (aiVision && cm) {
      const p = lastPred;
      const rows = (p?.voteTable ?? []).slice(0, 3).map(([lbl, n]) => h('div', { class: 'vote-row' },
        h('span', { class: 'vote-name' }, className(lbl)),
        h('span', { class: 'vote-bar' }, h('i', { style: { width: `${(n / cm.m.k) * 100}%` } })),
        h('span', { class: 'mono' }, `${n}/${cm.m.k}`)));
      const instant = p ? (p.status === 'accepted' ? className(p.label!) : `${t('unrecognized')} · ${p.reason === 'distance' ? t('too_far_samples') : p.reason === 'tie' ? t('tie') : t('too_few_votes')}`) : '—';
      aiPanel.replaceChildren(
        h('div', { class: 'ai-head mono' }, `${cm.m.name} · ${cm.m.feature} · k=${cm.m.k} · ≥${cm.m.minVotes}`),
        h('div', { class: 'ai-grid' },
          h('span', { class: 'dim' }, t('instant')), h('span', null, instant),
          h('span', { class: 'dim' }, t('stable')), h('span', null, act ? className(act) : '—'),
          h('span', { class: 'dim' }, t('votes')), h('span', { class: 'mono' }, p?.top ? `${p.votes}/${cm.m.k} (${className(p.top)})` : '—'),
          h('span', { class: 'dim' }, 'dist'), h('span', { class: 'mono' }, `${fmtNum(p?.meanDist, 2)} / ${p?.maxDist != null ? fmtNum(p.maxDist, 2) : cm.m.maxDist != null ? '—' : t('uncalibrated')}`),
          h('span', { class: 'dim' }, t('infer_ms')), h('span', { class: 'mono' }, `${fmtNum(lastFrame?.inferMs, 1)} ms · ${fmtNum(tracker.detectHz(), 0)} Hz`),
        ),
        ...rows);
    }
    if (s.debug) {
      debug.hidden = false;
      debug.textContent = `FPS ${fmtNum(vfx?.fps(), 0)} · det ${fmtNum(tracker.detectHz(), 0)}Hz · inf p50 ${fmtNum(median(tracker.inferMs), 1)} p95 ${fmtNum(percentile(tracker.inferMs, 0.95), 1)}ms · ${tracker.delegate}/${tracker.modelSource} · q=${vfx?.quality ?? 'none'} · act ${activations} sw ${switches} cut ${cuts} · grace ${s.grace ? 'on' : 'off'}`;
    }
  }

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
    const dur = (performance.now() - startedAt) / 1000;
    if (dur > 10 && tracker.inferMs.length > 20) {
      savePerf({
        id: uid('perf'), at: Date.now(), quality: vfx?.quality ?? s.quality, delegate: tracker.delegate,
        renderFps: vfx?.fps() ?? null, detectHz: tracker.detectHz(), inferP50: median(tracker.inferMs), inferP95: percentile(tracker.inferMs, 0.95),
        activationMs: activationMs.slice(-50), durationS: Math.round(dur), ua: navigator.userAgent,
      });
    }
    sfx.dispose();
    vfx?.dispose();
    stage.destroy();
  };
}
