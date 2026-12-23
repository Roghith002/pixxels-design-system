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
  Drawer,
  Overlay,
  PhoneInput,
  SearchField,
  Select,
  Slot,
  TableImage,
  TableToolbar,
  Toggle,
} from '../../ui';
import { FunnelSimple, Plus, Trash, Export } from '../../icons';
import { ComponentPage } from './components';
import { Api, DocUsage } from './cm-shared';

const noop = () => {};

/** One labelled row of a state table, like the rows in the Figma frames (Default, Selected, Error and so on). */
function StateRows({
  rows,
  wide,
}: {
  rows: { label: string; node: ReactNode; room?: number; end?: boolean }[];
  wide?: boolean;
}) {
  return (
    <div className="dx-sm" style={wide ? { maxWidth: '100%' } : undefined}>
      {rows.map((r) => (
        <div key={r.label} className="dx-sm__row">
          <div className="dx-sm__k">{r.label}</div>
          <div
            className="dx-sm__v"
            style={
              r.room
                ? { minHeight: r.room, justifyContent: r.end ? 'flex-end' : 'flex-start' }
                : undefined
            }
          >
            {r.node}
          </div>
        </div>
      ))}
    </div>
  );
}

const FIVE = ['IN', 'NZ', 'LK', 'SE', 'LR'].map((c) => COUNTRIES.find((x) => x.code === c)!);
const FIELD_W = { width: '100%', maxWidth: 360 };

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
            { label: 'Label.', desc: 'Says what to choose.', x: 8, y: 0 },
            {
              label: 'Flag.',
              desc: 'Helps people spot their country quickly.',
              x: 12,
              y: 100,
              dir: 'down',
            },
            { label: 'Caret.', desc: 'Opens the list.', x: 94, y: 100, dir: 'down' },
          ]}
        >
          <div style={FIELD_W}>
            <CountrySelect countries={FIVE} value="IN" onChange={noop} required />
          </div>
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="States"
            desc="The same rows as the Figma file. The list can open down or up."
            center={false}
            code={`const [country, setCountry] = useState<string | null>('IN');

<CountrySelect required value={country} onChange={setCountry} />
<CountrySelect required placement="up" value={country} onChange={setCountry} />
<CountrySelect required error supportingText="Supporting Text" value={country} onChange={setCountry} />
<CountrySelect required disabled value={country} onChange={setCountry} />`}
          >
            <StateRows
              rows={[
                {
                  label: 'Default',
                  node: <CountrySelect countries={FIVE} required value={v} onChange={setV} />,
                },
                {
                  label: 'Dropdown down',
                  room: 350,
                  node: (
                    <CountrySelect
                      countries={FIVE}
                      required
                      value="IN"
                      onChange={noop}
                      defaultOpen
                    />
                  ),
                },
                {
                  label: 'Dropdown up',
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
                  node: (
                    <CountrySelect countries={FIVE} required disabled value="IN" onChange={noop} />
                  ),
                },
              ]}
            />
          </Example>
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
            { label: 'Label.', desc: 'Says what to type.', x: 12, y: 0 },
            {
              label: 'Country code.',
              desc: 'Flag, calling code and caret. Opens the list.',
              x: 14,
              y: 100,
              dir: 'down',
            },
            { label: 'Number.', desc: 'Where people type.', x: 62, y: 100, dir: 'down' },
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
          <Example
            title="States"
            desc="The same rows as the Figma file."
            center={false}
            code={`const [number, setNumber] = useState('');
const [country, setCountry] = useState('IN');

<PhoneInput
  required
  value={number}
  onChange={setNumber}
  country={country}
  onCountryChange={setCountry}
/>`}
          >
            <StateRows
              rows={[
                {
                  label: 'Default',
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
          </Example>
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
      examples={
        <>
          <Example
            title="Default"
            desc="The chip shows the chosen item, or its own text before anything is chosen."
            center={false}
            code={`<ChipDropdown items={items} value={status} onChange={setStatus}>
  Status
</ChipDropdown>`}
          >
            <div className="dx-row">
              <ChipDropdown items={CHIP_ITEMS} value={v} onChange={setV}>
                Status
              </ChipDropdown>
              <ChipDropdown items={CHIP_ITEMS} size="sm" onChange={noop}>
                Status
              </ChipDropdown>
              <ChipDropdown items={CHIP_ITEMS} disabled onChange={noop}>
                Status
              </ChipDropdown>
            </div>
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
      examples={
        <>
          <Example
            title="Default"
            desc="A checkbox with a small caret. The checkbox selects everything. The caret opens more choices."
            center={false}
            code={`<CheckboxDropdown
  checked={all}
  onCheckedChange={setAll}
  items={[
    { value: 'all', label: 'Select all' },
    { value: 'none', label: 'Clear selection' },
  ]}
  onSelect={(v) => setAll(v === 'all')}
/>`}
          >
            <div className="dx-row" style={{ gap: 32 }}>
              <CheckboxDropdown
                checked={on}
                onCheckedChange={setOn}
                items={[
                  { value: 'all', label: 'Select all' },
                  { value: 'none', label: 'Clear selection' },
                ]}
                onSelect={(x) => setOn(x === 'all')}
              />
              <CheckboxDropdown
                checked={false}
                indeterminate
                onCheckedChange={noop}
                items={[{ value: 'none', label: 'Clear selection' }]}
                onSelect={noop}
              />
              <CheckboxDropdown
                checked={false}
                disabled
                onCheckedChange={noop}
                items={[]}
                onSelect={noop}
              />
            </div>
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
      examples={
        <>
          <Example
            title="Default and selected"
            desc="With nothing selected the bar shows the result count and tools. When rows are selected it shows how many, with actions for them."
            center={false}
            code={`<TableToolbar resultsText="24 results available">
  <SearchField label="Search" size="sm" value={q} onChange={setQ} />
  <ButtonDropdown variant="outline" size="sm" items={filters} onSelect={setFilter}>Filter</ButtonDropdown>
  <Button size="sm" leftIcon={Plus}>Create</Button>
</TableToolbar>

<TableToolbar selectedCount={5} selectedActions={<Button variant="outline" size="sm">Delete</Button>} />`}
          >
            <StateRows
              wide
              rows={[
                {
                  label: 'Default',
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
          </Example>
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
      examples={
        <>
          <Example
            title="States"
            desc="Press the button to open the list. Each column has a switch. Hide all and Show all are at the bottom."
            center={false}
            code={`const [visible, setVisible] = useState(['name', 'role', 'team']);

<ColumnVisibility columns={columns} visible={visible} onChange={setVisible} />`}
          >
            <StateRows
              rows={[
                {
                  label: 'Default',
                  node: (
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <ColumnVisibility columns={COLS} visible={vis} onChange={setVis} />
                    </div>
                  ),
                },
                {
                  label: 'Dropdown',
                  room: 330,
                  node: (
                    <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                      <ColumnVisibility
                        columns={COLS}
                        visible={vis}
                        onChange={setVis}
                        defaultOpen
                      />
                    </div>
                  ),
                },
              ]}
            />
          </Example>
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
                justifyContent: 'center',
                alignItems: 'flex-start',
              }}
            >
              <ColumnVisibility
                columns={order}
                visible={vis}
                onChange={setVis}
                defaultOpen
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

/* ------------------------------------------------------------------- Overlay */
export function OverlayPage() {
  const [open, setOpen] = useState(false);
  return (
    <ComponentPage
      slug="components/overlay"
      meta={{
        names: 'Overlay',
        source: 'Overlay',
        kind: 'overlay',
        added: 'Overlay: the dark layer behind drawers and dialogs.',
      }}
      examples={
        <>
          <Example
            title="Default"
            desc="The overlay covers the nearest positioned parent when position is absolute. With the default it covers the screen."
            center={false}
            code={`<div style={{ position: 'relative' }}>
  <Page />
  <Overlay position="absolute" />
</div>`}
          >
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: 200,
                overflow: 'hidden',
                borderRadius: 8,
                background: 'var(--px-color-surface-container-lowest)',
                display: 'grid',
                placeItems: 'center',
              }}
            >
              <Button>A page behind the overlay</Button>
              <Overlay position="absolute" />
            </div>
          </Example>
          <Example
            title="With a drawer"
            desc="Drawer already draws an overlay for you. Use Overlay on its own for dialogs and other layers you build."
            center={false}
            code={`<Drawer open={open} onOpenChange={setOpen} title="Filters">…</Drawer>`}
          >
            <Button variant="outline" onClick={() => setOpen(true)}>
              Open drawer
            </Button>
            <Drawer open={open} onOpenChange={setOpen} title="Filters">
              <p style={{ margin: 0 }}>The page behind is dimmed by the overlay.</p>
            </Drawer>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use an overlay behind anything that asks people to finish a task before going back to the page, such as a drawer or a dialog."
          tips={[
            'Pair it with focus handling. The overlay is only the dark layer, it does not trap focus.',
            'Let people close the layer by pressing Escape or the overlay itself.',
            'Use one overlay at a time.',
          ]}
          doIt={{
            title: 'dim the page behind a drawer.',
            node: <p style={{ margin: 0 }}>Drawer with overlay</p>,
          }}
          dont={{
            title: 'stack two overlays.',
            node: <p style={{ margin: 0 }}>Overlay on an overlay</p>,
          }}
          related="Drawer for a side panel."
        />
      }
      api={
        <Api
          names="Overlay"
          tables={[
            {
              title: 'Overlay props',
              props: [
                {
                  name: 'position',
                  type: "'fixed' | 'absolute'",
                  def: "'fixed'",
                  desc: '"fixed" covers the screen. "absolute" covers the nearest positioned parent.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ---------------------------------------------------------------------- Slot */
export function SlotPage() {
  return (
    <ComponentPage
      slug="components/slot"
      meta={{
        names: 'Slot',
        source: 'Slot',
        kind: 'slot',
        added: 'Slot: a placeholder for another component.',
      }}
      examples={
        <>
          <Example
            title="Default"
            desc="With nothing inside, a Slot shows its placeholder. Put a component inside and the placeholder goes away."
            center={false}
            code={`<Slot />
<Slot><Button>Save</Button></Slot>`}
          >
            <div className="dx-row" style={{ gap: 32 }}>
              <Slot />
              <Slot>
                <Button>Save</Button>
              </Slot>
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a slot in a layout or a template to mark where another component goes, so the design still reads before the real content is ready."
          tips={[
            'Change the label to say what belongs there, such as “Add a chart”.',
            'Replace every slot before you ship.',
            'Use it in the Figma file to swap in a component without detaching anything.',
          ]}
          doIt={{
            title: 'say what belongs in the slot.',
            node: <Slot label="Add a chart" />,
          }}
          dont={{
            title: 'leave a slot in a finished screen.',
            node: <Slot />,
          }}
          related="Drawer and Table for places that often hold slots."
        />
      }
      api={
        <Api
          names="Slot"
          tables={[
            {
              title: 'Slot props',
              props: [
                {
                  name: 'children',
                  type: 'ReactNode',
                  desc: 'What goes in the slot. Leave empty for the placeholder.',
                },
                {
                  name: 'label',
                  type: 'string',
                  def: "'Swap with another component'",
                  desc: 'Text in the placeholder.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}
