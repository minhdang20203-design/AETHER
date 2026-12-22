import { t, LANGS, setLang, LANG_NAME } from '../i18n';
import { state, activeModel, evalsFor, evalMetrics, saveSettings, BUILD, UNKNOWN } from '../store';
import { h, icon, glyph, fmtPct } from './dom';
import { navBar, go } from './shell';

function orbit(reduce: boolean) {
  const n = 21;
  let dots = '';
  for (let i = 0; i < n; i++) {
    const a = (i / n) * Math.PI * 2 * 0.92; // quỹ đạo khuyết
    const r = 104 + (i % 3) * 3;
    const x = 130 + Math.cos(a) * r, y = 130 + Math.sin(a) * r * 0.36;
    dots += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${i % 5 === 0 ? 3.2 : 2.2}" fill="#52E5FF" opacity="${0.45 + 0.55 * (i / n)}"/>`;
  }
  const el = h('div', { class: 'orbit' + (reduce ? ' still' : ''), 'aria-hidden': 'true' });
  el.innerHTML = `<svg viewBox="0 0 260 260" width="100%" height="100%">
    <defs>
      <radialGradient id="core" cx="45%" cy="40%" r="60%"><stop offset="0" stop-color="#F1E6FF"/><stop offset="0.25" stop-color="#B892FF"/><stop offset="0.65" stop-color="#5B2BC9"/><stop offset="1" stop-color="#140A33"/></radialGradient>
      <radialGradient id="glow" cx="50%" cy="50%" r="50%"><stop offset="0.5" stop-color="#965FFF" stop-opacity="0.35"/><stop offset="1" stop-color="#965FFF" stop-opacity="0"/></radialGradient>
    </defs>
    <circle cx="130" cy="130" r="120" fill="url(#glow)"/>
    <circle cx="130" cy="130" r="62" fill="url(#core)"/>
    <g class="orbit-ring" style="transform-origin:130px 130px">
      <ellipse cx="130" cy="130" rx="106" ry="38" fill="none" stroke="#F1F4FF" stroke-opacity="0.35" stroke-dasharray="560 70"/>
      ${dots}
    </g>
  </svg>`;
  return el;
}

export function mountHome(root: HTMLElement) {
  const s = state.settings;
  const am = activeModel();
  const nClasses = am ? am.m.classes.length : new Set(state.trials.filter((x) => x.label !== UNKNOWN).map((x) => x.label)).size;
  const lastEval = am ? evalsFor(am.m.id).at(-1) : undefined;
  const testText = lastEval && am ? `${t('test_acc')} ${fmtPct(evalMetrics(lastEval, am.m).accuracy)}` : t('not_tested');

  const langBtn = h('button', {
    class: 'chip', 'aria-label': t('lang'),
    onclick: () => { const i = LANGS.indexOf(s.lang); s.lang = LANGS[(i + 1) % LANGS.length]; setLang(s.lang); saveSettings(); },
  }, LANG_NAME[s.lang]);

  const fx = h('div', { class: 'fx-strip' },
    ...(['solaris', 'abyss', 'glacia', 'voltaris'] as const).map((e) =>
      h('button', { class: 'fx-sigil fx-' + e, 'aria-label': e, onclick: () => go('grimoire') }, glyph(e, 26), h('span', null, e[0].toUpperCase() + e.slice(1)))));

  root.append(
    h('div', { class: 'screen home' },
      h('header', { class: 'topbar home-top' },
        h('span', { class: 'logo' }, 'AETHER'),
        h('div', { class: 'row gap8' }, langBtn, h('a', { href: '#/settings', class: 'icon-btn', 'aria-label': t('settings') }, icon('settings')))),
      h('main', { class: 'home-main' },
        orbit(s.reduceMotion),
        h('h2', { class: 'tagline' }, t('tagline')),
        h('p', { class: 'subtitle' }, t('subtitle')),
        h('button', { class: 'btn-primary', onclick: () => go(am ? 'studio' : 'lab') }, icon(am ? 'studio' : 'lab', 20), am ? t('cta_cast') : t('cta_first')),
        h('p', { class: 'home-stats mono' },
          `${t('stat_classes')} ${nClasses} · ${t('stat_trials')} ${state.trials.length} · ${t('stat_model')} ${am ? am.m.name : t('none')}`),
        h('p', { class: 'home-stats mono dim' }, testText),
        fx,
        !am ? h('p', { class: 'hint' }, t('first_hint')) : null,
        h('p', { class: 'build mono' }, `${t('build')} ${BUILD}`),
      ),
      navBar('home')));
  return () => {};
}
