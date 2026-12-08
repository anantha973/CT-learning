import type { AppRoute } from '../types/study';

export function parseHashRoute(hash: string): AppRoute {
  const cleaned = hash.replace(/^#/, '') || '/';
  const parts = cleaned.split('/').filter(Boolean);

  if (parts.length === 0) return { name: 'home' };
  const head = parts[0];

  if (head === 'topic' && parts[1]) {
    return { name: 'topic', topicId: decodeURIComponent(parts[1]) };
  }
  if (head === 'today') return { name: 'today' };
  if (head === 'plan') return { name: 'plan' };
  if (head === 'coverage') return { name: 'coverage' };
  if (head === 'glossary') return { name: 'glossary' };
  if (head === 'formulas') return { name: 'formulas' };
  if (head === 'search') return { name: 'search' };
  if (head === 'visual-engine') return { name: 'visual-engine' };

  return { name: 'home' };
}

export function routeToHash(route: AppRoute): string {
  switch (route.name) {
    case 'home':
      return '#/';
    case 'topic':
      return `#/topic/${encodeURIComponent(route.topicId)}`;
    case 'today':
      return '#/today';
    case 'plan':
      return '#/plan';
    case 'coverage':
      return '#/coverage';
    case 'glossary':
      return '#/glossary';
    case 'formulas':
      return '#/formulas';
    case 'search':
      return '#/search';
    case 'visual-engine':
      return '#/visual-engine';
  }
}

export function navigateTo(route: AppRoute): void {
  const target = routeToHash(route);
  if (window.location.hash !== target) {
    window.location.hash = target;
  }
  window.scrollTo({ top: 0, behavior: 'auto' });
}
