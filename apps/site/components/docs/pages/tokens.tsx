import TokenTable from '../TokenTable';
import Link from 'next/link';
import { Button } from '../../ui';
import { H2 } from '../parts';
import PageFrame from '../PageFrame';
import { allTokens, byPrefix } from '@/lib/tokens';

export function Tokens() {
  const t = allTokens();
  const n = (p: string) => byPrefix(p).length;
  const val = (name: string) => t.find((x) => x.name === name)?.resolved ?? '';
  const purple = val('--px-color-primary-500');
  return (
    <PageFrame
      group="Tokens"
      title="All tokens"
      desc="Every design token in Pixxels, with its value."
      scene="tokens"
    >
      <p>
        Tokens are the design decisions behind Pixxels, stored as CSS variables. Use them in your
        styles with <code>var(--px-…)</code>. This list is read from the real token file, so it
        always matches what the components use.
      </p>
      <ul className="dx-stats" aria-label="Token counts">
        <li>
          <b>{t.length}</b>
          <span>tokens in total</span>
        </li>
        <li>
          <b>{n('--px-color-')}</b>
          <span>colour</span>
        </li>
        <li>
          <b>{n('--px-text-')}</b>
          <span>type</span>
        </li>
        <li>
          <b>{n('--px-space-') + n('--px-radius-') + n('--px-shadow-')}</b>
          <span>spacing, radius and shadow</span>
        </li>
      </ul>
      <H2>How tokens are layered</H2>
      <p>
        Tokens come in two tiers, and components sit on top of them. Follow one colour through all
        three layers.
      </p>
      <div className="dx-arch" role="group" aria-label="Raw value, role and component">
        <div className="dx-arch__col">
          <span className="dx-arch__tag">1. Raw value</span>
          <div className="dx-arch__card">
            <i style={{ background: purple }} aria-hidden="true" />
            <code>--px-color-primary-500</code>
            <small>{purple}</small>
          </div>
          <p>The exact shade. Components never use it directly.</p>
        </div>
        <span className="dx-arch__arrow" aria-hidden="true" />
        <div className="dx-arch__col">
          <span className="dx-arch__tag">2. Role</span>
          <div className="dx-arch__card">
            <i style={{ background: purple }} aria-hidden="true" />
            <code>--px-color-primary</code>
            <small>points at primary-500</small>
          </div>
          <div className="dx-arch__card">
            <i style={{ background: val('--px-color-on-primary') }} aria-hidden="true" />
            <code>--px-color-on-primary</code>
            <small>text and icons on it</small>
          </div>
          <p>Gives the shade a job.</p>
        </div>
        <span className="dx-arch__arrow" aria-hidden="true" />
        <div className="dx-arch__col">
          <span className="dx-arch__tag">3. Component</span>
          <div className="dx-arch__card dx-arch__card--live" aria-hidden="true">
            <Button variant="filled" size="md" tabIndex={-1}>
              Save
            </Button>
          </div>
          <p>Asks for the role, never the shade.</p>
        </div>
      </div>
      <p>
        Because components only read roles, changing what a role points at re-colours everything
        that uses it. That is how the{' '}
        <Link href="/docs/foundations/theming/">Colour playground</Link> works.
      </p>
      <H2>How tokens reach your code</H2>
      <p>
        One token file holds every decision. A build step turns it into the files you import, so
        design and code read the same values.
      </p>
      <ol className="dx-flow" aria-label="From Figma to code">
        <li>
          <b>Figma variables</b>
          <small>The design source</small>
        </li>
        <li>
          <b>tokens.json</b>
          <small>Mirrors Figma, variable for variable</small>
        </li>
        <li>
          <b>Build</b>
          <small>Checks, then writes files</small>
        </li>
        <li>
          <b>Your project</b>
          <small>CSS, JSON and TypeScript</small>
        </li>
      </ol>
      <p>
        The build writes <code>tokens.css</code> (the CSS variables), <code>utilities.css</code>{' '}
        (ready-made text classes), <code>tokens.json</code>, <code>variables.json</code> and a
        JavaScript and TypeScript module. It stops with an error if two tokens would get the same
        name, or if one points at a token that does not exist, so those mistakes are caught before a
        release.
      </p>
      <p>
        When a Figma variable changes, change <code>tokens.json</code> too and rebuild. The two are
        kept in step by hand.
      </p>
      <H2>How names work</H2>
      <p>Every token name is read left to right, from the general to the specific.</p>
      <div
        className="dx-name"
        aria-label="--px-color-primary-500 is made of px, color, primary and 500"
      >
        <span>
          <b>--px</b>
          <small>Pixxels</small>
        </span>
        <span>
          <b>-color</b>
          <small>what it styles</small>
        </span>
        <span>
          <b>-primary</b>
          <small>which family</small>
        </span>
        <span>
          <b>-500</b>
          <small>which shade</small>
        </span>
      </div>
      <H2>Token list</H2>
      <TokenTable tokens={t} />
    </PageFrame>
  );
}
