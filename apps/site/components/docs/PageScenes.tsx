import type { CSSProperties, ReactNode } from 'react';
import { asset } from '@/lib/base';
import { allTokens } from '@/lib/tokens';
import { Avatar, AvatarGroup, Badge, Button, Checkbox, TextArea, TextField, Toggle } from '../ui';
import {
  ArrowRight,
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

function Colour() {
  const rows = ['primary', 'neutral', 'success', 'warning', 'error'];
  return (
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
  );
}

function Typography() {
  const rows: [string, string][] = [
    ['display-md', 'Display'],
    ['heading-lg', 'Heading'],
    ['title-lg', 'Title'],
    ['body-lg', 'Body text for reading'],
    ['label-md', 'Label'],
  ];
  return (
    <div className="ps-type">
      <b>Aa</b>
      <div>
        {rows.map(([k, t]) => (
          <p
            key={k}
            style={{
              fontSize: `var(--px-text-${k}-size)`,
              lineHeight: `var(--px-text-${k}-line-height)`,
            }}
          >
            {t}
            <small>{k}</small>
          </p>
        ))}
      </div>
    </div>
  );
}

function Spacing() {
  return (
    <div className="ps-space">
      {[4, 8, 12, 16, 24, 32, 48, 64].map((n) => (
        <div key={n}>
          <small>{n}</small>
          <i style={{ width: `var(--px-space-${n})` }} />
          <code>space-{n}</code>
        </div>
      ))}
    </div>
  );
}

function Radius() {
  return (
    <div className="ps-rad">
      {['xs', 'md', 'xl', '3xl', 'full'].map((r) => (
        <div key={r}>
          <i style={{ borderRadius: `var(--px-radius-${r})` }} />
          <code>{r}</code>
        </div>
      ))}
    </div>
  );
}

function Elevation() {
  return (
    <div className="ps-elev">
      {['xs', 'md', 'xl', '3xl'].map((r) => (
        <div key={r} style={{ boxShadow: `var(--px-shadow-down-${r})` }}>
          <code>down-{r}</code>
        </div>
      ))}
    </div>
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
  ];
  return (
    <div className="ps-iconscene">
      <div className="ps-iconscene__brand">
        <i>
          <img src={asset('/brand/phosphor-logo.png')} alt="" width={56} height={56} />
        </i>
        <div>
          <b>Phosphor Icons</b>
          <small>The icon family behind Pixxels</small>
        </div>
      </div>
      <div className="ps-icons">
        {list.map((I, i) => (
          <span key={i}>
            <I size={26} />
          </span>
        ))}
      </div>
    </div>
  );
}

function Theming() {
  const teal: CSSProperties = {
    ['--px-color-primary' as string]: '#0f766e',
    ['--px-color-primary-500' as string]: '#0f766e',
    ['--px-color-primary-600' as string]: '#0d6a63',
    ['--px-color-primary-container' as string]: '#ccfbf1',
    ['--px-color-primary-50' as string]: '#f0fdfa',
    ['--px-color-primary-100' as string]: '#ccfbf1',
  };
  const card = (name: string, style?: CSSProperties) => (
    <div className="ps-theme__card" style={style}>
      <b>{name}</b>
      <div>
        <Button variant="filled" size="md">
          Continue
        </Button>
        <Button variant="outline" size="md">
          Cancel
        </Button>
      </div>
      <span>
        <Toggle aria-label={`${name} setting`} defaultChecked />
        <Checkbox label="Remember me" defaultChecked />
      </span>
    </div>
  );
  return (
    <div className="ps-theme">
      {card('Pixxels default')}
      {card('Your brand', teal)}
    </div>
  );
}

function Principles() {
  const rows: [typeof Info, string, string][] = [
    [Lightning, 'Calm first', 'Quiet surfaces, one strong colour.'],
    [Stack, 'One source of truth', 'Tokens shared by Figma and code.'],
    [ShieldCheck, 'Usable by everyone', 'Keyboard and screen readers from day one.'],
  ];
  return (
    <div className="ps-list">
      {rows.map(([I, t, d]) => (
        <div key={t}>
          <span className="ps-tile">
            <I size={24} />
          </span>
          <p>
            <b>{t}</b>
            <small>{d}</small>
          </p>
        </div>
      ))}
    </div>
  );
}

function Accessibility() {
  return (
    <div className="ps-a11y">
      <div className="ps-a11y__field">
        <small>Email</small>
        <i>name@company.com</i>
      </div>
      <div className="ps-a11y__keys">
        <kbd>Tab</kbd>
        <kbd>Shift</kbd>
        <kbd>Enter</kbd>
        <kbd>Esc</kbd>
      </div>
      <div className="ps-a11y__row">
        <Badge type="success" icon={CheckCircle}>
          AA 4.5 : 1
        </Badge>
        <Badge type="success" icon={CheckCircle}>
          Target 40px
        </Badge>
        <Badge type="success" icon={CheckCircle}>
          Reduced motion
        </Badge>
      </div>
    </div>
  );
}

function Content() {
  return (
    <div className="ps-dd">
      <div className="ps-dd__card ps-dd__card--do">
        <Badge type="success" icon={CheckCircle}>
          Do
        </Badge>
        <p>Delete this project?</p>
        <small>You will lose its files for good.</small>
        <span>
          <Button variant="outline" size="md">
            Keep it
          </Button>
          <Button variant="filled" size="md">
            Delete project
          </Button>
        </span>
      </div>
      <div className="ps-dd__card ps-dd__card--dont">
        <Badge type="error" icon={Warning}>
          Do not
        </Badge>
        <p>Are you sure?</p>
        <small>This action cannot be undone, proceed with caution.</small>
        <span>
          <Button variant="outline" size="md">
            No
          </Button>
          <Button variant="filled" size="md">
            Yes
          </Button>
        </span>
      </div>
    </div>
  );
}

function Layout() {
  return (
    <div className="ps-grid">
      <div className="ps-grid__cols">
        {Array.from({ length: 12 }, (_, i) => (
          <i key={i} />
        ))}
      </div>
      <div className="ps-grid__blocks">
        <span style={{ gridColumn: 'span 8' }}>8 columns</span>
        <span style={{ gridColumn: 'span 4' }}>4</span>
        <span style={{ gridColumn: 'span 4' }}>4</span>
        <span style={{ gridColumn: 'span 4' }}>4</span>
        <span style={{ gridColumn: 'span 4' }}>4</span>
      </div>
    </div>
  );
}

function States() {
  return (
    <div className="ps-states">
      <div>
        <small>Button</small>
        <Button variant="filled" size="md">
          Default
        </Button>
        <Button variant="filled" size="md" disabled>
          Disabled
        </Button>
      </div>
      <div>
        <small>Toggle</small>
        <Toggle aria-label="On" defaultChecked />
        <Toggle aria-label="Off" />
        <Toggle aria-label="Disabled" disabled />
      </div>
      <div>
        <small>Checkbox</small>
        <Checkbox label="Checked" defaultChecked />
        <Checkbox label="Empty" />
        <Checkbox label="Disabled" disabled />
      </div>
      <div>
        <small>Field</small>
        <TextField label="Default" placeholder="Type here" readOnly />
        <TextField label="Error" placeholder="Type here" error supportingText="Required" readOnly />
      </div>
    </div>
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

function FoundationsScene() {
  return (
    <div className="ps-found">
      <div className="ps-found__ramp">
        {STEPS.map((n) => (
          <i key={n} style={{ background: `var(--px-color-primary-${n})` }} />
        ))}
      </div>
      <div className="ps-found__row">
        <div className="ps-found__card">
          <b>Aa</b>
          <code>type</code>
        </div>
        <div className="ps-found__card">
          <span>
            {[8, 16, 24, 40].map((n) => (
              <i key={n} style={{ width: n * 1.6 }} />
            ))}
          </span>
          <code>space</code>
        </div>
        <div className="ps-found__card">
          <span>
            {['xs', 'md', 'xl'].map((r) => (
              <em key={r} style={{ borderRadius: `var(--px-radius-${r})` }} />
            ))}
          </span>
          <code>radius</code>
        </div>
        <div className="ps-found__card" style={{ boxShadow: 'var(--px-shadow-down-lg)' }}>
          <span>
            <em style={{ borderRadius: 'var(--px-radius-md)' }} />
          </span>
          <code>elevation</code>
        </div>
      </div>
    </div>
  );
}

function ComponentsScene() {
  return (
    <div className="ps-comps">
      <div className="ps-comps__row">
        <Button variant="filled" size="md">
          Create
        </Button>
        <Button variant="outline" size="md">
          Cancel
        </Button>
        <Badge type="success" icon={CheckCircle}>
          Active
        </Badge>
        <AvatarGroup>
          {['emily-carter', 'ryan-brooks', 'aiko-tanaka'].map((g) => (
            <Avatar key={g} src={face(g)} name={g.replace('-', ' ')} size="md" />
          ))}
        </AvatarGroup>
      </div>
      <div className="ps-comps__row">
        <TextField label="Email" placeholder="name@company.com" readOnly />
      </div>
      <div className="ps-comps__row">
        <Checkbox label="Remember me" defaultChecked />
        <Toggle aria-label="Notifications" defaultChecked />
      </div>
    </div>
  );
}

const SCENES: Record<string, () => ReactNode> = {
  foundations: FoundationsScene,
  components: ComponentsScene,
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
