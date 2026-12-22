'use client';
import type { CSSProperties, ReactNode } from 'react';
import { Bell, File } from '@pixxels/icons';
import { Button, TextField } from '../ui';

const tx = (n: string, strong = false): CSSProperties => ({
  margin: 0,
  fontSize: `var(--px-text-${n}-size)`,
  lineHeight: `var(--px-text-${n}-line-height)`,
  fontWeight: `var(--px-text-${n}-${strong ? 'weight-emphasized' : 'weight'})` as unknown as number,
  color: 'var(--px-color-on-surface)',
});

/** A gap drawn at its real size, with its value beside it. */
function Gap({ v, h, quiet }: { v: number; h?: boolean; quiet?: boolean }) {
  return (
    <i
      className={`dx-sp__gap${h ? ' dx-sp__gap--h' : ''}`}
      style={h ? { width: v } : { height: v }}
      aria-hidden="true"
    >
      {!quiet && <b>{v}</b>}
    </i>
  );
}

type Note = { token: string; use: string };

function Scene({ name, notes, children }: { name: string; notes: Note[]; children: ReactNode }) {
  return (
    <div className="dx-ts dx-sp">
      <div className="dx-ts__stage" role="img" aria-label={`${name} example with measured spacing`}>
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

const Box = ({ children }: { children: ReactNode }) => <div className="dx-sp__box">{children}</div>;

/** Content with the card padding drawn on every side. */
function Padded({ pad, children }: { pad: number; children: ReactNode }) {
  return (
    <div className="dx-sp__card">
      <Gap v={pad} />
      <div className="dx-sp__row">
        <Gap v={pad} h quiet />
        <div className="dx-sp__fill">{children}</div>
        <Gap v={pad} h quiet />
      </div>
      <Gap v={pad} />
    </div>
  );
}

export function SmallScene() {
  return (
    <Scene
      name="Icon, label and buttons"
      notes={[
        { token: 'space-4', use: 'An icon and the label beside it' },
        { token: 'space-8', use: 'Neighbouring buttons in a group' },
        { token: 'space-24', use: 'One row and the next' },
      ]}
    >
      <Box>
        <div className="dx-sp__row dx-sp__row--c" style={{ paddingBottom: 14 }}>
          <Bell size={20} aria-hidden="true" />
          <Gap v={4} h />
          <p style={tx('label-lg', true)}>Notifications</p>
        </div>
        <Gap v={24} />
        <div className="dx-sp__row" style={{ paddingBottom: 14 }}>
          <Button variant="outline">Cancel</Button>
          <Gap v={8} h />
          <Button>Save</Button>
        </div>
      </Box>
    </Scene>
  );
}

export function MediumScene() {
  return (
    <Scene
      name="Card"
      notes={[
        { token: 'space-16', use: 'Padding on every side of the card' },
        { token: 'space-8', use: 'A title and the text under it' },
        { token: 'space-16', use: 'Text and the action below it' },
      ]}
    >
      <Padded pad={16}>
        <p style={tx('title-md', true)}>Team workspace</p>
        <Gap v={8} />
        <p style={tx('body-md')}>Share files and plans with everyone on your team.</p>
        <Gap v={16} />
        <Button variant="outline">Open workspace</Button>
      </Padded>
    </Scene>
  );
}

function FileRow({ name }: { name: string }) {
  return (
    <div className="dx-sp__file">
      <File size={20} aria-hidden="true" />
      <span style={tx('body-md')}>{name}</span>
    </div>
  );
}

export function LargeScene() {
  return (
    <Scene
      name="Page sections"
      notes={[
        { token: 'space-12', use: 'A section title and its list' },
        { token: 'space-8', use: 'Rows inside a list' },
        { token: 'space-40', use: 'One section and the next' },
      ]}
    >
      <Box>
        <p style={tx('title-md', true)}>Recent files</p>
        <Gap v={12} />
        <FileRow name="Q4 plan.pdf" />
        <Gap v={8} />
        <FileRow name="Brand kit.zip" />
        <Gap v={40} />
        <p style={tx('title-md', true)}>Shared with you</p>
        <Gap v={12} />
        <FileRow name="Roadmap.xlsx" />
      </Box>
    </Scene>
  );
}

export function GroupScene() {
  return (
    <Scene
      name="A form in two groups"
      notes={[
        { token: 'space-8', use: 'A group title and its first field' },
        { token: 'space-16', use: 'Fields in the same group' },
        { token: 'space-32', use: 'One group and the next' },
      ]}
    >
      <Box>
        <p style={tx('title-md', true)}>Shipping address</p>
        <Gap v={8} />
        <TextField label="Street" defaultValue="12 Park Lane" aria-label="Street example" />
        <Gap v={16} />
        <TextField label="City" defaultValue="Leeds" aria-label="City example" />
        <Gap v={32} />
        <p style={tx('title-md', true)}>Payment</p>
        <Gap v={8} />
        <TextField label="Name on card" defaultValue="Ava Martin" aria-label="Name example" />
      </Box>
    </Scene>
  );
}

function Plan({ name, line }: { name: string; line: string }) {
  return (
    <Padded pad={16}>
      <p style={tx('title-md', true)}>{name}</p>
      <Gap v={4} />
      <p style={tx('body-md')}>{line}</p>
    </Padded>
  );
}

export function InsideScene() {
  return (
    <Scene
      name="Two cards"
      notes={[
        { token: 'space-16', use: 'Inside each card' },
        { token: 'space-24', use: 'Between the cards, larger than the padding' },
      ]}
    >
      <div className="dx-sp__row dx-sp__row--cards">
        <Plan name="Starter" line="For small teams" />
        <Gap v={24} h />
        <Plan name="Pro" line="For growing teams" />
      </div>
    </Scene>
  );
}

function Person({ name }: { name: string }) {
  return (
    <div className="dx-sp__row dx-sp__row--c">
      <span className="dx-sp__avatar" aria-hidden="true" />
      <Gap v={12} h quiet />
      <div>
        <p style={tx('title-sm', true)}>{name}</p>
        <p style={{ ...tx('body-sm'), color: 'var(--px-color-on-surface-variant)' }}>Designer</p>
      </div>
    </div>
  );
}

export function RhythmScene() {
  return (
    <Scene
      name="A list of people"
      notes={[
        { token: 'space-16', use: 'Between every row, so the eye moves at one pace' },
        { token: 'space-12', use: 'An avatar and its text' },
      ]}
    >
      <Box>
        <Person name="Ava Martin" />
        <Gap v={16} />
        <Person name="Noah Patel" />
        <Gap v={16} />
        <Person name="Mia Chen" />
        <Gap v={16} />
        <Person name="Liam Brown" />
      </Box>
    </Scene>
  );
}
