import { t, LANGS, LANG_NAME, setLang } from '../i18n';
import { FEATURES, FeatureId } from '../ml/features';
import { REJECT } from '../ml/metrics';
import {
  state, UNKNOWN, className, activeModel, setActive, evalsFor, evalMetrics, offlineExperiment, exportJSON, importJSON, exportTrialsCSV,
  exportEvalCSV, saveSettings, deleteAll, BUILD, Quality, Split, ModelVersion,
} from '../store';
import { tracker } from '../tracker';
import { h, icon, toast, download, fmtPct, fmtNum, glyph, segmented } from './dom';
import { navBar, topBar, go } from './shell';
import { deleteGestureDialog, gestureDialog } from './manage';

const SPELL_KEY: Record<string, string> = { solaris: 'spell_solaris', abyss: 'spell_abyss', glacia: 'spell_glacia', voltaris: 'spell_voltaris' };
const POSE_KEY: Record<string, string> = { solaris: 'pose_solaris', abyss: 'pose_abyss', glacia: 'pose_glacia', voltaris: 'pose_voltaris' };

// ───────── 魔法圖鑑 ─────────
export function mountGrimoire(root: HTMLElement) {
  const am = activeModel();
  const rerender = () => window.dispatchEvent(new Event('aether:rerender'));
  const n = (id: string) => state.trials.filter((x) => x.label === id && x.split === 'train').length;
  const cards = state.classes.map((c) => h('article', { class: 'spell-card', style: { '--c': c.color } },
    h('div', { class: 'spell-sigil' }, glyph(c.effect, 34)),
    h('div', { class: 'spell-body' },
      h('h3', null, c.name, h('span', { class: 'zh' }, c.builtin ? ' · ' + t(SPELL_KEY[c.id]) : '')),
      h('p', { class: 'dim' }, c.builtin ? t(POSE_KEY[c.id]) : c.pose ? t('pose_' + c.pose) : `${t('effect_template')}: ${t('spell_' + c.effect)}`),
      h('p', { class: 'mono small' }, t('samples_n', { n: n(c.id) }) + (am ? (am.m.classes.includes(c.id) ? ` · ${am.m.name}` : ` · ${t('not_tested')}`) : '')),
      h('div', { class: 'row gap8' },
        h('button', { class: 'btn-secondary small', onclick: () => go(am && am.m.classes.includes(c.id) ? 'studio' : 'lab') }, t('try_spell')),
        h('button', { class: 'btn-secondary small', onclick: () => go('lab', 'manage=' + encodeURIComponent(c.id)) }, t('manage_short')),
        h('button', { class: 'btn-ghost small', onclick: () => deleteGestureDialog(c, rerender) }, t('delete'))))));
  root.append(h('div', { class: 'screen' }, topBar(t('nav_grimoire')),
    h('main', { class: 'page' }, ...cards, h('button', { class: 'btn-secondary', onclick: () => gestureDialog(null, (id) => go('lab', 'manage=' + id)) }, '+ ' + t('add_gesture'))),
    navBar('grimoire')));
  return () => {};
}

// ───────── 模型分析 ─────────
function confusionTable(m: ReturnType<typeof evalMetrics>) {
  const colName = (c: string) => (c === REJECT ? t('reject_col') : className(c, true));
  return h('div', { class: 'table-wrap' }, h('table', { class: 'confusion mono' },
    h('thead', null, h('tr', null, h('th', { class: 'corner' }, `${t('true_label')}＼${t('predicted')}`), ...m.cols.map((c) => h('th', null, colName(c))))),
    h('tbody', null, ...m.rows.map((r, i) => h('tr', null,
      h('th', null, r === UNKNOWN ? t('unknown_pose') : className(r)),
      ...m.matrix[i].map((v, j) => {
        const diag = m.cols[j] === r;
        return h('td', {
          class: (diag ? 'diag' : v > 0 ? 'off' : '') + (v === 0 ? ' zero' : ''), tabindex: '0',
          onclick: () => toast(`${t('true_label')} ${r === UNKNOWN ? t('unknown_pose') : className(r)} → ${colName(m.cols[j])}: ${v}`),
        }, String(v));
      }))))));
}

function metricTiles(m: ReturnType<typeof evalMetrics>) {
  const tile = (label: string, val: string, sub: string) => h('div', { class: 'tile' }, h('div', { class: 'tile-label' }, label), h('div', { class: 'tile-val mono' }, val), h('div', { class: 'tile-sub mono' }, sub));
  return h('div', { class: 'tiles' },
    tile(t('accuracy'), fmtPct(m.accuracy), `${m.correct}/${m.knownN}`),
    tile(t('macro_f1'), fmtPct(m.macroF1), `${m.classesWithData}/${m.classes.length}${m.partial ? ' ⚠' : ''}`),
    tile(t('unknown_accept'), fmtPct(m.unknownAcceptRate), `${m.unknownAccepted}/${m.unknownN}`),
    tile(t('known_reject'), fmtPct(m.knownRejectRate), `${m.knownRejected}/${m.knownN}`));
}

const exp = { split: 'validation' as Split, distMult: 1 as number | null };

export function mountAnalytics(root: HTMLElement, params: URLSearchParams) {
  const am = activeModel();
  let selId = params.get('model') ?? am?.m.id ?? state.models.at(-1)?.id ?? null;
  const main = h('main', { class: 'page' });
  root.append(h('div', { class: 'screen' }, topBar(t('analytics_title')), main, navBar('analytics')));

  const render = () => {
    main.replaceChildren();
    const m = state.models.find((x) => x.id === selId) ?? null;
    if (!m) {
      main.append(h('section', { class: 'card' }, h('p', null, t('no_model')), h('button', { class: 'btn-primary', onclick: () => go('lab') }, t('cta_first'))));
    } else {
      main.append(modelCard(m), evalCard(m));
    }
    main.append(experimentCard(), versionCard(), perfCard(), dataCard());
  };

  const modelCard = (m: ModelVersion) => {
    const sel = h('select', { class: 'select', 'aria-label': t('version'), onchange: (e: Event) => { selId = (e.target as HTMLSelectElement).value; render(); } },
      ...[...state.models].reverse().map((x) => h('option', { value: x.id, selected: x.id === m.id }, `${x.name}${x.id === state.settings.activeModelId ? ' ●' : ''} · ${new Date(x.createdAt).toLocaleString()}`)));
    const isActive = m.id === state.settings.activeModelId;
    return h('section', { class: 'card' },
      h('div', { class: 'row space' }, sel, isActive ? h('span', { class: 'badge ok' }, t('active')) : h('button', { class: 'btn-secondary small', onclick: async () => { await setActive(m.id); toast(t('active') + ': ' + m.name); render(); } }, t('set_active'))),
      h('div', { class: 'kv mono' },
        h('span', null, t('feature_label')), h('span', null, `${m.feature} · k=${m.k} · ≥${m.minVotes} (${Math.round(m.voteRatio * 100)}%)`),
        h('span', null, t('stat_classes')), h('span', null, m.classes.map((c) => `${className(c)}(${m.samples.filter((s) => s.label === c).length})`).join(' ')),
        h('span', null, t('calib_status')), h('span', null, m.calib.status === 'calibrated' ? `${t('calibrated')} · spread=${fmtNum(m.calib.p95, 2)} · gap=${fmtNum(m.calib.floor, 2)} · n=${m.calib.n}` : `${t('uncalibrated')} (${m.calib.why ?? ''})`),
        h('span', null, 'maxDist'), h('span', null, m.limits ? `${m.classes.map((c) => `${className(c)} ${fmtNum(m.limits![c], 2)}`).join(' · ')} (×${m.distMult})` : m.maxDist != null ? fmtNum(m.maxDist, 3) : t('off')),
        h('span', null, t('build')), h('span', null, `${m.build} · ${m.detector}`)));
  };

  const evalCard = (m: ModelVersion) => {
    const evs = evalsFor(m.id);
    const last = evs.at(-1);
    const per = h('input', { class: 'input num', type: 'number', min: '1', max: '20', value: '5', 'aria-label': t('test_per_class') }) as HTMLInputElement;
    const unk = h('input', { class: 'input num', type: 'number', min: '0', max: '30', value: '5', 'aria-label': t('test_unknown_n') }) as HTMLInputElement;
    const startBtn = h('button', { class: 'btn-primary', onclick: async () => {
      if (m.id !== state.settings.activeModelId) await setActive(m.id);
      sessionStorage.setItem('aether_test_plan', JSON.stringify({ perClass: +per.value || 5, unknown: +unk.value || 0 }));
      go('lab', 'test=1');
    } }, t('start_test'));
    const body: Node[] = [];
    if (!last) body.push(h('p', { class: 'dim' }, t('no_eval')));
    else {
      const mm = evalMetrics(last, m);
      body.push(
        h('p', { class: 'mono small dim' }, `${new Date(last.createdAt).toLocaleString()} · n=${last.entries.length}${last.finishedAt ? '' : ' …'} · ${evs.length > 1 ? `#${evs.length}` : ''}`),
        metricTiles(mm), h('div', { class: 'label-sm' }, t('confusion')), confusionTable(mm));
    }
    return h('section', { class: 'card' },
      h('div', { class: 'row space' }, h('strong', null, `${t('split_test')} · ${m.name}`), last ? null : h('span', { class: 'badge' }, t('not_tested'))),
      ...body,
      h('div', { class: 'row gap8 wrap center-v' }, h('label', { class: 'small' }, t('test_per_class')), per, h('label', { class: 'small' }, t('test_unknown_n')), unk, startBtn));
  };

  const experimentCard = () => {
    const out = h('div', { class: 'table-wrap' });
    const run = () => {
      const rows: Node[] = [];
      for (const f of FEATURES as FeatureId[]) {
        for (const k of [3, 5, 7]) {
          const r = offlineExperiment(f, k, exp.distMult, exp.split);
          if (!r) continue;
          const near = offlineExperiment(f, k, exp.distMult, exp.split, 'near');
          const far = offlineExperiment(f, k, exp.distMult, exp.split, 'far');
          const m = r.metrics;
          rows.push(h('tr', { class: f === 'F3' ? 'hl' : '' },
            h('th', null, `${f} k${k}`),
            h('td', null, `${fmtPct(m.accuracy, 0)}`, h('small', null, ` ${m.correct}/${m.knownN}`)),
            h('td', null, fmtPct(m.macroF1, 0)),
            h('td', null, fmtPct(near?.metrics.accuracy ?? null, 0), h('small', null, ` /${near?.metrics.knownN ?? 0}`)),
            h('td', null, fmtPct(far?.metrics.accuracy ?? null, 0), h('small', null, ` /${far?.metrics.knownN ?? 0}`)),
            h('td', null, fmtPct(m.unknownAcceptRate, 0), h('small', null, ` ${m.unknownAccepted}/${m.unknownN}`)),
            h('td', null, fmtPct(m.knownRejectRate, 0)),
            h('td', null, r.calib.status === 'calibrated' ? '✓' : '—')));
        }
      }
      out.replaceChildren(rows.length ? h('table', { class: 'exp mono' },
        h('thead', null, h('tr', null, ...['', t('accuracy'), 'F1', t('near'), t('far'), t('unknown_pose'), t('reject_col'), 'cal'].map((x) => h('th', null, x)))),
        h('tbody', null, ...rows)) : h('p', { class: 'dim' }, t('not_enough_data')));
    };
    const card = h('section', { class: 'card' },
      h('strong', null, t('experiments')),
      h('p', { class: 'dim small' }, t('exp_note')),
      h('div', { class: 'row gap12 wrap' },
        h('div', null, h('div', { class: 'label-sm' }, t('eval_on')), segmented([{ value: 'validation', label: t('split_validation') }, { value: 'test', label: t('split_test') }], exp.split, (v) => { exp.split = v; run(); })),
        h('div', null, h('div', { class: 'label-sm' }, t('dist_mult')), segmented([{ value: 'off', label: t('off') }, { value: '1', label: '×1' }, { value: '1.5', label: '×1.5' }, { value: '2', label: '×2' }],
          exp.distMult == null ? 'off' : String(exp.distMult), (v) => { exp.distMult = v === 'off' ? null : +v; run(); }))),
      out);
    run();
    return card;
  };

  const versionCard = () => h('section', { class: 'card' }, h('strong', null, t('versions')),
    h('ul', { class: 'versions' }, ...[...state.models].reverse().map((m) => {
      const ev = evalsFor(m.id).at(-1);
      return h('li', { class: m.id === state.settings.activeModelId ? 'on' : '' },
        h('button', { class: 'link', onclick: () => { selId = m.id; render(); window.scrollTo(0, 0); } }, m.name),
        h('span', { class: 'mono small' }, ` ${m.feature} k=${m.k} · ${m.classes.length} ${t('stat_classes')} · ${m.samples.length} · `),
        h('span', { class: 'mono small' }, ev ? `${t('accuracy')} ${fmtPct(evalMetrics(ev, m).accuracy)}` : t('not_tested')));
    })));

  const perfCard = () => h('section', { class: 'card' }, h('strong', null, t('perf')), h('p', { class: 'dim small' }, t('perf_note')),
    state.perf.length ? h('div', { class: 'table-wrap' }, h('table', { class: 'mono small' },
      h('thead', null, h('tr', null, ...['', 'q', t('render_fps'), t('detect_hz'), 'p50', 'p95', t('activation_ms'), 's'].map((x) => h('th', null, x)))),
      h('tbody', null, ...[...state.perf].reverse().slice(0, 12).map((p) => {
        const act = p.activationMs.length ? [...p.activationMs].sort((a, b) => a - b)[Math.floor(p.activationMs.length / 2)] : null;
        return h('tr', null, h('td', null, new Date(p.at).toLocaleTimeString()), h('td', null, p.quality[0].toUpperCase() + '/' + p.delegate), h('td', null, fmtNum(p.renderFps, 0)), h('td', null, fmtNum(p.detectHz, 0)),
          h('td', null, fmtNum(p.inferP50, 1)), h('td', null, fmtNum(p.inferP95, 1)), h('td', null, act != null ? `${fmtNum(act, 0)} (${p.activationMs.length})` : '—'), h('td', null, String(p.durationS)));
      })))) : h('p', { class: 'dim' }, '—'));

  const dataCard = () => {
    const file = h('input', { type: 'file', accept: 'application/json,.json', hidden: true, onchange: async (e: Event) => {
      const f = (e.target as HTMLInputElement).files?.[0];
      if (!f) return;
      try { const r = await importJSON(await f.text()); toast(`+${r.trials} / ${r.models} / ${r.evals}`); render(); } catch { toast('JSON ✕'); }
    } }) as HTMLInputElement;
    const stamp = new Date().toISOString().slice(0, 16).replace(/[:T]/g, '-');
    return h('section', { class: 'card' }, h('strong', null, t('storage')),
      h('div', { class: 'row gap8 wrap' },
        h('button', { class: 'btn-secondary small', onclick: () => download(`aether_backup_${stamp}.json`, exportJSON(), 'application/json') }, t('export_json')),
        h('button', { class: 'btn-secondary small', onclick: () => download(`aether_trials_${stamp}.csv`, '\ufeff' + exportTrialsCSV(), 'text/csv') }, t('export_csv')),
        h('button', { class: 'btn-secondary small', onclick: () => download(`aether_tests_${stamp}.csv`, '\ufeff' + exportEvalCSV(), 'text/csv') }, t('export_eval')),
        h('button', { class: 'btn-secondary small', onclick: () => file.click() }, t('import_json')), file));
  };

  render();
  return () => {};
}

// ───────── 設定 ─────────
export function mountSettings(root: HTMLElement) {
  const s = state.settings;
  const persist = h('span', { class: 'dim small' }, '…');
  navigator.storage?.persisted?.().then(async (p) => {
    if (!p && navigator.storage.persist) p = await navigator.storage.persist();
    persist.textContent = p ? t('persist_ok') : t('persist_no');
  }).catch(() => { persist.textContent = t('persist_no'); });
  const toggle = (label: string, get: () => boolean, set: (v: boolean) => void) => {
    const id = 'tg_' + label;
    const inp = h('input', { type: 'checkbox', id, checked: get(), onchange: (e: Event) => { set((e.target as HTMLInputElement).checked); saveSettings(); } });
    return h('label', { class: 'toggle', for: id }, h('span', null, t(label)), inp);
  };
  const participant = h('input', { class: 'input', value: s.participant, maxlength: '8', 'aria-label': t('participant'), onchange: (e: Event) => { s.participant = (e.target as HTMLInputElement).value.trim() || 'P01'; saveSettings(); } });
  root.append(h('div', { class: 'screen' }, topBar(t('settings'), { back: 'home', right: h('span', { class: 'icon-btn ghost' }) }),
    h('main', { class: 'page' },
      h('section', { class: 'card' },
        h('div', { class: 'label-sm' }, t('lang')),
        segmented(LANGS.map((l) => ({ value: l, label: LANG_NAME[l] })), s.lang, (v) => { s.lang = v; setLang(v); saveSettings(); }),
        h('div', { class: 'label-sm' }, t('quality')),
        segmented((['lite', 'balanced', 'ultra'] as Quality[]).map((q) => ({ value: q, label: t('quality_' + q) })), s.quality, (v) => { s.quality = v; saveSettings(); }),
        toggle('reduce_motion', () => s.reduceMotion, (v) => { s.reduceMotion = v; }),
        toggle('sound', () => s.sound, (v) => { s.sound = v; }),
        toggle('grace', () => s.grace, (v) => { s.grace = v; }),
        toggle('detect_two', () => s.detectTwo, (v) => { s.detectTwo = v; tracker.setNumHands(v ? 2 : 1); }),
        toggle('debug_hud', () => s.debug, (v) => { s.debug = v; }),
        toggle('force_cpu', () => s.forceCPU, (v) => { s.forceCPU = v; }),
        h('label', { class: 'toggle' }, h('span', null, t('participant')), participant)),
      h('section', { class: 'card' },
        h('strong', null, t('storage')), persist,
        h('p', { class: 'dim small' }, t('privacy_body')),
        h('button', { class: 'btn-danger', onclick: async () => { if (confirm(t('confirm_delete'))) { await deleteAll(); toast('✓'); go('home'); } } }, t('delete_all'))),
      h('p', { class: 'build mono' }, `${t('build')} ${BUILD} · ${tracker.delegate || '—'} · ${tracker.modelSource || '—'}`))));
  return () => {};
}
