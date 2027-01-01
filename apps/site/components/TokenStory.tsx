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
    const upd = () => setFlat(rm.matches);
    upd();
    rm.addEventListener('change', upd);
    return () => rm.removeEventListener('change', upd);
  }, []);

  /* Where we are in the story is read from the scroll position, so step 01 shows the moment the section pins.
     One wheel notch, one swipe or one key press moves exactly one step; at the first and last step the page
     scrolls on as normal. */
  useEffect(() => {
    if (flat) return;
    const pinTop = () =>
      parseFloat(getComputedStyle(document.querySelector('.sty__stick')!).top) || 0;
    const geo = () => {
      const m0 = marks.current[0];
      const m1 = marks.current[1];
      if (!m0 || !m1) return null;
      const t0 = m0.getBoundingClientRect().top;
      const step = m1.getBoundingClientRect().top - t0;
      return { d: pinTop() - t0, step, start: scrollY + t0 - pinTop() };
    };
    let raf = 0;
    const update = () => {
      raf = 0;
      const g = geo();
      if (!g || !prog.current) return;
      const last = (STEPS.length - 1) * g.step;
      const p = Math.min(1, Math.max(0, g.d / last));
      prog.current.style.setProperty('--pg', p.toFixed(4));
      setA(Math.min(STEPS.length - 1, Math.max(0, Math.round(g.d / g.step))));
    };
    const queue = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();

    let lock = 0;
    let lastWheel = 0;
    let used = false;
    // Which step to move to from here, or -1 when the page should just scroll on.
    const target = (dir: number) => {
      const g = geo();
      if (!g) return null;
      const last = (STEPS.length - 1) * g.step;
      if (g.d < -2 || g.d > last + 2) return null;
      const k = dir > 0 ? Math.floor(g.d / g.step + 0.02) + 1 : Math.ceil(g.d / g.step - 0.02) - 1;
      if (k < 0 || k > STEPS.length - 1) return null;
      return g.start + k * g.step;
    };
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaY) < Math.abs(e.deltaX)) return;
      const y = target(Math.sign(e.deltaY));
      if (y === null) return;
      e.preventDefault();
      const now = performance.now();
      const fresh = now - lastWheel > 110;
      lastWheel = now;
      if (fresh) used = false;
      if (used || now < lock) return;
      used = true;
      lock = now + 600;
      scrollTo({ top: y, behavior: 'smooth' });
    };
    let ty = 0;
    let dy = 0;
    const onTouchStart = (e: TouchEvent) => {
      ty = e.touches[0].clientY;
      dy = 0;
    };
    const onTouchMove = (e: TouchEvent) => {
      dy = ty - e.touches[0].clientY;
      if (target(Math.sign(dy || 1)) !== null && e.cancelable) e.preventDefault();
    };
    // The step is taken when the finger lifts, so the browser cannot cancel the glide.
    const onTouchEnd = () => {
      if (Math.abs(dy) < 36 || performance.now() < lock) return;
      const y = target(Math.sign(dy));
      dy = 0;
      if (y === null) return;
      lock = performance.now() + 600;
      scrollTo({ top: y, behavior: 'smooth' });
    };
    addEventListener('scroll', queue, { passive: true });
    addEventListener('resize', queue);
    addEventListener('wheel', onWheel, { passive: false });
    addEventListener('touchstart', onTouchStart, { passive: true });
    addEventListener('touchmove', onTouchMove, { passive: false });
    addEventListener('touchend', onTouchEnd, { passive: true });
    return () => {
      removeEventListener('scroll', queue);
      removeEventListener('resize', queue);
      removeEventListener('wheel', onWheel);
      removeEventListener('touchstart', onTouchStart);
      removeEventListener('touchmove', onTouchMove);
      removeEventListener('touchend', onTouchEnd);
      cancelAnimationFrame(raf);
    };
  }, [flat]);

  const go = (i: number) => {
    const m0 = marks.current[0];
    const m1 = marks.current[1];
    if (!m0 || !m1) return;
    const pin = parseFloat(getComputedStyle(document.querySelector('.sty__stick')!).top) || 0;
    const t0 = m0.getBoundingClientRect().top;
    const step = m1.getBoundingClientRect().top - t0;
    scrollTo({
      top: scrollY + t0 - pin + i * step,
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  };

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
