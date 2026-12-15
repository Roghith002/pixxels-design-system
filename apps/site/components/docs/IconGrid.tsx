'use client';
import { useMemo, useState } from 'react';
import * as Icons from '../icons';

export default function IconGrid() {
  const [q, setQ] = useState('');
  const [fill, setFill] = useState(false);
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
      <div className="dx-tok__bar">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search icons"
          aria-label="Search icons"
        />
        <div role="group" aria-label="Weight">
          <button
            type="button"
            aria-pressed={!fill}
            className={!fill ? 'is-on' : ''}
            onClick={() => setFill(false)}
          >
            Regular
          </button>
          <button
            type="button"
            aria-pressed={fill}
            className={fill ? 'is-on' : ''}
            onClick={() => setFill(true)}
          >
            Fill
          </button>
        </div>
      </div>
      <ul>
        {list.map(([n, I]) => (
          <li key={n}>
            <I size={24} weight={fill ? 'fill' : 'regular'} />
            <span>{n}</span>
          </li>
        ))}
      </ul>
      {list.length === 0 && <p className="dx-mute">No icons match.</p>}
    </div>
  );
}
