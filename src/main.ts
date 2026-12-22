import './style.css';
import { setLang, t } from './i18n';
import { loadAll, state, subscribe } from './store';
import { currentRoute, Route } from './ui/shell';
import { mountHome } from './ui/home';
import { mountStudio } from './ui/studio';
import { mountLab } from './ui/lab';
import { mountGrimoire, mountAnalytics, mountSettings } from './ui/pages';
import { h, toast } from './ui/dom';

const app = document.getElementById('app')!;
let cleanup: (() => void) | null = null;
let mountedKey = '';

function mount(force = false) {
  const { route, params } = currentRoute();
  const key = route + '?' + params.toString() + '|' + state.settings.lang;
  if (!force && key === mountedKey) return;
  mountedKey = key;
  cleanup?.();
  cleanup = null;
  app.replaceChildren();
  const m: Record<Route, (r: HTMLElement, p: URLSearchParams) => () => void> = {
    home: mountHome, studio: mountStudio, lab: mountLab, grimoire: mountGrimoire, analytics: mountAnalytics, settings: mountSettings,
  };
  cleanup = m[route](app, params);
  document.body.dataset.route = route;
  document.body.classList.toggle('reduce-motion', state.settings.reduceMotion);
  window.scrollTo(0, 0);
}

async function boot() {
  app.append(h('div', { class: 'boot' }, h('span', { class: 'logo' }, 'AETHER')));
  await loadAll();
  setLang(state.settings.lang);
  document.body.append(h('div', { id: 'sr-live', class: 'sr-only', 'aria-live': 'polite' }));
  window.addEventListener('hashchange', () => mount());
  window.addEventListener('aether:rerender', () => mount(true));
  let lastLang = state.settings.lang;
  let lastRM = state.settings.reduceMotion;
  let warned = false;
  subscribe(() => {
    if (state.saveError && !warned) { warned = true; toast(t('save_failed'), 4000); }
    if (state.settings.lang !== lastLang) { lastLang = state.settings.lang; setLang(lastLang); mount(true); }
    if (state.settings.reduceMotion !== lastRM) { lastRM = state.settings.reduceMotion; document.body.classList.toggle('reduce-motion', lastRM); }
  });
  if (!location.hash) history.replaceState(null, '', '#/home');
  mount(true);
}

boot();
