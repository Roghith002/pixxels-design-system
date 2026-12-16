'use client';
import { useEffect, useRef, useState } from 'react';
import { FigmaLogo, GithubLogo, Package, Stack } from '../icons';

export type Resource = {
  id: 'react' | 'storybook' | 'figma' | 'source';
  label: string;
  href?: string;
  status: 'Available' | 'Not published yet';
};

const ICONS = { react: Package, storybook: Stack, figma: FigmaLogo, source: GithubLogo };

/** One chip that opens the list of where a component lives, each with its status. */
export default function Resources({ items, stable }: { items: Resource[]; stable?: string }) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!open) return;
    const away = (e: MouseEvent) => {
      if (!box.current?.contains(e.target as Node)) setOpen(false);
    };
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('mousedown', away);
    document.addEventListener('keydown', esc);
    return () => {
      document.removeEventListener('mousedown', away);
      document.removeEventListener('keydown', esc);
    };
  }, [open]);
  return (
    <div className="dx-res" ref={box}>
      <button
        type="button"
        className="dx-res__chip"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
      >
        Resources
        <span className="dx-res__icons" aria-hidden="true">
          {items.slice(0, 3).map((i) => {
            const I = ICONS[i.id];
            return <I key={i.id} size={16} />;
          })}
        </span>
        {items.length > 3 && <span aria-hidden="true">+{items.length - 3}</span>}
      </button>
      {open && (
        <ul className="dx-res__menu">
          {stable && (
            <li>
              <span>Status</span>
              <b>{stable}</b>
            </li>
          )}
          {items.map((i) => {
            const I = ICONS[i.id];
            const ok = i.status === 'Available';
            return (
              <li key={i.id}>
                <I size={18} aria-hidden="true" />
                {i.href && ok ? (
                  <a href={i.href} target="_blank" rel="noreferrer">
                    {i.label}
                  </a>
                ) : (
                  <span>{i.label}</span>
                )}
                <em className={ok ? 'is-ok' : undefined}>{i.status}</em>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
