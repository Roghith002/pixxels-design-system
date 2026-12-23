import { useLayoutEffect, useState, type CSSProperties, type RefObject } from 'react';

/**
 * When a list opens upwards it should sit above the field's label, not on top of it.
 * Measures the label row that sits just before the anchor and returns the style that lifts the list.
 */
export function useUpOffset(
  active: boolean,
  anchor: RefObject<HTMLElement | null>,
): CSSProperties | undefined {
  const [offset, setOffset] = useState(0);
  useLayoutEffect(() => {
    const el = anchor.current;
    if (!active || !el) return;
    const label = el.previousElementSibling as HTMLElement | null;
    const parent = el.parentElement;
    if (!label || !parent) return setOffset(0);
    const gap = parseFloat(getComputedStyle(parent).rowGap) || 0;
    setOffset(label.offsetHeight + gap);
  }, [active, anchor]);
  return active && offset ? { bottom: `calc(100% + var(--px-space-4) + ${offset}px)` } : undefined;
}
