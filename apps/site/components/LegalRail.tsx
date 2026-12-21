'use client';
import { useEffect, useRef, useState } from 'react';

type Item = { id: string; label: string };
type Doc = { id: string; href: string; label: string };

/** Left column: the sections of this document (with the current one marked) and the other legal documents. */
export function LegalRail({
  sections,
  docs,
  current,
}: {
  sections: Item[];
  docs: Doc[];
  current: string;
}) {
  const [active, setActive] = useState(sections[0]?.id ?? '');
  const details = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    // On narrow screens the section list starts closed so the document is reached quickly.
    if (details.current && matchMedia('(max-width: 1000px)').matches) details.current.open = false;
    const heads = sections
      .map((s) => document.getElementById(s.id))
      .filter((e): e is HTMLElement => !!e);
    let raf = 0;
    const update = () => {
      raf = 0;
      let cur = heads[0]?.id ?? '';
      for (const h of heads) if (h.getBoundingClientRect().top <= 140) cur = h.id;
      setActive(cur);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [sections]);

  return (
    <aside className="lg__rail">
      <div className="lg__rail-in">
        <details ref={details} open className="lg__sections">
          <summary>On this page</summary>
          <nav aria-label="Sections of this document">
            <ol>
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`#${s.id}`} aria-current={active === s.id ? 'location' : undefined}>
                    {s.label.replace(/^\d+\.\s*/, '')}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </details>
        <nav className="lg__docs" aria-label="Legal documents">
          <b>Legal documents</b>
          <ul>
            {docs.map((d) => (
              <li key={d.id}>
                <a href={d.href} aria-current={d.id === current ? 'page' : undefined}>
                  {d.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </aside>
  );
}
