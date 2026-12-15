import { Btn, Decor, SectionHeader, Eyebrow } from './ui';
import DoorSwitch from './DoorSwitch';

export function Path() {
  return (
    <section className="section bg-white" id="path">
      <Decor kind="columns" />
      <div className="wrap">
        <SectionHeader
          n="01"
          label="Start here"
          title="Pick your path."
          lede="Designers start in Figma, developers start in code. Both get the same tokens, components and icons."
        />
        <DoorSwitch />
        <div className="doors" data-active="both">
          <article className="card door">
            <div className="door-top">
              <span className="tag t-eyebrow">For designers</span>
              <Eyebrow>Figma</Eyebrow>
            </div>
            <h3 className="t-heading-s">Design in Figma</h3>
            <p className="t-body-l muted">
              Start from a ready Figma file with variables, text styles and every component.
            </p>
            <div className="door-visual">
              <Eyebrow>Variables</Eyebrow>
              {[
                ['color/primary', '#7A3EED', 'var(--px-color-primary)'],
                ['color/primary-container', 'Container', 'var(--px-color-primary-container)'],
                ['radius/lg', '16', 'var(--px-neutral-300)'],
                ['space/16', '16', 'var(--px-neutral-300)'],
              ].map(([a, b, c]) => (
                <div key={a} className="var-row">
                  <i style={{ background: c }} />
                  <span className="t-eyebrow">{a}</span>
                  <span className="t-eyebrow muted">{b}</span>
                </div>
              ))}
            </div>
            <ul className="bullets t-body-l">
              {[
                'Variables for colour, spacing, radius and type',
                'Every component with variants and states',
                'Matches the code one to one',
              ].map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <Btn variant="outline" href="#">
              Open the Figma file
            </Btn>
          </article>
          <article className="card door">
            <div className="door-top">
              <span className="tag t-eyebrow">For developers</span>
              <Eyebrow>React + CSS</Eyebrow>
            </div>
            <h3 className="t-heading-s">Build in code</h3>
            <p className="t-body-l muted">
              Install the packages and get typed React components with the same tokens.
            </p>
            <div className="door-visual dark">
              <Eyebrow color="var(--px-primary-200)">Terminal</Eyebrow>
              <code>$ npm install @pixxels/react</code>
              <code>import '@pixxels/react/styles.css'</code>
              <code>import {'{ Button }'} from '@pixxels/react'</code>
            </div>
            <ul className="bullets t-body-l">
              {[
                'Tokens as CSS custom properties',
                'Typed React components',
                'Nunito Sans bundled with the package',
              ].map((b) => (
                <li key={b}>{b}</li>
              ))}
            </ul>
            <Btn href="#">Read the docs</Btn>
          </article>
        </div>
      </div>
    </section>
  );
}

export function SameToken() {
  return (
    <section className="section bg-grey same" id="same">
      <Decor kind="dots" mask="linear-gradient(90deg,#000,transparent 80%)" />
      <div className="wrap">
        <div className="st-header">
          <div>
            <Eyebrow>02 — Same token, two places</Eyebrow>
            <h2 className="t-display-m" style={{ marginTop: 24 }}>
              One token.
              <br />
              Two places.
            </h2>
          </div>
          <div className="st-right">
            <p className="t-body-l muted" style={{ fontSize: 18, lineHeight: '28px' }}>
              A Figma variable and its CSS variable share one name and one value. Change it once, it
              changes everywhere.
            </p>
            <a className="link t-label-l" href="#">
              See how tokens work →
            </a>
          </div>
        </div>
        <div className="panes">
          <div className="pane-col">
            <PaneLabel n="01" l="In Figma" />
            <div className="pane">
              <div className="pane-bar">
                <i />
                <i />
                <i />
                <span className="t-label-m muted">Variables · Semantic</span>
              </div>
              {[
                ['color/primary', '#7a3eed'],
                ['color/on-primary', '#ffffff'],
                ['color/primary-container', '#f2ecfd'],
                ['color/surface', '#f5f5f5'],
                ['color/outline-1', '#1212121a'],
              ].map(([n, c]) => (
                <div key={n} className="vrow">
                  <i
                    className={n === 'color/primary' ? 'demo-swatch' : ''}
                    style={{
                      background: n === 'color/primary' ? undefined : c,
                      border: '1px solid var(--px-color-outline-2)',
                    }}
                  />
                  <span className="t-label-m">{n}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="pane-col wide">
            <PaneLabel n="02" l="In code" />
            <div className="pane dark">
              <div className="pane-bar">
                <i />
                <i />
                <i />
                <span className="t-eyebrow" style={{ color: 'var(--px-primary-200)' }}>
                  tokens.css
                </span>
              </div>
              <pre className="css">
                <code>
                  <b>:root</b> {'{'}
                  {'\n'} <u>--px-color-primary</u>: <s id="tok-code">#7A3EED</s>;{'\n'}{' '}
                  <u>--px-color-on-primary</u>: <s>#FFFFFF</s>;{'\n'} <u>--px-radius-lg</u>:{' '}
                  <s>16px</s>;{'\n'}
                  {'}'}
                </code>
              </pre>
            </div>
          </div>
          <div className="pane-col">
            <PaneLabel n="03" l="In the component" />
            <div className="pane light">
              <Btn size="lg">Get started</Btn>
              <h3 className="t-heading-s" style={{ margin: '8px 0' }}>
                Same token.
                <br />
                Same result.
              </h3>
              <span className="chip-code t-eyebrow">background: --px-color-primary</span>
              <span className="chip-code t-eyebrow">color: --px-color-on-primary</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
function PaneLabel({ n, l }: { n: string; l: string }) {
  return (
    <div className="pane-label">
      <span className="num t-eyebrow">{n}</span>
      <Eyebrow>{l}</Eyebrow>
    </div>
  );
}

const FOUND = [
  { k: 'Colour', tag: 'Colour', tok: 'color/primary', v: 'colour' },
  { k: 'Typography', tag: 'Type', tok: 'Display/Large', v: 'type' },
  { k: 'Spacing', tag: 'Spacing', tok: 'space/16', v: 'space' },
  { k: 'Radius', tag: 'Radius', tok: 'radius/lg', v: 'radius' },
  { k: 'Elevation', tag: 'Elevation', tok: 'Shadow/Down MD', v: 'elev' },
  { k: 'Icons', tag: 'Icons', tok: '112 icons', v: 'icons' },
];
export function Foundations() {
  return (
    <section className="section bg-white">
      <Decor kind="baseline" mask="linear-gradient(#000,transparent 70%)" />
      <div className="wrap">
        <SectionHeader
          n="03"
          label="Foundations"
          accent
          title={
            <>
              The building blocks,
              <br />
              named once.
            </>
          }
          lede="Colour, type, spacing, radius, elevation and icons live as variables in Figma and custom properties in code."
        />
        <div className="grid3">
          {FOUND.map((f) => (
            <a key={f.k} href="#" className="card found">
              <div className="found-top">
                <Eyebrow color="var(--px-color-primary)">{f.tag}</Eyebrow>
                <span className="arrow">→</span>
              </div>
              <div className="found-visual">
                <Vis v={f.v} />
              </div>
              <div>
                <h3 className="t-title-l">{f.k}</h3>
                <span className="t-body-s muted">{f.tok}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
function Vis({ v }: { v: string }) {
  if (v === 'colour')
    return (
      <div className="vcol">
        <div>
          {['100', '200', '300', '500', '700', '900'].map((s) => (
            <i
              key={s}
              style={{ background: `var(--px-primary-${s})`, height: 48, borderRadius: 12 }}
            />
          ))}
        </div>
        <div>
          {['100', '300', '500', '700', '900'].map((s) => (
            <i
              key={s}
              style={{ background: `var(--px-neutral-${s})`, height: 24, borderRadius: 8 }}
            />
          ))}
        </div>
      </div>
    );
  if (v === 'type')
    return (
      <span className="t-display-m" style={{ color: 'var(--px-color-primary)', fontSize: 96 }}>
        Aa
      </span>
    );
  if (v === 'space')
    return (
      <div className="vspace">
        {[24, 48, 96, 160, 224].map((w) => (
          <i key={w} style={{ width: w }} />
        ))}
      </div>
    );
  if (v === 'radius')
    return (
      <div className="vrad">
        {[
          [52, 4],
          [64, 12],
          [76, 20],
          [88, 28],
        ].map(([s, r]) => (
          <i key={s} style={{ width: s, height: s, borderRadius: r }} />
        ))}
      </div>
    );
  if (v === 'elev')
    return (
      <div className="vel">
        {['xs', 'sm', 'md'].map((s) => (
          <i
            key={s}
            style={{
              boxShadow: `var(--px-shadow-${s === 'xs' ? 'sm' : s === 'sm' ? 'md' : 'lg'})`,
            }}
          />
        ))}
      </div>
    );
  return (
    <div className="vicons">
      {Array.from({ length: 10 }).map((_, i) => (
        <i key={i}>
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#121212"
            strokeWidth="2"
          >
            {
              [
                <path key="a" d="M12 3l9 16H3z" />,
                <circle key="b" cx="12" cy="12" r="8" />,
                <path
                  key="c"
                  d="M12 3l2.8 6 6.2.7-4.6 4.2 1.3 6.1L12 17l-5.7 3 1.3-6.1L3 9.7 9.2 9z"
                />,
                <rect key="d" x="4" y="4" width="16" height="16" rx="3" />,
                <path key="e" d="M4 12h16M12 4v16" />,
              ][i % 5]
            }
          </svg>
        </i>
      ))}
    </div>
  );
}

const FAM = [
  {
    t: 'Inputs',
    d: 'Collect and edit information.',
    n: [
      'TextField',
      'SearchField',
      'AdvancedSearch',
      'Checkbox',
      'Radio',
      'Toggle',
      'NumberStepper',
      'DatePicker',
      'FileUpload',
      'Select',
    ],
    p: <span className="mini-field t-body-s muted">Email address</span>,
  },
  {
    t: 'Actions',
    d: 'Trigger things and make choices.',
    n: ['Button', 'ButtonDropdown', 'Chip', 'ChipDropdown'],
    p: (
      <div style={{ display: 'flex', gap: 10 }}>
        <Btn>Save</Btn>
        <Btn variant="outline">Cancel</Btn>
      </div>
    ),
  },
  {
    t: 'Navigation',
    d: 'Help people find their way.',
    n: ['Tabs', 'Breadcrumbs', 'Sidebar', 'Pagination'],
    p: (
      <div className="mini-tabs">
        {['Overview', 'Usage', 'Code'].map((x, i) => (
          <span key={x} className={`t-label-m-e ${i === 0 ? 'on' : ''}`}>
            {x}
          </span>
        ))}
      </div>
    ),
  },
  {
    t: 'Data display',
    d: 'Show people and information.',
    n: ['Table', 'Avatar', 'Badge', 'CarouselBanner'],
    p: (
      <div style={{ display: 'flex', gap: 12, alignItems: 'center' }}>
        <span className="av t-label-m-e">AM</span>
        <span className="av t-label-m-e">SI</span>
        <span className="badge-ok t-label-m-e">Active</span>
      </div>
    ),
  },
  {
    t: 'Feedback and overlays',
    d: 'Confirm, warn and explain.',
    n: ['Alert', 'Toast', 'Tooltip', 'Drawer', 'Overlay'],
    p: (
      <span className="alert-ok t-label-l">
        <b>✓</b>Changes saved
      </span>
    ),
  },
];
export function Families() {
  return (
    <section className="section bg-grey" id="components">
      <Decor kind="mosaic" mask="linear-gradient(135deg,#000,transparent 65%)" />
      <div className="wrap">
        <SectionHeader
          n="04"
          label="Components"
          accent
          title={
            <>
              Everything you need
              <br />
              to build a product.
            </>
          }
          lede="Forty-two components in five families, all built from the same tokens."
        />
        <div className="grid3">
          {FAM.map((f) => (
            <article key={f.t} className="card fam">
              <div className="fam-preview">{f.p}</div>
              <div>
                <h3 className="t-title-l">{f.t}</h3>
                <p className="t-body-m muted">{f.d}</p>
              </div>
              <div className="names">
                {f.n.map((x) => (
                  <span key={x} className="name t-label-m">
                    {x}
                  </span>
                ))}
              </div>
            </article>
          ))}
          <article className="card fam dark-card">
            <Eyebrow color="var(--px-primary-300)">The full list</Eyebrow>
            <h3 className="t-title-l" style={{ color: '#fff', fontSize: 28, lineHeight: '36px' }}>
              Browse all
              <br />
              42 components
            </h3>
            <Btn variant="filled" onDark href="#">
              View components
            </Btn>
          </article>
        </div>
      </div>
    </section>
  );
}
