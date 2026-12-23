'use client';
import { Fragment, useEffect, useRef } from 'react';
import { asset } from '@/lib/base';
import {
  PxIcon,
  Plus,
  MagnifyingGlass,
  House,
  CheckCircle,
  Warning,
  ChatCircle,
  Lightning,
  Trash,
} from './icons';

const PRIMARY = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'];
const NEUTRAL = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'];
const TYPE = [
  { w: 'Display', k: 'display-lg', meta: '56 / 76' },
  { w: 'Heading', k: 'heading-lg', meta: '32 / 44' },
  { w: 'Title', k: 'title-lg', meta: '20 / 26' },
  { w: 'Body', k: 'body-lg', meta: '16 / 24' },
  { w: 'Label', k: 'label-md', meta: '12 / 16' },
] as const;
const SPACE = [4, 8, 12, 16, 24, 32, 48, 64];
const RADIUS = ['none', 'sm', 'md', 'lg', '2xl', 'full'];
const SHADOW = ['xs', 'sm', 'md', 'lg', 'xl'];

function Ramp({ name, steps }: { name: string; steps: string[] }) {
  return (
    <div className="fd__ramp">
      {steps.map((s) => (
        <div key={s}>
          <i style={{ background: `var(--px-color-${name}-${s})` }} />
          <span>{s}</span>
        </div>
      ))}
    </div>
  );
}

const ICONS = [Plus, MagnifyingGlass, House, CheckCircle, Warning, ChatCircle, Lightning, Trash];

const CELLS = [
  {
    band: 'Look',
    range: '[01–02]',
    t: 'Colour',
    href: '/docs/foundations/colour/',
    cta: 'Explore colour',
    n: '01',
    col: 0,
    wide: true,
    names: 'Primary 50–900 · Neutral 50–900',
  },
  {
    t: 'Type',
    href: '/docs/foundations/typography/',
    cta: 'Explore typography',
    n: '02',
    col: 2,
    names: 'Display · Heading · Title · Body · Label',
  },
  {
    band: 'Structure',
    range: '[03–05]',
    t: 'Spacing',
    href: '/docs/foundations/spacing/',
    cta: 'Explore spacing',
    n: '03',
    col: 0,
    names: 'Steps from 0 to 256',
  },
  {
    t: 'Radius',
    href: '/docs/foundations/radius/',
    cta: 'Explore radius',
    n: '04',
    col: 1,
    names: 'Corner radius, none to full',
  },
  {
    t: 'Elevation',
    href: '/docs/foundations/elevation/',
    cta: 'Explore elevation',
    n: '05',
    col: 2,
    tint: true,
    names: 'Down shadows, xs to 3xl',
  },
  {
    band: 'Symbols',
    range: '[06]',
    t: 'Icons',
    href: '/docs/foundations/icons/',
    cta: 'Explore icons',
    n: '06',
    col: 0,
    full: true,
    names: 'Outline and Filled · 16, 20 and 24',
  },
] as const;

function Preview({ i }: { i: number }) {
  if (i === 0)
    return (
      <div className="fd__ramps">
        <Ramp name="primary" steps={PRIMARY} />
        <Ramp name="neutral" steps={NEUTRAL} />
      </div>
    );
  if (i === 1)
    return (
      <div className="fd__type">
        {TYPE.map((r) => (
          <div key={r.w} className="fd__line">
            <span
              style={{
                fontSize: `var(--px-text-${r.k}-size)`,
                lineHeight: `var(--px-text-${r.k}-line-height)`,
                fontWeight: `var(--px-text-${r.k}-weight)`,
              }}
            >
              {r.w}
            </span>
            <em>{r.meta}</em>
          </div>
        ))}
      </div>
    );
  if (i === 2)
    return (
      <div className="fd__steps fd__steps--end">
        {SPACE.map((n) => (
          <div key={n}>
            <i
              style={{
                width: `var(--px-space-${n})`,
                height: `var(--px-space-${n})`,
                background: 'var(--px-color-primary-500)',
              }}
            />
            <span>{n}</span>
          </div>
        ))}
      </div>
    );
  if (i === 3)
    return (
      <div className="fd__steps">
        {RADIUS.map((n) => (
          <div key={n}>
            <i className="fd__rad" style={{ borderRadius: `var(--px-radius-${n})` }} />
            <span>{n}</span>
          </div>
        ))}
      </div>
    );
  if (i === 5)
    return (
      <div className="fd__icons">
        {(['regular', 'fill'] as const).map((w) => (
          <div key={w} className="fd__irow">
            {ICONS.map((G, k) => (
              <PxIcon key={k} icon={G} size={24} weight={w} />
            ))}
          </div>
        ))}
      </div>
    );
  return (
    <div className="fd__steps fd__steps--sh">
      {SHADOW.map((n) => (
        <div key={n}>
          <i className="fd__sh" style={{ boxShadow: `var(--px-shadow-down-${n})` }} />
          <span>{n}</span>
        </div>
      ))}
    </div>
  );
}

export function Foundations() {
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

  return (
    <section ref={ref} className="st cp fd" id="foundations" aria-labelledby="fd-h">
      <div className="st__head">
        <div>
          <span className="st__label">Foundations</span>
          <h2 id="fd-h" className="st__h">
            The ground every component stands on.
          </h2>
        </div>
        <p className="st__lede">
          Colour, type, spacing, radius, elevation and icons, defined once and used by every
          component.
        </p>
      </div>
      <ul className="st__paths">
        {CELLS.map((c, i) => (
          <Fragment key={c.t}>
            {'band' in c && (
              <li className="cp__band">
                <span>{c.band}</span>
                <span aria-hidden="true">{c.range}</span>
              </li>
            )}
            <li
              id={c.t === 'Icons' ? 'icons' : undefined}
              className={`st__path cp__c${c.col}${'wide' in c ? ' fd__wide' : ''}${'full' in c ? ' fd__full' : ''}${'tint' in c ? ' fd__tint' : ''}`}
              style={{ ['--i' as string]: i % 3 } as React.CSSProperties}
            >
              <div className="st__row">
                <span className="st__rl">{c.t}</span>
                <span className="st__rn" aria-hidden="true">
                  [{c.n}]
                </span>
              </div>
              <div className="st__fig" aria-hidden="true">
                <i className="st__x st__x--tl" />
                <i className="st__x st__x--tr" />
                <i className="st__x st__x--bl" />
                <i className="st__x st__x--br" />
                <i className="st__dot" />
                <div className="st__preview" inert>
                  <Preview i={i} />
                </div>
              </div>
              <div className="st__body">
                <p>{c.names}</p>
                <a className="st__cta" href={asset(c.href)}>
                  {c.cta}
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
