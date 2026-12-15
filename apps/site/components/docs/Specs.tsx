import specs from '@/lib/specs.generated.json';
import { H2 } from './parts';

type Rule = { selector: string; state: boolean; decls: [string, string, string][] };
const DATA = specs as unknown as Record<string, Rule[]>;

const TOKEN = /\b((?:color|space|radius|shadow|text|font)-[a-z0-9-]+)/g;
const COLOUR_PROP = /^(background|background-color|color|border-color|fill|stroke)$/;
const isColour = (v: string) => /^(#|rgb)/.test(v.trim());
const label = (s: string) => s.replace(/^\./, '').replace(/\./g, ' · ');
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

function Table({ rules, caption }: { rules: Rule[]; caption: string }) {
  const rows = rules.flatMap((r) =>
    r.decls.map(([p, raw, val], i) => ({ r, p, raw, val, first: i === 0 })),
  );
  if (!rows.length) return null;
  return (
    <div className="dx-table" role="region" aria-label={caption} tabIndex={0}>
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
              <th scope="row">{x.first ? <code>{label(x.r.selector)}</code> : null}</th>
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
export default function Specs({ modules }: { modules: string[] }) {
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
  return (
    <>
      <p>
        These values are read from the real stylesheet of <code>@pixxels/react</code>, so they match
        what you see on screen. Each row shows the token, and the value it gives.
      </p>
      <H2>Tokens used</H2>
      <div className="dx-used">
        {kinds.map(([k, l]) => {
          const list = [...used].filter((t) => t.startsWith(`${k}-`)).sort();
          return list.length ? (
            <div key={k}>
              <b>{l}</b>
              <ul>
                {list.map((t) => (
                  <li key={t}>
                    {k === 'color' && (
                      <i
                        className="dx-tok__sw"
                        style={{ background: `var(--px-${t})` }}
                        aria-hidden="true"
                      />
                    )}
                    <code>{t}</code>
                  </li>
                ))}
              </ul>
            </div>
          ) : null;
        })}
      </div>
      {mods.map((m) => (
        <div key={m}>
          <H2>{mods.length > 1 ? `Measurements: ${m}` : 'Measurements'}</H2>
          <Table caption={`${m} measurements`} rules={DATA[m].filter((r) => !r.state)} />
          <H2>{mods.length > 1 ? `States: ${m}` : 'States'}</H2>
          <p>How the look changes on hover, press, focus and when disabled.</p>
          <Table caption={`${m} states`} rules={DATA[m].filter((r) => r.state)} />
        </div>
      ))}
    </>
  );
}
