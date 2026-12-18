import Link from 'next/link';
import CodeBlock from '../CodeBlock';
import CopyButton from '../CopyButton';
import { H2 } from '../parts';
import { Alert, Avatar, Badge, Button, Checkbox, Chip, TextField, Toggle } from '../../ui';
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
    <>
      <section className="dx-hero" aria-labelledby="dx-hero-h">
        <div className="dx-hero__copy">
          <span className="dx-pill">
            <i /> Version 0.1.0, the first release
          </span>
          <h1 id="dx-hero-h">Design and build with Pixxels</h1>
          <p>
            Design tokens, icons and React components that look and behave the same in Figma and in
            code. Install them, or start from the library, and ship screens that stay on system.
          </p>
          <div className="dx-install">
            <code>{INSTALL}</code>
            <CopyButton text={INSTALL} />
          </div>
          <div className="dx-hero__cta">
            <Link className="dx-btn dx-btn--fill" href="/docs/get-started/develop/">
              Get started <Arrow />
            </Link>
            <Link className="dx-btn" href="/docs/components/">
              Browse components
            </Link>
          </div>
        </div>
        <div className="dx-hero__art" aria-hidden="true" {...({ inert: true } as object)}>
          <i className="dx-x dx-x--tl" />
          <i className="dx-x dx-x--tr" />
          <i className="dx-x dx-x--bl" />
          <i className="dx-x dx-x--br" />
          <div className="dx-hero__card">
            <div className="dx-hero__row">
              <Avatar name="Ada Lovelace" />
              <div>
                <b>Ada Lovelace</b>
                <span>Design systems</span>
              </div>
              <Badge type="success">Active</Badge>
            </div>
            <TextField label="Work email" defaultValue="ada@example.com" readOnly />
            <div className="dx-hero__row dx-hero__row--wrap">
              <Chip>Design</Chip>
              <Chip>Code</Chip>
              <Chip>Tokens</Chip>
            </div>
            <Checkbox label="Send me release notes" defaultChecked />
            <Toggle label="Early access" defaultChecked />
            <div className="dx-hero__row dx-hero__row--end">
              <Button variant="outline" size="sm">
                Cancel
              </Button>
              <Button size="sm">Save changes</Button>
            </div>
          </div>
          <div className="dx-hero__alert">
            <Alert status="success" heading="Saved">
              Your changes are live.
            </Alert>
          </div>
        </div>
      </section>

      <ul className="dx-stats" aria-label="Pixxels at a glance">
        <li>
          <b>297</b>
          <span>design tokens</span>
        </li>
        <li>
          <b>{COMPONENT_LIST.length}</b>
          <span>React components</span>
        </li>
        <li>
          <b>3</b>
          <span>packages on npm</span>
        </li>
        <li>
          <b>1</b>
          <span>set of names, in Figma and code</span>
        </li>
      </ul>

      <H2>Start here</H2>
      <div className="dx-feat">
        <Link className="dx-feat__c" href="/docs/get-started/design/">
          <div className="dx-feat__art dx-feat__art--ramp" aria-hidden="true">
            {[100, 200, 300, 400, 500, 600, 700, 800].map((n) => (
              <i key={n} style={{ background: `var(--px-color-primary-${n})` }} />
            ))}
          </div>
          <b>Design</b>
          <span>Use the Figma library, with variables that match the code.</span>
        </Link>
        <Link className="dx-feat__c" href="/docs/get-started/develop/">
          <div className="dx-feat__art dx-feat__art--code" aria-hidden="true">
            <code>
              <span className="tk-k">import</span> {'{ Button }'}
            </code>
            <code>
              <span className="tk-k">from</span>{' '}
              <span className="tk-s">&apos;@pixxels/react&apos;</span>
            </code>
            <code>
              <span className="tk-f">&lt;Button</span> <span className="tk-a">variant</span>=
              <span className="tk-s">&quot;filled&quot;</span>
              <span className="tk-f">&gt;</span>
            </code>
          </div>
          <b>Develop</b>
          <span>Install the packages and build with typed React components.</span>
        </Link>
        <Link className="dx-feat__c" href="/docs/foundations/theming/">
          <div className="dx-feat__art dx-feat__art--brand" aria-hidden="true">
            <i style={{ background: 'var(--px-color-primary-500)' }} />
            <i style={{ background: 'var(--px-color-info-500)' }} />
            <i style={{ background: 'var(--px-color-success-500)' }} />
            <i style={{ background: 'var(--px-color-warning-500)' }} />
          </div>
          <b>Make it yours</b>
          <span>Change the brand colour and every component follows.</span>
        </Link>
      </div>

      <H2>Foundations</H2>
      <div className="dx-tiles">
        <Tile
          href="/docs/foundations/colour/"
          title="Colour"
          desc="Ramps and roles."
          art={
            <>
              {[200, 400, 600, 800].map((n) => (
                <i
                  key={n}
                  className="dx-sq"
                  style={{ background: `var(--px-color-primary-${n})` }}
                />
              ))}
            </>
          }
        />
        <Tile
          href="/docs/foundations/typography/"
          title="Typography"
          desc="Type styles and weights."
          art={<span className="dx-aa">Aa</span>}
        />
        <Tile
          href="/docs/foundations/spacing/"
          title="Spacing"
          desc="One scale for every gap."
          art={
            <>
              {[8, 16, 24, 40].map((n) => (
                <i key={n} className="dx-bar" style={{ width: n * 1.4 }} />
              ))}
            </>
          }
        />
        <Tile
          href="/docs/foundations/radius/"
          title="Radius"
          desc="Corner values."
          art={
            <>
              {['xs', 'md', 'xl', 'full'].map((n) => (
                <i key={n} className="dx-rd" style={{ borderRadius: `var(--px-radius-${n})` }} />
              ))}
            </>
          }
        />
        <Tile
          href="/docs/foundations/elevation/"
          title="Elevation"
          desc="Shadows that show layers."
          art={
            <>
              {['sm', 'lg'].map((n) => (
                <i key={n} className="dx-el" style={{ boxShadow: `var(--px-shadow-down-${n})` }} />
              ))}
            </>
          }
        />
        <Tile
          href="/docs/tokens/"
          title="Tokens"
          desc="Every value, searchable."
          art={<span className="dx-tk">--px-color-primary</span>}
        />
      </div>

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

      <H2>How it fits together</H2>
      <p>
        Tokens are the base. Components use only tokens, never raw values, so changing a token
        changes every component that uses it. The Figma library uses the same names, so a designer
        and a developer can talk about “primary” or “space-16” and mean the same thing.
      </p>
      <p>
        Pixxels is early. Expect changes, and report anything missing on{' '}
        <a href={`${GITHUB}/issues`} target="_blank" rel="noreferrer">
          GitHub
        </a>
        .
      </p>
    </>
  );
}

export function ComponentsIndex({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="dx-head">
        <span className="dx-head__crumb">Components</span>
        <h1>Components</h1>
        <p>
          Everything in <code>@pixxels/react</code>. Pages with live examples, usage and props are
          marked Docs. The rest are coming.
        </p>
      </header>
      {children}
    </>
  );
}
