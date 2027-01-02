import type { CSSProperties, ReactNode } from 'react';
import { asset } from '@/lib/base';
import { allTokens } from '@/lib/tokens';
import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  Checkbox,
  Chip,
  Tab,
  TabList,
  Tabs,
  TextArea,
  TextField,
  Toggle,
} from '../ui';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Code,
  Columns,
  DotsThreeVertical,
  Export,
  Files,
  FunnelSimple,
  GitBranch,
  Kanban,
  List,
  Paper,
  Ruler,
  Sparkle,
  Terminal,
  UserPlus,
  X,
  Bell,
  BookOpen,
  ChatCircle,
  CheckCircle,
  Copy,
  Cube,
  Dashboard,
  Faders,
  GearSix,
  GithubLogo,
  House,
  Info,
  Lightning,
  Link,
  MagnifyingGlass,
  Package,
  PencilSimple,
  Plus,
  ShieldCheck,
  Stack,
  Trash,
  UsersThree,
  Warning,
} from '../icons';

const face = (slug: string) => asset(`/people/${slug}.jpg`);
const STEPS = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
const val = (name: string) => allTokens().find((t) => t.name === name)?.resolved ?? '';

const RULER_X = [0, 100, 200, 300, 400, 500];
const RULER_Y = [100, 200, 300];

/** The rulers along the top and left of a hero board, as in Figma. */
function Board({ children, tone, plain }: { children: ReactNode; tone?: 'grey'; plain?: boolean }) {
  return (
    <div className={`mk${tone ? ` mk--${tone}` : ''}${plain ? ' mk--plain' : ''}`}>
      <div className="mk-rt" aria-hidden="true">
        {RULER_X.map((x) => (
          <b key={x} style={{ left: 22 + x }}>
            {x}
          </b>
        ))}
      </div>
      <div className="mk-rl" aria-hidden="true">
        {RULER_Y.map((y) => (
          <b key={y} style={{ top: y }}>
            {y}
          </b>
        ))}
      </div>
      <div className="mk-in">{children}</div>
    </div>
  );
}

const Tag = ({ x, y, children }: { x: number; y: number; children: ReactNode }) => (
  <span className="mk-tag" style={{ left: x, top: y }}>
    {children}
  </span>
);

function Colour() {
  const rows = ['primary', 'neutral', 'success', 'warning', 'error'];
  return (
    <>
      <div className="mk-rw">
        <div className="mk-rt" aria-hidden="true">
          {RULER_X.map((x) => (
            <b key={x} style={{ left: 22 + x }}>
              {x}
            </b>
          ))}
        </div>
        <div className="mk-rl" aria-hidden="true">
          {RULER_Y.map((y) => (
            <b key={y} style={{ top: y }}>
              {y}
            </b>
          ))}
        </div>
      </div>
      <div className="ps-pal">
        {rows.map((r) => (
          <div key={r} className="ps-pal__row">
            <span>{r}</span>
            {STEPS.map((s) => (
              <i key={s} style={{ background: `var(--px-color-${r}-${s})` }} />
            ))}
          </div>
        ))}
        <div className="ps-pal__nums">
          <span />
          {STEPS.map((s) => (
            <small key={s}>{s}</small>
          ))}
        </div>
      </div>
    </>
  );
}

function Typography() {
  const rows: [string, string, string, string, number][] = [
    ['display-md', 'Display', '40/48', '600', 40],
    ['heading-lg', 'Heading', '28/36', '600', 28],
    ['title-lg', 'Title', '20/28', '600', 20],
    ['body-lg', 'Body text for reading', '16/24', '400', 16],
    ['label-md', 'LABEL', '12/16', '500', 12],
  ];
  return (
    <Board>
      <div className="mk-ty">
        <b>Aa</b>
        <div className="mk-tl">
          {rows.map(([k, t, size, w, px]) => (
            <p key={k}>
              <span
                style={{ fontSize: px, lineHeight: `${Math.round(px * 1.2)}px`, fontWeight: w }}
              >
                {t}
              </span>
              <code>
                {k} · {size}
              </code>
            </p>
          ))}
        </div>
      </div>
      <Tag x={24} y={196}>
        Nunito Sans · Semibold 600
      </Tag>
    </Board>
  );
}
function Spacing() {
  return (
    <Board>
      <div className="mk-sp">
        {[4, 8, 12, 16, 24, 32, 48, 64].map((n) => (
          <div key={n}>
            <span className="mono">{n}</span>
            <i style={{ width: `calc(var(--px-space-${n}) * 4.2)` }}>
              <u>space-{n}</u>
            </i>
          </div>
        ))}
      </div>
      <Tag x={212} y={119}>
        space-16 · 16px
      </Tag>
    </Board>
  );
}
function Radius() {
  const steps: [string, string][] = [
    ['none', '0'],
    ['xs', '4px'],
    ['md', '8px'],
    ['xl', '16px'],
    ['2xl', '20px'],
    ['3xl', '24px'],
    ['5xl', '48px'],
    ['full', 'full'],
  ];
  return (
    <Board>
      <div className="mk-rd">
        {steps.map(([k, v]) => (
          <div key={k}>
            <i
              className={k === 'xl' ? 'g' : ''}
              style={{ borderRadius: `var(--px-radius-${k})` }}
            />
            <code>
              {k} · {v}
            </code>
          </div>
        ))}
      </div>
    </Board>
  );
}
function Elevation() {
  const down = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'];
  return (
    <Board>
      <div className="mk-eb">
        <div className="mk-ev">
          {down.map((k) => (
            <div key={k} style={{ boxShadow: `var(--px-shadow-down-${k})` }}>
              <code>down-{k}</code>
            </div>
          ))}
          <div style={{ boxShadow: 'var(--px-shadow-up-md)' }}>
            <code>up-md</code>
          </div>
        </div>
        <Tag x={22} y={250}>
          7 levels · down and up
        </Tag>
      </div>
    </Board>
  );
}
function Icons() {
  const list = [
    House,
    Dashboard,
    UsersThree,
    Package,
    Link,
    Stack,
    ShieldCheck,
    GearSix,
    Bell,
    MagnifyingGlass,
    PencilSimple,
    Trash,
    Copy,
    Plus,
    ChatCircle,
    BookOpen,
    Cube,
    Lightning,
    Faders,
    Info,
    Warning,
    CheckCircle,
    Code,
    Export,
    ArrowRight,
    ArrowUpRight,
    Check,
    X,
    List,
    Columns,
    Paper,
    Ruler,
    Terminal,
    GitBranch,
    Kanban,
    Files,
    Sparkle,
    DotsThreeVertical,
    FunnelSimple,
    UserPlus,
  ];
  return (
    <Board>
      <div className="mk-icg">
        {list.map((I, i) => (
          <span key={i}>
            <I size={26} />
          </span>
        ))}
      </div>
    </Board>
  );
}
function Theming() {
  const teal = [
    '#f0fdfa',
    '#ccfbf1',
    '#99f6e4',
    '#5eead4',
    '#14b8a6',
    '#0f766e',
    '#0d6a63',
    '#115e59',
    '#134e4a',
    '#042f2e',
  ];
  const ramp = (r: string) =>
    STEPS.map((n) => <i key={n} style={{ background: `var(--px-color-${r}-${n})` }} />);
  const extras = (
    <>
      <div className="r">{ramp('success')}</div>
      <div className="r">{ramp('error')}</div>
    </>
  );
  return (
    <Board>
      <div className="mk-pg">
        <section>
          <h6>Pixxels default</h6>
          <div className="r">{ramp('primary')}</div>
          {extras}
          <div className="roles">
            <i style={{ background: 'var(--px-color-primary-500)', color: '#fff' }}>primary</i>
            <i
              style={{
                background: 'var(--px-color-primary-50)',
                color: 'var(--px-color-primary-700)',
              }}
            >
              container
            </i>
            <i
              style={{
                background: '#fff',
                border: '1px solid #e5e5e5',
                color: 'var(--px-color-primary-700)',
              }}
            >
              text
            </i>
          </div>
        </section>
        <section>
          <h6>Your brand</h6>
          <div className="r">
            {teal.map((c) => (
              <i key={c} style={{ background: c }} />
            ))}
          </div>
          {extras}
          <div className="roles">
            <i style={{ background: '#0f766e', color: '#fff' }}>primary</i>
            <i style={{ background: '#f0fdfa', color: '#115e59' }}>container</i>
            <i style={{ background: '#fff', border: '1px solid #e5e5e5', color: '#115e59' }}>
              text
            </i>
          </div>
        </section>
      </div>
      <span className="mk-arrow" aria-hidden="true">
        →
      </span>
      <Tag x={150} y={246}>
        --px-color-primary: #0F766E
      </Tag>
    </Board>
  );
}
function Principles() {
  const items: [typeof Info, string, string][] = [
    [Lightning, 'Calm first', '01'],
    [Stack, 'One source of truth', '02'],
    [Sparkle, 'Simple before clever', '03'],
    [CheckCircle, 'Clear states', '04'],
    [ShieldCheck, 'Usable by everyone', '05'],
    [GitBranch, 'Built to be changed', '06'],
  ];
  return (
    <Board plain>
      <div className="gd-pr">
        {items.map(([I, t, n]) => (
          <div key={t}>
            <em>{n}</em>
            <span>
              <I size={22} />
            </span>
            <b>{t}</b>
          </div>
        ))}
      </div>
      <Tag x={20} y={2}>
        6 principles
      </Tag>
    </Board>
  );
}

function Accessibility() {
  return (
    <Board plain>
      <div className="gd-ax">
        <div>
          <span className="gd-ax__v gd-ax__contrast">Aa</span>
          <b>Contrast</b>
          <em>4.5 : 1 or more</em>
        </div>
        <div>
          <span className="gd-ax__v gd-ax__target">
            <span className="gd-ax__box">
              <Button variant="filled" size="md" tabIndex={-1}>
                Save
              </Button>
              <i>40px</i>
            </span>
          </span>
          <b>Target size</b>
          <em>40px or more</em>
        </div>
        <div>
          <span className="gd-ax__v gd-ax__focus">
            <Button variant="filled" size="md" tabIndex={-1}>
              Save
            </Button>
          </span>
          <b>Focus is visible</b>
          <em>A ring on every control</em>
        </div>
        <div>
          <span className="gd-ax__v gd-ax__keys">
            <kbd>Tab</kbd>
            <kbd>Enter</kbd>
            <kbd>Esc</kbd>
          </span>
          <b>Keyboard</b>
          <em>Everything reachable</em>
        </div>
      </div>
      <Tag x={20} y={2}>
        4 checks
      </Tag>
    </Board>
  );
}

function Content() {
  const card = (ok: boolean, title: string, text: string, a: string, b: string) => (
    <div className={`gd-ct ${ok ? 'is-do' : 'is-dont'}`}>
      <Badge type={ok ? 'success' : 'error'} icon={ok ? CheckCircle : Warning}>
        {ok ? 'Do' : 'Don\u2019t'}
      </Badge>
      <p>{title}</p>
      <small>{text}</small>
      <span>
        <Button variant="outline" size="md" tabIndex={-1}>
          {a}
        </Button>
        <Button variant="filled" size="md" tabIndex={-1}>
          {b}
        </Button>
      </span>
    </div>
  );
  return (
    <Board plain>
      <div className="gd-cts">
        {card(
          true,
          'Delete this project?',
          'You will lose its files for good.',
          'Keep it',
          'Delete project',
        )}
        {card(
          false,
          'Are you sure?',
          'This action cannot be undone, proceed with caution.',
          'No',
          'Yes',
        )}
      </div>
      <Tag x={20} y={2}>
        Plain words
      </Tag>
    </Board>
  );
}

function Layout() {
  const cols = (n: number) => Array.from({ length: n }, (_, i) => <i key={i} />);
  return (
    <Board tone="grey">
      <div className="mk-desk">
        <div className="bar">
          <i />
          <i />
          <i />
        </div>
        <div className="wf">
          <div style={{ height: 22 }} />
          <div className="wf-row">
            <div style={{ gridColumn: '1 / 6' }} />
            <div style={{ gridColumn: '6 / 11' }} />
            <div style={{ gridColumn: '11 / 17' }} />
          </div>
          <div style={{ height: 108 }} />
        </div>
        <div className="mk-cols">{cols(16)}</div>
      </div>
      <div className="mk-tab">
        <div className="cs">{cols(12)}</div>
      </div>
      <Tag x={56} y={34}>
        Desktop · 16 columns · 16 gutter
      </Tag>
      <Tag x={328} y={216}>
        Tablet · 12 columns · 24 gutter
      </Tag>
    </Board>
  );
}

function FoundationsScene() {
  const tile = (name: string, note: string, body: ReactNode) => (
    <div>
      {body}
      <small>
        {name}
        <em>{note}</em>
      </small>
    </div>
  );
  const ics = [House, Bell, Cube, Plus, Link, Stack];
  return (
    <Board>
      <div className="mk-ov">
        {tile(
          'Colour',
          '5 ramps',
          <div className="mk-sw">
            {[100, 300, 500, 700, 900].map((n) => (
              <i key={n} style={{ background: `var(--px-color-primary-${n})` }} />
            ))}
          </div>,
        )}
        {tile('Typography', '5 groups', <div className="mk-aa">Aa</div>)}
        {tile(
          'Spacing',
          '22 steps',
          <div className="mk-bars">
            {[12, 22, 38, 58, 84, 118].map((w) => (
              <i key={w} style={{ width: w }} />
            ))}
          </div>,
        )}
        {tile(
          'Radius',
          '12 steps',
          <div className="mk-rds">
            <i style={{ borderRadius: 0 }} />
            <i style={{ borderRadius: 5 }} />
            <i style={{ borderRadius: 10 }} />
            <i style={{ borderRadius: '50%' }} />
          </div>,
        )}
        {tile(
          'Elevation',
          '14 levels',
          <div className="mk-el">
            <i style={{ boxShadow: 'var(--px-shadow-down-md)' }} />
            <i style={{ boxShadow: 'var(--px-shadow-down-xl)' }} />
          </div>,
        )}
        {tile(
          'Icons',
          '3 sizes',
          <div className="mk-ic">
            {ics.map((I, i) => (
              <span key={i}>
                <I size={16} />
              </span>
            ))}
          </div>,
        )}
      </div>
      <Tag x={20} y={2}>
        6 foundations
      </Tag>
    </Board>
  );
}
function States() {
  const cap = (t: string) => <em>{t}</em>;
  return (
    <Board plain>
      <div className="gd-st">
        <div className="gd-st__row">
          <b>Button</b>
          <div className="gd-st__cells">
            {(['Default', 'Hover', 'Pressed', 'Focused', 'Disabled'] as const).map((st) => (
              <div key={st} className={`gd-b gd-b--${st.toLowerCase()}`}>
                <Button variant="filled" size="md" tabIndex={-1} disabled={st === 'Disabled'}>
                  Save
                </Button>
                {cap(st)}
              </div>
            ))}
          </div>
        </div>
        <div className="gd-st__row">
          <b>Toggle</b>
          <div className="gd-st__cells">
            <div>
              <Toggle aria-label="On" defaultChecked tabIndex={-1} />
              {cap('On')}
            </div>
            <div>
              <Toggle aria-label="Off" tabIndex={-1} />
              {cap('Off')}
            </div>
            <div>
              <Toggle aria-label="Disabled" disabled />
              {cap('Disabled')}
            </div>
          </div>
        </div>
        <div className="gd-st__row">
          <b>Checkbox</b>
          <div className="gd-st__cells">
            <div>
              <Checkbox aria-label="Checked" defaultChecked tabIndex={-1} />
              {cap('Checked')}
            </div>
            <div>
              <Checkbox aria-label="Empty" tabIndex={-1} />
              {cap('Empty')}
            </div>
            <div>
              <Checkbox aria-label="Disabled" disabled />
              {cap('Disabled')}
            </div>
          </div>
        </div>
      </div>
      <Tag x={20} y={2}>
        Every state, drawn
      </Tag>
    </Board>
  );
}

function Tokens() {
  const rows = [
    ['--px-color-primary-500', 'swatch'],
    ['--px-space-16', 'space'],
    ['--px-radius-xl', 'radius'],
    ['--px-text-body-lg-size', 'type'],
    ['--px-shadow-down-md', 'shadow'],
  ] as const;
  return (
    <div className="ps-tok">
      {rows.map(([n, k]) => (
        <div key={n}>
          <span className="ps-tok__pre">
            {k === 'swatch' && <i style={{ background: `var(${n})` }} />}
            {k === 'space' && <i className="ps-tok__bar" style={{ width: `var(${n})` }} />}
            {k === 'radius' && <i className="ps-tok__r" style={{ borderRadius: `var(${n})` }} />}
            {k === 'type' && <b style={{ fontSize: `var(${n})` }}>Aa</b>}
            {k === 'shadow' && <i className="ps-tok__sh" style={{ boxShadow: `var(${n})` }} />}
          </span>
          <code>{n}</code>
          <small>{val(n).split(' ')[0]}</small>
        </div>
      ))}
    </div>
  );
}

function Design() {
  return (
    <div className="ps-lib">
      <div className="ps-lib__side">
        <b>Pixxels / Components</b>
        {['Button', 'Text field', 'Toggle', 'Chip', 'Avatar'].map((n, i) => (
          <span key={n} className={i === 0 ? 'is-on' : ''}>
            <Cube size={18} />
            {n}
          </span>
        ))}
      </div>
      <div className="ps-lib__canvas">
        <em>Button / Filled / md</em>
        <Button variant="filled" size="md">
          Label
        </Button>
        <em>Button / Outline / md</em>
        <Button variant="outline" size="md">
          Label
        </Button>
        <em>Button / Tonal / md</em>
        <Button variant="tonal" size="md">
          Label
        </Button>
      </div>
    </div>
  );
}

function Develop() {
  return (
    <div className="ps-code">
      <div className="ps-code__bar">
        <i />
        <i />
        <i />
      </div>
      <pre>
        <span className="c">$ </span>pnpm add @pixxels/react @pixxels/tokens{'\n\n'}
        <span className="k">import</span>{' '}
        <span className="s">{"'@pixxels/tokens/tokens.css'"}</span>;{'\n'}
        <span className="k">import</span> {'{ Button }'} <span className="k">from</span>{' '}
        <span className="s">{"'@pixxels/react'"}</span>;{'\n\n'}
        {'<'}
        <span className="t">Button</span> <span className="a">variant</span>=
        <span className="s">&quot;filled&quot;</span>
        {'>'}Save{'</'}
        <span className="t">Button</span>
        {'>'}
      </pre>
      <div className="ps-code__out">
        <Button variant="filled" size="md">
          Save
        </Button>
      </div>
    </div>
  );
}

function AiScene() {
  return (
    <div className="ps-code">
      <div className="ps-code__bar">
        <i />
        <i />
        <i />
      </div>
      <pre>
        <span className="c"># llms.txt</span>
        {'\n\n'}
        <span className="k">Pixxels Design System</span>
        {'\n'}
        {'> Components, tokens and icons.'}
        {'\n\n'}
        {'- '}
        <span className="s">components.json</span>
        {'\n'}
        {'- '}
        <span className="s">llms-full.txt</span>
        {'\n'}
        {'- '}
        <span className="s">docs/components/button/index.md</span>
      </pre>
    </div>
  );
}

function About() {
  return (
    <div className="ps-about">
      <div className="ps-about__brand">
        <img src={asset('/brand/logomark.png')} alt="" width={48} height={48} />
        <img src={asset('/brand/wordmark-dark.png')} alt="" height={26} />
      </div>
      <div className="ps-about__stats">
        {[
          ['28', 'components'],
          ['3', 'packages'],
          ['1', 'token set'],
        ].map(([n, l]) => (
          <p key={l}>
            <b>{n}</b>
            <small>{l}</small>
          </p>
        ))}
      </div>
      <AvatarGroup>
        {['emily-carter', 'ryan-brooks', 'aiko-tanaka', 'ethan-park', 'maya-johnson'].map((g) => (
          <Avatar key={g} src={face(g)} name={g.replace('-', ' ')} size="md" />
        ))}
      </AvatarGroup>
    </div>
  );
}

function ReleasePhases() {
  const ph: [string, 'warning' | 'info' | 'success' | 'error', string][] = [
    ['Beta', 'info', 'Works. Can still change.'],
    ['Stable', 'success', 'Ready for products.'],
    ['Caution', 'warning', 'Will be removed.'],
    ['Deprecated', 'error', 'Move away now.'],
  ];
  return (
    <div className="ps-phase">
      {ph.map(([n, t, d], i) => (
        <div key={n}>
          <span className="ps-phase__dot" />
          {i < ph.length - 1 && <span className="ps-phase__line" />}
          <Badge type={t}>{n}</Badge>
          <small>{d}</small>
        </div>
      ))}
    </div>
  );
}

function Why() {
  const steps: [typeof Warning, string, string][] = [
    [Warning, 'Problem', 'Screens drift apart'],
    [Lightning, 'Decision', 'Build in layers'],
    [Stack, 'Build', 'Tokens, then components'],
    [CheckCircle, 'Result', 'One source of truth'],
  ];
  return (
    <div className="ps-why">
      {steps.map(([I, t, d], i) => (
        <div key={t} className={i === steps.length - 1 ? 'is-last' : ''}>
          <i>
            <I size={22} />
          </i>
          <b>{t}</b>
          <small>{d}</small>
        </div>
      ))}
    </div>
  );
}

function WhatsNew() {
  const rel: [string, string, string[]][] = [
    [
      '0.1.1',
      'Next',
      ['Figma-matched icons', 'Docs: six tabs on every component', 'Web components'],
    ],
    ['0.1.0', 'First release', ['28 components', 'Tokens and icons packages']],
  ];
  return (
    <div className="ps-log">
      {rel.map(([v, t, items]) => (
        <div key={v}>
          <p>
            <Badge type={v === '0.1.1' ? 'info' : 'success'}>{v}</Badge>
            <b>{t}</b>
          </p>
          <ul>
            {items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

function Contributing() {
  const steps: [typeof Info, string, string][] = [
    [GithubLogo, 'Fork', 'Copy the repository'],
    [Lightning, 'Change', 'Make it on a branch'],
    [CheckCircle, 'Check', 'Run format and tests'],
    [ArrowRight, 'Pull request', 'Tell us what changed'],
  ];
  return (
    <div className="ps-steps">
      {steps.map(([I, t, d], i) => (
        <div key={t}>
          <span className="ps-tile">
            <I size={24} />
          </span>
          <b>
            {i + 1}. {t}
          </b>
          <small>{d}</small>
        </div>
      ))}
    </div>
  );
}

function Contact() {
  return (
    <div className="ps-contact">
      <b>Send us a message</b>
      <TextField label="Email" placeholder="name@company.com" readOnly />
      <TextArea label="Message" placeholder="How can we help?" rows={1} readOnly />
      <Button variant="filled" size="md">
        Send message
      </Button>
    </div>
  );
}

const SCENES: Record<string, () => ReactNode> = {
  foundations: FoundationsScene,
  colour: Colour,
  typography: Typography,
  spacing: Spacing,
  radius: Radius,
  elevation: Elevation,
  icons: Icons,
  theming: Theming,
  principles: Principles,
  accessibility: Accessibility,
  content: Content,
  layout: Layout,
  states: States,
  tokens: Tokens,
  design: Design,
  develop: Develop,
  ai: AiScene,
  about: About,
  'release-phases': ReleasePhases,
  'whats-new': WhatsNew,
  why: Why,
  contributing: Contributing,
  contact: Contact,
};

/** The picture in the hero of a page. Each page has its own. It is for show only. */
export default function PageScene({ id }: { id: string }) {
  const S = SCENES[id];
  return S ? <div className={`ps ps--${id}`}>{S()}</div> : null;
}
