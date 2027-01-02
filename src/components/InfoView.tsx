import { ArrowUpRight, Mail } from 'lucide-react';
import type { Locale, ProfileData } from '../types/portfolio';
import { CopyButton } from './CopyButton';

export interface InfoViewProps {
  profile: ProfileData;
  locale: Locale;
  worksCount: number;
  toolsCount: number;
  skillsCount: number;
}

export function InfoView({
  profile,
  locale,
  worksCount,
  toolsCount,
  skillsCount,
}: InfoViewProps) {
  const heroTitle =
    locale === 'zh'
      ? `${profile.displayName.zh} · ${profile.handle}`
      : profile.handle;

  const stats = [
    {
      value: String(worksCount),
      label: locale === 'zh' ? '精选作品' : 'Works',
    },
    {
      value: String(toolsCount),
      label: locale === 'zh' ? '开源工具' : 'Tools',
    },
    {
      value: String(skillsCount),
      label: locale === 'zh' ? 'Skills & MCP' : 'Skills & MCP',
    },
    {
      value: String(profile.stats.activeSince),
      label: locale === 'zh' ? '始于年份' : 'Since',
    },
  ];

  const externalLinks = profile.links.filter((link) => link.id !== 'email');

  return (
    <section className="info-view" aria-labelledby="info-hero-title">
      <header className="info-hero">
        <img
          className="info-avatar"
          src={profile.avatarUrl}
          alt={profile.handle}
          width={48}
          height={48}
        />
        <h1 id="info-hero-title" className="info-hero__title">
          {heroTitle}
        </h1>
        <p className="info-hero__tagline">{profile.role[locale]}</p>
      </header>

      {profile.extendedBio.length > 0 && (
        <div className="info-body">
          {profile.extendedBio.map((paragraph, idx) => (
            <p key={idx}>{paragraph[locale]}</p>
          ))}
        </div>
      )}

      <div className="info-mottos" aria-label={locale === 'zh' ? '座右铭' : 'Mottos'}>
        <p className="info-motto">{profile.mottos.primary}</p>
        <p className="info-motto">{profile.mottos.secondary}</p>
        <p
          className="info-motto"
          style={{
            color: 'var(--ink-tertiary)',
            fontSize: 'var(--text-xs)',
            letterSpacing: '0.08em',
          }}
        >
          {profile.mottos.easterEgg}
        </p>
      </div>

      <dl
        aria-label={locale === 'zh' ? '站点统计' : 'Portfolio stats'}
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '14px 28px',
          width: '100%',
          maxWidth: '32rem',
          paddingBlock: '16px',
          borderBottom: '1px solid var(--border-divider)',
        }}
      >
        {stats.map((stat) => (
          <div
            key={stat.label}
            style={{
              display: 'inline-flex',
              alignItems: 'baseline',
              gap: '6px',
            }}
          >
            <dt
              style={{
                fontSize: 'var(--text-sm)',
                fontWeight: 'var(--weight-regular)',
                color: 'var(--ink-tertiary)',
              }}
            >
              {stat.label}
            </dt>
            <dd
              className="mono"
              style={{
                order: -1,
                fontSize: 'var(--text-base)',
                fontWeight: 'var(--weight-medium)',
                color: 'var(--ink-primary)',
              }}
            >
              {stat.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="info-links">
        {externalLinks.map((link) => (
          <a
            key={link.id}
            className={link.id === 'github' ? 'btn btn--solid' : 'btn btn--raised'}
            href={link.href}
            target={link.external ? '_blank' : undefined}
            rel={link.external ? 'noopener noreferrer' : undefined}
          >
            <span>{link.label}</span>
            <ArrowUpRight size={14} strokeWidth={1.75} />
          </a>
        ))}

        <a className="btn btn--raised" href={`mailto:${profile.email}`}>
          <Mail size={13} strokeWidth={1.75} />
          <span>{locale === 'zh' ? '发邮件' : 'Email'}</span>
        </a>

        <CopyButton
          text={profile.email}
          label={profile.email}
          copiedLabel={locale === 'zh' ? '已复制邮箱' : 'Copied'}
          mono
          variant="soft"
        />
      </div>

      <p className="info-note">{profile.legacyArchiveNote[locale]}</p>
    </section>
  );
}

export default InfoView;
