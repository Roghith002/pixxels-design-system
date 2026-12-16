'use client';
import { useEffect, useState, type CSSProperties } from 'react';
import { Button } from '../ui';
import Blueprint, { type SpecRow } from './Blueprint';
import { Legend, VARIANTS } from './VariantGrid';
import { Tile, openStudio, useStudio } from './ButtonStudio';

type Variant = 'filled' | 'tonal' | 'outline' | 'text';
const VARIANT_LIST: { id: Variant; label: string }[] = [
  { id: 'filled', label: 'Filled' },
  { id: 'tonal', label: 'Tonal' },
  { id: 'outline', label: 'Outline' },
  { id: 'text', label: 'Text' },
];
const SIZES: { id: 'lg' | 'md' | 'sm'; label: string; line: string }[] = [
  { id: 'lg', label: 'Large', line: '48px tall' },
  { id: 'md', label: 'Medium', line: '40px tall' },
  { id: 'sm', label: 'Small', line: '32px tall' },
];

/** Resolves a token to its colour once the page is in the browser. */
function Hex({ token }: { token: string }) {
  const [hex, setHex] = useState('');
  useEffect(() => {
    const el = document.createElement('i');
    el.style.color = `var(--px-${token})`;
    document.body.appendChild(el);
    const c = getComputedStyle(el).color.match(/\d+(\.\d+)?/g);
    el.remove();
    if (c && c.length >= 3)
      setHex(
        '#' +
          c
            .slice(0, 3)
            .map((n) => Math.round(Number(n)).toString(16).padStart(2, '0'))
            .join(''),
      );
  }, [token]);
  return <span>{hex}</span>;
}

/** Colour chip with its token and value. */
function Swatch({ token }: { token?: string }) {
  if (!token) return <span className="dx-mute">None</span>;
  return (
    <span className="dx-bs__sw">
      <i style={{ background: `var(--px-${token})` }} aria-hidden="true" />
      <code>{token}</code> <Hex token={token} />
    </span>
  );
}

/** A real button with one state drawn on it, using the same values as the stylesheet. */
function stateStyle(variant: Variant, state: string): CSSProperties | undefined {
  if (state === 'hover' || state === 'pressed') {
    const s: CSSProperties = {};
    if (state === 'hover') s.boxShadow = 'var(--px-shadow-down-md)';
    if (state === 'pressed') s.boxShadow = 'none';
    if (variant === 'tonal') s.color = 'var(--px-color-on-primary-container)';
    if (variant === 'text') {
      s.background = 'var(--px-color-surface-container-lowest)';
      s.borderColor = 'var(--px-color-primary)';
    }
    return s;
  }
  if (state === 'focus')
    return { outline: 'none', boxShadow: '0 0 0 4px var(--px-color-focus-ring)' };
  return undefined;
}

const STATES = [
  { id: 'rest', label: 'Rest' },
  { id: 'hover', label: 'Hover' },
  { id: 'pressed', label: 'Pressed' },
  { id: 'focus', label: 'Focus' },
  { id: 'disabled', label: 'Disabled' },
];

type Row = SpecRow;
const pick = (rows: Row[] | undefined, name: string) => rows?.find((r) => r.name === name);

/** The Button Specs tab: real buttons, measured layouts, states and tokens. */
export default function ButtonSpecs() {
  const studio = useStudio();
  const layouts = VARIANTS['components/button'];
  const [seen, setSeen] = useState<Record<string, Row[]>>({});
  const gap = (rows?: Row[]) => rows?.find((r) => r.name.startsWith('Space between parts'));
  return (
    <div className="dx-bs">
      <p className="dx-bs__lead">
        Real buttons and real numbers, measured from the component. Press a token name to copy it.
      </p>

      <h2 id="variants-sizes">Variants and sizes</h2>
      <p>
        Four variants in three sizes. Every size has its own height and side padding. Press a button
        to inspect it in the studio above.
      </p>
      <div className="dx-table dx-bs__matrix">
        <table>
          <caption className="dx-sr">Variants by size</caption>
          <thead>
            <tr>
              <th scope="col">
                <span className="dx-sr">Size</span>
              </th>
              {VARIANT_LIST.map((v) => (
                <th scope="col" key={v.id}>
                  {v.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {SIZES.map((s) => (
              <tr key={s.id}>
                <th scope="row">
                  {s.label}
                  <small>
                    {s.line}, {s.id === 'sm' ? '9' : '11'}px sides
                  </small>
                </th>
                {VARIANT_LIST.map((v) => (
                  <td key={v.id}>
                    <Tile
                      className="dx-st__pick"
                      label={`Inspect ${v.label}, ${s.label} in the studio`}
                      onPick={() => {
                        studio.set({ variant: v.id, size: s.id, layout: 'label', state: 'rest' });
                        openStudio();
                      }}
                    >
                      <Button variant={v.id} size={s.id}>
                        Create
                      </Button>
                    </Tile>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2 id="layouts">Layouts</h2>
      <p>
        Spacing for each arrangement of icon, label and count. Shown for the Medium size; the corner
        radius and gap are the same in every size.
      </p>
      <Legend />
      <div className="dx-bs__grid">
        {layouts.map((v) => (
          <figure className="dx-bs__fig" key={v.label}>
            <figcaption>{v.label}</figcaption>
            <Blueprint
              compact
              scale={1.25}
              legend={false}
              table={false}
              textRows={false}
              onRows={(rows) => setSeen((o) => ({ ...o, [v.label]: rows }))}
            >
              {v.node}
            </Blueprint>
          </figure>
        ))}
      </div>
      <div className="dx-table" role="region" aria-label="Layout measurements" tabIndex={0}>
        <table>
          <caption className="dx-sr">Measurements for each layout</caption>
          <thead>
            <tr>
              <th scope="col">Layout</th>
              <th scope="col">Height</th>
              <th scope="col">Side padding</th>
              <th scope="col">Space between parts</th>
            </tr>
          </thead>
          <tbody>
            {layouts.map((v) => {
              const rows = seen[v.label];
              const l = pick(rows, 'Padding, left');
              const r = pick(rows, 'Padding, right');
              const g = gap(rows);
              return (
                <tr key={v.label}>
                  <th scope="row">{v.label}</th>
                  <td>{pick(rows, 'Height')?.value}</td>
                  <td>
                    {l ? (r && r.value !== l.value ? `${l.value} / ${r.value}` : l.value) : ''}
                  </td>
                  <td>
                    {g ? (
                      <>
                        {g.value} {g.token && <code>{g.token}</code>}
                      </>
                    ) : (
                      <span className="dx-mute">None</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <h2 id="states">States</h2>
      <p>
        How each variant looks at rest, on hover, when pressed, when focused with the keyboard and
        when disabled.
      </p>
      <div className="dx-table dx-bs__matrix">
        <table>
          <caption className="dx-sr">Variants by state</caption>
          <thead>
            <tr>
              <th scope="col">
                <span className="dx-sr">Variant</span>
              </th>
              {STATES.map((s) => (
                <th scope="col" key={s.id}>
                  {s.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {VARIANT_LIST.map((v) => (
              <tr key={v.id}>
                <th scope="row">{v.label}</th>
                {STATES.map((s) => (
                  <td key={s.id}>
                    <span inert>
                      <Button
                        variant={v.id}
                        disabled={s.id === 'disabled'}
                        style={stateStyle(v.id, s.id)}
                      >
                        Create
                      </Button>
                    </span>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="dx-table" role="region" aria-label="What changes in each state" tabIndex={0}>
        <table>
          <caption className="dx-sr">What changes in each state</caption>
          <thead>
            <tr>
              <th scope="col">State</th>
              <th scope="col">What changes</th>
              <th scope="col">Token</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Hover</th>
              <td>
                A soft shadow on every variant. Tonal darkens its label. Text gets a white fill and
                a purple border.
              </td>
              <td>
                <code>shadow-down-md</code> <code>color-on-primary-container</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Pressed</th>
              <td>The shadow goes away. Tonal and Text keep their hover colours.</td>
              <td>
                <span className="dx-mute">No new token</span>
              </td>
            </tr>
            <tr>
              <th scope="row">Focus</th>
              <td>
                A 4px ring around the button, in purple at 20% strength. Shown for keyboard use.
              </td>
              <td>
                <code>color-focus-ring</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Disabled</th>
              <td>
                The whole button at 60% opacity. No hover, no press, and it cannot be clicked.
              </td>
              <td>
                <span className="dx-mute">Opacity .6</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="sizes">Measurements by size</h2>
      <div className="dx-table" role="region" aria-label="Measurements by size" tabIndex={0}>
        <table>
          <caption className="dx-sr">Measurements by size</caption>
          <thead>
            <tr>
              <th scope="col">Measure</th>
              {SIZES.map((s) => (
                <th scope="col" key={s.id}>
                  {s.label}
                </th>
              ))}
              <th scope="col">Token</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Height</th>
              <td>48px</td>
              <td>40px</td>
              <td>32px</td>
              <td>
                <span className="dx-mute">Set by the component</span>
              </td>
            </tr>
            <tr>
              <th scope="row">Side padding, with a label</th>
              <td>11px</td>
              <td>11px</td>
              <td>9px</td>
              <td>
                <span className="dx-mute">No exact token</span>
              </td>
            </tr>
            <tr>
              <th scope="row">Width, icon only</th>
              <td>48px</td>
              <td>40px</td>
              <td>32px</td>
              <td>
                <span className="dx-mute">Square, same as height</span>
              </td>
            </tr>
            <tr>
              <th scope="row">Space between parts</th>
              <td>8px</td>
              <td>8px</td>
              <td>8px</td>
              <td>
                <code>space-8</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Corner radius</th>
              <td>4px</td>
              <td>4px</td>
              <td>4px</td>
              <td>
                <code>radius-xs</code>
              </td>
            </tr>
            <tr>
              <th scope="row">Label size and line height</th>
              <td className="nw">16 / 24</td>
              <td className="nw">16 / 24</td>
              <td className="nw">14 / 20</td>
              <td>
                <code>text-body-lg-*</code> <code>text-body-md-*</code>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="dx-bs__note">
        Why 11px? A button with a label has 11px of padding (9px on Small) plus a 1px border, so the
        label sits 12px from the edge on Large and Medium. The stylesheet also holds 7px and 5px as
        base values. Labelled and icon-only buttons replace them, so you will not see those numbers
        on screen.
      </p>

      <h2 id="colour">Colour by variant</h2>
      <div className="dx-table" role="region" aria-label="Colour by variant" tabIndex={0}>
        <table>
          <caption className="dx-sr">Colour by variant</caption>
          <thead>
            <tr>
              <th scope="col">Variant</th>
              <th scope="col">Background</th>
              <th scope="col">Label and icon</th>
              <th scope="col">Border</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">Filled</th>
              <td>
                <Swatch token="color-primary" />
              </td>
              <td>
                <Swatch token="color-on-primary" />
              </td>
              <td>
                <span className="dx-mute">Transparent</span>
              </td>
            </tr>
            <tr>
              <th scope="row">Tonal</th>
              <td>
                <Swatch token="color-primary-container" />
              </td>
              <td>
                <Swatch token="color-primary" />
              </td>
              <td>
                <span className="dx-mute">Transparent</span>
              </td>
            </tr>
            <tr>
              <th scope="row">Outline</th>
              <td>
                <Swatch token="color-surface-container-lowest" />
              </td>
              <td>
                <Swatch token="color-primary" />
              </td>
              <td>
                <Swatch token="color-primary" />
              </td>
            </tr>
            <tr>
              <th scope="row">Text</th>
              <td>
                <span className="dx-mute">None</span>
              </td>
              <td>
                <Swatch token="color-primary" />
              </td>
              <td>
                <span className="dx-mute">Transparent</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
