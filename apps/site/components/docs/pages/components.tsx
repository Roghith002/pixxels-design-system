import { isValidElement, type ReactNode } from 'react';
import Link from 'next/link';
import Tabs from '../Tabs';
import CodeBlock from '../CodeBlock';
import Playground from '../PlaygroundMore';

import { AnatomySpec, ExampleCard, Properties } from '../ButtonKit';
import Specs from '../Specs';
import Redline from '../Redline';
import Blueprint from '../Blueprint';
import VariantGrid from '../VariantGrid';
import ButtonSpecs from '../ButtonSpecs';
import { AlertFigure, ButtonFigure, DrawerFigure, TooltipFigure } from '../Figures';
import A11yTab from '../A11yTab';
import ComponentHero from '../Heroes';
import OverviewTab from '../OverviewTab';
import {
  Anatomy,
  Changelog,
  DoDont,
  Example,
  H2,
  Note,
  PageHead,
  PropsTable,
  type Prop,
} from '../parts';
import { Alert, Button, Checkbox, CheckboxGroup, IconButton, TextField, Toggle } from '../../ui';
import { CaretDown, Plus, X, MagnifyingGlass, Bell } from '../../icons';
import { pageFor } from '@/lib/docs';

const META: Record<string, { names: string; source: string; kind: string; added: string }> = {
  'components/button': {
    names: 'Button, IconButton',
    source: 'Button',
    kind: 'button',
    added: 'Button and IconButton, with four variants and three sizes.',
  },
  'components/text-field': {
    names: 'TextField',
    source: 'TextField',
    kind: 'text-field',
    added: 'Text field, with label, supporting text, error, required and an end icon.',
  },
  'components/checkbox': {
    names: 'Checkbox, CheckboxGroup',
    source: 'Checkbox',
    kind: 'checkbox',
    added: 'Checkbox and CheckboxGroup, with a "some selected" state.',
  },
  'components/toggle': {
    names: 'Toggle',
    source: 'Toggle',
    kind: 'toggle',
    added: 'Toggle, a switch for one setting.',
  },
  'components/alert': {
    names: 'Alert',
    source: 'Alert',
    kind: 'alert',
    added: 'Alert, in five statuses, tonal and filled.',
  },
};

/** Components shown as a grid of layouts (see VariantGrid). */
const VARIANT_SLUGS = [
  'components/alert',
  'components/toast',
  'components/button',
  'components/chip',
  'components/badge',
  'components/tabs',
  'components/tooltip',
  'components/checkbox',
  'components/radio',
];

/** Which inner part to measure when the outer wrapper has no padding of its own. */
/** Components that already use the full anatomy figure (spacing, text and colour tokens). */
const BLUEPRINT = new Map<
  string,
  { width?: number; depth?: number; extras?: { name: string; selector: string }[] } | undefined
>([
  ['components/text-field', { width: 240 }],
  ['components/alert', { width: 520 }],
  ['components/button', undefined],
  ['components/select', { width: 280 }],
  [
    'components/table',
    {
      width: 540,
      depth: 1,
      extras: [
        { name: 'Heading', selector: '[class*="Table-module__heading__"]' },
        { name: 'Header cell', selector: '[class*="Table-module__th__"]:not(:first-child)' },
        { name: 'Row cell', selector: '[class*="Table-module__td__"]:not(:first-child)' },
      ],
    },
  ],
  ['components/tabs', undefined],
  ['components/checkbox', { width: 220 }],
  ['components/text-area', { width: 280 }],
  ['components/chip-input', { width: 300 }],
  ['components/multi-select', { width: 300 }],
  ['components/date-picker', { width: 280 }],
  ['components/search-field', { width: 280 }],
  ['components/number-stepper', undefined],
  ['components/button-dropdown', undefined],
  ['components/radio', undefined],
  ['components/toggle', undefined],
  ['components/file-upload', { width: 440 }],
  ['components/breadcrumbs', undefined],
  ['components/main-navigation', { width: 240 }],
  ['components/sub-navigation', { width: 240 }],
  ['components/nested-select', { width: 280 }],
  ['components/country-select', { width: 280 }],
  ['components/phone-input', { width: 300 }],
  ['components/chip-dropdown', undefined],
  ['components/checkbox-dropdown', undefined],
  ['components/table-toolbar', { width: 540 }],
  ['components/column-visibility', undefined],
  ['components/pagination', { width: 520 }],
  ['components/advanced-search', { width: 440 }],
  ['components/badge', undefined],
  ['components/avatar', undefined],
  ['components/chip', undefined],
  ['components/carousel-banner', { width: 520 }],
  ['components/toast', undefined],
  ['components/tooltip', undefined],
  [
    'components/drawer',
    {
      width: 400,
      extras: [
        { name: 'Header', selector: '.dx-fd__header' },
        { name: 'Body', selector: '.dx-fd__body' },
        { name: 'Footer', selector: '.dx-fd__footer' },
      ],
    },
  ],
]);

/** The figure shows the full-featured component exactly as it looks in the design system. */
const FIGURE: Record<string, ReactNode> = {
  'components/text-field': (
    <TextField
      label="Project name"
      placeholder="Enter your name"
      supportingText="Shown on your dashboard."
    />
  ),
  'components/alert': <AlertFigure />,
  'components/button': <ButtonFigure />,
  'components/drawer': <DrawerFigure />,
  'components/tooltip': <TooltipFigure />,
};

const REDLINE_TARGET: Record<string, string> = {
  'components/alert': '[class*="Alert-module__body__"]',
  'components/text-field': '[class*="Field-module__box__"]',
  'components/text-area': '[class*="Field-module__box__"]',
  'components/chip-input': '[class*="Field-module__box__"]',
  'components/select': '[class*="Field-module__box__"]',
  'components/nested-select': '[class*="Field-module__box__"]',
  'components/country-select': '[class*="Field-module__box__"]',
  'components/phone-input': '[class*="PhoneInput-module__box__"]',
  'components/chip-dropdown': '[class*="Chip-module__root__"]',
  'components/checkbox-dropdown': '[class*="Dropdown-module__anchor__"]',
  'components/table-toolbar': '[class*="Table-module__toolbar__"]',
  'components/column-visibility': '[class*="ColumnVisibility-module__trigger__"]',
  'components/main-navigation': '[class*="Sidebar-module__sidebar__"]',
  'components/sub-navigation': '[class*="Sidebar-module__sub__"]',
  'components/multi-select': '[class*="Field-module__box__"]',
  'components/date-picker': '[class*="Field-module__box__"]',
  'components/search-field': '[class*="SearchField-module__inner__"]',
  'components/number-stepper': '[class*="NumberStepper-module__row__"]',
  'components/button-dropdown': 'button',
  'components/checkbox': '[class*="Checkbox-module__box__"]',
  'components/radio': '[class*="Radio-module__group__"]',
  'components/tabs': '[class*="Tabs-module__tab__"]',
  'components/breadcrumbs': '[class*="Breadcrumbs-module__list__"]',
  'components/advanced-search': '[class*="AdvancedSearch-module__input__"]',
  'components/file-upload': '[class*="FileUpload-module__zone__"]',
  'components/table': '[class*="Table-module__card__"]',
  'components/pagination': '[class*="Table-module__pagination__"]',
  'components/drawer': '.dx-fd__panel',
  'components/tooltip': '.dx-ft__bubble',
};

const SPEC_MODULES: Record<string, string[]> = {
  'components/button': ['Button'],
  'components/button-dropdown': ['Dropdown'],
  'components/text-field': ['Field'],
  'components/text-area': ['Field'],
  'components/chip-input': ['ChipInput', 'Field'],
  'components/search-field': ['SearchField'],
  'components/number-stepper': ['NumberStepper'],
  'components/select': ['Dropdown'],
  'components/multi-select': ['Dropdown'],
  'components/checkbox': ['Checkbox'],
  'components/radio': ['Radio'],
  'components/toggle': ['Toggle'],
  'components/date-picker': ['DatePicker'],
  'components/file-upload': ['FileUpload'],
  'components/tabs': ['Tabs'],
  'components/breadcrumbs': ['Breadcrumbs'],
  'components/main-navigation': ['Sidebar'],
  'components/sub-navigation': ['Sidebar'],
  'components/nested-select': ['Dropdown'],
  'components/country-select': ['Dropdown'],
  'components/phone-input': ['PhoneInput', 'Dropdown'],
  'components/chip-dropdown': ['Chip', 'Dropdown'],
  'components/checkbox-dropdown': ['Dropdown', 'Checkbox'],
  'components/table-toolbar': ['Table'],
  'components/column-visibility': ['ColumnVisibility', 'Toggle'],
  'components/pagination': ['Table'],
  'components/advanced-search': ['AdvancedSearch'],
  'components/badge': ['Badge'],
  'components/avatar': ['Avatar'],
  'components/chip': ['Chip'],
  'components/table': ['Table'],
  'components/carousel-banner': ['CarouselBanner'],
  'components/toast': ['Toast'],
  'components/tooltip': ['Tooltip'],
  'components/drawer': ['Drawer', 'Overlay'],
  'components/alert': ['Alert'],
};

/** Tab order on every component page. */
const TAB_ORDER = ['overview', 'specs', 'usage', 'examples', 'accessibility', 'code', 'changelog'];
const inOrder = <T extends { id: string }>(list: T[]) =>
  [...list].sort((a, b) => TAB_ORDER.indexOf(a.id) - TAB_ORDER.indexOf(b.id));

export function ComponentPage({
  slug,
  examples,
  usage,
  api,
  anatomy,
  meta,
  lead,
  overview,
  properties,
  guidelines,
  hero,
}: {
  hero?: ReactNode;
  guidelines?: ReactNode;
  lead?: ReactNode;
  overview?: ReactNode;
  properties?: ReactNode;
  slug: string;
  meta?: { names: string; source: string; kind: string; added: string };
  examples?: ReactNode;
  usage?: ReactNode;
  api: ReactNode;
  anatomy?: ReactNode;
}) {
  const p = pageFor(slug)!;
  const m = meta ?? META[slug];
  const isButton = Boolean(overview);
  const drawn = isValidElement(anatomy)
    ? (anatomy.props as { children?: ReactNode }).children
    : null;
  const buttonTabs = [
    { id: 'examples', label: 'Examples', panel: overview },
    {
      id: 'usage',
      label: 'Usage',
      panel: (
        <>
          {anatomy && (
            <>
              <H2>Anatomy</H2>
              {anatomy}
            </>
          )}
          {guidelines}
        </>
      ),
    },
    {
      id: 'specs',
      label: 'Specs',
      panel: (
        <>
          <AnatomySpec />
          <ButtonSpecs />
          <H2>Tokens</H2>
          <p>Every token this component uses. Press one to copy its name.</p>
          <Specs modules={SPEC_MODULES[slug] ?? []} mode="tokens" />
          <Specs modules={SPEC_MODULES[slug] ?? []} mode="raw" />
        </>
      ),
    },
    { id: 'accessibility', label: 'Accessibility', panel: <A11yTab slug={slug} /> },
    {
      id: 'code',
      label: 'Code',
      panel: (
        <>
          <H2>Import</H2>
          <CodeBlock code={`import { Button, IconButton } from '@pixxels/react';`} />
          {properties}
          {api}
        </>
      ),
    },
    {
      id: 'changelog',
      label: 'Changelog',
      panel: (
        <Changelog
          entries={[
            {
              version: '0.3.0',
              date: 'December 2026',
              notes: ['Sizes, borders and focus rings now use tokens. No visual change.'],
            },
            {
              version: '0.1.0',
              date: 'December 2026',
              notes: [m.added, 'First public release.'],
            },
          ]}
        />
      ),
    },
  ];
  return (
    <>
      <div className="dx-top2 dx-top2--hero dx-top2--band">
        <PageHead
          group="Components"
          title={p.title}
          desc={p.desc}
          status="Stable"
          meta={{
            importLine: `import { ${m.names} } from '@pixxels/react';`,
            source: m.source,
            slug,
          }}
        />
        {hero ?? <ComponentHero slug={slug} title={p.title} />}
      </div>
      <Tabs
        toc
        tabs={inOrder([
          {
            id: 'overview',
            label: 'Overview',
            panel: <OverviewTab slug={slug} source={m.source} />,
          },
          ...(isButton
            ? buttonTabs
            : [
                ...(isButton
                  ? [
                      {
                        id: 'overview',
                        label: 'Overview',
                        panel: (
                          <>
                            {lead}
                            {anatomy && (
                              <>
                                <H2>Anatomy</H2>
                                {anatomy}
                              </>
                            )}
                            {overview}
                          </>
                        ),
                      },
                      { id: 'properties', label: 'Properties', panel: properties },
                    ]
                  : [
                      {
                        id: 'examples',
                        label: 'Examples',
                        panel: (
                          <>
                            <H2>Playground</H2>
                            <p>Change the switches. The preview and the code update together.</p>
                            <Playground kind={m.kind} />
                            {examples}
                          </>
                        ),
                      },
                      {
                        id: 'usage',
                        label: 'Usage',
                        panel: (
                          <>
                            {anatomy && (
                              <>
                                <H2>Anatomy</H2>
                                {anatomy}
                              </>
                            )}
                            {usage}
                          </>
                        ),
                      },
                    ]),
                {
                  id: 'specs',
                  label: 'Specs',
                  panel:
                    slug === 'components/button' ? (
                      <>
                        <ButtonSpecs />
                        <H2>Tokens</H2>
                        <p>Every token this component uses. Press one to copy its name.</p>
                        <Specs modules={SPEC_MODULES[slug] ?? []} mode="tokens" />
                        <Specs modules={SPEC_MODULES[slug] ?? []} mode="raw" />
                      </>
                    ) : (
                      <>
                        {drawn && REDLINE_TARGET[slug] !== '' && (
                          <>
                            <H2>Spacing and shape</H2>
                            <p>
                              The component enlarged, with its padding, gaps and corner radius drawn
                              on it. The numbers are measured from the real component, in pixels.
                            </p>
                            {VARIANT_SLUGS.includes(slug) ? (
                              <>
                                <p>
                                  This component changes layout with its options, so every layout is
                                  drawn below with its own numbers.
                                </p>
                                <VariantGrid slug={slug} />
                              </>
                            ) : BLUEPRINT.has(slug) ? (
                              <Blueprint
                                target={REDLINE_TARGET[slug]}
                                width={BLUEPRINT.get(slug)?.width}
                                depth={BLUEPRINT.get(slug)?.depth}
                                extras={BLUEPRINT.get(slug)?.extras}
                              >
                                {FIGURE[slug] ?? drawn}
                              </Blueprint>
                            ) : (
                              <Redline target={REDLINE_TARGET[slug]}>{drawn}</Redline>
                            )}
                          </>
                        )}
                        <Specs modules={SPEC_MODULES[slug] ?? []} />
                      </>
                    ),
                },
                { id: 'accessibility', label: 'Accessibility', panel: <A11yTab slug={slug} /> },
                { id: 'code', label: 'Code', panel: api },
                {
                  id: 'changelog',
                  label: 'Changelog',
                  panel: (
                    <Changelog
                      entries={[
                        {
                          version: '0.3.0',
                          date: 'December 2026',
                          notes: [
                            'Sizes, borders and focus rings now use tokens. No visual change.',
                          ],
                        },
                        {
                          version: '0.1.0',
                          date: 'December 2026',
                          notes: [m.added, 'First public release.'],
                        },
                      ]}
                    />
                  ),
                },
              ]),
        ])}
      />
    </>
  );
}

export const TokensNote = () => (
  <>
    <H2>Tokens</H2>
    <p>
      This component uses only Pixxels tokens for colour, type, spacing and radius, so it follows
      your theme. See <Link href="/docs/foundations/theming/">Colour playground</Link>.
    </p>
  </>
);

/* ------------------------------------------------------------------ Button */
const BUTTON_PROPS: Prop[] = [
  {
    name: 'variant',
    type: "'filled' | 'tonal' | 'outline' | 'text'",
    def: "'filled'",
    desc: 'The visual style. Filled is the main action, the others are quieter.',
  },
  {
    name: 'size',
    type: "'lg' | 'md' | 'sm'",
    def: "'md'",
    desc: 'lg is 48px tall, md is 40px, sm is 32px.',
  },
  { name: 'leftIcon', type: 'Icon', desc: 'An icon before the label, for example Plus.' },
  { name: 'rightIcon', type: 'Icon', desc: 'An icon after the label.' },
  { name: 'count', type: 'number', desc: 'A small round number shown after the label.' },
  {
    name: 'disabled',
    type: 'boolean',
    def: 'false',
    desc: 'Stops the button being used. Like any button prop, it also accepts all normal button attributes such as onClick and type.',
  },
  { name: 'children', type: 'ReactNode', desc: 'The label.' },
];
export function ButtonPage() {
  return (
    <ComponentPage
      slug="components/button"
      anatomy={
        <Anatomy
          parts={[
            {
              label: 'Container.',
              desc: 'The shape. Its fill and outline set the variant.',
              x: 92,
              y: 0,
            },
            {
              label: 'Icon.',
              desc: 'Optional. Sits before or after the label.',
              x: 20,
              y: 100,
              dir: 'down',
            },
            {
              label: 'Label.',
              desc: 'Starts with a verb and stays short.',
              x: 62,
              y: 100,
              dir: 'down',
            },
          ]}
        >
          <Button leftIcon={Plus}>Create</Button>
        </Anatomy>
      }
      lead={
        <>
          <H2>Usage</H2>
          <p>
            Use a button to start an action on the page, such as saving, creating or sending. If it
            takes someone to another page, use a link instead.
          </p>
          <CodeBlock code={`import { Button, IconButton } from '@pixxels/react';`} />
        </>
      }
      overview={
        <>
          <H2>Examples</H2>
          <p>
            Common looks and arrangements. Press Styles on any example to see its numbers and
            tokens.
          </p>
          <ExampleCard
            id="default"
            title="Default"
            guidance={
              <>
                Use a filled button for the main action of a page or area. Keep it to one per area.
              </>
            }
            sel={{ variant: 'filled', size: 'md', layout: 'label', state: 'rest' }}
            code={`<Button>Create</Button>`}
          >
            <div className="dx-row">
              <Button>Create</Button>
            </div>
          </ExampleCard>
          <ExampleCard
            id="filled"
            title="Filled"
            guidance={
              <>
                The strongest look. Use it for the one action you most want people to take, such as
                Save or Create.
              </>
            }
            sel={{ variant: 'filled', size: 'md', layout: 'label', state: 'rest' }}
            code={`<Button variant="filled">Create</Button>`}
          >
            <div className="dx-row">
              <Button variant="filled">Create</Button>
            </div>
          </ExampleCard>
          <ExampleCard
            id="tonal"
            title="Tonal"
            guidance={
              <>
                For an important action that is not the main one, such as Save draft next to
                Publish.
              </>
            }
            sel={{ variant: 'tonal', size: 'md', layout: 'label', state: 'rest' }}
            code={`<Button variant="tonal">Save draft</Button>`}
          >
            <div className="dx-row">
              <Button variant="tonal">Save draft</Button>
            </div>
          </ExampleCard>
          <ExampleCard
            id="outline"
            title="Outline"
            guidance={<>For an alternative next to the main action, such as Cancel.</>}
            sel={{ variant: 'outline', size: 'md', layout: 'label', state: 'rest' }}
            code={`<Button variant="outline">Cancel</Button>`}
          >
            <div className="dx-row">
              <Button variant="outline">Cancel</Button>
            </div>
          </ExampleCard>
          <ExampleCard
            id="text"
            title="Text"
            guidance={
              <>
                The quietest look. Use it for low-emphasis actions in dense layouts, such as Learn
                more.
              </>
            }
            sel={{ variant: 'text', size: 'md', layout: 'label', state: 'rest' }}
            code={`<Button variant="text">Learn more</Button>`}
          >
            <div className="dx-row">
              <Button variant="text">Learn more</Button>
            </div>
          </ExampleCard>
          <ExampleCard
            id="sizes"
            title="Sizes"
            guidance={
              <>
                Use medium for most places, small in dense layouts such as toolbars, and large for a
                prominent call to action.
              </>
            }
            sel={{ variant: 'filled', size: 'lg', layout: 'label', state: 'rest' }}
            code={`<Button size="lg">Large</Button>\n<Button size="md">Medium</Button>\n<Button size="sm">Small</Button>`}
          >
            <div className="dx-row">
              <Button size="lg">Large</Button>
              <Button size="md">Medium</Button>
              <Button size="sm">Small</Button>
            </div>
          </ExampleCard>
          <ExampleCard
            id="icon-before"
            title="Icon before the label"
            guidance={
              <>
                An icon helps people spot the action faster, like a plus on Create. Use it when the
                icon is well known.
              </>
            }
            sel={{ variant: 'filled', size: 'md', layout: 'left', state: 'rest' }}
            code={`<Button leftIcon={Plus}>Create</Button>`}
          >
            <div className="dx-row">
              <Button leftIcon={Plus}>Create</Button>
            </div>
          </ExampleCard>
          <ExampleCard
            id="icon-after"
            title="Icon after the label"
            guidance={
              <>
                Put the icon after the label for something that opens or continues, such as a menu
                arrow.
              </>
            }
            sel={{ variant: 'filled', size: 'md', layout: 'right', state: 'rest' }}
            code={`<Button rightIcon={CaretDown}>Options</Button>`}
          >
            <div className="dx-row">
              <Button rightIcon={CaretDown}>Options</Button>
            </div>
          </ExampleCard>
          <ExampleCard
            id="count"
            title="With a count"
            guidance={
              <>
                Add a small number for unread items or results. Keep it short; it is not for long
                text.
              </>
            }
            sel={{ variant: 'tonal', size: 'md', layout: 'count', state: 'rest' }}
            code={`<Button variant="tonal" count={3}>Messages</Button>`}
          >
            <div className="dx-row">
              <Button variant="tonal" count={3}>
                Messages
              </Button>
            </div>
          </ExampleCard>
          <ExampleCard
            id="icon-button"
            title="Icon button"
            guidance={
              <>
                A button with no visible text. Give it a label, because that label is its name for
                screen readers.
              </>
            }
            sel={{ variant: 'outline', size: 'md', layout: 'icon', state: 'rest' }}
            code={`<IconButton icon={X} label="Close" variant="outline" />`}
          >
            <div className="dx-row">
              <IconButton icon={X} label="Close" variant="outline" />
            </div>
          </ExampleCard>
          <ExampleCard
            id="disabled"
            title="Disabled"
            guidance={
              <>
                Use it when an action is not available yet. Say why nearby, because a disabled
                button cannot explain itself.
              </>
            }
            sel={{ variant: 'filled', size: 'md', layout: 'label', state: 'disabled' }}
            code={`<Button disabled>Create</Button>`}
          >
            <div className="dx-row">
              <Button disabled>Create</Button>
            </div>
          </ExampleCard>
        </>
      }
      guidelines={
        <>
          <H2>When to use</H2>
          <p>
            Use a button to start an action on the page, such as saving, creating or sending. If it
            takes someone to another page, use a link instead.
          </p>
          <H2>Which variant</H2>
          <div className="dx-table" role="group" aria-label="Which variant to use" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Variant</th>
                  <th scope="col">Use it for</th>
                  <th scope="col">How many</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <th scope="row">Filled</th>
                  <td>The main action in an area, such as Save or Create.</td>
                  <td>One per area</td>
                </tr>
                <tr>
                  <th scope="row">Tonal</th>
                  <td>An important action that is not the main one.</td>
                  <td>A few</td>
                </tr>
                <tr>
                  <th scope="row">Outline</th>
                  <td>An alternative next to the main action, such as Cancel.</td>
                  <td>A few</td>
                </tr>
                <tr>
                  <th scope="row">Text</th>
                  <td>Low-emphasis actions, such as Learn more, inside dense layouts.</td>
                  <td>As needed</td>
                </tr>
              </tbody>
            </table>
          </div>
          <H2>Best practices</H2>
          <ul>
            <li>Start the label with a verb: “Save changes”, not “Okay”.</li>
            <li>Use one filled button per area. Put quieter actions in tonal, outline or text.</li>
            <li>Keep labels short, ideally one to three words.</li>
          </ul>
          <DoDont
            doIt={{
              title: 'use one main action and quieter alternatives.',
              children: (
                <div className="dx-row">
                  <Button>Save</Button>
                  <Button variant="outline">Cancel</Button>
                </div>
              ),
            }}
            dont={{
              title: 'make every action the main one.',
              children: (
                <div className="dx-row">
                  <Button>Save</Button>
                  <Button>Cancel</Button>
                </div>
              ),
            }}
            caution={{
              title: 'keep labels short. Long labels wrap on small screens.',
              children: (
                <div style={{ width: 140, overflow: 'hidden' }}>
                  <Button>Save all changes to the project</Button>
                </div>
              ),
            }}
          />
          <H2>Related</H2>
          <p>
            Button dropdown for a button that opens a menu, Chip for choosing a filter, Tabs for
            switching views.
          </p>
        </>
      }
      properties={<Properties />}
      api={
        <>
          <H2>IconButton props</H2>
          <PropsTable
            props={[
              { name: 'icon', type: 'Icon', desc: 'The icon, for example X.' },
              {
                name: 'label',
                type: 'string',
                desc: 'Required. The accessible name, because the button has no visible text.',
              },
              {
                name: 'variant',
                type: "'filled' | 'tonal' | 'outline' | 'text'",
                def: "'filled'",
                desc: 'The visual style.',
              },
              { name: 'size', type: "'lg' | 'md' | 'sm'", def: "'md'", desc: 'The size.' },
            ]}
          />
          <TokensNote />
        </>
      }
    />
  );
}

/* --------------------------------------------------------------- TextField */
export function TextFieldPage() {
  return (
    <ComponentPage
      slug="components/text-field"
      anatomy={
        <Anatomy
          wide
          parts={[
            {
              label: 'Label.',
              desc: 'Says what to type. Stays visible above the field.',
              x: 8,
              y: 0,
            },
            {
              label: 'Field.',
              desc: 'Where people type. Its outline shows focus and errors.',
              x: 50,
              y: 48,
              dir: 'down',
            },
            {
              label: 'Supporting text.',
              desc: 'Optional help. Turns into the error message.',
              x: 12,
              y: 100,
              dir: 'down',
            },
          ]}
        >
          <TextField label="Project name" supportingText="Shown on your dashboard." />
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Default"
            code={`<TextField label="Email" placeholder="name@company.com" />`}
          >
            <div className="dx-w">
              <TextField label="Email" placeholder="name@company.com" />
            </div>
          </Example>
          <Example
            title="With supporting text"
            desc="Use it for a hint or a rule, so people get it right the first time."
            code={`<TextField
  label="Email"
  placeholder="name@company.com"
  supportingText="We never share it."
/>`}
          >
            <div className="dx-w">
              <TextField
                label="Email"
                placeholder="name@company.com"
                supportingText="We never share it."
              />
            </div>
          </Example>
          <Example
            title="Required"
            code={`<TextField label="Name" required placeholder="Your name" />`}
          >
            <div className="dx-w">
              <TextField label="Name" required placeholder="Your name" />
            </div>
          </Example>
          <Example
            title="Error"
            desc="The error prop turns the field red. Put the message in supportingText."
            code={`<TextField
  label="Email"
  defaultValue="name@"
  error
  supportingText="Enter a full email address."
/>`}
          >
            <div className="dx-w">
              <TextField
                label="Email"
                defaultValue="name@"
                error
                supportingText="Enter a full email address."
              />
            </div>
          </Example>
          <Example
            title="With an icon"
            code={`<TextField label="Search" placeholder="Search" trailingIcon={MagnifyingGlass} />`}
          >
            <div className="dx-w">
              <TextField label="Search" placeholder="Search" trailingIcon={MagnifyingGlass} />
            </div>
          </Example>
          <Example
            title="Disabled"
            code={`<TextField label="Email" disabled placeholder="name@company.com" />`}
          >
            <div className="dx-w">
              <TextField label="Email" disabled placeholder="name@company.com" />
            </div>
          </Example>
        </>
      }
      usage={
        <>
          <H2>When to use</H2>
          <p>
            Use a text field for a short answer on one line, such as a name or an email address. For
            longer answers, use a text area.
          </p>
          <H2>Best practices</H2>
          <ul>
            <li>
              Always give a label. A placeholder is not a label, because it disappears when someone
              types.
            </li>
            <li>
              Say what went wrong and how to fix it in the error message, not only that something is
              wrong.
            </li>
            <li>Mark required fields, and keep optional ones to a minimum.</li>
          </ul>
          <DoDont
            doIt={{
              title: 'keep a visible label above the field.',
              children: (
                <div style={{ width: 240 }}>
                  <TextField label="Email" placeholder="name@example.com" />
                </div>
              ),
            }}
            dont={{
              title: 'use only a placeholder as the label. It disappears as soon as people type.',
              children: (
                <div style={{ width: 240 }}>
                  <TextField aria-label="Email" placeholder="Email" />
                </div>
              ),
            }}
          />
          <H2>Related</H2>
          <p>
            Text area for longer text, Number stepper for numbers, Select for choosing from a list.
          </p>
        </>
      }
      api={
        <>
          <H2>Import</H2>
          <CodeBlock code={`import { TextField } from '@pixxels/react';`} />
          <H2>Props</H2>
          <p>
            Text field also accepts every normal input attribute, such as <code>type</code>,{' '}
            <code>value</code>, <code>onChange</code> and <code>disabled</code>.
          </p>
          <PropsTable
            props={[
              { name: 'label', type: 'ReactNode', desc: 'The visible label above the field.' },
              { name: 'required', type: 'boolean', desc: 'Marks the field as required.' },
              {
                name: 'labelInfo',
                type: 'ReactNode',
                desc: 'Extra information shown next to the label.',
              },
              {
                name: 'supportingText',
                type: 'ReactNode',
                desc: 'Help or error text under the field.',
              },
              {
                name: 'error',
                type: 'boolean',
                def: 'false',
                desc: 'Shows the error style. The message goes in supportingText.',
              },
              { name: 'trailingIcon', type: 'Icon', desc: 'An icon at the end of the field.' },
            ]}
          />
          <TokensNote />
        </>
      }
    />
  );
}

/* ---------------------------------------------------------------- Checkbox */
export function CheckboxPage() {
  return (
    <ComponentPage
      slug="components/checkbox"
      anatomy={
        <Anatomy
          parts={[
            { label: 'Box.', desc: 'Shows the tick or the “some selected” dash.', x: 6, y: 0 },
            {
              label: 'Label.',
              desc: 'Says what the option is. It is part of the click area.',
              x: 45,
              y: 0,
            },
            {
              label: 'Supporting text.',
              desc: 'Optional smaller text with more detail.',
              x: 45,
              y: 100,
              dir: 'down',
            },
          ]}
        >
          <Checkbox
            label="Send me updates"
            supportingText="You can change this later."
            defaultChecked
          />
        </Anatomy>
      }
      examples={
        <>
          <Example title="Default" code={`<Checkbox label="I agree to the terms" />`}>
            <div className="dx-row">
              <Checkbox label="I agree to the terms" />
            </div>
          </Example>
          <Example
            title="States"
            code={`<Checkbox label="Unchecked" />
<Checkbox label="Checked" defaultChecked />
<Checkbox label="Some selected" indeterminate />
<Checkbox label="Disabled" disabled />`}
          >
            <div className="dx-col">
              <Checkbox label="Unchecked" />
              <Checkbox label="Checked" defaultChecked />
              <Checkbox label="Some selected" indeterminate />
              <Checkbox label="Disabled" disabled />
            </div>
          </Example>
          <Example
            title="With supporting text"
            code={`<Checkbox
  label="Send me product updates"
  supportingText="At most one email a month."
/>`}
          >
            <div className="dx-row">
              <Checkbox
                label="Send me product updates"
                supportingText="At most one email a month."
              />
            </div>
          </Example>
          <Example
            title="Group"
            desc="Wrap related checkboxes in a group so they share a title."
            code={`<CheckboxGroup label="Notify me about" vertical>
  <Checkbox label="Comments" defaultChecked />
  <Checkbox label="Mentions" />
  <Checkbox label="Releases" />
</CheckboxGroup>`}
          >
            <CheckboxGroup label="Notify me about" vertical>
              <Checkbox label="Comments" defaultChecked />
              <Checkbox label="Mentions" />
              <Checkbox label="Releases" />
            </CheckboxGroup>
          </Example>
        </>
      }
      usage={
        <>
          <H2>When to use</H2>
          <p>
            Use checkboxes when people can pick any number of options, including none. If only one
            option can be picked, use radio buttons. If it is a setting that applies right away, use
            a toggle.
          </p>
          <H2>Best practices</H2>
          <ul>
            <li>
              Write each label so it makes sense alone, and make it a statement the person agrees
              with.
            </li>
            <li>Keep the group short. For long lists, add search or a different pattern.</li>
            <li>Use the “some selected” state only for a parent box that controls a list.</li>
          </ul>
          <DoDont
            doIt={{
              title: 'write a label that says what is chosen.',
              children: <Checkbox label="Email me a weekly summary" />,
            }}
            dont={{
              title: 'use a vague label that needs the surrounding text to make sense.',
              children: <Checkbox label="Option 1" />,
            }}
          />
          <H2>Related</H2>
          <p>Toggle for a setting that takes effect at once, Radio for one choice from a few.</p>
        </>
      }
      api={
        <>
          <H2>Import</H2>
          <CodeBlock code={`import { Checkbox, CheckboxGroup } from '@pixxels/react';`} />
          <H2>Checkbox props</H2>
          <p>
            Also accepts every normal checkbox input attribute, such as <code>checked</code>,{' '}
            <code>defaultChecked</code>, <code>onChange</code> and <code>disabled</code>.
          </p>
          <PropsTable
            props={[
              { name: 'label', type: 'ReactNode', desc: 'Text next to the box.' },
              { name: 'labelIcon', type: 'Icon', desc: 'A small icon after the label.' },
              {
                name: 'supportingText',
                type: 'ReactNode',
                desc: 'Smaller grey text under the label.',
              },
              {
                name: 'indeterminate',
                type: 'boolean',
                def: 'false',
                desc: 'Shows the “some selected” dash instead of a tick.',
              },
              { name: 'error', type: 'boolean', def: 'false', desc: 'Shows the error style.' },
            ]}
          />
          <H2>CheckboxGroup props</H2>
          <PropsTable
            props={[
              { name: 'label', type: 'ReactNode', desc: 'The title of the group.' },
              { name: 'required', type: 'boolean', desc: 'Marks the group as required.' },
              { name: 'supportingText', type: 'ReactNode', desc: 'Help text under the group.' },
              { name: 'error', type: 'boolean', desc: 'Shows the error style.' },
              {
                name: 'vertical',
                type: 'boolean',
                def: 'false',
                desc: 'Stacks the options vertically.',
              },
            ]}
          />
          <TokensNote />
        </>
      }
    />
  );
}

/* ------------------------------------------------------------------ Toggle */
export function TogglePage() {
  return (
    <ComponentPage
      slug="components/toggle"
      anatomy={
        <Anatomy
          parts={[
            { label: 'Track.', desc: 'The pill. Its colour shows on or off.', x: 9, y: 0 },
            {
              label: 'Thumb.',
              desc: 'The round handle. It slides to the side that is on.',
              x: 22,
              y: 100,
              dir: 'down',
            },
            { label: 'Label.', desc: 'Says what the setting does.', x: 72, y: 0 },
          ]}
        >
          <Toggle label="Email alerts" defaultChecked />
        </Anatomy>
      }
      examples={
        <>
          <Example title="Default" code={`<Toggle label="Show hidden" />`}>
            <div className="dx-row">
              <Toggle label="Show hidden" />
            </div>
          </Example>
          <Example
            title="States"
            code={`<Toggle label="Off" />
<Toggle label="On" defaultChecked />
<Toggle label="Disabled" disabled />`}
          >
            <div className="dx-col">
              <Toggle label="Off" />
              <Toggle label="On" defaultChecked />
              <Toggle label="Disabled" disabled />
            </div>
          </Example>
          <Example
            title="Sizes"
            code={`<Toggle size="sm" label="Small" defaultChecked />
<Toggle size="md" label="Medium" defaultChecked />
<Toggle size="lg" label="Large" defaultChecked />`}
          >
            <div className="dx-col">
              <Toggle size="sm" label="Small" defaultChecked />
              <Toggle size="md" label="Medium" defaultChecked />
              <Toggle size="lg" label="Large" defaultChecked />
            </div>
          </Example>
          <Example
            title="Without a visible label"
            desc="If there is no visible text, pass aria-label so the switch still has a name."
            code={`<Toggle aria-label="Notifications" defaultChecked />`}
          >
            <div className="dx-row">
              <Toggle aria-label="Notifications" defaultChecked />
            </div>
          </Example>
        </>
      }
      usage={
        <>
          <H2>When to use</H2>
          <p>
            Use a toggle for a setting that is either on or off and takes effect straight away, such
            as “Notifications”. If the choice needs a Save button before it applies, use a checkbox
            instead.
          </p>
          <H2>Best practices</H2>
          <ul>
            <li>
              Label the setting, not the action. “Notifications”, not “Turn on notifications”.
            </li>
            <li>
              Make the effect immediate, so the position of the switch always matches what is
              happening.
            </li>
          </ul>
          <DoDont
            doIt={{
              title: 'name the setting, with a label that stays the same when it is on or off.',
              children: <Toggle label="Notifications" defaultChecked />,
            }}
            dont={{
              title:
                'use a label that reads as an instruction. “Turn on” is unclear when it is already on.',
              children: <Toggle label="Turn on notifications" defaultChecked />,
            }}
          />
          <H2>Related</H2>
          <p>Checkbox for choices that are saved with a form.</p>
        </>
      }
      api={
        <>
          <H2>Import</H2>
          <CodeBlock code={`import { Toggle } from '@pixxels/react';`} />
          <H2>Props</H2>
          <p>
            Also accepts every normal input attribute, such as <code>checked</code>,{' '}
            <code>defaultChecked</code>, <code>onChange</code> and <code>disabled</code>.
          </p>
          <PropsTable
            props={[
              {
                name: 'size',
                type: "'sm' | 'md' | 'lg'",
                def: "'md'",
                desc: 'sm is 40 by 20px, md is 48 by 24px, lg is 64 by 32px.',
              },
              {
                name: 'label',
                type: 'ReactNode',
                desc: 'Text next to the switch. If you leave it out, pass aria-label.',
              },
            ]}
          />
          <TokensNote />
        </>
      }
    />
  );
}

/* ------------------------------------------------------------------- Alert */
export function AlertPage() {
  return (
    <ComponentPage
      slug="components/alert"
      anatomy={
        <Anatomy
          wide
          parts={[
            {
              label: 'Container.',
              desc: 'The tinted box. Its stripe and colour show the status.',
              x: 1,
              y: 0,
            },
            {
              label: 'Icon.',
              desc: 'Repeats the status so colour is never the only clue.',
              x: 8,
              y: 100,
              dir: 'down',
            },
            { label: 'Heading.', desc: 'Optional bold first line.', x: 30, y: 0 },
            { label: 'Message.', desc: 'One or two short sentences.', x: 38, y: 100, dir: 'down' },
          ]}
        >
          <Alert status="info" heading="Heads up">
            Your trial ends in 3 days.
          </Alert>
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Status"
            desc="Pick the status that matches the message."
            center={false}
            code={`<Alert status="info" heading="Heads up">Your trial ends in 3 days.</Alert>
<Alert status="success" heading="Changes saved">Your tokens are published.</Alert>
<Alert status="warning" heading="Almost full">You have used 90% of your space.</Alert>
<Alert status="error" heading="Could not save">Check your connection and try again.</Alert>`}
          >
            <div className="dx-stack">
              <Alert status="info" heading="Heads up">
                Your trial ends in 3 days.
              </Alert>
              <Alert status="success" heading="Changes saved">
                Your tokens are published.
              </Alert>
              <Alert status="warning" heading="Almost full">
                You have used 90% of your space.
              </Alert>
              <Alert status="error" heading="Could not save">
                Check your connection and try again.
              </Alert>
            </div>
          </Example>
          <Example
            title="Filled"
            center={false}
            code={`<Alert status="success" type="filled" heading="Changes saved">Your tokens are published.</Alert>`}
          >
            <div className="dx-stack">
              <Alert status="success" type="filled" heading="Changes saved">
                Your tokens are published.
              </Alert>
            </div>
          </Example>
          <Example
            title="With actions"
            center={false}
            code={`<Alert
  status="warning"
  heading="Session ending"
  actions={<Button size="sm" variant="outline">Stay signed in</Button>}
>
  You will be signed out in 2 minutes.
</Alert>`}
          >
            <div className="dx-stack">
              <Alert
                status="warning"
                heading="Session ending"
                actions={
                  <Button size="sm" variant="outline">
                    Stay signed in
                  </Button>
                }
              >
                You will be signed out in 2 minutes.
              </Alert>
            </div>
          </Example>
          <Example
            title="Your own icon"
            desc="Every status has a default icon. Pass any Phosphor icon to replace it."
            center={false}
            code={`import { Bell } from '@phosphor-icons/react';

<Alert status="info" icon={Bell} heading="New message">You have 3 unread messages.</Alert>`}
          >
            <div className="dx-stack">
              <Alert status="info" icon={Bell} heading="New message">
                You have 3 unread messages.
              </Alert>
            </div>
          </Example>
          <Example
            title="Icon on top"
            center={false}
            code={`<Alert status="info" iconPosition="top" heading="New version">A new version is ready.</Alert>`}
          >
            <div className="dx-stack">
              <Alert status="info" iconPosition="top" heading="New version">
                A new version is ready.
              </Alert>
            </div>
          </Example>
        </>
      }
      usage={
        <>
          <H2>When to use</H2>
          <p>
            Use an alert for a message that stays on the page and needs attention, such as a failed
            save or a limit being reached. For a short message that disappears by itself, use a
            toast.
          </p>
          <H2>Best practices</H2>
          <ul>
            <li>Say what happened and what to do next. Keep it to one or two sentences.</li>
            <li>
              Use error only when something failed or needs fixing. Overusing strong colours makes
              people ignore them.
            </li>
            <li>Put actions inside the alert, close to the message.</li>
          </ul>
          <DoDont
            doIt={{
              title: 'say what happened and what to do next.',
              children: (
                <div style={{ width: 300 }}>
                  <Alert status="error" heading="Changes not saved">
                    Check your connection and try again.
                  </Alert>
                </div>
              ),
            }}
            dont={{
              title: 'only say that something went wrong.',
              children: (
                <div style={{ width: 300 }}>
                  <Alert status="error">Something went wrong.</Alert>
                </div>
              ),
            }}
          />
          <H2>Related</H2>
          <p>Toast for a short message that disappears by itself.</p>

          <Note>
            Check how your screen reader reads alerts that appear after the page loads, and add{' '}
            <code>role="alert"</code> where it should interrupt.
          </Note>
        </>
      }
      api={
        <>
          <H2>Import</H2>
          <CodeBlock code={`import { Alert } from '@pixxels/react';`} />
          <H2>Props</H2>
          <PropsTable
            props={[
              {
                name: 'status',
                type: "'neutral' | 'success' | 'warning' | 'error' | 'info'",
                desc: 'The kind of message.',
              },
              {
                name: 'type',
                type: "'tonal' | 'filled'",
                def: "'tonal'",
                desc: 'Tonal is light with a coloured stripe. Filled is solid colour.',
              },
              {
                name: 'iconPosition',
                type: "'left' | 'top'",
                def: "'left'",
                desc: 'Places the icon beside or above the text.',
              },
              {
                name: 'icon',
                type: 'Icon',
                desc: 'Swaps the status icon for any Phosphor icon, for example Bell.',
              },
              {
                name: 'closeIcon',
                type: 'Icon',
                def: 'X',
                desc: 'Swaps the close icon.',
              },
              { name: 'heading', type: 'ReactNode', desc: 'The bold first line.' },
              {
                name: 'actions',
                type: 'ReactNode',
                desc: 'Buttons or links shown under the message.',
              },
              {
                name: 'onClose',
                type: 'MouseEventHandler',
                desc: 'Shows a close icon and calls this when it is clicked.',
              },
              {
                name: 'closeLabel',
                type: 'string',
                def: "'Close'",
                desc: 'The accessible name of the close icon.',
              },
              { name: 'children', type: 'ReactNode', desc: 'The message.' },
            ]}
          />
          <TokensNote />
        </>
      }
    />
  );
}
