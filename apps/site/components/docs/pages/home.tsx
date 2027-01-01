import Link from 'next/link';
import { H2 } from '../parts';
import CodeBlock from '../CodeBlock';
import { InstallTabs, PicAbout, PicAi, PicDesign, PicDevelop, UseResult } from '../OverviewScenes';
import PageFrame from '../PageFrame';
import { Toast } from '../../ui';
import { FIGMA_COMMUNITY_URL, GITHUB } from '@/lib/base';
import { COMPONENT_LIST } from '@/lib/docs';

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

const Go = ({ href, children }: { href: string; children: React.ReactNode }) => (
  <Link href={href} className="oy-go">
    {children} <Arrow />
  </Link>
);

const PATHS = [
  {
    k: 'Designers',
    t: 'Design',
    d: 'The Figma library, with variables that match the code.',
    href: '/docs/get-started/design/',
    Pic: PicDesign,
  },
  {
    k: 'Developers',
    t: 'Develop',
    d: 'Install the packages and build with typed React components.',
    href: '/docs/get-started/develop/',
    Pic: PicDevelop,
  },
  {
    k: 'AI tools',
    t: 'AI-ready',
    d: 'Plain-text docs and data that AI coding tools can read.',
    href: '/docs/get-started/ai-ready/',
    Pic: PicAi,
  },
  {
    k: 'About',
    t: 'About Pixxels',
    d: 'What the system is, who makes it, and how it is licensed.',
    href: '/docs/get-started/about/',
    Pic: PicAbout,
  },
];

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
      <section className="oy-paths">
        <H2>Choose your path</H2>
        <p className="oy-sub">Every path uses the same names, so you can move between them.</p>
        <div className="oy-grid">
          {PATHS.map((p) => (
            <Link key={p.t} href={p.href} className="oy-path">
              <div className="oy-path__pic" aria-hidden="true">
                <p.Pic />
              </div>
              <div className="oy-path__txt">
                <b>
                  {p.t} <Arrow />
                </b>
                <span>{p.d}</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="oy-start">
        <H2>Start building in three steps</H2>
        <ol className="oy-steps">
          <li>
            <span className="oy-n">1</span>
            <div>
              <h3>Install the packages</h3>
              <InstallTabs />
            </div>
          </li>
          <li>
            <span className="oy-n">2</span>
            <div>
              <h3>Load the stylesheet once</h3>
              <CodeBlock file="main.tsx" code={`import '@pixxels/react/styles.css';`} />
            </div>
          </li>
          <li>
            <span className="oy-n">3</span>
            <div>
              <h3>Use a component</h3>
              <div className="oy-use">
                <CodeBlock
                  file="App.tsx"
                  code={`<Button variant="filled">
  Save
</Button>`}
                />
                <UseResult />
              </div>
            </div>
          </li>
        </ol>
      </section>

      <section className="oy-inside">
        <H2>What is inside</H2>
        <div className="oy-rows">
          <Link href="/docs/foundations/colour/">
            <b>Foundations</b>
            <span>319 design tokens for colour, type, spacing and shape.</span>
            <Arrow />
          </Link>
          <Link href="/docs/components/">
            <b>Components</b>
            <span>
              {COMPONENT_LIST.length} components with live examples, guidance and a props table.
            </span>
            <Arrow />
          </Link>
          <Link href="/docs/foundations/icons/">
            <b>Icons</b>
            <span>One icon set, drawn on the same grid and named to match.</span>
            <Arrow />
          </Link>
        </div>
      </section>

      <section className="oy-name">
        <span className="oy-k">One name, everywhere</span>
        <h2 className="oy-big">
          <span>Name it once.</span> Use it anywhere.
        </h2>
        <p>The same name works in Figma, in CSS and in React.</p>
        <div className="oy-chain" aria-label="The same name in Figma, CSS and React">
          <span>
            <small>Figma</small>
            <code>color / primary</code>
          </span>
          <Arrow />
          <span>
            <small>CSS</small>
            <code>--px-color-primary</code>
          </span>
          <Arrow />
          <span>
            <small>React</small>
            <code>{'<Button variant="filled" />'}</code>
          </span>
        </div>
        <Go href="/docs/foundations/colour/">Explore foundations</Go>
      </section>

      <section className="oy-more">
        <H2>Keep going</H2>
        <div className="oy-rows oy-rows--quiet">
          <Link href="/docs/resources/whats-new/">
            <b>What’s new</b>
            <span>Release notes, starting at 0.4.0.</span>
            <Arrow />
          </Link>
          <a href={GITHUB} target="_blank" rel="noreferrer">
            <b>GitHub</b>
            <span>Source, issues and discussion.</span>
            <Arrow />
          </a>
          <a href="https://www.npmjs.com/org/pixxels" target="_blank" rel="noreferrer">
            <b>npm</b>
            <span>The four packages under @pixxels.</span>
            <Arrow />
          </a>
          <a href={FIGMA_COMMUNITY_URL} target="_blank" rel="noreferrer">
            <b>Figma Community</b>
            <span>Duplicate the library with its variables.</span>
            <Arrow />
          </a>
        </div>
      </section>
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
