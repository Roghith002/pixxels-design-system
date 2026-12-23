import type { CSSProperties } from 'react';

/** Columns, gutters and margins drawn out with labels. */
export function GridAnatomy() {
  const cols = 12;
  const style: CSSProperties = {
    gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))`,
    gap: 'var(--px-grid-tablet-gutter)',
    padding: '0 var(--px-space-48)',
  };
  return (
    <figure className="dx-lay" aria-label="A grid with columns, gutters and margins">
      <div className="dx-lay__frame">
        <div className="dx-lay__grid" style={style} aria-hidden="true">
          {Array.from({ length: cols }).map((_, i) => (
            <i key={i} />
          ))}
        </div>
        <span className="dx-lay__tag dx-lay__tag--margin">Margin</span>
        <span className="dx-lay__tag dx-lay__tag--col">Column</span>
        <span className="dx-lay__tag dx-lay__tag--gut">Gutter</span>
      </div>
      <figcaption>
        Columns hold the content. Gutters are the gaps between columns. Margins are the empty space
        at the edges.
      </figcaption>
    </figure>
  );
}

const W = (title: string, w: string, note: string, kind: string) => (
  <div className="dx-lay__page" key={title}>
    <div className="dx-lay__screen">
      <div className="dx-lay__area" style={{ width: w }}>
        {kind === 'wide' && (
          <>
            <i style={{ gridColumn: 'span 2' }} />
            <i style={{ gridColumn: 'span 2' }} />
            <i style={{ gridColumn: 'span 2' }} />
            <i style={{ gridColumn: 'span 6' }} />
          </>
        )}
        {kind === 'narrow' && (
          <>
            <b />
            <b />
            <b />
            <b style={{ width: '70%' }} />
          </>
        )}
        {kind === 'fluid' && (
          <>
            <i style={{ gridColumn: 'span 1' }} />
            <i style={{ gridColumn: 'span 1' }} />
            <i style={{ gridColumn: 'span 1' }} />
            <i style={{ gridColumn: 'span 1' }} />
          </>
        )}
      </div>
    </div>
    <b className="dx-lay__title">{title}</b>
    <span className="dx-lay__note">{note}</span>
  </div>
);

/** Three page widths, drawn as small screens. */
export function PageWidths() {
  return (
    <div className="dx-lay__pages">
      {W('Wide, centred', '78%', 'Dashboards, tables and lists of cards.', 'wide')}
      {W('Narrow, centred', '44%', 'Articles and documentation, so lines stay short.', 'narrow')}
      {W('Full width', '100%', 'Boards and canvases that grow sideways.', 'fluid')}
    </div>
  );
}

/** What sits on the grid, and what does not. */
export function AlignsToGrid() {
  return (
    <div className="dx-lay__aligns" aria-label="What aligns to the grid">
      <div className="dx-lay__card">
        <b>Aligns to the grid</b>
        <span>Cards, tables, forms, images and blocks of text.</span>
      </div>
      <div className="dx-lay__card dx-lay__card--off">
        <b>Uses the spacing scale</b>
        <span>Buttons, icons and the elements inside a card.</span>
      </div>
      <div className="dx-lay__card dx-lay__card--off">
        <b>Sits above the grid</b>
        <span>Drawers, tooltips and dropdown menus that float over the page.</span>
      </div>
    </div>
  );
}

/** A grid with content that stays inside it, or spills over. */
export function FitPair({ good }: { good: boolean }) {
  return (
    <div className="dx-lay__fit" aria-hidden="true">
      <div className="dx-lay__fitgrid">
        {Array.from({ length: 8 }).map((_, i) => (
          <i key={i} />
        ))}
        <span className={good ? 'is-in' : 'is-out'} />
      </div>
    </div>
  );
}
