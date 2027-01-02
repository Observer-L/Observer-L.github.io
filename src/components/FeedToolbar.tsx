import { useEffect, useId, useRef, useState } from 'react';
import { Check, ChevronDown } from 'lucide-react';
import type { CategoryId, Locale, LocalizedText, SortId } from '../types/portfolio';
import { useScrollFadeMask } from '../hooks/useScrollFadeMask';

interface CategoryOption {
  id: CategoryId;
  label: LocalizedText;
}

interface SortOption {
  id: SortId;
  label: LocalizedText;
}

const CATEGORIES: CategoryOption[] = [
  { id: 'all', label: { zh: '全部', en: 'All' } },
  { id: 'creative-tools', label: { zh: '创意工具', en: 'Creative Tools' } },
  { id: 'ai-film', label: { zh: 'AI 与影视', en: 'AI & Film' } },
  { id: 'visual-looks', label: { zh: '视觉风格', en: 'Visual Looks' } },
  { id: 'web-apps', label: { zh: 'Web 与应用', en: 'Web & Apps' } },
  { id: 'data-viz', label: { zh: '数据可视化', en: 'Data Viz' } },
];

const SORT_OPTIONS: SortOption[] = [
  { id: 'recent', label: { zh: '最近更新', en: 'Recent' } },
  { id: 'featured', label: { zh: '精选推荐', en: 'Featured' } },
  { id: 'popular', label: { zh: '最多星标', en: 'Popular' } },
];

export interface FeedToolbarProps {
  category: CategoryId;
  sort: SortId;
  locale: Locale;
  showCategories?: boolean;
  onCategoryChange: (cat: CategoryId) => void;
  onSortChange: (sort: SortId) => void;
}

/**
 * Sticky 60px filter & sort toolbar with a 24px horizontal scroll-fade pill rail
 * and raised-white Sort popover dropdown.
 */
export function FeedToolbar({
  category,
  sort,
  locale,
  showCategories = true,
  onCategoryChange,
  onSortChange,
}: FeedToolbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuWrapRef = useRef<HTMLDivElement | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const menuId = useId();

  const {
    ref: railRef,
    fadeStart,
    fadeEnd,
  } = useScrollFadeMask<HTMLDivElement>('x', [locale, showCategories]);

  useEffect(() => {
    if (!menuOpen) return;

    const closeIfOutside = (target: EventTarget | null) => {
      if (
        menuWrapRef.current &&
        target instanceof Node &&
        !menuWrapRef.current.contains(target)
      ) {
        setMenuOpen(false);
      }
    };

    const handlePointerDown = (event: PointerEvent) => {
      closeIfOutside(event.target);
    };

    const handleClick = (event: MouseEvent) => {
      closeIfOutside(event.target);
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      if (document.querySelector('[role="dialog"]')) {
        setMenuOpen(false);
        return;
      }
      event.stopPropagation();
      setMenuOpen(false);
      triggerRef.current?.focus();
    };

    let dialogObserver: MutationObserver | null = null;
    if (typeof MutationObserver !== 'undefined') {
      dialogObserver = new MutationObserver(() => {
        if (document.querySelector('[role="dialog"]')) {
          setMenuOpen(false);
        }
      });
      dialogObserver.observe(document.body, { childList: true, subtree: true });
    }

    document.addEventListener('pointerdown', handlePointerDown, { capture: true });
    document.addEventListener('click', handleClick, { capture: true });
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      dialogObserver?.disconnect();
      document.removeEventListener('pointerdown', handlePointerDown, { capture: true });
      document.removeEventListener('click', handleClick, { capture: true });
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [menuOpen]);

  const activeSortOption =
    SORT_OPTIONS.find((option) => option.id === sort) ?? SORT_OPTIONS[0];

  return (
    <div
      className={`feed-toolbar${showCategories ? '' : ' feed-toolbar--sort-only'}`}
      role="region"
      aria-label={locale === 'zh' ? '筛选与排序' : 'Filter and sort'}
    >
      {showCategories && (
        <div
          ref={railRef}
          className="pill-rail"
          role="group"
          aria-label={locale === 'zh' ? '作品分类' : 'Work categories'}
          data-fade-start={fadeStart ? 'true' : 'false'}
          data-fade-end={fadeEnd ? 'true' : 'false'}
        >
          {CATEGORIES.map((cat) => {
            const isActive = category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                className={`pill${isActive ? ' is-active' : ''}`}
                aria-pressed={isActive}
                onClick={() => onCategoryChange(cat.id)}
              >
                {cat.label[locale]}
              </button>
            );
          })}
        </div>
      )}

      <div ref={menuWrapRef} className="sort-menu">
        <button
          ref={triggerRef}
          type="button"
          className="btn btn--raised sort-menu__trigger"
          aria-haspopup="menu"
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? menuId : undefined}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span>{activeSortOption.label[locale]}</span>
          <span className="sort-menu__caret" aria-hidden="true">
            <ChevronDown size={14} strokeWidth={1.75} />
          </span>
        </button>

        {menuOpen && (
          <div
            id={menuId}
            className="sort-menu__popover"
            role="menu"
            aria-label={locale === 'zh' ? '排序方式' : 'Sort order'}
          >
            {SORT_OPTIONS.map((option) => {
              const isSelected = option.id === sort;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="menuitemradio"
                  aria-checked={isSelected}
                  className="sort-menu__item"
                  onClick={() => {
                    onSortChange(option.id);
                    setMenuOpen(false);
                    triggerRef.current?.focus();
                  }}
                >
                  <span>{option.label[locale]}</span>
                  {isSelected && (
                    <span className="sort-menu__check" aria-hidden="true">
                      <Check size={14} strokeWidth={1.75} />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
