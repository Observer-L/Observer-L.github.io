import type {
  EssayGroupId,
  EssayItem,
  Locale,
  LocalizedText,
} from '../types/portfolio';

export interface WritingViewProps {
  groups: { id: EssayGroupId; label: LocalizedText }[];
  essays: EssayItem[];
  locale: Locale;
  activeEssaySlug: string | null;
  onSelectEssay: (essay: EssayItem) => void;
}

export function WritingView({
  groups,
  essays,
  locale,
  activeEssaySlug,
  onSelectEssay,
}: WritingViewProps) {
  if (essays.length === 0) {
    return (
      <div className="feed-empty">
        {locale === 'zh' ? '暂无收录随笔。' : 'No essays available.'}
      </div>
    );
  }

  return (
    <div className="writing-groups">
      {groups.map((group) => {
        const groupEssays = essays.filter((essay) => essay.group === group.id);
        if (groupEssays.length === 0) {
          return null;
        }

        const headingId = `writing-group-${group.id}`;

        return (
          <section
            key={group.id}
            className="writing-group"
            aria-labelledby={headingId}
          >
            <header className="writing-group__header">
              <h2 id={headingId} className="writing-group__title">
                {group.label[locale]}
              </h2>
              <span className="writing-group__count">{groupEssays.length}</span>
            </header>

            <ol className="writing-list">
              {groupEssays.map((essay, idx) => {
                const isActive = activeEssaySlug === essay.slug;
                const rowIndex = String(idx + 1).padStart(2, '0');
                const dateStamp = `${essay.date.slice(0, 7)} · ${essay.readMinutes}m`;

                return (
                  <li
                    key={essay.id}
                    className="writing-row"
                    style={
                      isActive
                        ? {
                            backgroundColor: 'var(--bg-surface)',
                            borderRadius: 'var(--radius-md)',
                          }
                        : undefined
                    }
                  >
                    <button
                      type="button"
                      className="writing-row__hit"
                      onClick={() => onSelectEssay(essay)}
                      aria-label={
                        locale === 'zh'
                          ? `阅读《${essay.title.zh}》`
                          : `Read ${essay.title.en}`
                      }
                      aria-current={isActive ? 'true' : undefined}
                    />
                    <span className="writing-row__index" aria-hidden="true">
                      {rowIndex}
                    </span>
                    <span className="writing-row__title">
                      {essay.title[locale]}
                    </span>
                    <span className="writing-row__excerpt">
                      {essay.excerpt[locale]}
                    </span>
                    <span className="writing-row__date">{dateStamp}</span>
                  </li>
                );
              })}
            </ol>
          </section>
        );
      })}
    </div>
  );
}

export default WritingView;
