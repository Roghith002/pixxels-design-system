'use client';
import { useEffect, useRef } from 'react';
import { FIGMA_COMMUNITY_URL, GITHUB, asset } from '@/lib/base';

/* The closing section: where to go next. Items that do not exist yet say so. */
const STORYBOOK = 'pnpm --filter @pixxels/react storybook';
const ROWS = [
  {
    n: '01',
    t: 'Read the code',
    d: 'Every package, component and token is on GitHub.',
    link: true,
  },
  {
    n: '02',
    t: 'See each component',
    d: 'Storybook shows every component with its variants and states. Run it from the project:',
    code: STORYBOOK,
  },
  {
    n: '03',
    t: 'Read the docs',
    d: 'Install guides, foundations and a page for every component.',
    docs: true,
  },
  { n: '04', t: 'Get the Figma file', d: 'The same components, designed in Figma.', figma: true },
] as const;

export function ClosingSection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    )
      return;
    el.classList.add('is-armed');
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          el.classList.add('is-in');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el.querySelector('.st__h') ?? el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="st cl" id="get-started" aria-labelledby="cl-h">
      <div className="st__head cl__rev">
        <div>
          <span className="st__label">Next steps</span>
          <h2 id="cl-h" className="st__h">
            Start building with Pixxels.
          </h2>
        </div>
        <p className="st__lede">
          Free to use and modify. Please do not resell it or claim it as your own.
        </p>
      </div>
      <ol className="cl__list cl__rev">
        {ROWS.map((r) => (
          <li key={r.n}>
            <span className="cl__n" aria-hidden="true">
              [{r.n}]
            </span>
            <div className="cl__b">
              <h3>{r.t}</h3>
              <p>{r.d}</p>
              {'code' in r && <code className="cl__code">{r.code}</code>}
            </div>
            <div className="cl__a">
              {'link' in r && (
                <a href={GITHUB} target="_blank" rel="noreferrer">
                  View on GitHub<span className="sl__sr"> (opens in a new tab)</span>{' '}
                  <span aria-hidden="true">↗</span>
                </a>
              )}
              {'docs' in r && (
                <a href={asset('/docs/')}>
                  Open the docs <span aria-hidden="true">→</span>
                </a>
              )}
              {'figma' in r &&
                (FIGMA_COMMUNITY_URL ? (
                  <a href={FIGMA_COMMUNITY_URL} target="_blank" rel="noreferrer">
                    Open in Figma<span className="sl__sr"> (opens in a new tab)</span>{' '}
                    <span aria-hidden="true">↗</span>
                  </a>
                ) : (
                  <span className="cl__soon">Coming soon</span>
                ))}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
