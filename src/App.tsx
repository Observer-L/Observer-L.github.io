import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { LazyMotion, MotionConfig, domMax } from 'motion/react';
import type {
  CategoryId,
  Locale,
  LocalizedText,
  SortId,
  ViewId,
  WorkItem,
} from './types/portfolio';
import { PROFILE } from './data/profile';
import { WORKS } from './data/works';
import { TOOLS } from './data/tools';
import { SKILL_GROUPS, SKILLS } from './data/skills';
import { useBodyScrollLock } from './hooks/useBodyScrollLock';
import { useUrlState } from './hooks/useUrlState';
import { Shell } from './components/Shell';
import { PageHeader } from './components/PageHeader';
import { FeedToolbar } from './components/FeedToolbar';
import { MasonryFeed } from './components/MasonryFeed';
import { ToolCardGrid } from './components/ToolCardGrid';
import { SkillsView } from './components/SkillsView';
import { InfoView } from './components/InfoView';
import { ItemInspector } from './components/ItemInspector';

interface ViewHeaderCopy {
  title: LocalizedText;
  tagline: LocalizedText;
}

const VIEW_HEADERS: Record<ViewId, ViewHeaderCopy> = {
  showcase: {
    title: { zh: '作品集', en: 'Showcase' },
    tagline: {
      zh: '创意工具、AI 影像工作流与浏览器端胶片视觉风格研究',
      en: 'Creative tools, AI filmmaking workflows, and analog visual look studies',
    },
  },
  tools: {
    title: { zh: '工具', en: 'Tools' },
    tagline: {
      zh: '浏览器端创意软件、AI 影视工具链与 Blender 虚拟摄影机',
      en: 'Browser creative software, AI filmmaking toolkits, and Blender workflows',
    },
  },
  skills: {
    title: { zh: '技能', en: 'Skills' },
    tagline: {
      zh: '我公开发布的 Agent Skills 与 MCP 工具，点击复制安装命令。',
      en: 'Public Agent Skills and MCP tools built by Observer-L.',
    },
  },
  info: {
    title: { zh: '关于', en: 'Info' },
    tagline: {
      zh: '独立开发者 · 创意技术与 AI 影像工作流',
      en: 'Independent creative technologist · AI film & WebGL tools',
    },
  },
};

function sortWorks(items: readonly WorkItem[], sort: SortId): WorkItem[] {
  const list = [...items];

  list.sort((a, b) => {
    if (sort === 'featured') {
      const featDiff = (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      if (featDiff !== 0) return featDiff;
      const rankDiff = (a.featuredRank ?? 999) - (b.featuredRank ?? 999);
      if (rankDiff !== 0) return rankDiff;
      return b.date.localeCompare(a.date);
    }

    // Default: 'recent' by date descending, then featured rank
    const dateDiff = b.date.localeCompare(a.date);
    if (dateDiff !== 0) return dateDiff;
    const featDiff = (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
    if (featDiff !== 0) return featDiff;
    return (a.featuredRank ?? 999) - (b.featuredRank ?? 999);
  });

  return list;
}

export function App() {
  const { state, updateState, getHref } = useUrlState();
  const [sourceRect, setSourceRect] = useState<DOMRect | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const locale = state.lang;
  const activeView = state.view;

  const sortedAllWorks = useMemo(() => sortWorks(WORKS, state.sort), [state.sort]);

  const showcaseWorks = useMemo(() => {
    if (state.cat === 'all') return sortedAllWorks;
    return sortedAllWorks.filter((work) => work.category === state.cat);
  }, [sortedAllWorks, state.cat]);

  const activeWork = useMemo(
    () => (state.item ? WORKS.find((w) => w.slug === state.item) ?? null : null),
    [state.item],
  );

  const inspectorItems = useMemo(() => {
    if (!activeWork) return showcaseWorks;
    if (activeView === 'showcase' && showcaseWorks.some((w) => w.slug === activeWork.slug)) {
      return showcaseWorks;
    }
    return sortedAllWorks;
  }, [activeView, activeWork, showcaseWorks, sortedAllWorks]);

  const isInspectorOpen = Boolean(activeWork);

  useBodyScrollLock(isInspectorOpen);

  useEffect(() => {
    const brand = locale === 'zh' ? 'Observer-L · 观测者' : 'Observer-L';
    if (activeWork) {
      document.title = `${activeWork.shortTitle[locale]} — ${brand}`;
      return;
    }
    if (activeView === 'showcase') {
      document.title = brand;
      return;
    }
    document.title = `${VIEW_HEADERS[activeView].title[locale]} — ${brand}`;
  }, [activeView, activeWork, locale]);

  const captureTrigger = useCallback(() => {
    if (document.activeElement instanceof HTMLElement) {
      lastTriggerRef.current = document.activeElement;
    }
  }, []);

  const restoreFocus = useCallback(() => {
    const trigger = lastTriggerRef.current;
    lastTriggerRef.current = null;
    if (!trigger) return;
    window.requestAnimationFrame(() => {
      if (trigger.isConnected) {
        trigger.focus({ preventScroll: true });
      }
    });
  }, []);

  const handleSelectView = useCallback(
    (view: ViewId) => {
      setSourceRect(null);
      updateState({ view, item: null });
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [updateState],
  );

  const handleLocaleChange = useCallback(
    (next: Locale) => {
      updateState({ lang: next }, { replace: true });
    },
    [updateState],
  );

  const handleCategoryChange = useCallback(
    (cat: CategoryId) => {
      updateState({ cat }, { replace: true });
    },
    [updateState],
  );

  const handleSortChange = useCallback(
    (sort: SortId) => {
      updateState({ sort }, { replace: true });
    },
    [updateState],
  );

  const handleSelectWork = useCallback(
    (work: WorkItem, rect?: DOMRect) => {
      captureTrigger();
      setSourceRect(rect ?? null);
      updateState({ item: work.slug });
    },
    [captureTrigger, updateState],
  );

  const handleOpenWorkBySlug = useCallback(
    (workSlug: string, rect?: DOMRect) => {
      const target = WORKS.find((w) => w.slug === workSlug);
      if (!target) return;
      handleSelectWork(target, rect);
    },
    [handleSelectWork],
  );

  const handleNavigateWork = useCallback(
    (work: WorkItem) => {
      setSourceRect(null);
      updateState({ item: work.slug }, { replace: true });
    },
    [updateState],
  );

  const handleCloseWork = useCallback(() => {
    setSourceRect(null);
    updateState({ item: null });
    restoreFocus();
  }, [restoreFocus, updateState]);

  const getViewHref = useCallback(
    (view: ViewId) => getHref({ view, item: null }),
    [getHref],
  );

  const getItemHref = useCallback(
    (slug: string) => getHref({ item: slug }),
    [getHref],
  );

  const githubUrl =
    PROFILE.links.find((l) => l.id === 'github')?.href ?? 'https://github.com/Observer-L';

  const headerCopy = VIEW_HEADERS[activeView];

  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domMax}>
        <Shell
          activeView={activeView}
          locale={locale}
          profile={PROFILE}
          isInspectorOpen={isInspectorOpen}
          getViewHref={getViewHref}
          onSelectView={handleSelectView}
          onLocaleChange={handleLocaleChange}
        >
          <PageHeader
            title={headerCopy.title[locale]}
            tagline={activeView === 'info' ? undefined : headerCopy.tagline[locale]}
            locale={locale}
            onLocaleChange={handleLocaleChange}
            githubUrl={githubUrl}
            headingAs={activeView === 'info' ? 'p' : 'h1'}
          />

          {activeView === 'showcase' && (
            <>
              <FeedToolbar
                category={state.cat}
                sort={state.sort}
                locale={locale}
                showCategories
                onCategoryChange={handleCategoryChange}
                onSortChange={handleSortChange}
              />
              <MasonryFeed
                items={showcaseWorks}
                locale={locale}
                profile={PROFILE}
                activeSlug={activeWork?.slug ?? null}
                showNowWidget
                getItemHref={getItemHref}
                onSelectItem={handleSelectWork}
                onOpenWorkSlug={handleOpenWorkBySlug}
                onSelectView={handleSelectView}
                onResetFilters={
                  state.cat !== 'all' ? () => handleCategoryChange('all') : undefined
                }
              />
            </>
          )}

          {activeView === 'tools' && (
            <div style={{ marginTop: 16 }}>
              <ToolCardGrid
                tools={TOOLS}
                locale={locale}
                onOpenWork={handleOpenWorkBySlug}
              />
            </div>
          )}

          {activeView === 'skills' && (
            <SkillsView
              groups={SKILL_GROUPS}
              skills={SKILLS}
              locale={locale}
            />
          )}

          {activeView === 'info' && (
            <InfoView
              profile={PROFILE}
              locale={locale}
              worksCount={WORKS.length}
              toolsCount={TOOLS.length}
              skillsCount={SKILLS.length}
            />
          )}
        </Shell>

        <ItemInspector
          item={activeWork}
          items={inspectorItems}
          locale={locale}
          sourceRect={sourceRect}
          onClose={handleCloseWork}
          onNavigate={handleNavigateWork}
        />
      </LazyMotion>
    </MotionConfig>
  );
}

export default App;
