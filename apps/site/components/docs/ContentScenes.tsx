'use client';
import type { CSSProperties, ReactNode } from 'react';
import { Plus } from '@pixxels/icons';
import { Button, TextField } from '../ui';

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

export function ButtonLabelPair({ good }: { good: boolean }) {
  return (
    <Row>
      <Button variant="outline" size="md" tabIndex={-1}>
        {good ? 'Keep project' : 'Cancel'}
      </Button>
      <Button size="md" tabIndex={-1}>
        {good ? 'Delete project' : 'OK'}
      </Button>
    </Row>
  );
}

export function ErrorTextPair({ good }: { good: boolean }) {
  return (
    <div style={{ width: 260 }}>
      <TextField
        label="Email"
        defaultValue="name@"
        error
        supportingText={good ? 'Enter an email like name@example.com' : 'Invalid input'}
        tabIndex={-1}
      />
    </div>
  );
}

export function EmptyPair({ good }: { good: boolean }) {
  return (
    <div
      className="dx-prn__card"
      style={{ width: 260, justifyItems: 'center', textAlign: 'center' }}
    >
      <span style={tx('title-md', true)}>{good ? 'No projects yet' : 'Nothing here'}</span>
      {good && <span style={tx('body-md')}>Projects you create will show up here.</span>}
      {good && (
        <Button size="sm" leftIcon={Plus} tabIndex={-1}>
          New project
        </Button>
      )}
    </div>
  );
}
