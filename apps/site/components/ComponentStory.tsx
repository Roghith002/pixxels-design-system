'use client';
import { useEffect, useRef, useState } from 'react';
import { Button } from './ui';
import { Plus } from './icons';

const STEPS = [
  {
    id: 'components',
    t: 'Start with the footprint.',
    d: 'A button is 40px tall. Everything else fits inside that box.',
  },
  {
    id: 'colour',
    t: 'Add colour.',
    d: 'The fill is a token, Primary 500, with white text on top.',
  },
  {
    id: 'type',
    t: 'Set the type.',
    d: 'One typeface and one size, Body / Large, for every label.',
  },
  {
    id: 'space',
    t: 'Give it room.',
    d: 'Side padding and the gap to the icon come from the spacing scale.',
  },
  {
    id: 'corner',
    t: 'Round the corners.',
    d: 'A 4px corner radius, from the same set as every other component.',
  },
  {
    id: 'done',
    t: 'That’s a component.',
    d: 'One line of React gives you all of it, in every variant.',
  },
] as const;

// The rules below are the Pixxels Button's own (Filled, medium). `at` is the step where the line appears.
const CSS_LINES: { at: number; t: string }[] = [
  { at: 0, t: '.button {' },
  { at: 0, t: '  height: 40px;' },
  { at: 1, t: '  background: var(--px-color-primary);' },
  { at: 1, t: '  color: var(--px-color-on-primary);' },
  { at: 2, t: '  font-size: var(--px-text-body-lg-size);' },
  { at: 2, t: '  line-height: var(--px-text-body-lg-line-height);' },
  { at: 3, t: '  padding-inline: 11px; /* plus a 1px border */' },
  { at: 3, t: '  gap: var(--px-space-8);' },
  { at: 4, t: '  border-radius: var(--px-radius-xs);' },
  { at: 0, t: '}' },
];
const JSX_LINES = [
  "import { Button } from '@pixxels/react';",
  "import { Plus } from '@pixxels/icons';",
  '',
  '<Button variant="filled" size="md" leftIcon={Plus}>',
  '  Create',
  '</Button>',
];

function Scene({ step }: { step: number }) {
  const [copied, setCopied] = useState(false);
  const done = step >= 5;
  const text = done
    ? JSX_LINES.join('\n')
    : CSS_LINES.filter((l) => l.at <= step)
        .map((l) => l.t)
        .join('\n');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {}
  };
  const on = (c: boolean) => (c ? ' is-on' : '');
  return (
    <div className="sty__card cb" data-s={step}>
      <div className="cb__stage">
        <div className={`cb__zoom${on(!done)}`} aria-hidden="true">
          <div className={`cb__btn${on(step < 4)}`}>
            <i className={`cb__fill cb__fill--sq${on(step >= 1 && step < 4)}`} />
            <i className={`cb__fill cb__fill--rd${on(step >= 4)}`} />
            <span className={`cb__ic${on(step >= 3)}`}>
              <Plus size={24} />
            </span>
            <span className={`cb__lbl${on(step >= 2)}`}>Create</span>
            <i className={`cb__g cb__g--l${on(step === 3)}`} />
            <i className={`cb__g cb__g--m${on(step === 3)}`} />
            <i className={`cb__g cb__g--r${on(step === 3)}`} />
          </div>
        </div>
        <div className="cb__tags" aria-hidden="true">
          <span className={`cb__tag cb__tag--h${on(step === 0)}`}>Height 40</span>
          <span className={`cb__tag cb__tag--c${on(step === 1)}`}>Primary 500</span>
          <span className={`cb__tag cb__tag--t${on(step === 2)}`}>Body / Large · 16 / 24</span>
          <span className={`cb__tag cb__tag--s1${on(step === 3)}`}>12</span>
          <span className={`cb__tag cb__tag--s2${on(step === 3)}`}>8</span>
          <span className={`cb__tag cb__tag--s3${on(step === 3)}`}>12</span>
          <span className={`cb__tag cb__tag--r${on(step === 4)}`}>Radius XS · 4</span>
        </div>
        <div className={`cb__final${on(done)}`} inert={!done}>
          <Button variant="filled" size="md" leftIcon={Plus}>
            Create
          </Button>
          <Button variant="tonal" size="md" leftIcon={Plus}>
            Create
          </Button>
          <Button variant="outline" size="md" leftIcon={Plus}>
            Create
          </Button>
          <Button variant="text" size="md" leftIcon={Plus}>
            Create
          </Button>
        </div>
      </div>
      <div className="cb__code">
        <div className="cb__bar">
          <span>{done ? 'React' : 'CSS'}</span>
          <Button variant="text" size="sm" onClick={copy} tabIndex={-1}>
            {copied ? 'Copied' : 'Copy'}
          </Button>
        </div>
        <div className="cb__pre">
          <pre className={`cb__css${on(!done)}`}>
            <code>
              {CSS_LINES.map((l, i) => (
                <span
                  key={i}
                  className={`cb__ln${on(l.at <= step)}${l.at === step && step > 0 ? ' is-new' : ''}`}
                >
                  {l.t || ' '}
                  {'\n'}
                </span>
              ))}
            </code>
          </pre>
          <pre className={`cb__jsx${on(done)}`}>
            <code>{JSX_LINES.join('\n')}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}

export function ComponentStory() {
  const marks = useRef<(HTMLDivElement | null)[]>([]);
  const [a, setA] = useState(0);
  const [flat, setFlat] = useState(false);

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

  const go = (i: number) =>
    marks.current[i]?.scrollIntoView({
      behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'start',
    });

  return (
    <section
      className={`sty sty--cmp${flat ? ' sty--flat' : ''}`}
      style={{ ['--n' as string]: STEPS.length } as React.CSSProperties}
      aria-labelledby="cmp-h"
    >
      <h2 id="cmp-h" className="sty__sr">
        The anatomy of a button: colour, type, spacing and corners make a component
      </h2>
      <div className="sty__stick">
        <div className="sty__l">
          <i className="sty__x sty__x--tl" aria-hidden="true" />
          <i className="sty__x sty__x--tr" aria-hidden="true" />
          <i className="sty__x sty__x--bl" aria-hidden="true" />
          <i className="sty__x sty__x--br" aria-hidden="true" />
          <span className="sty__top">Anatomy of a button</span>
          <div className="sty__copy">
            {STEPS.map((s, i) => (
              <div
                key={s.id}
                className={`sty__c${!flat && a === i ? ' is-on' : ''}`}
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
            id={i === 0 ? 'components' : undefined}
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
