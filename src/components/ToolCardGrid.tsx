import { useRef } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { Locale, ToolItem } from '../types/portfolio';
import { CopyButton } from './CopyButton';

export interface ToolCardGridProps {
  tools: ToolItem[];
  locale: Locale;
  onOpenWork: (workSlug: string, sourceRect?: DOMRect) => void;
}

interface ToolCardProps {
  tool: ToolItem;
  locale: Locale;
  onOpenWork: (workSlug: string, sourceRect?: DOMRect) => void;
}

function ToolCard({ tool, locale, onOpenWork }: ToolCardProps) {
  const mediaRef = useRef<HTMLDivElement | null>(null);

  const handleOpen = () => {
    const rect = mediaRef.current?.getBoundingClientRect();
    onOpenWork(tool.workSlug, rect);
  };

  return (
    <article className="tool-card">
      <button
        type="button"
        className="tool-card__hit"
        onClick={handleOpen}
        aria-label={
          locale === 'zh'
            ? `查看 ${tool.title.zh} 详情`
            : `Inspect ${tool.title.en}`
        }
      />

      <div ref={mediaRef} className="tool-card__media">
        <img
          src={tool.coverSrc}
          alt={tool.title[locale]}
          loading="lazy"
          decoding="async"
        />
      </div>

      <div className="tool-card__body">
        <div className="tool-card__header">
          <div className="tool-card__icon" aria-hidden="true">
            {tool.monogram}
          </div>
          <div className="tool-card__heading">
            <div className="tool-card__title-row">
              <h2 className="tool-card__title">{tool.title[locale]}</h2>
              {tool.badge === 'new' && (
                <span
                  className="nav-badge nav-badge--new"
                  style={{ marginInlineStart: 0 }}
                >
                  new
                </span>
              )}
              {tool.badge === 'live' && (
                <span
                  className="nav-badge nav-badge--live"
                  style={{ marginInlineStart: 0 }}
                >
                  live
                </span>
              )}
            </div>
            <p className="tool-card__category">{tool.category[locale]}</p>
          </div>
        </div>

        <p className="tool-card__summary">{tool.summary[locale]}</p>

        <div className="tool-card__footer">
          <div style={{ minWidth: 0, flex: '1 1 180px', display: 'flex' }}>
            <CopyButton
              text={tool.command}
              label={tool.command}
              copiedLabel={locale === 'zh' ? '已复制命令' : 'Copied'}
              mono
              variant="soft"
            />
          </div>

          <div className="tool-card__links">
            {tool.liveUrl && (
              <a
                className="btn btn--solid"
                href={tool.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
              >
                <span>{locale === 'zh' ? '体验' : 'Live'}</span>
                <ArrowUpRight size={13} strokeWidth={1.75} />
              </a>
            )}
            <a
              className="btn btn--raised"
              href={tool.repoUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
            >
              <span>GitHub</span>
              <ArrowUpRight size={13} strokeWidth={1.75} />
            </a>
          </div>
        </div>
      </div>
    </article>
  );
}

export function ToolCardGrid({ tools, locale, onOpenWork }: ToolCardGridProps) {
  if (tools.length === 0) {
    return (
      <div className="feed-empty">
        {locale === 'zh' ? '暂无工具项目。' : 'No tools available.'}
      </div>
    );
  }

  return (
    <div className="tools-grid">
      {tools.map((tool) => (
        <ToolCard
          key={tool.id}
          tool={tool}
          locale={locale}
          onOpenWork={onOpenWork}
        />
      ))}
    </div>
  );
}

export default ToolCardGrid;
