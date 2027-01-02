import { useCallback, useEffect, useState } from 'react';
import type { CategoryId, Locale, SortId, ViewId } from '../types/portfolio';

export interface UrlState {
  view: ViewId;
  cat: CategoryId;
  sort: SortId;
  item: string | null;
  essay: string | null;
  lang: Locale;
}

export interface UpdateUrlOptions {
  replace?: boolean;
}

const VALID_VIEWS = new Set<ViewId>(['showcase', 'tools', 'archive', 'skills', 'writing', 'info']);
const VALID_CATS = new Set<CategoryId>([
  'all',
  'creative-tools',
  'ai-film',
  'visual-looks',
  'web-apps',
  'data-viz',
]);
const VALID_SORTS = new Set<SortId>(['recent', 'featured', 'popular']);

const DEFAULT_STATE: UrlState = {
  view: 'showcase',
  cat: 'all',
  sort: 'recent',
  item: null,
  essay: null,
  lang: 'zh',
};

function parseSearch(search: string): UrlState {
  const params = new URLSearchParams(search);

  const rawView = params.get('view');
  const view: ViewId =
    rawView && VALID_VIEWS.has(rawView as ViewId) ? (rawView as ViewId) : DEFAULT_STATE.view;

  const rawCat = params.get('cat');
  const cat: CategoryId =
    rawCat && VALID_CATS.has(rawCat as CategoryId) ? (rawCat as CategoryId) : DEFAULT_STATE.cat;

  const rawSort = params.get('sort');
  const sort: SortId =
    rawSort && VALID_SORTS.has(rawSort as SortId) ? (rawSort as SortId) : DEFAULT_STATE.sort;

  const rawLang = params.get('lang');
  const lang: Locale = rawLang === 'en' ? 'en' : 'zh';

  const rawItem = params.get('item')?.trim() || null;
  const rawEssay = params.get('essay')?.trim() || null;

  return {
    view,
    cat,
    sort,
    item: rawItem,
    essay: rawItem ? null : rawEssay,
    lang,
  };
}

export function buildUrlFromState(state: UrlState): string {
  const params = new URLSearchParams();

  if (state.view !== DEFAULT_STATE.view) {
    params.set('view', state.view);
  }
  if (state.view === 'showcase' && state.cat !== DEFAULT_STATE.cat) {
    params.set('cat', state.cat);
  }
  if ((state.view === 'showcase' || state.view === 'archive') && state.sort !== DEFAULT_STATE.sort) {
    params.set('sort', state.sort);
  }
  if (state.item) {
    params.set('item', state.item);
  } else if (state.essay) {
    params.set('essay', state.essay);
  }
  if (state.lang !== DEFAULT_STATE.lang) {
    params.set('lang', state.lang);
  }

  const query = params.toString();
  const pathname = typeof window !== 'undefined' ? window.location.pathname || '/' : '/';
  return query ? `${pathname}?${query}` : pathname;
}

/**
 * GitHub-Pages-safe query-string state synchronized with history.pushState /
 * replaceState and popstate so reloads never 404 and browser Back works cleanly.
 */
export function useUrlState() {
  const [state, setState] = useState<UrlState>(() =>
    typeof window !== 'undefined' ? parseSearch(window.location.search) : DEFAULT_STATE,
  );

  useEffect(() => {
    document.documentElement.lang = state.lang === 'zh' ? 'zh-CN' : 'en';
  }, [state.lang]);

  useEffect(() => {
    const handlePopState = () => {
      setState(parseSearch(window.location.search));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const updateState = useCallback(
    (patch: Partial<UrlState>, options: UpdateUrlOptions = {}) => {
      setState((prev) => {
        const next: UrlState = { ...prev, ...patch };
        if (next.item && next.essay) {
          if (patch.item !== undefined) {
            next.essay = null;
          } else {
            next.item = null;
          }
        }

        const prevUrl = buildUrlFromState(prev);
        const nextUrl = buildUrlFromState(next);

        if (typeof window !== 'undefined' && prevUrl !== nextUrl) {
          if (options.replace) {
            window.history.replaceState(null, '', nextUrl);
          } else {
            window.history.pushState(null, '', nextUrl);
          }
        }

        return next;
      });
    },
    [],
  );

  const getHref = useCallback(
    (patch: Partial<UrlState>) => buildUrlFromState({ ...state, ...patch }),
    [state],
  );

  return { state, updateState, getHref };
}
