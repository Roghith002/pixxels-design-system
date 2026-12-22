'use client';
import { useMemo, useState, type CSSProperties } from 'react';
import { SCREENS, Screen, type ScreenId } from '../ExamplesScreens';
import { Tab, TabList, TabPanel, Tabs } from '../ui';
import CopyButton from './CopyButton';
import {
  contrast,
  familyVars,
  isHex,
  neutralRamp,
  ramp,
  STEPS,
  onColour,
  randomSeed,
  roleVars,
  secondaryVars,
  shiftHue,
  tertiaryVars,
  type Family,
} from '@/lib/palette';

type Seed = { id: Family; label: string; hint: string; def: string };

const SEEDS: Seed[] = [
  {
    id: 'primary',
    label: 'Primary',
    hint: 'Main buttons, links, selected items and focus rings',
    def: '#7a3eed',
  },
  {
    id: 'neutral',
    label: 'Neutral',
    hint: 'Page and card backgrounds, text and borders',
    def: '#6b6b6b',
  },
  {
    id: 'success',
    label: 'Success',
    hint: 'Success messages, confirmed steps and positive badges',
    def: '#15803d',
  },
  {
    id: 'warning',
    label: 'Warning',
    hint: 'Cautions and things that need a second look',
    def: '#f59e0b',
  },
  {
    id: 'error',
    label: 'Error',
    hint: 'Error messages, failed fields and delete actions',
    def: '#dc2626',
  },
  {
    id: 'info',
    label: 'Info',
    hint: 'Helpful notes, tips and neutral information',
    def: '#2563eb',
  },
];

const EXTRA_DEF = { secondary: '#0f766e', tertiary: '#db2777' } as const;
type Extra = keyof typeof EXTRA_DEF;

/** One colour: swatch, name and hint, contrast note, hex field and (optionally) its scale. */
function Row({
  label,
  hint,
  value,
  onChange,
  badge,
  onRemove,
  check,
}: {
  label: string;
  hint: string;
  value: string;
  onChange: (v: string) => void;
  badge?: string;
  onRemove?: () => void;
  check?: { ok: boolean; text: string };
}) {
  const [draft, setDraft] = useState(value);
  const [seen, setSeen] = useState(value);
  if (seen !== value) {
    setSeen(value);
    setDraft(value);
  }
  return (
    <div className="cpl__row">
      <label className="cpl__sw">
        <input
          type="color"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          aria-label={`${label} colour`}
        />
        <span style={{ background: value }} />
      </label>
      <div className="cpl__txt">
        <b>
          {label}
          {badge && <em>{badge}</em>}
          {check && (
            <span
              className={`cpl__chk ${check.ok ? 'is-ok' : 'is-low'}`}
              title="Contrast of text on this colour"
            >
              {check.text}
            </span>
          )}
        </b>
        <small>{hint}</small>
      </div>
      <div className="cpl__end">
        <input
          className="cpl__hex"
          value={draft}
          spellCheck={false}
          maxLength={7}
          aria-label={`${label} hex value`}
          onChange={(e) => {
            const v = e.target.value.startsWith('#') ? e.target.value : `#${e.target.value}`;
            setDraft(v);
            if (isHex(v)) onChange(v.toLowerCase());
          }}
          onBlur={() => setDraft(value)}
        />
        {onRemove && (
          <button
            type="button"
            className="cpl__x"
            onClick={onRemove}
            aria-label={`Remove ${label}`}
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}

const FAMILIES = [
  { id: 'primary', label: 'Primary' },
  { id: 'success', label: 'Success' },
  { id: 'warning', label: 'Warning' },
  { id: 'error', label: 'Error' },
  { id: 'info', label: 'Info' },
];
const SURFACES = [
  { token: 'background', name: 'background' },
  { token: 'surface-container-lowest', name: 'lowest' },
  { token: 'surface-container-low', name: 'low' },
  { token: 'surface-container', name: 'container' },
  { token: 'surface-container-high', name: 'high' },
  { token: 'surface-container-highest', name: 'highest' },
];

function Chip({
  token,
  fg,
  short,
  shortOn,
}: {
  token: string;
  fg: string;
  short: string;
  shortOn: string;
}) {
  return (
    <div
      className="cpl__chip"
      title={`${token} with ${fg}`}
      style={{ background: `var(--px-color-${token})`, color: `var(--px-color-${fg})` }}
    >
      <code>{short}</code>
      <b>{shortOn}</b>
    </div>
  );
}

function Roles({ style }: { style: CSSProperties }) {
  return (
    <div className="cpl__board" style={style}>
      <section className="cpl__grp">
        <h4>Brand and status</h4>
        <div className="cpl__fams">
          {FAMILIES.map((f) => (
            <div key={f.id} className="cpl__fam">
              <p>{f.label}</p>
              <Chip token={f.id} fg={`on-${f.id}`} short={f.id} shortOn={`on-${f.id}`} />
              <Chip
                token={`${f.id}-container`}
                fg={`on-${f.id}-container`}
                short="container"
                shortOn="on-container"
              />
            </div>
          ))}
        </div>
        <p className="cpl__note">
          Containers are the soft version of each colour. Their full names are{' '}
          <code>primary-container</code> and <code>on-primary-container</code>, and so on.
        </p>
      </section>

      <section className="cpl__grp">
        <h4>Surfaces</h4>
        <div className="cpl__surfs">
          {SURFACES.map((x) => (
            <div
              key={x.token}
              className="cpl__chip cpl__chip--surf"
              style={{
                background: `var(--px-color-${x.token})`,
                color: 'var(--px-color-on-surface)',
              }}
            >
              <code>{x.name}</code>
              <b>Aa</b>
            </div>
          ))}
        </div>
      </section>

      <section className="cpl__grp">
        <h4>Text and lines</h4>
        <div className="cpl__textrow">
          <div
            className="cpl__chip cpl__chip--surf"
            style={{
              background: 'var(--px-color-surface-container-lowest)',
              color: 'var(--px-color-on-surface)',
            }}
          >
            <code>on-surface</code>
            <b>Headings and body</b>
          </div>
          <div
            className="cpl__chip cpl__chip--surf"
            style={{
              background: 'var(--px-color-surface-container-lowest)',
              color: 'var(--px-color-on-surface-variant)',
            }}
          >
            <code>on-surface-variant</code>
            <b>Helpers and captions</b>
          </div>
        </div>
        <div className="cpl__lines">
          {[1, 2, 3, 4, 5].map((n) => (
            <div key={n}>
              <i style={{ background: `var(--px-color-outline-${n})` }} />
              <small>outline-{n}</small>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function Scales({
  rows,
}: {
  rows: { id: string; label: string; note?: string; colours: string[] }[];
}) {
  return (
    <div className="cpl__board">
      {rows.map((r) => (
        <section key={r.id} className="cpl__grp">
          <h4>
            {r.label}
            {r.note && <em>{r.note}</em>}
          </h4>
          <div className="cpl__scale">
            {r.colours.map((c, i) => (
              <div key={i}>
                <i style={{ background: c }} />
                <small>{STEPS[i]}</small>
              </div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

export default function ColourPlayground() {
  const [vals, setVals] = useState<Record<Family, string>>(
    () => Object.fromEntries(SEEDS.map((s) => [s.id, s.def])) as Record<Family, string>,
  );
  const [extra, setExtra] = useState<Partial<Record<Extra, string>>>({});
  const [screen, setScreen] = useState<ScreenId>('table');

  const set = (id: Family, v: string) => setVals((p) => ({ ...p, [id]: v }));

  const strip = (id: Family): string[] => {
    const steps = [50, 100, 200, 300, 400, 500, 600, 700, 800, 900];
    const def = SEEDS.find((x) => x.id === id)?.def;
    if (def && vals[id].toLowerCase() === def)
      return steps.map((n) => `var(--px-color-${id}-${n})`);
    const r = id === 'neutral' ? neutralRamp(vals[id]) : ramp(vals[id]);
    return steps.map((n) => r[n]);
  };
  const stripOf = (c: string) => {
    const r = ramp(c);
    return STEPS.map((n) => r[n]);
  };

  const { style, css } = useMemo(() => {
    const vars: Record<string, string> = {};
    let any = false;
    const lines: string[] = [];
    const add = (s: Seed) => {
      const v = familyVars(s.id, vals[s.id]);
      Object.assign(vars, v);
      lines.push(`  /* ${s.label} */`);
      for (const [k, x] of Object.entries(v)) {
        if (/-a(50|60|70|80|90)$/.test(k)) continue;
        lines.push(`  ${k}: ${x};`);
      }
    };
    for (const s of SEEDS) {
      if (vals[s.id].toLowerCase() === s.def) continue;
      add(s);
      any = true;
    }
    if (any || extra.secondary || extra.tertiary) {
      const own = { ...vars };
      Object.assign(vars, roleVars(), own);
    }
    if (extra.secondary) Object.assign(vars, secondaryVars(extra.secondary));
    if (extra.tertiary) Object.assign(vars, tertiaryVars(extra.tertiary));
    // Before anything changes, show the Primary colours so the box is never empty.
    const starter = lines.length === 0;
    if (starter) add(SEEDS[0]);
    return {
      style: vars as CSSProperties,
      css: `${starter ? '/* These are the Pixxels defaults. Change a colour and this updates. */\n' : ''}:root {\n${lines.join('\n')}\n}`,
    };
  }, [vals, extra]);

  const check = (id: Family) => {
    const c = vals[id];
    if (id === 'neutral') {
      const r = contrast('#121212', '#f9fafc');
      return { ok: true, text: `${r.toFixed(1)}:1` };
    }
    const r = contrast(c, onColour(c));
    return { ok: r >= 4.5, text: r >= 4.5 ? `AA ${r.toFixed(1)}:1` : `Low ${r.toFixed(1)}:1` };
  };

  const changed =
    SEEDS.some((s) => vals[s.id].toLowerCase() !== s.def) || Object.keys(extra).length > 0;
  const low = SEEDS.filter((s) => s.id !== 'neutral' && !check(s.id).ok);

  const shuffle = () => {
    const p = randomSeed();
    setVals((v) => ({ ...v, primary: p }));
    setExtra((e) => ({
      ...(e.secondary ? { secondary: shiftHue(p, 40) } : {}),
      ...(e.tertiary ? { tertiary: shiftHue(p, 200) } : {}),
    }));
  };
  const reset = () => {
    setVals(Object.fromEntries(SEEDS.map((s) => [s.id, s.def])) as Record<Family, string>);
    setExtra({});
  };

  const scaleRows = [
    ...SEEDS.map((s) => ({ id: s.id, label: s.label, colours: strip(s.id) })),
    ...(Object.keys(extra) as Extra[]).map((k) => ({
      id: k,
      label: k === 'secondary' ? 'Secondary' : 'Tertiary',
      note: 'Preview only',
      colours: stripOf(extra[k] as string),
    })),
  ];

  return (
    <div className="cpl">
      <div className="cpl__work">
        <div className="cpl__panel">
          <div className="cpl__head">
            <h3>Your colours</h3>
            <div className="cpl__acts">
              <button type="button" onClick={shuffle}>
                Shuffle
              </button>
              <button type="button" onClick={reset} disabled={!changed}>
                Reset
              </button>
            </div>
          </div>
          <p className="cpl__lead">Set each colour. Pixxels builds the shades for you.</p>
          <div className="cpl__rows">
            {SEEDS.map((s) => (
              <Row
                key={s.id}
                label={s.label}
                hint={s.hint}
                value={vals[s.id]}
                onChange={(v) => set(s.id, v)}
                check={check(s.id)}
              />
            ))}
            {(Object.keys(extra) as Extra[]).map((k) => (
              <Row
                key={k}
                label={k === 'secondary' ? 'Secondary' : 'Tertiary'}
                hint={
                  k === 'secondary'
                    ? 'Tonal buttons, avatars, chips'
                    : 'Hover, selection and focus tints'
                }
                badge="Preview only"
                value={extra[k] as string}
                onChange={(v) => setExtra((p) => ({ ...p, [k]: v }))}
                onRemove={() =>
                  setExtra((p) => {
                    const n = { ...p };
                    delete n[k];
                    return n;
                  })
                }
              />
            ))}
          </div>
          <div className="cpl__add">
            {(Object.keys(EXTRA_DEF) as Extra[])
              .filter((k) => !extra[k])
              .map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setExtra((p) => ({ ...p, [k]: EXTRA_DEF[k] }))}
                >
                  + Add {k} colour
                </button>
              ))}
            <small>
              Secondary and tertiary are not part of Pixxels yet, so they only show here. To use
              them in your own product, add them in your code and in Figma.
            </small>
          </div>
          {low.length > 0 && (
            <p className="cpl__warn" role="status">
              Text on {low.map((s) => s.label.toLowerCase()).join(', ')} falls below the AA contrast
              of 4.5:1. Try a darker shade of that colour.
            </p>
          )}
        </div>

        <div className="cpl__view">
          <section className="cpl__sec" aria-labelledby="cpl-screens">
            <header>
              <span>01</span>
              <h3 id="cpl-screens">Screens</h3>
              <p>Your colours on real screens. Only this preview changes. Nothing is saved.</p>
            </header>
            <Tabs
              value={screen}
              onValueChange={(v: string) => setScreen(v as ScreenId)}
              type="underline"
              size="sm"
              className="cpl__tabs"
            >
              <TabList aria-label="Example screen">
                {SCREENS.map((s) => (
                  <Tab key={s.id} value={s.id}>
                    {s.t}
                  </Tab>
                ))}
              </TabList>
              <TabPanel value={screen}>
                <div className="cpl__stage" data-fit-host style={style}>
                  <div className="cpl__screen" inert aria-hidden="true" key={screen}>
                    <Screen id={screen} />
                  </div>
                </div>
              </TabPanel>
            </Tabs>
          </section>

          <section className="cpl__sec" aria-labelledby="cpl-semantic">
            <header>
              <span>02</span>
              <h3 id="cpl-semantic">Semantic</h3>
              <p>
                The roles components use, such as <code>primary</code> and <code>on-primary</code>.
                Each role points at a shade of one of your colours.
              </p>
            </header>
            <Roles style={style} />
          </section>

          <section className="cpl__sec" aria-labelledby="cpl-primitive">
            <header>
              <span>03</span>
              <h3 id="cpl-primitive">Primitive</h3>
              <p>
                The raw shades each colour makes, from 50 (lightest) to 900 (darkest). Roles are
                built from these.
              </p>
            </header>
            <Scales rows={scaleRows} />
          </section>
        </div>
      </div>

      <div className="dx-code cpl__css">
        <div className="dx-code__bar">
          <i />
          <i />
          <i />
          <span>Your CSS. Paste it into your global stylesheet.</span>
          <CopyButton text={css} />
        </div>
        <pre tabIndex={0} aria-label="Your CSS">
          <code>{css}</code>
        </pre>
      </div>
    </div>
  );
}
