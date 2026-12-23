'use client';
import type { CSSProperties, ReactNode } from 'react';
import { Button, Chip } from '../ui';

const tx = (n: string, strong = false): CSSProperties => ({
  margin: 0,
  fontSize: `var(--px-text-${n}-size)`,
  lineHeight: `var(--px-text-${n}-line-height)`,
  fontWeight: `var(--px-text-${n}-${strong ? 'weight-emphasized' : 'weight'})` as unknown as number,
  color: 'var(--px-color-on-surface)',
});

const sh = (n: string) => `var(--px-shadow-${n})`;
const noop = () => {};

type Note = { token: string; use: string };

function Scene({ name, notes, children }: { name: string; notes: Note[]; children: ReactNode }) {
  return (
    <div className="dx-ts dx-sp dx-el">
      <div className="dx-ts__stage" role="img" aria-label={`${name} example with shadows`}>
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

/** A white surface with a chosen shadow and an optional border. */
const Card = ({
  shadow,
  border,
  children,
  style,
}: {
  shadow?: string;
  border?: boolean;
  children?: ReactNode;
  style?: CSSProperties;
}) => (
  <div
    className="dx-el__card"
    style={{
      boxShadow: shadow ? sh(shadow) : 'none',
      border: border ? '1px solid var(--px-color-outline-2)' : '1px solid transparent',
      ...style,
    }}
  >
    {children}
  </div>
);

const Lines = ({ title, text }: { title: string; text: string }) => (
  <>
    <span style={{ ...tx('title-sm', true), display: 'block' }}>{title}</span>
    <span style={{ ...tx('body-sm'), display: 'block' }}>{text}</span>
  </>
);

export function LowScene() {
  return (
    <Scene
      name="Two cards"
      notes={[
        { token: 'border', use: 'A flat card, set apart by a line' },
        { token: 'shadow-down-sm', use: 'A card lifted slightly off the page' },
      ]}
    >
      <div className="dx-el__pair">
        <Card border>
          <Lines title="Flat" text="Set apart by a border." />
        </Card>
        <Card shadow="down-sm">
          <Lines title="Lifted" text="Set apart by a shadow." />
        </Card>
      </div>
    </Scene>
  );
}

export function MediumScene() {
  return (
    <Scene
      name="Hover, menu and toast"
      notes={[
        { token: 'shadow-down-md', use: 'A button or chip on hover' },
        { token: 'shadow-down-md', use: 'A menu or a dropdown list' },
        { token: 'shadow-down-lg', use: 'A toast' },
      ]}
    >
      <div className="dx-el__stack">
        <div className="dx-el__row">
          <span className="dx-el__lift" style={{ boxShadow: sh('down-md'), borderRadius: 4 }}>
            <Button variant="outline">Hovered</Button>
          </span>
          <span className="dx-el__lift" style={{ boxShadow: sh('down-md'), borderRadius: 4 }}>
            <Chip onRemove={noop}>Design</Chip>
          </span>
        </div>
        <Card shadow="down-md" style={{ padding: 4 }}>
          {['Rename', 'Duplicate', 'Move to…'].map((l) => (
            <span key={l} className="dx-el__item" style={tx('body-md')}>
              {l}
            </span>
          ))}
        </Card>
        <Card shadow="down-lg">
          <Lines title="Changes saved" text="Your edits are live." />
        </Card>
      </div>
    </Scene>
  );
}

export function HighScene() {
  return (
    <Scene
      name="A drawer over a scrim"
      notes={[
        { token: 'color-scrim', use: 'Dims the page behind the drawer' },
        { token: 'shadow-down-3xl', use: 'The drawer panel, the highest layer' },
      ]}
    >
      <div className="dx-el__screen">
        <div className="dx-el__page">
          <i />
          <i />
          <i />
        </div>
        <div className="dx-el__scrim" />
        <div className="dx-el__drawer" style={{ boxShadow: sh('down-3xl') }}>
          <Lines title="Filters" text="Narrow the list." />
        </div>
      </div>
    </Scene>
  );
}

export function UpScene() {
  return (
    <Scene
      name="A bar on the bottom edge"
      notes={[{ token: 'shadow-up-md', use: 'Casts upward, onto the content above the bar' }]}
    >
      <div className="dx-el__screen dx-el__screen--short">
        <div className="dx-el__page">
          <i />
          <i />
        </div>
        <div className="dx-el__bar" style={{ boxShadow: sh('up-md') }}>
          <Button variant="outline">Cancel</Button>
          <Button>Save</Button>
        </div>
      </div>
    </Scene>
  );
}

/** A page with a card and a menu above it, each at its own level. */
export function LayersScene() {
  return (
    <Scene
      name="Layers in one screen"
      notes={[
        { token: 'none', use: 'The page, with no shadow' },
        { token: 'border', use: 'The card, a flat group of content' },
        { token: 'shadow-down-md', use: 'The menu, above the card' },
      ]}
    >
      <div className="dx-el__layers">
        <Card border>
          <Lines title="Studio Lisbon" text="Open from 9am to 6pm." />
          <span className="dx-el__more">
            <Button variant="outline">Actions</Button>
          </span>
        </Card>
        <Card
          shadow="down-md"
          style={{ padding: 4, width: 150, marginLeft: 'auto', marginTop: -6 }}
        >
          {['Edit', 'Share', 'Delete'].map((l) => (
            <span key={l} className="dx-el__item" style={tx('body-md')}>
              {l}
            </span>
          ))}
        </Card>
      </div>
    </Scene>
  );
}

/** Rest and hover, on a button and a chip. */
export function HoverScene() {
  return (
    <Scene
      name="Rest and hover"
      notes={[
        { token: 'rest', use: 'No shadow' },
        { token: 'shadow-down-md', use: 'Hover adds a soft shadow' },
        { token: 'pressed', use: 'The shadow is removed again' },
      ]}
    >
      <div className="dx-el__stack">
        <div className="dx-el__row">
          <span className="dx-el__lift">
            <Button variant="outline">Rest</Button>
          </span>
          <span className="dx-el__lift" style={{ boxShadow: sh('down-md'), borderRadius: 4 }}>
            <Button variant="outline">Hover</Button>
          </span>
        </div>
        <div className="dx-el__row">
          <span className="dx-el__lift">
            <Chip onRemove={noop}>Design</Chip>
          </span>
          <span className="dx-el__lift" style={{ boxShadow: sh('down-md'), borderRadius: 4 }}>
            <Chip onRemove={noop}>Design</Chip>
          </span>
        </div>
      </div>
    </Scene>
  );
}

/** Three ways to set one surface apart from another. */
export function SeparateScene() {
  const bar: CSSProperties = { ...tx('label-md', true), display: 'block', marginBottom: 4 };
  return (
    <Scene
      name="Three ways to separate a surface"
      notes={[
        { token: 'color-outline-2', use: 'A border' },
        { token: 'color-surface-container-high', use: 'A different surface colour' },
        { token: 'shadow-down-sm', use: 'A shadow' },
      ]}
    >
      <div className="dx-el__sep">
        <Card border>
          <span style={bar}>Border</span>
          <span style={tx('body-sm')}>A thin line.</span>
        </Card>
        <Card style={{ background: 'var(--px-color-surface-container-high)' }}>
          <span style={bar}>Colour</span>
          <span style={tx('body-sm')}>A darker tone.</span>
        </Card>
        <Card shadow="down-sm">
          <span style={bar}>Shadow</span>
          <span style={tx('body-sm')}>A soft edge.</span>
        </Card>
      </div>
    </Scene>
  );
}

/** For the do and don't blocks. */
export function GroupPair({ good }: { good: boolean }) {
  return (
    <div className="dx-el__group">
      {[0, 1, 2].map((i) => (
        <Card key={i} shadow={good ? undefined : 'down-xl'} border={good} style={{ height: 28 }} />
      ))}
    </div>
  );
}

export function MenuPair({ good }: { good: boolean }) {
  return (
    <Card shadow={good ? 'down-md' : 'down-3xl'} style={{ padding: 4, width: 130 }}>
      {['Edit', 'Share'].map((l) => (
        <span key={l} className="dx-el__item" style={tx('body-md')}>
          {l}
        </span>
      ))}
    </Card>
  );
}

export function EdgePair({ good }: { good: boolean }) {
  return (
    <div className="dx-el__white">
      <Card shadow={good ? 'down-sm' : 'down-xs'} border={good} style={{ width: 150 }}>
        <Lines title="Floating card" text="Above the page." />
      </Card>
    </div>
  );
}
