'use client';

import { useEffect, useRef, useState } from 'react';

export type AnatomyPart = {
  label: string;
  desc: string;
  /** Position as a percentage of the picture. Used until the part is measured, or when `at` is not set. */
  x: number;
  y: number;
  /** Where the number sits against the piece: above, below, or out to the left or right with a dashed line back to it. */
  dir?: 'up' | 'down' | 'left' | 'right';
  /** CSS selector of the piece inside the picture. The number is centred on it. */
  at?: string;
  /** CSS selector of the piece the number sits against, above or below. Defaults to `at`. */
  base?: string;
};

/** The numbered dots on an anatomy picture. Parts with `at` are placed from the real component, so they line up at any size. */
export default function AnatomyPins({ parts }: { parts: AnatomyPart[] }) {
  const box = useRef<HTMLDivElement>(null);
  const [pos, setPos] = useState<({ x: number; y: number; from?: number } | null)[]>([]);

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
          if (p.dir === 'left') {
            return {
              x: br.left - 32 - h.left,
              y: ar.top + ar.height / 2 - h.top,
              from: ar.left - h.left,
            };
          }
          if (p.dir === 'right') {
            /* Start the dashed line at the edge of the text, not the edge of the box around it. */
            let edge = ar.right;
            if (a.children.length === 0 && a.textContent?.trim()) {
              const r = document.createRange();
              r.selectNodeContents(a);
              edge = r.getBoundingClientRect().right;
            }
            return {
              x: br.right + 32 - h.left,
              y: ar.top + ar.height / 2 - h.top,
              from: edge - h.left,
            };
          }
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
          <span key={p.label}>
            {m?.from !== undefined && (
              <i
                className="dx-an__lead"
                style={{
                  left: Math.min(m.from, m.x),
                  top: m.y,
                  width: Math.abs(m.from - m.x) - 11,
                }}
              />
            )}
            <span
              className={`dx-an__pin dx-an__pin--${p.dir ?? 'up'}`}
              style={m ? { left: m.x, top: m.y } : { left: `${p.x}%`, top: `${p.y}%` }}
            >
              {i + 1}
            </span>
          </span>
        );
      })}
    </div>
  );
}
