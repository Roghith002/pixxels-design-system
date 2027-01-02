'use client';
import { useEffect, useRef, useState } from 'react';
import { Tab, TabList, Tabs } from '@pixxels/react';
import { H3 } from './parts';

/**
 * Spacing, layouts, states and colours for Tabs, one block for each type.
 * Every size is measured from the real component. The states are the real component held in that
 * state, so the page and the component cannot drift apart.
 */
type Type = 'underline' | 'tonal' | 'filled';
type Size = 'lg' | 'sm';
type R = { x: number; y: number; w: number; h: number };
type M = {
  tab: R;
  badge: R;
  padX: number;
  gap: number;
  radius: number;
  font: number;
  line: number;
};

const px = (v: string) => parseFloat(v) || 0;
const TAB = '[class*="Tabs-module__tab__"]';
const BADGE = '[class*="Tabs-module__badge__"]';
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

const TITLES: Record<Type, string> = { underline: 'Underline', tonal: 'Tonal', filled: 'Filled' };
const OX = 72;
const TOP = 24;
const BELOW = 44;
const S = 2;

function Figure({ type, size, onM }: { type: Type; size: Size; onM: (m: M) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const [m, setM] = useState<M | null>(null);
  useEffect(() => {
    const h = host.current;
    if (!h) return;
    const run = () => {
      const tab = h.querySelector<HTMLElement>(TAB);
      const badge = h.querySelector<HTMLElement>(BADGE);
      if (!tab || !badge) return;
      const c = getComputedStyle(tab);
      const next: M = {
        tab: rel(tab, h),
        badge: rel(badge, h),
        padX: px(c.paddingLeft),
        gap: px(c.columnGap),
        radius: px(c.borderTopLeftRadius),
        font: px(c.fontSize),
        line: px(c.lineHeight),
      };
      setM(next);
      onM(next);
    };
    run();
    document.fonts?.ready.then(run);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [type, size]);

  const w = m?.tab.w ?? 120;
  const h = m?.tab.h ?? (size === 'lg' ? 56 : 40);
  const stageW = OX + w * S + 70;
  const stageH = TOP + h * S + BELOW;
  const X = (v: number) => OX + v * S;
  const Y = (v: number) => TOP + v * S;
  const band = (kind: 'v' | 'h' | 'g', r: R, k: string) => (
    <i
      key={k}
      className={`dx-bp__band dx-bp__band--${kind}`}
      style={{ left: r.x, top: r.y, width: r.w, height: r.h }}
    />
  );

  return (
    <div className="dx-tbsp__fig">
      <p className="dx-tbsp__cap">{size === 'lg' ? 'Large, 56px' : 'Small, 40px'}</p>
      <div className="dx-bp__scroll">
        <div className="dx-bp__stage" style={{ width: stageW, height: stageH }}>
          <div
            className="dx-bp__zoom"
            style={{ left: OX, top: TOP, transform: `scale(${S})`, position: 'absolute' }}
            ref={host}
          >
            <div style={{ position: 'relative', display: 'inline-block' }}>
              <Tabs defaultValue="a" type={type} size={size}>
                <TabList aria-label={`${TITLES[type]} ${size}`} className="dx-tbsp__solo">
                  <Tab value="a" badge={10}>
                    Label
                  </Tab>
                </TabList>
              </Tabs>
              {m && (
                <div className="dx-bp__over" aria-hidden="true">
                  {band('h', { x: m.tab.x, y: m.tab.y, w: m.padX, h: m.tab.h }, 'l')}
                  {band(
                    'h',
                    { x: m.tab.x + m.tab.w - m.padX, y: m.tab.y, w: m.padX, h: m.tab.h },
                    'r',
                  )}
                  {band(
                    'g',
                    {
                      x: m.badge.x - m.gap,
                      y: m.badge.y,
                      w: m.gap,
                      h: m.badge.h,
                    },
                    'g',
                  )}
                </div>
              )}
            </div>
          </div>
          {m && (
            <svg className="dx-bp__svg" width={stageW} height={stageH} aria-hidden="true">
              <g className="dx-bp__dim">
                <line x1={OX - 22} x2={OX - 22} y1={Y(m.tab.y)} y2={Y(m.tab.y + m.tab.h)} />
                <line x1={OX - 27} x2={OX - 17} y1={Y(m.tab.y)} y2={Y(m.tab.y)} />
                <line
                  x1={OX - 27}
                  x2={OX - 17}
                  y1={Y(m.tab.y + m.tab.h)}
                  y2={Y(m.tab.y + m.tab.h)}
                />
                <text
                  className="dx-bp__val"
                  x={OX - 32}
                  y={Y(m.tab.y + m.tab.h / 2) + 5}
                  textAnchor="end"
                >
                  {m.tab.h}px
                </text>
              </g>
              {(
                [
                  [m.tab.x + m.padX / 2, `${m.padX}px`],
                  [m.tab.x + m.tab.w - m.padX / 2, `${m.padX}px`],
                  [m.badge.x - m.gap / 2, `${m.gap}px`],
                ] as [number, string][]
              ).map(([x, t], i) => (
                <g key={i}>
                  <line
                    x1={X(x)}
                    x2={X(x)}
                    y1={Y(m.tab.y + m.tab.h)}
                    y2={Y(m.tab.y + m.tab.h) + 10}
                    className="dx-bp__leader"
                  />
                  <text
                    className="dx-bp__val"
                    x={X(x)}
                    y={Y(m.tab.y + m.tab.h) + 28}
                    textAnchor="middle"
                  >
                    {t}
                  </text>
                </g>
              ))}
            </svg>
          )}
        </div>
      </div>
    </div>
  );
}

const STATES = ['Default', 'Hover', 'Pressed', 'Focused', 'Disabled'] as const;
type St = (typeof STATES)[number];

function One({
  type,
  size,
  selected,
  badge,
  state,
}: {
  type: Type;
  size: Size;
  selected: boolean;
  badge: boolean;
  state: St;
}) {
  return (
    <span data-force={state.toLowerCase()} className="dx-tbsp__one">
      <Tabs defaultValue={selected ? 'a' : 'z'} type={type} size={size}>
        <TabList aria-label={`${state} tab`}>
          <Tab value="a" disabled={state === 'Disabled'} badge={badge ? 10 : undefined}>
            Label
          </Tab>
        </TabList>
      </Tabs>
    </span>
  );
}

function Matrix({ type }: { type: Type }) {
  const groups: [string, boolean][] = [
    ['Selected', true],
    ['Unselected', false],
  ];
  return (
    <div
      className="dx-table dx-tbsp__m"
      data-type={type}
      role="group"
      aria-label="States"
      tabIndex={0}
    >
      <table>
        <thead>
          <tr>
            <th scope="col">State</th>
            <th scope="col">Large</th>
            <th scope="col">Large, with badge</th>
            <th scope="col">Small</th>
            <th scope="col">Small, with badge</th>
          </tr>
        </thead>
        {groups.map(([g, selected]) => (
          <tbody key={g}>
            <tr className="dx-tbsp__grp">
              <th colSpan={5} scope="colgroup">
                {g}
              </th>
            </tr>
            {STATES.map((s) => (
              <tr key={s}>
                <th scope="row">{s}</th>
                <td>
                  <One type={type} size="lg" selected={selected} badge={false} state={s} />
                </td>
                <td>
                  <One type={type} size="lg" selected={selected} badge state={s} />
                </td>
                <td>
                  <One type={type} size="sm" selected={selected} badge={false} state={s} />
                </td>
                <td>
                  <One type={type} size="sm" selected={selected} badge state={s} />
                </td>
              </tr>
            ))}
          </tbody>
        ))}
      </table>
    </div>
  );
}

const NAMES = ['Overview', 'Activity', 'Files', 'Reports', 'Settings'];
function Layouts({ type }: { type: Type }) {
  const cells: [Size, boolean, string][] = [
    ['lg', false, 'Large, shrink'],
    ['lg', true, 'Large, expand'],
    ['sm', false, 'Small, shrink'],
    ['sm', true, 'Small, expand'],
  ];
  return (
    <div className="dx-tbsp__lay">
      {cells.map(([size, expand, label]) => (
        <div key={label} className="dx-tbsp__laycell">
          <p className="dx-tbsp__cap">{label}</p>
          <Tabs defaultValue="a" type={type} size={size} expand={expand}>
            <TabList aria-label={label}>
              {NAMES.map((n, i) => (
                <Tab key={n} value={String.fromCharCode(97 + i)} badge={i === 1 ? 10 : undefined}>
                  {n}
                </Tab>
              ))}
            </TabList>
          </Tabs>
        </div>
      ))}
    </div>
  );
}

/** Colour by state, from the Figma file. */
const COLOURS: Record<Type, [St, string, string][]> = {
  underline: [
    ['Default', 'No fill. Primary text and a 2px primary line.', 'No fill. Grey text, no line.'],
    ['Hover', 'primary-container fill.', 'surface-container-high fill. Text turns semibold.'],
    [
      'Pressed',
      'primary-container with a 10% primary layer.',
      'control-track fill. Text is semibold.',
    ],
    ['Focused', 'A 2px primary ring at 40%, radius 4.', 'A 2px primary ring at 40%, radius 4.'],
    ['Disabled', 'The whole tab at 60% opacity.', 'The whole tab at 60% opacity.'],
  ],
  tonal: [
    ['Default', 'primary-container fill, primary text.', 'No fill. Grey text.'],
    [
      'Hover',
      'primary-container with a 10% primary layer.',
      'control-track fill. Text turns semibold.',
    ],
    [
      'Pressed',
      'primary-container with a 20% primary layer.',
      'control-track fill. Text is semibold.',
    ],
    ['Focused', 'A 2px primary ring at 40%, radius 4.', 'A 2px primary ring at 40%, radius 4.'],
    ['Disabled', 'The whole tab at 60% opacity.', 'The whole tab at 60% opacity.'],
  ],
  filled: [
    ['Default', 'Primary fill, white text.', 'No fill, so the grey bar shows. Grey text.'],
    ['Hover', 'Primary with a 10% black layer.', 'primary-container fill, primary semibold text.'],
    ['Pressed', 'Primary with a 16% black layer.', 'primary-container with a 20% primary layer.'],
    ['Focused', 'A 2px primary ring at 40%, radius 4.', 'A 2px primary ring at 40%, radius 4.'],
    ['Disabled', 'The whole tab at 60% opacity.', 'The whole tab at 60% opacity.'],
  ],
};

const EXTRA: Record<Type, [string, string, string][]> = {
  underline: [
    ['Tab list', 'A 1px line under the whole row', 'outline-3'],
    ['Selected line', '2px, on top of the row line', 'primary'],
    ['Corner radius', '0 on the tab, 4px on the focus ring', 'radius-xs'],
  ],
  tonal: [
    ['Tab list', 'No line and no fill', 'None'],
    ['Space between tabs', '0px', 'None'],
    ['Corner radius', '4px', 'radius-xs'],
  ],
  filled: [
    ['Tab list', 'A grey bar behind all the tabs, 4px radius', 'surface-container-low'],
    ['Space between tabs', '0px', 'None'],
    ['Corner radius', '4px', 'radius-xs'],
  ],
};

export default function TabsSpec() {
  const [ms, setMs] = useState<Partial<Record<string, M>>>({});
  const put = (k: string) => (m: M) =>
    setMs((p) =>
      p[k] && p[k]!.tab.w === m.tab.w && p[k]!.tab.h === m.tab.h && p[k]!.gap === m.gap
        ? p
        : { ...p, [k]: m },
    );
  const types: Type[] = ['underline', 'tonal', 'filled'];
  return (
    <div className="dx-tbsp" id="tabs-spec">
      <p>
        Tabs come in three types, Underline, Tonal and Filled, and two sizes, Large and Small. The
        tabs can shrink to fit their labels or expand to share the full width. Each type is drawn
        below with its measurements, its layouts, and every state. The padding and heights are
        measured from the real component, in pixels.
      </p>
      {types.map((type) => {
        const lg = ms[`${type}-lg`];
        const sm = ms[`${type}-sm`];
        return (
          <section key={type} className="dx-tbsp__type" aria-label={TITLES[type]}>
            <H3>{TITLES[type]}</H3>
            <div className="dx-tbsp__figs">
              <Figure type={type} size="lg" onM={put(`${type}-lg`)} />
              <Figure type={type} size="sm" onM={put(`${type}-sm`)} />
            </div>
            <ul className="dx-bp__key" aria-label="Key">
              <li>
                <i className="dx-bp__sw dx-bp__sw--h" /> Padding, left and right
              </li>
              <li>
                <i className="dx-bp__sw dx-bp__sw--g" /> Space between label and badge
              </li>
            </ul>
            <div className="dx-table" role="group" aria-label="Measurements" tabIndex={0}>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Measure</th>
                    <th scope="col">Large</th>
                    <th scope="col">Small</th>
                    <th scope="col">Token</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Height</th>
                    <td>{lg ? `${lg.tab.h}px` : ''}</td>
                    <td>{sm ? `${sm.tab.h}px` : ''}</td>
                    <td>
                      <span className="dx-mute">Set by the component</span>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Padding, left and right</th>
                    <td>{lg ? `${lg.padX}px` : ''}</td>
                    <td>{sm ? `${sm.padX}px` : ''}</td>
                    <td>
                      <code>space-12</code>, <code>space-10</code>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Space between label and badge</th>
                    <td>{lg ? `${lg.gap}px` : ''}</td>
                    <td>{sm ? `${sm.gap}px` : ''}</td>
                    <td>
                      <code>space-10</code>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Label</th>
                    <td>{lg ? `${lg.font}px, line ${lg.line}px` : ''}</td>
                    <td>{sm ? `${sm.font}px, line ${sm.line}px` : ''}</td>
                    <td>
                      <code>title-md</code>, <code>body-md</code>
                    </td>
                  </tr>
                  <tr>
                    <th scope="row">Badge</th>
                    <td>{lg ? `${lg.badge.h}px high` : ''}</td>
                    <td>{sm ? `${sm.badge.h}px high` : ''}</td>
                    <td>
                      <code>radius-full</code>, <code>space-4</code>
                    </td>
                  </tr>
                  {EXTRA[type].map(([a, b, c]) => (
                    <tr key={a}>
                      <th scope="row">{a}</th>
                      <td colSpan={2}>{b}</td>
                      <td>
                        {c === 'None' ? <span className="dx-mute">None</span> : <code>{c}</code>}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h4 className="dx-tbsp__h4">Layouts</h4>
            <p>
              Shrink fits each tab to its label. Expand gives every tab the same share of the full
              width.
            </p>
            <Layouts type={type} />
            <h4 className="dx-tbsp__h4">Colour by state</h4>
            <div className="dx-table" role="group" aria-label="Colour by state" tabIndex={0}>
              <table>
                <thead>
                  <tr>
                    <th scope="col">State</th>
                    <th scope="col">Selected</th>
                    <th scope="col">Unselected</th>
                  </tr>
                </thead>
                <tbody>
                  {COLOURS[type].map(([s, a, b]) => (
                    <tr key={s}>
                      <th scope="row">{s}</th>
                      <td>{a}</td>
                      <td>{b}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <h4 className="dx-tbsp__h4">States</h4>
            <p>
              Selected tabs are semibold. An unselected tab turns semibold when it is hovered,
              pressed or focused. Each state is drawn with and without a badge, in both sizes.
            </p>
            <Matrix type={type} />
          </section>
        );
      })}
    </div>
  );
}
