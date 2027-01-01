import Link from 'next/link';
import CodeBlock from '../CodeBlock';
import CopyButton from '../CopyButton';
import { H2 } from '../parts';
import PageFrame from '../PageFrame';
import { Toast } from '../../ui';
import { GITHUB } from '@/lib/base';
import { COMPONENT_LIST } from '@/lib/docs';

const INSTALL = 'npm install @pixxels/react @pixxels/tokens';

const Arrow = () => (
  <svg width="16" height="16" viewBox="0 0 256 256" aria-hidden="true" fill="currentColor">
    <path d="M221.66 133.66l-72 72a8 8 0 0 1-11.32-11.32L196.69 136H40a8 8 0 0 1 0-16h156.69l-58.35-58.34a8 8 0 0 1 11.32-11.32l72 72a8 8 0 0 1 0 11.32Z" />
  </svg>
);

/** One tile of the "Foundations" strip. The picture is drawn from the real tokens. */
export function Tile({
  href,
  title,
  desc,
  art,
}: {
  href: string;
  title: string;
  desc: string;
  art: React.ReactNode;
}) {
  return (
    <Link className="dx-tile" href={href}>
      <div className="dx-tile__art" aria-hidden="true">
        {art}
      </div>
      <b>{title}</b>
      <span>{desc}</span>
    </Link>
  );
}

export function DocsHome() {
  return (
    <PageFrame
      group="Get started"
      title="Design and build with Pixxels"
      desc="Tokens, icons and React components that look and behave the same in Figma and in code."
      screen="overview"
      over={<Toast status="success">Priya Nair was added to Design.</Toast>}
      after={
        <span className="dx-pill dx-pill--ver">
          <i /> Version 0.4.0
        </span>
      }
    >
      <p className="dx-lede">
        Install them, or start from the library, and ship screens that stay on system.
      </p>
      <div className="dx-start">
        <div className="dx-install">
          <code>{INSTALL}</code>
          <CopyButton text={INSTALL} />
        </div>
      </div>

      <ul className="ov-stats" aria-label="Pixxels at a glance">
        {[
          [String(COMPONENT_LIST.length), 'React components'],
          ['319', 'design tokens'],
          ['4', 'packages on npm'],
          ['1', 'set of names, in Figma and code'],
        ].map(([n, l]) => (
          <li key={l}>
            <b>{n}</b>
            <span>{l}</span>
          </li>
        ))}
      </ul>

      <section className="ov-sec">
        <H2>Start here</H2>
        <p className="ov-intro">
          Pick the path that matches your work. All three use the same names.
        </p>
        <div className="ov-paths">
          {[
            {
              href: '/docs/get-started/design/',
              n: '01',
              t: 'Design',
              d: 'Use the Figma library, with variables that match the code.',
              art: (
                <div className="ov-art ov-art--ramp">
                  {[100, 200, 300, 400, 500, 600, 700, 800].map((n) => (
                    <i key={n} style={{ background: `var(--px-color-primary-${n})` }} />
                  ))}
                </div>
              ),
            },
            {
              href: '/docs/get-started/develop/',
              n: '02',
              t: 'Develop',
              d: 'Install the packages and build with typed React components.',
              art: (
                <div className="ov-art ov-art--code">
                  <code>
                    <span className="tk-k">import</span> {'{ Button }'}
                  </code>
                  <code>
                    <span className="tk-k">from</span>{' '}
                    <span className="tk-s">&apos;@pixxels/react&apos;</span>
                  </code>
                </div>
              ),
            },
            {
              href: '/docs/foundations/theming/',
              n: '03',
              t: 'Make it yours',
              d: 'Change the brand colour and every component follows.',
              art: (
                <div className="ov-art ov-art--brand">
                  {['primary', 'info', 'success', 'warning'].map((c) => (
                    <i key={c} style={{ background: `var(--px-color-${c}-500)` }} />
                  ))}
                </div>
              ),
            },
          ].map((c) => (
            <Link key={c.n} href={c.href} className="ov-path">
              {c.art}
              <span className="ov-path__n">{c.n}</span>
              <b>{c.t}</b>
              <span className="ov-path__d">{c.d}</span>
              <span className="ov-path__go">
                Open <Arrow />
              </span>
            </Link>
          ))}
        </div>
      </section>

      <section className="ov-sec">
        <H2>What is inside</H2>
        <p className="ov-intro">The foundations every component is built from.</p>
        <div className="ov-grid">
          {[
            {
              href: '/docs/foundations/colour/',
              t: 'Colour',
              d: 'Ramps and roles.',
              art: (
                <>
                  {[200, 400, 600, 800].map((n) => (
                    <i
                      key={n}
                      className="ov-sq"
                      style={{ background: `var(--px-color-primary-${n})` }}
                    />
                  ))}
                </>
              ),
            },
            {
              href: '/docs/foundations/typography/',
              t: 'Typography',
              d: 'Type styles and weights.',
              art: <span className="ov-aa">Aa</span>,
            },
            {
              href: '/docs/foundations/spacing/',
              t: 'Spacing',
              d: 'One scale for every gap.',
              art: (
                <span className="ov-bars">
                  {[10, 18, 26, 38].map((n) => (
                    <i key={n} style={{ width: n }} />
                  ))}
                </span>
              ),
            },
            {
              href: '/docs/foundations/radius/',
              t: 'Radius',
              d: 'Corner values.',
              art: (
                <>
                  {['xs', 'md', 'xl', 'full'].map((n) => (
                    <i
                      key={n}
                      className="ov-rd"
                      style={{ borderRadius: `var(--px-radius-${n})` }}
                    />
                  ))}
                </>
              ),
            },
            {
              href: '/docs/foundations/elevation/',
              t: 'Elevation',
              d: 'Shadows that show layers.',
              art: (
                <>
                  {['sm', 'lg'].map((n) => (
                    <i
                      key={n}
                      className="ov-el"
                      style={{ boxShadow: `var(--px-shadow-down-${n})` }}
                    />
                  ))}
                </>
              ),
            },
            {
              href: '/docs/tokens/',
              t: 'Tokens',
              d: 'Every value, searchable.',
              art: <span className="ov-tk">--px-</span>,
            },
          ].map((c) => (
            <Link key={c.t} href={c.href} className="ov-tile">
              <span className="ov-tile__art" aria-hidden="true">
                {c.art}
              </span>
              <span className="ov-tile__t">
                <b>{c.t}</b>
                <span>{c.d}</span>
              </span>
            </Link>
          ))}
        </div>
      </section>

      <H2>Quick start</H2>
      <p>Install the packages, load the stylesheet once, and use a component.</p>
      <CodeBlock
        file="App.tsx"
        code={`import '@pixxels/react/styles.css';
import { Button } from '@pixxels/react';

export function Save() {
  return <Button variant="filled">Save</Button>;
}`}
      />

      <section className="ov-sec">
        <H2>How it fits together</H2>
        <ol className="ov-flow">
          {[
            ['Tokens', 'The base values: colour, type, space, radius and shadow.'],
            ['Components', 'Built only from tokens, never raw values.'],
            [
              'Figma and code',
              'The same names in both, so a designer and a developer mean the same thing.',
            ],
          ].map(([t, d], i) => (
            <li key={t}>
              <span className="ov-flow__n">{i + 1}</span>
              <b>{t}</b>
              <span>{d}</span>
            </li>
          ))}
        </ol>
        <p>
          Change a token and every component that uses it changes with it. Ask for “primary” or
          “space-16” in design or in code and you get the same thing.
        </p>
      </section>
      <p>
        Pixxels is early. Expect changes, and report anything missing on{' '}
        <a href={`${GITHUB}/issues`} target="_blank" rel="noreferrer">
          GitHub
        </a>
        .
      </p>
    </PageFrame>
  );
}

export function ComponentsIndex({ children }: { children: React.ReactNode }) {
  return (
    <PageFrame
      group="Components"
      title="Components"
      desc="Everything in @pixxels/react. Every component has a page with live examples, usage and props."
      scene="components"
    >
      {children}
    </PageFrame>
  );
}
