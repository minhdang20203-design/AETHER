import { t } from '../i18n';
import { h, icon } from './dom';

export type Route = 'home' | 'studio' | 'lab' | 'grimoire' | 'analytics' | 'settings';

export function go(r: Route, query = '') { location.hash = '#/' + r + (query ? '?' + query : ''); }

export function currentRoute(): { route: Route; params: URLSearchParams } {
  const m = location.hash.replace(/^#\/?/, '');
  const [r, q] = m.split('?');
  const routes: Route[] = ['home', 'studio', 'lab', 'grimoire', 'analytics', 'settings'];
  return { route: (routes.includes(r as Route) ? r : 'home') as Route, params: new URLSearchParams(q ?? '') };
}

export function navBar(active: Route) {
  const items: [Route, Parameters<typeof icon>[0], string, string][] = [
    ['home', 'home', 'nav_home', 'nav_home'],
    ['studio', 'studio', 'nav_studio', 'nav_studio_s'],
    ['lab', 'lab', 'nav_lab', 'nav_lab_s'],
    ['grimoire', 'grimoire', 'nav_grimoire', 'nav_grimoire_s'],
    ['analytics', 'analytics', 'nav_analytics', 'nav_analytics_s'],
  ];
  return h('nav', { class: 'navbar', 'aria-label': 'AETHER' },
    ...items.map(([r, ic, full, short]) => h('a', {
      href: '#/' + r, class: 'nav-item' + (r === active ? ' on' : ''), 'aria-label': t(full), 'aria-current': r === active ? 'page' : null,
    }, icon(ic), h('span', { class: 'nav-label' }, t(short)))));
}

export function topBar(title: string, opts: { back?: Route; right?: Node } = {}) {
  return h('header', { class: 'topbar' },
    opts.back ? h('a', { href: '#/' + opts.back, class: 'icon-btn', 'aria-label': t('back') }, icon('back')) : h('span', { class: 'icon-btn ghost' }),
    h('h1', { class: 'topbar-title' }, title),
    opts.right ?? h('a', { href: '#/settings', class: 'icon-btn', 'aria-label': t('settings') }, icon('settings')),
  );
}
