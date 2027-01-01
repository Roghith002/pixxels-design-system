import type { CSSProperties } from 'react';
import { Button } from '../ui';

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

/** A small screen with the column grid drawn over it. */
function Mini({ children, blocks }: { children?: React.ReactNode; blocks?: React.ReactNode }) {
  return (
    <div className="dx-lay__mini" aria-hidden="true">
      <div className="dx-lay__minicols">
        {Array.from({ length: 8 }).map((_, i) => (
          <i key={i} />
        ))}
      </div>
      {blocks}
      {children}
    </div>
  );
}

/** What sits on the grid, and what does not. */
export function AlignsToGrid() {
  const cards: { title: string; text: string; visual: React.ReactNode }[] = [
    {
      title: 'Aligns to the grid',
      text: 'Cards, tables, forms, images and blocks of text.',
      visual: (
        <Mini
          blocks={
            <div className="dx-lay__blocks">
              <i style={{ gridColumn: '1 / 3' }} />
              <i style={{ gridColumn: '3 / 6' }} />
              <i style={{ gridColumn: '6 / 9' }} />
              <i style={{ gridColumn: '1 / 9', height: 40 }} />
            </div>
          }
        />
      ),
    },
    {
      title: 'Uses the spacing scale',
      text: 'Buttons, icons and the elements inside a card.',
      visual: (
        <div className="dx-lay__card-in">
          <i />
          <span>
            <Button variant="filled" size="sm" tabIndex={-1}>
              Save
            </Button>
            <Button variant="tonal" size="sm" tabIndex={-1}>
              Cancel
            </Button>
          </span>
        </div>
      ),
    },
    {
      title: 'Sits above the grid',
      text: 'Drawers, tooltips and dropdown menus that float over the page.',
      visual: (
        <Mini
          blocks={
            <div className="dx-lay__blocks dx-lay__blocks--dim">
              <i style={{ gridColumn: '1 / 9', height: 86 }} />
            </div>
          }
        >
          <span className="dx-lay__float" />
        </Mini>
      ),
    },
  ];
  return (
    <div className="dx-lay__aligns" aria-label="What aligns to the grid">
      {cards.map((c) => (
        <div key={c.title} className="dx-lay__card">
          <div className="dx-lay__cardv">{c.visual}</div>
          <div className="dx-lay__cardt">
            <b>{c.title}</b>
            <span>{c.text}</span>
          </div>
        </div>
      ))}
    </div>
  );
}

type GridRow = { n: string; cols: number; gutter: number; margin: number; width: number };

/** The same page on a desktop and a tablet, drawn to scale, with the columns over it. */
export function GridFrames({ rows }: { rows: GridRow[] }) {
  const widest = Math.max(...rows.map((r) => r.width));
  return (
    <div className="dx-gf">
      {rows.map((r) => {
        const style = {
          gridTemplateColumns: `repeat(${r.cols}, minmax(0, 1fr))`,
          columnGap: `${(r.gutter / r.width) * 100}%`,
          padding: `0 ${(r.margin / r.width) * 100}%`,
        } as CSSProperties;
        const third = r.cols / 3;
        return (
          <figure key={r.n} className="dx-gf__item">
            <div className="dx-gf__dev" style={{ width: `${(r.width / widest) * 100}%` }}>
              <div className="dx-gf__bar" aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <div className="dx-gf__page" aria-hidden="true">
                <div className="dx-gf__wf" style={style}>
                  <i style={{ gridColumn: `1 / ${r.cols + 1}`, height: 30 }} />
                  <i style={{ gridColumn: `1 / ${third + 1}`, height: 84 }} />
                  <i style={{ gridColumn: `${third + 1} / ${2 * third + 1}`, height: 84 }} />
                  <i style={{ gridColumn: `${2 * third + 1} / ${r.cols + 1}`, height: 84 }} />
                  <i style={{ gridColumn: `1 / ${r.cols + 1}`, height: 110 }} />
                </div>
                <div className="dx-gf__cols" style={style}>
                  {Array.from({ length: r.cols }).map((_, i) => (
                    <i key={i} />
                  ))}
                </div>
              </div>
            </div>
            <figcaption>
              <span>
                <b>{r.n}</b>
                <small>{r.width}px wide</small>
              </span>
              <span>
                <b>{r.cols}</b>
                <small>columns</small>
              </span>
              <span>
                <b>{r.gutter}px</b>
                <small>gutter</small>
              </span>
              <span>
                <b>{r.margin}px</b>
                <small>margin</small>
              </span>
            </figcaption>
          </figure>
        );
      })}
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
