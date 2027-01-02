import type { Locale, NowWidgetItem, ProfileData, ViewId } from '../types/portfolio';

export interface NowWidgetProps {
  profile: ProfileData;
  locale: Locale;
  onOpenWork: (workSlug: string, sourceRect?: DOMRect) => void;
  onSelectView: (view: ViewId) => void;
}

/**
 * Embedded right-column utility card (recent.design Column-N slot 1 pattern)
 * presenting live projects, active tracks, and the legacy archive note link.
 */
export function NowWidget({
  profile,
  locale,
  onOpenWork,
  onSelectView,
}: NowWidgetProps) {
  const handleItemAction = (
    item: NowWidgetItem,
    element: HTMLButtonElement,
  ) => {
    if (item.workSlug) {
      onOpenWork(item.workSlug, element.getBoundingClientRect());
      return;
    }
    if (item.view) {
      onSelectView(item.view);
    }
  };

  return (
    <section
      className="now-widget"
      aria-label={locale === 'zh' ? '近期动态与精选索引' : 'Now and highlights'}
    >
      <div className="now-widget__header">
        <h2 className="now-widget__title">
          {locale === 'zh' ? '近期动态' : 'Now & Highlights'}
        </h2>
        <span className="now-widget__meta">2026–2027</span>
      </div>

      <div className="now-widget__list">
        {profile.nowItems.map((item) => {
          if (item.href && !item.workSlug && !item.view) {
            return (
              <a
                key={item.id}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="now-widget__row"
              >
                <span className="now-widget__row-label">{item.label[locale]}</span>
                <span className="now-widget__row-val">{item.meta} ↗</span>
              </a>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              className="now-widget__row"
              onClick={(event) => handleItemAction(item, event.currentTarget)}
            >
              <span className="now-widget__row-label">{item.label[locale]}</span>
              <span className="now-widget__row-val">{item.meta}</span>
            </button>
          );
        })}

        <button
          type="button"
          className="now-widget__row"
          onClick={() => onSelectView('info')}
          title={profile.legacyArchiveNote[locale]}
        >
          <span className="now-widget__row-label" style={{ color: 'var(--ink-secondary)' }}>
            {locale === 'zh' ? '关于 · 2017–2019 历史归档' : 'Info · 2017–2019 legacy archive'}
          </span>
          <span className="now-widget__row-val">backup →</span>
        </button>
      </div>
    </section>
  );
}
