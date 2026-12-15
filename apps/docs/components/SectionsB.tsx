import { Btn, Decor, SectionHeader, Eyebrow } from './ui';
export function Examples() {
  const ex = [
    {
      t: 'Analytics dashboard',
      m: 'Cards · Tabs · Chips',
      dark: false,
      p: (
        <div className="bars">
          <div>
            {[80, 130, 100, 170, 140, 200].map((h, i) => (
              <i
                key={i}
                style={{
                  height: h,
                  background: i === 5 ? 'var(--px-color-primary)' : 'var(--px-primary-300)',
                }}
              />
            ))}
          </div>
          <div className="stack-h">
            {['Week', 'Month', 'Year'].map((x, i) => (
              <span key={x} className={`chip t-label-m-e ${i === 1 ? 'solid' : ''}`}>
                {x}
              </span>
            ))}
          </div>
        </div>
      ),
    },
    {
      t: 'Sign-in flow',
      m: 'Inputs · Buttons',
      dark: true,
      p: (
        <div className="form">
          <h4 className="t-title-l">Welcome back</h4>
          <span className="inp t-body-s muted">Email</span>
          <span className="inp t-body-s muted">Password</span>
          <Btn>Sign in</Btn>
        </div>
      ),
    },
    {
      t: 'Settings page',
      m: 'Switches · Lists',
      dark: false,
      p: (
        <div className="list">
          {[
            ['Notifications', true],
            ['Auto-save', true],
            ['Beta features', false],
          ].map(([l, on]) => (
            <div key={String(l)} className="lrow t-body-m">
              <span>{l}</span>
              <i className={`sw ${on ? 'on' : ''}`}>
                <b />
              </i>
            </div>
          ))}
        </div>
      ),
    },
  ];
  return (
    <section className="section bg-grey">
      <Decor kind="cross" mask="radial-gradient(ellipse at 100% 0%,#000,transparent 65%)" />
      <div className="wrap">
        <div className="arc-head">
          <header className="section-header" style={{ marginBottom: 0 }}>
            <Eyebrow>06 — Examples</Eyebrow>
            <h2 className="t-display-m">
              Real screens.
              <br />
              Same system.
            </h2>
            <p className="t-lede">
              Dashboards, forms and settings pages, built only from Pixxels tokens and components.
            </p>
          </header>
          <Btn variant="outline" href="#">
            See examples
          </Btn>
        </div>
        <div className="grid3" style={{ marginTop: 96 }}>
          {ex.map((e, i) => (
            <a
              key={e.t}
              href="#"
              className="card example"
              style={{ marginTop: i === 1 ? 48 : i === 2 ? 32 : 0 }}
            >
              <div className="chrome">
                <i />
                <i />
                <i />
              </div>
              <div
                className="ex-preview"
                style={{
                  background: e.dark
                    ? 'var(--px-neutral-900)'
                    : 'var(--px-color-surface-container-low)',
                }}
              >
                {e.p}
              </div>
              <div>
                <div className="arc-title">
                  <h3 className="t-title-l">{e.t}</h3>
                  <span className="arrow">→</span>
                </div>
                <span className="t-eyebrow muted">{e.m}</span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
export function States() {
  const cols = ['default', 'hover', 'pressed', 'focused', 'disabled'] as const;
  const rows = ['filled', 'tonal', 'outline', 'text'] as const;
  return (
    <section className="section bg-white">
      <Decor kind="layers" mask="linear-gradient(#000,transparent 80%)" />
      <div className="wrap">
        <SectionHeader
          n="07"
          label="Interactive states"
          accent
          title={
            <>
              Every state,
              <br />
              built in.
            </>
          }
          lede="Hover, pressed, focused and disabled states ship with each interactive component, so prototypes feel real from day one."
        />
        <div className="matrix" role="table">
          <i className="matrix-hi" aria-hidden />
          <div className="mrow head">
            <span />
            {cols.map((c) => (
              <Eyebrow key={c}>{c}</Eyebrow>
            ))}
          </div>
          {rows.map((r) => (
            <div key={r} className="mrow">
              <Eyebrow color="var(--px-color-primary)">{r}</Eyebrow>
              {cols.map((c) => (
                <div key={c}>
                  <Btn variant={r} state={c === 'default' ? undefined : c}>
                    {r[0].toUpperCase() + r.slice(1)}
                  </Btn>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Built() {
  const p = [
    {
      n: '01',
      t: 'Accessible by default',
      d: 'Automated accessibility checks run on every component. Colour contrast gets a manual review before launch.',
      a: <span className="art-big">4.5 : 1</span>,
    },
    {
      n: '02',
      t: 'Typed React',
      d: 'Components ship with TypeScript types, so props autocomplete in your editor.',
      a: <span className="art-code">&lt;Button /&gt;</span>,
    },
    {
      n: '03',
      t: 'Solid primitives',
      d: 'Dialogs, tabs and tooltips use Radix UI for correct focus and keyboard behaviour.',
      a: (
        <span className="art-dots">
          <i />
          <i />
          <i />
        </span>
      ),
    },
    {
      n: '04',
      t: 'Free to use and modify',
      d: 'Use it in your own work and change it. You can not resell it or claim it as your own.',
      a: (
        <span className="art-pix">
          <i />
          <i />
          <i />
          <i />
        </span>
      ),
    },
  ];
  return (
    <section className="section bg-dark">
      <Decor kind="stairs" dark mask="linear-gradient(45deg,#000,transparent 70%)" />
      <div className="wrap">
        <SectionHeader
          n="08"
          label="Built to last"
          dark
          title={
            <>
              Boring where
              <br />
              it matters.
            </>
          }
          lede="The details that make a system dependable in real products."
        />
        <div className="principles">
          {p.map((x) => (
            <div key={x.n} className="principle">
              <i className="rule" />
              <div className="art">{x.a}</div>
              <Eyebrow color="var(--px-primary-300)">{x.n}</Eyebrow>
              <h3 className="t-title-l" style={{ color: '#fff' }}>
                {x.t}
              </h3>
              <p className="t-body-m" style={{ color: 'var(--px-primary-100)' }}>
                {x.d}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function WhatsNew() {
  const r = [
    [
      'COMPONENTS',
      'All 42 components are in',
      'Four waves of components, from buttons and inputs to tables and date pickers.',
    ],
    [
      'ICONS',
      '112 icons added',
      'One icon component built on Phosphor, plus custom icons made for Pixxels.',
    ],
    [
      'TOKENS',
      'Tokens ship as CSS and JSON',
      '297 tokens for colour, type, spacing, radius and elevation in a single package.',
    ],
  ];
  return (
    <section className="section bg-white">
      <Decor kind="timeline" mask="linear-gradient(90deg,transparent,#000 40%,transparent)" />
      <div className="wrap">
        <div className="arc-head">
          <header className="section-header" style={{ marginBottom: 0 }}>
            <Eyebrow>09 — What's new</Eyebrow>
            <h2 className="t-display-m">
              Latest from
              <br />
              the system.
            </h2>
            <p className="t-lede">
              Follow the release notes as new components, icons and tokens land.
            </p>
          </header>
          <Btn variant="outline" href="#">
            All releases
          </Btn>
        </div>
        <div className="grid3" style={{ marginTop: 96 }}>
          {r.map(([t, h, d], i) => (
            <a
              key={t}
              href="#"
              className="card release"
              style={{ marginTop: i === 1 ? 48 : i === 2 ? 16 : 0 }}
            >
              <div className="rel-tags">
                <span className="tag-solid t-eyebrow">{t}</span>
                <Eyebrow>v0.x</Eyebrow>
              </div>
              <h3 className="t-title-l">{h}</h3>
              <p className="t-body-m muted">{d}</p>
              <span
                className="t-label-l"
                style={{ color: 'var(--px-color-primary)', fontWeight: 600 }}
              >
                Read more →
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Steps() {
  const s = [
    ['Install the package', 'npm install @pixxels/react'],
    ['Import the styles', "import '@pixxels/react/styles.css'"],
    ['Use a component', '<Button>Save</Button>'],
  ];
  return (
    <section className="section bg-grey">
      <Decor kind="burst" mask="radial-gradient(ellipse at 0% 100%,#000,transparent 65%)" />
      <div className="wrap">
        <SectionHeader
          n="10"
          label="Get started"
          accent
          title={
            <>
              Three steps to your
              <br />
              first component.
            </>
          }
          lede="Package name shown for reference. Publishing happens with the first release."
        />
        <div className="grid3">
          {s.map(([t, c], i) => (
            <div key={t} className="card step">
              <div className="step-head">
                <span className="num-circle t-title-l">{i + 1}</span>
                <h3 className="t-title-l">{t}</h3>
              </div>
              <code className="step-code">{c}</code>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export function Cta() {
  return (
    <section className="section cta">
      <Decor kind="dissolve" mask="radial-gradient(ellipse at 50% 100%,#000,transparent 70%)" />
      <div className="wrap" style={{ display: 'flex', flexDirection: 'column', gap: 48 }}>
        <Eyebrow>11 — Let's build</Eyebrow>
        <h2 className="t-display-l" style={{ fontSize: 'clamp(52px,8vw,120px)' }}>
          Start building
          <br />
          in minutes.
        </h2>
        <p
          className="t-lede"
          style={{ maxWidth: 640, color: 'var(--px-color-on-surface-variant)' }}
        >
          Install the package, import the tokens, and drop in your first component. Free to use and
          modify.
        </p>
        <div className="install">
          <span className="t-eyebrow" style={{ color: 'var(--px-primary-200)' }}>
            $
          </span>
          <code>npm install @pixxels/react</code>
          <CopyBtn />
        </div>
        <div style={{ display: 'flex', gap: 16, flexWrap: 'wrap' }}>
          <Btn size="lg" href="#">
            Read the docs
          </Btn>
          <Btn size="lg" variant="outline" href="#">
            Browse components
          </Btn>
        </div>
      </div>
    </section>
  );
}
import CopyBtn from './CopyBtn';
export function Footer() {
  const col = (t: string, l: string[]) => (
    <div className="fcol">
      <Eyebrow color="var(--px-primary-300)">{t}</Eyebrow>
      {l.map((x) => (
        <a key={x} href="#" className="t-body-l">
          {x}
        </a>
      ))}
    </div>
  );
  return (
    <footer className="section bg-dark footer">
      <div className="wrap">
        <div className="fcols">
          <div className="fcol brand">
            <a href="#" className="logo">
              Pixxels
              <span className="logo-dot" />
            </a>
            <p className="t-body-m" style={{ color: 'var(--px-primary-100)' }}>
              A design system that is the same in Figma and in code. Free to use and modify.
            </p>
          </div>
          {col('Explore', ['Getting started', 'Foundations', 'Components', 'Icons', 'Examples'])}
          {col('Project', ['Changelog', 'Licence', 'About', 'GitHub'])}
          {col('Foundations', ['Colour', 'Typography', 'Spacing', 'Radius', 'Elevation'])}
        </div>
        <div className="legal">
          <Eyebrow color="var(--px-primary-300)">© 2026 Pixxels</Eyebrow>
          <Eyebrow color="var(--px-primary-300)">
            Use and modify freely · Do not resell or claim as your own
          </Eyebrow>
        </div>
        <div className="giant-word" aria-hidden>
          Pixxels
        </div>
      </div>
    </footer>
  );
}
