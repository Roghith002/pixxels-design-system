'use client';
import { useLayoutEffect, useRef, type ReactNode } from 'react';

/** The card picture is drawn at 304 x 200. It grows or shrinks with the card and keeps its proportions. */
export default function PvScale({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const el = box.current;
    const host = el?.parentElement;
    if (!el || !host) return;
    const fit = () => {
      const k = Math.min(1.6, Math.max(0.7, host.clientWidth / 304));
      el.style.setProperty('--k', String(k));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(host);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={box} className="dc-art">
      {children}
    </div>
  );
}
