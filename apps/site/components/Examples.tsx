'use client';
import { Fragment, useEffect, useRef } from 'react';
import { SCREENS, Screen } from './ExamplesScreens';
import { asset } from '@/lib/base';

const SCREEN_LINK: Record<string, [string, string]> = {
  login: ['/docs/components/text-field/', 'See text field'],
  form: ['/docs/components/select/', 'See select'],
  table: ['/docs/components/table/', 'See table'],
  settings: ['/docs/components/sidebar/', 'See sidebar'],
};

function useReveal() {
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
    el.querySelectorAll('.st__h, .st__path').forEach((n) => io.observe(n));
    return () => io.disconnect();
  }, []);
  return ref;
}

function Head({ id }: { id: string }) {
  return (
    <div className="st__head">
      <div>
        <span className="st__label">Examples</span>
        <h2 id={id} className="st__h">
          Real screens. Built from the library.
        </h2>
      </div>
      <p className="st__lede">
        Login, forms, tables and settings, made only from Pixxels components with nothing drawn by
        hand.
      </p>
    </div>
  );
}

export function ExamplesSection() {
  const ref = useReveal();
  return (
    <section ref={ref} className="st cp ex2 ex2g" id="examples" aria-labelledby="ex-h">
      <Head id="ex-h" />
      <ul className="st__paths">
        {SCREENS.map((s, i) => (
          <Fragment key={s.id}>
            {i % 2 === 0 && (
              <li className="cp__band">
                <span>{i === 0 ? 'Get in' : 'Manage'}</span>
                <span aria-hidden="true">
                  [{String(i + 1).padStart(2, '0')}–{String(i + 2).padStart(2, '0')}]
                </span>
              </li>
            )}
            <li
              className={`st__path ex2g__c${i % 2}`}
              style={{ ['--i' as string]: i % 2 } as React.CSSProperties}
            >
              <div className="st__row">
                <span className="st__rl">{s.t}</span>
                <span className="st__rn" aria-hidden="true">
                  [{String(i + 1).padStart(2, '0')}]
                </span>
              </div>
              <div className="st__fig" aria-hidden="true">
                <i className="st__x st__x--tl" />
                <i className="st__x st__x--tr" />
                <i className="st__x st__x--bl" />
                <i className="st__x st__x--br" />
                <div className="st__preview" inert>
                  <Screen id={s.id} />
                </div>
              </div>
              <div className="st__body">
                <p>{s.names}</p>
                <a className="st__cta" href={asset(SCREEN_LINK[s.id][0])}>
                  {SCREEN_LINK[s.id][1]}
                  <span aria-hidden="true"> →</span>
                </a>
              </div>
            </li>
          </Fragment>
        ))}
      </ul>
    </section>
  );
}
