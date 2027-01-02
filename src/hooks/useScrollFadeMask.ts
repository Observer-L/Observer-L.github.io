import { useEffect, useRef, useState } from 'react';
import type { RefObject } from 'react';

export interface ScrollFadeMaskResult<T extends HTMLElement> {
  ref: RefObject<T | null>;
  fadeStart: boolean;
  fadeEnd: boolean;
}

const EDGE_THRESHOLD = 1;

/**
 * Dynamically detects whether a scrollable container has clipped content
 * at its start/end edges so 24px CSS scroll-fade masks activate cleanly.
 */
export function useScrollFadeMask<T extends HTMLElement = HTMLDivElement>(
  axis: 'x' | 'y',
  deps: readonly unknown[] = [],
): ScrollFadeMaskResult<T> {
  const ref = useRef<T | null>(null);
  const [fade, setFade] = useState({ fadeStart: false, fadeEnd: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let rafId = 0;

    const measure = () => {
      rafId = 0;
      const node = ref.current;
      if (!node) return;

      let nextStart = false;
      let nextEnd = false;

      if (axis === 'x') {
        const maxScroll = node.scrollWidth - node.clientWidth;
        nextStart = node.scrollLeft > EDGE_THRESHOLD;
        nextEnd = maxScroll > EDGE_THRESHOLD && node.scrollLeft < maxScroll - EDGE_THRESHOLD;
      } else {
        const maxScroll = node.scrollHeight - node.clientHeight;
        nextStart = node.scrollTop > EDGE_THRESHOLD;
        nextEnd = maxScroll > EDGE_THRESHOLD && node.scrollTop < maxScroll - EDGE_THRESHOLD;
      }

      setFade((prev) =>
        prev.fadeStart === nextStart && prev.fadeEnd === nextEnd
          ? prev
          : { fadeStart: nextStart, fadeEnd: nextEnd },
      );
    };

    const scheduleMeasure = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(measure);
    };

    measure();

    el.addEventListener('scroll', scheduleMeasure, { passive: true });
    window.addEventListener('resize', scheduleMeasure, { passive: true });

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(scheduleMeasure);
      resizeObserver.observe(el);
      if (el.firstElementChild) {
        resizeObserver.observe(el.firstElementChild);
      }
    }

    return () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
      }
      el.removeEventListener('scroll', scheduleMeasure);
      window.removeEventListener('resize', scheduleMeasure);
      resizeObserver?.disconnect();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [axis, ...deps]);

  return { ref, fadeStart: fade.fadeStart, fadeEnd: fade.fadeEnd };
}
