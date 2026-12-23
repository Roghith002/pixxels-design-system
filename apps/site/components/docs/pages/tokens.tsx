import CodeBlock from '../CodeBlock';
import TokenTable from '../TokenTable';
import Link from 'next/link';
import { Button } from '../../ui';
import { DoDont, H2, Why } from '../parts';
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
      tabs={[
        {
          id: 'overview',
          label: 'Overview',
          h2: ['What tokens are', 'How names work', 'How tokens are layered', 'Best practices'],
        },
        { id: 'browse', label: 'Browse', h2: ['Find a token'] },
        {
          id: 'usage',
          label: 'Usage',
          h2: ['Use a token in CSS', 'Use a token in TypeScript', 'Text styles'],
        },
        {
          id: 'build',
          label: 'Build',
          h2: [
            'How tokens reach your code',
            'Files the build writes',
            'Keeping Figma and code in step',
          ],
        },
      ]}
    >
      <p>
        Tokens are the design decisions behind Pixxels, stored as CSS variables. Use them in your
        styles with <code>var(--px-…)</code>. The list is read from the real token file, so it
        always matches what the components use.
      </p>
      <Why>
        A token has a name that says what it is for and a value that can change. When a value
        changes, everything that uses the name changes with it, so a colour or a size is decided
        once and never copied by hand.
      </Why>
      <H2>What tokens are</H2>
      <p>
        A token is a name and a value, such as <code>--px-space-16</code> and <code>16px</code>.
        There are {t.length} of them in six groups: colour ({n('--px-color-')}), type (
        {n('--px-text-') + n('--px-font-')}), spacing ({n('--px-space-')}), radius (
        {n('--px-radius-')}), shadow ({n('--px-shadow-')}) and grid ({n('--px-grid-')}). Open the
        Browse tab to search them.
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
      <H2>Best practices</H2>
      <p>
        Pick a token by what it is for, not by how it looks right now. A role such as{' '}
        <code>--px-color-primary</code> keeps working when the brand colour changes. A shade such as{' '}
        <code>--px-color-primary-500</code> does not know why it was chosen.
      </p>
      <DoDont
        doIt={{
          title: 'Use a role for the job it does.',
          children: <code>background: var(--px-color-primary);</code>,
        }}
        dont={{
          title: 'Copy a shade or a hex value. It will not follow a theme change.',
          children: <code>background: #7a3eed;</code>,
        }}
      />
      <H2>Find a token</H2>
      <TokenTable tokens={t} />
      <H2>Use a token in CSS</H2>
      <p>
        Import the token file once, then read any token with <code>var()</code>.
      </p>
      <CodeBlock
        code={`@import '@pixxels/tokens/tokens.css';

.card {
  background: var(--px-color-surface-container-lowest);
  border-radius: var(--px-radius-md);
  box-shadow: var(--px-shadow-down-sm);
  padding: var(--px-space-16);
}`}
      />
      <H2>Use a token in TypeScript</H2>
      <p>
        The package also exports every value. <code>tokens</code> holds the resolved values and{' '}
        <code>cssVars</code> holds the matching <code>var()</code> strings.
      </p>
      <CodeBlock
        code={`import { tokens, cssVars } from '@pixxels/tokens';

tokens.semantic.color.primary; // "#7a3eed" (resolved value)
cssVars.semantic.color.primary; // "var(--px-color-primary)"`}
      />
      <H2>Text styles</H2>
      <p>
        Text styles come as ready-made classes from <code>utilities.css</code>, such as{' '}
        <code>px-text-body-md</code> and <code>px-text-heading-lg</code>. Add{' '}
        <code>-emphasized</code> for the heavier weight.
      </p>
      <CodeBlock
        code={`@import '@pixxels/tokens/utilities.css';

<p class="px-text-body-md">Body text</p>
<h2 class="px-text-heading-lg-emphasized">A heading</h2>`}
      />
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
      <H2>Files the build writes</H2>
      <div className="dx-table" role="group" aria-label="Files the build writes" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th>File</th>
              <th>What it holds</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">
                <code>tokens.css</code>
              </th>
              <td>Every token as a CSS variable.</td>
            </tr>
            <tr>
              <th scope="row">
                <code>utilities.css</code>
              </th>
              <td>Ready-made text classes.</td>
            </tr>
            <tr>
              <th scope="row">
                <code>tokens.json</code>
              </th>
              <td>The token values as nested JSON.</td>
            </tr>
            <tr>
              <th scope="row">
                <code>variables.json</code>
              </th>
              <td>A flat list of token names and values.</td>
            </tr>
            <tr>
              <th scope="row">
                <code>index.js</code>, <code>index.cjs</code>, <code>index.d.ts</code>
              </th>
              <td>The JavaScript and TypeScript module.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <H2>Keeping Figma and code in step</H2>
      <p>
        The build stops with an error if two tokens would get the same name, or if one points at a
        token that does not exist, so those mistakes are caught before a release.
      </p>
      <p>
        When a Figma variable changes, change <code>tokens.json</code> too and rebuild. The two are
        kept in step by hand.
      </p>
    </PageFrame>
  );
}
