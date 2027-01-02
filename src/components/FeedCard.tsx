import { useRef } from 'react';
import type { MouseEvent } from 'react';
import { ArrowUpRight, Layers } from 'lucide-react';
import type { Locale, WorkItem } from '../types/portfolio';

export interface FeedCardProps {
  item: WorkItem;
  locale: Locale;
  itemHref: string;
  priority?: boolean;
  isHiddenSource?: boolean;
  onSelect: (item: WorkItem, sourceRect?: DOMRect) => void;
}

/**
 * Pure recent.design media card: 8px radius, intrinsic aspect-ratio, 1px hairline ring,
 * tactile 0.97 active press, restrained corner overlays, and ZERO Save/Bookmark UI.
 */
export function FeedCard({
  item,
  locale,
  itemHref,
  priority = false,
  isHiddenSource = false,
  onSelect,
}: FeedCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const cover = item.media[0];
  const externalUrl = item.liveUrl || item.repoUrl;
  const mediaCount = item.media.length;

  const handleOpen = (event: MouseEvent<HTMLAnchorElement>) => {
    if (
      event.button !== 0 ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    ) {
      return;
    }
    event.preventDefault();
    onSelect(item, cardRef.current?.getBoundingClientRect());
  };

  return (
    <article className="feed-item">
      <div
        ref={cardRef}
        className={`feed-card${isHiddenSource ? ' is-hidden-source' : ''}`}
        style={{ aspectRatio: String(item.aspectRatio) }}
      >
        {cover && (
          <img
            className="feed-card__media"
            src={cover.src}
            alt={cover.alt[locale]}
            width={cover.width}
            height={cover.height}
            loading={priority ? 'eager' : 'lazy'}
            decoding="async"
            fetchPriority={priority ? 'high' : 'auto'}
          />
        )}

        <a
          href={itemHref}
          className="feed-card__hit"
          aria-label={
            locale === 'zh'
              ? `查看作品详情：${item.title.zh}`
              : `Inspect project: ${item.title.en}`
          }
          onClick={handleOpen}
        />

        <div className="feed-card__ring" aria-hidden="true" />

        <div className="feed-card__overlay">
          {(mediaCount > 1 || item.badge) && (
            <div className="feed-card__top-right">
              {item.badge && (
                <span className="feed-card__badge">
                  {item.badge === 'live' && (
                    <span className="status-dot" aria-hidden="true" />
                  )}
                  <span>{item.badge}</span>
                </span>
              )}
              {mediaCount > 1 && (
                <span
                  className="feed-card__badge tabular-nums"
                  aria-label={
                    locale === 'zh'
                      ? `${mediaCount} 张图片`
                      : `${mediaCount} images`
                  }
                >
                  <Layers size={11} strokeWidth={1.75} aria-hidden="true" />
                  <span>{mediaCount}</span>
                </span>
              )}
            </div>
          )}

          <div className="feed-card__bottom-left">
            <span className="feed-card__emblem" aria-hidden="true">
              {item.monogram}
            </span>
            <span className="feed-card__caption-pill">
              {item.shortTitle[locale]}
            </span>
          </div>
        </div>

        {externalUrl && (
          <a
            href={externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="feed-card__ext"
            aria-label={
              locale === 'zh'
                ? `在新标签页打开 ${item.shortTitle.zh}`
                : `Open ${item.shortTitle.en} in a new tab`
            }
            title={item.liveUrl ? (locale === 'zh' ? '在线体验' : 'Open live site') : 'GitHub'}
            onClick={(event) => event.stopPropagation()}
          >
            <ArrowUpRight size={14} strokeWidth={1.75} aria-hidden="true" />
          </a>
        )}
      </div>
    </article>
  );
}
