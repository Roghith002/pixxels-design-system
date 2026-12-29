'use client';
import { useEffect, useRef, useState } from 'react';
import { Button } from './ui';
import { Plus } from './icons';

const STEPS = [
  { id: 'foundations', t: 'Every button starts as a box.', d: '' },
  { id: 'colour', t: 'One colour. Defined once.', d: '' },
  { id: 'type', t: 'One type style. Set once.', d: '' },
  { id: 'space', t: 'Spacing from one scale.', d: '' },
  { id: 'radius', t: 'Corners from one set.', d: '' },
  {
    id: 'done',
    t: 'Change one value. Every button follows.',
    d: 'Hover, focus or press the button, then read the code below.',
  },
] as const;

// Each step names the Figma variable and the CSS token. Names and values are the Pixxels library's own.
const CHIPS: { figma: string; css: string }[][] = [
  [{ figma: 'Height', css: '40px' }],
  [{ figma: 'Primary-500 · #7a3eed', css: '--px-color-primary' }],
  [{ figma: 'Body / Large · 16 / 24', css: '--px-text-body-lg-size' }],
  [{ figma: 'Spacing / 12 · Spacing / 8', css: '--px-space-8' }],
  [{ figma: 'Corner Radius / XS · 4', css: '--px-radius-xs' }],
  [],
];

const COLOURS = [
  { label: 'Primary 500', token: '--px-color-primary-500', value: '#7a3eed' },
  { label: 'Primary 800', token: '--px-color-primary-800', value: '#432282' },
  { label: 'Primary 400', token: '--px-color-primary-400', value: '#9565f1' },
  { label: 'Error 500', token: '--px-color-error-500', value: '#dc2626' },
] as const;

const SLABS = [0, 1, 2, 3, 4, 5, 6];

function Scene({ step }: { step: number }) {
  const [copied, setCopied] = useState(false);
  const [hover, setHover] = useState(false);
  const [press, setPress] = useState(false);
  const [focus, setFocus] = useState(false);
  const done = step >= 5;
  const col = COLOURS[0];
  const on = (c: boolean) => (c ? ' is-on' : '');
  const code = [
    '/* tokens */',
    `--px-color-primary: var(${col.token});`,
    '--px-text-body-lg-size: 16px;',
    '--px-space-8: 8px;',
    '--px-radius-xs: 4px;',
    '',
    '/* component */',
    '<Button variant="filled" size="md" leftIcon={Plus}>',
    '  Create',
    '</Button>',
  ].join('\n');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };
  const chips = CHIPS[step] ?? [];

  return (
    <div className="sty__card iso-card">
      <div className={`iso${done ? ' iso--done' : ''}`}>
        <div
          className={`iso__scene${hover ? ' is-hover' : ''}${press ? ' is-press' : ''}${focus ? ' is-focus' : ''}`}
          aria-hidden="true"
        >
          <i className="iso__plate" />
          <i className="iso__fp" />
          <i className="iso__shadow" />
          <i className="iso__ring" />
          {(['sq', 'rd'] as const).map((k) => {
            const vis = k === 'sq' ? step >= 1 && step < 4 : step >= 4;
            return (
              <div key={k} className={`iso__grp${on(vis)}`}>
                {SLABS.map((n) => (
                  <i
                    key={n}
                    className={`iso__slab iso__slab--${k}${on(vis)}`}
                    style={{ ['--z' as string]: `${n * 2}px` } as React.CSSProperties}
                  />
                ))}
                <i className={`iso__top iso__top--${k}${on(vis)}`} />
              </div>
            );
          })}
          <div className={`iso__lbl${on(step >= 2)}`}>
            <Plus size={72} />
            <span>Create</span>
          </div>
          <i className={`iso__g iso__g--l${on(step === 3)}`} />
          <i className={`iso__g iso__g--m${on(step === 3)}`} />
          <i className={`iso__g iso__g--r${on(step === 3)}`} />
        </div>
        {done && (
          <button
            type="button"
            className="iso__hit"
            aria-label="Create"
            onPointerEnter={() => setHover(true)}
            onPointerLeave={() => {
              setHover(false);
              setPress(false);
            }}
            onPointerDown={() => setPress(true)}
            onPointerUp={() => setPress(false)}
            onKeyDown={(e) => {
              if (e.key === ' ' || e.key === 'Enter') setPress(true);
            }}
            onKeyUp={() => setPress(false)}
            onFocus={(e) => setFocus(e.currentTarget.matches(':focus-visible'))}
            onBlur={() => {
              setFocus(false);
              setPress(false);
            }}
          />
        )}
      </div>

      {!done && (
        <div className="iso__chips" aria-live="polite">
          {chips.map((c) => (
            <span key={c.css} className="iso__chip">
              <b>{c.figma}</b>
              <em>{c.css}</em>
            </span>
          ))}
        </div>
      )}

      {done && (
        <>
          <p className="iso__hint">Hover it. Press it.</p>
          <div className="cb__code">
            <div className="cb__bar">
              <span>Tokens and React</span>
              <Button variant="text" size="sm" onClick={copy}>
                {copied ? 'Copied' : 'Copy'}
              </Button>
            </div>
            <pre className="iso__pre" tabIndex={0} aria-label="Tokens and React code">
              <code>{code}</code>
            </pre>
          </div>
        </>
      )}
    </div>
  );
}

export function TokenStory() {
  const marks = useRef<(HTMLDivElement | null)[]>([]);
  const [a, setA] = useState(0);
  const [flat, setFlat] = useState(false);
  const prog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const rm = matchMedia('(prefers-reduced-motion: reduce)');
    const nar = matchMedia('(max-width: 900px)');
    const upd = () => setFlat(rm.matches || nar.matches);
    upd();
    rm.addEventListener('change', upd);
    nar.addEventListener('change', upd);
    return () => {
      rm.removeEventListener('change', upd);
      nar.removeEventListener('change', upd);
    };
  }, []);

  useEffect(() => {
    if (flat) return;
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => {
          if (e.isIntersecting) setA(Number((e.target as HTMLElement).dataset.i));
        });
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    marks.current.forEach((m) => m && io.observe(m));
    return () => io.disconnect();
  }, [flat]);

  // Smooth progress: how far the page has scrolled between the first and the last step.
  useEffect(() => {
    if (flat) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const first = marks.current[0];
      const last = marks.current[STEPS.length - 1];
      if (!first || !last || !prog.current) return;
      const mid = innerHeight / 2;
      const a0 = first.getBoundingClientRect().top;
      const a1 = last.getBoundingClientRect().top;
      const p = a1 === a0 ? 0 : Math.min(1, Math.max(0, (mid - a0) / (a1 - a0)));
      prog.current.style.setProperty('--pg', p.toFixed(4));
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    return () => {
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
      cancelAnimationFrame(raf);
    };
  }, [flat]);

  const go = (i: number) =>
    marks.current[i]?.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });

  return (
    <section
      className={`sty sty--iso${flat ? ' sty--flat' : ''}`}
      id="tokens"
      style={{ ['--n' as string]: STEPS.length } as React.CSSProperties}
      aria-labelledby="ts-h"
    >
      <h2 id="ts-h" className="sty__sr">
        One token, everywhere: colour, type, spacing and corner radius build a button, and changing
        one value changes every button
      </h2>
      <div className="sty__stick">
        <div className="sty__l">
          <i className="sty__x sty__x--tl" aria-hidden="true" />
          <i className="sty__x sty__x--tr" aria-hidden="true" />
          <i className="sty__x sty__x--bl" aria-hidden="true" />
          <i className="sty__x sty__x--br" aria-hidden="true" />
          <span className="sty__top">One token, everywhere</span>
          <div className="sty__copy">
            {STEPS.map((s, i) => (
              <div
                key={s.id}
                className={`sty__c${!flat && a === i ? ' is-on' : ''}`}
                style={{ order: i * 2 }}
              >
                <h3>
                  <span className="ts__sr">{`Step ${i + 1} of ${STEPS.length}: `}</span>
                  {s.t}
                </h3>
                {s.d && <p>{s.d}</p>}
              </div>
            ))}
          </div>
          <div className="sty__prog" ref={prog} role="group" aria-label="Steps">
            <span className="sty__count" aria-hidden="true">
              {String(a + 1).padStart(2, '0')} / {String(STEPS.length).padStart(2, '0')}
            </span>
            <div className="sty__track">
              <i className="sty__fill" aria-hidden="true" />
              {STEPS.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  className={`${a === i ? 'is-on' : ''}${a >= i ? ' is-past' : ''}`}
                  style={{ left: `${(i / (STEPS.length - 1)) * 100}%` }}
                  aria-label={`Step ${i + 1} of ${STEPS.length}: ${s.t}`}
                  aria-current={a === i ? 'step' : undefined}
                  onClick={() => go(i)}
                >
                  <i />
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="sty__r">
          {flat ? (
            STEPS.map((s, i) => (
              <div key={s.id} className="sty__scene is-on" style={{ order: i * 2 + 1 }}>
                <Scene step={i} />
              </div>
            ))
          ) : (
            <div className="sty__scene is-on">
              <Scene step={a} />
            </div>
          )}
        </div>
      </div>
      <div className="sty__marks" aria-hidden="true">
        {STEPS.map((s, i) => (
          <div
            key={s.id}
            data-i={i}
            ref={(el) => {
              marks.current[i] = el;
            }}
          />
        ))}
      </div>
    </section>
  );
}
