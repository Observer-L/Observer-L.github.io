import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { AnimatePresence, m } from 'motion/react';
import type { MouseEvent } from 'react';
import type { EssayGroupId, EssayItem, Locale, LocalizedText } from '../types/portfolio';
import { CopyButton } from './CopyButton';

export interface EssayReaderProps {
  essay: EssayItem | null;
  essays: EssayItem[];
  locale: Locale;
  onClose: () => void;
  onNavigate: (essay: EssayItem) => void;
}

const GROUP_LABELS: Record<EssayGroupId, LocalizedText> = {
  'ai-tech': { zh: 'AI 与科技批判', en: 'AI & Tech Critique' },
  'design-systems': { zh: '设计、系统与方法', en: 'Design, Systems & Craft' },
  'digital-society': { zh: '数字社会与观察', en: 'Digital Society & Notes' },
};

function getEssayPermalink(slug: string, locale: Locale): string {
  if (typeof window === 'undefined') {
    return `https://observer-l.github.io/?view=writing&essay=${encodeURIComponent(slug)}${locale === 'en' ? '&lang=en' : ''}`;
  }
  const url = new URL(window.location.href);
  url.searchParams.set('view', 'writing');
  url.searchParams.set('essay', slug);
  url.searchParams.delete('item');
  if (locale === 'en') {
    url.searchParams.set('lang', 'en');
  } else {
    url.searchParams.delete('lang');
  }
  return url.toString();
}

export function EssayReader({
  essay,
  essays,
  locale,
  onClose,
  onNavigate,
}: EssayReaderProps) {
  const [fadeStart, setFadeStart] = useState(false);
  const [fadeEnd, setFadeEnd] = useState(false);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const currentIndex = useMemo(() => {
    if (!essay) return -1;
    return essays.findIndex((candidate) => candidate.slug === essay.slug);
  }, [essay, essays]);

  const prevEssay = currentIndex > 0 ? essays[currentIndex - 1] : null;
  const nextEssay =
    currentIndex >= 0 && currentIndex < essays.length - 1
      ? essays[currentIndex + 1]
      : null;

  // Scroll reader & drawer back to top when switching essays
  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = 0;
    }
    if (stageRef.current) {
      stageRef.current.scrollTop = 0;
    }
    if (dialogRef.current && window.innerWidth < 1024) {
      dialogRef.current.scrollTop = 0;
    }
  }, [essay?.slug]);

  const isOpen = essay !== null;

  useEffect(() => {
    if (isOpen && dialogRef.current) {
      dialogRef.current.focus({ preventScroll: true });
    }
  }, [isOpen]);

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
    if (!essay) return;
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
  }, [essay, updateBodyFade]);

  useEffect(() => {
    if (!essay) return;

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
        if (prevEssay) {
          onNavigate(prevEssay);
        }
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        if (nextEssay) {
          onNavigate(nextEssay);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [essay, prevEssay, nextEssay, onClose, onNavigate]);

  const handleStageClick = useCallback(
    (event: MouseEvent<HTMLDivElement>) => {
      if (event.target === event.currentTarget) {
        onClose();
      }
    },
    [onClose],
  );

  const renderTopControls = (variantClass: string) => (
    <div className={`inspector__topbar ${variantClass}`}>
      <button
        type="button"
        className="btn btn--soft btn--icon"
        onClick={onClose}
        aria-label={locale === 'zh' ? '关闭阅读器' : 'Close reader'}
        title={locale === 'zh' ? '关闭 (ESC)' : 'Close (ESC)'}
      >
        <X size={15} strokeWidth={1.75} />
      </button>

      <div className="inspector__nav-group">
        <button
          type="button"
          className="btn btn--soft btn--icon"
          onClick={() => prevEssay && onNavigate(prevEssay)}
          disabled={!prevEssay}
          aria-label={locale === 'zh' ? '上一篇随笔' : 'Previous essay'}
          title={locale === 'zh' ? '上一篇 (←)' : 'Previous (←)'}
        >
          <ArrowLeft size={15} strokeWidth={1.75} />
        </button>
        <button
          type="button"
          className="btn btn--soft btn--icon"
          onClick={() => nextEssay && onNavigate(nextEssay)}
          disabled={!nextEssay}
          aria-label={locale === 'zh' ? '下一篇随笔' : 'Next essay'}
          title={locale === 'zh' ? '下一篇 (→)' : 'Next (→)'}
        >
          <ArrowRight size={15} strokeWidth={1.75} />
        </button>
      </div>
    </div>
  );

  const groupLabel = essay ? GROUP_LABELS[essay.group][locale] : '';
  const readingTimeText = essay
    ? locale === 'zh'
      ? `约 ${essay.readMinutes} 分钟`
      : `~${essay.readMinutes} min`
    : '';

  return (
    <AnimatePresence>
      {essay && (
        <m.div
          key="essay-reader-root"
          ref={dialogRef}
          className="inspector"
          role="dialog"
          aria-modal="true"
          aria-label={essay.title[locale]}
          tabIndex={-1}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16, ease: [0.2, 0, 0, 1] }}
          style={{ animation: 'none', outline: 'none' }}
        >
          {/* Mobile sticky bar */}
          {renderTopControls('inspector__mobile-bar')}

          {/* Zone 3 frosted backdrop */}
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
                  <div className="inspector__title-group">
                    <div className="inspector__eyebrow">{groupLabel}</div>
                    <h2 className="inspector__title">{essay.title[locale]}</h2>
                    {essay.subtitle && (
                      <p className="inspector__subtitle">{essay.subtitle[locale]}</p>
                    )}
                  </div>
                </div>

                <div className="inspector__summary">
                  <p>{essay.excerpt[locale]}</p>
                </div>

                <div className="inspector__actions">
                  <CopyButton
                    text={getEssayPermalink(essay.slug, locale)}
                    label={locale === 'zh' ? '复制链接' : 'Copy Link'}
                    copiedLabel={locale === 'zh' ? '已复制链接' : 'Link Copied'}
                    variant="soft"
                  />
                </div>

                <dl className="inspector__spec-list">
                  <div className="inspector__spec-row">
                    <dt className="inspector__spec-label">
                      {locale === 'zh' ? '发布日期' : 'Published'}
                    </dt>
                    <dd className="inspector__spec-value mono">{essay.date}</dd>
                  </div>
                  <div className="inspector__spec-row">
                    <dt className="inspector__spec-label">
                      {locale === 'zh' ? '阅读时长' : 'Reading Time'}
                    </dt>
                    <dd className="inspector__spec-value mono">{readingTimeText}</dd>
                  </div>
                  {currentIndex >= 0 && (
                    <div className="inspector__spec-row">
                      <dt className="inspector__spec-label">
                        {locale === 'zh' ? '归档篇目' : 'Index'}
                      </dt>
                      <dd className="inspector__spec-value mono">
                        {String(currentIndex + 1).padStart(2, '0')} /{' '}
                        {String(essays.length).padStart(2, '0')}
                      </dd>
                    </div>
                  )}
                  {locale === 'en' && (
                    <div className="inspector__spec-row">
                      <dt className="inspector__spec-label">Original</dt>
                      <dd className="inspector__spec-value">Chinese archive</dd>
                    </div>
                  )}
                </dl>

                <div className="inspector__keys" aria-hidden="true">
                  <span>← → {locale === 'zh' ? '上下篇' : 'Prev / Next'}</span>
                  <span>ESC {locale === 'zh' ? '关闭' : 'Close'}</span>
                </div>
              </div>
            </div>
          </m.aside>

          {/* Zone 3: Editorial Reading Stage */}
          <div
            ref={stageRef}
            className="reader__stage"
            data-scroll-lock-scroll=""
            onClick={handleStageClick}
          >
            <m.article
              key={essay.slug}
              className="reader__article"
              initial={{ opacity: 0, y: 8, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              style={{ animation: 'none' }}
            >
              <header className="reader__header">
                <div className="inspector__eyebrow">
                  {groupLabel} · {essay.date} · ~{essay.readMinutes} min
                </div>
                <h2 className="reader__title">{essay.title[locale]}</h2>
                {essay.subtitle ? (
                  <p className="reader__subtitle">{essay.subtitle[locale]}</p>
                ) : locale === 'en' ? (
                  <p className="reader__subtitle">{essay.title.zh}</p>
                ) : null}
              </header>

              {essay.coverSrc && (
                <figure className="reader__cover">
                  <img
                    src={essay.coverSrc}
                    alt={essay.title[locale]}
                    loading="eager"
                    decoding="async"
                  />
                </figure>
              )}

              <div
                className="reader__prose"
                style={{ fontSize: '14.5px', lineHeight: 1.75 }}
              >
                {essay.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </m.article>
          </div>
        </m.div>
      )}
    </AnimatePresence>
  );
}

export default EssayReader;
