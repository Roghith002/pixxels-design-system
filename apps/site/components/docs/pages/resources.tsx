import Link from 'next/link';
import CodeBlock from '../CodeBlock';
import { Changelog, H2, H3, Note } from '../parts';
import PageFrame from '../PageFrame';
import { DocCard, DocGrid } from '../DocCard';
import {
  ArtColour,
  ArtElevation,
  ArtIcons,
  ArtPrinciples,
  ArtRadius,
  ArtSpacing,
  ArtType,
} from '../CardArt';
import { PicDesign, PicDevelop } from '../OverviewScenes';
import { GITHUB } from '@/lib/base';
import { COMPONENT_LIST } from '@/lib/docs';
import { allTokens } from '@/lib/tokens';

const Table = ({ label, head, rows }: { label: string; head: string[]; rows: string[][] }) => (
  <div className="dx-table" role="group" aria-label={label} tabIndex={0}>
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
      screen="gs-about"
    >
      <p>
        Pixxels is a design system made of four packages: design tokens, an icon set, React
        components and web components. The same values drive the Figma library and the code, so a
        screen looks the same in both.
      </p>
      <H2>What is inside</H2>
      <Table
        label="Packages"
        head={['Package', 'What it holds']}
        rows={[
          ['@pixxels/tokens', 'Colour, type, spacing, radius and shadow tokens as CSS variables.'],
          ['@pixxels/icons', 'The icon set, as React components.'],
          ['@pixxels/react', 'The components, built on the tokens and icons.'],
          [
            '@pixxels/web',
            'The same components as web components, for plain HTML, Vue or Angular.',
          ],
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
        The <Link href="/privacy/">privacy policy</Link>,{' '}
        <Link href="/contributing/">contributor agreement</Link> and{' '}
        <Link href="/third-party-notices/">third-party notices</Link> are there too.
      </p>
      <H2>Where it lives</H2>
      <p>
        The source is on <a href={GITHUB}>GitHub</a>. The packages are on npm under the{' '}
        <code>@pixxels</code> name.
      </p>
    </PageFrame>
  );
}

/* ------------------------------------------------------------ Why Pixxels */
export function WhyPixxels() {
  const tokenCount = allTokens().length;
  const components = COMPONENT_LIST.length;
  const foundations: [string, string, string, () => React.ReactElement][] = [
    ['Colour', 'Ramps, and the roles components use.', '/docs/foundations/colour/', ArtColour],
    [
      'Typography',
      'One typeface, five groups of styles.',
      '/docs/foundations/typography/',
      ArtType,
    ],
    [
      'Spacing',
      'A fixed scale for padding, gaps and margins.',
      '/docs/foundations/spacing/',
      ArtSpacing,
    ],
    ['Radius', 'Corners in proportion to the control.', '/docs/foundations/radius/', ArtRadius],
    [
      'Elevation',
      'Shadows that show which layer sits on top.',
      '/docs/foundations/elevation/',
      ArtElevation,
    ],
    [
      'Icons',
      'Phosphor icons in three sizes and two weights.',
      '/docs/foundations/icons/',
      ArtIcons,
    ],
  ];
  return (
    <PageFrame
      group="Resources"
      title="Why Pixxels"
      desc="The problem behind the system, the choices we made, and what it holds today."
      scene="why"
    >
      <p>
        Pixxels is a small design system with one aim: a screen should look and behave the same in
        Figma and in code. This page explains the problem behind it, the choices we made, and what
        it holds today.
      </p>
      <H2>The problem</H2>
      <p>
        Most products begin with a few screens and no shared rules. Months later there are five
        sizes of the same button, three greys that are almost the same, and spacing that depends on
        who built the page.
      </p>
      <p>
        Designers redraw what developers already built. Developers rebuild what designers already
        drew. Each fix is small, but together they make a product feel unfinished and every new
        screen slower to ship.
      </p>
      <p>
        Pixxels exists to stop that drift at the source, instead of patching it screen by screen.
      </p>
      <H2>The decision</H2>
      <p>
        We built from the bottom up. Foundations come first, then tokens, then components that use
        only tokens. It is a slower start. In return, each layer limits the next: a component cannot
        use a colour that is not a token, so it cannot drift.
      </p>
      <Table
        label="Decisions behind Pixxels"
        head={['Decision', 'Why']}
        rows={[
          [
            'Tokens before components',
            'A component made from tokens can be re-coloured or restyled in one place.',
          ],
          [
            'Roles, not shades',
            'Components ask for “primary”, not a fixed purple, so a rebrand changes a few lines.',
          ],
          [
            'Few options per component',
            'Each component does one job. Fewer options mean fewer ways to build an inconsistent screen.',
          ],
          [
            'Accessibility inside each component',
            'Keyboard use, focus and contrast are documented on every component page, not left for later.',
          ],
          [
            'One source for Figma and code',
            'The token file mirrors the Figma variables one for one, so design and code read the same values.',
          ],
          [
            'Documentation is part of the product',
            'Every component has examples, measurements and accessibility notes beside the code.',
          ],
        ]}
      />
      <H2>What is in it</H2>
      <p>Six foundations sit under everything else.</p>
      <DocGrid>
        {foundations.map(([t, d, href, Art]) => (
          <DocCard key={t} href={href} title={t} desc={d}>
            <Art />
          </DocCard>
        ))}
      </DocGrid>
      <H2>Tokens</H2>
      <p>
        All of those values live in one token file. A build step turns it into CSS variables, JSON
        and TypeScript, so design and code read the same numbers. How that works is explained on the{' '}
        <Link href="/docs/tokens/">All tokens</Link> page.
      </p>
      <H2>Components</H2>
      <p>
        {components} components cover the common parts of a product interface: actions, inputs,
        navigation, display and feedback. Every component page has six tabs: Examples, Usage, Specs,
        Accessibility, Code and Changelog. The Accessibility tab lists the keyboard keys and the
        screen reader behaviour. Browse them on the{' '}
        <Link href="/docs/components/">All components</Link> page.
      </p>
      <H2>Where it stands today</H2>
      <ul className="dx-stats" aria-label="Pixxels in numbers">
        <li>
          <b>{tokenCount}</b>
          <span>design tokens</span>
        </li>
        <li>
          <b>{components}</b>
          <span>documented components</span>
        </li>
        <li>
          <b>4</b>
          <span>packages on npm</span>
        </li>
        <li>
          <b>0.4.0</b>
          <span>current version</span>
        </li>
      </ul>
      <p>
        These numbers count what exists today. They do not measure time saved or how many teams use
        Pixxels, because we have no data on either yet.
      </p>
      <p>
        Pixxels is new. It is on version 0.x and maintained by one person, so things can still
        change between releases, and every change is written up in{' '}
        <Link href="/docs/resources/whats-new/">What’s new</Link>. We aim for WCAG 2.2 level AA and
        test towards it, but the system has not had an independent accessibility audit. Read more on
        the <Link href="/docs/guidelines/accessibility/">Accessibility</Link> page and in{' '}
        <Link href="/docs/resources/release-phases/">Release phases</Link>.
      </p>
      <H2>Where to go next</H2>
      <DocGrid>
        <DocCard href="/docs/get-started/design/" title="Design" desc="Use the Figma library.">
          <PicDesign />
        </DocCard>
        <DocCard
          href="/docs/get-started/develop/"
          title="Develop"
          desc="Set up the tokens and components in a React project."
        >
          <PicDevelop />
        </DocCard>
        <DocCard
          href="/docs/guidelines/principles/"
          title="Design principles"
          desc="The six ideas that guide every choice."
        >
          <ArtPrinciples />
        </DocCard>
      </DocGrid>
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
            version: '0.4.0',
            date: 'December 2026',
            notes: [
              'Two new text styles, Caption (12/16) and Overline (10/15), as tokens and as styles in Figma.',
              'Tooltip text, Avatar email and the small Button count badge use the new styles.',
              'Drawer and File upload headings now match Figma. Number stepper is 164px wide, like Figma.',
              'The docs previews and Specs tab show the exact component sizes, at any browser zoom.',
            ],
          },
          {
            version: '0.3.0',
            date: 'December 2026',
            notes: [
              'Web components for every component, so you can use Pixxels in plain HTML, Vue and Angular.',
              'New tokens for border width, control sizes, icon sizes and space 28. 311 tokens in total.',
              'Components use these tokens for focus rings, borders and sizes. Nothing changes visually.',
              'Closer match to the Figma file, with a darker outline colour for input borders.',
            ],
          },
          {
            version: '0.2.0',
            date: 'December 2026',
            notes: [
              'Country select, Phone input, Column visibility and Table image.',
              'File upload matches the Figma design.',
              'Badge text passes WCAG AA contrast. All packages ship the licence agreement.',
            ],
          },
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
              'The colour page is now a playground: try your brand colours on real screens.',
              'New pages: Why Pixxels, a Tailwind guide, and a diagram of how tokens are layered.',
              'Develop now covers React, Vue, Angular and plain HTML.',
              'AI-ready: llms.txt, components.json and a plain-text copy of every docs page.',
              'Accessibility fixes: caption contrast, screen reader labels and table headers.',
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
      <H2>How decisions are made</H2>
      <p>
        Pixxels has one maintainer, so decisions are simple. They are written down here so they are
        easy to predict.
      </p>
      <H3>How a change is decided</H3>
      <p>
        A request is easier to accept when it fits the{' '}
        <Link href="/docs/guidelines/principles/">design principles</Link>: it solves a problem more
        than one product has, it does one job, and it can be built from existing tokens. We lean
        towards leaving out an option that few people need.
      </p>
      <p>
        To suggest a change, open an issue and start the title with “Proposal”. Expect a first reply
        within a few days. Not every proposal will be accepted, and the reply will say why.
      </p>
      <H3>How versions work</H3>
      <Table
        label="Versions"
        head={['Change', 'Version', 'What to expect']}
        rows={[
          ['A fix', 'Patch, such as 0.1.1', 'Nothing to change in your code.'],
          [
            'A new component or option',
            'Minor, such as 0.2.0',
            'Existing code keeps working, unless What’s new says otherwise.',
          ],
          [
            'A breaking change',
            'Minor, while on 0.x',
            'Written up in What’s new before you upgrade.',
          ],
        ]}
      />
      <p>
        A 1.0 release has no date yet. When it does, the rules for it will be written here first.
      </p>
      <H3>How things are retired</H3>
      <p>
        We aim to mark a component Caution first, and to keep it working for at least one release
        before removing it. The page names the replacement. The phases are explained in{' '}
        <Link href="/docs/resources/release-phases/">Release phases</Link>.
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
