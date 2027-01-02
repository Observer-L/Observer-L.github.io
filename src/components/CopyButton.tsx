import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { m } from 'motion/react';
import type { CSSProperties, MouseEvent } from 'react';

export interface CopyButtonProps {
  text: string;
  label: string;
  copiedLabel: string;
  mono?: boolean;
  variant?: 'soft' | 'raised' | 'solid' | 'ghost';
  className?: string;
}

async function copyTextToClipboard(text: string): Promise<boolean> {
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

export function CopyButton({
  text,
  label,
  copiedLabel,
  mono = false,
  variant = 'soft',
  className,
}: CopyButtonProps) {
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
      const ok = await copyTextToClipboard(text);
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
    [text],
  );

  const variantClasses = variant === 'soft' ? '' : `btn btn--${variant}`;
  const combinedClassName = [
    variantClasses,
    'copy-btn',
    copied ? 'is-copied' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  const inlineStyle: CSSProperties = {};
  if (!mono) {
    inlineStyle.fontFamily = 'var(--font-sans)';
    inlineStyle.fontSize = 'var(--text-base)';
  }
  if (!copied) {
    if (variant === 'raised') {
      inlineStyle.backgroundColor = 'var(--bg-canvas)';
      inlineStyle.color = 'var(--ink-primary)';
      inlineStyle.boxShadow = 'var(--shadow-raised)';
    } else if (variant === 'solid') {
      inlineStyle.backgroundColor = 'var(--ink-primary)';
      inlineStyle.borderColor = 'var(--ink-primary)';
      inlineStyle.color = 'var(--ink-inverse)';
    } else if (variant === 'ghost') {
      inlineStyle.backgroundColor = 'transparent';
      inlineStyle.color = 'var(--ink-primary)';
    }
  }

  const iconStyle: CSSProperties | undefined =
    !copied && variant === 'solid' ? { color: 'var(--ink-inverse)' } : undefined;

  return (
    <button
      type="button"
      className={combinedClassName}
      style={inlineStyle}
      onClick={handleCopy}
      title={copied ? copiedLabel : text}
      aria-label={copied ? copiedLabel : `${label}: ${text}`}
      aria-live="polite"
    >
      <span className="copy-btn__icon" style={iconStyle} aria-hidden="true">
        {copied ? (
          <m.span
            key="check"
            initial={{ scale: 0.6, opacity: 0, filter: 'blur(2px)' }}
            animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
            transition={{ type: 'spring', stiffness: 520, damping: 32, mass: 0.7 }}
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <Check size={13} strokeWidth={2} />
          </m.span>
        ) : (
          <m.span
            key="copy"
            initial={{ scale: 0.75, opacity: 0, filter: 'blur(2px)' }}
            animate={{ scale: 1, opacity: 1, filter: 'blur(0px)' }}
            transition={{ type: 'spring', stiffness: 520, damping: 34, mass: 0.7 }}
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}
          >
            <Copy size={13} strokeWidth={1.75} />
          </m.span>
        )}
      </span>
      <span className="copy-btn__text">
        <m.span
          key={copied ? 'copied' : 'idle'}
          initial={{ opacity: 0, y: 3, filter: 'blur(2px)' }}
          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          transition={{ duration: 0.14, ease: [0.2, 0, 0, 1] }}
          style={{ display: 'inline-block', maxWidth: '100%', overflow: 'hidden', textOverflow: 'ellipsis' }}
        >
          {copied ? copiedLabel : label}
        </m.span>
      </span>
    </button>
  );
}

export default CopyButton;
