'use client';
import { Badge, Chip } from '../ui';

/**
 * Hero boards for the Resources pages. Each is a few cards built from real components.
 * For show only.
 */

export function PhasesBoard() {
  const phases: ['info' | 'success' | 'warning' | 'error', string, string][] = [
    ['info', 'Beta', 'Works and is documented, but still being refined.'],
    ['success', 'Stable', 'Ready to use in products.'],
    ['warning', 'Caution', 'Still works. A better option exists.'],
    ['error', 'Deprecated', 'No longer maintained. Plan to move away.'],
  ];
  return (
    <div className="wb wb--two" data-focus="true" aria-hidden="true">
      {phases.map(([type, name, line]) => (
        <section key={name} className="wb__card wb__card--short">
          <Badge type={type}>{name}</Badge>
          <p>{line}</p>
        </section>
      ))}
    </div>
  );
}

export function NewBoard() {
  return (
    <div className="wb wb--two" data-focus="true" aria-hidden="true">
      <section className="wb__card wb__card--tall">
        <div className="wb__row">
          <h4>0.4.0</h4>
          <Badge type="success">Latest</Badge>
        </div>
        <p>Two new text styles, and exact component sizes in the docs.</p>
        <div className="wb__row wb__row--wrap">
          <Chip>New</Chip>
          <Chip>Improved</Chip>
        </div>
      </section>
      {[
        ['0.3.0', 'Web components for every component.'],
        ['0.2.0', 'Country select, Phone input and more.'],
        ['0.1.0', 'The first public release.'],
      ].map(([v, line]) => (
        <section key={v} className="wb__card wb__card--short wb__card--ver">
          <h4>{v}</h4>
          <p>{line}</p>
        </section>
      ))}
    </div>
  );
}
