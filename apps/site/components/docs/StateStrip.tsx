'use client';
import type { ReactNode } from 'react';
import { Checkbox, TextField, Toggle } from '../ui';

type Item = [string, ReactNode];

const STRIPS: Record<string, Item[]> = {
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
