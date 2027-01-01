'use client';
import { useMemo, useState } from 'react';
import * as Icons from '../icons';

export default function IconGrid() {
  const [q, setQ] = useState('');
  const [fill, setFill] = useState(false);
  const [size, setSize] = useState(24);
  const list = useMemo(
    () =>
      Object.entries(Icons as Record<string, unknown>)
        .filter(
          ([n, v]) =>
            (n !== 'PxIcon' && typeof v === 'function') || (typeof v === 'object' && v !== null),
        )
        .map(([n, C]) => [n, C as React.ComponentType<{ size?: number; weight?: string }>] as const)
        .filter(([n]) => n.toLowerCase().includes(q.trim().toLowerCase())),
    [q],
  );
  return (
    <div className="dx-icons">
      <div className="dx-icn__tools">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search icons"
          aria-label="Search icons"
        />
        <div className="dx-icn__opts">
          <div className="dx-icn__opt">
            <span id="icn-weight">Weight</span>
            <div role="group" aria-labelledby="icn-weight" className="dx-icn__seg">
              {(
                [
                  [false, 'Regular'],
                  [true, 'Fill'],
                ] as const
              ).map(([v, label]) => (
                <button
                  key={label}
                  type="button"
                  aria-pressed={fill === v}
                  className={fill === v ? 'is-on' : ''}
                  onClick={() => setFill(v)}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
          <div className="dx-icn__opt">
            <span id="icn-size">Size</span>
            <div role="group" aria-labelledby="icn-size" className="dx-icn__seg">
              {[16, 20, 24].map((n) => (
                <button
                  key={n}
                  type="button"
                  aria-pressed={size === n}
                  className={size === n ? 'is-on' : ''}
                  onClick={() => setSize(n)}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
      <p className="dx-icn__count" aria-live="polite">
        {list.length} {list.length === 1 ? 'icon' : 'icons'}
      </p>
      <ul>
        {list.map(([n, I]) => (
          <li key={n}>
            <I size={size} weight={fill ? 'fill' : 'regular'} />
            <span>{n}</span>
          </li>
        ))}
      </ul>
      {list.length === 0 && <p className="dx-mute">No icons match.</p>}
    </div>
  );
}
