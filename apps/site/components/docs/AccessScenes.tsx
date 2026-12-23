'use client';
import type { CSSProperties, ReactNode } from 'react';
import { CheckCircle, Trash, XCircle } from '@pixxels/icons';
import { Button, IconButton, TextField, Toggle } from '../ui';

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
const Stage = ({ label, children }: { label: string; children: ReactNode }) => (
  <div className="dx-prn__stage dx-acc__stage" role="img" aria-label={label}>
    <div inert>{children}</div>
  </div>
);

const ring: CSSProperties = {
  display: 'inline-flex',
  borderRadius: 'var(--px-radius-xs)',
  boxShadow: '0 0 0 4px var(--px-color-focus-ring)',
};

/** What the focus ring looks like on the controls people tab to. */
export function FocusDemo() {
  return (
    <Stage label="Controls showing the focus ring">
      <div className="dx-prn__stack">
        <Row>
          <span style={ring}>
            <Button size="md">Save</Button>
          </span>
          <span style={ring}>
            <IconButton icon={Trash} label="Delete" variant="outline" tabIndex={-1} />
          </span>
          <span style={{ ...ring, borderRadius: 'var(--px-radius-full)' }}>
            <Toggle label="Alerts" tabIndex={-1} />
          </span>
        </Row>
        <Cap>The ring uses the color-focus-ring token and is never removed</Cap>
      </div>
    </Stage>
  );
}

/** The three control heights. */
export function TargetDemo() {
  return (
    <Stage label="Buttons at 32, 40 and 48 pixels high">
      <Row>
        {(
          [
            ['sm', 32],
            ['md', 40],
            ['lg', 48],
          ] as const
        ).map(([s, h]) => (
          <div key={s} className="dx-prn__stack" style={{ justifyItems: 'center' }}>
            <Button size={s}>Button</Button>
            <Cap>{h}px</Cap>
          </div>
        ))}
      </Row>
    </Stage>
  );
}

/* Do and don't pairs */

export function ContrastPair({ good }: { good: boolean }) {
  return (
    <div className="dx-prn__card" style={{ width: 240 }} inert={!good}>
      <span style={tx('title-md', true)}>Payment due</span>
      <span
        style={{
          ...tx('body-md'),
          color: good ? 'var(--px-color-on-surface-variant)' : 'var(--px-color-neutral-400)',
        }}
      >
        Your invoice is due on 3 March.
      </span>
    </div>
  );
}

export function ColourPair({ good }: { good: boolean }) {
  const items: [string, string, boolean][] = [
    ['var(--px-color-success)', 'Paid', true],
    ['var(--px-color-error)', 'Failed', false],
  ];
  return (
    <div className="dx-prn__stack">
      {items.map(([c, w, ok]) => (
        <span key={w} className="dx-acc__status" style={{ color: good ? c : undefined }}>
          {good ? (
            ok ? (
              <CheckCircle size={20} weight="fill" />
            ) : (
              <XCircle size={20} weight="fill" />
            )
          ) : (
            <i className="dx-acc__dot" style={{ background: c }} />
          )}
          {good && <span style={{ ...tx('label-lg'), color: 'inherit' }}>{w}</span>}
        </span>
      ))}
    </div>
  );
}

export function LabelPair({ good }: { good: boolean }) {
  return good ? (
    <div style={{ width: 240 }}>
      <TextField label="Email" placeholder="name@site.com" tabIndex={-1} />
    </div>
  ) : (
    <div style={{ width: 240 }} className="dx-acc__bare">
      <input placeholder="Email" tabIndex={-1} aria-label="Email" readOnly />
    </div>
  );
}

export function ErrorPair({ good }: { good: boolean }) {
  return (
    <div style={{ width: 240 }}>
      <TextField
        label="Email"
        defaultValue="name@"
        error
        supportingText={good ? 'Add the part after @, such as name@site.com' : undefined}
        tabIndex={-1}
      />
    </div>
  );
}
