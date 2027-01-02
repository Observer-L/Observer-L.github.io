import { useEffect, useRef, useState } from 'react';
import type { MouseEvent, ReactNode } from 'react';
import { m } from 'motion/react';
import type { Locale, LocalizedText, ProfileData, ViewId } from '../types/portfolio';
import { useBodyScrollLock } from '../hooks/useBodyScrollLock';
import { useScrollFadeMask } from '../hooks/useScrollFadeMask';
import { ObserverLogo } from './ObserverLogo';
import { LangToggle } from './PageHeader';

interface NavItemDef {
  id: ViewId;
  label: LocalizedText;
  badge?: 'new';
  showEssayCount?: boolean;
}

interface NavGroupDef {
  id: string;
  label: LocalizedText;
  items: NavItemDef[];
}

const NAV_GROUPS: NavGroupDef[] = [
  {
    id: 'work',
    label: { zh: '作品', en: 'Work' },
    items: [
      { id: 'showcase', label: { zh: '作品集', en: 'Showcase' } },
      { id: 'tools', label: { zh: '工具', en: 'Tools' }, badge: 'new' },
      { id: 'archive', label: { zh: '归档', en: 'Archive' } },
    ],
  },
  {
    id: 'resources',
    label: { zh: '资源', en: 'Resources' },
    items: [
      { id: 'skills', label: { zh: '技能', en: 'Skills' } },
      { id: 'writing', label: { zh: '写作', en: 'Writing' }, showEssayCount: true },
      { id: 'info', label: { zh: '关于', en: 'Info' } },
    ],
  },
];

const ACTIVE_DOT_SPRING = {
  type: 'spring' as const,
  stiffness: 520,
  damping: 38,
};

export interface ShellProps {
  activeView: ViewId;
  locale: Locale;
  profile: ProfileData;
  essaysCount: number;
  isInspectorOpen: boolean;
  getViewHref: (view: ViewId) => string;
  onSelectView: (view: ViewId) => void;
  onLocaleChange: (next: Locale) => void;
  children: ReactNode;
}

function isPlainLeftClick(event: MouseEvent<HTMLAnchorElement>): boolean {
  return (
    event.button === 0 &&
    !event.metaKey &&
    !event.ctrlKey &&
    !event.shiftKey &&
    !event.altKey
  );
}

function BurgerIcon() {
  return (
    <svg className="burger-icon" viewBox="0 0 22 22" fill="none" aria-hidden="true">
      <line className="burger-icon__line burger-icon__line--top" x1="4" y1="7" x2="18" y2="7" />
      <line className="burger-icon__line burger-icon__line--mid" x1="4" y1="11" x2="18" y2="11" />
      <line className="burger-icon__line burger-icon__line--bot" x1="4" y1="15" x2="18" y2="15" />
    </svg>
  );
}

export function Shell({
  activeView,
  locale,
  profile,
  essaysCount,
  isInspectorOpen,
  getViewHref,
  onSelectView,
  onLocaleChange,
  children,
}: ShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const burgerBtnRef = useRef<HTMLButtonElement | null>(null);
  const drawerCloseBtnRef = useRef<HTMLButtonElement | null>(null);

  const {
    ref: sidebarScrollRef,
    fadeStart,
    fadeEnd,
  } = useScrollFadeMask<HTMLDivElement>('y', [locale, activeView]);

  useBodyScrollLock(mobileMenuOpen);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    drawerCloseBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
        window.requestAnimationFrame(() => {
          burgerBtnRef.current?.focus();
        });
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize, { passive: true });
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (view: ViewId, closeMobile: boolean) => (
    event: MouseEvent<HTMLAnchorElement>,
  ) => {
    if (!isPlainLeftClick(event)) return;
    event.preventDefault();
    onSelectView(view);
    if (closeMobile) {
      setMobileMenuOpen(false);
    }
  };

  const githubLink = profile.links.find((l) => l.id === 'github')?.href ?? 'https://github.com/Observer-L';
  const sidebarSocialLinks = profile.links.filter((l) =>
    l.id === 'github' || l.id === 'instagram' || l.id === 'email',
  );

  const renderFooter = () => (
    <footer className="site-footer">
      <span className="site-footer__copy">© 2026 Observer-L</span>
      <div className="site-footer__links">
        <a
          href={githubLink}
          target="_blank"
          rel="noopener noreferrer"
          className="site-footer__link"
        >
          GitHub
        </a>
        <a
          href={getViewHref('info')}
          onClick={handleNavClick('info', mobileMenuOpen)}
          className="site-footer__link"
        >
          {locale === 'zh' ? '关于' : 'Info'}
        </a>
      </div>
    </footer>
  );

  const renderNavGroups = (isMobile: boolean) =>
    NAV_GROUPS.map((group) => (
      <div key={group.id} className="nav-group">
        <div className="nav-group__label">{group.label[locale]}</div>
        {group.items.map((item) => {
          const isActive = activeView === item.id;
          return (
            <a
              key={item.id}
              href={getViewHref(item.id)}
              onClick={handleNavClick(item.id, isMobile)}
              className={`nav-link${isActive ? ' is-active' : ''}`}
              aria-current={isActive ? 'page' : undefined}
            >
              <span>{item.label[locale]}</span>
              {item.badge === 'new' && (
                <span className="nav-badge nav-badge--new">new</span>
              )}
              {item.showEssayCount && (
                <span className="nav-count">{essaysCount}</span>
              )}
              {isActive &&
                (isMobile ? (
                  <span className="sidebar__active-dot" aria-hidden="true" />
                ) : (
                  <m.span
                    layoutId="sidebar-active-dot"
                    className="sidebar__active-dot"
                    transition={ACTIVE_DOT_SPRING}
                    aria-hidden="true"
                  />
                ))}
            </a>
          );
        })}
      </div>
    ));

  return (
    <div className="shell">
      <aside
        className="sidebar"
        aria-label={locale === 'zh' ? '站点导航与简介' : 'Site navigation and profile'}
      >
        <div className="sidebar__viewport">
          {fadeStart && (
            <div className="sidebar__fade sidebar__fade--top" aria-hidden="true" />
          )}

          <div ref={sidebarScrollRef} className="sidebar__scroll">
            <div className="sidebar__inner">
              <div className="sidebar__top">
                <a
                  href={getViewHref('showcase')}
                  onClick={handleNavClick('showcase', false)}
                  className="brand-mark"
                  aria-label="Observer-L"
                >
                  <ObserverLogo size={28} className="brand-mark__icon" />
                  <span className="brand-mark__name">Observer-L</span>
                </a>

                <div className="sidebar__mobile-actions">
                  <LangToggle locale={locale} onLocaleChange={onLocaleChange} />
                  <button
                    ref={burgerBtnRef}
                    type="button"
                    className="burger-btn"
                    aria-expanded={mobileMenuOpen}
                    aria-controls="mobile-nav-drawer"
                    aria-label={
                      mobileMenuOpen
                        ? locale === 'zh'
                          ? '关闭导航菜单'
                          : 'Close navigation menu'
                        : locale === 'zh'
                          ? '打开导航菜单'
                          : 'Open navigation menu'
                    }
                    onClick={() => setMobileMenuOpen((prev) => !prev)}
                  >
                    <BurgerIcon />
                  </button>
                </div>
              </div>

              <nav
                className="sidebar__nav"
                aria-label={locale === 'zh' ? '主导航' : 'Primary navigation'}
              >
                {renderNavGroups(false)}
              </nav>

              <div className="sidebar__bottom">
                <div className="sidebar__bio-block">
                  <p className="sidebar__bio">{profile.shortBio[locale]}</p>
                  <div className="sidebar__status">
                    <span className="status-dot" aria-hidden="true" />
                    <span>{profile.statusLabel[locale]}</span>
                  </div>
                  <div className="sidebar__social">
                    {sidebarSocialLinks.map((link) => (
                      <a
                        key={link.id}
                        href={link.href}
                        target={link.external ? '_blank' : undefined}
                        rel={link.external ? 'noopener noreferrer' : undefined}
                        className="sidebar__social-link"
                      >
                        {link.label}
                      </a>
                    ))}
                  </div>
                </div>

                {renderFooter()}
              </div>
            </div>
          </div>

          {fadeEnd && (
            <div className="sidebar__fade sidebar__fade--bottom" aria-hidden="true" />
          )}
        </div>
      </aside>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="mobile-drawer"
          role="dialog"
          aria-modal="true"
          aria-label={locale === 'zh' ? '移动导航菜单' : 'Mobile navigation menu'}
          data-scroll-lock-scroll
        >
          <div className="mobile-drawer__top">
            <a
              href={getViewHref('showcase')}
              onClick={handleNavClick('showcase', true)}
              className="brand-mark"
              aria-label="Observer-L"
            >
              <ObserverLogo size={28} className="brand-mark__icon" />
              <span className="brand-mark__name">Observer-L</span>
            </a>

            <div className="sidebar__mobile-actions">
              <LangToggle locale={locale} onLocaleChange={onLocaleChange} />
              <button
                ref={drawerCloseBtnRef}
                type="button"
                className="burger-btn"
                aria-expanded="true"
                aria-controls="mobile-nav-drawer"
                aria-label={locale === 'zh' ? '关闭导航菜单' : 'Close navigation menu'}
                onClick={() => {
                  setMobileMenuOpen(false);
                  window.requestAnimationFrame(() => {
                    burgerBtnRef.current?.focus();
                  });
                }}
              >
                <BurgerIcon />
              </button>
            </div>
          </div>

          <nav
            className="mobile-drawer__nav"
            aria-label={locale === 'zh' ? '主导航' : 'Primary navigation'}
          >
            {renderNavGroups(true)}
          </nav>

          <div className="mobile-drawer__footer">
            <div className="sidebar__bio-block">
              <p className="sidebar__bio">{profile.shortBio[locale]}</p>
              <div className="sidebar__status">
                <span className="status-dot" aria-hidden="true" />
                <span>{profile.statusLabel[locale]}</span>
              </div>
              <div className="sidebar__social">
                {sidebarSocialLinks.map((link) => (
                  <a
                    key={link.id}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="sidebar__social-link"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </div>

            {renderFooter()}
          </div>
        </div>
      )}

      <div className="shell-main-wrap">
        <main className={`shell-main${isInspectorOpen ? ' is-inspector-open' : ''}`}>
          {children}
          <div className="shell-mobile-footer">{renderFooter()}</div>
        </main>
      </div>
    </div>
  );
}
