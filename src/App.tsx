import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { LazyMotion, MotionConfig, domMax } from 'motion/react';
import type {
  CategoryId,
  EssayItem,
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
import { ESSAYS, ESSAY_GROUPS } from './data/writing';
import { useBodyScrollLock } from './hooks/useBodyScrollLock';
import { useUrlState } from './hooks/useUrlState';
import { Shell } from './components/Shell';
import { PageHeader } from './components/PageHeader';
import { FeedToolbar } from './components/FeedToolbar';
import { MasonryFeed } from './components/MasonryFeed';
import { ToolCardGrid } from './components/ToolCardGrid';
import { ArchiveGrid } from './components/ArchiveGrid';
import { SkillsView } from './components/SkillsView';
import { WritingView } from './components/WritingView';
import { InfoView } from './components/InfoView';
import { ItemInspector } from './components/ItemInspector';
import { EssayReader } from './components/EssayReader';

interface ViewHeaderCopy {
  title: LocalizedText;
  tagline: LocalizedText;
}

const VIEW_HEADERS: Record<ViewId, ViewHeaderCopy> = {
  showcase: {
    title: { zh: '作品集', en: 'Showcase' },
    tagline: {
      zh: '精选独立开发的创意工具、AI 影像工作流、视觉风格研究与交互项目',
      en: 'Creative tools, AI filmmaking workflows, visual look studies, and interactive work',
    },
  },
  tools: {
    title: { zh: '工具', en: 'Tools' },
    tagline: {
      zh: '浏览器端创意软件、AI 影视工具链与 Blender 工作流，开箱即用',
      en: 'Browser creative software, AI filmmaking toolkits, and Blender workflows ready to run',
    },
  },
  archive: {
    title: { zh: '归档', en: 'Archive' },
    tagline: {
      zh: '2017–2027 历年开源项目、小程序、数据可视化与历史案例完整目录',
      en: '2017–2027 catalog of open-source repositories, web apps, and data visualizations',
    },
  },
  skills: {
    title: { zh: '技能', en: 'Skills' },
    tagline: {
      zh: '我公开发布的 Agent Skills 与 MCP 工具，点击复制安装命令。',
      en: 'Public Agent Skills and MCP tools built by Observer-L.',
    },
  },
  writing: {
    title: { zh: '写作', en: 'Writing' },
    tagline: {
      zh: '收录 2017–2019 原版站点的 15 篇中文随笔、设计观察与数字社会思考',
      en: '15 curated essays on AI critique, design craft, and digital society (2017–2019)',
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

    if (sort === 'popular') {
      const starDiff = (b.stars ?? 0) - (a.stars ?? 0);
      if (starDiff !== 0) return starDiff;
      const featDiff = (b.featured ? 1 : 0) - (a.featured ? 1 : 0);
      if (featDiff !== 0) return featDiff;
      const rankDiff = (a.featuredRank ?? 999) - (b.featuredRank ?? 999);
      if (rankDiff !== 0) return rankDiff;
      return b.date.localeCompare(a.date);
    }

    // Default: 'recent' by date descending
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

  const archiveWorks = useMemo(
    () => sortedAllWorks.filter((work) => work.kind !== 'look-study'),
    [sortedAllWorks],
  );

  const activeWork = useMemo(
    () => (state.item ? WORKS.find((w) => w.slug === state.item) ?? null : null),
    [state.item],
  );

  const activeEssay = useMemo(
    () => (state.essay ? ESSAYS.find((e) => e.slug === state.essay) ?? null : null),
    [state.essay],
  );

  const inspectorItems = useMemo(() => {
    if (!activeWork) return showcaseWorks;
    if (activeView === 'showcase' && showcaseWorks.some((w) => w.slug === activeWork.slug)) {
      return showcaseWorks;
    }
    if (activeView === 'archive' && archiveWorks.some((w) => w.slug === activeWork.slug)) {
      return archiveWorks;
    }
    return sortedAllWorks;
  }, [activeView, activeWork, archiveWorks, showcaseWorks, sortedAllWorks]);

  const isInspectorOpen = Boolean(activeWork || activeEssay);

  useBodyScrollLock(isInspectorOpen);

  useEffect(() => {
    const brand = locale === 'zh' ? 'Observer-L · 观测者' : 'Observer-L';
    if (activeWork) {
      document.title = `${activeWork.shortTitle[locale]} — ${brand}`;
      return;
    }
    if (activeEssay) {
      document.title = `${activeEssay.title[locale]} — ${brand}`;
      return;
    }
    if (activeView === 'showcase') {
      document.title = brand;
      return;
    }
    document.title = `${VIEW_HEADERS[activeView].title[locale]} — ${brand}`;
  }, [activeEssay, activeView, activeWork, locale]);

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
      updateState({ view, item: null, essay: null });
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
      updateState({ item: work.slug, essay: null });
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
      updateState({ item: work.slug, essay: null }, { replace: true });
    },
    [updateState],
  );

  const handleCloseWork = useCallback(() => {
    setSourceRect(null);
    updateState({ item: null });
    restoreFocus();
  }, [restoreFocus, updateState]);

  const handleSelectEssay = useCallback(
    (essay: EssayItem) => {
      captureTrigger();
      setSourceRect(null);
      updateState({ essay: essay.slug, item: null });
    },
    [captureTrigger, updateState],
  );

  const handleNavigateEssay = useCallback(
    (essay: EssayItem) => {
      updateState({ essay: essay.slug, item: null }, { replace: true });
    },
    [updateState],
  );

  const handleCloseEssay = useCallback(() => {
    updateState({ essay: null });
    restoreFocus();
  }, [restoreFocus, updateState]);

  const getViewHref = useCallback(
    (view: ViewId) => getHref({ view, item: null, essay: null }),
    [getHref],
  );

  const getItemHref = useCallback(
    (slug: string) => getHref({ item: slug, essay: null }),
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
          essaysCount={ESSAYS.length}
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

          {activeView === 'archive' && (
            <>
              <FeedToolbar
                category={state.cat}
                sort={state.sort}
                locale={locale}
                showCategories={false}
                onCategoryChange={handleCategoryChange}
                onSortChange={handleSortChange}
              />
              <ArchiveGrid
                items={archiveWorks}
                locale={locale}
                activeSlug={activeWork?.slug ?? null}
                onSelectItem={handleSelectWork}
              />
            </>
          )}

          {activeView === 'skills' && (
            <SkillsView
              groups={SKILL_GROUPS}
              skills={SKILLS}
              locale={locale}
            />
          )}

          {activeView === 'writing' && (
            <div style={{ marginTop: 16 }}>
              <WritingView
                groups={ESSAY_GROUPS}
                essays={ESSAYS}
                locale={locale}
                activeEssaySlug={activeEssay?.slug ?? null}
                onSelectEssay={handleSelectEssay}
              />
            </div>
          )}

          {activeView === 'info' && (
            <InfoView
              profile={PROFILE}
              locale={locale}
              worksCount={WORKS.length}
              essaysCount={ESSAYS.length}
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

        <EssayReader
          essay={activeEssay}
          essays={ESSAYS}
          locale={locale}
          onClose={handleCloseEssay}
          onNavigate={handleNavigateEssay}
        />
      </LazyMotion>
    </MotionConfig>
  );
}

export default App;
