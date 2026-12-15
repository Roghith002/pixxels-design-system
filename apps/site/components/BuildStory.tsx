'use client';
import { useEffect, useRef, useState } from 'react';
import { Badge, Button, Checkbox, TextField, Toggle } from './ui';

const PRIMARY = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'] as const;
const NEUTRAL = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'] as const;
const TYPE = [
  { n: 'Display / Large', v: '--px-text-display-lg', px: 56, s: 'Pixxels' },
  { n: 'Heading / Medium', v: '--px-text-heading-md', px: 28, s: 'One shared language' },
  { n: 'Title / Large', v: '--px-text-title-lg', px: 20, s: 'Design and code agree' },
  {
    n: 'Body / Large',
    v: '--px-text-body-lg',
    px: 16,
    s: 'Every screen looks and behaves the same.',
  },
  { n: 'Label / Medium', v: '--px-text-label-md', px: 12, s: 'Label' },
] as const;
const SPACE = [8, 16, 24, 32, 48] as const;
const RADII = [
  ['XS', 'xs', 4],
  ['SM', 'sm', 8],
  ['MD', 'md', 12],
  ['LG', 'lg', 16],
  ['XL', 'xl', 20],
] as const;

const STEPS = [
  {
    id: 'foundations',
    t: 'Start with colour, defined once.',
    d: 'Every colour is a named token, from the lightest tint to the deepest shade.',
  },
  {
    id: 'type',
    t: 'Add type that scales.',
    d: 'One typeface and a set scale of sizes, from display down to labels.',
  },
  {
    id: 'space',
    t: 'Set the space and the corners.',
    d: 'A fixed spacing scale and radius set keep every layout on the same grid.',
  },
  {
    id: 'components',
    t: 'Build with ready-made components.',
    d: 'Buttons, badges, fields and more. Each one is made from the tokens above.',
  },
  {
    id: 'screen',
    t: 'Put them together. Ship the same screen.',
    d: 'The result looks and behaves the same in Figma and in React.',
  },
] as const;

function Scene({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="sty__ramps">
        {[
          ['Primary', 'primary', PRIMARY],
          ['Neutral', 'neutral', NEUTRAL],
        ].map(([name, key, steps]) => (
          <div key={key as string} className="sty__ramp">
            <span className="sty__rl">{name as string}</span>
            <div className="sty__sw">
              {(steps as readonly string[]).map((s) => (
                <div key={s}>
                  <i style={{ background: `var(--px-color-${key}-${s})` }} />
                  <span>{s}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    );
  if (i === 1)
    return (
      <div className="sty__type">
        {TYPE.map((t) => (
          <div key={t.n} className="sty__trow">
            <span className="sty__tl">
              {t.n} · {t.px}px
            </span>
            <span style={{ fontSize: `var(${t.v}-size)`, lineHeight: `var(${t.v}-line-height)` }}>
              {t.s}
            </span>
          </div>
        ))}
      </div>
    );
  if (i === 2)
    return (
      <div className="sty__sp">
        <div className="sty__bars">
          {SPACE.map((s) => (
            <div key={s}>
              <i style={{ width: `var(--px-space-${s})` }} />
              <span>Space {s}</span>
            </div>
          ))}
        </div>
        <div className="sty__rad">
          {RADII.map(([l, k, px]) => (
            <div key={l}>
              <i style={{ borderRadius: `var(--px-radius-${k})` }} />
              <span>
                {l} · {px}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  if (i === 3)
    return (
      <div className="sty__cmps">
        <div className="sty__line">
          <Button variant="filled" size="sm" tabIndex={-1}>
            Filled
          </Button>
          <Button variant="tonal" size="sm" tabIndex={-1}>
            Tonal
          </Button>
          <Button variant="outline" size="sm" tabIndex={-1}>
            Outline
          </Button>
          <Button variant="text" size="sm" tabIndex={-1}>
            Text
          </Button>
        </div>
        <div className="sty__line">
          <Badge type="success">Active</Badge>
          <Badge type="info">Info</Badge>
          <Badge type="warning">Pending</Badge>
          <Badge type="error">Inactive</Badge>
        </div>
        <div className="sty__line">
          <Toggle size="md" label="Notifications" defaultChecked tabIndex={-1} />
          <Checkbox label="Remember me" defaultChecked tabIndex={-1} />
        </div>
      </div>
    );
  return (
    <div className="sty__form">
      <b>Sign in</b>
      <TextField label="Email" placeholder="you@example.com" type="email" tabIndex={-1} />
      <TextField label="Password" placeholder="Your password" type="password" tabIndex={-1} />
      <Checkbox label="Keep me signed in" tabIndex={-1} />
      <Button variant="filled" size="md" tabIndex={-1}>
        Sign in
      </Button>
    </div>
  );
}

export function BuildStory() {
  const root = useRef<HTMLElement>(null);
  const marks = useRef<(HTMLDivElement | null)[]>([]);
  const [a, setA] = useState(0);
  const [flat, setFlat] = useState(false);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setFlat(true);
      return;
    }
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
  }, []);

  const go = (i: number) =>
    marks.current[i]?.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });

  return (
    <section ref={root} className={`sty${flat ? ' sty--flat' : ''}`} aria-labelledby="sty-h">
      <h2 id="sty-h" className="sty__sr">
        How the system fits together
      </h2>
      <div className="sty__stick">
        <div className="sty__l">
          <i className="sty__x sty__x--tl" aria-hidden="true" />
          <i className="sty__x sty__x--tr" aria-hidden="true" />
          <i className="sty__x sty__x--bl" aria-hidden="true" />
          <i className="sty__x sty__x--br" aria-hidden="true" />
          <span className="sty__top">How it fits together</span>
          <div className="sty__copy">
            {STEPS.map((s, i) => (
              <div
                key={s.id}
                className={`sty__c${a === i ? ' is-on' : ''}`}
                style={{ order: i * 2 }}
              >
                <h3>{s.t}</h3>
                <p>{s.d}</p>
              </div>
            ))}
          </div>
          <div className="sty__prog" role="group" aria-label="Steps">
            {STEPS.map((s, i) => (
              <button
                key={s.id}
                type="button"
                className={a === i ? 'is-on' : ''}
                aria-label={`Step ${i + 1} of ${STEPS.length}: ${s.t}`}
                aria-current={a === i ? 'step' : undefined}
                onClick={() => go(i)}
              >
                <i />
              </button>
            ))}
          </div>
        </div>
        <div className="sty__r">
          {STEPS.map((s, i) => (
            <div
              key={s.id}
              className={`sty__scene${a === i ? ' is-on' : ''}`}
              style={{ order: i * 2 + 1 }}
              inert={!flat && a !== i}
            >
              <div className="sty__card" aria-hidden={a !== i && !flat ? true : undefined}>
                <Scene i={i} />
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="sty__marks" aria-hidden="true">
        {STEPS.map((s, i) => (
          <div
            key={s.id}
            id={i === 0 ? 'foundations' : i === 3 ? 'components' : undefined}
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
