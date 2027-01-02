import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  X,
} from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import type { MouseEvent, TouchEvent } from 'react';
import type { CategoryId, Locale, LocalizedText, WorkItem } from '../types/portfolio';
import { CopyButton } from './CopyButton';

export interface ItemInspectorProps {
  item: WorkItem | null;
  items: WorkItem[];
  locale: Locale;
  sourceRect?: DOMRect | null;
  onClose: () => void;
  onNavigate: (item: WorkItem) => void;
}

const CATEGORY_LABELS: Record<Exclude<CategoryId, 'all'>, LocalizedText> = {
  'creative-tools': { zh: '创意工具', en: 'Creative Tools' },
  'ai-film': { zh: 'AI 影像', en: 'AI & Film' },
  'visual-looks': { zh: '视觉质感', en: 'Visual Looks' },
  'web-apps': { zh: 'Web 应用', en: 'Web & Apps' },
  'data-viz': { zh: '数据可视化', en: 'Data Viz' },
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function getWorkPermalink(slug: string, locale: Locale): string {
  if (typeof window === 'undefined') {
    return `https://observer-l.github.io/?item=${encodeURIComponent(slug)}${locale === 'en' ? '&lang=en' : ''}`;
  }
  const url = new URL(window.location.href);
  url.searchParams.set('item', slug);
  url.searchParams.delete('essay');
  if (locale === 'en') {
    url.searchParams.set('lang', 'en');
  } else {
    url.searchParams.delete('lang');
  }
  return url.toString();
}

export function ItemInspector({
  item,
  items,
  locale,
  sourceRect,
  onClose,
  onNavigate,
}: ItemInspectorProps) {
  const [slideState, setSlideState] = useState<{ slug: string; index: number }>({
    slug: '',
    index: 0,
  });
  const [fadeStart, setFadeStart] = useState(false);
  const [fadeEnd, setFadeEnd] = useState(false);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const wasOpenRef = useRef(false);

  const currentIndex = useMemo(() => {
    if (!item) return -1;
    return items.findIndex((candidate) => candidate.slug === item.slug);
  }, [item, items]);

  const prevItem = currentIndex > 0 ? items[currentIndex - 1] : null;
  const nextItem =
    currentIndex >= 0 && currentIndex < items.length - 1
      ? items[currentIndex + 1]
      : null;

  const isOpen = item !== null;
  const isFirstOpen = isOpen && !wasOpenRef.current;

  useEffect(() => {
    wasOpenRef.current = isOpen;
    if (!isOpen) {
      setSlideState({ slug: '', index: 0 });
    }
  }, [isOpen]);

  // Scroll drawer & mobile sheet back to top on item change
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
    if (dialogRef.current && window.innerWidth < 1024) {
      dialogRef.current.scrollTop = 0;
    }
  }, [item?.slug]);

  // Focus dialog container cleanly on initial open
  useEffect(() => {
    if (isOpen && dialogRef.current) {
      dialogRef.current.focus({ preventScroll: true });
    }
  }, [isOpen]);

  // Scroll-fade detector for the metadata drawer body
  const updateBodyFade = useCallback(() => {
    const el = bodyRef.current;
    if (!el) {
      setFadeStart(false);
      setFadeEnd(false);
      return;
    }
    const overflow = el.scrollHeight - el.clientHeight > 4;
    if (!overflow) {
      setFadeStart(false);
      setFadeEnd(false);
      return;
    }
    setFadeStart(el.scrollTop > 4);
    setFadeEnd(el.scrollTop + el.clientHeight < el.scrollHeight - 4);
  }, []);

  useEffect(() => {
    if (!item) return;
    const el = bodyRef.current;
    if (!el) return;

    updateBodyFade();
    el.addEventListener('scroll', updateBodyFade, { passive: true });
    const observer = new ResizeObserver(updateBodyFade);
    observer.observe(el);

    return () => {
      el.removeEventListener('scroll', updateBodyFade);
      observer.disconnect();
    };
  }, [item, updateBodyFade]);

  const mediaList = item?.media ?? [];
  const activeSlug = item?.slug ?? '';
  const rawSlideIndex = slideState.slug === activeSlug ? slideState.index : 0;
  const safeSlideIndex = Math.min(rawSlideIndex, Math.max(0, mediaList.length - 1));
  const activeMedia = mediaList[safeSlideIndex] ?? mediaList[0] ?? null;
  const hasMultipleSlides = mediaList.length > 1;

  const setSlideIndexForCurrent = useCallback(
    (nextIndex: number) => {
      if (!activeSlug) return;
      const bounded = clamp(nextIndex, 0, Math.max(0, mediaList.length - 1));
      setSlideState({ slug: activeSlug, index: bounded });
    },
    [activeSlug, mediaList.length],
  );

  const goPrevSlide = useCallback(() => {
    setSlideIndexForCurrent(safeSlideIndex - 1);
  }, [safeSlideIndex, setSlideIndexForCurrent]);

  const goNextSlide = useCallback(() => {
    setSlideIndexForCurrent(safeSlideIndex + 1);
  }, [safeSlideIndex, setSlideIndexForCurrent]);

  // Keyboard shortcuts: Escape closes, ArrowLeft/ArrowRight navigate slides then items
  useEffect(() => {
    if (!item) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault();
        if (safeSlideIndex > 0) {
          setSlideIndexForCurrent(safeSlideIndex - 1);
        } else if (prevItem) {
          onNavigate(prevItem);
        }
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        if (safeSlideIndex < mediaList.length - 1) {
          setSlideIndexForCurrent(safeSlideIndex + 1);
        } else if (nextItem) {
          onNavigate(nextItem);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [
    item,
    safeSlideIndex,
    mediaList.length,
    prevItem,
    nextItem,
    onClose,
    onNavigate,
    setSlideIndexForCurrent,
  ]);

  // Compute subtle FLIP-inspired arrival vector from sourceRect on desktop initial open
  const frameInitial = useMemo(() => {
    if (
      isFirstOpen &&
      sourceRect &&
      typeof window !== 'undefined' &&
      window.innerWidth >= 1024
    ) {
      const stageLeft = Math.max(16, window.innerWidth / 2 - 824) + 252 + 292;
      const stageCenterX = stageLeft + Math.max(200, window.innerWidth - stageLeft) / 2;
      const stageCenterY = window.innerHeight / 2;
      const srcCenterX = sourceRect.left + sourceRect.width / 2;
      const srcCenterY = sourceRect.top + sourceRect.height / 2;

      return {
        opacity: 0,
        scale: 0.94,
        x: clamp((srcCenterX - stageCenterX) * 0.25, -120, 120),
        y: clamp((srcCenterY - stageCenterY) * 0.25, -80, 80),
      };
    }

    return {
      opacity: 0,
      scale: 0.97,
      x: 0,
      y: 0,
    };
  }, [isFirstOpen, sourceRect]);

  const handleStageBackgroundClick = useCallback(
    (event: MouseEvent<HTMLElement>) => {
      if (event.target === event.currentTarget) {
        onClose();
      }
    },
    [onClose],
  );

  const handleTouchStart = useCallback(
    (event: TouchEvent<HTMLDivElement>) => {
      if (!hasMultipleSlides || event.touches.length !== 1) return;
      const touch = event.touches[0];
      touchStartRef.current = { x: touch.clientX, y: touch.clientY };
    },
    [hasMultipleSlides],
  );

  const handleTouchEnd = useCallback(
    (event: TouchEvent<HTMLDivElement>) => {
      if (!hasMultipleSlides || !touchStartRef.current) return;
      const touch = event.changedTouches[0];
      const dx = touch.clientX - touchStartRef.current.x;
      const dy = touch.clientY - touchStartRef.current.y;
      touchStartRef.current = null;

      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.2) {
        if (dx < 0) {
          goNextSlide();
        } else {
          goPrevSlide();
        }
      }
    },
    [hasMultipleSlides, goNextSlide, goPrevSlide],
  );

  const renderTopControls = (variantClass: string) => (
    <div className={`inspector__topbar ${variantClass}`}>
      <button
        type="button"
        className="btn btn--soft btn--icon"
        onClick={onClose}
        aria-label={locale === 'zh' ? '关闭详情' : 'Close inspector'}
        title={locale === 'zh' ? '关闭 (ESC)' : 'Close (ESC)'}
      >
        <X size={15} strokeWidth={1.75} />
      </button>

      <div className="inspector__nav-group">
        <button
          type="button"
          className="btn btn--soft btn--icon"
          onClick={() => prevItem && onNavigate(prevItem)}
          disabled={!prevItem}
          aria-label={locale === 'zh' ? '上一件作品' : 'Previous work'}
          title={locale === 'zh' ? '上一件 (←)' : 'Previous (←)'}
        >
          <ArrowLeft size={15} strokeWidth={1.75} />
        </button>
        <button
          type="button"
          className="btn btn--soft btn--icon"
          onClick={() => nextItem && onNavigate(nextItem)}
          disabled={!nextItem}
          aria-label={locale === 'zh' ? '下一件作品' : 'Next work'}
          title={locale === 'zh' ? '下一件 (→)' : 'Next (→)'}
        >
          <ArrowRight size={15} strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );

  return (
    <AnimatePresence>
      {item && (
        <m.div
          key="item-inspector-root"
          ref={dialogRef}
          className="inspector"
          role="dialog"
          aria-modal="true"
          aria-label={item.title[locale]}
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
          style={{ animation: 'none', outline: 'none' }}
        >
          {/* Mobile sticky top bar (<1024px) */}
          {renderTopControls('inspector__mobile-bar')}

          {/* Zone 3: Desktop frosted backdrop veil */}
          <div
            className="inspector__backdrop"
            onClick={onClose}
            aria-hidden="true"
            style={{ animation: 'none' }}
          />

          {/* Zone 2: 292px Metadata Drawer */}
          <m.aside
            className="inspector__drawer"
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            style={{ animation: 'none' }}
          >
            {renderTopControls('inspector__desktop-bar')}

            <div className="inspector__body-wrap">
              <div
                ref={bodyRef}
                className="inspector__body"
                data-scroll-lock-scroll=""
                data-fade-start={String(fadeStart)}
                data-fade-end={String(fadeEnd)}
              >
                <div className="inspector__identity">
                  <div
                    className="inspector__emblem"
                    style={{ width: 48, height: 48 }}
                    aria-hidden="true"
                  >
                    {item.monogram}
                  </div>

                  <div className="inspector__title-group">
                    <div className="inspector__eyebrow">
                      {CATEGORY_LABELS[item.category][locale]} · {item.year}
                      {item.badge === 'live' && (
                        <span className="nav-badge nav-badge--live">live</span>
                      )}
                      {item.badge === 'new' && (
                        <span className="nav-badge nav-badge--new">new</span>
                      )}
                    </div>
                    <h2 className="inspector__title">{item.title[locale]}</h2>
                    <p className="inspector__subtitle">{item.subtitle[locale]}</p>
                  </div>
                </div>

                {item.summary.length > 0 && (
                  <div className="inspector__summary">
                    {item.summary.map((para, idx) => (
                      <p key={idx}>{para[locale]}</p>
                    ))}
                  </div>
                )}

                <div className="inspector__actions">
                  {item.liveUrl && (
                    <a
                      className="btn btn--solid"
                      href={item.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>{locale === 'zh' ? '在线体验' : 'Live'}</span>
                      <ArrowUpRight size={14} strokeWidth={1.75} />
                    </a>
                  )}
                  {item.repoUrl && (
                    <a
                      className={item.liveUrl ? 'btn btn--raised' : 'btn btn--solid'}
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <span>GitHub</span>
                      <ArrowUpRight size={14} strokeWidth={1.75} />
                    </a>
                  )}
                  {item.installCmd ? (
                    <CopyButton
                      text={item.installCmd}
                      label={item.installCmd}
                      copiedLabel={locale === 'zh' ? '已复制命令' : 'Copied'}
                      mono
                      variant="soft"
                    />
                  ) : (
                    <CopyButton
                      text={getWorkPermalink(item.slug, locale)}
                      label={locale === 'zh' ? '复制链接' : 'Copy Link'}
                      copiedLabel={locale === 'zh' ? '已复制链接' : 'Link Copied'}
                      variant="soft"
                    />
                  )}
                </div>

                {item.specs.length > 0 && (
                  <dl className="inspector__spec-list">
                    {item.specs.map((spec, idx) => (
                      <div key={idx} className="inspector__spec-row">
                        <dt className="inspector__spec-label">{spec.label[locale]}</dt>
                        {spec.href ? (
                          <dd style={{ margin: 0, textAlign: 'right' }}>
                            <a
                              className={`inspector__spec-value${spec.mono ? ' mono' : ''}`}
                              href={spec.href}
                              target="_blank"
                              rel="noopener noreferrer"
                            >
                              {spec.value[locale]}
                            </a>
                          </dd>
                        ) : (
                          <dd className={`inspector__spec-value${spec.mono ? ' mono' : ''}`}>
                            {spec.value[locale]}
                          </dd>
                        )}
                      </div>
                    ))}
                  </dl>
                )}

                {item.tags.length > 0 && (
                  <div className="inspector__tags" aria-label={locale === 'zh' ? '标签' : 'Tags'}>
                    {item.tags.map((tag) => (
                      <span key={tag} className="inspector__tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="inspector__keys" aria-hidden="true">
                  <span>← → {locale === 'zh' ? '切换' : 'Navigate'}</span>
                  <span>ESC {locale === 'zh' ? '关闭' : 'Close'}</span>
                </div>
              </div>
            </div>
          </m.aside>

          {/* Zone 3: Elevated Centered Media Stage */}
          <div
            className="inspector__stage"
            onClick={handleStageBackgroundClick}
          >
            <div
              className="inspector__media-shell"
              onClick={handleStageBackgroundClick}
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
            >
              {activeMedia && (
                <m.div
                  key={item.slug}
                  className="inspector__frame"
                  initial={frameInitial}
                  animate={{ opacity: 1, scale: 1, x: 0, y: 0 }}
                  transition={{ type: 'spring', stiffness: 360, damping: 32, mass: 0.85 }}
                  style={{ animation: 'none' }}
                >
                  <m.img
                    key={activeMedia.src}
                    className="inspector__img"
                    src={activeMedia.src}
                    alt={activeMedia.alt[locale]}
                    width={activeMedia.width}
                    height={activeMedia.height}
                    draggable={false}
                    initial={{ opacity: 0.45 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.14, ease: [0.2, 0, 0, 1] }}
                  />
                </m.div>
              )}
            </div>

            {(hasMultipleSlides || activeMedia?.caption) && (
              <div className="inspector__stage-bar">
                {activeMedia?.caption && (
                  <span className="inspector__caption">
                    {activeMedia.caption[locale]}
                  </span>
                )}

                {hasMultipleSlides && (
                  <div
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '8px',
                      flexShrink: 0,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    <button
                      type="button"
                      className="btn btn--soft btn--icon"
                      onClick={goPrevSlide}
                      disabled={safeSlideIndex === 0}
                      aria-label={locale === 'zh' ? '上一张图片' : 'Previous slide'}
                    >
                      <ChevronLeft size={15} strokeWidth={1.75} />
                    </button>

                    <span className="inspector__slide-counter">
                      {safeSlideIndex + 1} / {mediaList.length}
                    </span>

                    <button
                      type="button"
                      className="btn btn--soft btn--icon"
                      onClick={goNextSlide}
                      disabled={safeSlideIndex === mediaList.length - 1}
                      aria-label={locale === 'zh' ? '下一张图片' : 'Next slide'}
                    >
                      <ChevronRight size={15} strokeWidth={1.75} />
                    </button>
                  </div>
                )}
              </div>
            )}

            {hasMultipleSlides && (
              <div
                className="inspector__thumbs"
                role="group"
                aria-label={locale === 'zh' ? '图片缩略图' : 'Gallery thumbnails'}
              >
                {mediaList.map((media, idx) => (
                  <button
                    key={media.src}
                    type="button"
                    className={`inspector__thumb${idx === safeSlideIndex ? ' is-active' : ''}`}
                    onClick={() => setSlideIndexForCurrent(idx)}
                    aria-label={
                      locale === 'zh'
                        ? `切换到第 ${idx + 1} 张：${media.alt.zh}`
                        : `View slide ${idx + 1}: ${media.alt.en}`
                    }
                    aria-pressed={idx === safeSlideIndex}
                  >
                    <img src={media.src} alt="" loading="eager" decoding="async" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

export default ItemInspector;
