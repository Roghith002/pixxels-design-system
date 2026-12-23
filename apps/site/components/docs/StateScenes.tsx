'use client';
import type { CSSProperties, ReactNode } from 'react';
import { Button, Chip, TextField } from '../ui';

const Row = ({ children }: { children: ReactNode }) => (
  <div className="dx-prn__row">{children}</div>
);
const Cap = ({ children }: { children: ReactNode }) => (
  <span className="dx-prn__cap">{children}</span>
);

const hover: CSSProperties = { boxShadow: 'var(--px-shadow-down-md)' };
const focus: CSSProperties = { boxShadow: '0 0 0 4px var(--px-color-focus-ring)' };
const pressed: CSSProperties = { boxShadow: 'none' };

const STATES = ['Enabled', 'Hover', 'Focus', 'Pressed', 'Disabled'] as const;
type S = (typeof STATES)[number];

const buttonProps = (s: S) =>
  ({
    Enabled: {},
    Hover: { style: hover },
    Focus: { style: focus },
    Pressed: { style: pressed },
    Disabled: { disabled: true },
  })[s];

/** One component shown in the states it really has, with a caption under each. */
export function StateStrip({ kind }: { kind: 'button' | 'chip' | 'field' }) {
  const list: S[] =
    kind === 'button'
      ? ['Enabled', 'Hover', 'Focus', 'Pressed', 'Disabled']
      : kind === 'chip'
        ? ['Enabled', 'Hover', 'Disabled']
        : ['Enabled', 'Disabled'];
  return (
    <div className="dx-ts__stage dx-sts" role="img" aria-label={`${kind} in each state`}>
      <div inert className="dx-sts__grid">
        {list.map((s) => (
          <div key={s} className="dx-prn__stack" style={{ justifyItems: 'center' }}>
            {kind === 'button' ? (
              <Button size="md" {...buttonProps(s)} tabIndex={-1}>
                Save
              </Button>
            ) : kind === 'chip' ? (
              <span style={s === 'Hover' ? hover : undefined}>
                <Chip disabled={s === 'Disabled'}>Filter</Chip>
              </span>
            ) : (
              <div style={{ width: 170 }}>
                <TextField
                  label="Name"
                  defaultValue="Ada"
                  disabled={s === 'Disabled'}
                  tabIndex={-1}
                />
              </div>
            )}
            <Cap>{s}</Cap>
          </div>
        ))}
      </div>
    </div>
  );
}

/** A state shown on its own, for the Error card. */
export function ErrorStrip() {
  return (
    <div className="dx-ts__stage dx-sts" role="img" aria-label="A field with an error">
      <div inert className="dx-sts__grid">
        <div style={{ width: 240 }}>
          <TextField
            label="Email"
            defaultValue="name@"
            error
            supportingText="Add the part after @, such as name@site.com"
            tabIndex={-1}
          />
        </div>
        <div style={{ width: 240 }}>
          <TextField label="Email" defaultValue="name@site.com" tabIndex={-1} />
        </div>
      </div>
    </div>
  );
}

/** Focus and hover together: both cues show. */
export function Combined() {
  return (
    <div className="dx-ts__stage dx-sts" role="img" aria-label="Hover and focus combined">
      <div inert>
        <Row>
          <div className="dx-prn__stack" style={{ justifyItems: 'center' }}>
            <Button size="md" style={hover} tabIndex={-1}>
              Save
            </Button>
            <Cap>Hover</Cap>
          </div>
          <div className="dx-prn__stack" style={{ justifyItems: 'center' }}>
            <Button size="md" style={focus} tabIndex={-1}>
              Save
            </Button>
            <Cap>Focus</Cap>
          </div>
          <div className="dx-prn__stack" style={{ justifyItems: 'center' }}>
            <Button
              size="md"
              style={{ boxShadow: `${focus.boxShadow}, var(--px-shadow-down-md)` }}
              tabIndex={-1}
            >
              Save
            </Button>
            <Cap>Both</Cap>
          </div>
        </Row>
      </div>
    </div>
  );
}

/* Do and don't */
export function DisabledPair({ good }: { good: boolean }) {
  return (
    <div className="dx-prn__stack">
      <Button size="md" disabled>
        Send invite
      </Button>
      <Cap>{good ? 'Add an email address to send' : ''}</Cap>
    </div>
  );
}

export function FeedbackPair({ good }: { good: boolean }) {
  return good ? (
    <Row>
      <Button size="md" style={pressed} tabIndex={-1}>
        Saving…
      </Button>
    </Row>
  ) : (
    <Row>
      <Button size="md" tabIndex={-1}>
        Save
      </Button>
    </Row>
  );
}
