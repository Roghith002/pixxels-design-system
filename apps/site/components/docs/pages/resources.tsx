import Link from 'next/link';
import CodeBlock from '../CodeBlock';
import { Changelog, H2, Note } from '../parts';
import PageFrame from '../PageFrame';
import { GITHUB } from '@/lib/base';

const Table = ({ label, head, rows }: { label: string; head: string[]; rows: string[][] }) => (
  <div className="dx-table" role="region" aria-label={label} tabIndex={0}>
    <table>
      <thead>
        <tr>
          {head.map((h) => (
            <th key={h}>{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r[0]}>
            <th scope="row">{r[0]}</th>
            {r.slice(1).map((c, i) => (
              <td key={i}>{c}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/* ------------------------------------------------------------ About */
export function About() {
  return (
    <PageFrame
      group="Get started"
      title="About Pixxels"
      desc="What the system is, who makes it, and how it is licensed."
      scene="about"
    >
      <p>
        Pixxels is a design system made of three packages: design tokens, an icon set and React
        components. The same values drive the Figma library and the code, so a screen looks the same
        in both.
      </p>
      <H2>What is inside</H2>
      <Table
        label="Packages"
        head={['Package', 'What it holds']}
        rows={[
          ['@pixxels/tokens', 'Colour, type, spacing, radius and shadow tokens as CSS variables.'],
          ['@pixxels/icons', 'The icon set, as React components.'],
          ['@pixxels/react', 'The components, built on the tokens and icons.'],
        ]}
      />
      <H2>Who makes it</H2>
      <p>
        Pixxels is designed and built by Roghith JM as an independent project. It is maintained by
        one person, so updates arrive steadily rather than on a fixed schedule.
      </p>
      <H2>Licence</H2>
      <p>
        You are free to use and modify Pixxels. Read the full terms on the{' '}
        <Link href="/licence/">licence page</Link>, and the{' '}
        <Link href="/terms/">terms and conditions</Link> for how the site and packages are provided.
      </p>
      <H2>Where it lives</H2>
      <p>
        The source is on <a href={GITHUB}>GitHub</a>. The packages are on npm under the{' '}
        <code>@pixxels</code> name.
      </p>
    </PageFrame>
  );
}

/* ------------------------------------------------------------ Release phases */
export function ReleasePhases() {
  return (
    <PageFrame
      group="Resources"
      title="Release phases"
      desc="What the status labels on each page mean, and what to expect from each."
      scene="release-phases"
    >
      <p>
        Every component page shows a status. It tells you how much the component can change, so you
        can decide whether it is ready for your project.
      </p>
      <H2>Release phases</H2>
      <Table
        label="Release phases"
        head={['Phase', 'What it means', 'What to expect']}
        rows={[
          [
            'Beta',
            'The component works and is documented, but it is still being refined.',
            'Props, names or looks may change in a new release. Changes are listed in What’s new.',
          ],
          [
            'Stable',
            'The component is ready to use in products.',
            'Changes are fixes and additions. Anything that breaks existing code is announced first.',
          ],
        ]}
      />
      <H2>Deprecation phases</H2>
      <Table
        label="Deprecation phases"
        head={['Phase', 'What it means', 'What to expect']}
        rows={[
          [
            'Caution',
            'We intend to remove this. A better option exists.',
            'It still works. The page names the replacement and how to move.',
          ],
          [
            'Deprecated',
            'It is no longer maintained and will be removed.',
            'Plan to move away now. Removal is announced in What’s new.',
          ],
        ]}
      />
      <Note>
        While the packages are on version 0.x, a new minor version can include breaking changes,
        even for Stable components. Every such change is written up in What’s new before you
        upgrade.
      </Note>
      <H2>Our aim</H2>
      <p>
        We aim to mark a component Caution, and keep it working, for at least one release before
        removing it. Right now every component is Stable, and none is deprecated.
      </p>
    </PageFrame>
  );
}

/* ------------------------------------------------------------ What's new */
export function WhatsNew() {
  return (
    <PageFrame
      group="Resources"
      title="What’s new"
      desc="Releases and documentation updates, newest first."
      scene="whats-new"
    >
      <H2>Releases</H2>
      <Changelog
        entries={[
          {
            version: '0.1.0',
            date: 'December 2026',
            notes: [
              'First public release of @pixxels/tokens, @pixxels/icons and @pixxels/react.',
              '297 design tokens, the icon set and 28 documented components.',
            ],
          },
        ]}
      />
      <H2>Documentation updates</H2>
      <Changelog
        entries={[
          {
            version: 'Docs',
            date: 'December 2026',
            notes: [
              'Every component page has Specs and Accessibility tabs.',
              'Storybook is published and linked from each component.',
              'New Guidelines section: principles, accessibility, content, layout and states.',
              'A playground with live controls on every component page.',
              'Availability strip, Caution cards and a feedback box on component pages.',
            ],
          },
        ]}
      />
    </PageFrame>
  );
}

/* ------------------------------------------------------------ Contributing */
export function Contributing() {
  return (
    <PageFrame
      group="Resources"
      title="Contributing"
      desc="How to report a problem, suggest a change, or run the project on your own computer."
      scene="contributing"
    >
      <H2>Report a problem or suggest something</H2>
      <p>
        The best way is a GitHub issue. Say what you expected, what happened, and which component
        and version. A screenshot or a short code sample helps a lot.
      </p>
      <p>
        <a href={`${GITHUB}/issues/new`} target="_blank" rel="noreferrer">
          Open an issue on GitHub
        </a>
      </p>
      <H2>Pull requests</H2>
      <p>
        Please open an issue first and describe the change, so we can agree on it before you spend
        time on code.
      </p>
      <H2>Run it locally</H2>
      <p>You need Node 20 or newer and pnpm. From the project folder:</p>
      <CodeBlock
        lang="bash"
        code={`pnpm install
pnpm build
pnpm --filter @pixxels/react storybook`}
      />
      <H2>Before you send a change</H2>
      <CodeBlock
        lang="bash"
        code={`pnpm format
pnpm typecheck
pnpm test`}
      />
      <p>
        Colours, type, spacing and radius must come from the Pixxels tokens, never fixed values.
        Describe the change so it can be listed in What’s new.
      </p>
    </PageFrame>
  );
}

/* ------------------------------------------------------------ Contact */
export function Contact() {
  return (
    <PageFrame
      group="Resources"
      title="Contact"
      desc="How to reach the person who maintains Pixxels."
      scene="contact"
    >
      <p>
        Pixxels is maintained by one person, so replies can take a few days. GitHub is the best
        place to ask, because other people can see the answer too.
      </p>
      <H2>Ways to get in touch</H2>
      <Table
        label="Contact"
        head={['For', 'Where']}
        rows={[
          ['A bug or a missing feature', 'A GitHub issue'],
          ['A mistake on a docs page', 'The feedback box at the bottom of the page'],
          [
            'A question about using Pixxels',
            'A GitHub issue, with “Question” at the start of the title',
          ],
        ]}
      />
      <p>
        <a href={`${GITHUB}/issues/new`} target="_blank" rel="noreferrer">
          Open an issue on GitHub
        </a>
      </p>
    </PageFrame>
  );
}
