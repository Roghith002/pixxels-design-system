import Link from 'next/link';
import CodeBlock from '../CodeBlock';
import { Changelog, H2, H3, Note } from '../parts';
import PageFrame from '../PageFrame';
import { DocCard, DocGrid } from '../DocCard';
import { ArtBrand, ArtColour, ArtKeys, ArtParts, ArtPrinciples, ArtStack } from '../CardArt';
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

const MAIL = 'roghith002@gmail.com';
const mailto = (subject: string, body: string) =>
  `mailto:${MAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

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
  const reasons: [string, string, string, () => React.ReactElement][] = [
    [
      'A complete foundation',
      `Colour, type, spacing, layout, radius, elevation and icons, written down as ${tokenCount} tokens.`,
      '/docs/foundations/colour/',
      ArtColour,
    ],
    [
      'Guidelines beside the parts',
      'Principles, accessibility, content and states are written down, so good habits do not depend on who is in the room.',
      '/docs/guidelines/principles/',
      ArtPrinciples,
    ],
    [
      'Components with everything attached',
      `${components} components. Each page has examples, usage advice, exact measurements, accessibility notes, code and a changelog.`,
      '/docs/components/',
      ArtParts,
    ],
    [
      'Accessible by intent',
      'Keys, focus and screen reader behaviour are written on every component page. We aim for WCAG 2.2 level AA.',
      '/docs/guidelines/accessibility/',
      ArtKeys,
    ],
    [
      'Yours to re-colour',
      'Components ask for roles such as primary, not fixed shades. Change a few values and the whole system follows.',
      '/docs/foundations/theming/',
      ArtBrand,
    ],
    [
      'Fits your stack and your tools',
      'React, or web components for Vue, Angular and plain HTML. Plain-text files for AI coding tools.',
      '/docs/get-started/develop/',
      ArtStack,
    ],
  ];
  return (
    <PageFrame
      group="Resources"
      title="Why Pixxels"
      desc="What you get when you build on Pixxels, and why teams choose it."
      screen="gs-why"
    >
      <p>
        Pixxels gives a product team a solid base to build on: foundations, guidelines, tokens and
        components that all agree with each other. You start from something finished and consistent,
        and spend your time on your product instead of on the basics.
      </p>
      <H2>Who it is for</H2>
      <p>
        Product teams that want a consistent interface without building a system from scratch.
        Designers get parts that are used as drawn. Developers get parts that already behave
        properly. Everyone gets the same words for the same things.
      </p>
      <H2>Six reasons to choose it</H2>
      <DocGrid>
        {reasons.map(([t, d, href, Art]) => (
          <DocCard key={t} href={href} title={t} desc={d}>
            <Art />
          </DocCard>
        ))}
      </DocGrid>
      <H2>Try it in two minutes</H2>
      <p>
        You do not need to commit to see if it suits you. Install the packages, load the styles
        once, and use a component.
      </p>
      <CodeBlock lang="bash" code={`npm install @pixxels/react @pixxels/tokens react react-dom`} />
      <p>
        The <Link href="/docs/get-started/develop/">Develop</Link> page shows every step, and each
        component page has a playground where you can change the options and copy the code.
      </p>
      <H2>What to expect</H2>
      <p>
        Pixxels is free to use and modify, and the source is on <a href={GITHUB}>GitHub</a>. It is
        new: version 0.x and maintained by one person, so details can still change between releases.
        Every change is written up in <Link href="/docs/resources/whats-new/">What’s new</Link>, and{' '}
        <Link href="/docs/resources/release-phases/">Release phases</Link> explains what Beta and
        Stable mean.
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
      screen="gs-phases"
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
  const tokenCount = allTokens().length;
  const components = COMPONENT_LIST.length;
  return (
    <PageFrame
      group="Resources"
      title="What’s new"
      desc="The latest release, what Pixxels holds today, and how it got here."
      screen="gs-new"
    >
      <H2>Latest release</H2>
      <Changelog
        entries={[
          {
            version: '0.4.0',
            date: 'December 2026',
            notes: [
              'Two new text styles, Caption and Overline, for small labels. They are tokens in code and styles in Figma.',
              'Tooltip text, the email under an avatar and the small count on a button use the new styles.',
              'The docs previews and the Specs tab show the exact component sizes, at any browser zoom.',
            ],
          },
        ]}
      />
      <H2>What Pixxels holds today</H2>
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
          <b>4</b>
          <span>ways to build: React, Vue, Angular, HTML</span>
        </li>
      </ul>
      <p>
        Every component page has examples, usage advice, exact measurements, accessibility notes and
        code. Guidelines cover principles, accessibility, content and states. Plain-text files let
        AI coding tools read the system too. See{' '}
        <Link href="/docs/resources/why-pixxels/">Why Pixxels</Link> for the full picture.
      </p>
      <H2>Earlier releases</H2>
      <Table
        label="Earlier releases"
        head={['Version', 'Month', 'What changed']}
        rows={[
          [
            '0.3.0',
            'December 2026',
            'Web components for every component, so Pixxels works in plain HTML, Vue and Angular.',
          ],
          [
            '0.2.0',
            'December 2026',
            'Country select, Phone input, Column visibility and Table image. Badge text now meets WCAG AA contrast.',
          ],
          [
            '0.1.0',
            'December 2026',
            'The first public release: the design tokens, the icons and the React components.',
          ],
        ]}
      />
      <H2>Tell me what you think</H2>
      <p>
        Pixxels is new, and what you tell me shapes what comes next. Write to me at{' '}
        <a href={`mailto:${MAIL}?subject=${encodeURIComponent('Pixxels feedback')}`}>{MAIL}</a>, or
        see the <Link href="/docs/resources/contact/">Contact</Link> page for what to put in the
        subject.
      </p>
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
      noHero
    >
      <H2>Report a problem or suggest something</H2>
      <p>
        The best way is to email me. Say what you expected, what happened, and which component and
        version. A screenshot or a short code sample helps a lot. The{' '}
        <Link href="/docs/resources/contact/">Contact</Link> page has the subject to use for each
        kind of message.
      </p>
      <p>
        <a
          href={mailto(
            'Pixxels bug: [component]',
            'Component and version:\nWhat I expected:\nWhat happened:\n',
          )}
        >
          Write the email
        </a>
      </p>
      <H2>Code changes</H2>
      <p>
        Please email me first and describe the change, so we can agree on it before you spend time
        on code.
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
        To suggest a change, email me with a subject that starts with “Pixxels proposal:”. Expect a
        first reply within a few days. Not every proposal will be accepted, and the reply will say
        why.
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
  const rows: [string, string, string, string][] = [
    [
      'A bug',
      'Pixxels bug: [component]',
      'Component and version:\nWhat I expected:\nWhat happened:\nSteps to see it:\n',
      'Write about a bug',
    ],
    [
      'A missing feature or an idea',
      'Pixxels proposal: [short title]',
      'The problem I want to solve:\nWhat I suggest:\nWhere I would use it:\n',
      'Write a proposal',
    ],
    [
      'A question about using Pixxels',
      'Pixxels question: [topic]',
      'What I am trying to do:\nWhat I have tried:\n',
      'Ask a question',
    ],
    [
      'A mistake on a docs page',
      'Pixxels docs: [page]',
      'Page address:\nWhat is wrong or unclear:\n',
      'Report a docs mistake',
    ],
  ];
  return (
    <PageFrame
      group="Resources"
      title="Contact"
      desc="How to reach the person who maintains Pixxels."
      noHero
    >
      <p>
        Pixxels is maintained by one person, so replies can take a few days. The best way to reach
        me is by email: <a href={`mailto:${MAIL}`}>{MAIL}</a>.
      </p>
      <H2>How to write to me</H2>
      <p>
        Start the subject with the words below. It helps me find your message and answer it sooner.
        The buttons open your mail app with the subject and a few prompts filled in.
      </p>
      <div className="dx-table" role="group" aria-label="Subjects to use" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th>If it is about</th>
              <th>Use this subject</th>
              <th>
                <span className="dx-sronly">Open in mail</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([about, subject, body, label]) => (
              <tr key={subject}>
                <th scope="row">{about}</th>
                <td>
                  <code>{subject}</code>
                </td>
                <td>
                  <a href={mailto(subject, body)}>{label}</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <H2>What to include</H2>
      <p>
        Say which component and which version of Pixxels you use. A screenshot or a short code
        sample helps a lot. Not every idea will be accepted, and if not I will say why.
      </p>
      <p>
        You can also use the feedback box at the bottom of any docs page to point out a mistake.
      </p>
    </PageFrame>
  );
}
