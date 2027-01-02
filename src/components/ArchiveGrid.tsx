import { useRef } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import type { Locale, WorkItem } from '../types/portfolio';

export interface ArchiveGridProps {
  items: WorkItem[];
  locale: Locale;
  activeSlug: string | null;
  onSelectItem: (item: WorkItem, sourceRect?: DOMRect) => void;
}

interface ArchiveCardProps {
  item: WorkItem;
  locale: Locale;
  isActive: boolean;
  onSelectItem: (item: WorkItem, sourceRect?: DOMRect) => void;
}

function ArchiveCard({
  item,
  locale,
  isActive,
  onSelectItem,
}: ArchiveCardProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const cover = item.media[0];
  const externalUrl = item.liveUrl ?? item.repoUrl;

  const handleSelect = () => {
    const rect = frameRef.current?.getBoundingClientRect();
    onSelectItem(item, rect);
  };

  const metaStamp = item.stars ? `${item.stars}★ · ${item.year}` : String(item.year);

  return (
    <article className="archive-card">
      <div
        ref={frameRef}
        className="feed-card archive-card__media-wrap"
        data-active={isActive ? 'true' : undefined}
      >
        {cover && (
          <img
            className="feed-card__media"
            src={cover.src}
            alt={cover.alt[locale]}
            width={cover.width}
            height={cover.height}
            loading="lazy"
            decoding="async"
          />
        )}

        <button
          type="button"
          className="feed-card__hit"
          onClick={handleSelect}
          aria-label={
            locale === 'zh'
              ? `查看 ${item.title.zh}`
              : `Inspect ${item.title.en}`
          }
          aria-pressed={isActive}
        />

        <div
          className="feed-card__ring"
          aria-hidden="true"
          style={isActive ? { borderColor: 'var(--ink-primary)' } : undefined}
        />

        <div className="feed-card__overlay" aria-hidden="true">
          {(item.media.length > 1 || item.badge) && (
            <div className="feed-card__top-right">
              {item.media.length > 1 ? (
                <span className="feed-card__badge mono">
                  <Layers size={11} strokeWidth={1.75} />
                  {item.media.length}
                </span>
              ) : item.badge ? (
                <span className="feed-card__badge">{item.badge}</span>
              ) : null}
            </div>
          )}
        </div>

        {externalUrl && (
          <a
            className="feed-card__ext"
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            aria-label={
              locale === 'zh'
                ? `打开 ${item.shortTitle.zh} 外部链接`
                : `Open ${item.shortTitle.en} external link`
            }
          >
            <ArrowUpRight size={14} strokeWidth={1.75} />
          </a>
        )}
      </div>

      <div className="archive-card__meta">
        <span className="archive-card__title">{item.shortTitle[locale]}</span>
        <span className="archive-card__year">{metaStamp}</span>
      </div>
    </article>
  );
}

export function ArchiveGrid({
  items,
  locale,
  activeSlug,
  onSelectItem,
}: ArchiveGridProps) {
  if (items.length === 0) {
    return (
      <div className="feed-empty">
        {locale === 'zh' ? '暂无归档作品。' : 'No archived works found.'}
      </div>
    );
  }

  return (
    <div className="archive-grid">
      {items.map((item) => (
        <ArchiveCard
          key={item.id}
          item={item}
          locale={locale}
          isActive={activeSlug === item.slug}
          onSelectItem={onSelectItem}
        />
      ))}
    </div>
  );
}

export default ArchiveGrid;
