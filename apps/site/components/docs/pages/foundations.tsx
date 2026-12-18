import Link from 'next/link';
import CodeBlock from '../CodeBlock';
import IconGrid from '../IconGrid';
import ColourPlayground from '../ColourPlayground';
import { H2, H3, Note, PageHead, Why } from '../parts';
import PageFrame from '../PageFrame';
import { Tile } from './home';
import { byPrefix, colourRamps, colourRoles } from '@/lib/tokens';

const short = (n: string) => n.replace('--px-', '');
const stepOf = (n: string) => Number(n.match(/(\d+)$/)![1]);
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

/* ------------------------------------------------------------ Overview */
/** True when white text is easier to read than black on this colour (so the label picks the better one). */
function whiteReads(hex: string): boolean {
  const m = /^#?([0-9a-f]{6})/i.exec(hex);
  if (!m) return false;
  const n = parseInt(m[1], 16);
  const lin = (c: number) => {
    const v = c / 255;
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
  };
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return 1.05 / (L + 0.05) > (L + 0.05) / 0.05;
}

export function FoundationsHome() {
  return (
    <>
      <PageHead
        hero
        group="Foundations"
        title="Foundations"
        desc="The decisions behind every Pixxels component: colour, type, space, shape and depth."
      />
      <p>
        Foundations are the small, shared rules that make screens feel like one product. Each one is
        stored as design tokens, so Figma and code use exactly the same values.
      </p>
      <H2>Styles</H2>
      <div className="dx-tiles">
        <Tile
          href="/docs/foundations/colour/"
          title="Colour"
          desc="Ramps, and the roles components use."
          art={[200, 400, 600, 800].map((n) => (
            <i key={n} className="dx-sq" style={{ background: `var(--px-color-primary-${n})` }} />
          ))}
        />
        <Tile
          href="/docs/foundations/typography/"
          title="Typography"
          desc="Type styles, sizes and weights."
          art={<span className="dx-aa">Aa</span>}
        />
        <Tile
          href="/docs/foundations/spacing/"
          title="Spacing"
          desc="One scale for every gap."
          art={[8, 16, 24, 40].map((n) => (
            <i key={n} className="dx-bar" style={{ width: n * 1.4 }} />
          ))}
        />
        <Tile
          href="/docs/foundations/radius/"
          title="Radius"
          desc="Corners from sharp to round."
          art={['xs', 'md', 'xl'].map((n) => (
            <i key={n} className="dx-rd" style={{ borderRadius: `var(--px-radius-${n})` }} />
          ))}
        />
        <Tile
          href="/docs/foundations/elevation/"
          title="Elevation"
          desc="Shadows that show layers."
          art={['sm', 'lg'].map((n) => (
            <i key={n} className="dx-el" style={{ boxShadow: `var(--px-shadow-down-${n})` }} />
          ))}
        />
        <Tile
          href="/docs/foundations/icons/"
          title="Icons"
          desc="Phosphor icons in Pixxels sizes."
          art={<span className="dx-aa">★</span>}
        />
      </div>
      <H2>Guides</H2>
      <div className="dx-tiles">
        <Tile
          href="/docs/foundations/theming/"
          title="Add your own colours"
          desc="Re-colour the system with your brand."
          art={['#0f766e', '#be123c', 'var(--px-color-primary-500)'].map((c) => (
            <i key={c} className="dx-sq" style={{ background: c, borderRadius: '50%' }} />
          ))}
        />
        <Tile
          href="/docs/tokens/"
          title="All tokens"
          desc="Every token, searchable and copyable."
          art={<span className="dx-tk">--px-color-primary</span>}
        />
      </div>
    </>
  );
}

/* -------------------------------------------------------------- Colour */
export function Colour() {
  const ramps = colourRamps();
  const roles = colourRoles();
  const pairs = roles.filter(
    (r) =>
      !r.name.includes('-on-') &&
      roles.some((x) => x.name === r.name.replace('--px-color-', '--px-color-on-')),
  );
  return (
    <PageFrame
      group="Foundations"
      title="Colour"
      desc="Colour ramps, and the roles that components use."
      scene="colour"
      tabs={[
        { id: 'overview', label: 'Overview', h2: ['Palette', 'Roles'] },
        { id: 'ramps', label: 'Ramps and roles', h2: ['Ramps', 'All roles'] },
        { id: 'code', label: 'Code', h2: ['Use colour in code'] },
      ]}
    >
      <p>
        Colour has two layers. <b>Ramps</b> are the raw shades, such as <code>primary-50</code> to{' '}
        <code>primary-900</code>. <b>Roles</b> give a shade a job, such as <code>primary</code> or{' '}
        <code>on-surface</code>. Components use roles, never raw shades, so you can re-colour the
        system by changing roles. See{' '}
        <Link href="/docs/foundations/theming/">Add your own colours</Link>.
      </p>
      <Why>
        Components ask for a job, such as <code>primary</code>, and never for a shade. A brand
        change is then a handful of lines, not a search through every component. Each family runs
        from 50 to 900 in the same order, so a lighter or darker shade is always one step away.
      </Why>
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
      <H2>Roles</H2>
      <p>
        A role is a pair: a colour and the text or icon colour that stays readable on it. Always use
        the two together.
      </p>
      <ul className="dx-roles">
        {pairs.map((r) => {
          const on = r.name.replace('--px-color-', '--px-color-on-');
          return (
            <li key={r.name} style={{ background: `var(${r.name})`, color: `var(${on})` }}>
              <b>Aa</b>
              <code>{short(r.name).replace('color-', '')}</code>
              <span>on-{short(r.name).replace('color-', '')}</span>
            </li>
          );
        })}
      </ul>
      <H2>Ramps</H2>
      {ramps.map((r) => (
        <div key={r.family} className="dx-ramp">
          <H3>{cap(r.family)}</H3>
          <ul style={{ ['--n' as string]: r.steps.length } as React.CSSProperties}>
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
              const v = t.resolved;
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
                    {/^(#|rgb)/.test(v) && (
                      <i className="dx-tok__sw" style={{ background: v }} aria-hidden="true" />
                    )}
                    <code>{v}</code>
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

/* ---------------------------------------------------------- Typography */
const STYLE_ORDER = ['display', 'heading', 'title', 'body', 'label'];
export function Typography() {
  const t = byPrefix('--px-text-');
  const names = [
    ...new Set(
      t.map((x) => x.name.match(/^--px-text-([a-z]+-[a-z]+)-/)?.[1]).filter(Boolean) as string[],
    ),
  ].sort(
    (a, b) =>
      STYLE_ORDER.indexOf(a.split('-')[0]) - STYLE_ORDER.indexOf(b.split('-')[0]) ||
      ['lg', 'md', 'sm'].indexOf(a.split('-')[1]) - ['lg', 'md', 'sm'].indexOf(b.split('-')[1]),
  );
  const get = (n: string, k: string) =>
    t.find((x) => x.name === `--px-text-${n}-${k}`)?.resolved ?? '';
  return (
    <PageFrame
      group="Foundations"
      title="Typography"
      desc="Type styles, sizes and weights."
      scene="typography"
    >
      <p>
        Pixxels uses <b>Nunito Sans</b> for everything, with Roboto Mono for code. There are five
        groups of styles (display, heading, title, body and label), each in large, medium and small.
        Every style has a regular and an emphasised weight.
      </p>
      <Why>
        One typeface keeps every screen in the same voice, and it only has to load once. Nunito Sans
        has open, rounded letters that stay clear at small sizes, which matters in dense tables and
        forms. Five groups in three sizes cover every screen, so nobody has to invent a new size.
      </Why>
      <H2>Typeface</H2>
      <div className="dx-spec">
        <div className="dx-spec__aa" aria-hidden="true">
          Aa
        </div>
        <div className="dx-spec__txt">
          <b>Nunito Sans</b>
          <p>ABCDEFGHIJKLMNOPQRSTUVWXYZ</p>
          <p>abcdefghijklmnopqrstuvwxyz 0123456789</p>
          <ul>
            {[400, 500, 600, 700].map((w) => (
              <li key={w} style={{ fontWeight: w }}>
                {['Regular', 'Medium', 'Semibold', 'Bold'][[400, 500, 600, 700].indexOf(w)]}
                <small>{w}</small>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <H2>Type styles</H2>
      {STYLE_ORDER.map((fam) => (
        <div key={fam} className="dx-type">
          <H3>{cap(fam)}</H3>
          {names
            .filter((n) => n.startsWith(`${fam}-`))
            .map((n) => (
              <div key={n} className="dx-type__row">
                <div className="dx-type__meta">
                  <code>{n}</code>
                  <span>
                    {get(n, 'size')} / {get(n, 'line-height')}
                  </span>
                  <span>Weight {get(n, 'weight')}</span>
                </div>
                <p
                  style={{
                    fontSize: `var(--px-text-${n}-size)`,
                    lineHeight: `var(--px-text-${n}-line-height)`,
                    fontWeight: `var(--px-text-${n}-weight)` as unknown as number,
                  }}
                >
                  A shared language for design
                </p>
              </div>
            ))}
        </div>
      ))}
      <H2>Use type in code</H2>
      <CodeBlock
        lang="css"
        code={`.title {
  font-family: var(--px-font-family);
  font-size: var(--px-text-title-md-size);
  line-height: var(--px-text-title-md-line-height);
  font-weight: var(--px-text-title-md-weight);
}`}
      />
    </PageFrame>
  );
}

export function Spacing() {
  const s = byPrefix('--px-space-');
  return (
    <PageFrame
      group="Foundations"
      title="Spacing"
      desc="The spacing scale, used for padding, gaps and margins."
      scene="spacing"
    >
      <p>
        Use these values for padding, gaps and margins instead of typing pixel numbers. A fixed
        scale keeps layouts on the same rhythm.
      </p>
      <Why>
        Most values are multiples of 4, which keeps edges lining up. The in-between steps (6, 10, 14
        and 18) are for the inside of compact controls, where 4 is too coarse. Above 24 the steps
        grow faster, so a bigger gap always looks clearly bigger.
      </Why>
      <H2>Scale</H2>
      <ul className="dx-space">
        {s.map((t) => (
          <li key={t.name}>
            <code>{t.name.replace('--px-', '')}</code>
            <span>{t.resolved}</span>
            <i style={{ width: `min(${t.resolved}, 100%)` }} />
          </li>
        ))}
      </ul>
      <H2>Use spacing in code</H2>
      <CodeBlock
        lang="css"
        code={`.stack {
  display: grid;
  gap: var(--px-space-16);
  padding: var(--px-space-24);
}`}
      />
    </PageFrame>
  );
}

export function Radius() {
  const r = byPrefix('--px-radius-');
  return (
    <PageFrame
      group="Foundations"
      title="Radius"
      desc="Corner radius values, from sharp to fully round."
      scene="radius"
    >
      <p>
        Small radii suit compact controls such as fields and chips. Larger radii suit cards and
        sheets. <code>full</code> makes a pill or a circle.
      </p>
      <Why>
        A corner should look in proportion to the thing it rounds, so small controls get small radii
        and cards get larger ones. When one rounded shape sits inside another, give the inner one a
        smaller radius. The gap between the two curves then looks even.
      </Why>
      <H2>Scale</H2>
      <ul className="dx-rad">
        {r.map((t) => (
          <li key={t.name}>
            <i style={{ borderRadius: `var(${t.name})` }} />
            <code>{t.name.replace('--px-radius-', '')}</code>
            <span>{t.resolved === '1000px' ? '1000px' : t.resolved}</span>
          </li>
        ))}
      </ul>
      <H2>Use radius in code</H2>
      <CodeBlock lang="css" code={`.card { border-radius: var(--px-radius-md); }`} />
    </PageFrame>
  );
}

export function Elevation() {
  const sh = byPrefix('--px-shadow-');
  return (
    <PageFrame
      group="Foundations"
      title="Elevation"
      desc="Shadows that show which layer sits above another."
      scene="elevation"
    >
      <p>
        The higher something sits, the stronger its shadow. Use <b>down</b> shadows for things that
        rise from the page, such as cards and menus, and <b>up</b> shadows for things attached to
        the bottom edge, such as a bottom bar.
      </p>
      <Why>
        Shadows tell people which layer sits on which, so each step is stronger than the one before.
        Most steps use two layers, a tight one for the edge and a soft one for the glow, which looks
        more natural than a single blur. They are black at low opacity, so they work on any surface
        colour.
      </Why>
      <H2>Shadows</H2>
      <ul className="dx-sh">
        {sh.map((t) => (
          <li key={t.name}>
            <div style={{ boxShadow: `var(${t.name})` }} />
            <code>{t.name.replace('--px-shadow-', '')}</code>
          </li>
        ))}
      </ul>
      <H2>Use elevation in code</H2>
      <CodeBlock lang="css" code={`.menu { box-shadow: var(--px-shadow-down-md); }`} />
    </PageFrame>
  );
}

export function Icons() {
  return (
    <PageFrame
      group="Foundations"
      title="Icons"
      desc="Phosphor icons in Pixxels sizes and two weights."
      scene="icons"
    >
      <p>
        Pixxels icons are{' '}
        <a href="https://phosphoricons.com" target="_blank" rel="noreferrer">
          Phosphor Icons
        </a>{' '}
        with Pixxels sizes: 16, 20 and 24px. There are two weights, <b>regular</b> (outline) and{' '}
        <b>fill</b>. Icons take the colour of the text around them. The set below shows the icons
        used on this site. The full Phosphor library is also available.
      </p>
      <Why>
        One family drawn in one style keeps icons from looking like they came from different places.
        The three sizes sit comfortably beside the common text sizes, and icons take the colour of
        the text next to them, so they follow your colour changes without extra work.
      </Why>
      <H2>Icons used here</H2>
      <IconGrid />
      <H2>Use an icon</H2>
      <CodeBlock
        code={`import { PxIcon } from '@pixxels/icons';
import { MagnifyingGlass } from '@phosphor-icons/react';

<PxIcon icon={MagnifyingGlass} size={20} label="Search" />`}
      />
      <Note>
        Leave <code>label</code> empty for decorative icons, so screen readers skip them. Give it a
        label when the icon stands alone.
      </Note>
    </PageFrame>
  );
}

export function Theming() {
  return (
    <PageFrame
      group="Foundations"
      title="Add your own colours"
      desc="Re-colour the system with your brand, or add extra colours, with a few CSS variables."
      scene="theming"
      tabs={[
        { id: 'try', label: 'Playground', h2: ['Playground'] },
        {
          id: 'customise',
          label: 'Customise',
          h2: ['Re-colour with your brand', 'Add a second or third colour', 'Status colours'],
        },
        { id: 'figma', label: 'In Figma', h2: ['In Figma'] },
      ]}
    >
      <p>
        Components read colour <b>roles</b> such as <code>primary</code>, not fixed shades. To
        change how a component looks, change what the role points at. You do not edit any component.
      </p>
      <Why>
        Plain CSS variables work in any framework, can be limited to one part of a page, and change
        while the page is open, with no rebuild. That is what the playground below uses, and it is
        why two colours can live side by side, such as an admin area and a customer area, without a
        second stylesheet.
      </Why>
      <H2>Playground</H2>
      <p>
        Change the seed colours and watch the example screens update. Only the preview changes, and
        nothing is saved. When you like the result, copy the CSS at the bottom.
      </p>
      <ColourPlayground />
      <H2>Re-colour with your brand</H2>
      <p>
        Set the four primary roles once, at the top of your app. Pick a text colour for{' '}
        <code>on-primary</code> that stays readable on your colour (aim for a contrast ratio of at
        least 4.5 to 1).
      </p>
      <CodeBlock
        lang="css"
        code={`:root {
  --px-color-primary: #0f766e;
  --px-color-on-primary: #ffffff;
  --px-color-primary-container: #ccfbf1;
  --px-color-on-primary-container: #134e4a;
}`}
      />
      <H2>Add a second or third colour</H2>
      <p>
        Pixxels ships with one brand colour. To use another colour in one area, put it on a wrapper.
        Everything inside the wrapper uses the new colour, so a “secondary” area is just a section
        with its own roles.
      </p>
      <CodeBlock
        lang="css"
        code={`.theme-secondary {
  --px-color-primary: #1d4ed8;
  --px-color-on-primary: #ffffff;
  --px-color-primary-container: #dbeafe;
  --px-color-on-primary-container: #1e3a8a;
}`}
      />
      <CodeBlock
        code={`<section className="theme-secondary">
  <Button variant="filled">Uses the second colour</Button>
</section>`}
      />
      <H2>Status colours</H2>
      <p>
        Success, warning, error and info have roles of the same shape (for example{' '}
        <code>--px-color-error</code> and <code>--px-color-on-error</code>), so you can change them
        the same way. People usually expect red for errors, so change these with care.
      </p>
      <H2>In Figma</H2>
      <p>
        Duplicate the colour variable collection and change the values. Components that use the
        variables will follow.
      </p>
      <Note>
        A theme builder, where you pick one seed colour and the whole palette is generated and
        previewed live, is planned for these docs.
      </Note>
    </PageFrame>
  );
}
