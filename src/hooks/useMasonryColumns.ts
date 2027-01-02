import { useLayoutEffect, useMemo, useRef, useState } from 'react';
import type { RefObject } from 'react';

export interface MasonryItemLike {
  aspectRatio: number;
}

export type MasonrySlot<T> =
  | { kind: 'item'; item: T; index: number }
  | { kind: 'widget' };

export interface UseMasonryColumnsOptions {
  gap?: number;
  includeWidget?: boolean;
  widgetEstimatedHeight?: number;
}

export interface UseMasonryColumnsResult<T> {
  containerRef: RefObject<HTMLDivElement | null>;
  columns: MasonrySlot<T>[][];
  colCount: number;
  isReady: boolean;
}

/**
 * Container breakpoints matching recent.design masonry column density:
 * <460 -> 1, 460..699 -> 2, 700..939 -> 3, 940..1439 -> 4, 1440..1679 -> 5, >=1680 -> 6
 */
function getColumnCount(width: number): number {
  if (width < 460) return 1;
  if (width < 700) return 2;
  if (width < 940) return 3;
  if (width < 1440) return 4;
  if (width < 1680) return 5;
  return 6;
}

function getFallbackContainerWidth(): number {
  if (typeof window === 'undefined') return 1200;
  const vw = window.innerWidth;
  if (vw >= 1024) {
    return Math.min(1680, vw) - 32 - 252;
  }
  return Math.max(300, vw - 32);
}

/**
 * ResizeObserver-based shortest-column masonry balancer.
 * Supports injecting the embedded NowWidget at Column N slot 1 on multi-column
 * layouts (or after card 2 on single-column mobile) while accounting for its
 * estimated height so columns stay visually balanced.
 */
export function useMasonryColumns<T extends MasonryItemLike>(
  items: readonly T[],
  options: UseMasonryColumnsOptions = {},
): UseMasonryColumnsResult<T> {
  const {
    gap = 12,
    includeWidget = false,
    widgetEstimatedHeight = 220,
  } = options;

  const containerRef = useRef<HTMLDivElement | null>(null);
  const [containerWidth, setContainerWidth] = useState<number>(getFallbackContainerWidth);
  const [isReady, setIsReady] = useState<boolean>(false);

  useLayoutEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const updateWidth = (nextWidth: number) => {
      if (nextWidth > 0) {
        const rounded = Math.round(nextWidth);
        setContainerWidth((prev) => (prev === rounded ? prev : rounded));
      }
      setIsReady(true);
    };

    const initialRect = el.getBoundingClientRect();
    updateWidth(initialRect.width || el.clientWidth);

    if (typeof ResizeObserver === 'undefined') {
      const handleResize = () => {
        const rect = el.getBoundingClientRect();
        updateWidth(rect.width || el.clientWidth);
      };
      window.addEventListener('resize', handleResize, { passive: true });
      return () => window.removeEventListener('resize', handleResize);
    }

    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (!entry) return;
      updateWidth(entry.contentRect.width);
    });

    observer.observe(el);
    return () => observer.disconnect();
  }, [items.length]);

  const colCount = getColumnCount(containerWidth);

  const columns = useMemo<MasonrySlot<T>[][]>(() => {
    const cols: MasonrySlot<T>[][] = Array.from({ length: colCount }, () => []);
    if (items.length === 0) {
      return cols;
    }

    // Mobile single-column layout: place NowWidget after card 2 (or at end if < 2 cards)
    if (colCount === 1) {
      let widgetPlaced = false;
      items.forEach((item, index) => {
        cols[0].push({ kind: 'item', item, index });
        if (includeWidget && index === 1) {
          cols[0].push({ kind: 'widget' });
          widgetPlaced = true;
        }
      });
      if (includeWidget && !widgetPlaced) {
        cols[0].push({ kind: 'widget' });
      }
      return cols;
    }

    const colWidth = Math.max(140, (containerWidth - gap * (colCount - 1)) / colCount);
    const heights = new Array<number>(colCount).fill(0);

    // Multi-column layout: place NowWidget at Column N slot 1 and account for its height
    if (includeWidget) {
      const lastCol = colCount - 1;
      cols[lastCol].push({ kind: 'widget' });
      heights[lastCol] += widgetEstimatedHeight + gap;
    }

    items.forEach((item, index) => {
      let shortestCol = 0;
      let shortestHeight = heights[0];

      for (let c = 1; c < colCount; c += 1) {
        if (heights[c] < shortestHeight) {
          shortestHeight = heights[c];
          shortestCol = c;
        }
      }

      cols[shortestCol].push({ kind: 'item', item, index });

      const clampedRatio = Math.max(0.45, Math.min(2.6, item.aspectRatio || 1.5));
      const estimatedHeight = colWidth / clampedRatio;
      heights[shortestCol] += estimatedHeight + gap;
    });

    return cols;
  }, [colCount, containerWidth, gap, includeWidget, items, widgetEstimatedHeight]);

  return { containerRef, columns, colCount, isReady };
}
