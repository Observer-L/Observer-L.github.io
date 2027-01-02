import type { Locale, ProfileData, ViewId, WorkItem } from '../types/portfolio';
import { useMasonryColumns } from '../hooks/useMasonryColumns';
import { FeedCard } from './FeedCard';
import { NowWidget } from './NowWidget';

export interface MasonryFeedProps {
  items: WorkItem[];
  locale: Locale;
  profile: ProfileData;
  activeSlug: string | null;
  showNowWidget?: boolean;
  getItemHref: (slug: string) => string;
  onSelectItem: (item: WorkItem, sourceRect?: DOMRect) => void;
  onOpenWorkSlug: (workSlug: string, sourceRect?: DOMRect) => void;
  onSelectView: (view: ViewId) => void;
  onResetFilters?: () => void;
}

/**
 * Shortest-column balanced masonry gallery matching recent.design's responsive
 * container breakpoints, 12px gutters, and Column-N embedded utility widget.
 */
export function MasonryFeed({
  items,
  locale,
  profile,
  activeSlug,
  showNowWidget = true,
  getItemHref,
  onSelectItem,
  onOpenWorkSlug,
  onSelectView,
  onResetFilters,
}: MasonryFeedProps) {
  const { containerRef, columns, colCount, isReady } = useMasonryColumns(items, {
    gap: 12,
    includeWidget: showNowWidget && items.length > 0,
    widgetEstimatedHeight: 230,
  });

  if (items.length === 0) {
    return (
      <section className="feed-region" aria-label={locale === 'zh' ? '作品网格' : 'Works feed'}>
        <div className="feed-empty">
          <p>
            {locale === 'zh'
              ? '当前筛选条件下暂无匹配作品。'
              : 'No works match the current filter.'}
          </p>
          {onResetFilters && (
            <button
              type="button"
              className="btn btn--soft"
              style={{ marginTop: 12 }}
              onClick={onResetFilters}
            >
              {locale === 'zh' ? '查看全部作品' : 'Show all works'}
            </button>
          )}
        </div>
      </section>
    );
  }

  const priorityCount = Math.max(4, colCount * 2);

  return (
    <section className="feed-region" aria-label={locale === 'zh' ? '作品网格' : 'Works feed'}>
      <div
        ref={containerRef}
        className={`masonry-grid${isReady ? ' is-ready' : ''}`}
      >
        {columns.map((column, colIdx) => (
          <div key={colIdx} className="masonry-col">
            {column.map((slot) => {
              if (slot.kind === 'widget') {
                return (
                  <NowWidget
                    key="now-widget"
                    profile={profile}
                    locale={locale}
                    onOpenWork={onOpenWorkSlug}
                    onSelectView={onSelectView}
                  />
                );
              }

              const { item, index } = slot;
              return (
                <FeedCard
                  key={item.id}
                  item={item}
                  locale={locale}
                  itemHref={getItemHref(item.slug)}
                  priority={index < priorityCount}
                  isHiddenSource={activeSlug === item.slug}
                  onSelect={onSelectItem}
                />
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
