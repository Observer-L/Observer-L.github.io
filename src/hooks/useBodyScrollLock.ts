import { useEffect } from 'react';

interface SavedStyles {
  htmlOverflow: string;
  bodyOverflow: string;
  bodyPaddingRight: string;
  bodyOverscrollBehavior: string;
}

let activeLockCount = 0;
let savedStyles: SavedStyles | null = null;
let touchListener: ((event: TouchEvent) => void) | null = null;

function findScrollableContainer(target: EventTarget | null): HTMLElement | null {
  if (!(target instanceof Element)) return null;
  const container = target.closest('[data-scroll-lock-scroll]');
  return container instanceof HTMLElement ? container : null;
}

function acquireLock() {
  activeLockCount += 1;
  if (activeLockCount > 1) return;

  const html = document.documentElement;
  const body = document.body;

  savedStyles = {
    htmlOverflow: html.style.overflow,
    bodyOverflow: body.style.overflow,
    bodyPaddingRight: body.style.paddingRight,
    bodyOverscrollBehavior: body.style.overscrollBehavior,
  };

  const scrollbarWidth = window.innerWidth - html.clientWidth;
  const computedGutter = window.getComputedStyle(html).getPropertyValue('scrollbar-gutter');
  const needsPaddingCompensation =
    scrollbarWidth > 0 && !computedGutter.includes('stable');

  html.style.overflow = 'hidden';
  body.style.overflow = 'hidden';
  body.style.overscrollBehavior = 'none';

  if (needsPaddingCompensation) {
    const existingPadding = parseFloat(window.getComputedStyle(body).paddingRight) || 0;
    body.style.paddingRight = `${existingPadding + scrollbarWidth}px`;
  }

  touchListener = (event: TouchEvent) => {
    if (event.touches.length > 1) return;
    const container = findScrollableContainer(event.target);
    if (!container) {
      if (event.cancelable) event.preventDefault();
      return;
    }

    const canScrollY = container.scrollHeight > container.clientHeight + 1;
    const canScrollX = container.scrollWidth > container.clientWidth + 1;
    if (!canScrollY && !canScrollX && event.cancelable) {
      event.preventDefault();
    }
  };

  document.addEventListener('touchmove', touchListener, { passive: false });
}

function releaseLock() {
  if (activeLockCount === 0) return;
  activeLockCount -= 1;
  if (activeLockCount > 0) return;

  const html = document.documentElement;
  const body = document.body;

  if (savedStyles) {
    html.style.overflow = savedStyles.htmlOverflow;
    body.style.overflow = savedStyles.bodyOverflow;
    body.style.paddingRight = savedStyles.bodyPaddingRight;
    body.style.overscrollBehavior = savedStyles.bodyOverscrollBehavior;
    savedStyles = null;
  }

  if (touchListener) {
    document.removeEventListener('touchmove', touchListener);
    touchListener = null;
  }
}

/**
 * Reference-counted body/html scroll lock that avoids layout shift and
 * preserves native scrolling inside `[data-scroll-lock-scroll]` containers.
 */
export function useBodyScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return;
    acquireLock();
    return () => {
      releaseLock();
    };
  }, [locked]);
}
