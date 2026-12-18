import specs from '@/lib/specs.generated.json';
import { H2 } from './parts';
import TokenChip from './TokenChip';

type Rule = { selector: string; state: boolean; decls: [string, string, string][] };
const DATA = specs as unknown as Record<string, Rule[]>;

const TOKEN = /\b((?:color|space|radius|shadow|text|font)-[a-z0-9-]+)/g;
const COLOUR_PROP = /^(background|background-color|color|border-color|fill|stroke)$/;
const isColour = (v: string) => /^(#|rgb)/.test(v.trim());
const words = (s: string) => {
  const t = s
    .replace(/([a-z0-9])([A-Z])/g, '$1 $2')
    .replace(/[-_]/g, ' ')
    .toLowerCase();
  return t[0].toUpperCase() + t.slice(1);
};
/** Names a designer would recognise, for the class names in the stylesheet. */
const COMMON: Record<string, string> = {
  root: 'Container',
  icon: 'Icon',
  label: 'Label',
  title: 'Title',
  heading: 'Heading',
  message: 'Message',
  description: 'Description',
  close: 'Close button',
};
const NAMES: Record<string, Record<string, string>> = {
  Alert: {
    stripe: 'Status stripe',
    body: 'Content area',
    top: 'Icon on top',
    content: 'Text block',
    main: 'Text and buttons',
    leftLayout: 'Icon on the left',
    actions: 'Buttons',
    tonal: 'Tonal style',
    filled: 'Filled style',
  },
};
const label = (selector: string, mod: string) => {
  const [base, ...pseudo] = selector.replace(/:not\([^)]*\)/g, '').split(':');
  const parts = base
    .replace(/^\./, '')
    .split(/[.\s›]+/)
    .filter(Boolean)
    .map((c) => NAMES[mod]?.[c] ?? COMMON[c] ?? words(c));
  return parts.join(' · ') + (pseudo.length ? ` (${pseudo.join(', ')})` : '');
};
/** Rules with the same selector become one, and the last value of a property wins. */
const merge = (rules: Rule[]): Rule[] => {
  const map = new Map<string, Rule>();
  for (const r of rules) {
    const key = `${r.selector}|${r.state}`;
    const have = map.get(key);
    if (!have) {
      map.set(key, { ...r, decls: [...r.decls] });
      continue;
    }
    for (const d of r.decls) {
      const i = have.decls.findIndex((x) => x[0] === d[0]);
      if (i >= 0) have.decls[i] = d;
      else have.decls.push(d);
    }
  }
  return [...map.values()];
};
/** Values that say "nothing here", so they are left out of the main table. */
const EMPTY = /^(0|0px|0 0|none|inherit|auto|normal|transparent)$/;
const STATE_KINDS: [string, RegExp][] = [
  ['hover', /:hover/],
  ['pressed', /:active/],
  ['focus', /:focus/],
  ['disabled', /:disabled|\[disabled\]|aria-disabled|data-disabled/],
];
const PROP: Record<string, string> = {
  'font-size': 'Font size',
  'line-height': 'Line height',
  'font-weight': 'Font weight',
  'border-radius': 'Corner radius',
  'box-shadow': 'Shadow',
  'padding-inline': 'Padding (sides)',
  'padding-block': 'Padding (top and bottom)',
  'min-width': 'Min width',
  'max-width': 'Max width',
  'min-height': 'Min height',
  'max-height': 'Max height',
  'background-color': 'Background',
  'border-color': 'Border colour',
  color: 'Colour',
};
const pretty = (p: string) => PROP[p] ?? p[0].toUpperCase() + p.slice(1).replace(/-/g, ' ');

function Table({ rules, caption, mod }: { rules: Rule[]; caption: string; mod: string }) {
  const rows = rules.flatMap((r) =>
    r.decls.map(([p, raw, val], i) => ({ r, p, raw, val, first: i === 0 })),
  );
  if (!rows.length) return null;
  return (
    <div className="dx-table" role="group" aria-label={caption} tabIndex={0}>
      <table>
        <thead>
          <tr>
            <th scope="col">Part</th>
            <th scope="col">Property</th>
            <th scope="col">Token or value</th>
            <th scope="col">Result</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((x, i) => (
            <tr key={i}>
              <th scope="row">
                {x.first ? (
                  <code>{label(x.r.selector, mod)}</code>
                ) : (
                  <span className="dx-sronly">{label(x.r.selector, mod)}</span>
                )}
              </th>
              <td>{pretty(x.p)}</td>
              <td>
                <code>{x.raw}</code>
              </td>
              <td>
                {COLOUR_PROP.test(x.p) && isColour(x.val) && (
                  <i className="dx-tok__sw" style={{ background: x.val }} aria-hidden="true" />
                )}
                <code>{x.val === x.raw ? '' : x.val}</code>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/** The Specs tab: real values read from the built stylesheet, so they always match the components. */
export default function Specs({
  modules,
  mode = 'full',
}: {
  modules: string[];
  /** full: everything. tokens: only the token list. raw: only the full list of values. */
  mode?: 'full' | 'tokens' | 'raw';
}) {
  const mods = modules.filter((m) => DATA[m]);
  const used = new Set<string>();
  for (const m of mods)
    for (const r of DATA[m])
      for (const d of r.decls) for (const t of d[1].match(TOKEN) ?? []) used.add(t);
  const kinds: [string, string][] = [
    ['color', 'Colour'],
    ['text', 'Type'],
    ['font', 'Font'],
    ['space', 'Spacing'],
    ['radius', 'Radius'],
    ['shadow', 'Shadow'],
  ];
  const tokens = (
    <div className="dx-used">
      {kinds.map(([k, l]) => {
        const list = [...used].filter((t) => t.startsWith(`${k}-`)).sort();
        return list.length ? (
          <div key={k}>
            <b>{l}</b>
            <ul>
              {list.map((t) => (
                <li key={t}>
                  <TokenChip token={t} swatch={k === 'color'} />
                </li>
              ))}
            </ul>
          </div>
        ) : null;
      })}
    </div>
  );
  const sections = mods.map((m) => {
    const all = merge(DATA[m]);
    const clean = all
      .map((r) => ({ ...r, decls: r.decls.filter((d) => !EMPTY.test(d[2].trim())) }))
      .filter((r) => !r.state && r.decls.length);
    const rawCount = all.reduce((n, r) => n + r.decls.length, 0);
    const states = all.filter((r) => r.state);
    const kindsHere = STATE_KINDS.filter(([, re]) => states.some((r) => re.test(r.selector)));
    const missing = STATE_KINDS.filter(([k]) => !kindsHere.some(([x]) => x === k)).map(([k]) => k);
    return { m, all, clean, rawCount, states, kindsHere, missing };
  });

  if (mode === 'tokens') return tokens;
  if (mode === 'raw')
    return (
      <>
        {sections.map(({ m, all, rawCount }) => (
          <details className="dx-raw" key={m}>
            <summary>Every value read from the stylesheet ({rawCount} rows)</summary>
            <Table caption={`${m} all values`} rules={all} mod={m} />
          </details>
        ))}
      </>
    );
  return (
    <>
      <p>
        These values are read from the real stylesheet of <code>@pixxels/react</code>, so they match
        what you see on screen. Each row shows the token, and the value it gives.
      </p>
      <H2>Tokens used</H2>
      {tokens}
      {sections.map(({ m, all, clean, rawCount, states, kindsHere, missing }) => (
        <div key={m}>
          <H2>{mods.length > 1 ? `Measurements: ${m}` : 'Measurements'}</H2>
          <Table caption={`${m} measurements`} rules={clean} mod={m} />
          <details className="dx-raw">
            <summary>Show every value read from the stylesheet ({rawCount} rows)</summary>
            <Table caption={`${m} all values`} rules={all.filter((r) => !r.state)} mod={m} />
          </details>
          <H2>{mods.length > 1 ? `States: ${m}` : 'States'}</H2>
          {states.length ? (
            <>
              <p>
                The stylesheet defines these states: {kindsHere.map(([k]) => k).join(', ')}.
                {missing.length > 0 && <> It has no separate look for {missing.join(', ')}.</>}
              </p>
              <Table caption={`${m} states`} rules={states} mod={m} />
            </>
          ) : (
            <p>
              This component has no hover, pressed, focus or disabled styles of its own in the
              stylesheet.
            </p>
          )}
        </div>
      ))}
    </>
  );
}
