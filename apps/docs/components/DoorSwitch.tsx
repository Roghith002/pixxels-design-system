'use client';
import { useState } from 'react';
const OPTS = [
  ['design', 'Design'],
  ['develop', 'Develop'],
] as const;
export default function DoorSwitch() {
  const [v, setV] = useState<'design' | 'develop' | 'both'>('both');
  const pick = (k: 'design' | 'develop') => {
    const n = v === k ? 'both' : k;
    setV(n);
    document.querySelector<HTMLElement>('.doors')?.setAttribute('data-active', n);
  };
  const idx = v === 'design' ? 0 : v === 'develop' ? 1 : -1;
  return (
    <div className="door-switch" role="group" aria-label="Choose a path">
      {OPTS.map(([k, l], i) => (
        <button
          key={k}
          className={`ds-chip t-label-l ${idx === i ? 'on' : ''}`}
          aria-pressed={idx === i}
          onClick={() => pick(k)}
        >
          {l}
        </button>
      ))}
      <i
        className="ds-dot"
        style={{ opacity: idx < 0 ? 0 : 1, transform: `translateX(${idx < 0 ? 0 : idx * 100}%)` }}
      />
    </div>
  );
}
