'use client';

import { useEffect, useRef, useState } from 'react';

export type AnatomyPart = {
  label: string;
  desc: string;
  /** Position as a percentage of the picture. Used until the part is measured, or when `at` is not set. */
  x: number;
  y: number;
  dir?: 'up' | 'down';
  /** CSS selector of the piece inside the picture. The number is centred on it. */
  at?: string;
  /** CSS selector of the piece the number sits against, above or below. Defaults to `at`. */
  base?: string;
};

/** The numbered dots on an anatomy picture. Parts with `at` are placed from the real component, so they line up at any size. */
export default function AnatomyPins({ parts }: { parts: AnatomyPart[] }) {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<({ x: number; y: number } | null)[]>([]);

  useEffect(() => {
    const host = box.current?.parentElement;
    if (!host) return;
    const measure = () => {
      const h = host.getBoundingClientRect();
      setPos(
        parts.map((p) => {
          if (!p.at) return null;
          const a = host.querySelector(p.at);
          const b = p.base ? host.querySelector(p.base) : a;
          if (!a || !b) return null;
          const ar = a.getBoundingClientRect();
          const br = b.getBoundingClientRect();
          return {
            x: ar.left + ar.width / 2 - h.left,
            y: (p.dir === 'down' ? br.bottom : br.top) - h.top,
          };
        }),
      );
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
    // `parts` is a fresh array on every render of the page, so it is read only on first show.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div ref={box} className="dx-an__pins" aria-hidden="true">
      {parts.map((p, i) => {
        const m = pos[i];
        return (
          <span
            key={p.label}
            className={`dx-an__pin dx-an__pin--${p.dir ?? 'up'}`}
            style={m ? { left: m.x, top: m.y } : { left: `${p.x}%`, top: `${p.y}%` }}
          >
            {i + 1}
          </span>
        );
      })}
    </div>
  );
}
