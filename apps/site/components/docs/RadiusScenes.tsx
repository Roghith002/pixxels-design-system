'use client';
import type { CSSProperties, ReactNode } from 'react';
import { Avatar, Badge, Button, Checkbox, Chip, TextField, Toggle } from '../ui';

const tx = (n: string, strong = false): CSSProperties => ({
  margin: 0,
  fontSize: `var(--px-text-${n}-size)`,
  lineHeight: `var(--px-text-${n}-line-height)`,
  fontWeight: `var(--px-text-${n}-${strong ? 'weight-emphasized' : 'weight'})` as unknown as number,
  color: 'var(--px-color-on-surface)',
});

const r = (n: string) => `var(--px-radius-${n})`;
const noop = () => {};

type Note = { token: string; use: string };

function Scene({ name, notes, children }: { name: string; notes: Note[]; children: ReactNode }) {
  return (
    <div className="dx-ts dx-sp">
      <div className="dx-ts__stage" role="img" aria-label={`${name} example with corner radii`}>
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

/** A plain surface with a chosen corner. */
const Surface = ({
  radius,
  pad,
  children,
  tone = 'plain',
  style,
}: {
  radius: string;
  pad: number;
  children?: ReactNode;
  tone?: 'plain' | 'tint';
  style?: CSSProperties;
}) => (
  <div
    className={`dx-rd__surface${tone === 'tint' ? ' dx-rd__surface--tint' : ''}`}
    style={{ borderRadius: radius, padding: pad, ...style }}
  >
    {children}
  </div>
);

export function SmallScene() {
  return (
    <Scene
      name="Form controls"
      notes={[
        { token: 'radius-2xs', use: 'The box of a checkbox' },
        { token: 'radius-xs', use: 'A text field and a button' },
      ]}
    >
      <div className="dx-rd__stack">
        <TextField label="Email" defaultValue="ava@example.com" aria-label="Email example" />
        <Checkbox label="Send me updates" defaultChecked />
        <div className="dx-rd__row">
          <Button variant="outline">Cancel</Button>
          <Button>Save</Button>
        </div>
      </div>
    </Scene>
  );
}

export function MediumScene() {
  return (
    <Scene
      name="Badge and card"
      notes={[
        { token: 'radius-sm', use: 'A badge or a tooltip' },
        { token: 'radius-lg', use: 'A card that holds other things' },
        { token: 'radius-xs', use: 'The button inside the card' },
      ]}
    >
      <Surface radius={r('lg')} pad={16} style={{ display: 'grid', gap: 12 }}>
        <span>
          <Badge type="success">Active</Badge>
        </span>
        <p style={tx('title-md', true)}>Team workspace</p>
        <p style={tx('body-md')}>Share files and plans with everyone on your team.</p>
        <span>
          <Button variant="outline">Open workspace</Button>
        </span>
      </Surface>
    </Scene>
  );
}

export function LargeScene() {
  return (
    <Scene
      name="A large panel"
      notes={[
        { token: 'radius-2xl', use: 'The panel, a large surface' },
        { token: 'radius-sm', use: 'The tile inside it, 24 minus 16' },
      ]}
    >
      <Surface radius={r('2xl')} pad={16} style={{ display: 'grid', gap: 12 }}>
        <Surface radius={r('sm')} pad={0} tone="tint" style={{ height: 72 }} />
        <p style={tx('title-md', true)}>Plan your next launch</p>
        <p style={tx('body-md')}>Bring tasks, files and people into one place.</p>
      </Surface>
    </Scene>
  );
}

export function FullScene() {
  return (
    <Scene
      name="Pills and circles"
      notes={[
        { token: 'radius-full', use: 'An avatar, always a circle' },
        { token: 'radius-full', use: 'A chip and a toggle, ends fully round' },
      ]}
    >
      <div className="dx-rd__stack">
        <div className="dx-rd__row">
          <Avatar name="Ava Martin" size="lg" />
          <Chip onRemove={noop}>Design</Chip>
        </div>
        <Toggle label="Show hidden files" />
      </div>
    </Scene>
  );
}

/** Three sizes of shape, each with a corner that suits it. */
export function MatchScene() {
  const items = [
    { w: 72, h: 40, token: 'xs', label: '4px' },
    { w: 96, h: 88, token: 'lg', label: '16px' },
    { w: 120, h: 128, token: '2xl', label: '24px' },
  ];
  return (
    <Scene
      name="Bigger shape, bigger corner"
      notes={[
        { token: 'radius-xs', use: 'A control about 40px tall' },
        { token: 'radius-lg', use: 'A card about 100px tall' },
        { token: 'radius-2xl', use: 'A panel over 130px tall' },
      ]}
    >
      <div className="dx-rd__sizes">
        {items.map((i) => (
          <span key={i.token}>
            <i style={{ width: i.w, height: i.h, borderRadius: r(i.token) }} />
            <b>{i.label}</b>
          </span>
        ))}
      </div>
    </Scene>
  );
}

/** A card with an image inside, with the sum drawn on it. */
export function NestedScene() {
  return (
    <Scene
      name="A card with an image"
      notes={[
        { token: 'radius-lg', use: 'The card, 16px' },
        { token: 'space-8', use: 'The padding between the card edge and the image' },
        { token: 'radius-sm', use: 'The image, 16 minus 8 is 8px' },
      ]}
    >
      <div className="dx-rd__nest">
        <Surface radius={r('lg')} pad={8}>
          <Surface radius={r('sm')} pad={0} tone="tint" style={{ height: 96 }} />
          <div style={{ padding: '12px 8px 8px', display: 'grid', gap: 4 }}>
            <p style={tx('title-md', true)}>Studio Lisbon</p>
            <p style={tx('body-md')}>Open from 9am to 6pm.</p>
          </div>
        </Surface>
        <p className="dx-rd__sum" aria-hidden="true">
          <code>16</code> − <code>8</code> = <code>8</code>
        </p>
      </div>
    </Scene>
  );
}

/** A focus ring drawn around real controls. It is a 4px halo that follows the corner. */
export function FocusScene() {
  return (
    <Scene
      name="Focus ring on a button and a pill"
      notes={[
        { token: 'radius-xs', use: 'The button, 4px. The ring’s outer corner is 8px.' },
        { token: 'radius-full', use: 'The pill. The ring stays fully round.' },
        { token: 'focus-ring', use: 'A 4px halo around the edge' },
      ]}
    >
      <div className="dx-rd__row dx-rd__row--ring">
        <span className="dx-rd__ring" style={{ borderRadius: r('xs') }}>
          <Button>Save</Button>
        </span>
        <span className="dx-rd__ring" style={{ borderRadius: r('full') }}>
          <Chip onRemove={noop}>Design</Chip>
        </span>
      </div>
    </Scene>
  );
}

/** A pair of cards for the do and don't blocks: nested corners. */
export function NestedPair({ good }: { good: boolean }) {
  return (
    <Surface radius={r('lg')} pad={12} style={{ width: 200 }}>
      <Surface radius={good ? r('sm') : r('lg')} pad={0} tone="tint" style={{ height: 72 }} />
    </Surface>
  );
}

/** A row of buttons, with the same corner or with mixed corners. */
export function ButtonPair({ good }: { good: boolean }) {
  const radii = good ? ['xs', 'xs', 'xs'] : ['none', 'xs', 'full'];
  return (
    <div className="dx-rd__row">
      {radii.map((n, i) => (
        <Button
          key={i}
          variant={i === 2 ? 'filled' : 'outline'}
          style={{ borderRadius: r(n) }}
          tabIndex={-1}
        >
          {['Back', 'Skip', 'Next'][i]}
        </Button>
      ))}
    </div>
  );
}

/** A big corner and a small corner on the same card, to show the two sums. */
export function CornerPair({ good }: { good: boolean }) {
  return (
    <Surface radius={good ? r('lg') : r('full')} pad={16} style={{ width: 200 }}>
      <span style={{ ...tx('title-md', true), display: 'block' }}>Studio Lisbon</span>
      <span style={{ ...tx('body-md'), display: 'block' }}>Open from 9am to 6pm.</span>
    </Surface>
  );
}
