'use client';
import { useState } from 'react';
import { Anatomy, Example } from '../parts';
import { PEOPLE, face, type Backdrop } from '../media';
import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  ButtonDropdown,
  Chip,
  ChipInput,
  LabelledAvatar,
  IndicatorBadge,
  MultiSelect,
  NumberStepper,
  Radio,
  RadioGroup,
  SearchField,
  Select,
  TextArea,
} from '../../ui';
import { Plus } from '../../icons';
import { ComponentPage } from './components';
import { Api, DocUsage } from './cm-shared';

const noop = () => {};
const OPTS = [
  { value: 'design', label: 'Design' },
  { value: 'build', label: 'Build' },
  { value: 'ship', label: 'Ship' },
];
const ITEMS = [
  { value: 'edit', label: 'Edit' },
  { value: 'duplicate', label: 'Duplicate' },
  { value: 'archive', label: 'Archive' },
];

/* -------------------------------------------------------------------- Chip */
export function ChipPage() {
  const [on, setOn] = useState('design');
  return (
    <ComponentPage
      slug="components/chip"
      meta={{
        names: 'Chip, ChipDropdown',
        source: 'Chip',
        kind: 'chip',
        added: 'Chip, with icon, picture, caret and remove options.',
      }}
      anatomy={
        <Anatomy
          parts={[
            {
              label: 'Container.',
              desc: 'The rounded shape. It is a button when it can be clicked.',
              x: 94,
              y: 0,
            },
            {
              label: 'Leading icon or picture.',
              desc: 'Optional. Helps people scan.',
              x: 14,
              y: 100,
              dir: 'down',
            },
            {
              label: 'Label.',
              desc: 'One or two words.',
              x: 50,
              y: 100,
              dir: 'down',
            },
            {
              label: 'Remove icon.',
              desc: 'Optional. Takes the chip away.',
              x: 86,
              y: 100,
              dir: 'down',
            },
          ]}
        >
          <Chip leadingIcon={Plus} onRemove={noop}>
            Design
          </Chip>
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Pick one"
            desc="Give a chip an onClick and it becomes a button. Use it for filters."
            code={`<Chip onClick={() => setOn('design')}>Design</Chip>`}
          >
            <div className="dx-row">
              {['design', 'build', 'ship'].map((v) => (
                <Chip key={v} onClick={() => setOn(v)} leadingIcon={on === v ? Plus : undefined}>
                  {v[0].toUpperCase() + v.slice(1)}
                </Chip>
              ))}
            </div>
          </Example>
          <Example title="Removable" code={`<Chip onRemove={() => remove('Design')}>Design</Chip>`}>
            <div className="dx-row">
              <Chip onRemove={noop}>Design</Chip>
              <Chip onRemove={noop} size="sm">
                Code
              </Chip>
            </div>
          </Example>
          <Example
            title="Leading icon or picture"
            desc="A chip can start with an icon or with a small photo."
            code={`<Chip leadingIcon={Plus}>Design</Chip>
<Chip leadingImage="/people/hana-mori.jpg">Hana Mori</Chip>`}
          >
            <div className="dx-row">
              <Chip leadingIcon={Plus}>Design</Chip>
              <Chip leadingImage={face('Hana Mori')}>Hana Mori</Chip>
              <Chip leadingImage={face('Ryan Brooks')} onRemove={noop}>
                Ryan Brooks
              </Chip>
            </div>
          </Example>
          <Example
            title="Sizes and disabled"
            code={`<Chip size="lg">Large</Chip>
<Chip size="sm">Small</Chip>
<Chip disabled>Disabled</Chip>`}
          >
            <div className="dx-row">
              <Chip size="lg">Large</Chip>
              <Chip size="sm">Small</Chip>
              <Chip disabled>Disabled</Chip>
              <Chip size="sm" disabled onRemove={noop}>
                Disabled
              </Chip>
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a chip for a small piece of information a person can pick, filter by or remove, such as a tag or a filter."
          tips={[
            'Keep the label to one or two words.',
            'Use a removable chip only where taking it away makes sense, such as a chosen filter.',
            'For a status that cannot be changed, use a Badge instead.',
          ]}
          doIt={{
            title: 'use chips for filters people can switch.',
            node: (
              <div className="dx-row">
                <Chip>Open</Chip>
                <Chip>Closed</Chip>
              </div>
            ),
          }}
          dont={{
            title: 'put a long sentence in a chip.',
            node: <Chip>This chip holds far too much text to scan</Chip>,
          }}
          related="Badge for read-only status, ChipInput for typing tags."
        />
      }
      api={
        <Api
          names="Chip, ChipDropdown"
          tables={[
            {
              title: 'Chip props',
              props: [
                {
                  name: 'size',
                  type: "'lg' | 'sm'",
                  def: "'lg'",
                  desc: 'lg is 32px tall, sm is 24px.',
                },
                {
                  name: 'leadingIcon',
                  type: 'Icon',
                  desc: 'An icon before the label.',
                },
                {
                  name: 'leadingImage',
                  type: 'string',
                  desc: 'A small round picture before the label.',
                },
                {
                  name: 'caret',
                  type: 'boolean',
                  desc: 'Shows a down caret, for chips that open a menu.',
                },
                {
                  name: 'onClick',
                  type: 'function',
                  desc: 'Makes the chip a button.',
                },
                {
                  name: 'onRemove',
                  type: 'function',
                  desc: 'Shows a close icon and calls this when it is clicked.',
                },
                {
                  name: 'removeLabel',
                  type: 'string',
                  def: "'Remove'",
                  desc: 'The accessible name of the close icon.',
                },
                {
                  name: 'disabled',
                  type: 'boolean',
                  def: 'false',
                  desc: 'Stops the chip being used.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------- Badge */
export function BadgePage() {
  return (
    <ComponentPage
      slug="components/badge"
      meta={{
        names: 'Badge, IndicatorBadge',
        source: 'Badge',
        kind: 'badge',
        added: 'Badge in five colours, and IndicatorBadge for counts and dots.',
      }}
      anatomy={
        <Anatomy
          parts={[
            {
              label: 'Container.',
              desc: 'The tinted pill. Its colour shows the type.',
              x: 94,
              y: 0,
            },
            {
              label: 'Icon.',
              desc: 'Optional. Repeats the meaning so colour is not the only clue.',
              x: 18,
              y: 100,
              dir: 'down',
            },
            {
              label: 'Label.',
              desc: 'One or two words.',
              x: 62,
              y: 100,
              dir: 'down',
            },
          ]}
        >
          <Badge type="success" icon={Plus}>
            Active
          </Badge>
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Types"
            desc="Pick the colour that matches the meaning."
            code={`<Badge>Draft</Badge>
<Badge type="info">New</Badge>
<Badge type="success">Active</Badge>
<Badge type="warning">Pending</Badge>
<Badge type="error">Failed</Badge>`}
          >
            <div className="dx-row">
              <Badge>Draft</Badge>
              <Badge type="info">New</Badge>
              <Badge type="success">Active</Badge>
              <Badge type="warning">Pending</Badge>
              <Badge type="error">Failed</Badge>
            </div>
          </Example>
          <Example
            title="Indicator"
            desc="A number or a dot that sits next to something, such as a menu item."
            code={`<IndicatorBadge size="lg" count={12} />
<IndicatorBadge size="md" count={3} />
<IndicatorBadge size="sm" />`}
          >
            <div className="dx-row">
              <IndicatorBadge size="lg" count={12} />
              <IndicatorBadge size="md" count={3} />
              <IndicatorBadge size="sm" />
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a badge to label the status or category of something, such as Active, Pending or Failed. It is for reading, not for clicking."
          tips={[
            'Use the same colour for the same meaning everywhere: green for good, amber for waiting, red for a problem.',
            'Keep the text to one or two words.',
            'If people can click it, use a Chip instead.',
          ]}
          doIt={{
            title: 'match colour to meaning.',
            node: <Badge type="success">Active</Badge>,
          }}
          dont={{
            title: 'use red for something good.',
            node: <Badge type="error">Active</Badge>,
          }}
          related="Chip for things people can pick or remove."
        />
      }
      api={
        <Api
          names="Badge, IndicatorBadge"
          tables={[
            {
              title: 'Badge props',
              props: [
                {
                  name: 'type',
                  type: "'neutral' | 'info' | 'warning' | 'success' | 'error'",
                  def: "'neutral'",
                  desc: 'The colour and meaning.',
                },
                {
                  name: 'icon',
                  type: 'Icon',
                  desc: 'An icon before the text.',
                },
                { name: 'children', type: 'ReactNode', desc: 'The text.' },
              ],
            },
            {
              title: 'IndicatorBadge props',
              props: [
                {
                  name: 'size',
                  type: "'lg' | 'md' | 'sm'",
                  def: "'md'",
                  desc: 'lg and md show a number. sm is a plain dot.',
                },
                {
                  name: 'count',
                  type: 'number',
                  desc: 'The number to show. Ignored for sm.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ Avatar */
export function AvatarPage() {
  return (
    <ComponentPage
      slug="components/avatar"
      meta={{
        names: 'Avatar, LabelledAvatar, AvatarGroup',
        source: 'Avatar',
        kind: 'avatar',
        added: 'Avatar, LabelledAvatar and AvatarGroup.',
      }}
      anatomy={
        <Anatomy
          parts={[
            {
              label: 'Circle.',
              desc: 'Holds the content. Three sizes.',
              x: 92,
              y: 10,
            },
            {
              label: 'Content.',
              desc: 'A photo, else initials, else a person icon.',
              x: 50,
              y: 100,
              dir: 'down',
            },
          ]}
        >
          <Avatar name="Ada Lovelace" size="lg" />
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Photo"
            desc="Pass src. The three sizes are 48, 40 and 32 pixels."
            code={`<Avatar src="/people/aiko-tanaka.jpg" name="Aiko Tanaka" size="lg" />
<Avatar src="/people/aiko-tanaka.jpg" name="Aiko Tanaka" />
<Avatar src="/people/aiko-tanaka.jpg" name="Aiko Tanaka" size="sm" />`}
          >
            <div className="dx-row">
              <Avatar src={face('Aiko Tanaka')} name="Aiko Tanaka" size="lg" />
              <Avatar src={face('Aiko Tanaka')} name="Aiko Tanaka" />
              <Avatar src={face('Aiko Tanaka')} name="Aiko Tanaka" size="sm" />
            </div>
          </Example>
          <Example
            title="Photo backgrounds"
            desc="The Figma file has three kinds of photo: a background that fits the scene, a plain background, and no background. They are only image files, so pick one and use it for every person in a list."
            code={`<Avatar src="/people/context/kevin-liu.jpg" name="Kevin Liu" />
<Avatar src="/people/plain/kevin-liu.jpg" name="Kevin Liu" />
<Avatar src="/people/none/kevin-liu.jpg" name="Kevin Liu" />`}
          >
            <div className="dx-row" style={{ gap: 32 }}>
              {(
                [
                  ['context', 'Context'],
                  ['plain', 'Plain'],
                  ['none', 'No background'],
                ] as [Backdrop, string][]
              ).map(([k, t]) => (
                <div key={k} style={{ display: 'grid', justifyItems: 'center', gap: 8 }}>
                  <Avatar src={face('Kevin Liu', k)} name="Kevin Liu" size="lg" />
                  <span style={{ fontSize: 12 }}>{t}</span>
                </div>
              ))}
            </div>
          </Example>
          <Example
            title="Initials and icon"
            desc="Without a photo, the initials are made from the name. With no name, a person icon shows."
            code={`<Avatar name="Ada Lovelace" size="lg" />
<Avatar name="Grace Hopper" />
<Avatar initials="AT" size="sm" />
<Avatar />`}
          >
            <div className="dx-row">
              <Avatar name="Ada Lovelace" size="lg" />
              <Avatar name="Grace Hopper" />
              <Avatar initials="AT" size="sm" />
              <Avatar />
            </div>
          </Example>
          <Example
            title="With a name"
            code={`<LabelledAvatar src="/people/aiko-tanaka.jpg" name="Aiko Tanaka" secondary="aiko@example.com" />`}
          >
            <div className="dx-row">
              <LabelledAvatar
                src={face('Aiko Tanaka')}
                name="Aiko Tanaka"
                secondary="aiko.tanaka@example.com"
              />
            </div>
          </Example>
          <Example
            title="Group"
            desc="Avatars that overlap, for a team or a list of viewers."
            code={`<AvatarGroup>
  <Avatar src="/people/daniel-hayes.jpg" name="Daniel Hayes" />
  <Avatar src="/people/emily-carter.jpg" name="Emily Carter" />
  <Avatar src="/people/ethan-park.jpg" name="Ethan Park" />
</AvatarGroup>`}
          >
            <AvatarGroup>
              {PEOPLE.slice(1, 5).map((n) => (
                <Avatar key={n} src={face(n)} name={n} />
              ))}
            </AvatarGroup>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use an avatar to show who a person or account is, in lists, comments and headers."
          tips={[
            'Pass the full name so initials and the accessible name are right.',
            'Use the group for three or more people who share something, such as the members of a project.',
            'Use the same size for every avatar in one list.',
          ]}
          doIt={{
            title: 'give the name so initials are correct.',
            node: <Avatar name="Ada Lovelace" />,
          }}
          dont={{
            title: 'leave it empty when you know the person.',
            node: <Avatar />,
          }}
          related="LabelledAvatar for a name beside the picture."
        />
      }
      api={
        <Api
          names="Avatar, LabelledAvatar, AvatarGroup"
          tables={[
            {
              title: 'Avatar props',
              props: [
                {
                  name: 'src',
                  type: 'string',
                  desc: 'Photo address. If set, the photo is shown.',
                },
                {
                  name: 'name',
                  type: 'string',
                  desc: 'The person’s name. Used for the alt text and to make initials.',
                },
                {
                  name: 'initials',
                  type: 'string',
                  desc: 'Initials to show when there is no photo, for example "AB".',
                },
                {
                  name: 'icon',
                  type: 'Icon',
                  desc: 'Icon for when there is no photo and no initials.',
                },
                {
                  name: 'size',
                  type: "'lg' | 'md' | 'sm'",
                  def: "'md'",
                  desc: 'lg is 48px, md is 40px, sm is 32px.',
                },
              ],
            },
            {
              title: 'LabelledAvatar props',
              props: [
                {
                  name: 'secondary',
                  type: 'ReactNode',
                  desc: 'A second line, usually an email. All Avatar props also work.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ---------------------------------------------------------------- TextArea */
export function TextAreaPage() {
  return (
    <ComponentPage
      slug="components/text-area"
      meta={{
        names: 'TextArea',
        source: 'TextField',
        kind: 'textarea',
        added: 'Text area, with label, supporting text, error and required.',
      }}
      anatomy={
        <Anatomy
          wide
          parts={[
            { label: 'Label.', desc: 'Says what to write.', x: 8, y: 0 },
            {
              label: 'Box.',
              desc: 'Where people type. It grows by dragging the corner.',
              x: 50,
              y: 45,
              dir: 'down',
            },
            {
              label: 'Supporting text.',
              desc: 'Optional help or the error message.',
              x: 14,
              y: 100,
              dir: 'down',
            },
          ]}
        >
          <TextArea label="Notes" supportingText="Visible to your team." rows={3} />
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="With help"
            center={false}
            code={`<TextArea label="Notes" supportingText="Visible to your team." rows={4} />`}
          >
            <div className="dx-stack">
              <TextArea label="Notes" supportingText="Visible to your team." rows={4} />
            </div>
          </Example>
          <Example
            title="Error"
            center={false}
            code={`<TextArea label="Notes" error supportingText="Write at least one line." />`}
          >
            <div className="dx-stack">
              <TextArea label="Notes" error supportingText="Write at least one line." rows={3} />
            </div>
          </Example>
          <Example
            title="Required, typed and disabled"
            center={false}
            code={`<TextArea label="Notes" required rows={3} />
<TextArea label="Notes" defaultValue="Sent to the design team." rows={3} />
<TextArea label="Notes" disabled rows={3} />`}
          >
            <div className="dx-stack">
              <TextArea label="Notes" required placeholder="Write a note" rows={3} />
              <TextArea label="Notes" defaultValue="Sent to the design team." rows={3} />
              <TextArea label="Notes" placeholder="Write a note" disabled rows={3} />
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a text area when the answer can be more than one line, such as a comment, a note or a description. For a short answer, use a Text field."
          tips={[
            'Always show a label. A placeholder alone disappears when typing starts.',
            'Say how long the answer can be in the supporting text, if there is a limit.',
            'Explain errors in words and say how to fix them.',
          ]}
          doIt={{
            title: 'label the box and explain the limit.',
            node: <TextArea label="Bio" supportingText="Up to 200 characters." rows={2} />,
          }}
          dont={{
            title: 'rely on a placeholder as the label.',
            node: <TextArea aria-label="Bio" placeholder="Bio" rows={2} />,
          }}
          related="Text field for short answers."
        />
      }
      api={
        <Api
          names="TextArea"
          tables={[
            {
              title: 'TextArea props',
              props: [
                {
                  name: 'label',
                  type: 'ReactNode',
                  desc: 'The text above the box.',
                },
                {
                  name: 'required',
                  type: 'boolean',
                  desc: 'Marks the field as required.',
                },
                {
                  name: 'labelInfo',
                  type: 'ReactNode',
                  desc: 'A small info message next to the label.',
                },
                {
                  name: 'supportingText',
                  type: 'ReactNode',
                  desc: 'Help text under the box. Shown in red when there is an error.',
                },
                {
                  name: 'error',
                  type: 'boolean',
                  def: 'false',
                  desc: 'Shows the error look.',
                },
                {
                  name: 'rows',
                  type: 'number',
                  desc: 'How many lines tall the box starts. All normal textarea attributes also work.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ---------------------------------------------------------------- ChipInput */
export function ChipInputPage() {
  const [a, setA] = useState<string[]>(['Design', 'Code']);
  return (
    <ComponentPage
      slug="components/chip-input"
      meta={{
        names: 'ChipInput',
        source: 'TextField',
        kind: 'chipinput',
        added: 'Chip input, which turns typed words into chips.',
      }}
      anatomy={
        <Anatomy
          wide
          parts={[
            {
              label: 'Label.',
              desc: 'Says what the tags are for.',
              x: 8,
              y: 0,
            },
            {
              label: 'Chips.',
              desc: 'The words already added. Each can be removed.',
              x: 22,
              y: 50,
              dir: 'down',
            },
            {
              label: 'Typing area.',
              desc: 'Enter or a comma turns the text into a chip.',
              x: 80,
              y: 50,
              dir: 'down',
            },
          ]}
        >
          <ChipInput label="Tags" value={['Design', 'Code']} onChange={noop} />
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Default"
            center={false}
            code={`const [tags, setTags] = useState(['Design', 'Code']);

<ChipInput label="Tags" value={tags} onChange={setTags} />`}
          >
            <div className="dx-stack">
              <ChipInput label="Tags" value={a} onChange={setA} />
            </div>
          </Example>
          <Example
            title="Error and disabled"
            center={false}
            code={`<ChipInput label="Tags" value={[]} onChange={setTags} error supportingText="Add at least one tag." />
<ChipInput label="Tags" value={['Design']} onChange={setTags} disabled />`}
          >
            <div className="dx-stack">
              <ChipInput
                label="Tags"
                value={[]}
                onChange={noop}
                error
                supportingText="Add at least one tag."
              />
              <ChipInput label="Tags" value={['Design']} onChange={noop} disabled />
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a chip input when people add several short words, such as tags, email addresses or keywords."
          tips={[
            'Tell people how to add: Enter or a comma.',
            'Use it for short values. For long text, use a Text area.',
            'Backspace removes the last chip, so mention it if people may be surprised.',
          ]}
          doIt={{
            title: 'tell people how to add a chip.',
            node: (
              <ChipInput
                label="Tags"
                value={['Design']}
                onChange={noop}
                supportingText="Press Enter or comma."
              />
            ),
          }}
          dont={{
            title: 'use it for one long answer.',
            node: <ChipInput label="Bio" value={[]} onChange={noop} />,
          }}
          related="Multi select when people pick from a fixed list."
        />
      }
      api={
        <Api
          names="ChipInput"
          tables={[
            {
              title: 'ChipInput props',
              props: [
                {
                  name: 'value',
                  type: 'string[]',
                  desc: 'The chips now in the field.',
                },
                {
                  name: 'onChange',
                  type: '(value: string[]) => void',
                  desc: 'Called when a chip is added or removed.',
                },
                {
                  name: 'label',
                  type: 'ReactNode',
                  desc: 'The text above the field.',
                },
                {
                  name: 'placeholder',
                  type: 'string',
                  desc: 'Hint text shown while the field is empty.',
                },
                {
                  name: 'multiline',
                  type: 'boolean',
                  desc: 'A taller field, like the Text area.',
                },
                {
                  name: 'supportingText',
                  type: 'ReactNode',
                  desc: 'Help text under the field.',
                },
                {
                  name: 'error',
                  type: 'boolean',
                  def: 'false',
                  desc: 'Shows the error look.',
                },
                {
                  name: 'disabled',
                  type: 'boolean',
                  def: 'false',
                  desc: 'Stops the field being used.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------- SearchField */
export function SearchFieldPage() {
  const [q, setQ] = useState('');
  const [q2, setQ2] = useState('');
  return (
    <ComponentPage
      slug="components/search-field"
      meta={{
        names: 'SearchField',
        source: 'SearchField',
        kind: 'search',
        added: 'Search field, in two sizes, with an optional Search button.',
      }}
      anatomy={
        <Anatomy
          wide
          parts={[
            {
              label: 'Search icon.',
              desc: 'Shows what the field is for.',
              x: 6,
              y: 50,
              dir: 'down',
            },
            {
              label: 'Field.',
              desc: 'Where people type. A clear icon appears once there is text.',
              x: 50,
              y: 0,
            },
            {
              label: 'Search button.',
              desc: 'Optional. Runs the search.',
              x: 92,
              y: 50,
              dir: 'down',
            },
          ]}
        >
          <SearchField value="" onChange={noop} withButton placeholder="Search" />
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Default"
            center={false}
            code={`const [query, setQuery] = useState('');

<SearchField value={query} onChange={setQuery} placeholder="Search" />`}
          >
            <div className="dx-stack">
              <SearchField value={q} onChange={setQ} placeholder="Search" />
            </div>
          </Example>
          <Example
            title="With a button, small"
            center={false}
            code={`<SearchField size="sm" withButton onSearch={(q) => run(q)} value={query} onChange={setQuery} />`}
          >
            <div className="dx-stack">
              <SearchField
                size="sm"
                withButton
                onSearch={noop}
                value={q2}
                onChange={setQ2}
                placeholder="Search"
              />
            </div>
          </Example>
          <Example
            title="Sizes and disabled"
            center={false}
            code={`<SearchField size="lg" value={query} onChange={setQuery} />
<SearchField size="sm" value={query} onChange={setQuery} />
<SearchField disabled value="" onChange={() => {}} />`}
          >
            <div className="dx-stack">
              <SearchField size="lg" value="Design" onChange={noop} />
              <SearchField size="sm" value="" onChange={noop} placeholder="Search" />
              <SearchField value="" onChange={noop} disabled placeholder="Search" />
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a search field to let people find something in a list or a page. For a search with a choice of what to search in, use Advanced search."
          tips={[
            'Search as people type for short lists. Use the Search button for long or slow lists.',
            'Show a clear message when nothing matches, with noResultsMessage.',
            'There is no visible label, so give it an accessible name with label.',
          ]}
          doIt={{
            title: 'say what to do when nothing matches.',
            node: (
              <SearchField value="zzz" onChange={noop} noResultsMessage="No people match “zzz”." />
            ),
          }}
          dont={{
            title: 'leave people with an empty list.',
            node: <SearchField value="zzz" onChange={noop} />,
          }}
          related="Advanced search for a search with categories."
        />
      }
      api={
        <Api
          names="SearchField"
          tables={[
            {
              title: 'SearchField props',
              props: [
                {
                  name: 'value',
                  type: 'string',
                  desc: 'The text in the field.',
                },
                {
                  name: 'onChange',
                  type: '(value: string) => void',
                  desc: 'Called as the text changes.',
                },
                {
                  name: 'size',
                  type: "'lg' | 'sm'",
                  def: "'lg'",
                  desc: 'lg is 48px tall, sm is 32px.',
                },
                {
                  name: 'withButton',
                  type: 'boolean',
                  desc: 'Shows a Search button at the end.',
                },
                {
                  name: 'onSearch',
                  type: '(value: string) => void',
                  desc: 'Called on Enter or when the button is clicked.',
                },
                {
                  name: 'label',
                  type: 'string',
                  def: "'Search'",
                  desc: 'The accessible name of the field.',
                },
                {
                  name: 'noResultsMessage',
                  type: 'string',
                  desc: 'A message under the field for when nothing matched.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ----------------------------------------------------------- NumberStepper */
export function StepperPage() {
  const [n, setN] = useState(3);
  return (
    <ComponentPage
      slug="components/number-stepper"
      meta={{
        names: 'NumberStepper',
        source: 'NumberStepper',
        kind: 'stepper',
        added: 'Number stepper, with min, max and step.',
      }}
      anatomy={
        <Anatomy
          parts={[
            { label: 'Label.', desc: 'Says what the number is.', x: 12, y: 0 },
            {
              label: 'Minus button.',
              desc: 'Lowers the number by the step.',
              x: 10,
              y: 100,
              dir: 'down',
            },
            {
              label: 'Number.',
              desc: 'The value. People can also type it.',
              x: 50,
              y: 100,
              dir: 'down',
            },
            {
              label: 'Plus button.',
              desc: 'Raises the number by the step.',
              x: 90,
              y: 100,
              dir: 'down',
            },
          ]}
        >
          <NumberStepper label="Seats" value={3} onChange={noop} />
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Min, max and step"
            code={`const [seats, setSeats] = useState(3);

<NumberStepper label="Seats" value={seats} onChange={setSeats} min={0} max={20} />`}
          >
            <NumberStepper label="Seats" value={n} onChange={setN} min={0} max={20} />
          </Example>
          <Example
            title="Supporting text, error and disabled"
            code={`<NumberStepper label="Seats" value={3} onChange={setSeats} supportingText="Up to 20 seats." />
<NumberStepper label="Seats" value={0} onChange={setSeats} error supportingText="Choose at least 1." />
<NumberStepper label="Seats" value={3} onChange={setSeats} disabled />`}
          >
            <div className="dx-row">
              <NumberStepper
                label="Seats"
                value={3}
                onChange={noop}
                supportingText="Up to 20 seats."
              />
              <NumberStepper
                label="Seats"
                value={0}
                onChange={noop}
                error
                supportingText="Choose at least 1."
              />
              <NumberStepper label="Seats" value={3} onChange={noop} disabled />
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a number stepper for a small number that people raise or lower, such as seats, quantity or guests."
          tips={[
            'Set min and max so people cannot enter a number that makes no sense.',
            'For a big range, such as a year or a price, use a Text field instead.',
            'Use step when a bigger change is normal, for example 5.',
          ]}
          doIt={{
            title: 'set sensible limits.',
            node: <NumberStepper label="Guests" value={2} onChange={noop} min={1} max={10} />,
          }}
          dont={{
            title: 'use it for large numbers.',
            node: <NumberStepper label="Salary" value={50000} onChange={noop} />,
          }}
          related="Text field for typing any other value."
        />
      }
      api={
        <Api
          names="NumberStepper"
          tables={[
            {
              title: 'NumberStepper props',
              props: [
                { name: 'value', type: 'number', desc: 'The current number.' },
                {
                  name: 'onChange',
                  type: '(value: number) => void',
                  desc: 'Called when the number changes.',
                },
                {
                  name: 'label',
                  type: 'ReactNode',
                  desc: 'The text above the stepper.',
                },
                {
                  name: 'min',
                  type: 'number',
                  desc: 'The lowest number allowed.',
                },
                {
                  name: 'max',
                  type: 'number',
                  desc: 'The highest number allowed.',
                },
                {
                  name: 'step',
                  type: 'number',
                  def: '1',
                  desc: 'How much the buttons change the number.',
                },
                {
                  name: 'supportingText',
                  type: 'ReactNode',
                  desc: 'Help text under the stepper.',
                },
                {
                  name: 'error',
                  type: 'boolean',
                  def: 'false',
                  desc: 'Shows the error look.',
                },
                {
                  name: 'disabled',
                  type: 'boolean',
                  def: 'false',
                  desc: 'Stops the stepper being used.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ Select */
const SEL_PROPS = [
  {
    name: 'options',
    type: 'SelectOption[]',
    desc: 'The choices. Each has a value and a label. Add options inside an option for a nested menu.',
  },
  { name: 'label', type: 'ReactNode', desc: 'The text above the field.' },
  { name: 'required', type: 'boolean', desc: 'Marks the field as required.' },
  {
    name: 'placeholder',
    type: 'string',
    desc: 'Hint text shown before a choice is made.',
  },
  {
    name: 'noResultsText',
    type: 'string',
    def: "'No results found'",
    desc: 'Shown when typing matches nothing.',
  },
  {
    name: 'supportingText',
    type: 'ReactNode',
    desc: 'Help text under the field.',
  },
  {
    name: 'error',
    type: 'boolean',
    def: 'false',
    desc: 'Shows the error look.',
  },
  {
    name: 'disabled',
    type: 'boolean',
    def: 'false',
    desc: 'Stops the field being used.',
  },
];
export function SelectPage() {
  const [v, setV] = useState<string | null>('build');
  const [c, setC] = useState<string | null>(null);
  return (
    <ComponentPage
      slug="components/select"
      meta={{
        names: 'Select',
        source: 'Dropdown',
        kind: 'select',
        added: 'Select, with typing to filter, nested options and leading pictures.',
      }}
      anatomy={
        <Anatomy
          wide
          parts={[
            { label: 'Label.', desc: 'Says what to choose.', x: 8, y: 0, at: 'label' },
            {
              label: 'Field.',
              desc: 'Shows the chosen option. People can type to filter.',
              x: 50,
              y: 100,
              dir: 'down',
              at: "[class*='Dropdown-module__search']",
              base: "[class*='Field-module__box']",
            },
            {
              label: 'Caret.',
              desc: 'Opens the list.',
              x: 94,
              y: 100,
              dir: 'down',
              at: "[class*='Dropdown-module__caret']",
              base: "[class*='Field-module__box']",
            },
          ]}
        >
          <Select label="Team" options={OPTS} value="build" onChange={noop} />
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Default"
            center={false}
            code={`const [team, setTeam] = useState<string | null>('build');

<Select label="Team" options={options} value={team} onChange={setTeam} />`}
          >
            <div className="dx-stack">
              <Select label="Team" options={OPTS} value={v} onChange={setV} />
            </div>
          </Example>
          <Example
            title="Nested options"
            desc="An option can hold sub options. It then opens a second list."
            center={false}
            code={`const options = [
  { value: 'design', label: 'Design', options: [
    { value: 'ux', label: 'UX' },
    { value: 'brand', label: 'Brand' },
  ] },
  { value: 'build', label: 'Build' },
];`}
          >
            <div className="dx-stack">
              <Select
                label="Area"
                placeholder="Choose an area"
                options={[
                  {
                    value: 'design',
                    label: 'Design',
                    options: [
                      { value: 'ux', label: 'UX' },
                      { value: 'brand', label: 'Brand' },
                    ],
                  },
                  { value: 'build', label: 'Build' },
                ]}
                value={c}
                onChange={setC}
              />
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a single select when people choose one option from a list of about five to fifty. For fewer than five, radios are easier. For choosing several, use Multi select."
          tips={[
            'Put the most likely option first, or sort the list alphabetically.',
            'Use a placeholder such as “Choose a team”, not a real option.',
            'Keep option labels short so they fit.',
          ]}
          doIt={{
            title: 'use radios for two or three choices.',
            node: (
              <RadioGroup label="Plan" value="a" onChange={noop}>
                <Radio value="a" label="Free" />
                <Radio value="b" label="Team" />
              </RadioGroup>
            ),
          }}
          dont={{
            title: 'hide two choices in a dropdown.',
            node: (
              <Select
                label="Plan"
                options={[
                  { value: 'a', label: 'Free' },
                  { value: 'b', label: 'Team' },
                ]}
                value={null}
                onChange={noop}
              />
            ),
          }}
          related="Multi select for several choices, Radio for a few."
        />
      }
      api={
        <Api
          names="Select"
          tables={[
            {
              title: 'Select props',
              props: [
                {
                  name: 'value',
                  type: 'string | null',
                  desc: 'The chosen option’s value.',
                },
                {
                  name: 'onChange',
                  type: '(value: string) => void',
                  desc: 'Called when an option is chosen.',
                },
                ...SEL_PROPS,
              ],
            },
            {
              title: 'SelectOption',
              props: [
                {
                  name: 'value',
                  type: 'string',
                  desc: 'What your code receives.',
                },
                { name: 'label', type: 'string', desc: 'What people read.' },
                {
                  name: 'leading',
                  type: 'ReactNode',
                  desc: 'A small picture before the label, such as a flag.',
                },
                {
                  name: 'disabled',
                  type: 'boolean',
                  desc: 'Stops the option being chosen.',
                },
                {
                  name: 'options',
                  type: 'SelectOption[]',
                  desc: 'Sub options, which make a nested list.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------- MultiSelect */
export function MultiSelectPage() {
  const [v, setV] = useState<string[]>(['design', 'ship']);
  return (
    <ComponentPage
      slug="components/multi-select"
      meta={{
        names: 'MultiSelect',
        source: 'Dropdown',
        kind: 'multiselect',
        added: 'Multi select, where picked options show as chips.',
      }}
      anatomy={
        <Anatomy
          wide
          parts={[
            { label: 'Label.', desc: 'Says what to choose.', x: 8, y: 0, at: 'label' },
            {
              label: 'Chosen chips.',
              desc: 'Each can be removed.',
              x: 25,
              y: 100,
              dir: 'down',
              at: "[class*='Chip-module__root']",
              base: "[class*='Field-module__box']",
            },
            {
              label: 'Caret.',
              desc: 'Opens the list.',
              x: 94,
              y: 100,
              dir: 'down',
              at: "[class*='Dropdown-module__caret']",
              base: "[class*='Field-module__box']",
            },
          ]}
        >
          <MultiSelect label="Teams" options={OPTS} value={['design', 'ship']} onChange={noop} />
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Default"
            center={false}
            code={`const [teams, setTeams] = useState<string[]>(['design']);

<MultiSelect label="Teams" options={options} value={teams} onChange={setTeams} />`}
          >
            <div className="dx-stack">
              <MultiSelect label="Teams" options={OPTS} value={v} onChange={setV} />
            </div>
          </Example>
          <Example
            title="Error and disabled"
            center={false}
            code={`<MultiSelect label="Teams" options={options} value={[]} onChange={setTeams} error supportingText="Choose a team." />
<MultiSelect label="Teams" options={options} value={['design']} onChange={setTeams} disabled />`}
          >
            <div className="dx-stack">
              <MultiSelect
                label="Teams"
                options={OPTS}
                value={[]}
                onChange={noop}
                error
                supportingText="Choose a team."
              />
              <MultiSelect
                label="Teams"
                options={OPTS}
                value={['design']}
                onChange={noop}
                disabled
              />
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a multi select when people pick several options from a list that is too long for checkboxes."
          tips={[
            'For five options or fewer, a group of checkboxes is easier to scan.',
            'Chips show what is chosen, so keep option labels short.',
            'Say if there is a limit on how many can be chosen.',
          ]}
          doIt={{
            title: 'show choices as chips so they are easy to remove.',
            node: <MultiSelect label="Teams" options={OPTS} value={['design']} onChange={noop} />,
          }}
          dont={{
            title: 'use it for a yes or no choice.',
            node: (
              <MultiSelect
                label="Subscribe"
                options={[{ value: 'y', label: 'Yes' }]}
                value={[]}
                onChange={noop}
              />
            ),
          }}
          related="Checkbox for a short list, Select for one choice."
        />
      }
      api={
        <Api
          names="MultiSelect"
          tables={[
            {
              title: 'MultiSelect props',
              props: [
                {
                  name: 'value',
                  type: 'string[]',
                  desc: 'The chosen options’ values.',
                },
                {
                  name: 'onChange',
                  type: '(value: string[]) => void',
                  desc: 'Called when the choice changes.',
                },
                ...SEL_PROPS,
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------- Radio */
export function RadioPage() {
  const [v, setV] = useState('team');
  return (
    <ComponentPage
      slug="components/radio"
      meta={{
        names: 'Radio, RadioGroup',
        source: 'Radio',
        kind: 'radio',
        added: 'Radio and RadioGroup, vertical or in a row.',
      }}
      anatomy={
        <Anatomy
          parts={[
            {
              label: 'Group label.',
              desc: 'Says what the question is.',
              x: 8,
              y: 0,
            },
            {
              label: 'Radio circle.',
              desc: 'Filled for the chosen option.',
              x: 8,
              y: 50,
              dir: 'down',
            },
            {
              label: 'Option label.',
              desc: 'Says what the option is.',
              x: 40,
              y: 100,
              dir: 'down',
            },
          ]}
        >
          <RadioGroup label="Plan" value="team" onChange={noop} vertical>
            <Radio value="free" label="Free" />
            <Radio value="team" label="Team" />
          </RadioGroup>
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Vertical"
            code={`const [plan, setPlan] = useState('team');

<RadioGroup label="Plan" value={plan} onChange={setPlan} vertical>
  <Radio value="free" label="Free" supportingText="For one person." />
  <Radio value="team" label="Team" supportingText="Up to 10 people." />
</RadioGroup>`}
          >
            <RadioGroup label="Plan" value={v} onChange={setV} vertical>
              <Radio value="free" label="Free" supportingText="For one person." />
              <Radio value="team" label="Team" supportingText="Up to 10 people." />
            </RadioGroup>
          </Example>
          <Example
            title="In a row"
            code={`<RadioGroup label="Size" value={size} onChange={setSize}>
  <Radio value="s" label="S" />
  <Radio value="m" label="M" />
  <Radio value="l" label="L" />
</RadioGroup>`}
          >
            <RadioGroup label="Size" value="m" onChange={noop}>
              <Radio value="s" label="S" />
              <Radio value="m" label="M" />
              <Radio value="l" label="L" />
            </RadioGroup>
          </Example>
          <Example
            title="Required, error and disabled"
            code={`<RadioGroup label="Plan" required value={plan} onChange={setPlan} error supportingText="Choose a plan.">
  <Radio value="free" label="Free" />
  <Radio value="team" label="Team" />
</RadioGroup>

<RadioGroup label="Plan" value="team" onChange={setPlan} disabled>
  <Radio value="free" label="Free" />
  <Radio value="team" label="Team" />
</RadioGroup>`}
          >
            <div className="dx-stack">
              <RadioGroup
                label="Plan"
                required
                value=""
                onChange={noop}
                error
                supportingText="Choose a plan."
              >
                <Radio value="free" label="Free" />
                <Radio value="team" label="Team" />
              </RadioGroup>
              <RadioGroup label="Plan" value="team" onChange={noop} disabled>
                <Radio value="free" label="Free" />
                <Radio value="team" label="Team" />
              </RadioGroup>
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use radios when people must choose exactly one option from a short list, and seeing all the options helps them decide."
          tips={[
            'Use two to five options. For more, use a Select.',
            'Pick a sensible default when one option is clearly the most likely.',
            'Keep every option label parallel in wording.',
          ]}
          doIt={{
            title: 'show all the options at once.',
            node: (
              <RadioGroup label="Plan" value="a" onChange={noop}>
                <Radio value="a" label="Free" />
                <Radio value="b" label="Team" />
              </RadioGroup>
            ),
          }}
          dont={{
            title: 'use radios when people can pick several.',
            node: (
              <RadioGroup label="Notify me by" value="a" onChange={noop}>
                <Radio value="a" label="Email" />
                <Radio value="b" label="Text" />
              </RadioGroup>
            ),
          }}
          related="Checkbox for several choices, Select for a long list."
        />
      }
      api={
        <Api
          names="Radio, RadioGroup"
          tables={[
            {
              title: 'RadioGroup props',
              props: [
                {
                  name: 'label',
                  type: 'ReactNode',
                  desc: 'The title of the group. Required.',
                },
                {
                  name: 'value',
                  type: 'string',
                  desc: 'The chosen option’s value.',
                },
                {
                  name: 'onChange',
                  type: '(value: string) => void',
                  desc: 'Called when a different option is chosen.',
                },
                {
                  name: 'name',
                  type: 'string',
                  desc: 'The shared name of the radios.',
                },
                {
                  name: 'vertical',
                  type: 'boolean',
                  desc: 'Stacks the options instead of putting them in a row.',
                },
                {
                  name: 'required',
                  type: 'boolean',
                  desc: 'Marks the group as required.',
                },
                {
                  name: 'supportingText',
                  type: 'ReactNode',
                  desc: 'Help text under the group.',
                },
                {
                  name: 'error',
                  type: 'boolean',
                  def: 'false',
                  desc: 'Shows the error look.',
                },
                {
                  name: 'disabled',
                  type: 'boolean',
                  def: 'false',
                  desc: 'Stops every option being used.',
                },
              ],
            },
            {
              title: 'Radio props',
              props: [
                {
                  name: 'value',
                  type: 'string',
                  desc: 'The value this option stands for. Required.',
                },
                { name: 'label', type: 'ReactNode', desc: 'The option text.' },
                {
                  name: 'labelIcon',
                  type: 'Icon',
                  desc: 'A small icon after the label.',
                },
                {
                  name: 'supportingText',
                  type: 'ReactNode',
                  desc: 'Smaller text under the label.',
                },
                {
                  name: 'error',
                  type: 'boolean',
                  desc: 'Shows the error look.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ----------------------------------------------------------- ButtonDropdown */
export function ButtonDropdownPage() {
  return (
    <ComponentPage
      slug="components/button-dropdown"
      meta={{
        names: 'ButtonDropdown',
        source: 'Dropdown',
        kind: 'buttondropdown',
        added: 'Button dropdown, a button that opens a menu.',
      }}
      anatomy={
        <Anatomy
          parts={[
            {
              label: 'Button.',
              desc: 'Looks like any Pixxels button, in any variant.',
              x: 40,
              y: 0,
            },
            {
              label: 'Caret.',
              desc: 'Shows that a menu opens.',
              x: 90,
              y: 100,
              dir: 'down',
            },
          ]}
        >
          <ButtonDropdown variant="outline" items={ITEMS} onSelect={noop}>
            Actions
          </ButtonDropdown>
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Default"
            code={`<ButtonDropdown variant="outline" items={items} onSelect={(value) => run(value)}>
  Actions
</ButtonDropdown>`}
          >
            <div style={{ minHeight: 170 }}>
              <ButtonDropdown variant="outline" items={ITEMS} onSelect={noop}>
                Actions
              </ButtonDropdown>
            </div>
          </Example>
          <Example
            title="Sizes and disabled"
            code={`<ButtonDropdown size="lg" items={items} onSelect={run}>Actions</ButtonDropdown>
<ButtonDropdown size="md" items={items} onSelect={run}>Actions</ButtonDropdown>
<ButtonDropdown size="sm" items={items} onSelect={run}>Actions</ButtonDropdown>
<ButtonDropdown disabled items={items} onSelect={run}>Actions</ButtonDropdown>`}
          >
            <div className="dx-row">
              <ButtonDropdown size="lg" items={ITEMS} onSelect={noop}>
                Actions
              </ButtonDropdown>
              <ButtonDropdown size="md" items={ITEMS} onSelect={noop}>
                Actions
              </ButtonDropdown>
              <ButtonDropdown size="sm" items={ITEMS} onSelect={noop}>
                Actions
              </ButtonDropdown>
              <ButtonDropdown disabled items={ITEMS} onSelect={noop}>
                Actions
              </ButtonDropdown>
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a button dropdown to group several related actions behind one button, such as Edit, Duplicate and Archive."
          tips={[
            'Use it when there are three or more related actions and the page is short of room.',
            'Put the most common action first.',
            'If one action is far more likely, show it as its own button.',
          ]}
          doIt={{
            title: 'group related actions.',
            node: <Button variant="outline">Actions</Button>,
          }}
          dont={{
            title: 'hide the one main action in a menu.',
            node: <Button variant="outline">Save…</Button>,
          }}
          related="Button for a single action."
        />
      }
      api={
        <Api
          names="ButtonDropdown, ChipDropdown"
          tables={[
            {
              title: 'ButtonDropdown props',
              props: [
                {
                  name: 'items',
                  type: 'MenuItem[]',
                  desc: 'The choices. Each has a value and a label.',
                },
                {
                  name: 'onSelect',
                  type: '(value: string) => void',
                  desc: 'Called with the chosen item’s value.',
                },
                {
                  name: 'menuLabel',
                  type: 'string',
                  desc: 'The accessible name of the menu. Defaults to the button text.',
                },
                {
                  name: 'variant',
                  type: "'filled' | 'tonal' | 'outline' | 'text'",
                  def: "'filled'",
                  desc: 'The button style. All Button props except rightIcon also work.',
                },
                {
                  name: 'size',
                  type: "'lg' | 'md' | 'sm'",
                  def: "'md'",
                  desc: 'The button size.',
                },
              ],
            },
            {
              title: 'MenuItem',
              props: [
                {
                  name: 'value',
                  type: 'string',
                  desc: 'What your code receives.',
                },
                { name: 'label', type: 'string', desc: 'What people read.' },
                {
                  name: 'leading',
                  type: 'ReactNode',
                  desc: 'A small icon or picture before the label.',
                },
                {
                  name: 'disabled',
                  type: 'boolean',
                  desc: 'Stops the item being chosen.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}
