'use client';
import type { CSSProperties, ReactNode } from 'react';
import { ArrowRight, Check, Plus, Trash } from '@pixxels/icons';
import { Button, IconButton, TextField } from '../ui';

const tx = (n: string, strong = false): CSSProperties => ({
  margin: 0,
  fontSize: `var(--px-text-${n}-size)`,
  lineHeight: `var(--px-text-${n}-line-height)`,
  fontWeight: `var(--px-text-${n}-${strong ? 'weight-emphasized' : 'weight'})` as unknown as number,
  color: 'var(--px-color-on-surface)',
});

const Row = ({ children }: { children: ReactNode }) => (
  <div className="dx-prn__row">{children}</div>
);
const Cap = ({ children }: { children: ReactNode }) => (
  <span className="dx-prn__cap">{children}</span>
);

/** A small card with a title, a line of text and the buttons given. */
const Card = ({ children }: { children: ReactNode }) => (
  <div className="dx-prn__card">
    <span style={tx('title-md', true)}>Invite your team</span>
    <span style={tx('body-md')}>Add people so they can see this project.</span>
    <Row>{children}</Row>
  </div>
);

function Calm() {
  return (
    <Card>
      <Button size="sm">Send invite</Button>
      <Button size="sm" variant="text">
        Not now
      </Button>
    </Card>
  );
}

function OneSource() {
  const rows: [string, string][] = [
    ['--px-color-primary', 'var(--px-color-primary)'],
    ['--px-color-surface-container-lowest', 'var(--px-color-surface-container-lowest)'],
    ['--px-space-16', 'var(--px-color-neutral-300)'],
  ];
  return (
    <div className="dx-prn__tokens">
      {rows.map(([n, c], i) => (
        <span key={n} className="dx-prn__token">
          {i < 2 ? (
            <i style={{ background: c }} />
          ) : (
            <i className="dx-prn__gap" style={{ width: 16 }} />
          )}
          <code>{n}</code>
        </span>
      ))}
    </div>
  );
}

function Simple() {
  return (
    <div className="dx-prn__stack">
      <Row>
        <Button size="md" leftIcon={Plus}>
          Add
        </Button>
        <Button size="md" variant="outline" rightIcon={ArrowRight}>
          Next
        </Button>
      </Row>
      <Cap>variant · size · leftIcon · rightIcon</Cap>
    </div>
  );
}

function States() {
  return (
    <div className="dx-prn__stack">
      <Row>
        <Button size="sm">Save</Button>
        <Button size="sm" disabled>
          Save
        </Button>
      </Row>
      <div style={{ width: 240 }}>
        <TextField label="Email" defaultValue="name@" error supportingText="Add the full address" />
      </div>
    </div>
  );
}

function Everyone() {
  return (
    <div className="dx-prn__stack">
      <Row>
        <span className="dx-prn__ring">
          <Button size="sm" leftIcon={Check}>
            Done
          </Button>
        </span>
        <IconButton icon={Trash} label="Delete" variant="outline" size="sm" tabIndex={-1} />
      </Row>
      <Cap>Focus ring, and a name for the icon button</Cap>
    </div>
  );
}

function Changed() {
  const teal = { '--px-color-primary': '#0f766e' } as CSSProperties;
  return (
    <Row>
      <div className="dx-prn__stack">
        <Button size="sm">Pixxels</Button>
        <Cap>Default</Cap>
      </div>
      <div className="dx-prn__stack" style={teal}>
        <Button size="sm">Your brand</Button>
        <Cap>One variable changed</Cap>
      </div>
    </Row>
  );
}

const examples = [Calm, OneSource, Simple, States, Everyone, Changed];

/** The question to ask, and a real example of the principle. */
export function Principle({ n, question }: { n: number; question: string }) {
  const Ex = examples[n - 1];
  return (
    <div className="dx-prn">
      <div className="dx-prn__q">
        <span className="dx-prn__label">Ask</span>
        <p>{question}</p>
      </div>
      <div className="dx-prn__stage" role="img" aria-label={`Example for principle ${n}`}>
        <div inert>
          <Ex />
        </div>
      </div>
    </div>
  );
}

/* Do and don't pairs */

export function CalmPair({ good }: { good: boolean }) {
  return good ? (
    <Card>
      <Button size="sm">Send invite</Button>
      <Button size="sm" variant="text">
        Not now
      </Button>
    </Card>
  ) : (
    <Card>
      <Button size="sm">Send invite</Button>
      <Button size="sm" variant="tonal">
        Copy link
      </Button>
      <Button size="sm" variant="outline">
        Not now
      </Button>
    </Card>
  );
}

export function StatePair({ good }: { good: boolean }) {
  const look: CSSProperties = good
    ? {}
    : {
        background: 'var(--px-color-primary)',
        color: 'var(--px-color-on-primary)',
        opacity: 1,
      };
  return (
    <Row>
      <Button size="md">Save</Button>
      <Button size="md" disabled style={look}>
        Save
      </Button>
    </Row>
  );
}
