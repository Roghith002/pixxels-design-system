'use client';
import { useState, type ReactNode } from 'react';
import { Anatomy, Example } from '../parts';
import { PEOPLE, face } from '../media';
import {
  Button,
  CheckboxDropdown,
  ChipDropdown,
  ColumnVisibility,
  COUNTRIES,
  CountrySelect,
  PhoneInput,
  SearchField,
  Select,
  TableImage,
  TableToolbar,
  Toggle,
} from '../../ui';
import { FunnelSimple, Plus, Trash, Export } from '../../icons';
import { ComponentPage } from './components';
import { Api, DocUsage } from './cm-shared';

const noop = () => {};

/** One labelled row of a state table, like the rows in the Figma frames (Default, Selected, Error and so on). */
const FIELD_W = { width: '100%', maxWidth: 360 };

/** One card for each state, the same way every other component page shows its states. */
function StateCards({
  rows,
  codes,
  wide,
}: {
  rows: { label: string; desc?: string; node: ReactNode; room?: number; end?: boolean }[];
  codes: Record<string, string>;
  wide?: boolean;
}) {
  return (
    <>
      {rows.map((r) => (
        <Example key={r.label} title={r.label} desc={r.desc} center={false} code={codes[r.label]}>
          <div
            style={{
              minHeight: r.room,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: r.end ? 'flex-end' : 'flex-start',
            }}
          >
            <div style={wide ? { width: '100%' } : FIELD_W}>{r.node}</div>
          </div>
        </Example>
      ))}
    </>
  );
}

const FIVE = ['IN', 'NZ', 'LK', 'SE', 'LR'].map((c) => COUNTRIES.find((x) => x.code === c)!);

/* ------------------------------------------------------------- Nested select */
const NESTED = [
  {
    value: 'design',
    label: 'Design',
    options: [
      { value: 'ux', label: 'UX' },
      { value: 'brand', label: 'Brand' },
      { value: 'motion', label: 'Motion' },
    ],
  },
  {
    value: 'build',
    label: 'Build',
    options: [
      { value: 'web', label: 'Web' },
      { value: 'mobile', label: 'Mobile' },
    ],
  },
  { value: 'ship', label: 'Ship' },
];
export function NestedSelectPage() {
  const [v, setV] = useState<string | null>(null);
  return (
    <ComponentPage
      slug="components/nested-select"
      meta={{
        names: 'Select',
        source: 'Dropdown',
        kind: 'nested',
        added: 'Nested select: a select whose options open sub options.',
      }}
      anatomy={
        <Anatomy
          wide
          parts={[
            { label: 'Label.', desc: 'Says what to choose.', x: 8, y: 0, at: 'label' },
            {
              label: 'Value.',
              desc: 'The chosen option.',
              x: 20,
              y: 100,
              dir: 'down',
              at: "[class*='Dropdown-module__search']",
              base: "[class*='Field-module__box']",
            },
            {
              label: 'Caret.',
              desc: 'Opens the list. Options with sub options have their own.',
              x: 94,
              y: 100,
              dir: 'down',
              at: "[class*='Dropdown-module__caret']",
              base: "[class*='Field-module__box']",
            },
          ]}
        >
          <div style={FIELD_W}>
            <Select label="Area" options={NESTED} value="ux" onChange={noop} />
          </div>
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Default"
            desc="An option with sub options shows a caret. Press the caret to open or close its list. Typing searches every level."
            center={false}
            code={`const options = [
  { value: 'design', label: 'Design', options: [
    { value: 'ux', label: 'UX' },
    { value: 'brand', label: 'Brand' },
  ] },
  { value: 'ship', label: 'Ship' },
];

<Select label="Area" options={options} value={area} onChange={setArea} />`}
          >
            <div style={FIELD_W}>
              <Select label="Area" options={NESTED} value={v} onChange={setV} />
            </div>
          </Example>
          <Example
            title="Open"
            desc="With the lists open. Sub options sit one step in."
            center={false}
            code={`<Select label="Area" options={options} value="ux" onChange={setArea} defaultOpen />`}
          >
            <div style={{ ...FIELD_W, minHeight: 320 }}>
              <Select label="Area" options={NESTED} value="ux" onChange={noop} defaultOpen />
            </div>
          </Example>
          <Example
            title="Dropdown up"
            desc='Near the bottom of the screen, open the list upward with placement="up".'
            center={false}
            code={`<Select label="Area" options={options} value={area} onChange={setArea} placement="up" />`}
          >
            <div
              style={{
                minHeight: 320,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'flex-end',
              }}
            >
              <div style={FIELD_W}>
                <Select
                  label="Area"
                  options={NESTED}
                  value="ux"
                  onChange={noop}
                  defaultOpen
                  placement="up"
                />
              </div>
            </div>
          </Example>
          <Example
            title="Error"
            desc="Add error and supporting text to say what went wrong."
            center={false}
            code={`<Select label="Area" options={options} value={area} onChange={setArea} error supportingText="Choose an area." />`}
          >
            <div style={FIELD_W}>
              <Select
                label="Area"
                options={NESTED}
                value={null}
                onChange={noop}
                error
                supportingText="Choose an area."
              />
            </div>
          </Example>
          <Example
            title="Disabled"
            desc="Stops all input."
            center={false}
            code={`<Select label="Area" options={options} value={area} onChange={setArea} disabled />`}
          >
            <div style={FIELD_W}>
              <Select label="Area" options={NESTED} value="ux" onChange={noop} disabled />
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a nested select when options belong to a few clear groups, such as teams and the projects inside them, and the list is too long to scan flat."
          tips={[
            'Go no deeper than two levels. Deeper lists are hard to use.',
            'Make a parent option choosable only if it means something by itself.',
            'Keep group names short and different from each other.',
          ]}
          doIt={{
            title: 'group by something people already know.',
            node: <Select label="Team" options={NESTED} value={null} onChange={noop} />,
          }}
          dont={{
            title: 'nest a list of five options.',
            node: (
              <Select
                label="Plan"
                options={[
                  { value: 'a', label: 'Free', options: [{ value: 'a1', label: 'Solo' }] },
                  { value: 'b', label: 'Team' },
                ]}
                value={null}
                onChange={noop}
              />
            ),
          }}
          related="Select for a flat list, Multi select for several choices."
        />
      }
      api={
        <Api
          names="Select"
          tables={[
            {
              title: 'SelectOption',
              props: [
                { name: 'value', type: 'string', desc: 'What your code receives.' },
                { name: 'label', type: 'string', desc: 'What people read.' },
                {
                  name: 'options',
                  type: 'SelectOption[]',
                  desc: 'Sub options. The option gets a caret that opens them.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------ Country select */
export function CountrySelectPage() {
  const [v, setV] = useState<string | null>('IN');
  return (
    <ComponentPage
      slug="components/country-select"
      meta={{
        names: 'CountrySelect',
        source: 'Dropdown',
        kind: 'country',
        added: 'Country select, with a flag beside each country.',
      }}
      anatomy={
        <Anatomy
          wide
          parts={[
            { label: 'Label.', desc: 'Says what to choose.', x: 8, y: 0, at: 'label' },
            {
              label: 'Flag.',
              desc: 'Helps people spot their country quickly.',
              x: 12,
              y: 100,
              dir: 'down',
              at: 'img',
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
          <div style={FIELD_W}>
            <CountrySelect countries={FIVE} value="IN" onChange={noop} required />
          </div>
        </Anatomy>
      }
      examples={
        <>
          <StateCards
            codes={{
              Default: `const [country, setCountry] = useState<string | null>('IN');

<CountrySelect required value={country} onChange={setCountry} />`,
              'Dropdown down': `<CountrySelect required value={country} onChange={setCountry} />`,
              'Dropdown up': `<CountrySelect required placement="up" value={country} onChange={setCountry} />`,
              Error: `<CountrySelect required error supportingText="Supporting text" value={country} onChange={setCountry} />`,
              Disabled: `<CountrySelect required disabled value={country} onChange={setCountry} />`,
            }}
            rows={[
              {
                label: 'Default',
                desc: 'The closed field with a chosen country.',
                node: <CountrySelect countries={FIVE} required value={v} onChange={setV} />,
              },
              {
                label: 'Dropdown down',
                desc: 'Press the field to open the list below it.',
                room: 350,
                node: (
                  <CountrySelect countries={FIVE} required value="IN" onChange={noop} defaultOpen />
                ),
              },
              {
                label: 'Dropdown up',
                desc: 'Near the bottom of the screen, open the list upward with placement="up".',
                end: true,
                room: 350,
                node: (
                  <div>
                    <CountrySelect
                      countries={FIVE}
                      required
                      value="IN"
                      onChange={noop}
                      defaultOpen
                      placement="up"
                    />
                  </div>
                ),
              },
              {
                label: 'Error',
                desc: 'Add error and supporting text to say what went wrong.',
                node: (
                  <CountrySelect
                    countries={FIVE}
                    required
                    error
                    supportingText="Supporting Text"
                    value="IN"
                    onChange={noop}
                  />
                ),
              },
              {
                label: 'Disabled',
                desc: 'Stops all input.',
                node: (
                  <CountrySelect countries={FIVE} required disabled value="IN" onChange={noop} />
                ),
              },
            ]}
          />
        </>
      }
      usage={
        <DocUsage
          when="Use a country select when people choose where they live, ship to or do business. The flags help them find their country at a glance."
          tips={[
            'Pass your own countries to show only the ones you support.',
            'Never rely on the flag alone. The name is always shown next to it.',
            'People can type to filter, which is quicker than scrolling a long list.',
          ]}
          doIt={{
            title: 'list only the countries you serve.',
            node: <CountrySelect countries={FIVE} value="IN" onChange={noop} />,
          }}
          dont={{
            title: 'use a country select to choose a language.',
            node: <CountrySelect countries={FIVE} label="Language" value="IN" onChange={noop} />,
          }}
          related="Phone number for a calling code, Select for any other list."
        />
      }
      api={
        <Api
          names="CountrySelect, COUNTRIES, Flag"
          tables={[
            {
              title: 'CountrySelect props',
              props: [
                {
                  name: 'value',
                  type: 'string | null',
                  desc: 'The two letter code, for example "IN".',
                },
                {
                  name: 'onChange',
                  type: '(code: string) => void',
                  desc: 'Called when a country is chosen.',
                },
                {
                  name: 'countries',
                  type: 'Country[]',
                  desc: 'The list to show. Each is { code, name, dial }.',
                },
                {
                  name: 'label',
                  type: 'ReactNode',
                  def: "'Country'",
                  desc: 'Text above the field.',
                },
                { name: 'required', type: 'boolean', desc: 'Adds the red star.' },
                {
                  name: 'supportingText',
                  type: 'ReactNode',
                  desc: 'Help or error text underneath.',
                },
                { name: 'error', type: 'boolean', desc: 'Shows the error style.' },
                { name: 'disabled', type: 'boolean', desc: 'Stops all input.' },
                {
                  name: 'placement',
                  type: "'down' | 'up'",
                  def: "'down'",
                  desc: 'Which way the list opens. Use "up" near the bottom of the screen.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* -------------------------------------------------------------- Phone number */
export function PhoneInputPage() {
  const [num, setNum] = useState('');
  const [cc, setCc] = useState('IN');
  return (
    <ComponentPage
      slug="components/phone-input"
      meta={{
        names: 'PhoneInput',
        source: 'Dropdown',
        kind: 'phone',
        added: 'Phone number field with a country calling code.',
      }}
      anatomy={
        <Anatomy
          wide
          parts={[
            { label: 'Label.', desc: 'Says what to type.', x: 12, y: 0, at: 'label' },
            {
              label: 'Country code.',
              desc: 'Flag, calling code and caret. Opens the list.',
              x: 14,
              y: 100,
              dir: 'down',
              at: "[class*='PhoneInput-module__code']",
              base: "[class*='Field-module__box']",
            },
            {
              label: 'Number.',
              desc: 'Where people type.',
              x: 62,
              y: 100,
              dir: 'down',
              at: 'input',
              base: "[class*='Field-module__box']",
            },
          ]}
        >
          <div style={FIELD_W}>
            <PhoneInput
              countries={FIVE}
              required
              value=""
              onChange={noop}
              country="IN"
              onCountryChange={noop}
            />
          </div>
        </Anatomy>
      }
      examples={
        <>
          <StateCards
            codes={{
              Default: `const [number, setNumber] = useState('');
const [country, setCountry] = useState('IN');

<PhoneInput required value={number} onChange={setNumber} country={country} onCountryChange={setCountry} />`,
              'Dropdown down': `<PhoneInput required value={number} onChange={setNumber} country={country} onCountryChange={setCountry} />`,
              'Dropdown up': `<PhoneInput required value={number} onChange={setNumber} country={country} onCountryChange={setCountry} placement="up" />`,
              Typed: `<PhoneInput required value={number} onChange={setNumber} country={country} onCountryChange={setCountry} />`,
              Error: `<PhoneInput required value={number} onChange={setNumber} country={country} onCountryChange={setCountry} error supportingText="Supporting text" />`,
              'Error typed': `<PhoneInput required value={number} onChange={setNumber} country={country} onCountryChange={setCountry} error supportingText="Supporting text" />`,
              Disabled: `<PhoneInput required value={number} onChange={setNumber} country={country} onCountryChange={setCountry} disabled />`,
              'Disabled typed': `<PhoneInput required value={number} onChange={setNumber} country={country} onCountryChange={setCountry} disabled />`,
            }}
            rows={[
              {
                label: 'Default',
                desc: 'Nothing typed yet. The country code shows the flag and calling code.',
                node: (
                  <PhoneInput
                    countries={FIVE}
                    required
                    value={num}
                    onChange={setNum}
                    country={cc}
                    onCountryChange={setCc}
                  />
                ),
              },
              {
                label: 'Dropdown down',
                desc: 'Press the country code to open the list below it.',
                room: 350,
                node: (
                  <PhoneInput
                    countries={FIVE}
                    required
                    value=""
                    onChange={noop}
                    country="IN"
                    onCountryChange={noop}
                    defaultOpen
                  />
                ),
              },
              {
                label: 'Dropdown up',
                desc: 'Near the bottom of the screen, open the list upward with placement="up".',
                end: true,
                room: 350,
                node: (
                  <div>
                    <PhoneInput
                      countries={FIVE}
                      required
                      value=""
                      onChange={noop}
                      country="IN"
                      onCountryChange={noop}
                      defaultOpen
                      placement="up"
                    />
                  </div>
                ),
              },
              {
                label: 'Typed',
                desc: 'With a number typed.',
                node: (
                  <PhoneInput
                    countries={FIVE}
                    required
                    value="9876543210"
                    onChange={noop}
                    country="IN"
                    onCountryChange={noop}
                  />
                ),
              },
              {
                label: 'Error',
                desc: 'Add error and supporting text to say what went wrong.',
                node: (
                  <PhoneInput
                    countries={FIVE}
                    required
                    error
                    supportingText="Supporting Text"
                    value=""
                    onChange={noop}
                    country="IN"
                    onCountryChange={noop}
                  />
                ),
              },
              {
                label: 'Error typed',
                desc: 'The error style stays while a number is typed.',
                node: (
                  <PhoneInput
                    countries={FIVE}
                    required
                    error
                    supportingText="Supporting Text"
                    value="9876543210"
                    onChange={noop}
                    country="IN"
                    onCountryChange={noop}
                  />
                ),
              },
              {
                label: 'Disabled',
                desc: 'Stops all input.',
                node: (
                  <PhoneInput
                    countries={FIVE}
                    required
                    disabled
                    value=""
                    onChange={noop}
                    country="IN"
                    onCountryChange={noop}
                  />
                ),
              },
              {
                label: 'Disabled typed',
                desc: 'A disabled field that already holds a number.',
                node: (
                  <PhoneInput
                    countries={FIVE}
                    required
                    disabled
                    value="9876543210"
                    onChange={noop}
                    country="IN"
                    onCountryChange={noop}
                  />
                ),
              },
            ]}
          />
        </>
      }
      usage={
        <DocUsage
          when="Use a phone number field when you need a number you may call or text. The country code and the number are kept apart so each can be checked."
          tips={[
            'Store the calling code and the number separately.',
            'Do not force dashes or brackets. Accept what people type and tidy it afterwards.',
            'Tell people why you need the number in the supporting text.',
          ]}
          doIt={{
            title: 'explain why you ask.',
            node: (
              <PhoneInput
                countries={FIVE}
                value=""
                onChange={noop}
                country="IN"
                onCountryChange={noop}
                supportingText="Only used to send your delivery code."
              />
            ),
          }}
          dont={{
            title: 'ask for a number you do not need.',
            node: (
              <PhoneInput
                countries={FIVE}
                value=""
                onChange={noop}
                country="IN"
                onCountryChange={noop}
                label="Mobile number (required)"
              />
            ),
          }}
          related="Country select for choosing a country on its own, Text field for other short answers."
        />
      }
      api={
        <Api
          names="PhoneInput"
          tables={[
            {
              title: 'PhoneInput props',
              props: [
                { name: 'value', type: 'string', desc: 'The number, without the calling code.' },
                {
                  name: 'onChange',
                  type: '(value: string) => void',
                  desc: 'Called as people type.',
                },
                { name: 'country', type: 'string', desc: 'Two letter code of the chosen country.' },
                {
                  name: 'onCountryChange',
                  type: '(code: string) => void',
                  desc: 'Called when a country is chosen.',
                },
                { name: 'countries', type: 'Country[]', desc: 'The list to show.' },
                {
                  name: 'label',
                  type: 'ReactNode',
                  def: "'Mobile number'",
                  desc: 'Text above the field.',
                },
                { name: 'placeholder', type: 'string', desc: 'Hint inside the empty field.' },
                { name: 'required', type: 'boolean', desc: 'Adds the red star.' },
                {
                  name: 'supportingText',
                  type: 'ReactNode',
                  desc: 'Help or error text underneath.',
                },
                { name: 'error', type: 'boolean', desc: 'Shows the error style.' },
                { name: 'disabled', type: 'boolean', desc: 'Stops all input.' },
                {
                  name: 'placement',
                  type: "'down' | 'up'",
                  def: "'down'",
                  desc: 'Which way the country list opens.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------- Chip dropdown */
const CHIP_ITEMS = [
  { value: 'all', label: 'All' },
  { value: 'open', label: 'Open' },
  { value: 'closed', label: 'Closed' },
];
export function ChipDropdownPage() {
  const [v, setV] = useState<string | undefined>('open');
  return (
    <ComponentPage
      slug="components/chip-dropdown"
      meta={{
        names: 'ChipDropdown',
        source: 'Dropdown',
        kind: 'chipdropdown',
        added: 'Chip dropdown: a chip that opens a small menu.',
      }}
      anatomy={
        <Anatomy
          parts={[
            { label: 'Chip.', desc: 'Shows the chosen item, or its own text.', x: 30, y: 0 },
            { label: 'Caret.', desc: 'Says the chip opens a menu.', x: 88, y: 100, dir: 'down' },
          ]}
        >
          <ChipDropdown items={CHIP_ITEMS} value="open" onChange={noop}>
            Status
          </ChipDropdown>
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Default"
            desc="Before anything is chosen, the chip shows its own text."
            center={false}
            code={`<ChipDropdown items={items} onChange={setStatus}>
  Status
</ChipDropdown>`}
          >
            <ChipDropdown items={CHIP_ITEMS} onChange={noop}>
              Status
            </ChipDropdown>
          </Example>
          <Example
            title="Chosen"
            desc="Once an item is chosen, the chip shows that item instead."
            center={false}
            code={`<ChipDropdown items={items} value={status} onChange={setStatus}>
  Status
</ChipDropdown>`}
          >
            <ChipDropdown items={CHIP_ITEMS} value={v} onChange={setV}>
              Status
            </ChipDropdown>
          </Example>
          <Example
            title="Open"
            desc="Press the chip to open the menu."
            center={false}
            code={`<ChipDropdown items={items} value={status} onChange={setStatus}>
  Status
</ChipDropdown>`}
          >
            <div style={{ minHeight: 190 }}>
              <ChipDropdown items={CHIP_ITEMS} value="open" onChange={noop} defaultOpen>
                Status
              </ChipDropdown>
            </div>
          </Example>
          <Example
            title="Sizes"
            desc="Large is the default. Small suits dense toolbars."
            center={false}
            code={`<ChipDropdown size="sm" items={items} onChange={setStatus}>Status</ChipDropdown>`}
          >
            <div className="dx-row">
              <ChipDropdown items={CHIP_ITEMS} onChange={noop}>
                Large
              </ChipDropdown>
              <ChipDropdown items={CHIP_ITEMS} size="sm" onChange={noop}>
                Small
              </ChipDropdown>
            </div>
          </Example>
          <Example
            title="Disabled"
            desc="Stops all input."
            center={false}
            code={`<ChipDropdown disabled items={items} onChange={setStatus}>Status</ChipDropdown>`}
          >
            <ChipDropdown items={CHIP_ITEMS} disabled onChange={noop}>
              Status
            </ChipDropdown>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a chip dropdown for a filter that has a few values, such as status or date range, in a row of filters."
          tips={[
            'Show the chosen value on the chip so people can see the filter without opening it.',
            'Keep to five items or fewer. For a longer list use a Select.',
            'Use the small chip in dense toolbars.',
          ]}
          doIt={{
            title: 'show the chosen value on the chip.',
            node: (
              <ChipDropdown items={CHIP_ITEMS} value="open" onChange={noop}>
                Status
              </ChipDropdown>
            ),
          }}
          dont={{
            title: 'use a chip dropdown for an action.',
            node: (
              <ChipDropdown items={CHIP_ITEMS} onChange={noop}>
                Delete
              </ChipDropdown>
            ),
          }}
          related="Chip for a single filter, Button dropdown for a menu of actions."
        />
      }
      api={
        <Api
          names="ChipDropdown"
          tables={[
            {
              title: 'ChipDropdown props',
              props: [
                { name: 'items', type: 'MenuItem[]', desc: 'The choices, each { value, label }.' },
                {
                  name: 'value',
                  type: 'string',
                  desc: 'The chosen item. The chip then shows its label.',
                },
                {
                  name: 'onChange',
                  type: '(value: string) => void',
                  desc: 'Called when an item is chosen.',
                },
                { name: 'size', type: "'lg' | 'sm'", def: "'lg'", desc: 'Chip size.' },
                { name: 'disabled', type: 'boolean', desc: 'Stops the menu opening.' },
                {
                  name: 'children',
                  type: 'ReactNode',
                  desc: 'The chip text before anything is chosen.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* --------------------------------------------------------- Checkbox dropdown */
const BOX_ITEMS = [
  { value: 'all', label: 'Select all' },
  { value: 'none', label: 'Clear selection' },
];
export function CheckboxDropdownPage() {
  const [on, setOn] = useState(false);
  return (
    <ComponentPage
      slug="components/checkbox-dropdown"
      meta={{
        names: 'CheckboxDropdown',
        source: 'Dropdown',
        kind: 'checkboxdropdown',
        added: 'Checkbox dropdown: a checkbox with a menu, for table headers.',
      }}
      anatomy={
        <Anatomy
          parts={[
            { label: 'Checkbox.', desc: 'Selects or clears everything.', x: 25, y: 0 },
            { label: 'Caret.', desc: 'Opens more choices.', x: 78, y: 100, dir: 'down' },
          ]}
        >
          <CheckboxDropdown
            checked={false}
            onCheckedChange={noop}
            items={BOX_ITEMS}
            onSelect={noop}
          />
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Default"
            desc="A checkbox with a small caret. The checkbox selects everything. The caret opens more choices."
            center={false}
            code={`<CheckboxDropdown
  checked={all}
  onCheckedChange={setAll}
  items={items}
  onSelect={(v) => setAll(v === 'all')}
/>`}
          >
            <CheckboxDropdown
              checked={on}
              onCheckedChange={setOn}
              items={BOX_ITEMS}
              onSelect={(x) => setOn(x === 'all')}
            />
          </Example>
          <Example
            title="Some selected"
            desc="Use indeterminate when only some rows are selected."
            center={false}
            code={`<CheckboxDropdown checked={false} indeterminate onCheckedChange={setAll} items={items} onSelect={onSelect} />`}
          >
            <CheckboxDropdown
              checked={false}
              indeterminate
              onCheckedChange={noop}
              items={BOX_ITEMS}
              onSelect={noop}
            />
          </Example>
          <Example
            title="Dropdown"
            desc="Press the caret to open the menu."
            center={false}
            code={`<CheckboxDropdown checked={all} onCheckedChange={setAll} items={items} onSelect={onSelect} />`}
          >
            <div style={{ minHeight: 150 }}>
              <CheckboxDropdown
                checked={false}
                onCheckedChange={noop}
                items={BOX_ITEMS}
                onSelect={noop}
                defaultOpen
              />
            </div>
          </Example>
          <Example
            title="Disabled"
            desc="Stops all input."
            center={false}
            code={`<CheckboxDropdown disabled checked={false} onCheckedChange={setAll} items={items} onSelect={onSelect} />`}
          >
            <CheckboxDropdown
              checked={false}
              disabled
              onCheckedChange={noop}
              items={BOX_ITEMS}
              onSelect={noop}
            />
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a checkbox dropdown in the first column header of a table, so people can select every row, or choose a smarter way to select."
          tips={[
            'Use the indeterminate look when only some rows are selected.',
            'Keep the menu to a few items, such as Select all and Clear selection.',
            'Give the checkbox and the caret clear names for screen readers.',
          ]}
          doIt={{
            title: 'show the indeterminate state for a partial selection.',
            node: (
              <CheckboxDropdown
                checked={false}
                indeterminate
                onCheckedChange={noop}
                items={[{ value: 'none', label: 'Clear selection' }]}
                onSelect={noop}
              />
            ),
          }}
          dont={{
            title: 'use it outside a table or list.',
            node: (
              <CheckboxDropdown
                checked={false}
                onCheckedChange={noop}
                items={[{ value: 'a', label: 'Accept terms' }]}
                onSelect={noop}
              />
            ),
          }}
          related="Table for the rows it controls, Checkbox for a single choice."
        />
      }
      api={
        <Api
          names="CheckboxDropdown"
          tables={[
            {
              title: 'CheckboxDropdown props',
              props: [
                { name: 'checked', type: 'boolean', desc: 'Whether the checkbox is ticked.' },
                {
                  name: 'indeterminate',
                  type: 'boolean',
                  desc: 'Shows the dash for a partial selection.',
                },
                {
                  name: 'onCheckedChange',
                  type: '(checked: boolean) => void',
                  desc: 'Called when the checkbox is pressed.',
                },
                { name: 'items', type: 'MenuItem[]', desc: 'Choices in the menu.' },
                {
                  name: 'onSelect',
                  type: '(value: string) => void',
                  desc: 'Called when a choice is picked.',
                },
                {
                  name: 'checkboxLabel',
                  type: 'string',
                  def: "'Select all rows'",
                  desc: 'Accessible name of the checkbox.',
                },
                {
                  name: 'menuLabel',
                  type: 'string',
                  def: "'More selection options'",
                  desc: 'Accessible name of the caret.',
                },
                { name: 'disabled', type: 'boolean', desc: 'Stops all input.' },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------- Table toolbar */
export function TableToolbarPage() {
  const [cols, setCols] = useState(['name', 'role']);
  return (
    <ComponentPage
      slug="components/table-toolbar"
      meta={{
        names: 'TableToolbar',
        source: 'Table',
        kind: 'tabletoolbar',
        added: 'Table toolbar: results, tools and actions for selected rows.',
      }}
      anatomy={
        <Anatomy
          wide
          parts={[
            { label: 'Results.', desc: 'How many rows match.', x: 10, y: 0 },
            { label: 'Tools.', desc: 'Search, filter and other tools.', x: 62, y: 0 },
            { label: 'Main action.', desc: 'One filled button.', x: 94, y: 100, dir: 'down' },
          ]}
        >
          <div style={{ width: '100%' }}>
            <TableToolbar resultsText="24 results available">
              <SearchField label="Search" size="sm" value="" onChange={noop} />
              <Button size="sm" leftIcon={Plus}>
                Create
              </Button>
            </TableToolbar>
          </div>
        </Anatomy>
      }
      examples={
        <>
          <StateCards
            wide
            codes={{
              Default: `<TableToolbar resultsText="24 results available">
  <Toggle size="sm" label="Show hidden" />
  <SearchField label="Search" size="sm" value={q} onChange={setQ} />
  <ColumnVisibility columns={columns} visible={visible} onChange={setVisible} />
  <Button variant="outline" size="sm" leftIcon={FunnelSimple}>Filter</Button>
  <Button size="sm" leftIcon={Plus}>Create</Button>
</TableToolbar>`,
              Selected: `<TableToolbar
  selectedCount={5}
  selectedActions={<Button variant="outline" size="sm">Delete</Button>}
/>`,
            }}
            rows={[
              {
                label: 'Default',
                desc: 'With nothing selected the bar shows the result count and the tools.',
                node: (
                  <div style={{ width: '100%' }}>
                    <TableToolbar resultsText="24 results available">
                      <Toggle size="sm" label="Show hidden" />
                      <SearchField label="Search" size="sm" value="" onChange={noop} />
                      <ColumnVisibility
                        columns={[
                          { id: 'name', label: 'Name' },
                          { id: 'role', label: 'Role' },
                        ]}
                        visible={cols}
                        onChange={setCols}
                      />
                      <Button variant="outline" size="sm" leftIcon={FunnelSimple}>
                        Filter
                      </Button>
                      <Button size="sm" leftIcon={Plus}>
                        Create
                      </Button>
                    </TableToolbar>
                  </div>
                ),
              },
              {
                label: 'Selected',
                desc: 'When rows are selected it shows how many, with actions for them.',
                node: (
                  <div style={{ width: '100%' }}>
                    <TableToolbar
                      selectedCount={5}
                      selectedActions={
                        <>
                          <Button variant="outline" size="sm" leftIcon={Export}>
                            Export
                          </Button>
                          <Button variant="outline" size="sm" leftIcon={Trash}>
                            Delete
                          </Button>
                        </>
                      }
                    />
                  </div>
                ),
              },
            ]}
          />
        </>
      }
      usage={
        <DocUsage
          when="Use a table toolbar above a table that people search, filter or act on in bulk."
          tips={[
            'Put the most used tool, such as search, nearest the middle of the bar.',
            'Show only actions that work on the selected rows when rows are selected.',
            'Keep one main action, such as Create, in the filled style.',
          ]}
          doIt={{
            title: 'show the count of selected rows.',
            node: <TableToolbar selectedCount={3} />,
          }}
          dont={{
            title: 'show actions that do nothing for the selection.',
            node: <TableToolbar resultsText="0 results available" />,
          }}
          related="Table for the data, Column visibility for the columns tool, Search field for search."
        />
      }
      api={
        <Api
          names="TableToolbar"
          tables={[
            {
              title: 'TableToolbar props',
              props: [
                {
                  name: 'resultsText',
                  type: 'ReactNode',
                  desc: 'Text on the left, for example "24 results available".',
                },
                {
                  name: 'selectedCount',
                  type: 'number',
                  def: '0',
                  desc: 'How many rows are selected. Above 0 shows the selected bar.',
                },
                {
                  name: 'selectedActions',
                  type: 'ReactNode',
                  desc: 'Buttons for the selected rows.',
                },
                {
                  name: 'children',
                  type: 'ReactNode',
                  desc: 'Tools on the right, such as search and filter.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* --------------------------------------------------------- Column visibility */
const COLS = [
  { id: 'name', label: 'Name' },
  { id: 'role', label: 'Role' },
  { id: 'team', label: 'Team' },
  { id: 'city', label: 'City' },
  { id: 'status', label: 'Status' },
  { id: 'joined', label: 'Joined' },
];
const CV_TRIGGER = '[class*="ColumnVisibility-module__trigger__"]';
const CV_PANEL = '[class*="ColumnVisibility-module__panel__"]';
const CV_ROW = '[class*="ColumnVisibility-module__row__"]';
const CV_FOOT = '[class*="ColumnVisibility-module__foot__"]';
/** The button sits at the left with some space from the edge, and the list opens right under it. */
const CvStage = ({ children }: { children: ReactNode }) => (
  <div style={{ width: '100%', paddingInlineStart: 24 }}>{children}</div>
);
export function ColumnVisibilityPage() {
  const [vis, setVis] = useState(COLS.map((c) => c.id));
  const [order, setOrder] = useState(COLS);
  return (
    <ComponentPage
      slug="components/column-visibility"
      meta={{
        names: 'ColumnVisibility',
        source: 'Table',
        kind: 'columnvisibility',
        added: 'Column visibility: choose which table columns show.',
      }}
      anatomy={
        <Anatomy
          wide
          parts={[
            {
              label: 'Button.',
              desc: 'Opens the list of columns.',
              x: 10,
              y: 6,
              at: CV_TRIGGER,
              dir: 'right',
              base: CV_PANEL,
            },
            {
              label: 'Switch.',
              desc: 'Shows or hides one column.',
              x: 50,
              y: 40,
              at: `${CV_ROW}:nth-child(2)`,
              dir: 'right',
              base: CV_PANEL,
            },
            {
              label: 'Footer.',
              desc: 'Hide all and Show all.',
              x: 50,
              y: 90,
              at: CV_FOOT,
              dir: 'right',
              base: CV_PANEL,
            },
          ]}
        >
          <div style={{ width: 224, height: 340 }}>
            <ColumnVisibility
              columns={COLS}
              visible={COLS.map((c) => c.id)}
              onChange={noop}
              align="start"
              defaultOpen
            />
          </div>
        </Anatomy>
      }
      examples={
        <>
          <StateCards
            wide
            codes={{
              Default: `const [visible, setVisible] = useState(['name', 'role', 'team']);

<ColumnVisibility columns={columns} visible={visible} onChange={setVisible} />`,
              Dropdown: `<ColumnVisibility columns={columns} visible={visible} onChange={setVisible} />`,
            }}
            rows={[
              {
                label: 'Default',
                desc: 'A button that opens the list of columns. Click it to try.',
                room: 330,
                node: (
                  <CvStage>
                    <ColumnVisibility
                      columns={COLS}
                      visible={vis}
                      onChange={setVis}
                      align="start"
                    />
                  </CvStage>
                ),
              },
              {
                label: 'Dropdown',
                desc: 'Click the button. Each column has a switch, and Hide all and Show all are at the bottom.',
                room: 330,
                node: (
                  <CvStage>
                    <ColumnVisibility
                      columns={COLS}
                      visible={vis}
                      onChange={setVis}
                      align="start"
                    />
                  </CvStage>
                ),
              },
            ]}
          />
          <Example
            title="Reorder"
            desc="Add onReorder to show a handle. People can drag, or hold Alt and press the up or down arrow."
            center={false}
            code={`<ColumnVisibility
  columns={columns}
  visible={visible}
  onChange={setVisible}
  onReorder={(ids) => setColumns(ids.map((id) => byId[id]))}
/>`}
          >
            <div
              style={{
                minHeight: 400,
                display: 'flex',
                justifyContent: 'flex-start',
                alignItems: 'flex-start',
                paddingInlineStart: 24,
              }}
            >
              <ColumnVisibility
                columns={order}
                visible={vis}
                onChange={setVis}
                align="start"
                onReorder={(ids) => setOrder(ids.map((id) => COLS.find((c) => c.id === id)!))}
              />
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use column visibility when a table has more columns than most people need at once, so each person can focus on the data that matters to them."
          tips={[
            'Keep at least the main column, such as Name, always visible.',
            'Remember each person’s choice for next time where you can.',
            'Name columns the same way as the table headers.',
          ]}
          doIt={{
            title: 'put it in the table toolbar.',
            node: (
              <ColumnVisibility columns={COLS.slice(0, 3)} visible={['name']} onChange={noop} />
            ),
          }}
          dont={{
            title: 'use it for a table with only three columns.',
            node: (
              <ColumnVisibility columns={COLS.slice(0, 2)} visible={['name']} onChange={noop} />
            ),
          }}
          related="Table toolbar for where it lives, Toggle for each switch."
        />
      }
      api={
        <Api
          names="ColumnVisibility"
          tables={[
            {
              title: 'ColumnVisibility props',
              props: [
                {
                  name: 'columns',
                  type: '{ id: string; label: string }[]',
                  desc: 'Every column, in order.',
                },
                { name: 'visible', type: 'string[]', desc: 'Ids of the columns that are shown.' },
                {
                  name: 'onChange',
                  type: '(visible: string[]) => void',
                  desc: 'Called when a switch, Hide all or Show all is used.',
                },
                {
                  name: 'onReorder',
                  type: '(order: string[]) => void',
                  desc: 'Adds a drag handle. Gets the new order of ids.',
                },
                {
                  name: 'label',
                  type: 'string',
                  def: "'Show or hide columns'",
                  desc: 'Accessible name of the button.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ----------------------------------------------------------------- Table image */
export function TableImageBlock() {
  return (
    <div className="dx-sm">
      <div className="dx-sm__row">
        <div className="dx-sm__k">Placeholder</div>
        <div className="dx-sm__v">
          <TableImage />
        </div>
      </div>
      <div className="dx-sm__row">
        <div className="dx-sm__k">Single</div>
        <div className="dx-sm__v">
          <TableImage images={[face(PEOPLE[1]!)]} alt="Daniel Hayes" />
        </div>
      </div>
      <div className="dx-sm__row">
        <div className="dx-sm__k">Multiple</div>
        <div className="dx-sm__v">
          <TableImage images={[face(PEOPLE[2]!), face(PEOPLE[3]!), face(PEOPLE[4]!)]} alt="Team" />
        </div>
      </div>
    </div>
  );
}
