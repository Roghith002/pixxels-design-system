'use client';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from 'react';
import { Button, IconButton } from '../ui';
import { CaretDown, Plus } from '../icons';

export type Variant = 'filled' | 'tonal' | 'outline' | 'text';
export type Size = 'lg' | 'md' | 'sm';
export type Layout = 'label' | 'left' | 'right' | 'both' | 'count' | 'icon';
export type State = 'rest' | 'hover' | 'pressed' | 'focus' | 'disabled';

type Sel = { variant: Variant; size: Size; layout: Layout; state: State };
type Ctx = Sel & { set: (p: Partial<Sel>) => void };

const StudioCtx = createContext<Ctx | null>(null);

/** Holds the chosen button, so the studio and every tab describe the same one. */
export function StudioProvider({ children }: { children: ReactNode }) {
  const [sel, setSel] = useState<Sel>({
    variant: 'filled',
    size: 'md',
    layout: 'label',
    state: 'rest',
  });
  const set = useCallback((p: Partial<Sel>) => setSel((s) => ({ ...s, ...p })), []);
  return <StudioCtx.Provider value={{ ...sel, set }}>{children}</StudioCtx.Provider>;
}

export function useStudio() {
  const c = useContext(StudioCtx);
  if (!c) throw new Error('useStudio needs a StudioProvider');
  return c;
}

/** Moves the page to the studio, so a chosen button can be looked at. */
export function openStudio() {
  document.getElementById('studio')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

const VARIANTS: { id: Variant; label: string }[] = [
  { id: 'filled', label: 'Filled' },
  { id: 'tonal', label: 'Tonal' },
  { id: 'outline', label: 'Outline' },
  { id: 'text', label: 'Text' },
];
const SIZES: { id: Size; label: string }[] = [
  { id: 'lg', label: 'Large' },
  { id: 'md', label: 'Medium' },
  { id: 'sm', label: 'Small' },
];
const LAYOUTS: { id: Layout; label: string }[] = [
  { id: 'label', label: 'Label' },
  { id: 'left', label: 'Icon left' },
  { id: 'right', label: 'Icon right' },
  { id: 'both', label: 'Both icons' },
  { id: 'count', label: 'Count' },
  { id: 'icon', label: 'Icon only' },
];
const STATES: { id: State; label: string }[] = [
  { id: 'rest', label: 'Rest' },
  { id: 'hover', label: 'Hover' },
  { id: 'pressed', label: 'Pressed' },
  { id: 'focus', label: 'Focus' },
  { id: 'disabled', label: 'Disabled' },
];

/** The look of a state, drawn on a real button with the stylesheet's own values. */
export function stateStyle(variant: Variant, state: State): CSSProperties | undefined {
  if (state === 'hover' || state === 'pressed') {
    const s: CSSProperties = {};
    s.boxShadow = state === 'hover' ? 'var(--px-shadow-down-md)' : 'none';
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

/** The button for one choice. Used by the stage and by the page's tables. */
export function StudioButton({ sel, label = 'Create' }: { sel: Sel; label?: string }) {
  const style = stateStyle(sel.variant, sel.state);
  const common = {
    variant: sel.variant,
    size: sel.size,
    style,
    disabled: sel.state === 'disabled',
    tabIndex: -1,
  };
  if (sel.layout === 'icon')
    return <IconButton {...common} icon={Plus} label="Add" data-studio-button="" />;
  return (
    <Button
      {...common}
      data-studio-button=""
      leftIcon={sel.layout === 'left' || sel.layout === 'both' ? Plus : undefined}
      rightIcon={sel.layout === 'right' || sel.layout === 'both' ? CaretDown : undefined}
      count={sel.layout === 'count' ? 3 : undefined}
    >
      {label}
    </Button>
  );
}

/** A pressable tile that shows a real button. A div, because a button cannot hold a button. */
export function Tile({
  className,
  label,
  pressed,
  onPick,
  children,
}: {
  className?: string;
  label: string;
  pressed?: boolean;
  onPick: () => void;
  children: ReactNode;
}) {
  return (
    <div
      role="button"
      tabIndex={0}
      className={className}
      aria-label={label}
      aria-pressed={pressed}
      onClick={onPick}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onPick();
        }
      }}
    >
      <span inert>{children}</span>
    </div>
  );
}

/* ---------- reading the real button ---------- */

type Rgba = [number, number, number, number];
function parse(c: string): Rgba | null {
  const n = c.match(/-?\d*\.?\d+/g)?.map(Number);
  if (!n || n.length < 3) return null;
  const srgb = c.startsWith('color(');
  const k = srgb ? 255 : 1;
  return [n[0] * k, n[1] * k, n[2] * k, n[3] ?? 1];
}
const hex = (c: Rgba) =>
  '#' +
  c
    .slice(0, 3)
    .map((v) =>
      Math.round(v as number)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');
const lum = (c: Rgba) => {
  const f = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]);
};
const ratio = (a: Rgba, b: Rgba) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const over = (top: Rgba, under: Rgba): Rgba => {
  const a = top[3];
  return [
    top[0] * a + under[0] * (1 - a),
    top[1] * a + under[1] * (1 - a),
    top[2] * a + under[2] * (1 - a),
    1,
  ];
};
const px = (v: string) => `${Math.round(parseFloat(v) * 100) / 100}px`;

type Read = {
  height: string;
  width: string;
  padding: string;
  gap: string;
  radius: string;
  font: string;
  fill: Rgba | null;
  text: Rgba | null;
  border: string;
  borderColor: Rgba | null;
  shadow: string;
  stage: Rgba;
};

function readButton(root: HTMLElement | null): Read | null {
  const b = root?.querySelector<HTMLElement>('[data-studio-button]');
  if (!b || !root) return null;
  const cs = getComputedStyle(b);
  const stageCs = getComputedStyle(root);
  const pl = px(cs.paddingLeft);
  const pr = px(cs.paddingRight);
  return {
    height: px(String(b.offsetHeight)),
    width: px(String(b.offsetWidth)),
    padding: pl === pr ? pl : `${pl} / ${pr}`,
    gap: px(cs.columnGap === 'normal' ? '0' : cs.columnGap),
    radius: px(cs.borderTopLeftRadius),
    font: `${px(cs.fontSize)} / ${px(cs.lineHeight)}, ${cs.fontWeight}`,
    fill: parse(cs.backgroundColor),
    text: parse(cs.color),
    border: px(cs.borderTopWidth),
    borderColor: parse(cs.borderTopColor),
    shadow: cs.boxShadow === 'none' ? 'None' : 'Drop shadow (shadow-down-md)',
    stage: parse(stageCs.backgroundColor) ?? [255, 255, 255, 1],
  };
}

/** Token names, from the stylesheet. */
function tokens(sel: Sel) {
  const { variant: v, state: s, layout } = sel;
  const hovered = s === 'hover' || s === 'pressed';
  const fill =
    v === 'filled'
      ? 'color-primary'
      : v === 'tonal'
        ? 'color-primary-container'
        : v === 'outline'
          ? 'color-surface-container-lowest'
          : hovered
            ? 'color-surface-container-lowest'
            : null;
  const text =
    v === 'filled'
      ? 'color-on-primary'
      : v === 'tonal' && hovered
        ? 'color-on-primary-container'
        : 'color-primary';
  const border = v === 'outline' || (v === 'text' && hovered) ? 'color-primary' : null;
  const f = sel.size === 'sm' ? 'text-body-md' : 'text-body-lg';
  return {
    fill,
    text,
    border,
    font: f,
    gap: layout === 'label' || layout === 'icon' ? null : 'space-8',
  };
}

function Swatch({ c, token }: { c: Rgba | null; token: string | null }) {
  if (!c || c[3] === 0) return <span className="dx-mute">None</span>;
  return (
    <span className="dx-st__sw">
      <i style={{ background: `rgb(${c[0]} ${c[1]} ${c[2]} / ${c[3]})` }} aria-hidden="true" />
      <code>{hex(c)}</code>
      {token && <Copy text={token} label={token} />}
    </span>
  );
}

function Copy({ text, label, className }: { text: string; label?: string; className?: string }) {
  const [done, setDone] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);
  return (
    <button
      type="button"
      className={className ?? 'dx-st__copy'}
      aria-label={`Copy ${label ?? text}`}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          clearTimeout(t.current);
          t.current = setTimeout(() => setDone(false), 1400);
        } catch {
          /* clipboard blocked */
        }
      }}
    >
      {label ? <code>{label}</code> : null}
      <span aria-live="polite">{done ? 'Copied' : label ? 'Copy' : 'Copy'}</span>
    </button>
  );
}

function jsx(sel: Sel) {
  const a: string[] = [];
  if (sel.variant !== 'filled') a.push(`variant="${sel.variant}"`);
  if (sel.size !== 'md') a.push(`size="${sel.size}"`);
  if (sel.layout === 'icon') {
    a.push('icon={Plus}', 'label="Add"');
    if (sel.state === 'disabled') a.push('disabled');
    return `<IconButton ${a.join(' ')} />`;
  }
  if (sel.layout === 'left' || sel.layout === 'both') a.push('leftIcon={Plus}');
  if (sel.layout === 'right' || sel.layout === 'both') a.push('rightIcon={CaretDown}');
  if (sel.layout === 'count') a.push('count={3}');
  if (sel.state === 'disabled') a.push('disabled');
  const head = a.length ? `<Button ${a.join(' ')}>` : '<Button>';
  return `${head}Create</Button>`;
}

function imports(sel: Sel) {
  const names = [sel.layout === 'icon' ? 'IconButton' : 'Button'];
  const icons: string[] = [];
  if (['left', 'both', 'icon'].includes(sel.layout)) icons.push('Plus');
  if (['right', 'both'].includes(sel.layout)) icons.push('CaretDown');
  return (
    `import { ${names.join(', ')} } from '@pixxels/react';\n` +
    (icons.length ? `import { ${icons.join(', ')} } from '@pixxels/icons';\n` : '')
  );
}

function cssVars(sel: Sel) {
  const t = tokens(sel);
  const lines: string[] = [];
  if (t.fill) lines.push(`background: var(--px-${t.fill});`);
  lines.push(`color: var(--px-${t.text});`);
  if (t.border) lines.push(`border: 1px solid var(--px-${t.border});`);
  lines.push('border-radius: var(--px-radius-xs);');
  if (t.gap) lines.push(`gap: var(--px-${t.gap});`);
  return lines.join('\n');
}

function cx(...a: (string | false | undefined)[]) {
  return a.filter(Boolean).join(' ');
}

function Seg<T extends string>({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: T;
  options: { id: T; label: string }[];
  onChange: (v: T) => void;
}) {
  return (
    <div className="dx-st__row" role="radiogroup" aria-label={label}>
      <span className="dx-st__lab" aria-hidden="true">
        {label}
      </span>
      <div className="dx-st__seg">
        {options.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={value === o.id}
            className={value === o.id ? 'is-on' : ''}
            onClick={() => onChange(o.id)}
          >
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

type Pane = 'design' | 'code' | 'access';

/** The studio: choose a button, see it large, read everything about it. */
export function Studio() {
  const sel = useStudio();
  const { variant, size, layout, state, set } = sel;
  const stage = useRef<HTMLDivElement>(null);
  const [read, setRead] = useState<Read | null>(null);
  const [pane, setPane] = useState<Pane>('design');
  const [zoom, setZoom] = useState(2);
  const [guides, setGuides] = useState(true);
  const [pair, setPair] = useState(false);
  const t = tokens(sel);

  useEffect(() => {
    const id = requestAnimationFrame(() => setRead(readButton(stage.current)));
    return () => cancelAnimationFrame(id);
  }, [variant, size, layout, state, zoom]);

  const stageBg = read?.stage ?? ([255, 255, 255, 1] as Rgba);
  const fillSolid = read?.fill ? over(read.fill, stageBg) : stageBg;
  const textC = read?.text ?? ([0, 0, 0, 1] as Rgba);
  const textSolid = over(textC, fillSolid);
  const cr = read ? ratio(textSolid, fillSolid) : 0;
  const ring = parse('rgb(122 62 237 / 0.2)') as Rgba;
  const ringCr = read ? ratio(over(ring, stageBg), stageBg) : 0;
  const borderCr =
    read?.borderColor && read.borderColor[3] > 0
      ? ratio(over(read.borderColor, stageBg), stageBg)
      : 0;

  const spec = () => {
    if (!read) return '';
    return [
      `Pixxels Button — ${variant}, ${size}, ${layout}, ${state}`,
      `Height ${read.height}, width ${read.width}`,
      `Padding ${read.padding} (side), gap ${read.gap}, radius ${read.radius} (radius-xs)`,
      `Text ${read.font} (${t.font})`,
      `Fill ${read.fill ? hex(read.fill) : 'none'}${t.fill ? ` (${t.fill})` : ''}`,
      `Text colour ${hex(textC)} (${t.text})`,
      `Border ${read.border}${t.border ? ` (${t.border})` : ''}`,
      `Contrast ${cr.toFixed(2)}:1`,
      '',
      jsx(sel),
    ].join('\n');
  };

  const rows: { k: string; v: ReactNode }[] = read
    ? [
        { k: 'Height', v: read.height },
        {
          k: 'Width',
          v: layout === 'icon' ? `${read.width} (square)` : `${read.width}, grows with its label`,
        },
        {
          k: 'Side padding',
          v: layout === 'icon' ? 'None' : `${read.padding}, no exact token`,
        },
        {
          k: 'Gap between parts',
          v: t.gap ? (
            <>
              {read.gap} <Copy text={`space-8`} label="space-8" />
            </>
          ) : (
            'Not used'
          ),
        },
        {
          k: 'Corner radius',
          v: (
            <>
              {read.radius} <Copy text="radius-xs" label="radius-xs" />
            </>
          ),
        },
        {
          k: 'Label',
          v: (
            <>
              {read.font} <Copy text={t.font} label={t.font} />
            </>
          ),
        },
        { k: 'Fill', v: <Swatch c={read.fill} token={t.fill} /> },
        { k: 'Label colour', v: <Swatch c={read.text} token={t.text} /> },
        {
          k: 'Border',
          v:
            read.borderColor && read.borderColor[3] > 0 ? (
              <>
                {read.border} <Swatch c={read.borderColor} token={t.border} />
              </>
            ) : (
              'None'
            ),
        },
        { k: 'Shadow', v: read.shadow },
        { k: 'Opacity', v: state === 'disabled' ? '60%' : '100%' },
      ]
    : [];

  const zoomPx = zoom;
  return (
    <section id="studio" className="dx-st" aria-label="Button studio">
      <div className="dx-st__controls">
        <Seg
          label="Variant"
          value={variant}
          options={VARIANTS}
          onChange={(v) => set({ variant: v })}
        />
        <Seg label="Size" value={size} options={SIZES} onChange={(v) => set({ size: v })} />
        <Seg label="Layout" value={layout} options={LAYOUTS} onChange={(v) => set({ layout: v })} />
        <Seg label="State" value={state} options={STATES} onChange={(v) => set({ state: v })} />
      </div>

      <div className="dx-st__body">
        <div className="dx-st__stagewrap">
          <div className="dx-st__tools">
            <label>
              <input
                type="checkbox"
                checked={guides}
                onChange={(e) => setGuides(e.target.checked)}
              />
              Show measurements
            </label>
            <label>
              <input type="checkbox" checked={pair} onChange={(e) => setPair(e.target.checked)} />
              Compare with the other states
            </label>
            <span className="dx-st__zoom">
              <button
                type="button"
                aria-label="Zoom out"
                onClick={() => setZoom((z) => Math.max(1, z - 0.5))}
              >
                −
              </button>
              <span aria-live="polite">{zoomPx}×</span>
              <button
                type="button"
                aria-label="Zoom in"
                onClick={() => setZoom((z) => Math.min(4, z + 0.5))}
              >
                +
              </button>
            </span>
          </div>

          <div className="dx-st__stage" ref={stage}>
            <div className={cx('dx-st__frame', guides && 'has-guides')}>
              <div
                className="dx-st__scale"
                style={{ transform: `scale(${zoomPx})`, transformOrigin: 'center' }}
              >
                <StudioButton sel={sel} />
              </div>
            </div>
            <p className="dx-st__caption">
              {VARIANTS.find((x) => x.id === variant)?.label} ·{' '}
              {SIZES.find((x) => x.id === size)?.label} ·{' '}
              {LAYOUTS.find((x) => x.id === layout)?.label} ·{' '}
              {STATES.find((x) => x.id === state)?.label}
            </p>
          </div>

          {pair && (
            <div className="dx-st__pair" aria-label="Every state of this button">
              {STATES.map((s) => (
                <Tile
                  key={s.id}
                  className={cx('dx-st__mini', state === s.id && 'is-on')}
                  label={`Show the ${s.label} state`}
                  pressed={state === s.id}
                  onPick={() => set({ state: s.id })}
                >
                  <span className="dx-st__minibtn">
                    <StudioButton sel={{ ...sel, state: s.id }} />
                  </span>
                  <small>{s.label}</small>
                </Tile>
              ))}
            </div>
          )}
        </div>

        <div className="dx-st__insp">
          <div role="tablist" aria-label="Inspector" className="dx-st__tabs">
            {(
              [
                ['design', 'Design'],
                ['code', 'Code'],
                ['access', 'Access'],
              ] as [Pane, string][]
            ).map(([id, l]) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={pane === id}
                className={pane === id ? 'is-on' : ''}
                onClick={() => setPane(id)}
              >
                {l}
              </button>
            ))}
            <Copy className="dx-st__all" text={spec()} label={undefined} />
          </div>

          {pane === 'design' && (
            <dl className="dx-st__list">
              {rows.map((r) => (
                <div key={r.k}>
                  <dt>{r.k}</dt>
                  <dd>{r.v}</dd>
                </div>
              ))}
            </dl>
          )}

          {pane === 'code' && (
            <div className="dx-st__code">
              <p className="dx-st__h">React</p>
              <pre>
                <code>
                  {imports(sel)}
                  {'\n'}
                  {jsx(sel)}
                </code>
              </pre>
              <Copy
                text={`${imports(sel)}\n${jsx(sel)}`}
                label={undefined}
                className="dx-st__copyblock"
              />
              <p className="dx-st__h">The same look as CSS</p>
              <pre>
                <code>{cssVars(sel)}</code>
              </pre>
              <Copy text={cssVars(sel)} label={undefined} className="dx-st__copyblock" />
              {state !== 'rest' && state !== 'disabled' && (
                <p className="dx-st__note">
                  {state === 'focus' ? 'Focus' : state === 'hover' ? 'Hover' : 'Pressed'} is drawn
                  here for you to see. In your app the browser applies it when someone uses the
                  button, so the code above does not change.
                </p>
              )}
            </div>
          )}

          {pane === 'access' && read && (
            <dl className="dx-st__list">
              <div>
                <dt>Label contrast</dt>
                <dd>
                  <b>{cr.toFixed(2)}:1</b>{' '}
                  <span className={cr >= 4.5 ? 'dx-st__ok' : 'dx-st__bad'}>
                    {state === 'disabled'
                      ? 'Disabled, not required'
                      : cr >= 4.5
                        ? 'Passes AA (4.5:1)'
                        : 'Below AA (4.5:1)'}
                  </span>
                </dd>
              </div>
              <div>
                <dt>Edge of the button</dt>
                <dd>
                  {borderCr ? (
                    <>
                      <b>{borderCr.toFixed(2)}:1</b>{' '}
                      <span className={borderCr >= 3 ? 'dx-st__ok' : 'dx-st__bad'}>
                        {borderCr >= 3 ? 'Passes (3:1)' : 'Below 3:1'}
                      </span>
                    </>
                  ) : (
                    'No border; the label carries it'
                  )}
                </dd>
              </div>
              <div>
                <dt>Focus ring</dt>
                <dd>
                  <b>{ringCr.toFixed(2)}:1</b>{' '}
                  <span className={ringCr >= 3 ? 'dx-st__ok' : 'dx-st__bad'}>
                    {ringCr >= 3 ? 'Passes (3:1)' : 'Below 3:1, a known gap in the library'}
                  </span>
                </dd>
              </div>
              <div>
                <dt>Height</dt>
                <dd>
                  {read.height}{' '}
                  {parseFloat(read.height) >= 24 ? (
                    <span className="dx-st__ok">At least 24px</span>
                  ) : (
                    <span className="dx-st__bad">Under 24px</span>
                  )}
                </dd>
              </div>
              <div>
                <dt>Keyboard</dt>
                <dd>Tab to reach it, Enter or Space to press</dd>
              </div>
              <div>
                <dt>Name</dt>
                <dd>
                  {layout === 'icon'
                    ? 'No visible text, so it needs a label'
                    : 'Its label, “Create” here'}
                </dd>
              </div>
            </dl>
          )}
        </div>
      </div>

      <div className="dx-st__nav" aria-label="All twelve buttons">
        <span className="dx-st__lab">All 12</span>
        {VARIANTS.map((v) => (
          <div key={v.id} className="dx-st__navgroup">
            <small>{v.label}</small>
            <div>
              {SIZES.map((s) => (
                <Tile
                  key={s.id}
                  className={cx('dx-st__navbtn', variant === v.id && size === s.id && 'is-on')}
                  label={`${v.label}, ${s.label}`}
                  pressed={variant === v.id && size === s.id}
                  onPick={() => set({ variant: v.id, size: s.id })}
                >
                  <StudioButton
                    sel={{ variant: v.id, size: s.id, layout: 'label', state: 'rest' }}
                  />
                </Tile>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
