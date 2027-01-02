import type { Locale } from '../types/portfolio';

export interface LangToggleProps {
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
}

export function LangToggle({ locale, onLocaleChange }: LangToggleProps) {
  return (
    <div
      className="lang-toggle"
      role="group"
      aria-label={locale === 'zh' ? '切换语言' : 'Switch language'}
    >
      <button
        type="button"
        className={`lang-toggle__btn${locale === 'zh' ? ' is-active' : ''}`}
        aria-pressed={locale === 'zh'}
        onClick={() => onLocaleChange('zh')}
      >
        中
      </button>
      <button
        type="button"
        className={`lang-toggle__btn${locale === 'en' ? ' is-active' : ''}`}
        aria-pressed={locale === 'en'}
        onClick={() => onLocaleChange('en')}
      >
        EN
      </button>
    </div>
  );
}

export interface PageHeaderProps {
  title: string;
  tagline?: string;
  locale: Locale;
  onLocaleChange: (next: Locale) => void;
  githubUrl: string;
  /** Use "p" on views that render their own semantic <h1> (e.g. InfoView). */
  headingAs?: 'h1' | 'p';
}

function GitHubGlyph() {
  return (
    <svg
      width="14"
      height="14"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
    </svg>
  );
}

/**
 * Compact 28px inline desktop header with title, muted tagline, and right trailing
 * language switch + dashed GitHub circle link.
 */
export function PageHeader({
  title,
  tagline,
  locale,
  onLocaleChange,
  githubUrl,
  headingAs = 'h1',
}: PageHeaderProps) {
  const TitleTag = headingAs;

  return (
    <header className="page-header">
      <div className="page-header__lead">
        <TitleTag className="page-header__title">{title}</TitleTag>
        {tagline && <p className="page-header__tagline">{tagline}</p>}
      </div>

      <div className="page-header__trailing">
        <LangToggle locale={locale} onLocaleChange={onLocaleChange} />
        <a
          href={githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn--dashed btn--icon"
          aria-label={locale === 'zh' ? '访问 Observer-L 的 GitHub 主页' : 'Visit Observer-L on GitHub'}
          title="GitHub (@Observer-L)"
        >
          <GitHubGlyph />
        </a>
      </div>
    </header>
  );
}
