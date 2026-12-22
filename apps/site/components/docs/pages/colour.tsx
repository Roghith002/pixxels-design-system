import Link from 'next/link';
import type { CSSProperties } from 'react';
import CodeBlock from '../CodeBlock';
import { DoDont, H2, H3, Why } from '../parts';
import PageFrame from '../PageFrame';
import { colourRamps, colourRoles } from '@/lib/tokens';
import { contrast } from '@/lib/palette';

const short = (n: string) => n.replace('--px-', '');
const stepOf = (n: string) => Number(n.match(/(\d+)$/)![1]);
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);
const v = (name: string) => `var(--px-color-${name})`;
const DD = 'Do and don’t';

/** True when white text is easier to read than black on this colour (so the label picks the better one). */
function whiteReads(hex: string): boolean {
  const m = /^#?([0-9a-f]{6})/i.exec(hex);
  if (!m) return false;
  const n = parseInt(m[1], 16);
  const lin = (c: number) => {
    const x = c / 255;
    return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
  };
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return 1.05 / (L + 0.05) > (L + 0.05) / 0.05;
}

const FAMILIES = ['primary', 'success', 'warning', 'error', 'info'] as const;
const FAMILY_USE: Record<(typeof FAMILIES)[number], string> = {
  primary: 'Main actions, links, selected items and focus',
  success: 'Confirmed steps, success messages and positive badges',
  warning: 'Cautions and things that need a second look',
  error: 'Failed fields, error messages and delete actions',
  info: 'Helpful notes, tips and neutral information',
};

type RoleRow = { name: string; use: string };

function RoleTable({ rows, label }: { rows: RoleRow[]; label: string }) {
  return (
    <div className="dx-table" role="group" aria-label={label} tabIndex={0}>
      <table>
        <thead>
          <tr>
            <th scope="col">Role</th>
            <th scope="col">Where it is used</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.name}>
              <th scope="row">
                <i className="dx-tok__sw" style={{ background: v(r.name) }} aria-hidden="true" />
                <code>{r.name}</code>
              </th>
              <td>{r.use}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const PINS: { n: number; role: string; use: string; sw: string }[] = [
  { n: 1, role: 'primary', use: 'Selected tab, links and focus', sw: 'primary' },
  { n: 2, role: 'on-surface', use: 'Headings and body text', sw: 'on-surface' },
  { n: 3, role: 'on-surface-variant', use: 'Helper text and captions', sw: 'on-surface-variant' },
  { n: 4, role: 'outline-3', use: 'Field borders and dividers', sw: 'outline-3' },
  { n: 5, role: 'primary + on-primary', use: 'Main buttons', sw: 'primary' },
  { n: 6, role: 'primary-container', use: 'Chips and soft highlights', sw: 'primary-container' },
  { n: 7, role: 'error', use: 'Failed fields and error messages', sw: 'error' },
];

function RolesScreen() {
  const pin = (n: number) => (
    <i className="dx-cpin" aria-hidden="true">
      {n}
    </i>
  );
  return (
    <div className="dx-cscreen">
      <div className="dx-cscreen__tabs">
        <span className="is-on">Sign in</span>
        <span>Create account</span>
        {pin(1)}
      </div>
      <div className="dx-cscreen__row">
        <h4>Welcome back</h4>
        {pin(2)}
      </div>
      <div className="dx-cscreen__row">
        <p>Sign in to continue to your workspace.</p>
        {pin(3)}
      </div>
      <div className="dx-cscreen__row">
        <span className="dx-cscreen__field">name@company.com</span>
        {pin(4)}
      </div>
      <div className="dx-cscreen__row">
        <span className="dx-cscreen__btn">Sign in</span>
        {pin(5)}
      </div>
      <div className="dx-cscreen__row">
        <span className="dx-cscreen__chip">Remember me</span>
        {pin(6)}
      </div>
      <div className="dx-cscreen__row dx-cscreen__err">
        <span>
          <i />
          Password is incorrect
        </span>
        {pin(7)}
      </div>
    </div>
  );
}

function Strengths() {
  const rows: { id: (typeof FAMILIES)[number]; label: string }[] = [
    { id: 'primary', label: 'Create' },
    { id: 'success', label: 'Published' },
    { id: 'warning', label: 'Review' },
    { id: 'error', label: 'Delete' },
    { id: 'info', label: 'Learn more' },
  ];
  return (
    <div
      className="dx-cstr"
      role="group"
      aria-label="Solid, soft and text-only versions of each colour"
    >
      <span />
      <b>Solid</b>
      <b>Soft</b>
      <b>Text only</b>
      {rows.map((r) => (
        <div key={r.id} style={{ display: 'contents' }}>
          <span className="dx-cstr__n">{cap(r.id)}</span>
          <span>
            <i style={{ background: v(r.id), color: v(`on-${r.id}`) }}>{r.label}</i>
          </span>
          <span>
            <i style={{ background: v(`${r.id}-container`), color: v(`on-${r.id}-container`) }}>
              {r.label}
            </i>
          </span>
          <span>
            <i
              style={{
                color:
                  r.id === 'warning'
                    ? v('on-warning-container')
                    : v(r.id === 'primary' ? 'primary' : r.id),
              }}
            >
              {r.label}
            </i>
          </span>
        </div>
      ))}
    </div>
  );
}

function StateRow() {
  const base: CSSProperties = { background: v('primary'), color: v('on-primary') };
  const cells: { name: string; note: string; style: CSSProperties }[] = [
    { name: 'Default', note: 'primary', style: base },
    {
      name: 'Hover',
      note: 'A soft shadow lifts it',
      style: { ...base, boxShadow: 'var(--px-shadow-down-md)' },
    },
    { name: 'Pressed', note: 'The shadow goes away', style: base },
    {
      name: 'Focused',
      note: 'focus-ring halo',
      style: { ...base, boxShadow: `0 0 0 4px ${v('focus-ring')}` },
    },
    { name: 'Disabled', note: 'Faded to 60%', style: { ...base, opacity: 0.6 } },
    {
      name: 'Selected',
      note: 'primary-container fill',
      style: { background: v('primary-container'), color: v('primary') },
    },
  ];
  return (
    <div className="dx-cstate" role="group" aria-label="The six states, shown on one button">
      {cells.map((c) => (
        <div key={c.name}>
          <i style={c.style} aria-disabled={c.name === 'Disabled' ? true : undefined}>
            Save
          </i>
          <b>{c.name}</b>
          <span>{c.note}</span>
        </div>
      ))}
    </div>
  );
}

function pairRows() {
  const hex = (n: string) =>
    colourRoles().find((t) => t.name === `--px-color-${n}`)?.resolved ?? '#000000';
  const pairs: [string, string][] = [
    ...FAMILIES.flatMap((f): [string, string][] => [
      [f, `on-${f}`],
      [`${f}-container`, `on-${f}-container`],
    ]),
    ['surface-container-lowest', 'on-surface'],
    ['surface-container-lowest', 'on-surface-variant'],
    ['surface-container', 'on-surface'],
    ['surface-container-highest', 'on-surface'],
  ];
  return pairs.map(([bg, fg]) => ({ bg, fg, ratio: contrast(hex(bg), hex(fg)) }));
}

/* ------------------------------------------------------------ Colour */
export function Colour() {
  const ramps = colourRamps();
  const roles = colourRoles();
  const rows = pairRows();
  return (
    <PageFrame
      group="Foundations"
      title="Colour"
      desc="How colour works in Pixxels: roles, pairs, states and the full palette."
      scene="colour"
      tabs={[
        { id: 'overview', label: 'Overview', h2: ['How colour works', 'Roles in use'] },
        { id: 'roles', label: 'Roles', h2: ['Brand', 'Status', 'Surfaces', 'Text and lines'] },
        { id: 'usage', label: 'Usage', h2: ['Emphasis', 'States', DD] },
        {
          id: 'accessibility',
          label: 'Accessibility',
          h2: ['Contrast targets', 'Role pairs', 'Beyond colour'],
        },
        { id: 'palette', label: 'Palette', h2: ['Palette', 'Ramps', 'All roles'] },
        { id: 'code', label: 'Code', h2: ['Use colour in code'] },
      ]}
    >
      <p>
        Pixxels colour has two layers. <b>Ramps</b> are the raw shades. <b>Roles</b> give a shade a
        job. Components use roles, never raw shades, so changing a role re-colours everything that
        uses it. To try your own brand colours, open the{' '}
        <Link href="/docs/foundations/theming/">Colour playground</Link>.
      </p>
      <Why>
        Components ask for a job, such as <code>primary</code>, and never for a shade. A brand
        change is then a handful of lines, not a search through every component.
      </Why>

      <H2>How colour works</H2>
      <p>A shade becomes a role, and a component reads the role.</p>
      <div className="dx-cflow">
        <div>
          <div className="dx-cflow__ramp" aria-hidden="true">
            {[50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((n) => (
              <i key={n} style={{ background: v(`primary-${n}`) }} />
            ))}
          </div>
          <b>Ramp</b>
          <span>
            <code>primary-500</code>, one shade of many
          </span>
        </div>
        <i className="dx-cflow__arr" aria-hidden="true">
          →
        </i>
        <div>
          <div className="dx-cflow__role" aria-hidden="true">
            on-primary
          </div>
          <b>Role</b>
          <span>
            <code>primary</code>, with its text colour <code>on-primary</code>
          </span>
        </div>
        <i className="dx-cflow__arr" aria-hidden="true">
          →
        </i>
        <div>
          <div className="dx-cflow__comp" aria-hidden="true">
            <i>Save changes</i>
          </div>
          <b>Component</b>
          <span>A Button reads the role</span>
        </div>
      </div>
      <H3>The words in a role name</H3>
      <dl className="dx-cgloss">
        <div>
          <dt>surface</dt>
          <dd>Backgrounds and large, quiet areas.</dd>
        </div>
        <div>
          <dt>container</dt>
          <dd>A soft fill that holds content, such as a note or a chip.</dd>
        </div>
        <div>
          <dt>on</dt>
          <dd>The text or icon colour that sits on top of a fill.</dd>
        </div>
        <div>
          <dt>variant</dt>
          <dd>A quieter version of the same role.</dd>
        </div>
      </dl>

      <H2>Roles in use</H2>
      <p>One screen, with each role marked. The numbers match the list beside it.</p>
      <div className="dx-cuse">
        <RolesScreen />
        <ol className="dx-cuse__list">
          {PINS.map((p) => (
            <li key={p.n}>
              <i className="dx-cpin" aria-hidden="true">
                {p.n}
              </i>
              <i className="dx-tok__sw" style={{ background: v(p.sw) }} aria-hidden="true" />
              <span>
                <code>{p.role}</code> · {p.use}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <H2>Brand</H2>
      <p>
        Primary is the brand colour. Each role comes with the text colour that stays readable on it.
        Always use the two together.
      </p>
      <RoleTable
        label="Brand roles"
        rows={[
          { name: 'primary', use: 'Main buttons, links, selected items and focus rings' },
          { name: 'on-primary', use: 'Text and icons on a primary fill' },
          {
            name: 'primary-container',
            use: 'Soft fills such as chips, tonal buttons and highlights',
          },
          { name: 'on-primary-container', use: 'Text and icons on a primary container' },
        ]}
      />

      <H2>Status</H2>
      <p>
        Four colours carry meaning: success, warning, error and info. Each has a solid role, a soft
        container, and a text colour for each.
      </p>
      <div className="dx-table" role="group" aria-label="Status roles" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">Colour</th>
              <th scope="col">Solid</th>
              <th scope="col">Soft container</th>
              <th scope="col">Use for</th>
            </tr>
          </thead>
          <tbody>
            {FAMILIES.filter((f) => f !== 'primary').map((f) => (
              <tr key={f}>
                <th scope="row">{cap(f)}</th>
                <td>
                  <i className="dx-tok__sw" style={{ background: v(f) }} aria-hidden="true" />
                  <code>{f}</code>
                  <br />
                  <code>on-{f}</code>
                </td>
                <td>
                  <i
                    className="dx-tok__sw"
                    style={{ background: v(`${f}-container`) }}
                    aria-hidden="true"
                  />
                  <code>{f}-container</code>
                  <br />
                  <code>on-{f}-container</code>
                </td>
                <td>{FAMILY_USE[f]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <H2>Surfaces</H2>
      <p>
        Surfaces step up from the page background to the highest card. Text on them is always
        on-surface.
      </p>
      <RoleTable
        label="Surface roles"
        rows={[
          { name: 'background', use: 'The page behind everything' },
          { name: 'surface', use: 'Large, quiet areas such as sidebars' },
          { name: 'surface-bright', use: 'Areas that should feel slightly lifted' },
          { name: 'surface-container-lowest', use: 'Cards, fields and popovers' },
          { name: 'surface-container-low', use: 'Sections inside a page' },
          { name: 'surface-container', use: 'Default container fill' },
          { name: 'surface-container-high', use: 'Hovered or raised containers' },
          { name: 'surface-container-highest', use: 'The strongest container fill' },
        ]}
      />

      <H2>Text and lines</H2>
      <RoleTable
        label="Text and line roles"
        rows={[
          { name: 'on-surface', use: 'Headings and body text' },
          { name: 'on-surface-variant', use: 'Helper text, captions and icons' },
          { name: 'outline-1', use: 'The softest divider' },
          { name: 'outline-3', use: 'Field borders and dividers' },
          { name: 'outline-5', use: 'The strongest line' },
          { name: 'control-border', use: 'Borders of checkboxes, radios and switches' },
          { name: 'focus-ring', use: 'The halo around a focused control' },
          { name: 'scrim', use: 'The dimmed layer behind dialogs' },
        ]}
      />

      <H2>Emphasis</H2>
      <p>
        Every colour comes in three strengths. Solid gets attention, soft sits quietly, and text
        only is the lightest. The text colour always travels with its fill.
      </p>
      <Strengths />

      <H2>States</H2>
      <p>
        A control changes as someone uses it. Here is what changes, shown on one button. See{' '}
        <Link href="/docs/guidelines/states/">States and interaction</Link> for the full behaviour.
      </p>
      <StateRow />
      <ul className="dx-cnotes">
        <li>
          <b>Selected is not focused.</b> Selected is a choice that stays. Focused is where the
          keyboard is. They must look different.
        </li>
        <li>
          <b>Hover sits on top.</b> Hover and pressed add to the current state, so a selected item
          keeps its look.
        </li>
        <li>
          <b>Never colour alone.</b> Selected also uses a tick, an underline or a border.
        </li>
      </ul>

      <H2>{DD}</H2>
      <DoDont
        doIt={{
          title: 'Use the role and its on colour together.',
          children: (
            <span className="dx-cpair" style={{ background: v('primary'), color: v('on-primary') }}>
              Save
            </span>
          ),
        }}
        dont={{
          title: 'Put another role’s colour on a fill.',
          children: (
            <span
              className="dx-cpair"
              aria-hidden="true"
              aria-disabled="true"
              style={{ background: v('primary'), color: v('error') }}
            >
              Save
            </span>
          ),
        }}
      />
      <DoDont
        doIt={{
          title: 'Ask for a role.',
          children: <code>color: var(--px-color-primary);</code>,
        }}
        dont={{
          title: 'Reach for a raw shade.',
          children: <code>color: var(--px-color-primary-500);</code>,
        }}
      />

      <H2>Contrast targets</H2>
      <p>Text and icons must be readable on the colour behind them. Pixxels uses two targets.</p>
      <div className="dx-cratio">
        <div>
          <b>4.5:1</b>
          <span>Text smaller than 24px.</span>
        </div>
        <div>
          <b>3:1</b>
          <span>Large text, icons and field borders.</span>
        </div>
      </div>

      <H2>Role pairs</H2>
      <p>
        These are the ratios of the default Pixxels pairs, worked out from the real token values. In
        the <Link href="/docs/foundations/theming/">Colour playground</Link>, your own colours are
        checked the same way.
      </p>
      <div className="dx-table" role="group" aria-label="Contrast of role pairs" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">Fill</th>
              <th scope="col">Text</th>
              <th scope="col">Ratio</th>
              <th scope="col">Result</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={`${r.bg}-${r.fg}`}>
                <th scope="row">
                  <i className="dx-tok__sw" style={{ background: v(r.bg) }} aria-hidden="true" />
                  <code>{r.bg}</code>
                </th>
                <td>
                  <code>{r.fg}</code>
                </td>
                <td>{r.ratio.toFixed(1)}:1</td>
                <td>
                  {r.ratio >= 4.5
                    ? 'Passes for all text'
                    : r.ratio >= 3
                      ? 'Large text only'
                      : 'Too low'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <H2>Beyond colour</H2>
      <ul className="dx-cnotes">
        <li>
          <b>Do not use colour alone.</b> An error needs a message and an icon as well as red, and a
          selected item needs a tick, underline or border.
        </li>
        <li>
          <b>Keep focus visible.</b> The focus ring is a 4px halo from <code>focus-ring</code>.
        </li>
        <li>
          <b>Read more.</b> See the{' '}
          <Link href="/docs/guidelines/accessibility/">Accessibility</Link> guidelines.
        </li>
      </ul>

      <H2>Palette</H2>
      <p>Each column is one ramp, light at the top and dark at the bottom.</p>
      <div className="dx-pal" role="img" aria-label="All colour ramps, from light to dark">
        {ramps.map((r) => (
          <div key={r.family} className="dx-pal__col">
            <b>{cap(r.family)}</b>
            {r.steps.map((s) => (
              <i
                key={s.name}
                title={`${short(s.name)} ${s.resolved}`}
                className={whiteReads(s.resolved) ? 'is-dark' : ''}
                style={{ background: s.resolved }}
              >
                {stepOf(s.name)}
              </i>
            ))}
          </div>
        ))}
      </div>
      <H2>Ramps</H2>
      {ramps.map((r) => (
        <div key={r.family} className="dx-ramp">
          <H3>{cap(r.family)}</H3>
          <ul style={{ ['--n' as string]: r.steps.length } as CSSProperties}>
            {r.steps.map((s) => (
              <li key={s.name}>
                <i style={{ background: s.resolved }} />
                <b>{stepOf(s.name)}</b>
                <span>{s.resolved}</span>
              </li>
            ))}
          </ul>
        </div>
      ))}
      <H2>All roles</H2>
      <p>These are the roles components read. Each one points at a shade from a ramp.</p>
      <div className="dx-table" role="group" aria-label="Colour roles" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">Role</th>
              <th scope="col">Points at</th>
              <th scope="col">Value</th>
            </tr>
          </thead>
          <tbody>
            {roles.map((t) => {
              const val = t.resolved;
              return (
                <tr key={t.name}>
                  <th scope="row">
                    <code>{short(t.name)}</code>
                  </th>
                  <td>
                    <code>
                      {t.value.replace(/^var\(--px-color-|\)$/g, '').replace(/^var\(--px-/, '')}
                    </code>
                  </td>
                  <td>
                    {/^(#|rgb)/.test(val) && (
                      <i className="dx-tok__sw" style={{ background: val }} aria-hidden="true" />
                    )}
                    <code>{val}</code>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <H2>Use colour in code</H2>
      <CodeBlock
        lang="css"
        code={`.badge {
  background: var(--px-color-primary-container);
  color: var(--px-color-on-primary-container);
}`}
      />
    </PageFrame>
  );
}
