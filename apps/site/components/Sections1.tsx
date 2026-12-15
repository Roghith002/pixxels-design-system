'use client';
import { useState } from 'react';
import { Avatar, AvatarGroup, Badge, Button, Checkbox, TextField, Toggle } from './ui';
import { asset } from '@/lib/base';

export function Hero() {
  const [on, setOn] = useState(true);
  return (
    <section className="hero" id="hero" aria-labelledby="hero-h">
      <div className="wrap hero__body">
        <div className="hero__copy" data-hero="copy">
          <span className="eyebrow">Design system · Figma + React</span>
          <h1 id="hero-h">The design system that is the same in Figma and in code.</h1>
          <p className="hero__lede">
            Pixxels gives designers and developers one set of colours, type, spacing and components,
            so what you design is what ships.
          </p>
          <div className="hero__actions">
            <Button variant="filled" size="lg" onClick={() => (location.hash = 'get-started')}>
              Get started
            </Button>
            <Button variant="outline" size="lg" onClick={() => (location.hash = 'components')}>
              Browse components
            </Button>
          </div>
          <p className="hero__proof">Built with React and TypeScript · Nunito Sans</p>
        </div>
        <div className="hero__scene" aria-label="Live Pixxels components">
          <div className="card card--signin" data-depth="0.2">
            <h3>Sign in</h3>
            <TextField label="Email" placeholder="you@example.com" type="email" />
            <TextField label="Password" placeholder="Your password" type="password" />
            <Checkbox label="Keep me signed in" />
            <Button variant="filled" size="md">
              Sign in
            </Button>
          </div>
          <div className="card card--settings" data-depth="0.4">
            <h3>Settings</h3>
            <Toggle
              label="Notifications"
              checked={on}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => setOn(e.target.checked)}
            />
            <Toggle label="Weekly summary" defaultChecked />
            <Toggle label="Beta features" />
          </div>
          <div className="card card--status" data-depth="0.6">
            <div className="row">
              <b>Release status</b>
              <AvatarGroup>
                <Avatar initials="RJ" size="md" />
                <Avatar initials="AK" size="md" />
                <Avatar initials="DP" size="md" />
              </AvatarGroup>
            </div>
            <div className="badges">
              <Badge type="success">Stable</Badge>
              <Badge type="info">42 components</Badge>
              <Badge type="warning">In review</Badge>
            </div>
          </div>
        </div>
      </div>
      <div className="hero__columns" aria-hidden="true" data-hero="cols">
        {[90, 140, 110, 170, 120, 150, 100, 160, 130, 180, 115, 145].map((h, i) => (
          <span key={i} style={{ height: h }} />
        ))}
      </div>
    </section>
  );
}

const PATHS = [
  {
    t: 'Designers',
    d: 'Use the Figma library, tokens and guidelines to design screens that match the code.',
    href: '#foundations',
    art: 'grid',
  },
  {
    t: 'Developers',
    d: 'Install the React components and tokens and ship with the same look.',
    href: '#get-started',
    art: 'code',
  },
  {
    t: 'Product teams',
    d: 'See what exists, what is new and how to ask for a change.',
    href: '#whats-new',
    art: 'list',
  },
];
function PathArt({ k }: { k: string }) {
  const c = ['#7A3EED', '#A87BF5', '#D8C4FB', '#432282'];
  return (
    <svg viewBox="0 0 220 160" role="img" aria-hidden="true">
      {k === 'grid' &&
        [0, 1, 2, 3, 4, 5].map((i) => (
          <rect
            key={i}
            x={20 + (i % 3) * 66}
            y={24 + Math.floor(i / 3) * 62}
            width={56}
            height={52}
            rx={10}
            fill={c[i % 4]}
          />
        ))}
      {k === 'code' && (
        <>
          <rect x={24} y={20} width={172} height={120} rx={12} fill="#432282" />
          <rect x={40} y={42} width={70} height={8} rx={4} fill="#D8C4FB" />
          <rect x={56} y={62} width={100} height={8} rx={4} fill="#A87BF5" />
          <rect x={56} y={82} width={60} height={8} rx={4} fill="#7A3EED" />
          <rect x={40} y={102} width={90} height={8} rx={4} fill="#D8C4FB" />
        </>
      )}
      {k === 'list' &&
        [0, 1, 2].map((i) => (
          <g key={i}>
            <circle cx={44} cy={42 + i * 40} r={12} fill={c[i]} />
            <rect x={68} y={36 + i * 40} width={110 - i * 18} height={12} rx={6} fill={c[i]} />
          </g>
        ))}
    </svg>
  );
}
export function Paths() {
  return (
    <section
      className="sec sec--n50"
      id="paths"
      aria-labelledby="paths-h"
      style={{ marginTop: -40, borderRadius: '40px 40px 0 0', zIndex: 3 }}
      data-slide
    >
      <DotField />
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">01 · Pick your path</span>
          <h2 id="paths-h">Start where you are</h2>
          <p>Three short paths into the same system. Pick the one that matches your work.</p>
        </div>
        <div className="paths">
          {PATHS.map((p) => (
            <a key={p.t} className="path" href={p.href} data-reveal>
              <div className="path__art">
                <PathArt k={p.art} />
              </div>
              <h3>{p.t}</h3>
              <p>{p.d}</p>
              <div className="path__cta">
                <span>Open path</span>
                <span aria-hidden="true">→</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
export function DotField() {
  const dots = [];
  for (let y = 0; y < 14; y++)
    for (let x = 0; x < 14; x++)
      dots.push(
        <circle
          key={`${x}-${y}`}
          data-dot
          cx={20 + x * 38}
          cy={20 + y * 38}
          r={3}
          fill="#A87BF5"
        />,
      );
  return (
    <svg className="dotfield" viewBox="0 0 560 560" aria-hidden="true" data-dotfield>
      {dots}
    </svg>
  );
}

const SWATCHES = [
  ['#7A3EED', 'Purple'],
  ['#2E7D32', 'Green'],
  ['#C2410C', 'Orange'],
  ['#0369A1', 'Blue'],
  ['#BE185D', 'Pink'],
] as const;
export function TokenDemo() {
  const [sel, setSel] = useState(0);
  const val = SWATCHES[sel][0];
  const scope = {
    ['--px-color-primary' as string]: val,
    ['--px-color-primary-500' as string]: val,
  } as React.CSSProperties;
  const strip = [
    'color/primary/500',
    'radius/md',
    'space/16',
    'type/title-l',
    'shadow/md',
    'color/neutral/300',
    'color/primary/100',
    'radius/lg',
    'space/24',
    'type/body-m',
  ];
  return (
    <section className="sec sec--n200" id="tokens" aria-labelledby="tok-h" data-pin-tokens>
      <div className="wrap" style={scope}>
        <div className="sec-head">
          <span className="eyebrow">02 · One token, everywhere</span>
          <h2 id="tok-h">Change it once. It changes everywhere.</h2>
          <p>One value in Figma becomes one token in code and the same colour on the page.</p>
        </div>
        <div className="tokens-stage">
          <div className="tokens">
            <div className="tcard" data-tstep="1">
              <span className="tcard__step">1 · Figma variable</span>
              <h3>color/primary/500</h3>
              <div className="swatch">
                <i style={{ background: val }} />
                <code>{val}</code>
              </div>
              <p>The value is defined once, as a variable.</p>
            </div>
            <div className="tcard" data-tstep="2">
              <span className="tcard__step">2 · Code token</span>
              <h3>A CSS variable</h3>
              <pre className="codebox" style={{ margin: 0, overflow: 'auto' }}>
                <code>{`--color-primary-500: ${val};\n.button {\n  background: var(--color-primary-500);\n}`}</code>
              </pre>
            </div>
            <div className="tcard" data-tstep="3">
              <span className="tcard__step">3 · Live page</span>
              <h3>Primary 500</h3>
              <Button variant="filled" size="md" style={{ alignSelf: 'flex-start' }}>
                Get started
              </Button>
              <p>Every place the token is used updates together.</p>
            </div>
          </div>
          <div className="tprogress" aria-hidden="true">
            <i data-tprog />
          </div>
        </div>
        <div className="token-strip" aria-label="Example token names">
          {strip.map((t) => (
            <span key={t}>{t}</span>
          ))}
        </div>
        <div className="picker" role="group" aria-label="Try another colour">
          <span className="picker__label">Try another colour</span>
          {SWATCHES.map(([c, n], i) => (
            <button
              key={c}
              aria-label={n}
              aria-pressed={sel === i}
              style={{ background: c }}
              onClick={() => setSel(i)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

const FOUND = [
  { id: 'colour', t: 'Colour', d: 'Ten steps of purple, plus neutrals and status colours.' },
  { id: 'type', t: 'Typography', d: 'One family, a clear scale, readable at every size.' },
  { id: 'spacing', t: 'Spacing', d: 'A short set of steps that keeps layouts tidy.' },
  { id: 'radius', t: 'Radius', d: 'From sharp to fully round, always in the same family.' },
  { id: 'elevation', t: 'Elevation', d: 'Soft layers that show what sits above what.' },
  { id: 'icons', t: 'Icons', d: 'A consistent set, one stroke weight and one grid.' },
];
function FArt({ id }: { id: string }) {
  const s = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
  if (id === 'colour')
    return (
      <svg viewBox="0 0 348 220" preserveAspectRatio="xMidYMid slice">
        {s.map((n, i) => (
          <rect
            key={n}
            x={i * 34.8}
            y={0}
            width={35}
            height={220}
            style={{ fill: `var(--px-color-primary-${n})` }}
          />
        ))}
      </svg>
    );
  if (id === 'type')
    return (
      <div className="ftile__aa" aria-hidden="true">
        Aa
      </div>
    );
  if (id === 'spacing')
    return (
      <svg viewBox="0 0 348 220">
        {[8, 16, 24, 32, 48].map((w, i) => (
          <rect
            key={w}
            x={40}
            y={26 + i * 36}
            width={w * 5}
            height={20}
            rx={4}
            fill="#7A3EED"
            opacity={0.5 + i * 0.12}
          />
        ))}
      </svg>
    );
  if (id === 'radius')
    return (
      <svg viewBox="0 0 348 220">
        {[0, 8, 16, 28, 60].map((r, i) => (
          <rect
            key={r}
            x={24 + i * 62}
            y={80}
            width={52}
            height={60}
            rx={Math.min(r, 30)}
            fill="#7A3EED"
          />
        ))}
      </svg>
    );
  if (id === 'elevation')
    return (
      <svg viewBox="0 0 348 220">
        {[0, 1, 2].map((i) => (
          <rect
            key={i}
            x={60 + i * 36}
            y={40 + i * 28}
            width={160}
            height={100}
            rx={16}
            fill="#fff"
            stroke="#D8C4FB"
            style={{ filter: `drop-shadow(0 ${4 + i * 5}px ${6 + i * 6}px rgb(67 34 130 / .2))` }}
          />
        ))}
      </svg>
    );
  return (
    <svg
      viewBox="0 0 348 220"
      fill="none"
      stroke="#7A3EED"
      strokeWidth="6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="90" cy="80" r="30" />
      <path d="M170 110l30-60 30 60zM260 60h60v60h-60zM80 170h190" />
    </svg>
  );
}
export function Foundations() {
  return (
    <section className="sec sec--n50" id="foundations" aria-labelledby="found-h">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">03 · Foundations</span>
          <h2 id="found-h">The building blocks</h2>
          <p>Colour, type, spacing, radius, elevation and icons, each with its own page.</p>
        </div>
        <div className="found">
          <nav className="found__index" aria-label="On this page">
            <b>On this page</b>
            {FOUND.map((f) => (
              <a key={f.id} href={`#f-${f.id}`} data-spy={`f-${f.id}`}>
                {f.t}
              </a>
            ))}
          </nav>
          <div className="bento" data-measure>
            {FOUND.map((f) => (
              <a
                key={f.id}
                id={`f-${f.id}`}
                className="ftile"
                href="#foundations"
                data-reveal
                data-measure-label={f.t}
              >
                <div className="ftile__art">
                  <FArt id={f.id} />
                </div>
                <div className="ftile__txt">
                  <h3>{f.t}</h3>
                  <p>{f.d}</p>
                  <span>Explore {f.t.toLowerCase()} →</span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
      <div className="crosshair" aria-hidden="true">
        <i className="h" />
        <i className="v" />
        <em>0 × 0</em>
      </div>
    </section>
  );
}
