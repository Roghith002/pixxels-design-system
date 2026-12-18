'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useMemo, useRef, useState } from 'react';
import { DOC_GROUPS, ALL_PAGES, neighbours } from '@/lib/docs';
import { asset, FIGMA_COMMUNITY_URL, GITHUB } from '@/lib/base';
import { GithubMark } from '../GithubMark';
import { CaretDown, MagnifyingGlass } from '../icons';
import { FigmaMark } from '../FigmaMark';
import Helpful from './Helpful';

const norm = (p: string) => p.replace(/^\/|\/$/g, '').replace(/^docs\/?/, '');

function Toc() {
  const path = usePathname();
  const [items, setItems] = useState<{ id: string; text: string; lvl: number }[]>([]);
  const [active, setActive] = useState('');
  const [title, setTitle] = useState('');
  useEffect(() => {
    const scan = () => {
      setTitle(
        document.querySelector('.dx-article:has(.dx-tabs--toc) h1')?.firstChild?.textContent ?? '',
      );
      const hs = [
        ...document.querySelectorAll<HTMLElement>('.dx-article h2[id], .dx-article h3[id]'),
      ].filter((h) => !h.closest('[hidden]'));
      setItems(
        hs.map((h) => ({ id: h.id, text: h.textContent || '', lvl: h.tagName === 'H2' ? 2 : 3 })),
      );
      return hs;
    };
    let hs = scan();
    const onTab = () => {
      hs = scan();
    };
    window.addEventListener('dx-tab', onTab);
    const io = new IntersectionObserver(
      (es) => {
        const vis = es
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (vis) setActive(vis.target.id);
      },
      { rootMargin: '-80px 0px -70% 0px' },
    );
    hs.forEach((h) => io.observe(h));
    const re = () => {
      io.disconnect();
      hs.forEach((h) => io.observe(h));
    };
    window.addEventListener('dx-tab', re);
    return () => {
      window.removeEventListener('dx-tab', onTab);
      window.removeEventListener('dx-tab', re);
      io.disconnect();
    };
  }, [path]);
  if (items.length < 2) return null;
  return (
    <nav className="dx-toc" aria-label="On this page">
      <b>On this page</b>
      {title && <strong className="dx-toc__title">{title}</strong>}
      <ul>
        {items.map((i) => (
          <li key={i.id} className={i.lvl === 3 ? 'is-sub' : ''}>
            <a href={`#${i.id}`} aria-current={active === i.id ? 'true' : undefined}>
              {i.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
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
  const wide = slug === 'get-started' || slug === 'components';
  const groupOf = DOC_GROUPS.find((g) => g.pages.some((p) => p.slug === slug))?.title;
  const [open, setOpen] = useState<Record<string, boolean>>({ 'Get started': true });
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
  return (
    <div className="dx">
      <header className="dx-top">
        <button
          type="button"
          className="dx-top__menu"
          aria-label="Menu"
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
          <span>Docs</span>
        </a>
        <div className="dx-top__right">
          <button
            type="button"
            className="dx-top__search"
            onClick={() => dlg.current?.showModal()}
            aria-label="Search the docs (Ctrl or Command K)"
          >
            <MagnifyingGlass size={16} aria-hidden="true" />
            <span>Search the docs</span>
            <kbd>⌘K</kbd>
          </button>
          <a
            className="dx-top__icon"
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub (opens in a new tab)"
          >
            <GithubMark size={18} />
          </a>
          {FIGMA_COMMUNITY_URL ? (
            <a
              className="dx-top__icon"
              href={FIGMA_COMMUNITY_URL}
              target="_blank"
              rel="noreferrer"
              aria-label="Figma file (opens in a new tab)"
              title="Open in Figma"
            >
              <FigmaMark size={18} />
            </a>
          ) : (
            <span
              className="dx-top__icon"
              role="img"
              aria-label="Figma file, coming soon"
              title="Figma file coming soon"
            >
              <FigmaMark size={18} />
            </span>
          )}
        </div>
      </header>
      <div className={`dx-body${wide ? ' dx-body--wide' : ''}`}>
        <aside className={`dx-side${menu ? ' is-open' : ''}`} aria-label="Docs">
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
                    {g.pages.map((p) => (
                      <li key={p.slug}>
                        <Link
                          href={`/docs/${p.slug}/`}
                          aria-current={slug === p.slug ? 'page' : undefined}
                        >
                          {p.title}
                          {p.status && <em>{p.status}</em>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              );
            })}
          </nav>
        </aside>
        <div className="dx-main">
          <article className="dx-article">{children}</article>
          {!wide && (
            <Helpful key={slug} title={ALL_PAGES.find((p) => p.slug === slug)?.title ?? slug} />
          )}
          {!wide && (
            <nav className="dx-pn" aria-label="Previous and next page">
              {prev ? (
                <Link href={`/docs/${prev.slug}/`} rel="prev">
                  <small>← Previous</small>
                  <strong>{prev.title}</strong>
                  <span>{prev.desc}</span>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link href={`/docs/${next.slug}/`} rel="next" className="is-next">
                  <small>Next →</small>
                  <strong>{next.title}</strong>
                  <span>{next.desc}</span>
                </Link>
              ) : (
                <span />
              )}
            </nav>
          )}
          <footer className="dx-foot">
            <span>Found a mistake or something missing?</span>
            <a href={`${GITHUB}/issues`} target="_blank" rel="noreferrer">
              Report an issue
            </a>
            <a
              href={`${GITHUB}/edit/main/apps/site/components/docs/pages`}
              target="_blank"
              rel="noreferrer"
            >
              Edit on GitHub
            </a>
            <span className="dx-foot__r">
              <a href={asset('/licence/')}>Licence</a>
              <a href={asset('/terms/')}>Terms and conditions</a>
              <a href={asset('/privacy/')}>Privacy</a>
            </span>
          </footer>
        </div>
        {!wide && <Toc />}
      </div>
      <Search dlg={dlg} />
    </div>
  );
}
