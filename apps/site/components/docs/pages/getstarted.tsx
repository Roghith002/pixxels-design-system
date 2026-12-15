import Link from 'next/link';
import CodeBlock from '../CodeBlock';
import { H2, Note, PageHead } from '../parts';
import { GITHUB } from '@/lib/base';

const Card = ({ href, t, d }: { href: string; t: string; d: string }) => (
  <Link className="dx-card" href={href}>
    <b>{t}</b>
    <span>{d}</span>
  </Link>
);

export function Overview() {
  return (
    <>
      <PageHead
        group="Get started"
        title="Pixxels Design System"
        desc="One system for the way your team designs, builds and ships. Tokens, icons and React components, the same in Figma and in code."
      />
      <p>
        Pixxels gives you ready-made components and the design tokens behind them. Every screen
        looks and behaves the same in Figma and in React, because both are built from the same
        values.
      </p>
      <H2>Start here</H2>
      <div className="dx-cards">
        <Card
          href="/docs/get-started/design/"
          t="Design"
          d="Use the Figma library to design with Pixxels."
        />
        <Card
          href="/docs/get-started/develop/"
          t="Develop"
          d="Set up the tokens and components in a React project."
        />
        <Card
          href="/docs/foundations/colour/"
          t="Foundations"
          d="Colour, type, spacing, radius, elevation and icons."
        />
        <Card href="/docs/tokens/" t="Tokens" d="Every design token, with its value, searchable." />
        <Card
          href="/docs/components/button/"
          t="Components"
          d="Live examples, usage guidance and props."
        />
        <Card
          href="/docs/foundations/theming/"
          t="Add your own colours"
          d="Re-colour the system with your brand."
        />
      </div>
      <H2>How it fits together</H2>
      <p>
        Tokens are the base. Components use only tokens, never raw values, so changing a token
        changes every component that uses it. The Figma library uses the same names, so a designer
        and a developer can talk about “primary” or “space-16” and mean the same thing.
      </p>
      <Note>
        <b>Status.</b> Pixxels is not on npm yet. For now you start from the project on GitHub. The{' '}
        <Link href="/docs/get-started/develop/">Develop</Link> page shows how. Docs for more
        components are on the way.
      </Note>
      <p>
        <a href={GITHUB} target="_blank" rel="noreferrer">
          View the project on GitHub →
        </a>
      </p>
    </>
  );
}

export function Design() {
  return (
    <>
      <PageHead
        group="Get started"
        title="Design"
        desc="Use the Pixxels Figma library to design with the same components and tokens the code uses."
      />
      <H2>The Figma library</H2>
      <p>
        The Figma file holds the colours, type styles, spacing, radius and elevation as variables
        and styles, plus the components built from them. Names match the code, so what you design is
        what a developer builds.
      </p>
      <Note>The public Figma link will be added here when the file is published.</Note>
      <H2>Designing with it</H2>
      <ol>
        <li>Duplicate the Figma file, or add it as a library once it is published.</li>
        <li>
          Pick colours, type and spacing from the variables instead of typing values, so your design
          stays on the system.
        </li>
        <li>
          Build screens from the components. Use their variants and states rather than detaching
          them.
        </li>
        <li>
          When you hand off, refer to token names such as <code>primary</code> or{' '}
          <code>space-16</code>. Developers will find the same names in the{' '}
          <Link href="/docs/tokens/">token list</Link>.
        </li>
      </ol>
      <H2>Use your own colours</H2>
      <p>
        If your brand is not purple, you can re-colour the whole system. See{' '}
        <Link href="/docs/foundations/theming/">Add your own colours</Link>. In Figma, duplicate the
        colour variable collection and change the values.
      </p>
    </>
  );
}

export function Develop() {
  return (
    <>
      <PageHead
        group="Get started"
        title="Develop"
        desc="Set up the Pixxels tokens and components in a React project."
      />
      <Note>
        Pixxels is not published to npm yet. Until it is, run it from the repository. These steps
        will change to a normal install once it is published.
      </Note>
      <H2>Run it from the repository</H2>
      <CodeBlock
        lang="bash"
        code={`git clone ${GITHUB}.git
cd pixxels-design-system
pnpm install
pnpm build
pnpm dev`}
      />
      <p>
        You need Node 20 or newer and pnpm. This builds the tokens, icons and components, then
        starts the sites in development.
      </p>
      <H2>Load the styles</H2>
      <p>
        Import the token and component styles once, at the top of your app, and load the Nunito Sans
        font.
      </p>
      <CodeBlock
        code={`import '@fontsource-variable/nunito-sans';
import '@pixxels/react/styles.css';
import '@pixxels/tokens/utilities.css';`}
      />
      <H2>Use a component</H2>
      <CodeBlock
        code={`import { Button } from '@pixxels/react';

export function Save() {
  return <Button variant="filled">Save</Button>;
}`}
      />
      <H2>Use a token</H2>
      <p>
        Tokens are CSS variables. Use them in your own styles so your screens stay on the system.
      </p>
      <CodeBlock
        lang="css"
        code={`.card {
  background: var(--px-color-surface-container-lowest);
  color: var(--px-color-on-surface);
  padding: var(--px-space-16);
  border-radius: var(--px-radius-md);
}`}
      />
      <p>
        See every token on the <Link href="/docs/tokens/">Tokens</Link> page.
      </p>
    </>
  );
}
