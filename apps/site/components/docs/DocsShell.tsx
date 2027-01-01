'use client';
import OnThisPage from './OnThisPage';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Fragment, useEffect, useMemo, useRef, useState } from 'react';
import { DOC_GROUPS, ALL_PAGES, neighbours } from '@/lib/docs';
import { asset, FIGMA_COMMUNITY_URL, GITHUB } from '@/lib/base';
import { GithubMark } from '../GithubMark';
import { CaretDown, MagnifyingGlass } from '../icons';
import { Badge, Button } from '../ui';
import type { Icon } from '@pixxels/icons';
import { FigmaMark } from '../FigmaMark';
import Helpful from './Helpful';

const norm = (p: string) => p.replace(/^\/|\/$/g, '').replace(/^docs\/?/, '');

function Toc() {
  const path = usePathname();
  return (
    <OnThisPage
      selector=".dx-article h2[id], .dx-article h3[id]"
      rescan={path}
      empty={<div className="dx-toc-none" />}
    />
  );
}

function Search({ dlg }: { dlg: React.RefObject<HTMLDialogElement | null> }) {
  const [q, setQ] = useState('');
  const [sel, setSel] = useState(0);
  const hits = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return ALL_PAGES;
    const title = ALL_PAGES.filter((p) => p.title.toLowerCase().includes(s));
    const rest = ALL_PAGES.filter(
      (p) => !title.includes(p) && `${p.group} ${p.desc}`.toLowerCase().includes(s),
    );
    return [...title, ...rest];
  }, [q]);
  useEffect(() => setSel(0), [q]);
  const go = (slug: string) => {
    dlg.current?.close();
    location.assign(asset(`/docs/${slug}/`));
  };
  return (
    <dialog
      ref={dlg}
      className="dx-search"
      aria-label="Search the docs"
      onClick={(e) => {
        if (e.target === dlg.current) dlg.current?.close();
      }}
      onClose={() => setQ('')}
    >
      <div className="dx-search__box">
        <input
          autoFocus
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search the docs"
          aria-label="Search the docs"
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault();
              setSel((s) => Math.min(s + 1, hits.length - 1));
            }
            if (e.key === 'ArrowUp') {
              e.preventDefault();
              setSel((s) => Math.max(s - 1, 0));
            }
            if (e.key === 'Enter' && hits[sel]) go(hits[sel].slug);
          }}
        />
        <ul>
          {hits.map((p, i) => (
            <li key={p.slug}>
              <a
                href={asset(`/docs/${p.slug}/`)}
                className={i === sel ? 'is-sel' : ''}
                onClick={() => dlg.current?.close()}
              >
                {p.title}
                <small>{p.group}</small>
              </a>
            </li>
          ))}
          {hits.length === 0 && (
            <li className="dx-search__none">Nothing found. Try another word.</li>
          )}
        </ul>
      </div>
    </dialog>
  );
}

export default function DocsShell({ children }: { children: React.ReactNode }) {
  const path = usePathname() || '';
  const slug = norm(path) || 'get-started';
  const dlg = useRef<HTMLDialogElement>(null);
  const [menu, setMenu] = useState(false);
  const wide = slug === 'components';
  const groupOf = DOC_GROUPS.find((g) => g.pages.some((p) => p.slug === slug))?.title;
  const [open, setOpen] = useState<Record<string, boolean>>({ 'Get started': true });
  const subOf = DOC_GROUPS.flatMap((g) => g.pages).find((p) => p.slug === slug)?.sub;
  const [subOpen, setSubOpen] = useState<Record<string, boolean>>({});
  useEffect(() => {
    if (subOf) setSubOpen((o) => (o[subOf] ? o : { ...o, [subOf]: true }));
  }, [subOf]);
  useEffect(() => {
    if (groupOf) setOpen((o) => (o[groupOf] ? o : { ...o, [groupOf]: true }));
  }, [groupOf]);
  const { prev, next } = neighbours(slug);
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        dlg.current?.showModal();
      }
    };
    window.addEventListener('keydown', key);
    return () => window.removeEventListener('keydown', key);
  }, []);
  useEffect(() => {
    setMenu(false);
    window.scrollTo(0, 0);
  }, [path]);
  /* While the menu is open on a phone or tablet, the page behind it stays still,
     the current page is brought into view, and Escape closes it. */
  useEffect(() => {
    if (!menu) return;
    const html = document.documentElement;
    const before = html.style.overflow;
    html.style.overflow = 'hidden';
    document.querySelector('.dx-side a[aria-current="page"]')?.scrollIntoView({ block: 'center' });
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenu(false);
    };
    window.addEventListener('keydown', key);
    return () => {
      html.style.overflow = before;
      window.removeEventListener('keydown', key);
    };
  }, [menu]);
  return (
    <div className="dx">
      <header className="dx-top">
        <button
          type="button"
          className="dx-top__menu"
          aria-label={menu ? 'Close menu' : 'Menu'}
          aria-expanded={menu}
          onClick={() => setMenu((m) => !m)}
        >
          <i />
          <i />
          <i />
        </button>
        <a className="dx-top__brand" href={asset('/')} aria-label="Pixxels Design System, home">
          <img src={asset('/brand/logomark.png')} alt="" width={32} height={32} />
          <img src={asset('/brand/wordmark-dark.png')} alt="Pixxels" height={18} />
        </a>
        {/* A tag, not a link: it only says which part of the site this is. */}
        <Badge type="neutral" icon={false} className="dx-top__tag">
          Docs
        </Badge>
        <div className="dx-top__right">
          <Button
            variant="outline"
            size="md"
            leftIcon={GithubMark as unknown as Icon}
            className="dx-top__b"
            aria-label="GitHub (opens in a new tab)"
            onClick={() => window.open(GITHUB, '_blank', 'noopener,noreferrer')}
          >
            <span className="dx-top__lbl">GitHub</span>
          </Button>
          <Button
            variant="outline"
            size="md"
            leftIcon={FigmaMark as unknown as Icon}
            className="dx-top__b"
            aria-label="Figma file (opens in a new tab)"
            onClick={() => window.open(FIGMA_COMMUNITY_URL, '_blank', 'noopener,noreferrer')}
          >
            <span className="dx-top__lbl">Figma file</span>
          </Button>
        </div>
      </header>
      <div className={`dx-body${wide ? ' dx-body--wide' : ''}`}>
        <aside className={`dx-side${menu ? ' is-open' : ''}`} aria-label="Docs">
          <button
            type="button"
            className="dx-side__search"
            onClick={() => dlg.current?.showModal()}
            aria-label="Search the docs (Ctrl or Command K)"
          >
            <MagnifyingGlass size={16} aria-hidden="true" />
            <span>Search the docs</span>
            <kbd>⌘K</kbd>
          </button>
          <nav>
            {DOC_GROUPS.map((g) => {
              const on = !!open[g.title];
              return (
                <div key={g.title} className="dx-side__g">
                  <button
                    type="button"
                    className="dx-side__h"
                    aria-expanded={on}
                    onClick={() => setOpen((o) => ({ ...o, [g.title]: !on }))}
                  >
                    {g.title}
                    <CaretDown size={14} aria-hidden="true" />
                  </button>
                  <ul hidden={!on}>
                    {g.pages.map((p, i) => (
                      <Fragment key={p.slug}>
                        {p.sub && g.pages[i - 1]?.sub !== p.sub && (
                          <li className="dx-side__sub">
                            <button
                              type="button"
                              aria-expanded={!!subOpen[p.sub]}
                              onClick={() => setSubOpen((o) => ({ ...o, [p.sub!]: !o[p.sub!] }))}
                            >
                              {p.sub}
                              <CaretDown size={14} aria-hidden="true" />
                            </button>
                          </li>
                        )}
                        <li
                          className={p.sub ? 'dx-side__in' : undefined}
                          hidden={!!p.sub && !subOpen[p.sub]}
                        >
                          <Link
                            href={`/docs/${p.slug}/`}
                            aria-current={slug === p.slug ? 'page' : undefined}
                          >
                            {p.title}
                            {p.status && <em>{p.status}</em>}
                          </Link>
                        </li>
                      </Fragment>
                    ))}
                  </ul>
                </div>
              );
            })}
          </nav>
        </aside>
        <div className="dx-main">
          <article className="dx-article">{children}</article>
          <footer className="dx-end">
            <div className="dx-end__in">
              {!wide && (
                <nav className="dx-end__pn" aria-label="Previous and next page">
                  {prev ? (
                    <Link href={`/docs/${prev.slug}/`} rel="prev">
                      <small>← Previous</small>
                      <strong>{prev.title}</strong>
                      <span>{prev.desc}</span>
                    </Link>
                  ) : (
                    <span aria-hidden="true" />
                  )}
                  {next ? (
                    <Link href={`/docs/${next.slug}/`} rel="next" className="is-next">
                      <small>Next →</small>
                      <strong>{next.title}</strong>
                      <span>{next.desc}</span>
                    </Link>
                  ) : (
                    <span aria-hidden="true" />
                  )}
                </nav>
              )}
              <Helpful
                key={slug}
                vote={!wide}
                title={ALL_PAGES.find((p) => p.slug === slug)?.title ?? slug}
              />
              <div className="dx-end__legal">
                <span>© 2026 Roghith JM</span>
                <nav aria-label="Legal">
                  <a href={asset('/licence/')}>Licence</a>
                  <a href={asset('/terms/')}>Terms and conditions</a>
                  <a href={asset('/privacy/')}>Privacy</a>
                </nav>
              </div>
            </div>
          </footer>
        </div>
        <Toc />
      </div>
      <Search dlg={dlg} />
    </div>
  );
}
