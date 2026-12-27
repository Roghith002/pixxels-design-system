'use client';
import { useEffect, useRef } from 'react';
import { Button } from './ui';
import { Screen } from './ExamplesScreens';
import { asset } from '@/lib/base';

const SWATCH = ['50', '100', '300', '500', '700', '900'] as const;

const PATHS = [
  {
    n: '01',
    t: 'Design',
    d: 'Colour, type, spacing, components and icons in one Figma library, all built on shared tokens.',
    href: '/docs/get-started/design/',
    cta: 'Start designing',
  },
  {
    n: '02',
    t: 'Build',
    d: 'The same components in React and as web components, with tokens as CSS variables and TypeScript types.',
    href: '/docs/get-started/develop/',
    cta: 'Start building',
  },
  {
    n: '03',
    t: 'Ship',
    d: 'What you designed is what goes live. Every screen looks and behaves the same in Figma and in code.',
    href: '/docs/get-started/#how-it-fits-together',
    cta: 'See how it fits together',
  },
] as const;

export function Statement() {
  const ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    )
      return;
    // Hide the content only once script is running, so it never stays invisible without script.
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
    const target = el.querySelector('.st__h') ?? el;
    io.observe(target);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="st" id="statement" aria-labelledby="st-h">
      <div className="st__head">
        <div>
          <span className="st__label">What Pixxels is</span>
          <h2 id="st-h" className="st__h">
            One system for the way your team <span>designs,</span> <span>builds</span> and{' '}
            <span>ships.</span>
          </h2>
        </div>
        <p className="st__lede">
          Pick a path. Each one is built from the same tokens, so what you design in Figma is what
          you ship in React.
        </p>
      </div>
      <ul className="st__paths">
        {PATHS.map((p, i) => (
          <li
            key={p.t}
            className="st__path"
            style={{ ['--i' as string]: i } as React.CSSProperties}
          >
            <div className="st__row">
              <span className="st__rl">{p.t}</span>
              <span className="st__rn" aria-hidden="true">
                [{p.n}]
              </span>
            </div>
            <div className={`st__fig${i === 2 ? ' st__fig--screen' : ''}`} aria-hidden="true">
              <i className="st__x st__x--tl" />
              <i className="st__x st__x--tr" />
              <i className="st__x st__x--bl" />
              <i className="st__x st__x--br" />
              <i className="st__dot" />
              <div className={`st__preview${i === 2 ? ' st__preview--screen' : ''}`} inert>
                {i === 0 && (
                  <div className="st__sw">
                    {SWATCH.map((s) => (
                      <div key={s}>
                        <i style={{ background: `var(--px-color-primary-${s})` }} />
                        <span>{s}</span>
                      </div>
                    ))}
                  </div>
                )}
                {i === 1 && (
                  <div className="st__ide">
                    <div className="st__ide-bar">
                      <i />
                      <i />
                      <i />
                      <span>Save.tsx</span>
                    </div>
                    <pre>
                      <code>
                        <span className="k">import</span> {'{ '}
                        <span className="c">Button</span>
                        {' }'} <span className="k">from</span>{' '}
                        <span className="s">'@pixxels/react'</span>;{'\n\n'}
                        <span className="k">export function</span> <span className="f">Save</span>(){' '}
                        {'{'}
                        {'\n'}
                        {'  '}
                        <span className="k">return</span> ({'\n'}
                        {'    <'}
                        <span className="c">Button</span> <span className="a">variant</span>=
                        <span className="s">"filled"</span>
                        {'>'}
                        {'\n'}
                        {'      Save'}
                        {'\n'}
                        {'    </'}
                        <span className="c">Button</span>
                        {'>'}
                        {'\n'}
                        {'  );'}
                        {'\n'}
                        {'}'}
                      </code>
                    </pre>
                  </div>
                )}
                {i === 2 && <Screen id="login" />}
              </div>
            </div>
            <div className="st__body">
              <h3>{p.t}</h3>
              <p>{p.d}</p>
              <a className="st__cta" href={asset(p.href)}>
                {p.cta}
                <span aria-hidden="true"> →</span>
              </a>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}
