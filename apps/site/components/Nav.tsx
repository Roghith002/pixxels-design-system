'use client';
import { useEffect, useRef, useState } from 'react';
import { Button, useToast } from './ui';
import { FigmaMark } from './FigmaMark';
import { GithubMark } from './GithubMark';
import type { Icon } from '@pixxels/icons';
import { asset, FIGMA_COMMUNITY_URL, GITHUB } from '@/lib/base';
import { SEARCH_ITEMS } from '@/lib/data';

export default function Nav() {
  const [pill, setPill] = useState(false);
  const { toast } = useToast();
  const openFigma = () => {
    if (FIGMA_COMMUNITY_URL) window.open(FIGMA_COMMUNITY_URL, '_blank', 'noopener,noreferrer');
    else toast({ status: 'info', message: 'The Figma file link will be added soon.' });
  };
  const dlg = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const on = () => setPill(window.scrollY > 80);
    on();
    window.addEventListener('scroll', on, { passive: true });
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        dlg.current?.showModal();
      }
    };
    window.addEventListener('keydown', key);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('keydown', key);
    };
  }, []);
  return (
    <>
      <header className={`nav${pill ? ' is-pill' : ''}`}>
        <div className="nav__inner">
          <a className="nav__brand" href={asset('/')} aria-label="Pixxels Design System, home">
            <img src={asset('/brand/logomark.png')} alt="" width={40} height={40} />
            <img src={asset('/brand/wordmark-dark.png')} alt="Pixxels" height={21} />
          </a>
          <div className="nav__right">
            <button
              className="nav__search"
              onClick={() => dlg.current?.showModal()}
              aria-label="Search (Ctrl or Command K)"
            >
              <span>Search</span>
              <kbd>⌘K</kbd>
            </button>
            <Button
              variant="outline"
              size="md"
              leftIcon={GithubMark as unknown as Icon}
              className="nav__ico nav__b"
              aria-label="GitHub"
              onClick={() => window.open(GITHUB, '_blank', 'noopener,noreferrer')}
            >
              <span className="nav__lbl">GitHub</span>
            </Button>
            <Button
              variant="outline"
              size="md"
              leftIcon={FigmaMark as unknown as Icon}
              className="nav__ico nav__b"
              aria-label="Figma file"
              onClick={openFigma}
            >
              <span className="nav__lbl">Figma file</span>
            </Button>
            <Button
              variant="filled"
              size="md"
              className="nav__b"
              onClick={() => location.assign(asset('/docs/get-started/'))}
            >
              Get started
            </Button>
          </div>
        </div>
      </header>
      <dialog
        ref={dlg}
        className="palette"
        aria-label="Search the site"
        onClick={(e) => {
          if (e.target === dlg.current) dlg.current?.close();
        }}
      >
        <div className="palette__box">
          <input
            autoFocus
            placeholder="Jump to a page or section"
            aria-label="Search"
            style={{
              font: 'inherit',
              padding: '14px 16px',
              borderRadius: 12,
              border: '1px solid var(--px-color-neutral-400)',
            }}
          />
          <ul className="palette__list">
            {SEARCH_ITEMS.map((s) => (
              <li key={s.label}>
                <a href={asset(s.href)} onClick={() => dlg.current?.close()}>
                  {s.label}
                  <small>{s.hint}</small>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </dialog>
    </>
  );
}
