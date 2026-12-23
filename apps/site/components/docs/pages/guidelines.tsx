import Link from 'next/link';
import { DoDont, H2, Note, Why } from '../parts';
import { CalmPair, Principle, StatePair } from '../PrincipleScenes';

const TDD = 'Do and don’t';
import PageFrame from '../PageFrame';
import { allTokens } from '@/lib/tokens';

const val = (name: string) => allTokens().find((t) => t.name === name)?.resolved ?? '#000000';

/* ---------------------------------------------------------- contrast maths (WCAG 2.2) */
function lum(hex: string) {
  const h = hex.replace('#', '');
  const f =
    h.length === 3
      ? h
          .split('')
          .map((c) => c + c)
          .join('')
      : h.slice(0, 6);
  const [r, g, b] = [0, 2, 4].map((i) => {
    const c = parseInt(f.slice(i, i + 2), 16) / 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}
function ratio(a: string, b: string) {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
}

const PAIRS: [string, string, string][] = [
  ['Body text', 'on-surface', 'surface-container-lowest'],
  ['Supporting text', 'on-surface-variant', 'surface-container-lowest'],
  ['Primary button label', 'on-primary', 'primary'],
  ['Primary text on tint', 'on-primary-container', 'primary-container'],
  ['Error button label', 'on-error', 'error'],
  ['Error text on tint', 'on-error-container', 'error-container'],
];

const PRINCIPLES: {
  title: string;
  means: string;
  why: string;
  q: string;
  href: string;
  linkText: string;
}[] = [
  {
    title: 'Calm first',
    means:
      'Screens should feel quiet. We use neutral surfaces, thin lines and one strong colour, so the content is what stands out.',
    why: 'When everything is loud, nothing gets noticed. A quiet screen lets the one important thing be seen.',
    q: 'Is there one thing on this screen that should stand out, and does it?',
    href: '/docs/foundations/colour/',
    linkText: 'See Colour',
  },
  {
    title: 'One source of truth',
    means:
      'Every colour, size and space is a token. Figma and code read the same values, so they cannot drift apart.',
    why: 'A number typed by hand will be different in the next file. A token changes in one place and everywhere follows.',
    q: 'Is every colour, size and space a token, and not a number I typed?',
    href: '/docs/tokens/',
    linkText: 'See All tokens',
  },
  {
    title: 'Simple before clever',
    means:
      'A component does one job with few options. If a setting is rarely needed, it is left out.',
    why: 'Every option is one more thing to learn, test and keep working. Fewer options make a component easier to use correctly.',
    q: 'Can I take an option away and still get the job done?',
    href: '/docs/components/button/',
    linkText: 'See Button',
  },
  {
    title: 'Clear states',
    means:
      'Hover, focus, disabled and error always look different from the normal state, so people never wonder what is happening.',
    why: 'People act on what they see. A control that looks the same in every state asks them to guess.',
    q: 'Could someone tell the state without reading the label?',
    href: '/docs/guidelines/states/',
    linkText: 'See States',
  },
  {
    title: 'Usable by everyone',
    means:
      'Keyboard, screen readers and low vision are part of the design from the start, not added later.',
    why: 'Fixing access at the end costs more than building it in, and the same work helps everyone, such as clear focus and readable text.',
    q: 'Can I do this with the keyboard alone, and does a screen reader say what it is?',
    href: '/docs/guidelines/accessibility/',
    linkText: 'See Accessibility',
  },
  {
    title: 'Built to be changed',
    means:
      'Teams can add their own colours and still keep the same structure. The system bends without breaking.',
    why: 'A system that cannot be adapted gets copied and broken. One that bends keeps teams on the same base.',
    q: 'If a team changes the colours, does this still work?',
    href: '/docs/foundations/theming/',
    linkText: 'See Colour playground',
  },
];

/* ------------------------------------------------------------ Design principles */
export function Principles() {
  return (
    <PageFrame
      group="Guidelines"
      title="Design principles"
      desc="Six ideas that guide every choice in Pixxels."
      scene="principles"
      tabs={[
        {
          id: 'overview',
          label: 'Overview',
          h2: ['What principles are for', 'The six at a glance'],
        },
        { id: 'principles', label: 'Principles', h2: PRINCIPLES.map((p) => p.title) },
        {
          id: 'practice',
          label: 'In practice',
          h2: ['Use the questions in a review', 'When two principles disagree', TDD],
        },
      ]}
    >
      <p>
        When two options both look fine, these principles help pick one. They are short on purpose,
        so they are easy to remember while designing.
      </p>
      <Why>
        A list of rules runs out the first time something new comes up. A few clear ideas, each with
        a question to ask, still give an answer when no rule fits.
      </Why>

      <H2>What principles are for</H2>
      <p>
        The tokens and components say what Pixxels looks like. The principles say why. Use them when
        a decision is not covered by a page: a new screen, a new state, or a choice between two
        layouts that both work.
      </p>
      <p>
        Each principle has a short reason, a question to ask yourself, and an example from the real
        system.
      </p>
      <H2>The six at a glance</H2>
      <ol className="dx-prn__list">
        {PRINCIPLES.map((p) => (
          <li key={p.title}>
            <b>{p.title}</b>
            <span>{p.q}</span>
          </li>
        ))}
      </ol>

      {PRINCIPLES.flatMap((p, i) => [
        <H2 key={p.title}>{p.title}</H2>,
        <p key={p.title + 'm'}>{p.means}</p>,
        <p key={p.title + 'w'} className="dx-prn__why">
          <b>Why:</b> {p.why}
        </p>,
        <Principle key={p.title + 'e'} n={i + 1} question={p.q} />,
        <p key={p.title + 'l'}>
          <Link href={p.href}>{p.linkText}</Link>
        </p>,
      ])}

      <H2>Use the questions in a review</H2>
      <p>
        Before you share a design, ask the six questions in order. You do not need a perfect yes to
        each. You need to know which ones are a no, and to decide that on purpose.
      </p>
      <ol className="dx-prn__list">
        {PRINCIPLES.map((p) => (
          <li key={p.title}>
            <b>{p.title}</b>
            <span>{p.q}</span>
          </li>
        ))}
      </ol>
      <H2>When two principles disagree</H2>
      <p>
        Sometimes two ideas pull in different directions. Calm first wants fewer things on screen,
        and Clear states wants an error to be seen. When that happens, keep what people need to act
        on, and quiet everything else. An error stays visible and the rest of the screen stays calm.
      </p>
      <p>
        Usable by everyone is never traded away. If a calm look makes text hard to read, make the
        text readable.
      </p>
      <H2>{TDD}</H2>
      <DoDont
        doIt={{
          title: 'Give one action the strong colour and keep the others quiet.',
          children: <CalmPair good />,
        }}
        dont={{
          title: 'Give every action its own style. Nothing stands out.',
          children: <CalmPair good={false} />,
        }}
      />
      <DoDont
        doIt={{
          title: 'Make a disabled control look different from an active one.',
          children: <StatePair good />,
        }}
        dont={{
          title: 'Leave a disabled control looking active. People press it and nothing happens.',
          children: <StatePair good={false} />,
        }}
      />
    </PageFrame>
  );
}

/* ------------------------------------------------------------ Accessibility */
export function AccessibilityGuide() {
  return (
    <PageFrame
      group="Guidelines"
      title="Accessibility"
      desc="How Pixxels helps you build screens that more people can use."
      scene="accessibility"
      tabs={[
        { id: 'contrast', label: 'Contrast', h2: ['Colour contrast'] },
        { id: 'interaction', label: 'Interaction', h2: ['Focus', 'Target size', 'Motion'] },
        { id: 'checklist', label: 'Checklist', h2: ['Team checklist'] },
      ]}
    >
      <p>
        Pixxels aims to meet WCAG 2.2 level AA. That is a goal we design and test towards, not a
        certificate: the system has not had an outside audit yet. Components still need to be
        checked in your own product, because content and layout change the result.
      </p>
      <Note>
        Every component page has an Accessibility tab with its keyboard keys and screen reader
        notes.
      </Note>

      <H2>Colour contrast</H2>
      <p>
        Text needs a contrast ratio of at least 4.5 to 1 (3 to 1 for large text). These ratios are
        calculated from the real token values when the docs are built.
      </p>
      <div className="dx-table" role="group" aria-label="Contrast ratios" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th>Use</th>
              <th>Text</th>
              <th>Background</th>
              <th>Ratio</th>
              <th>AA</th>
            </tr>
          </thead>
          <tbody>
            {PAIRS.map(([label, fg, bg]) => {
              const f = val(`--px-color-${fg}`);
              const b = val(`--px-color-${bg}`);
              const r = ratio(f, b);
              return (
                <tr key={label}>
                  <th scope="row">{label}</th>
                  <td>
                    <span
                      style={{
                        display: 'inline-block',
                        width: 14,
                        height: 14,
                        background: f,
                        border: '1px solid var(--dx-line)',
                        marginRight: 8,
                        verticalAlign: -2,
                      }}
                    />
                    <code>{fg}</code>
                  </td>
                  <td>
                    <span
                      style={{
                        display: 'inline-block',
                        width: 14,
                        height: 14,
                        background: b,
                        border: '1px solid var(--dx-line)',
                        marginRight: 8,
                        verticalAlign: -2,
                      }}
                    />
                    <code>{bg}</code>
                  </td>
                  <td>{r.toFixed(2)} : 1</td>
                  <td>{r >= 4.5 ? 'Pass' : r >= 3 ? 'Large text only' : 'Fail'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <H2>Focus</H2>
      <p>
        Every interactive component shows a visible focus ring when reached with the keyboard. It
        uses the <code>color-focus-ring</code> token as a soft halo. Never remove it. If you build
        your own control, use the same token.
      </p>

      <H2>Target size</H2>
      <p>
        Buttons and fields come in 32, 40 and 48 pixel heights. Use 40 for most screens, and 32
        where space is tight.
      </p>

      <H2>Motion</H2>
      <p>
        Tooltip, toast and drawer move only a little, and they respect the system setting{' '}
        <code>prefers-reduced-motion</code>.
      </p>

      <H2>Team checklist</H2>
      <ul>
        <li>Can you do the whole task with only the keyboard, in a sensible order?</li>
        <li>Is the focus ring always visible?</li>
        <li>Does every input have a visible label, not only a placeholder?</li>
        <li>Is meaning ever shown by colour alone? Add text or an icon too.</li>
        <li>Do icon-only buttons have an accessible name?</li>
        <li>Does the page still work when text is zoomed to 200 percent?</li>
        <li>Did you try it with a screen reader at least once?</li>
      </ul>
    </PageFrame>
  );
}

/* ------------------------------------------------------------ Content */
export function Content() {
  return (
    <PageFrame
      group="Guidelines"
      title="Content and writing"
      desc="Short, clear words that help people finish what they came to do."
      scene="content"
    >
      <H2>Voice</H2>
      <p>
        Write the way a helpful colleague would talk: plain, friendly and direct. Use short
        sentences and everyday words.
      </p>
      <H2>Rules of thumb</H2>
      <ul>
        <li>
          Use sentence case for titles, buttons and labels: “Save changes”, not “Save Changes”.
        </li>
        <li>Start button labels with a verb: “Add member”, “Download report”.</li>
        <li>Say what happens. “Delete project” is clearer than “OK”.</li>
        <li>Use the same word for the same thing everywhere.</li>
        <li>Write dates as DD/MM/YYYY, and spell out the month when space allows.</li>
      </ul>
      <DoDont
        doIt={{ title: 'say what the button does.', children: <b>Save changes</b> }}
        dont={{ title: 'use vague labels.', children: <b>Submit</b> }}
      />
      <H2>Error messages</H2>
      <p>
        Say what went wrong, then how to fix it. Do not blame the person. For example: “Enter an
        email address like name@example.com”, rather than “Invalid input”.
      </p>
      <H2>Empty states and confirmations</H2>
      <p>
        An empty screen should explain why it is empty and offer one next step. After an action
        finishes, confirm it briefly, for example in a toast: “Project deleted”.
      </p>
    </PageFrame>
  );
}

/* ------------------------------------------------------------ Layout and grid */
export function LayoutGrid() {
  const g = (n: string, k: string) => val(`--px-grid-${n}-${k}`);
  const rows = [
    { n: 'Desktop', key: 'desktop', extra: `Margin ${g('desktop', 'margin')}` },
    { n: 'Tablet', key: 'tablet', extra: `Column width ${g('tablet', 'column-width')}` },
  ].map((r) => ({ ...r, cols: Number(g(r.key, 'columns')), gutter: g(r.key, 'gutter') }));
  return (
    <PageFrame
      group="Guidelines"
      title="Layout and grid"
      desc="A column grid that adapts from tablets to wide screens."
      scene="layout"
    >
      <p>
        Content sits on a grid of columns with a gap between them (the gutter) and an outer margin.
        The number of columns changes with screen size.
      </p>
      <div className="dx-table" role="group" aria-label="Grid values" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th>Screen</th>
              <th>Columns</th>
              <th>Gutter</th>
              <th>Also</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.n}>
                <th scope="row">{r.n}</th>
                <td>{r.cols}</td>
                <td>{r.gutter}</td>
                <td>{r.extra}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <H2>See the columns</H2>
      {rows.map((r) => (
        <div key={r.n} style={{ margin: '0 0 var(--px-space-16)' }}>
          <p style={{ margin: '0 0 6px' }}>
            <b>{r.n}</b>
          </p>
          <div
            aria-hidden
            style={{
              display: 'grid',
              gridTemplateColumns: `repeat(${r.cols}, 1fr)`,
              gap: r.gutter,
              padding: 8,
              background: 'var(--px-color-surface-container-low)',
              border: '1px solid var(--dx-line)',
            }}
          >
            {Array.from({ length: r.cols }).map((_, i) => (
              <i key={i} style={{ height: 36, background: 'var(--px-color-primary-container)' }} />
            ))}
          </div>
        </div>
      ))}
      <H2>Spacing inside the grid</H2>
      <p>
        Use the <Link href="/docs/foundations/spacing/">spacing scale</Link> for everything between
        elements. Keep related things close, and unrelated groups further apart.
      </p>
    </PageFrame>
  );
}

/* ------------------------------------------------------------ States */
export function States() {
  return (
    <PageFrame
      group="Guidelines"
      title="States and interaction"
      desc="How components respond when people point, press, tab and make mistakes."
      scene="states"
    >
      <div className="dx-table" role="group" aria-label="States" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th>State</th>
              <th>What changes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Hover</th>
              <td>A soft shadow lifts the control. It never changes size.</td>
            </tr>
            <tr>
              <th scope="row">Focus</th>
              <td>
                A halo from <code>color-focus-ring</code> appears around the control.
              </td>
            </tr>
            <tr>
              <th scope="row">Pressed</th>
              <td>The fill moves one step darker on the colour ramp.</td>
            </tr>
            <tr>
              <th scope="row">Disabled</th>
              <td>The control fades to 60 percent opacity and ignores input.</td>
            </tr>
            <tr>
              <th scope="row">Error</th>
              <td>
                A red border and a message below. The message says how to fix the problem, in text,
                not only colour.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <H2>Guidance</H2>
      <ul>
        <li>Show feedback within a moment of an action, even if it is only a pressed look.</li>
        <li>Prefer explaining why something is disabled over hiding it.</li>
        <li>Keep motion small and short, and use only movement and fade.</li>
      </ul>
    </PageFrame>
  );
}
