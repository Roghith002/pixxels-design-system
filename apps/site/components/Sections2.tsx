'use client';
import { useEffect, useRef, useState } from 'react';
import {
  Alert,
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  Checkbox,
  Chip,
  Radio,
  RadioGroup,
  Select,
  Tab,
  TabList,
  Tabs,
  TextField,
  Toggle,
  Tooltip,
  useToast,
} from './ui';

const FAMILIES = ['Actions', 'Inputs', 'Navigation', 'Feedback', 'Display'] as const;
type Fam = (typeof FAMILIES)[number];

export function Components() {
  const [fam, setFam] = useState<Fam | 'All'>('All');
  const [radio, setRadio] = useState('a');
  const [sel, setSel] = useState<string | null>('react');
  const [chips, setChips] = useState(['Design', 'Code']);
  const dim = (f: Fam) => (fam !== 'All' && fam !== f ? ' is-dim' : '');
  return (
    <section className="sec sec--n200" id="components" aria-labelledby="comp-h">
      <MosaicArt />
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">04 · Components</span>
          <h2 id="comp-h">Every component, where you would use it</h2>
          <p>Browse by family. Each preview is live, so you can try it before you read the code.</p>
        </div>
        <Tabs
          type="tonal"
          size="lg"
          value={fam}
          onValueChange={(v: string) => setFam(v as Fam | 'All')}
        >
          <TabList aria-label="Component families">
            <Tab value="All">All</Tab>
            {FAMILIES.map((f) => (
              <Tab key={f} value={f}>
                {f}
              </Tab>
            ))}
          </TabList>
        </Tabs>
        <div className="showcase" style={{ marginTop: 24 }}>
          <div className="showcase__dots" />
          <div className="showcase__grid">
            <div className={`sgroup${dim('Actions')}`}>
              <span className="eyebrow">Actions</span>
              <div className="scard">
                <div className="scard__row">
                  <Button variant="filled" size="md">
                    Filled
                  </Button>
                  <Button variant="tonal" size="md">
                    Tonal
                  </Button>
                </div>
                <div className="scard__row">
                  <Button variant="outline" size="md">
                    Outline
                  </Button>
                  <Button variant="text" size="md">
                    Text
                  </Button>
                </div>
                <div className="scard__row">
                  <Chip onRemove={() => setChips((c) => c.slice(1))}>{chips[0] ?? 'Removed'}</Chip>
                  <Chip>Chip</Chip>
                </div>
              </div>
            </div>
            <div className={`sgroup${dim('Inputs')}`}>
              <span className="eyebrow">Inputs</span>
              <div className="scard">
                <TextField
                  label="Project name"
                  placeholder="My project"
                  supportingText="Try typing here"
                />
                <Select
                  label="Framework"
                  value={sel}
                  onChange={setSel}
                  options={[
                    { value: 'react', label: 'React' },
                    { value: 'next', label: 'Next.js' },
                    { value: 'vite', label: 'Vite' },
                  ]}
                />
                <div className="scard__row scard__row--between">
                  <Toggle label="Enabled" defaultChecked />
                  <Checkbox label="Remember" defaultChecked />
                </div>
                <RadioGroup label="Plan" value={radio} onChange={setRadio} name="plan">
                  <Radio value="a" label="Free" />
                  <Radio value="b" label="Team" />
                </RadioGroup>
              </div>
            </div>
            <div className={`sgroup${dim('Navigation')}`}>
              <span className="eyebrow">Navigation</span>
              <div className="scard">
                <Breadcrumbs
                  items={[
                    { label: 'Home', href: '#hero' },
                    { label: 'Components', href: '#components' },
                    { label: 'Buttons' },
                  ]}
                />
                <Tabs type="underline" size="sm" defaultValue="one">
                  <TabList aria-label="Example tabs">
                    <Tab value="one">Overview</Tab>
                    <Tab value="two">Usage</Tab>
                    <Tab value="three">Code</Tab>
                  </TabList>
                </Tabs>
              </div>
            </div>
            <div className={`sgroup${dim('Feedback')}`}>
              <span className="eyebrow">Feedback</span>
              <div className="scard">
                <Alert status="success" heading="Saved" onClose={() => undefined}>
                  Your changes are live.
                </Alert>
                <Alert status="warning" type="filled" heading="Heads up" onClose={() => undefined}>
                  Check this before you ship.
                </Alert>
              </div>
            </div>
            <div className={`sgroup${dim('Display')}`}>
              <span className="eyebrow">Display</span>
              <div className="scard">
                <div className="scard__row">
                  <Avatar name="Roghith J" size="lg" />
                  <Avatar name="Asha K" />
                  <Avatar name="Dev P" size="sm" />
                </div>
                <div className="scard__row">
                  <Badge type="neutral">Neutral</Badge>
                  <Badge type="info">Info</Badge>
                  <Badge type="success">Success</Badge>
                  <Badge type="error">Error</Badge>
                </div>
                <Tooltip content="This is a tooltip" side="top">
                  <Button variant="tonal" size="sm" style={{ alignSelf: 'flex-start' }}>
                    Hover me
                  </Button>
                </Tooltip>
              </div>
            </div>
          </div>
        </div>
        <p className="scap">All of these are the real Pixxels components. The full set has 42.</p>
      </div>
    </section>
  );
}
function MosaicArt() {
  return (
    <svg className="mosaic" viewBox="0 0 290 290" aria-hidden="true" data-mosaic>
      {Array.from({ length: 25 }).map((_, i) => (
        <rect
          key={i}
          x={(i % 5) * 58}
          y={Math.floor(i / 5) * 58}
          width={50}
          height={50}
          rx={10}
          fill={['#D8C4FB', '#A87BF5', '#7A3EED', '#EFE6FD'][(i * 7) % 4]}
        />
      ))}
    </svg>
  );
}

export function Ribbon() {
  const words = [
    'Colour',
    'Type',
    'Spacing',
    'Radius',
    'Elevation',
    'Icons',
    'Buttons',
    'Inputs',
    'Tabs',
    'Alerts',
  ];
  return (
    <div className="ribbon" aria-hidden="true" data-ribbon>
      <svg viewBox="0 0 1440 180" preserveAspectRatio="none">
        <path
          d="M0 100 C 240 20, 480 180, 720 90 S 1200 10, 1440 90 L1440 180 L0 180Z"
          fill="#EFE6FD"
        />
        <path
          d="M0 100 C 240 20, 480 180, 720 90 S 1200 10, 1440 90"
          stroke="#A87BF5"
          strokeWidth="3"
          fill="none"
        />
      </svg>
      <div className="ribbon__words">
        {[...words, ...words].map((w, i) => (
          <span key={i} data-word style={{ left: `${i * 9}%`, top: 70 + Math.sin(i) * 26 }}>
            {w}
          </span>
        ))}
      </div>
    </div>
  );
}

const CARDS = ['Sign in', 'Revenue', 'Team', 'Settings', 'Profile'];
export function Examples() {
  const [i, setI] = useState(2);
  const drag = useRef<number | null>(null);
  const go = (n: number) => setI(Math.max(0, Math.min(CARDS.length - 1, n)));
  const body = (c: string) => {
    if (c === 'Sign in')
      return (
        <>
          <h3>Sign in</h3>
          <TextField label="Email" placeholder="you@example.com" />
          <Checkbox label="Remember me" />
          <Button variant="filled" size="md">
            Sign in
          </Button>
        </>
      );
    if (c === 'Revenue')
      return (
        <>
          <h3>Revenue</h3>
          <div className="row">
            <b style={{ fontSize: 32 }}>$48.2k</b>
            <Badge type="success">Up 12%</Badge>
          </div>
          <div className="bars" aria-hidden="true">
            {[40, 60, 45, 75, 55, 90, 70].map((h, k) => (
              <i key={k} style={{ height: `${h}%` }} />
            ))}
          </div>
        </>
      );
    if (c === 'Team')
      return (
        <>
          <h3>Team</h3>
          <div className="row">
            <Avatar name="Roghith J" />
            <Avatar name="Asha K" />
            <Avatar name="Dev P" />
            <Avatar name="Mira S" />
          </div>
          <Badge type="info">4 members</Badge>
          <Button variant="tonal" size="md">
            Invite
          </Button>
        </>
      );
    if (c === 'Settings')
      return (
        <>
          <h3>Settings</h3>
          <Toggle label="Notifications" defaultChecked />
          <Toggle label="Weekly summary" />
          <Toggle label="Beta features" />
        </>
      );
    return (
      <>
        <h3>Profile</h3>
        <div className="row">
          <Avatar name="Roghith J" size="lg" />
          <div>
            <b>Roghith</b>
            <p>Product designer</p>
          </div>
        </div>
        <Button variant="filled" size="md">
          Message
        </Button>
      </>
    );
  };
  return (
    <section className="sec sec--n50" id="examples" aria-labelledby="ex-h">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">05 · Real examples</span>
          <h2 id="ex-h">See them working together</h2>
          <p>Components combined the way real screens use them.</p>
        </div>
        <div
          className="cover"
          role="group"
          aria-roledescription="carousel"
          aria-label="Example screens"
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') go(i + 1);
            if (e.key === 'ArrowLeft') go(i - 1);
          }}
          onPointerDown={(e) => {
            drag.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (drag.current !== null) {
              const d = e.clientX - drag.current;
              if (Math.abs(d) > 50) go(i + (d < 0 ? 1 : -1));
              drag.current = null;
            }
          }}
        >
          {CARDS.map((c, k) => {
            const o = k - i;
            const a = Math.abs(o);
            const x = o * 260;
            const rot = Math.max(-1, Math.min(1, o)) * -35;
            return (
              <div
                key={c}
                className="cover__item"
                aria-hidden={o !== 0}
                style={{
                  transform: `translateX(${x}px) translateZ(${-a * 140}px) rotateY(${rot}deg) scale(${o === 0 ? 1 : 0.88})`,
                  opacity: a > 2 ? 0 : 1 - a * 0.25,
                  zIndex: 10 - a,
                }}
                onClick={() => o !== 0 && go(k)}
              >
                <div className="card">{body(c)}</div>
              </div>
            );
          })}
        </div>
        <div className="cover__ctrl">
          <Button variant="outline" size="sm" onClick={() => go(i - 1)} disabled={i === 0}>
            Previous
          </Button>
          <div className="cover__dots">
            {CARDS.map((c, k) => (
              <button
                key={c}
                aria-label={`Show ${c}`}
                aria-current={k === i}
                onClick={() => go(k)}
              />
            ))}
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={() => go(i + 1)}
            disabled={i === CARDS.length - 1}
          >
            Next
          </Button>
        </div>
      </div>
    </section>
  );
}

const STATES = ['Default', 'Hover', 'Focused', 'Pressed', 'Disabled'] as const;
const FORCE: Record<string, string> = {
  Hover: 'force-hover',
  Focused: 'force-focus',
  Pressed: 'force-pressed',
};
export function States() {
  const rows: [string, (s: string) => React.ReactNode][] = [
    [
      'Button',
      (s) => (
        <Button variant="filled" size="md" disabled={s === 'Disabled'}>
          Button
        </Button>
      ),
    ],
    ['Toggle', (s) => <Toggle aria-label="Toggle" defaultChecked disabled={s === 'Disabled'} />],
    ['Checkbox', (s) => <Checkbox label="Label" defaultChecked disabled={s === 'Disabled'} />],
    [
      'Radio',
      (s) => (
        <RadioGroup label="" name={`r-${s}`} value="a" disabled={s === 'Disabled'}>
          <Radio value="a" label="Label" />
        </RadioGroup>
      ),
    ],
  ];
  return (
    <section className="sec sec--p50" id="states" aria-labelledby="st-h">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">06 · Every state</span>
          <h2 id="st-h">Hover, focus, pressed, disabled. All designed.</h2>
          <p>Each component has every state drawn, so nothing is left to guess.</p>
        </div>
        <div className="matrix" role="table" aria-label="Component states">
          <div className="matrix__row" role="row">
            <span />{' '}
            {STATES.map((s) => (
              <span key={s} className="eyebrow" role="columnheader">
                {s}
              </span>
            ))}
          </div>
          {rows.map(([n, r]) => (
            <div className="matrix__row" role="row" key={n}>
              <b role="rowheader">{n}</b>
              {STATES.map((s) => (
                <div key={s} role="cell" className={FORCE[s] ?? ''}>
                  {r(s)}
                </div>
              ))}
            </div>
          ))}
          <p className="matrix__note">
            Hover, focus and pressed are shown pinned so you can compare them. Try the real thing by
            hovering or tabbing to any control above.
          </p>
        </div>
      </div>
    </section>
  );
}
