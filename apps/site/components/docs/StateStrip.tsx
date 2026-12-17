'use client';
import type { CSSProperties, ReactNode } from 'react';
import { Button, Checkbox, TextField, Toggle } from '../ui';

type Item = [string, ReactNode];

/*
 * Hover and focus cannot be switched on from code, so for the Button they are drawn with the same
 * values the library uses (a medium shadow for hover, the focus ring for focus). Every other state
 * below is a real property of the component.
 */
const hover: CSSProperties = { boxShadow: 'var(--px-shadow-down-md)' };
const focus: CSSProperties = { boxShadow: '0 0 0 4px var(--px-color-focus-ring)' };

const STRIPS: Record<string, Item[]> = {
  button: [
    ['Default', <Button key="a">Save</Button>],
    [
      'Hover',
      <Button key="b" style={hover}>
        Save
      </Button>,
    ],
    [
      'Focus',
      <Button key="c" style={focus}>
        Save
      </Button>,
    ],
    [
      'Disabled',
      <Button key="d" disabled>
        Save
      </Button>,
    ],
  ],
  'text-field': [
    ['Default', <TextField key="a" aria-label="Name" placeholder="Name" />],
    ['Filled', <TextField key="b" aria-label="Name" defaultValue="Maya Johnson" />],
    ['Error', <TextField key="c" aria-label="Name" defaultValue="Maya" error />],
    ['Disabled', <TextField key="d" aria-label="Name" placeholder="Name" disabled />],
  ],
  checkbox: [
    ['Unchecked', <Checkbox key="a" aria-label="Option" />],
    ['Checked', <Checkbox key="b" aria-label="Option" defaultChecked />],
    ['Mixed', <Checkbox key="c" aria-label="Option" indeterminate />],
    ['Disabled', <Checkbox key="d" aria-label="Option" disabled />],
  ],
  toggle: [
    ['Off', <Toggle key="a" aria-label="Setting" />],
    ['On', <Toggle key="b" aria-label="Setting" defaultChecked />],
    ['Disabled off', <Toggle key="c" aria-label="Setting" disabled />],
    ['Disabled on', <Toggle key="d" aria-label="Setting" disabled defaultChecked />],
  ],
};

export function hasStrip(slug: string) {
  return slug in STRIPS;
}

/** A row of the component's states, floating at the bottom of the hero. For show only. */
export default function StateStrip({ slug }: { slug: string }) {
  const items = STRIPS[slug];
  if (!items) return null;
  return (
    <div className="hs-strip" inert aria-hidden="true">
      {items.map(([label, node]) => (
        <div key={label} className="hs-strip__item">
          <div className="hs-strip__demo">{node}</div>
          <small>{label}</small>
        </div>
      ))}
    </div>
  );
}
