'use client';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Pagination } from '../ui';

/**
 * Spacing and shape for Pagination. The real component is enlarged, and every padding, gap and
 * size is measured from it, so the figure and the table cannot drift from the component.
 */
type R = { x: number; y: number; w: number; h: number };
type M = {
  root: R;
  pad: [number, number, number, number];
  kids: R[]; // the parts in the rows-per-page group
  pages: R[]; // the buttons and the gap in the page group
  current: R;
  prev: R;
  control: number;
  radius: number;
  border: number;
  iconGap: number;
  sidePad: number;
  gapSize: number;
  gapPages: number;
  gapGroups: number;
  natW: number;
  natH: number;
};

/** Position of an element inside the host, ignoring any scaling. */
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

const OX = 64;
const TOP = 72;
const RIGHT = 150;
const BELOW = 96;

export default function PaginationSpec() {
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
      const root = h.querySelector<HTMLElement>('[class*="Table-module__pagination__"]');
      const size = h.querySelector<HTMLElement>('[class*="Table-module__pageSize__"]');
      const nav = h.querySelector<HTMLElement>('nav');
      const cur = h.querySelector<HTMLElement>('[aria-current="page"]');
      const prev = nav?.querySelector<HTMLElement>('button');
      if (!root || !size || !nav || !cur || !prev) return;
      const cs = getComputedStyle(root);
      const btn = getComputedStyle(prev);
      const kids = Array.from(size.children).map((c) => rel(c as HTMLElement, h));
      const pages = Array.from(nav.children).map((c) => rel(c as HTMLElement, h));
      const rr = rel(root, h);
      setM({
        root: rr,
        pad: [px(cs.paddingTop), px(cs.paddingRight), px(cs.paddingBottom), px(cs.paddingLeft)],
        kids,
        pages,
        current: rel(cur, h),
        prev: rel(prev, h),
        control: prev.offsetHeight,
        radius: px(btn.borderTopLeftRadius),
        border: px(btn.borderTopWidth),
        iconGap: px(btn.columnGap),
        sidePad: px(btn.paddingLeft),
        gapSize: px(getComputedStyle(size).columnGap),
        gapPages: px(getComputedStyle(nav).columnGap),
        gapGroups: rel(nav, h).x - (rel(size, h).x + size.offsetWidth),
        natW: rr.w,
        natH: rr.h,
      });
    };
    run();
    document.fonts?.ready.then(run);
  }, []);

  const natW = m ? m.natW : 620;
  const S = Math.max(0.6, Math.min(1.4, (avail - OX - RIGHT) / natW));
  const stageW = Math.max(avail, OX + natW * S + RIGHT);
  const stageH = TOP + 64 * S + BELOW;
  const X = (v: number) => OX + v * S;
  const Y = (v: number) => TOP + v * S;

  const rows = m
    ? [
        ['Height', `${m.natH}px`, 'Padding plus one row of controls'],
        ['Padding, top and bottom', `${m.pad[0]}px`, 'space-16'],
        ['Padding, left and right', `${m.pad[1]}px`, 'space-16'],
        ['Controls, height', `${m.control}px`, 'size-control-sm'],
        ['Page number, width', `${m.current.w}px`, 'size-control-sm'],
        ['Space between Show, the picker and entries', `${m.gapSize}px`, 'space-12'],
        ['Space between the two groups', `${Math.round(m.gapGroups)}px or more`, 'space-24'],
        ['Space between page buttons', `${m.gapPages}px`, 'space-8'],
        ['Previous and Next, left and right padding', `${m.sidePad}px`, 'space-8'],
        ['Space between the arrow and the word', `${m.iconGap}px`, 'space-4'],
        ['Corner radius', `${m.radius}px`, 'radius-xs'],
        ['Border', `${m.border}px`, 'outline-2'],
      ]
    : [];

  const lab = (x: number, text: string, from: number, to: number) => (
    <g key={`${text}-${x}`}>
      <line x1={x} x2={x} y1={from} y2={to} className="dx-bp__leader" />
      <text className="dx-bp__val" x={x} y={to + 20} textAnchor="middle">
        {text}
      </text>
    </g>
  );

  const belowY = Y(64);
  const mid = (r: R) => X(r.x + r.w / 2);

  return (
    <div className="dx-bp" ref={wrap}>
      <div className="dx-bp__scroll">
        <div className="dx-bp__stage" style={{ width: stageW, height: stageH }}>
          <div
            className="dx-bp__zoom"
            style={{ left: OX, top: TOP, transform: `scale(${S})` }}
            ref={host}
          >
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <div style={{ width: 'max-content' }}>
                <Pagination
                  page={2}
                  pageCount={6}
                  onPageChange={() => {}}
                  pageSize={10}
                  pageSizeOptions={[10, 25, 50]}
                  onPageSizeChange={() => {}}
                />
              </div>
              {m && (
                <div className="dx-bp__over" aria-hidden="true">
                  <i
                    className="dx-bp__band dx-bp__band--v"
                    style={{ left: 0, top: 0, width: m.natW, height: m.pad[0] }}
                  />
                  <i
                    className="dx-bp__band dx-bp__band--v"
                    style={{ left: 0, top: m.natH - m.pad[2], width: m.natW, height: m.pad[2] }}
                  />
                  <i
                    className="dx-bp__band dx-bp__band--h"
                    style={{ left: 0, top: m.pad[0], width: m.pad[3], height: m.control }}
                  />
                  <i
                    className="dx-bp__band dx-bp__band--h"
                    style={{
                      left: m.natW - m.pad[1],
                      top: m.pad[0],
                      width: m.pad[1],
                      height: m.control,
                    }}
                  />
                  {[m.kids, m.pages].map((list, gi) =>
                    list.slice(1).map((r, i) => {
                      const p = list[i]!;
                      return (
                        <i
                          key={`${gi}-${i}`}
                          className="dx-bp__band dx-bp__band--g"
                          style={{
                            left: p.x + p.w - m.root.x,
                            top: m.pad[0],
                            width: r.x - (p.x + p.w),
                            height: m.control,
                          }}
                        />
                      );
                    }),
                  )}
                  <i
                    className="dx-bp__band dx-bp__band--g"
                    style={{
                      left: m.kids[m.kids.length - 1]!.x + m.kids[m.kids.length - 1]!.w - m.root.x,
                      top: m.pad[0],
                      width:
                        m.pages[0]!.x -
                        (m.kids[m.kids.length - 1]!.x + m.kids[m.kids.length - 1]!.w),
                      height: m.control,
                    }}
                  />
                </div>
              )}
            </div>
          </div>
          {m && (
            <svg className="dx-bp__svg" width={stageW} height={stageH} aria-hidden="true">
              {/* Under the bar: one label for each kind of space. */}
              {lab(X(m.pad[3] / 2), `${m.pad[3]}px`, belowY - 16 * S + 0, belowY + 26)}
              {lab(
                mid({
                  x: m.kids[0]!.x + m.kids[0]!.w,
                  y: 0,
                  w: m.kids[1]!.x - (m.kids[0]!.x + m.kids[0]!.w),
                  h: 0,
                }),
                `${m.gapSize}px`,
                Y(16 + m.control) - 0,
                belowY + 26,
              )}
              {lab(
                mid({
                  x: m.kids[2]!.x + m.kids[2]!.w,
                  y: 0,
                  w: m.pages[0]!.x - (m.kids[2]!.x + m.kids[2]!.w),
                  h: 0,
                }),
                `${Math.round(m.gapGroups)}px or more`,
                Y(16 + m.control),
                belowY + 26,
              )}
              {lab(
                mid({
                  x: m.pages[0]!.x + m.pages[0]!.w,
                  y: 0,
                  w: m.pages[1]!.x - (m.pages[0]!.x + m.pages[0]!.w),
                  h: 0,
                }),
                `${m.gapPages}px`,
                Y(16 + m.control),
                belowY + 26,
              )}
              {lab(X(m.natW - m.pad[1] / 2), `${m.pad[1]}px`, Y(16 + m.control), belowY + 26)}
              {/* On top: the size of the controls. */}
              <g>
                <line
                  x1={mid(m.current)}
                  x2={mid(m.current)}
                  y1={Y(m.pad[0]) - 0}
                  y2={Y(0) - 30}
                  className="dx-bp__leader"
                />
                <text
                  className="dx-bp__val"
                  x={mid(m.current) - 6}
                  y={Y(0) - 38}
                  textAnchor="start"
                >
                  {m.current.w} × {m.control}px, {m.radius}px radius
                </text>
              </g>
              <g>
                <line
                  x1={mid(m.prev)}
                  x2={mid(m.prev)}
                  y1={Y(m.pad[0])}
                  y2={Y(0) - 30}
                  className="dx-bp__leader"
                />
                <text className="dx-bp__val" x={mid(m.prev) + 6} y={Y(0) - 38} textAnchor="end">
                  {m.sidePad}px sides, {m.iconGap}px to the arrow
                </text>
              </g>
              {/* On the right: the height, part by part. */}
              {(() => {
                const xr = X(m.natW) + 28;
                const segs: [number, number, string][] = [
                  [0, m.pad[0], `${m.pad[0]}px`],
                  [m.pad[0], m.pad[0] + m.control, `${m.control}px`],
                  [m.pad[0] + m.control, m.natH, `${m.pad[2]}px`],
                ];
                return (
                  <g className="dx-bp__dim">
                    {segs.map(([a, b, t]) => (
                      <g key={t + a}>
                        <line x1={xr} x2={xr} y1={Y(a)} y2={Y(b)} />
                        <line x1={xr - 5} x2={xr + 5} y1={Y(a)} y2={Y(a)} />
                        <line x1={xr - 5} x2={xr + 5} y1={Y(b)} y2={Y(b)} />
                        <text className="dx-bp__val" x={xr + 14} y={(Y(a) + Y(b)) / 2 + 5}>
                          {t}
                        </text>
                      </g>
                    ))}
                    <line x1={xr + 70} x2={xr + 70} y1={Y(0)} y2={Y(m.natH)} />
                    <line x1={xr + 65} x2={xr + 75} y1={Y(0)} y2={Y(0)} />
                    <line x1={xr + 65} x2={xr + 75} y1={Y(m.natH)} y2={Y(m.natH)} />
                    <text className="dx-bp__val" x={xr + 84} y={(Y(0) + Y(m.natH)) / 2 + 5}>
                      {m.natH}px
                    </text>
                  </g>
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
        <li>
          <i className="dx-bp__sw dx-bp__sw--g" /> Space between parts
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
                    {name === 'Height' ? (
                      <span className="dx-mute">{token}</span>
                    ) : (
                      <code>{token}</code>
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
