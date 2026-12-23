'use client';
import type { CSSProperties, ReactNode } from 'react';
import {
  Bell,
  CaretDown,
  Check,
  Gear,
  House,
  Plus,
  Trash,
  UsersThree,
  MagnifyingGlass,
  Heart,
  Star,
  PencilSimple,
  X,
  Funnel,
  Eye,
  Pause,
  figmaIconNames,
  Activity,
  Clear,
  Dashboard,
  NotificationCircle,
  Paper,
  PxIcon,
  type Icon,
} from '@pixxels/icons';
import { Button, Chip, IconButton, TextField } from '../ui';

const tx = (n: string, strong = false): CSSProperties => ({
  margin: 0,
  fontSize: `var(--px-text-${n}-size)`,
  lineHeight: `var(--px-text-${n}-line-height)`,
  fontWeight: `var(--px-text-${n}-${strong ? 'weight-emphasized' : 'weight'})` as unknown as number,
  color: 'var(--px-color-on-surface)',
});

type Note = { token: string; use: string };

function Scene({ name, notes, children }: { name: string; notes: Note[]; children: ReactNode }) {
  return (
    <div className="dx-ts dx-sp dx-icn">
      <div className="dx-ts__stage" role="img" aria-label={`${name} example with icons`}>
        <div inert>{children}</div>
      </div>
      <div className="dx-ts__notes">
        <b>{name}</b>
        <ul className="dx-sp__notes">
          {notes.map((x) => (
            <li key={x.token + x.use}>
              <code>{x.token}</code>
              <span>{x.use}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const Row = ({ children }: { children: ReactNode }) => (
  <div className="dx-icn__row">{children}</div>
);

const Cap = ({ children }: { children: ReactNode }) => (
  <span className="dx-icn__cap">{children}</span>
);

/** The three sizes, in real components. */
export function IconSizes() {
  return (
    <Scene
      name="Sizes"
      notes={[
        { token: '16px', use: 'Small marks inside a control: a check, a caret, a pause button.' },
        { token: '20px', use: 'The default. Chips, text fields, and small buttons.' },
        { token: '24px', use: 'Medium and large buttons, and icons that stand on their own.' },
      ]}
    >
      <div className="dx-icn__stack">
        <Row>
          {[16, 20, 24].map((s) => (
            <span key={s} className="dx-icn__size">
              <PxIcon icon={Bell} size={s} />
              <Cap>{s}px</Cap>
            </span>
          ))}
        </Row>
        <Row>
          <Button size="sm" leftIcon={Plus}>
            Add
          </Button>
          <Button size="md" leftIcon={Plus}>
            Add
          </Button>
          <Button size="lg" leftIcon={Plus}>
            Add
          </Button>
        </Row>
        <Row>
          <Chip leadingIcon={Star} caret>
            Starred
          </Chip>
          <div style={{ width: 220 }}>
            <TextField
              label="Search"
              placeholder="Find a file"
              trailingIcon={MagnifyingGlass}
              tabIndex={-1}
            />
          </div>
        </Row>
      </div>
    </Scene>
  );
}

/** Regular for the normal state, fill for the active one. */
export function IconWeights() {
  const items: [Icon, string, boolean][] = [
    [House, 'Home', true],
    [UsersThree, 'Team', false],
    [Bell, 'Alerts', false],
    [Gear, 'Settings', false],
  ];
  return (
    <Scene
      name="Weights"
      notes={[
        { token: 'regular', use: 'The default weight. Use it for everything at rest.' },
        { token: 'fill', use: 'Marks the active item, such as the page you are on.' },
      ]}
    >
      <div className="dx-icn__nav">
        {items.map(([I, label, on]) => (
          <span key={label} className={`dx-icn__item${on ? ' is-on' : ''}`}>
            <PxIcon icon={I} size={24} weight={on ? 'fill' : 'regular'} />
            {label}
          </span>
        ))}
      </div>
    </Scene>
  );
}

/** Icons follow the text colour around them. */
export function IconColour() {
  const rows: [string, string, string][] = [
    ['on-surface', 'Default', 'var(--px-color-on-surface)'],
    ['on-surface-variant', 'Secondary', 'var(--px-color-on-surface-variant)'],
    ['primary', 'Action', 'var(--px-color-primary)'],
    ['error', 'Problem', 'var(--px-color-error)'],
    ['success', 'Done', 'var(--px-color-success)'],
  ];
  return (
    <Scene
      name="Colour"
      notes={[
        { token: 'currentColor', use: 'The icon takes the colour of the text next to it.' },
        {
          token: 'status',
          use: 'Use error, success and warning only when the text says the same.',
        },
      ]}
    >
      <div className="dx-icn__stack">
        {rows.map(([tok, text, c]) => (
          <span key={tok} className="dx-icn__line" style={{ color: c }}>
            <PxIcon icon={tok === 'error' ? X : tok === 'success' ? Check : Bell} size={20} />
            <span style={{ ...tx('label-lg'), color: 'inherit' }}>{text}</span>
            <Cap>{tok}</Cap>
          </span>
        ))}
      </div>
    </Scene>
  );
}

/** Icon and text together. */
export function IconWithText() {
  return (
    <Scene
      name="With text"
      notes={[
        { token: 'leftIcon', use: 'Before the label. Use for the action itself.' },
        { token: 'rightIcon', use: 'After the label. Use for direction or a menu.' },
        { token: 'IconButton', use: 'Icon alone. A label is required for screen readers.' },
      ]}
    >
      <Row>
        <Button variant="outline" leftIcon={PencilSimple}>
          Edit
        </Button>
        <Button variant="tonal" rightIcon={CaretDown}>
          Sort
        </Button>
        <IconButton icon={Funnel} label="Filter" variant="outline" tabIndex={-1} />
        <IconButton icon={Trash} label="Delete" variant="text" tabIndex={-1} />
      </Row>
    </Scene>
  );
}

/* Do and don't pairs */

const Bare = ({ icon, w = 'regular' }: { icon: Icon; w?: 'regular' | 'fill' }) => (
  <span className="dx-icn__bare">
    <PxIcon icon={icon} size={24} weight={w} />
  </span>
);

export function LabelPair({ good }: { good: boolean }) {
  return good ? (
    <Row>
      <Button variant="outline" leftIcon={Trash}>
        Delete
      </Button>
      <Button variant="outline" leftIcon={PencilSimple}>
        Rename
      </Button>
    </Row>
  ) : (
    <Row>
      <Bare icon={Eye} />
      <Bare icon={Heart} />
      <Bare icon={Pause} />
    </Row>
  );
}

export function WeightPair({ good }: { good: boolean }) {
  const set: [Icon, 'regular' | 'fill'][] = good
    ? [
        [House, 'fill'],
        [UsersThree, 'regular'],
        [Bell, 'regular'],
        [Gear, 'regular'],
      ]
    : [
        [House, 'fill'],
        [UsersThree, 'fill'],
        [Bell, 'regular'],
        [Gear, 'fill'],
      ];
  return (
    <Row>
      {set.map(([I, w], i) => (
        <Bare key={i} icon={I} w={w} />
      ))}
    </Row>
  );
}

export function MeaningPair({ good }: { good: boolean }) {
  return (
    <Row>
      <Button variant="outline" leftIcon={good ? Trash : Heart}>
        Delete
      </Button>
    </Row>
  );
}

export function SizePair({ good }: { good: boolean }) {
  return (
    <Row>
      <Button size="md" leftIcon={Plus}>
        Add
      </Button>
      {!good && (
        <span className="dx-icn__off">
          <PxIcon icon={Plus} size={40} />
        </span>
      )}
    </Row>
  );
}

/* Figma-only icons and the name map */

const mine: [string, Icon][] = [
  ['Activity', Activity as Icon],
  ['Clear', Clear as Icon],
  ['Dashboard', Dashboard as Icon],
  ['NotificationCircle', NotificationCircle as Icon],
  ['Paper', Paper as Icon],
];

export function FigmaOnly() {
  return (
    <ul className="dx-icn__only">
      {mine.map(([n, I]) => (
        <li key={n}>
          <PxIcon icon={I} size={24} />
          <span>{n}</span>
        </li>
      ))}
    </ul>
  );
}

const nameOf = (I: Icon) =>
  ((I as unknown as { displayName?: string }).displayName ?? '').replace(/Icon$/, '');

export function FigmaMap() {
  const rows = Object.entries(figmaIconNames).filter(([n]) => !mine.some(([m]) => m === n));
  return (
    <div className="dx-icn__map">
      <table>
        <thead>
          <tr>
            <th scope="col">Name in Figma</th>
            <th scope="col">Icon</th>
            <th scope="col">Name in code</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([n, I]) => (
            <tr key={n}>
              <td>
                <code>{n}</code>
              </td>
              <td>
                <PxIcon icon={I} size={20} />
              </td>
              <td>
                <code>{nameOf(I)}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
