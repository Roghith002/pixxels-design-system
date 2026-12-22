'use client';
import type { CSSProperties, ReactNode } from 'react';
import { Badge, Button, TextField } from '../ui';

const tx = (n: string, strong = false): CSSProperties => ({
  margin: 0,
  fontSize: `var(--px-text-${n}-size)`,
  lineHeight: `var(--px-text-${n}-line-height)`,
  fontWeight: `var(--px-text-${n}-${strong ? 'weight-emphasized' : 'weight'})` as unknown as number,
  color: 'var(--px-color-on-surface)',
});

function Pin({ n }: { n: number }) {
  return (
    <i className="dx-cpin" aria-hidden="true">
      {n}
    </i>
  );
}

/** A line of text with a pin beside it. */
function T({
  n,
  style,
  strong,
  pin,
  children,
}: {
  n: number;
  style: string;
  strong?: boolean;
  pin: number;
  children: ReactNode;
}) {
  return (
    <div className="dx-ts__t" data-n={n}>
      <p style={tx(style, strong)}>{children}</p>
      <Pin n={pin} />
    </div>
  );
}

type Note = { style: string; use: string };

function Scene({ name, notes, children }: { name: string; notes: Note[]; children: ReactNode }) {
  return (
    <div className="dx-ts">
      <div className="dx-ts__stage" role="img" aria-label={`${name} example`}>
        <div inert>{children}</div>
      </div>
      <div className="dx-ts__notes">
        <b>{name}</b>
        <ol>
          {notes.map((x, i) => (
            <li key={x.style}>
              <Pin n={i + 1} />
              <code>{x.style}</code>
              <span>{x.use}</span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

/** Three real screens built from Pixxels components, with each line of text named. */
export default function TypeScenes() {
  return (
    <div className="dx-tscenes">
      <Scene
        name="Card"
        notes={[
          { style: 'title-lg · emphasised', use: 'The title of the card' },
          { style: 'body-md', use: 'What the card is about' },
          { style: 'label-md', use: 'Small facts, such as a date' },
        ]}
      >
        <div className="dx-ts__card">
          <Badge type="info">New</Badge>
          <T n={1} pin={1} style="title-lg" strong>
            Team workspace
          </T>
          <T n={2} pin={2} style="body-md">
            Share files, plans and notes with everyone on your team in one place.
          </T>
          <T n={3} pin={3} style="label-md">
            Updated 2 days ago
          </T>
          <Button variant="outline">Open workspace</Button>
        </div>
      </Scene>
      <Scene
        name="Dialog"
        notes={[
          { style: 'heading-sm', use: 'The title of the dialog' },
          { style: 'body-md', use: 'What the dialog does' },
        ]}
      >
        <div className="dx-ts__dialog">
          <T n={1} pin={1} style="heading-sm">
            Invite your team
          </T>
          <T n={2} pin={2} style="body-md">
            Add teammates by email. Each person gets a link to join your workspace.
          </T>
          <TextField
            label="Email address"
            placeholder="name@company.com"
            aria-label="Email address example"
          />
          <div className="dx-ts__actions">
            <Button variant="text">Cancel</Button>
            <Button>Send invite</Button>
          </div>
        </div>
      </Scene>
      <Scene
        name="Form"
        notes={[
          { style: 'title-md · emphasised', use: 'The name of the section' },
          { style: 'body-md', use: 'A line of help under the title' },
        ]}
      >
        <div className="dx-ts__form">
          <div>
            <T n={1} pin={1} style="title-md" strong>
              Profile
            </T>
            <T n={2} pin={2} style="body-md">
              Choose how you appear to your team.
            </T>
          </div>
          <TextField label="Full name" defaultValue="Ava Martin" aria-label="Full name example" />
          <TextField
            label="Email"
            defaultValue="ava@company.com"
            supportingText="We’ll only use this to sign you in."
            aria-label="Email example"
          />
          <div className="dx-ts__actions">
            <Button>Save changes</Button>
          </div>
        </div>
      </Scene>
    </div>
  );
}
