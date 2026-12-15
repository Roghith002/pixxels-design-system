import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Plus } from '@pixxels/icons';
import {
  Select,
  MultiSelect,
  ButtonDropdown,
  ChipDropdown,
  CheckboxDropdown,
  AdvancedSearch,
  DatePicker,
  DateRangePicker,
  DatePickerField,
  type DateRange,
  type SelectOption,
} from '..';

const col = { display: 'grid', gap: 32 } as const;
const row = { display: 'flex', gap: 24, alignItems: 'flex-start', flexWrap: 'wrap' } as const;

const meta: Meta = { title: 'Components/Pickers and search', parameters: { layout: 'padded' } };
export default meta;
type S = StoryObj;

const fruit: SelectOption[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'pear', label: 'Pear' },
  { value: 'plum', label: 'Plum' },
  { value: 'fig', label: 'Fig', disabled: true },
];

const Flag = ({ c }: { c: string }) => (
  <span
    aria-hidden="true"
    style={{ width: 24, height: 16, borderRadius: 2, background: c, display: 'inline-block' }}
  />
);
const countries: SelectOption[] = [
  { value: 'in', label: 'India', leading: <Flag c="#f28623" /> },
  { value: 'nz', label: 'New Zealand', leading: <Flag c="#00247d" /> },
  { value: 'lk', label: 'Sri Lanka', leading: <Flag c="#8d153a" /> },
];
const nested: SelectOption[] = [
  {
    value: 'fruit',
    label: 'Fruit',
    options: [
      { value: 'apple', label: 'Apple' },
      { value: 'pear', label: 'Pear' },
    ],
  },
  {
    value: 'veg',
    label: 'Vegetables',
    options: [{ value: 'kale', label: 'Kale' }],
  },
];

export const Dropdowns: S = {
  render: function Render() {
    const [a, setA] = useState<string | null>(null);
    const [b, setB] = useState<string[]>(['apple', 'pear']);
    const [c, setC] = useState<string | null>('in');
    const [d, setD] = useState<string[]>([]);
    const [chip, setChip] = useState<string>();
    const [all, setAll] = useState(false);
    return (
      <div style={{ ...col, width: 520, minHeight: 900 }}>
        <Select
          label="Single select"
          required
          options={fruit}
          value={a}
          onChange={setA}
          placeholder="Choose a fruit"
          supportingText="Pick one."
        />
        <MultiSelect label="Multi select" options={fruit} value={b} onChange={setB} />
        <Select label="Country" required options={countries} value={c} onChange={setC} />
        <MultiSelect label="Nested (multi select)" options={nested} value={d} onChange={setD} />
        <Select
          label="With an error"
          options={fruit}
          value={null}
          onChange={() => {}}
          error
          supportingText="This field is required."
        />
        <Select label="Disabled" options={fruit} value="apple" onChange={() => {}} disabled />
        <div style={row}>
          <ButtonDropdown
            leftIcon={Plus}
            items={[
              { value: 'f', label: 'New file' },
              { value: 'd', label: 'New folder' },
            ]}
            onSelect={() => {}}
          >
            Create
          </ButtonDropdown>
          <ChipDropdown
            items={[
              { value: 'w', label: 'This week' },
              { value: 'm', label: 'This month' },
            ]}
            value={chip}
            onChange={setChip}
          >
            Period
          </ChipDropdown>
          <CheckboxDropdown
            checked={all}
            onCheckedChange={setAll}
            items={[
              { value: 'all', label: 'Select all' },
              { value: 'none', label: 'Clear selection' },
            ]}
            onSelect={(v) => setAll(v === 'all')}
          />
        </div>
      </div>
    );
  },
};

export const AdvancedSearchStory: S = {
  name: 'Advanced Search',
  render: function Render() {
    const [q, setQ] = useState('');
    const [cat, setCat] = useState('name');
    return (
      <div style={{ width: 540, minHeight: 240 }}>
        <AdvancedSearch
          categories={[
            { value: 'name', label: 'Name' },
            { value: 'email', label: 'Email' },
            { value: 'role', label: 'Role' },
          ]}
          category={cat}
          onCategoryChange={setCat}
          value={q}
          onChange={setQ}
          placeholder="Search people"
        />
      </div>
    );
  },
};

const d = (y: number, m: number, day: number) => new Date(y, m, day);

export const DatePickers: S = {
  render: function Render() {
    const [one, setOne] = useState<Date | null>(null);
    const [two, setTwo] = useState<Date | null>(d(2025, 2, 15));
    const [r, setR] = useState<DateRange>({ start: d(2025, 2, 10), end: d(2025, 2, 18) });
    const [r2, setR2] = useState<DateRange>({ start: null, end: null });
    return (
      <div style={{ ...col, minHeight: 1300 }}>
        <div style={{ width: 332 }}>
          <DatePickerField
            label="Date"
            required
            value={one}
            onChange={setOne}
            supportingText="Type it or use the calendar."
          />
        </div>
        <div style={{ width: 332 }}>
          <DatePickerField
            label="With an error"
            value={null}
            onChange={() => {}}
            error
            supportingText="Pick a date."
          />
        </div>
        <div style={row}>
          <DatePicker value={two} onChange={setTwo} onClose={() => {}} />
          <DateRangePicker value={r} onChange={setR} />
        </div>
        <DateRangePicker
          value={r2}
          onChange={setR2}
          presets={[
            { label: 'Week one', range: { start: d(2025, 2, 3), end: d(2025, 2, 9) } },
            { label: 'Mid month', range: { start: d(2025, 2, 10), end: d(2025, 2, 20) } },
          ]}
        />
      </div>
    );
  },
};
