'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import RealTable from './RealTable';

/**
 * Spacing and shape for Table. The whole table is drawn (toolbar, header row, rows and pagination),
 * and every height and padding is measured from the real component.
 */
type R = { x: number; y: number; w: number; h: number };
type Pad = [number, number, number, number];
type Part = { box: R; pad: Pad };
type M = {
  card: R;
  toolbar: Part;
  head: R;
  headPad: Pad;
  row: R;
  cell: Part;
  paging: Part;
  radius: number;
  border: number;
  gapToolbar: number;
};

const rel = (el: HTMLElement, host: HTMLElement): R => {
  let x = 0;
  let y = 0;
  let n: HTMLElement | null = el;
  while (n && n !== host) {
    x += n.offsetLeft;
    y += n.offsetTop;
    n = n.offsetParent as HTMLElement | null;
  }
  return { x, y, w: el.offsetWidth, h: el.offsetHeight };
};
const px = (v: string) => parseFloat(v) || 0;
const padOf = (el: HTMLElement): Pad => {
  const c = getComputedStyle(el);
  return [px(c.paddingTop), px(c.paddingRight), px(c.paddingBottom), px(c.paddingLeft)];
};

const OX = 96;
const TOP = 44;
const RIGHT = 130;
const BELOW = 24;

export default function TableSpec() {
  const wrap = useRef<HTMLDivElement>(null);
  const host = useRef<HTMLDivElement>(null);
  const [m, setM] = useState<M | null>(null);
  const [avail, setAvail] = useState(1000);

  useLayoutEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const set = () => setAvail(el.clientWidth);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const h = host.current;
    if (!h) return;
    const run = () => {
      const q = (s: string) => h.querySelector<HTMLElement>(s);
      const card = q('[class*="Table-module__card__"]');
      const toolbar = q('[class*="Table-module__toolbar__"]');
      const head = q('thead tr');
      const th = q('thead th:nth-child(2)');
      const row = q('tbody tr');
      const cell = q('tbody tr td:nth-child(6)');
      const paging = q('[class*="Table-module__pagination__"]');
      if (!card || !toolbar || !head || !th || !row || !cell || !paging) return;
      const cs = getComputedStyle(card);
      setM({
        card: rel(card, h),
        toolbar: { box: rel(toolbar, h), pad: padOf(toolbar) },
        head: rel(head, h),
        headPad: padOf(th),
        row: rel(row, h),
        cell: { box: rel(cell, h), pad: padOf(cell) },
        paging: { box: rel(paging, h), pad: padOf(paging) },
        radius: px(cs.borderTopLeftRadius),
        border: px(cs.borderTopWidth),
        gapToolbar: px(getComputedStyle(toolbar).columnGap),
      });
    };
    run();
    document.fonts?.ready.then(run);
  }, []);

  const natW = m ? m.card.w : 900;
  const natH = m ? m.card.h : 340;
  const S = Math.max(0.55, Math.min(1, (avail - OX - RIGHT) / natW));
  const stageW = avail;
  const stageH = TOP + natH * S + BELOW;
  const X = (v: number) => OX + v * S;
  const Y = (v: number) => TOP + v * S;

  const band = (kind: 'v' | 'h', x: number, y: number, w: number, hh: number, key: string) => (
    <i
      key={key}
      className={`dx-bp__band dx-bp__band--${kind}`}
      style={{ left: x, top: y, width: w, height: hh }}
    />
  );

  const rows: [string, string, string][] = m
    ? [
        [
          'Height of the card',
          `${m.card.h}px, with three rows`,
          'Toolbar, header, rows, pagination',
        ],
        [
          'Toolbar, height',
          `${m.toolbar.box.h}px`,
          `Padding plus ${m.toolbar.box.h - m.toolbar.pad[0] - m.toolbar.pad[2]}px of controls`,
        ],
        ['Toolbar, padding top and bottom', `${m.toolbar.pad[0]}px`, 'space-12'],
        ['Toolbar, padding left and right', `${m.toolbar.pad[1]}px`, 'space-16'],
        ['Toolbar, space between the two sides', `${m.gapToolbar}px or more`, 'space-24'],
        ['Header row, height', `${m.head.h}px`, 'Set by the component'],
        ['Header cell, padding left and right', `${m.headPad[1]}px`, 'space-6'],
        ['Row, height', `${m.row.h}px`, 'Set by the component'],
        ['Cell, padding top and bottom', `${m.cell.pad[0]}px`, 'space-8'],
        ['Cell, padding left and right', `${m.cell.pad[1]}px`, 'space-6'],
        ['First and last cell, padding on the edge', `${m.toolbar.pad[1]}px`, 'space-16'],
        [
          'Pagination, height',
          `${m.paging.box.h}px`,
          `Padding plus ${m.paging.box.h - m.paging.pad[0] - m.paging.pad[2]}px of controls`,
        ],
        ['Pagination, padding', `${m.paging.pad[0]}px`, 'space-16'],
        ['Corner radius', `${m.radius}px`, 'radius-lg'],
        ['Border', `${m.border}px`, 'outline-2'],
      ]
    : [];

  return (
    <div className="dx-bp" ref={wrap}>
      <div className="dx-bp__scroll">
        <div className="dx-bp__stage" style={{ width: stageW, height: stageH }}>
          <div
            className="dx-bp__zoom"
            style={{ left: OX, top: TOP, transform: `scale(${S})` }}
            ref={host}
          >
            <div style={{ position: 'relative', width: 900 }}>
              <RealTable rows={3} width={900} hover={2} />
              {m && (
                <div className="dx-bp__over" aria-hidden="true">
                  {/* Toolbar */}
                  {band(
                    'v',
                    m.toolbar.box.x,
                    m.toolbar.box.y,
                    m.toolbar.box.w,
                    m.toolbar.pad[0],
                    'tt',
                  )}
                  {band(
                    'v',
                    m.toolbar.box.x,
                    m.toolbar.box.y + m.toolbar.box.h - m.toolbar.pad[2],
                    m.toolbar.box.w,
                    m.toolbar.pad[2],
                    'tb',
                  )}
                  {band(
                    'h',
                    m.toolbar.box.x,
                    m.toolbar.box.y + m.toolbar.pad[0],
                    m.toolbar.pad[3],
                    m.toolbar.box.h - m.toolbar.pad[0] - m.toolbar.pad[2],
                    'tl',
                  )}
                  {band(
                    'h',
                    m.toolbar.box.x + m.toolbar.box.w - m.toolbar.pad[1],
                    m.toolbar.box.y + m.toolbar.pad[0],
                    m.toolbar.pad[1],
                    m.toolbar.box.h - m.toolbar.pad[0] - m.toolbar.pad[2],
                    'tr',
                  )}
                  {/* One cell */}
                  {band('v', m.cell.box.x, m.cell.box.y, m.cell.box.w, m.cell.pad[0], 'ct')}
                  {band(
                    'v',
                    m.cell.box.x,
                    m.cell.box.y + m.cell.box.h - m.cell.pad[2],
                    m.cell.box.w,
                    m.cell.pad[2],
                    'cb',
                  )}
                  {band(
                    'h',
                    m.cell.box.x,
                    m.cell.box.y + m.cell.pad[0],
                    m.cell.pad[3],
                    m.cell.box.h - m.cell.pad[0] - m.cell.pad[2],
                    'cl',
                  )}
                  {band(
                    'h',
                    m.cell.box.x + m.cell.box.w - m.cell.pad[1],
                    m.cell.box.y + m.cell.pad[0],
                    m.cell.pad[1],
                    m.cell.box.h - m.cell.pad[0] - m.cell.pad[2],
                    'cr',
                  )}
                  {/* Pagination */}
                  {band('v', m.paging.box.x, m.paging.box.y, m.paging.box.w, m.paging.pad[0], 'pt')}
                  {band(
                    'v',
                    m.paging.box.x,
                    m.paging.box.y + m.paging.box.h - m.paging.pad[2],
                    m.paging.box.w,
                    m.paging.pad[2],
                    'pb',
                  )}
                  {band(
                    'h',
                    m.paging.box.x,
                    m.paging.box.y + m.paging.pad[0],
                    m.paging.pad[3],
                    m.paging.box.h - m.paging.pad[0] - m.paging.pad[2],
                    'pl',
                  )}
                  {band(
                    'h',
                    m.paging.box.x + m.paging.box.w - m.paging.pad[1],
                    m.paging.box.y + m.paging.pad[0],
                    m.paging.pad[1],
                    m.paging.box.h - m.paging.pad[0] - m.paging.pad[2],
                    'pr',
                  )}
                </div>
              )}
            </div>
          </div>
          {m && (
            <svg className="dx-bp__svg" width={stageW} height={stageH} aria-hidden="true">
              {/* Left: the height of each part. */}
              <g className="dx-bp__dim">
                {(
                  [
                    [m.toolbar.box, 'Toolbar'],
                    [m.head, 'Header'],
                    [m.row, 'Row'],
                    [m.paging.box, 'Pagination'],
                  ] as [R, string][]
                ).map(([r, name]) => {
                  const x = OX - 26;
                  return (
                    <g key={name}>
                      <line x1={x} x2={x} y1={Y(r.y)} y2={Y(r.y + r.h)} />
                      <line x1={x - 5} x2={x + 5} y1={Y(r.y)} y2={Y(r.y)} />
                      <line x1={x - 5} x2={x + 5} y1={Y(r.y + r.h)} y2={Y(r.y + r.h)} />
                      <text
                        className="dx-bp__val"
                        x={x - 10}
                        y={Y(r.y + r.h / 2) + 5}
                        textAnchor="end"
                      >
                        {r.h}px
                      </text>
                    </g>
                  );
                })}
              </g>
              {/* Right: the padding of each part. */}
              {(() => {
                const xr = X(m.card.w) + 26;
                const lab = (y: number, from: number, t: string, k: string) => (
                  <g key={k}>
                    <line x1={X(from)} x2={xr} y1={Y(y)} y2={Y(y)} className="dx-bp__leader" />
                    <text className="dx-bp__val" x={xr + 8} y={Y(y) + 5}>
                      {t}
                    </text>
                  </g>
                );
                const tb = m.toolbar.box;
                const cb = m.cell.box;
                const pg = m.paging.box;
                return (
                  <>
                    {lab(
                      tb.y + m.toolbar.pad[0] / 2,
                      tb.x + tb.w / 2,
                      `${m.toolbar.pad[0]}px`,
                      'a',
                    )}
                    {lab(
                      tb.y + tb.h / 2,
                      tb.x + tb.w - m.toolbar.pad[1] / 2,
                      `${m.toolbar.pad[1]}px`,
                      'b',
                    )}
                    {lab(cb.y + m.cell.pad[0] / 2, cb.x + cb.w / 2, `${m.cell.pad[0]}px`, 'c')}
                    {lab(
                      cb.y + cb.h / 2,
                      cb.x + cb.w - m.cell.pad[1] / 2,
                      `${m.cell.pad[1]}px`,
                      'd',
                    )}
                    {lab(pg.y + m.paging.pad[0] / 2, pg.x + pg.w / 2, `${m.paging.pad[0]}px`, 'e')}
                    {lab(
                      pg.y + pg.h / 2,
                      pg.x + pg.w - m.paging.pad[1] / 2,
                      `${m.paging.pad[1]}px`,
                      'f',
                    )}
                    <g>
                      <line
                        x1={X(m.card.w) - 4}
                        x2={X(m.card.w) + 14}
                        y1={Y(0) + 4}
                        y2={Y(0) - 14}
                        className="dx-bp__leader"
                      />
                      <text className="dx-bp__val" x={stageW - 12} y={Y(0) - 22} textAnchor="end">
                        {m.radius}px radius
                      </text>
                    </g>
                  </>
                );
              })()}
            </svg>
          )}
        </div>
      </div>
      <ul className="dx-bp__key" aria-label="Key">
        <li>
          <i className="dx-bp__sw dx-bp__sw--v" /> Padding, top and bottom
        </li>
        <li>
          <i className="dx-bp__sw dx-bp__sw--h" /> Padding, left and right
        </li>
      </ul>
      {m && (
        <div className="dx-table" role="group" aria-label="Measurements" tabIndex={0}>
          <table>
            <thead>
              <tr>
                <th scope="col">Measure</th>
                <th scope="col">Value</th>
                <th scope="col">Token</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([name, value, token]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  <td>{value}</td>
                  <td>
                    {token.startsWith('space-') ||
                    token.startsWith('radius-') ||
                    token.startsWith('outline-') ? (
                      <code>{token}</code>
                    ) : (
                      <span className="dx-mute">{token}</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
