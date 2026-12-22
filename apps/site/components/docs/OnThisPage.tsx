'use client';
import { useEffect, useState, type ReactNode } from 'react';

type Item = { id: string; text: string; lvl: 2 | 3; parent: string };

/**
 * The "On this page" list: one quiet rail, the main sections, and the sub-items of the section you
 * are reading. Shows nothing when a page has fewer than three headings.
 */
export default function OnThisPage({
  selector,
  rescan,
  className = '',
  empty = null,
}: {
  /** CSS selector for the headings to list, such as ".dx-article h2[id], .dx-article h3[id]". */
  selector: string;
  /** Changes when the page or tab changes, so the list is read again. */
  rescan: string;
  className?: string;
  empty?: ReactNode;
}) {
  const [items, setItems] = useState<Item[]>([]);
  const [cur, setCur] = useState('');
  const [scanned, setScanned] = useState(false);

  useEffect(() => {
    let heads: HTMLElement[] = [];
    let raf = 0;
    const find = () => {
      setScanned(true);
      heads = [...document.querySelectorAll<HTMLElement>(selector)].filter(
        (h) => !h.closest('[hidden]'),
      );
      let parent = '';
      setItems(
        heads.map((h) => {
          const lvl = h.tagName === 'H2' ? 2 : 3;
          if (lvl === 2) parent = h.id;
          return { id: h.id, text: h.textContent ?? '', lvl, parent: lvl === 3 ? parent : '' };
        }),
      );
    };
    const mark = () => {
      raf = 0;
      if (!heads.length) return;
      const atEnd =
        window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 6;
      let id = heads[0].id;
      for (const h of heads) {
        if (h.getBoundingClientRect().top <= 150) id = h.id;
        else break;
      }
      setCur(atEnd ? heads[heads.length - 1].id : id);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(mark);
    };
    const start = () => {
      find();
      mark();
    };
    const first = requestAnimationFrame(start);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('dx-tab', start);
    return () => {
      cancelAnimationFrame(first);
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('dx-tab', start);
    };
  }, [selector, rescan]);

  if (!scanned) return <div />;
  if (items.length < 3) return <>{empty}</>;
  const hasMain = items.some((i) => i.lvl === 2);
  const here = items.find((i) => i.id === cur);
  const openMain = here ? (here.lvl === 2 ? here.id : here.parent) : '';
  const shown = items.filter((i) => !hasMain || i.lvl === 2 || i.parent === openMain);

  return (
    <nav className={`dx-toc ${className}`.trim()} aria-label="On this page">
      <b>On this page</b>
      <ul>
        {shown.map((i) => (
          <li key={i.id} className={i.lvl === 3 && hasMain ? 'is-sub' : ''}>
            <a href={`#${i.id}`} aria-current={cur === i.id ? 'true' : undefined}>
              {i.text}
            </a>
          </li>
        ))}
      </ul>
      <button type="button" className="dx-toc__top" onClick={() => window.scrollTo({ top: 0 })}>
        Back to top
      </button>
    </nav>
  );
}
