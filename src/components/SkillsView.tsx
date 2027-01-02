import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { m } from 'motion/react';
import type { MouseEvent } from 'react';
import type {
  Locale,
  SkillGroup,
  SkillItem,
} from '../types/portfolio';

export interface SkillsViewProps {
  groups: SkillGroup[];
  skills: SkillItem[];
  locale: Locale;
}

async function copyCommandToClipboard(text: string): Promise<boolean> {
  if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      // Fallback below for restricted contexts
    }
  }

  if (typeof document === 'undefined') {
    return false;
  }

  try {
    const textarea = document.createElement('textarea');
    textarea.value = text;
    textarea.setAttribute('readonly', '');
    textarea.style.position = 'fixed';
    textarea.style.top = '0';
    textarea.style.left = '-9999px';
    textarea.style.opacity = '0';
    textarea.style.pointerEvents = 'none';
    document.body.appendChild(textarea);
    textarea.focus();
    textarea.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(textarea);
    return ok;
  } catch {
    return false;
  }
}

function GitHubIcon() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      style={{ flexShrink: 0 }}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M8 1C4.13 1 1 4.13 1 8c0 3.1 2.01 5.72 4.79 6.65.35.06.48-.15.48-.34 0-.17-.01-.72-.01-1.31-1.95.42-2.36-.83-2.36-.83-.32-.81-.78-1.02-.78-1.02-.64-.43.05-.42.05-.42.7.05 1.07.72 1.07.72.63 1.07 1.64.76 2.04.58.06-.45.24-.76.44-.94-1.56-.18-3.19-.78-3.19-3.47 0-.77.27-1.39.72-1.88-.07-.18-.31-.89.07-1.85 0 0 .59-.19 1.93.72a6.7 6.7 0 0 1 1.75-.24c.59 0 1.19.08 1.75.24 1.34-.91 1.93-.72 1.93-.72.38.96.14 1.67.07 1.85.45.49.72 1.11.72 1.88 0 2.7-1.64 3.29-3.2 3.46.25.22.48.64.48 1.3 0 .94-.01 1.7-.01 1.93 0 .19.13.41.48.34A7.002 7.002 0 0 0 15 8c0-3.87-3.13-7-7-7Z"
      />
    </svg>
  );
}

interface SkillInstallButtonProps {
  skill: SkillItem;
  locale: Locale;
}

function SkillInstallButton({ skill, locale }: SkillInstallButtonProps) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopy = useCallback(
    async (event: MouseEvent<HTMLButtonElement>) => {
      event.stopPropagation();
      const ok = await copyCommandToClipboard(skill.installCmd);
      if (!ok) {
        return;
      }

      setCopied(true);
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
        timerRef.current = null;
      }, 2000);
    },
    [skill.installCmd],
  );

  const label =
    skill.installLabel?.[locale] ?? (locale === 'zh' ? '安装' : 'Install');
  const idleAriaLabel =
    skill.installAriaLabel?.[locale] ??
    (locale === 'zh'
      ? `复制 ${skill.displayName} 安装命令`
      : `Copy install command for ${skill.displayName}`);
  const copiedAriaLabel =
    locale === 'zh' ? '已复制安装命令' : 'Install command copied';

  return (
    <button
      type="button"
      className={`skills-row__install${copied ? ' is-copied' : ''}`}
      onClick={handleCopy}
      disabled={copied}
      title={copied ? copiedAriaLabel : skill.installCmd}
      aria-label={copied ? copiedAriaLabel : idleAriaLabel}
      aria-live="polite"
    >
      <span
        aria-hidden="true"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: 16,
          height: 16,
          flexShrink: 0,
        }}
      >
        {copied ? (
          <m.span
            key="check"
            initial={{ scale: 0.65, rotate: -12, opacity: 0, filter: 'blur(2px)' }}
            animate={{ scale: 1, rotate: 0, opacity: 1, filter: 'blur(0px)' }}
            transition={{ type: 'spring', stiffness: 520, damping: 30, mass: 0.7 }}
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <Check size={16} strokeWidth={1.5} />
          </m.span>
        ) : (
          <m.span
            key="copy"
            initial={{ scale: 0.8, rotate: 8, opacity: 0, filter: 'blur(2px)' }}
            animate={{ scale: 1, rotate: 0, opacity: 1, filter: 'blur(0px)' }}
            transition={{ type: 'spring', stiffness: 520, damping: 34, mass: 0.7 }}
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <Copy size={16} strokeWidth={1.5} />
          </m.span>
        )}
      </span>
      <span>{label}</span>
    </button>
  );
}

export function SkillsView({ groups, skills, locale }: SkillsViewProps) {
  if (skills.length === 0) {
    return (
      <div className="feed-empty">
        {locale === 'zh' ? '暂无公开 Skills。' : 'No public skills available.'}
      </div>
    );
  }

  return (
    <div className="skills-view">
      {groups.map((group) => {
        const groupSkills = skills.filter((skill) => skill.group === group.id);
        if (groupSkills.length === 0) {
          return null;
        }

        const headingId = `skills-group-${group.id}`;
        const unitLabel =
          groupSkills.length === 1
            ? group.unit.singular[locale]
            : group.unit.plural[locale];

        return (
          <section
            key={group.id}
            className="skills-group"
            aria-labelledby={headingId}
          >
            <header className="skills-group__header">
              <h2 id={headingId} className="skills-group__title">
                {group.label[locale]}
              </h2>
              <p className="skills-group__count tabular-nums">
                {groupSkills.length} {unitLabel}
              </p>
            </header>

            <ul className="skills-list">
              {groupSkills.map((skill) => (
                <li key={skill.id} className="skills-row">
                  <a
                    className="skills-row__hit"
                    href={skill.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={
                      locale === 'zh'
                        ? `在 GitHub 查看 ${skill.displayName} 文档`
                        : `Open ${skill.displayName} documentation on GitHub`
                    }
                  />

                  <img
                    className="skills-row__avatar"
                    src={skill.avatarSrc}
                    alt=""
                    width={28}
                    height={28}
                    loading="eager"
                    decoding="async"
                  />

                  <h3 className="skills-row__name">{skill.displayName}</h3>

                  <p className="skills-row__desc">{skill.description[locale]}</p>

                  <div className="skills-row__actions">
                    <a
                      className="skills-row__repo"
                      href={skill.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      aria-label={
                        locale === 'zh'
                          ? `打开 ${skill.displayName} GitHub 仓库`
                          : `Open ${skill.displayName} GitHub repository`
                      }
                    >
                      <GitHubIcon />
                      <span>{skill.metaLabel}</span>
                    </a>

                    <SkillInstallButton skill={skill} locale={locale} />
                  </div>
                </li>
              ))}
            </ul>
          </section>
        );
      })}
    </div>
  );
}

export default SkillsView;
