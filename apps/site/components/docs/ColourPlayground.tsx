'use client';
import { useMemo, useState, type CSSProperties } from 'react';
import { SCREENS, Screen, type ScreenId } from '../ExamplesScreens';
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
  tintedGrey,
  type Family,
} from '@/lib/palette';

type Seed = { id: Family; label: string; hint: string; def: string };

const SEEDS: Seed[] = [
  { id: 'primary', label: 'Primary', hint: 'Buttons, links, selected items', def: '#7a3eed' },
  { id: 'neutral', label: 'Neutral', hint: 'Backgrounds, text, borders', def: '#6b6b6b' },
  { id: 'success', label: 'Success', hint: 'Positive status', def: '#15803d' },
  { id: 'warning', label: 'Warning', hint: 'Caution status', def: '#f59e0b' },
  { id: 'error', label: 'Error', hint: 'Errors and destructive actions', def: '#dc2626' },
  { id: 'info', label: 'Info', hint: 'Neutral information', def: '#2563eb' },
];

const EXTRA_DEF = { secondary: '#0f766e', tertiary: '#db2777' } as const;
type Extra = keyof typeof EXTRA_DEF;

function Row({
  label,
  hint,
  value,
  onChange,
  badge,
  onRemove,
  check,
  strip,
}: {
  label: string;
  hint: string;
  value: string;
  onChange: (v: string) => void;
  badge?: string;
  onRemove?: () => void;
  check?: { ok: boolean; text: string };
  strip?: string[];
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
        </b>
        <small>{hint}</small>
      </div>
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
        <button type="button" className="cpl__x" onClick={onRemove} aria-label={`Remove ${label}`}>
          ×
        </button>
      )}
      {(strip || check) && (
        <div className="cpl__line">
          {strip && (
            <div className="cpl__strip" aria-hidden="true">
              {strip.map((c, i) => (
                <i key={i} style={{ background: c }} />
              ))}
            </div>
          )}
          {check && (
            <span
              className={`cpl__chk ${check.ok ? 'is-ok' : 'is-low'}`}
              title="Contrast of text on this colour"
            >
              {check.text}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default function ColourPlayground() {
  const [vals, setVals] = useState<Record<Family, string>>(
    () => Object.fromEntries(SEEDS.map((s) => [s.id, s.def])) as Record<Family, string>,
  );
  const [extra, setExtra] = useState<Partial<Record<Extra, string>>>({});
  const [brand, setBrand] = useState('#7a3eed');
  const [screen, setScreen] = useState<ScreenId>('table');

  const set = (id: Family, v: string) => setVals((p) => ({ ...p, [id]: v }));

  /** One brand colour fills Primary and gives Neutral a soft tint of the same hue. */
  const setBrandColour = (v: string) => {
    setBrand(v);
    setVals((p) => ({
      ...p,
      primary: v,
      neutral: v.toLowerCase() === '#7a3eed' ? '#6b6b6b' : tintedGrey(v),
    }));
  };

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
    for (const s of SEEDS) {
      if (vals[s.id].toLowerCase() === s.def) continue;
      const v = familyVars(s.id, vals[s.id]);
      Object.assign(vars, v);
      any = true;
      lines.push(`  /* ${s.label} */`);
      for (const [k, x] of Object.entries(v)) {
        if (/-a(50|60|70|80|90)$/.test(k)) continue;
        lines.push(`  ${k}: ${x};`);
      }
    }
    if (any || extra.secondary || extra.tertiary) {
      const own = { ...vars };
      Object.assign(vars, roleVars(), own);
    }
    if (extra.secondary) Object.assign(vars, secondaryVars(extra.secondary));
    if (extra.tertiary) Object.assign(vars, tertiaryVars(extra.tertiary));
    return {
      style: vars as CSSProperties,
      css: lines.length
        ? `:root {\n${lines.join('\n')}\n}`
        : '/* Nothing changed yet. Pick a colour above. */',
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
    setBrand(p);
    setVals((v) => ({ ...v, primary: p, neutral: tintedGrey(p) }));
    setExtra((e) => ({
      ...(e.secondary ? { secondary: shiftHue(p, 40) } : {}),
      ...(e.tertiary ? { tertiary: shiftHue(p, 200) } : {}),
    }));
  };
  const reset = () => {
    setBrand('#7a3eed');
    setVals(Object.fromEntries(SEEDS.map((s) => [s.id, s.def])) as Record<Family, string>);
    setExtra({});
  };

  return (
    <div className="cpl">
      <div className="cpl__panel">
        <div className="cpl__head">
          <div>
            <b>Seed colours</b>
            <small>Each colour creates its full 50 to 900 scale.</small>
          </div>
          <div className="cpl__acts">
            <button type="button" onClick={shuffle}>
              Shuffle
            </button>
            <button type="button" onClick={reset} disabled={!changed}>
              Reset
            </button>
          </div>
        </div>
        <div className="cpl__brand">
          <Row
            label="Brand colour"
            hint="Fills Primary and softly tints Neutral. Change any colour below to override it."
            value={brand}
            onChange={setBrandColour}
          />
        </div>
        <div className="cpl__rows">
          {SEEDS.map((s) => (
            <Row
              key={s.id}
              label={s.label}
              hint={s.hint}
              value={vals[s.id]}
              onChange={(v) => set(s.id, v)}
              check={check(s.id)}
              strip={strip(s.id)}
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
              strip={stripOf(extra[k] as string)}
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
            Secondary and tertiary are not part of Pixxels yet, so they only show here. To use them
            in your own product, add them in your code and in Figma.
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
        <div role="group" aria-label="Example screen" className="dx-tok__bar cpl__tabs">
          <div>
            {SCREENS.map((s) => (
              <button
                key={s.id}
                type="button"
                aria-pressed={screen === s.id}
                className={screen === s.id ? 'is-on' : ''}
                onClick={() => setScreen(s.id)}
              >
                {s.t}
              </button>
            ))}
          </div>
        </div>
        <div className="cpl__stage" data-fit-host style={style}>
          <div className="cpl__screen" inert aria-hidden="true" key={screen}>
            <Screen id={screen} />
          </div>
        </div>
        <p className="cpl__note">
          Only this preview changes. The rest of the site keeps the Pixxels colours. Nothing is
          saved.
        </p>
      </div>

      <div className="dx-code cpl__css">
        <div className="dx-code__bar">
          <i />
          <i />
          <i />
          <span>Your CSS. Paste it into your global stylesheet.</span>
          <CopyButton text={css} />
        </div>
        <pre>
          <code>{css}</code>
        </pre>
      </div>
    </div>
  );
}
