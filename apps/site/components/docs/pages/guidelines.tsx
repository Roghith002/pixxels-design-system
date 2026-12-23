import Link from 'next/link';
import { DoDont, H2, H3, Note, Why } from '../parts';
import {
  ColourPair,
  ContrastPair,
  ErrorPair,
  FocusDemo,
  LabelPair,
  TargetDemo,
} from '../AccessScenes';
import { CalmPair, Principle, StatePair } from '../PrincipleScenes';
import CodeBlock from '../CodeBlock';
import { ButtonLabelPair, EmptyPair, ErrorTextPair } from '../ContentScenes';
import { AlignsToGrid, FitPair, GridAnatomy, PageWidths } from '../LayoutScenes';
import { Combined, DisabledPair, ErrorStrip, StateStrip } from '../StateScenes';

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

const WHO: [string, string, string, string][] = [
  ['Seeing', 'Low vision', 'A migraine', 'Bright sunlight on a screen'],
  ['Hearing', 'Deaf or hard of hearing', 'An ear infection', 'A noisy train'],
  ['Moving', 'Limited use of one hand', 'A broken wrist', 'Holding a baby'],
  ['Thinking', 'Dyslexia', 'Anxiety', 'A busy office'],
];

const CHECKS: [string, string[]][] = [
  [
    'Keyboard',
    [
      'Can you do the whole task with only the keyboard, in a sensible order?',
      'Is the focus ring always visible?',
    ],
  ],
  [
    'Screen reader',
    [
      'Do icon-only buttons have an accessible name?',
      'Did you try it with a screen reader at least once?',
    ],
  ],
  [
    'Colour and size',
    [
      'Is meaning ever shown by colour alone? Add text or an icon too.',
      'Does the page still work when text is zoomed to 200 percent?',
    ],
  ],
  [
    'Content',
    [
      'Does every input have a visible label, not only a placeholder?',
      'Does every error say what to fix?',
    ],
  ],
];

/* ------------------------------------------------------------ Accessibility */
export function AccessibilityGuide() {
  return (
    <PageFrame
      group="Guidelines"
      title="Accessibility"
      desc="How Pixxels helps you build screens that more people can use."
      scene="accessibility"
      tabs={[
        {
          id: 'overview',
          label: 'Overview',
          h2: ['Who it helps', 'Our goal', 'What Pixxels covers, and what you check', 'Principles'],
        },
        {
          id: 'see',
          label: 'See',
          h2: ['Colour contrast', 'Colour alone', 'Text size and zoom', 'Motion'],
        },
        {
          id: 'reach',
          label: 'Reach',
          h2: ['Focus and keyboard', 'Target size', 'Landmarks and headings'],
        },
        {
          id: 'understand',
          label: 'Understand',
          h2: ['Labels and names', 'Errors and help text', 'Plain language'],
        },
        { id: 'check', label: 'Check', h2: ['Team checklist', 'How to test'] },
      ]}
    >
      <p>
        An accessible screen is one that people of different abilities can use. That helps more
        people than you might expect, and it makes the screen better for everyone.
      </p>
      <Why>
        Fixing access at the end is slow and costly. Building it into the components means most of
        the work is already done when you start, and your effort goes into the parts only you can
        decide, such as your content and your layout.
      </Why>

      <H2>Who it helps</H2>
      <p>
        Everyone has an impairment at some point. It may be permanent, temporary or only for the
        moment. Design for the whole range and you design for all three.
      </p>
      <div className="dx-table dx-acc__who" role="group" aria-label="Who it helps" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th>Area</th>
              <th>Permanent</th>
              <th>Temporary</th>
              <th>For the moment</th>
            </tr>
          </thead>
          <tbody>
            {WHO.map(([a, p, t, s]) => (
              <tr key={a}>
                <th scope="row">{a}</th>
                <td>{p}</td>
                <td>{t}</td>
                <td>{s}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <H2>Our goal</H2>
      <p>
        Pixxels aims to meet WCAG 2.2 level AA. That is a goal we design and test towards, not a
        certificate: the system has not had an outside audit yet. Components still need to be
        checked in your own product, because content and layout change the result.
      </p>
      <H2>What Pixxels covers, and what you check</H2>
      <p>
        Components bring keyboard use, visible focus and screen reader names, and their colours are
        tested for contrast. They cannot know your words, your page order or what a control does in
        your product. Those are yours to check.
      </p>
      <Note>
        Every component page has an Accessibility tab with its keyboard keys and screen reader
        notes. See the <Link href="/docs/components/">components</Link>.
      </Note>
      <H2>Principles</H2>
      <ul className="dx-tg__rules">
        <li>
          <b>Use the real control</b>
          <span>
            A button, a link or a field from the system already works with a keyboard and a screen
            reader. Build your own only when you must, and test it more.
          </span>
        </li>
        <li>
          <b>Never colour alone</b>
          <span>
            Add words or an icon to anything that uses colour to say something, such as an error.
          </span>
        </li>
        <li>
          <b>Reach it with the keyboard</b>
          <span>
            Everything that can be clicked can be reached and used with keys, in an order that makes
            sense.
          </span>
        </li>
        <li>
          <b>Give everything a name</b>
          <span>Fields have visible labels. Icon-only buttons have a name for screen readers.</span>
        </li>
        <li>
          <b>Let people adjust</b>
          <span>
            Text can grow, layouts can reflow and motion can be switched off, and the screen keeps
            working.
          </span>
        </li>
      </ul>

      <H2>Colour contrast</H2>
      <p>
        Text needs a contrast ratio of at least 4.5 to 1 (3 to 1 for large text). The edge of a
        control, such as a field border or an icon that carries meaning, needs at least 3 to 1.
        Disabled controls are exempt from the rule, but keep them readable. These ratios are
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
                  <td style={{ whiteSpace: 'nowrap' }}>{r.toFixed(2)} : 1</td>
                  <td>{r >= 4.5 ? 'Pass' : r >= 3 ? 'Large text only' : 'Fail'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <DoDont
        doIt={{
          title: 'Keep supporting text dark enough to read.',
          children: <ContrastPair good />,
        }}
        dont={{
          title: 'Use light grey for text that people need. It fails in bright light.',
          children: <ContrastPair good={false} />,
        }}
      />
      <H2>Colour alone</H2>
      <p>
        Some people cannot tell red from green, and everyone loses colour in bright light. Pair
        colour with a word or an icon, so the meaning survives without it.
      </p>
      <DoDont
        doIt={{
          title: 'Show the status with an icon and a word as well as colour.',
          children: <ColourPair good />,
        }}
        dont={{
          title: 'Show the status with a coloured dot and nothing else.',
          children: <ColourPair good={false} />,
        }}
      />
      <H2>Text size and zoom</H2>
      <p>
        Use the type tokens, which are set in pixels but should still work when a person enlarges
        the text. Check the screen at 200 percent zoom. Text should wrap, nothing should be cut off,
        and no sideways scrolling should be needed.
      </p>
      <H2>Motion</H2>
      <p>
        Tooltip, toast and drawer move only a little, and they respect the system setting{' '}
        <code>prefers-reduced-motion</code>. Do the same for any motion you add.
      </p>

      <H2>Focus and keyboard</H2>
      <p>
        Every interactive component shows a visible focus ring when reached with the keyboard. It
        uses the <code>color-focus-ring</code> token as a soft halo. Never remove it. If you build
        your own control, use the same token. Keep the tab order the same as the reading order.
      </p>
      <FocusDemo />
      <H2>Target size</H2>
      <p>
        Buttons and fields come in 32, 40 and 48 pixel heights. Use 40 for most screens, and 32
        where space is tight. Leave space between small controls so a finger or a shaky hand can
        pick the right one.
      </p>
      <TargetDemo />
      <H2>Landmarks and headings</H2>
      <p>
        Give each page one main heading and put sections under smaller headings in order. Screen
        reader users move by headings and landmarks, so a clear outline is their map. Add a link at
        the top that skips past repeated navigation.
      </p>

      <H2>Labels and names</H2>
      <p>
        Every field has a visible label that stays on screen while people type. A placeholder
        disappears and is not a label. An icon-only button needs a name that a screen reader can
        say, so <code>IconButton</code> requires a <code>label</code>.
      </p>
      <DoDont
        doIt={{
          title: 'Keep a visible label above the field.',
          children: <LabelPair good />,
        }}
        dont={{
          title: 'Use only a placeholder. The label vanishes as soon as someone types.',
          children: <LabelPair good={false} />,
        }}
      />
      <H2>Errors and help text</H2>
      <p>
        Say what went wrong and how to fix it, next to the field it belongs to. Do not rely on the
        red border alone.
      </p>
      <DoDont
        doIt={{
          title: 'Tell people what to fix, beside the field.',
          children: <ErrorPair good />,
        }}
        dont={{
          title: 'Show only a red border. People are left to guess.',
          children: <ErrorPair good={false} />,
        }}
      />
      <H2>Plain language</H2>
      <p>
        Short, plain words are easier for everyone, including people reading in a second language or
        in a hurry. See <Link href="/docs/guidelines/content/">Content and writing</Link> for the
        rules.
      </p>

      <H2>Team checklist</H2>
      <p>Ask these before you ship. Each answer should be yes.</p>
      <div className="dx-acc__checks">
        {CHECKS.map(([t, items]) => (
          <div key={t}>
            <H3>{t}</H3>
            <ul>
              {items.map((i) => (
                <li key={i}>{i}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <H2>How to test</H2>
      <ol>
        <li>Put the mouse away and do the task with the keyboard only.</li>
        <li>Zoom the page to 200 percent and look for cut-off text.</li>
        <li>Turn on a screen reader and listen to the page from the top.</li>
        <li>Run an automated checker as a first pass. It finds some problems, not all.</li>
      </ol>
    </PageFrame>
  );
}

/* ------------------------------------------------------------ Content and writing */
export function Content() {
  return (
    <PageFrame
      group="Guidelines"
      title="Content and writing"
      desc="Short, clear words that help people finish what they came to do."
      scene="content"
      tabs={[
        { id: 'overview', label: 'Overview', h2: ['Voice', 'Principles'] },
        {
          id: 'patterns',
          label: 'Patterns',
          h2: [
            'Buttons and labels',
            'Error messages',
            'Empty states',
            'Confirmations and toasts',
            TDD,
          ],
        },
        {
          id: 'style',
          label: 'Style',
          h2: ['Capitals and punctuation', 'Dates and numbers', 'Same word, same thing', 'Links'],
        },
        { id: 'check', label: 'Check', h2: ['Before you ship', 'Before and after'] },
      ]}
    >
      <p>
        Words are part of the interface. A clear label or message saves a person a guess, a support
        question or a mistake. These guidelines keep the words in a product consistent.
      </p>
      <Why>
        People read interface text quickly and while thinking about something else. Short, plain
        sentences in the same pattern every time are understood at a glance and need no learning.
      </Why>

      <H2>Voice</H2>
      <p>
        Write the way a helpful colleague would talk: plain, calm and direct. Use short sentences
        and everyday words. The tone shifts with the moment. Be brief and warm when something
        worked, and be clear and steady when something went wrong.
      </p>
      <div className="dx-table" role="group" aria-label="Tone by moment" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th>Moment</th>
              <th>Tone</th>
              <th>Example</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Something worked</th>
              <td>Short and pleased</td>
              <td>Project saved</td>
            </tr>
            <tr>
              <th scope="row">Something went wrong</th>
              <td>Calm and helpful</td>
              <td>Enter an email like name@example.com</td>
            </tr>
            <tr>
              <th scope="row">Waiting</th>
              <td>Plain and honest</td>
              <td>Uploading 3 files</td>
            </tr>
            <tr>
              <th scope="row">Risky action</th>
              <td>Clear and serious</td>
              <td>Delete project? This cannot be undone.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <H2>Principles</H2>
      <ul className="dx-tg__rules">
        <li>
          <b>Say what happens</b>
          <span>A label that names the result, such as “Delete project”, beats “OK”.</span>
        </li>
        <li>
          <b>Use the person’s words</b>
          <span>Write what people would say, not what the system calls things inside.</span>
        </li>
        <li>
          <b>Be brief</b>
          <span>Cut every word that does not help. One idea to a sentence.</span>
        </li>
        <li>
          <b>Do not blame</b>
          <span>Say what went wrong and how to fix it. Never say the person did it wrong.</span>
        </li>
      </ul>

      <H2>Buttons and labels</H2>
      <p>
        Start a button label with a verb and say what happens: “Add member”, “Download report”. When
        a choice has a cost, name it on both buttons, so nobody has to read the question to know
        which to press.
      </p>
      <H2>Error messages</H2>
      <p>
        Say what went wrong, then how to fix it, next to the field. “Enter an email address like
        name@example.com” tells people what to do. “Invalid input” does not.
      </p>
      <H2>Empty states</H2>
      <p>
        An empty screen should explain why it is empty and offer one next step. Do not leave a blank
        area, and do not offer three equal choices.
      </p>
      <H2>Confirmations and toasts</H2>
      <p>
        After an action finishes, confirm it briefly: “Project deleted”. Say what happened, in the
        past tense, in a few words. Do not ask people to do anything in a message that disappears.
      </p>
      <H2>{TDD}</H2>
      <DoDont
        doIt={{
          title: 'Name the result on both buttons.',
          children: <ButtonLabelPair good />,
        }}
        dont={{
          title: 'Use vague labels. People must read the question to know what OK does.',
          children: <ButtonLabelPair good={false} />,
        }}
      />
      <DoDont
        doIt={{
          title: 'Tell people how to fix the problem.',
          children: <ErrorTextPair good />,
        }}
        dont={{
          title: 'Only say something is wrong.',
          children: <ErrorTextPair good={false} />,
        }}
      />
      <DoDont
        doIt={{
          title: 'Explain the empty screen and offer one next step.',
          children: <EmptyPair good />,
        }}
        dont={{
          title: 'Leave a blank screen with no help.',
          children: <EmptyPair good={false} />,
        }}
      />

      <H2>Capitals and punctuation</H2>
      <p>
        Use sentence case for titles, buttons and labels: “Save changes”, not “Save Changes”. Leave
        off the full stop at the end of a single short line, and keep it on messages of more than
        one sentence.
      </p>
      <H2>Dates and numbers</H2>
      <p>
        Write dates as DD/MM/YYYY, and spell out the month when space allows. Use numerals for
        numbers in the interface, even for small ones: “3 files”, not “three files”.
      </p>
      <H2>Same word, same thing</H2>
      <p>
        Use the same word for the same thing everywhere. If a screen says “project”, do not call it
        a “workspace” on the next one. Pick one word for each action too, such as “Delete” and not
        “Remove” in one place and “Trash” in another.
      </p>
      <H2>Links</H2>
      <p>
        Link text should make sense on its own. Write “See the grid values”, not “Click here”,
        because people who use a screen reader often move from link to link.
      </p>

      <H2>Before you ship</H2>
      <ul>
        <li>Does every button say what it does?</li>
        <li>Does every error say how to fix the problem?</li>
        <li>Does every empty screen offer one next step?</li>
        <li>Is the same word used for the same thing?</li>
        <li>Could you cut a word from each sentence?</li>
      </ul>
      <H2>Before and after</H2>
      <div className="dx-table" role="group" aria-label="Rewrites" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th>Instead of</th>
              <th>Write</th>
            </tr>
          </thead>
          <tbody>
            {[
              ['Submit', 'Save changes'],
              ['Invalid input', 'Enter an email like name@example.com'],
              ['Are you sure?', 'Delete this project? This cannot be undone.'],
              ['Nothing here', 'No projects yet. Create your first project.'],
              ['Click here', 'See the grid values'],
            ].map(([a, b]) => (
              <tr key={a}>
                <td>{a}</td>
                <td>
                  <b>{b}</b>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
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
      group="Foundations"
      title="Layout and grid"
      desc="A column grid that adapts from tablets to wide screens."
      scene="layout"
      tabs={[
        {
          id: 'overview',
          label: 'Overview',
          h2: ['Why a grid', 'Columns, gutters and margins'],
        },
        { id: 'grid', label: 'Grid', h2: ['Grid values', 'See the columns'] },
        {
          id: 'usage',
          label: 'Usage',
          h2: ['What aligns to the grid', 'Page width', 'Spacing inside the grid', TDD],
        },
        { id: 'code', label: 'Code', h2: ['Build a grid in CSS'] },
      ]}
    >
      <p>
        Content sits on a grid of columns with a gap between them (the gutter) and an outer margin.
        The number of columns changes with screen size.
      </p>
      <Why>
        A grid gives every page the same underlying structure, so edges line up and people can find
        things in the same place. It also saves decisions: you pick how many columns a block spans,
        and the rest is set.
      </Why>

      <H2>Why a grid</H2>
      <p>
        When blocks line up, a page looks calm and ordered, and the eye moves down it easily. When
        they do not, the page looks accidental, even if each block is well made. A grid is the
        quickest way to make the first kind of page.
      </p>
      <H2>Columns, gutters and margins</H2>
      <GridAnatomy />

      <H2>Grid values</H2>
      <p>These values come from the design tokens, so the table always matches the system.</p>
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

      <H2>What aligns to the grid</H2>
      <p>
        Line up the big containers on the page with the columns. Do not try to line up everything.
        Small elements take their spacing from the spacing scale instead.
      </p>
      <AlignsToGrid />
      <H2>Page width</H2>
      <p>
        Pick the width that suits the job. Structured content such as dashboards, tables and lists
        of cards works in a wide, centred area. Long reading, such as articles and documentation,
        needs a narrow one so lines stay short and easy to follow. Boards and canvases that grow
        sideways can use the full width.
      </p>
      <PageWidths />
      <H2>Spacing inside the grid</H2>
      <p>
        Use the <Link href="/docs/foundations/spacing/">spacing scale</Link> for everything between
        elements. Keep related things close, and unrelated groups further apart.
      </p>
      <H2>{TDD}</H2>
      <DoDont
        doIt={{
          title: 'Keep a block inside the columns, so its edges line up.',
          children: <FitPair good />,
        }}
        dont={{
          title: 'Let content run into the gutters and margins. Edges stop lining up.',
          children: <FitPair good={false} />,
        }}
      />

      <H2>Build a grid in CSS</H2>
      <p>
        The grid values are tokens, so a CSS grid can read them directly. Change the token and every
        grid follows.
      </p>
      <CodeBlock
        code={`.page {
  display: grid;
  grid-template-columns: repeat(var(--px-grid-desktop-columns), minmax(0, 1fr));
  column-gap: var(--px-grid-desktop-gutter);
  padding-inline: var(--px-grid-desktop-margin);
}

/* A block that spans 4 of the columns */
.card {
  grid-column: span 4;
}`}
      />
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
      tabs={[
        { id: 'overview', label: 'Overview', h2: ['What a state is', 'Principles'] },
        {
          id: 'states',
          label: 'States',
          h2: ['The states', 'Button', 'Chip', 'Field', 'Error', 'Combining states'],
        },
        {
          id: 'usage',
          label: 'Usage',
          h2: ['Disabled controls', 'Feedback and motion', TDD],
        },
        { id: 'code', label: 'Code', h2: ['States in CSS'] },
      ]}
    >
      <p>
        A state is how a component looks and behaves at one moment: waiting, pointed at, pressed,
        unavailable or wrong. Consistent states tell people what they can do and what just happened.
      </p>
      <Why>
        People cannot see what a screen is thinking. A control that changes when they reach it,
        press it or get it wrong tells them the screen heard them.
      </Why>

      <H2>What a state is</H2>
      <p>
        Every interactive component has an enabled state, which is how it looks when nothing is
        happening, and then a set of states for what people do to it. Some states are temporary,
        such as hover and pressed. Others last, such as disabled and error.
      </p>
      <H2>Principles</H2>
      <ul className="dx-tg__rules">
        <li>
          <b>Every state looks different</b>
          <span>
            Hover, focus, pressed, disabled and error should each be recognisable from the others
            and from the enabled state.
          </span>
        </li>
        <li>
          <b>More than one cue</b>
          <span>
            Pair colour with a shape, a shadow or text, so the state is clear even when colour is
            not.
          </span>
        </li>
        <li>
          <b>Same everywhere</b>
          <span>Use the same states for the same kind of control across the whole product.</span>
        </li>
      </ul>

      <H2>The states</H2>
      <div className="dx-table" role="group" aria-label="States" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th>State</th>
              <th>What it tells people</th>
              <th>What changes</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Enabled</th>
              <td>It can be used.</td>
              <td>The resting look.</td>
            </tr>
            <tr>
              <th scope="row">Hover</th>
              <td>The pointer is over it.</td>
              <td>
                Buttons and chips get a soft shadow (<code>shadow-down-md</code>). It never changes
                size.
              </td>
            </tr>
            <tr>
              <th scope="row">Focus</th>
              <td>The keyboard is on it.</td>
              <td>
                A halo from <code>color-focus-ring</code> appears around the control.
              </td>
            </tr>
            <tr>
              <th scope="row">Pressed</th>
              <td>It is being pressed.</td>
              <td>The hover shadow goes, so the control looks pushed in.</td>
            </tr>
            <tr>
              <th scope="row">Disabled</th>
              <td>It is not available.</td>
              <td>
                The control fades to 60 percent opacity and ignores input. Number steppers use 40
                percent for their step buttons.
              </td>
            </tr>
            <tr>
              <th scope="row">Error</th>
              <td>Something needs fixing.</td>
              <td>
                A red border and tint, and a message below. The message says how to fix the problem,
                in text, not only colour.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <H2>Button</H2>
      <p>A button has the full set of states.</p>
      <StateStrip kind="button" />
      <H2>Chip</H2>
      <StateStrip kind="chip" />
      <H2>Field</H2>
      <StateStrip kind="field" />
      <H2>Error</H2>
      <p>An error changes the look and adds a message. The message does the real work.</p>
      <ErrorStrip />
      <H2>Combining states</H2>
      <p>
        States can sit on top of each other. A control can be hovered and focused at once. Keep both
        cues, so the focus ring stays visible while the pointer is over the control.
      </p>
      <Combined />

      <H2>Disabled controls</H2>
      <p>
        Prefer telling people why something is disabled over hiding it or leaving them to guess. A
        short line of help beside the control is enough.
      </p>
      <H2>Feedback and motion</H2>
      <p>
        Show feedback within a moment of an action, even if it is only a pressed look. Keep motion
        small and short, and use only movement and fade.
      </p>
      <H2>{TDD}</H2>
      <DoDont
        doIt={{
          title: 'Say why a control is unavailable.',
          children: <DisabledPair good />,
        }}
        dont={{
          title: 'Leave a disabled control with no hint of how to enable it.',
          children: <DisabledPair good={false} />,
        }}
      />

      <H2>States in CSS</H2>
      <p>
        States follow the standard CSS selectors, so custom controls can match the system with the
        same tokens.
      </p>
      <CodeBlock
        code={`.control:hover:not(:disabled)  { box-shadow: var(--px-shadow-down-md); }
.control:active:not(:disabled) { box-shadow: none; }
.control:focus-visible         { box-shadow: 0 0 0 4px var(--px-color-focus-ring); }
.control:disabled              { opacity: 0.6; cursor: not-allowed; }`}
      />
    </PageFrame>
  );
}
