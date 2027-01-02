'use client';
import type { ReactNode } from 'react';
import {
  Alert,
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  Checkbox,
  Chip,
  NumberStepper,
  Radio,
  RadioGroup,
  SearchField,
  Tab,
  TabList,
  Tabs,
  TextArea,
  TextField,
  Toast,
  Toggle,
} from '../ui';

const noop = () => {};
type Item = { label: string; node: ReactNode };
type Scene = { title: string; text: string; wide?: boolean; items: Item[] };

const crumbs = [{ label: 'Home' }, { label: 'Team' }, { label: 'Ada' }];
const tabsOf = (type: 'underline' | 'tonal' | 'filled') => (
  <Tabs type={type} defaultValue="a">
    <TabList aria-label={type}>
      <Tab value="a">Overview</Tab>
      <Tab value="b">Activity</Tab>
    </TabList>
  </Tabs>
);
const STATUS = ['neutral', 'success', 'warning', 'error', 'info'] as const;
const cap = (s: string) => s[0].toUpperCase() + s.slice(1);

/** The real components, one of each variant. Only for components that have variants worth seeing. */
const SCENES: Record<string, Scene> = {
  'components/button': {
    title: 'Variants',
    text: 'Four variants. Use filled for the main action and the others for less important ones.',
    items: [
      { label: 'Filled', node: <Button>Save</Button> },
      { label: 'Tonal', node: <Button variant="tonal">Save</Button> },
      { label: 'Outline', node: <Button variant="outline">Save</Button> },
      { label: 'Text', node: <Button variant="text">Save</Button> },
    ],
  },
  'components/alert': {
    title: 'Types',
    wide: true,
    text: 'Five statuses, each with its own colour and icon.',
    items: STATUS.map((s) => ({
      label: cap(s),
      node: (
        <Alert status={s} heading={cap(s)} onClose={() => undefined}>
          A short message.
        </Alert>
      ),
    })),
  },
  'components/toast': {
    title: 'Types',
    wide: true,
    text: 'Five statuses, the same as alert.',
    items: STATUS.map((s) => ({
      label: cap(s),
      node: (
        <Toast status={s} onClose={() => undefined}>
          {cap(s)} message
        </Toast>
      ),
    })),
  },
  'components/badge': {
    title: 'Types',
    text: 'Five types. Pick the colour that matches the meaning.',
    items: (['neutral', 'info', 'success', 'warning', 'error'] as const).map((t) => ({
      label: cap(t),
      node: <Badge type={t}>{cap(t)}</Badge>,
    })),
  },
  'components/chip': {
    title: 'Variants',
    text: 'A plain chip, one with a remove button and one in the small size.',
    items: [
      { label: 'Plain', node: <Chip>Design</Chip> },
      { label: 'Removable', node: <Chip onRemove={noop}>Design</Chip> },
      { label: 'Small', node: <Chip size="sm">Design</Chip> },
    ],
  },
  'components/tabs': {
    title: 'Types',
    wide: true,
    text: 'Three types: underline, tonal and filled.',
    items: [
      { label: 'Underline', node: tabsOf('underline') },
      { label: 'Tonal', node: tabsOf('tonal') },
      { label: 'Filled', node: tabsOf('filled') },
    ],
  },
  'components/avatar': {
    title: 'Sizes',
    text: 'Three sizes. With no photo, the initials show.',
    items: (['sm', 'md', 'lg'] as const).map((s) => ({
      label: { sm: 'Small', md: 'Medium', lg: 'Large' }[s],
      node: <Avatar name="Ada Lovelace" size={s} />,
    })),
  },
  'components/toggle': {
    title: 'States',
    text: 'Off, on and disabled.',
    items: [
      { label: 'Off', node: <Toggle label="Notifications" /> },
      { label: 'On', node: <Toggle label="Notifications" defaultChecked /> },
      { label: 'Disabled', node: <Toggle label="Notifications" disabled /> },
    ],
  },
  'components/checkbox': {
    title: 'States',
    text: 'Unchecked, checked, mixed, error and disabled.',
    items: [
      { label: 'Unchecked', node: <Checkbox label="Email me" /> },
      { label: 'Checked', node: <Checkbox label="Email me" defaultChecked /> },
      { label: 'Mixed', node: <Checkbox label="Email me" indeterminate /> },
      { label: 'Error', node: <Checkbox label="Email me" error /> },
      { label: 'Disabled', node: <Checkbox label="Email me" disabled /> },
    ],
  },
  'components/radio': {
    title: 'States',
    text: 'Unselected, selected and disabled.',
    items: [
      {
        label: 'Unselected',
        node: (
          <RadioGroup label="Plan" value="" onChange={noop}>
            <Radio value="a" label="Team" />
          </RadioGroup>
        ),
      },
      {
        label: 'Selected',
        node: (
          <RadioGroup label="Plan" value="a" onChange={noop}>
            <Radio value="a" label="Team" />
          </RadioGroup>
        ),
      },
      {
        label: 'Disabled',
        node: (
          <RadioGroup label="Plan" value="a" onChange={noop}>
            <Radio value="a" label="Team" disabled />
          </RadioGroup>
        ),
      },
    ],
  },
  'components/text-field': {
    title: 'States',
    wide: true,
    text: 'Empty, filled, error and disabled.',
    items: [
      { label: 'Empty', node: <TextField label="Name" placeholder="Ada Lovelace" readOnly /> },
      { label: 'Filled', node: <TextField label="Name" defaultValue="Ada Lovelace" readOnly /> },
      {
        label: 'Error',
        node: (
          <TextField
            label="Name"
            defaultValue="Ada"
            error
            supportingText="Enter a full name."
            readOnly
          />
        ),
      },
      { label: 'Disabled', node: <TextField label="Name" placeholder="Ada Lovelace" disabled /> },
    ],
  },
  'components/text-area': {
    title: 'States',
    wide: true,
    text: 'Empty, filled, error and disabled.',
    items: [
      {
        label: 'Empty',
        node: <TextArea label="Notes" placeholder="Write here" rows={2} readOnly />,
      },
      {
        label: 'Filled',
        node: <TextArea label="Notes" defaultValue="Ready to ship." rows={2} readOnly />,
      },
      {
        label: 'Error',
        node: <TextArea label="Notes" error supportingText="Add a note." rows={2} readOnly />,
      },
      {
        label: 'Disabled',
        node: <TextArea label="Notes" placeholder="Write here" rows={2} disabled />,
      },
    ],
  },
  'components/search-field': {
    title: 'Sizes',
    wide: true,
    text: 'A small and a large size, with or without a search button.',
    items: [
      {
        label: 'Small',
        node: <SearchField value="" onChange={noop} placeholder="Search" size="sm" />,
      },
      {
        label: 'Large',
        node: <SearchField value="" onChange={noop} placeholder="Search" size="lg" />,
      },
      {
        label: 'With button',
        node: <SearchField value="" onChange={noop} placeholder="Search" size="lg" withButton />,
      },
    ],
  },
  'components/breadcrumbs': {
    title: 'Sizes',
    wide: true,
    text: 'A small and a large size.',
    items: [
      { label: 'Small', node: <Breadcrumbs items={crumbs} size="sm" /> },
      { label: 'Large', node: <Breadcrumbs items={crumbs} size="lg" /> },
    ],
  },
  'components/number-stepper': {
    title: 'States',
    text: 'Default, error and disabled.',
    items: [
      { label: 'Default', node: <NumberStepper label="Seats" value={3} onChange={noop} /> },
      { label: 'Error', node: <NumberStepper label="Seats" value={3} onChange={noop} error /> },
      {
        label: 'Disabled',
        node: <NumberStepper label="Seats" value={3} onChange={noop} disabled />,
      },
    ],
  },
};

export const hasVariants = (slug: string) => slug in SCENES;

export default function VariantStrip({ slug }: { slug: string }) {
  const s = SCENES[slug];
  if (!s) return null;
  return (
    <>
      <h2 id={s.title.toLowerCase()}>{s.title}</h2>
      <p>{s.text}</p>
      <div className={`ov__variants${s.wide ? ' ov__variants--wide' : ''}`}>
        {s.items.map((i) => (
          <figure key={i.label} className="ov__v">
            <div className="ov__vpv" {...({ inert: true } as object)}>
              {i.node}
            </div>
            <figcaption>{i.label}</figcaption>
          </figure>
        ))}
      </div>
    </>
  );
}
