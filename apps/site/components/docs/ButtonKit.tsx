'use client';
import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Button, IconButton } from '../ui';
import { CaretDown, Plus, X } from '../icons';
import { Seg, Shell, Sw, tag } from './Playground';
import CodeBlock from './CodeBlock';

export type Variant = 'filled' | 'tonal' | 'outline' | 'text';
export type Size = 'lg' | 'md' | 'sm';
export type Layout = 'label' | 'left' | 'right' | 'both' | 'count' | 'icon';
export type State = 'rest' | 'hover' | 'pressed' | 'focus' | 'disabled';
export type Sel = { variant: Variant; size: Size; layout: Layout; state: State };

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
// A border is a whole number of CSS pixels. Browsers zoomed in or out report 0.8px or 1.25px for a 1px border.
const bw = (v: string) => {
  const n = parseFloat(v);
  return Number.isFinite(n) && n > 0 ? Math.max(1, Math.round(n)) : 0;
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
  const b = root?.querySelector<HTMLElement>('[data-studio-button], button');
  if (!b || !root) return null;
  const cs = getComputedStyle(b);
  const stageCs = getComputedStyle(root);
  // Figma keeps the border inside the box, so the CSS padding (11px) plus the 1px border is its 12px.
  const fix = (p: string, b: string) => {
    const v = parseFloat(p);
    return [0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 28, 32].includes(v) ? p : String(v + bw(b));
  };
  const pl = px(fix(cs.paddingLeft, cs.borderLeftWidth));
  const pr = px(fix(cs.paddingRight, cs.borderRightWidth));
  return {
    height: px(String(b.offsetHeight)),
    width: px(String(b.offsetWidth)),
    padding: pl === pr ? pl : `${pl} / ${pr}`,
    gap: px(cs.columnGap === 'normal' ? '0' : cs.columnGap),
    radius: px(cs.borderTopLeftRadius),
    font: `${px(cs.fontSize)} / ${px(cs.lineHeight)}, ${cs.fontWeight}`,
    fill: parse(cs.backgroundColor),
    text: parse(cs.color),
    border: px(String(bw(cs.borderTopWidth))),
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

function useRead(root: React.RefObject<HTMLElement | null>, deps: unknown[]) {
  const [read, setRead] = useState<Read | null>(null);
  useEffect(() => {
    const go = () => {
      const r = readButton(root.current);
      if (r && parseFloat(r.height) > 0) setRead(r);
    };
    const id = requestAnimationFrame(go);
    // A tab that was hidden has no size until it is shown, so measure again then.
    window.addEventListener('dx-tab', go);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener('dx-tab', go);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
  return read;
}

function CopyText({ text, children }: { text: string; children: ReactNode }) {
  const [done, setDone] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);
  return (
    <button
      type="button"
      className="dx-ex__btn"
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
      <span aria-live="polite">{done ? 'Copied' : children}</span>
    </button>
  );
}

/** The measured numbers and tokens of the button in a preview. */
function StylesPanel({ read, sel }: { read: Read | null; sel: Sel }) {
  if (!read) return null;
  const t = tokens(sel);
  const stageBg = read.stage;
  const fillSolid = read.fill ? over(read.fill, stageBg) : stageBg;
  const cr = read.text ? ratio(over(read.text, fillSolid), fillSolid) : 0;
  const icon = sel.layout === 'icon';
  const rows: [string, ReactNode][] = [
    ['Height', read.height],
    ['Side padding', icon ? 'None' : `${read.padding}, no exact token`],
    [
      'Gap',
      t.gap ? (
        <>
          {read.gap} <Copy text="space-8" label="space-8" />
        </>
      ) : (
        'Not used'
      ),
    ],
    [
      'Corner radius',
      <>
        {read.radius} <Copy text="radius-xs" label="radius-xs" />
      </>,
    ],
    [
      'Label',
      <>
        {read.font} <Copy text={t.font} label={t.font} />
      </>,
    ],
    ['Fill', <Swatch c={read.fill} token={t.fill} />],
    ['Label colour', <Swatch c={read.text} token={t.text} />],
    [
      'Border',
      read.borderColor && read.borderColor[3] > 0 ? (
        <>
          {read.border} <Swatch c={read.borderColor} token={t.border} />
        </>
      ) : (
        'None'
      ),
    ],
    ['Contrast', `${cr.toFixed(2)}:1 ${cr >= 4.5 ? '(passes AA)' : '(below AA)'}`],
  ];
  return (
    <dl className="dx-ex__styles">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/** One example: a sentence of guidance, then a card with Preview, Styles and Code. */
export function ExampleCard({
  id,
  title,
  guidance,
  code,
  sel,
  level = 3,
  children,
}: {
  id: string;
  title: string;
  guidance: ReactNode;
  code: string;
  sel: Sel;
  level?: 2 | 3;
  children: ReactNode;
}) {
  const [view, setView] = useState<'preview' | 'styles'>('preview');
  const preview = useRef<HTMLDivElement>(null);
  const read = useRead(preview, [view]);
  const Head = level === 2 ? 'h2' : 'h3';
  const tabs: ['preview' | 'styles', string][] = [
    ['preview', 'Preview'],
    ['styles', 'Styles'],
  ];
  return (
    <section className="dx-ex">
      <Head id={id}>{title}</Head>
      <p>{guidance}</p>
      <div className="dx-ex__card">
        <div className="dx-ex__bar">
          <div className="dx-ex__tabs" role="tablist" aria-label={`${title} views`}>
            {tabs.map(([k, l]) => (
              <button
                key={k}
                type="button"
                role="tab"
                aria-selected={view === k}
                className={`dx-ex__btn${view === k ? ' is-on' : ''}`}
                onClick={() => setView(k)}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
        <div
          className={`dx-ex__preview${view === 'preview' ? '' : ' dx-ex__preview--off'}`}
          ref={preview}
        >
          {children}
        </div>
        {view === 'styles' && <StylesPanel read={read} sel={sel} />}
        <CodeBlock code={code} lang="tsx" />
      </div>
    </section>
  );
}

/** The hero under the header: buttons in a small real screen. */
export function Hero() {
  return (
    <div className="dx-bhero" role="img" aria-label="Buttons in a dialog, for illustration">
      <i className="dx-bhero__a" aria-hidden="true" />
      <i className="dx-bhero__b" aria-hidden="true" />
      <div className="dx-bhero__card" inert>
        <b>Invite a teammate</b>
        <p>They will get an email with a link to join your project.</p>
        <div className="dx-bhero__row">
          <Button variant="text">Learn more</Button>
          <Button variant="outline">Cancel</Button>
          <Button leftIcon={Plus}>Send invite</Button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Properties tab ---------- */

type PState = {
  label: string;
  variant: Variant;
  size: Size;
  left: boolean;
  right: boolean;
  count: 'none' | '3' | '12';
  disabled: boolean;
  iconOnly: boolean;
};

function genCode(p: PState) {
  const a: string[] = [];
  if (p.iconOnly) {
    a.push('icon={Plus}', 'label="Add"');
    if (p.variant !== 'filled') a.push(`variant="${p.variant}"`);
    if (p.size !== 'md') a.push(`size="${p.size}"`);
    if (p.disabled) a.push('disabled');
    return `import { IconButton } from '@pixxels/react';\nimport { Plus } from '@pixxels/icons';\n\n<IconButton ${a.join(' ')} />`;
  }
  if (p.variant !== 'filled') a.push(`variant="${p.variant}"`);
  if (p.size !== 'md') a.push(`size="${p.size}"`);
  if (p.left) a.push('leftIcon={Plus}');
  if (p.right) a.push('rightIcon={CaretDown}');
  if (p.count !== 'none') a.push(`count={${p.count}}`);
  if (p.disabled) a.push('disabled');
  const icons = [p.left && 'Plus', p.right && 'CaretDown'].filter(Boolean).join(', ');
  return (
    `import { Button } from '@pixxels/react';\n` +
    (icons ? `import { ${icons} } from '@pixxels/icons';\n` : '') +
    `\n<Button${a.length ? ' ' + a.join(' ') : ''}>${p.label}</Button>`
  );
}

function Row({
  name,
  type,
  def,
  desc,
  children,
}: {
  name: string;
  type: string;
  def?: string;
  desc: ReactNode;
  children?: ReactNode;
}) {
  return (
    <div className="dx-pp__row">
      <div className="dx-pp__name">
        <code>{name}</code>
      </div>
      <div className="dx-pp__info">
        <code className="dx-pp__type">{type}</code>
        {def && <span className="dx-pp__def">default {def}</span>}
        <p>{desc}</p>
      </div>
      <div className="dx-pp__ctl">{children}</div>
    </div>
  );
}

/** Every prop in one list, each with a control that changes the pinned preview. */
export function Properties() {
  const [p, setP] = useState<PState>({
    label: 'Create',
    variant: 'filled',
    size: 'md',
    left: false,
    right: false,
    count: 'none',
    disabled: false,
    iconOnly: false,
  });
  const [showCode, setShowCode] = useState(false);
  const set = (x: Partial<PState>) => setP((s) => ({ ...s, ...x }));
  const stage = useRef<HTMLDivElement>(null);
  const read = useRead(stage, [p]);
  const sel: Sel = {
    variant: p.variant,
    size: p.size,
    layout: p.iconOnly ? 'icon' : 'label',
    state: p.disabled ? 'disabled' : 'rest',
  };
  const code = genCode(p);
  const toggle = (k: keyof PState, label: string) => (
    <label className="dx-pp__switch">
      <input
        type="checkbox"
        checked={p[k] as boolean}
        onChange={(e) => set({ [k]: e.target.checked } as Partial<PState>)}
      />
      {label}
    </label>
  );
  return (
    <div className="dx-pp">
      <div className="dx-pp__pin">
        <div className="dx-pp__stage" ref={stage}>
          {p.iconOnly ? (
            <IconButton
              icon={Plus}
              label="Add"
              variant={p.variant}
              size={p.size}
              disabled={p.disabled}
              tabIndex={-1}
            />
          ) : (
            <Button
              variant={p.variant}
              size={p.size}
              leftIcon={p.left ? Plus : undefined}
              rightIcon={p.right ? CaretDown : undefined}
              count={p.count === 'none' ? undefined : Number(p.count)}
              disabled={p.disabled}
              tabIndex={-1}
            >
              {p.label || 'Create'}
            </Button>
          )}
          <button
            type="button"
            className="dx-pp__code"
            aria-expanded={showCode}
            aria-label="Show the code for this button"
            onClick={() => setShowCode((v) => !v)}
          >
            {'</>'}
          </button>
        </div>
        <p className="dx-pp__stat" aria-live="polite">
          {read
            ? `${read.height} tall · ${p.iconOnly ? 'square' : `${read.width} wide, ${read.padding} sides`} · radius ${read.radius}`
            : ' '}
        </p>
        {showCode && (
          <div className="dx-pp__codewrap">
            <CodeBlock code={code} lang="tsx" />
          </div>
        )}
      </div>

      <h2 id="props">Props</h2>
      <p>
        Change a control and the button above changes with it. The numbers under the button are read
        from the real component.
      </p>
      <h3 id="props-button">Button</h3>
      <Row
        name="variant"
        type="'filled' | 'tonal' | 'outline' | 'text'"
        def="'filled'"
        desc="The visual style. Filled is the main action; the others are quieter."
      >
        <select
          aria-label="variant"
          value={p.variant}
          onChange={(e) => set({ variant: e.target.value as Variant })}
        >
          <option value="filled">filled</option>
          <option value="tonal">tonal</option>
          <option value="outline">outline</option>
          <option value="text">text</option>
        </select>
      </Row>
      <Row
        name="size"
        type="'lg' | 'md' | 'sm'"
        def="'md'"
        desc="Large is 48px tall, medium is 40px, small is 32px."
      >
        <select
          aria-label="size"
          value={p.size}
          onChange={(e) => set({ size: e.target.value as Size })}
        >
          <option value="lg">lg</option>
          <option value="md">md</option>
          <option value="sm">sm</option>
        </select>
      </Row>
      <Row
        name="children"
        type="ReactNode"
        desc="The label. Start it with a verb and keep it short."
      >
        <input
          aria-label="children"
          type="text"
          value={p.label}
          disabled={p.iconOnly}
          onChange={(e) => set({ label: e.target.value })}
        />
      </Row>
      <Row name="leftIcon" type="Icon" desc="An icon before the label, for example Plus.">
        {toggle('left', 'Show an icon')}
      </Row>
      <Row
        name="rightIcon"
        type="Icon"
        desc="An icon after the label, for example CaretDown for a menu."
      >
        {toggle('right', 'Show an icon')}
      </Row>
      <Row
        name="count"
        type="number"
        desc="A small round number after the label, for unread items or results."
      >
        <select
          aria-label="count"
          value={p.count}
          onChange={(e) => set({ count: e.target.value as PState['count'] })}
        >
          <option value="none">None</option>
          <option value="3">3</option>
          <option value="12">12</option>
        </select>
      </Row>
      <Row
        name="disabled"
        type="boolean"
        def="false"
        desc="Stops the button being used. It also accepts every normal button attribute, such as onClick and type."
      >
        {toggle('disabled', 'Disabled')}
      </Row>

      <h3 id="props-iconbutton">IconButton</h3>
      <Row
        name="IconButton"
        type="component"
        desc="A button with no visible text. It takes icon and label (required, the accessible name), plus variant and size."
      >
        {toggle('iconOnly', 'Show as icon button')}
      </Row>
    </div>
  );
}

/* ---------- Specs tab: the anatomy, drawn three times larger ---------- */

const ZOOM = 3;

/** A real button, enlarged, with numbered markers matched to a table of measured values. */
export function AnatomySpec() {
  const hidden = useRef<HTMLDivElement>(null);
  const read = useRead(hidden, []);
  const [hot, setHot] = useState(-1);
  const W = 680;
  const H = 340;
  const h = read ? parseFloat(read.height) : 40;
  const w = read ? parseFloat(read.width) : 104;
  const pad = read ? parseFloat(read.padding) : 11;
  const gap = read ? parseFloat(read.gap) : 8;
  const x0 = Math.round((W - w * ZOOM) / 2);
  const y0 = 110;
  const bw = w * ZOOM;
  const bh = h * ZOOM;
  /* Where the icon and the label really are inside the button, measured, then enlarged. */
  const [parts, setParts] = useState<{
    iconL: number;
    iconR: number;
    labelL: number;
    labelR: number;
  }>();
  useEffect(() => {
    const b = hidden.current?.querySelector<HTMLElement>('button');
    const icon = b?.querySelector('svg');
    if (!b || !icon) return;
    const B = b.getBoundingClientRect();
    const I = icon.getBoundingClientRect();
    const walker = document.createTreeWalker(b, NodeFilter.SHOW_TEXT);
    let t: Node | null = null;
    for (let n = walker.nextNode(); n; n = walker.nextNode()) {
      if (n.textContent?.trim()) t = n;
    }
    if (!t) return;
    const range = document.createRange();
    range.selectNodeContents(t);
    const L = range.getBoundingClientRect();
    if (!B.width || !L.width) return;
    setParts({
      iconL: (I.left - B.left) * ZOOM,
      iconR: (I.right - B.left) * ZOOM,
      labelL: (L.left - B.left) * ZOOM,
      labelR: (L.right - B.left) * ZOOM,
    });
  }, [read]);
  const iconL = parts?.iconL ?? pad * ZOOM;
  const iconR = parts?.iconR ?? (pad + 24) * ZOOM;
  const labelL = parts?.labelL ?? iconR + gap * ZOOM;
  const labelR = parts?.labelR ?? bw - pad * ZOOM;
  const rows: { part: string; value: ReactNode; token: string }[] = [
    { part: 'Height', value: read ? read.height : '40px', token: 'Medium; 32 small, 48 large' },
    {
      part: 'Side padding',
      value: `${read ? read.padding : '11px'}, no exact token`,
      token: '9px on small',
    },
    { part: 'Gap between parts', value: read ? read.gap : '8px', token: 'space-8' },
    { part: 'Corner radius', value: read ? read.radius : '4px', token: 'radius-xs' },
    { part: 'Label type', value: read ? read.font : '16px / 24px, 400', token: 'text-body-lg' },
    {
      part: 'Fill and label',
      value: read?.fill && read.text ? `${hex(read.fill)}, label ${hex(read.text)}` : 'Primary',
      token: 'color-primary, color-on-primary',
    },
  ];
  const pos: [number, number][] = [
    [x0 + bw + 52, y0 + bh / 2 - 12],
    [x0 + iconL / 2 - 12, y0 - 52],
    [x0 + (iconR + labelL) / 2 - 12, y0 + bh + 40],
    [x0 - 36, y0 - 30],
    [x0 + (labelL + labelR) / 2 - 12, y0 + bh + 40],
    [x0 + bw - 20, y0 - 52],
  ];
  const on = (i: number) => hot === i;
  return (
    <>
      <h2 id="anatomy">Anatomy and measurements</h2>
      <p>
        A real button shown three times larger. Point at a row to find its number on the button.
      </p>
      <div className="dx-an" style={{ height: H }}>
        <div className="dx-an__in" style={{ width: W, height: H }}>
          <div className="dx-an__probe" ref={hidden} aria-hidden="true">
            <Button leftIcon={Plus} tabIndex={-1}>
              Create
            </Button>
          </div>
          <div
            className="dx-an__btn"
            style={{ left: x0, top: y0, transform: `scale(${ZOOM})` }}
            aria-hidden="true"
          >
            <Button leftIcon={Plus} tabIndex={-1}>
              Create
            </Button>
          </div>
          <i className="dx-an__l" style={{ left: x0 + bw + 24, top: y0, width: 1, height: bh }} />
          <i className="dx-an__l" style={{ left: x0 + bw + 18, top: y0, width: 13, height: 1 }} />
          <i
            className="dx-an__l"
            style={{ left: x0 + bw + 18, top: y0 + bh, width: 13, height: 1 }}
          />
          <i className="dx-an__l" style={{ left: x0, top: y0 - 24, width: iconL, height: 1 }} />
          <i
            className="dx-an__l"
            style={{ left: x0 + iconR, top: y0 + bh + 24, width: labelL - iconR, height: 1 }}
          />
          {pos.map(([x, y], i) => (
            <span
              key={i}
              className={`dx-an__m${on(i) ? ' is-on' : ''}`}
              style={{ left: x, top: y }}
            >
              {i + 1}
            </span>
          ))}
        </div>
      </div>
      <div className="dx-an__table" role="table" aria-label="Measurements of the Medium button">
        {rows.map((r, i) => (
          <div
            key={r.part}
            role="row"
            className={`dx-an__row${on(i) ? ' is-on' : ''}`}
            onMouseEnter={() => setHot(i)}
            onMouseLeave={() => setHot(-1)}
          >
            <span className={`dx-an__m dx-an__m--row${on(i) ? ' is-on' : ''}`}>{i + 1}</span>
            <span role="cell" className="dx-an__part">
              {r.part}
            </span>
            <span role="cell" className="dx-an__val">
              {r.value}
            </span>
            <code role="cell">{r.token}</code>
          </div>
        ))}
      </div>
    </>
  );
}

/* ---------- Examples tab: one playground ---------- */

const V_GUIDE: Record<Variant, { label: string; text: string; hint: string }> = {
  filled: {
    label: 'Create',
    hint: 'Filled',
    text: 'The strongest look. Use it for the one action you most want people to take, such as Save or Create. Keep it to one per area.',
  },
  tonal: {
    label: 'Save draft',
    hint: 'Tonal',
    text: 'For an important action that is not the main one, such as Save draft next to Publish.',
  },
  outline: {
    label: 'Cancel',
    hint: 'Outline',
    text: 'For an alternative next to the main action, such as Cancel.',
  },
  text: {
    label: 'Learn more',
    hint: 'Text',
    text: 'The quietest look. Use it for low-emphasis actions in dense layouts, such as Learn more.',
  },
};
const S_GUIDE: Record<Size, string> = {
  lg: 'Large is for a prominent call to action.',
  md: 'Medium is for most places.',
  sm: 'Small is for dense layouts such as toolbars.',
};
const C_GUIDE: Record<string, string> = {
  label: 'A label alone is the clearest choice. Start it with a verb and keep it short.',
  left: 'An icon before the label helps people spot the action faster, like a plus on Create. Use it when the icon is well known.',
  right:
    'Put the icon after the label for something that opens or continues, such as a menu arrow.',
  count: 'Add a small number for unread items or results. Keep it short; it is not for long text.',
  icon: 'An icon button has no visible text. Give it a label, because that label is its name for screen readers.',
};

/** One playground for every Button example: pick a look, see the button, copy its code. */
export function ButtonExamples() {
  const [variant, setVariant] = useState<Variant>('filled');
  const [size, setSize] = useState<Size>('md');
  const [content, setContent] = useState('label');
  const [disabled, setDisabled] = useState(false);
  const g = V_GUIDE[variant];
  const icon = content === 'icon';
  const attrs: string[] = [];
  if (variant !== 'filled') attrs.push(`variant="${variant}"`);
  if (size !== 'md') attrs.push(`size="${size}"`);
  if (content === 'left') attrs.push('leftIcon={Plus}');
  if (content === 'right') attrs.push('rightIcon={CaretDown}');
  if (content === 'count') attrs.push('count={3}');
  if (disabled) attrs.push('disabled');
  const code = icon
    ? `import { X } from '@phosphor-icons/react';\n\n` +
      tag('IconButton', ['icon={X}', 'label="Close"', ...attrs])
    : (content === 'left' || content === 'right'
        ? `import { ${content === 'left' ? 'Plus' : 'CaretDown'} } from '@phosphor-icons/react';\n\n`
        : '') + tag('Button', attrs, g.label);
  return (
    <Shell
      code={code}
      controls={
        <>
          <Seg
            label="Variant"
            opts={[
              { id: 'filled', label: 'Filled' },
              { id: 'tonal', label: 'Tonal' },
              { id: 'outline', label: 'Outline' },
              { id: 'text', label: 'Text' },
            ]}
            value={variant}
            onChange={(v) => setVariant(v as Variant)}
          />
          <Seg
            label="Size"
            opts={[
              { id: 'lg', label: 'Large' },
              { id: 'md', label: 'Medium' },
              { id: 'sm', label: 'Small' },
            ]}
            value={size}
            onChange={(v) => setSize(v as Size)}
          />
          <Seg
            label="Content"
            opts={[
              { id: 'label', label: 'Label' },
              { id: 'left', label: 'Icon before' },
              { id: 'right', label: 'Icon after' },
              { id: 'count', label: 'Count' },
              { id: 'icon', label: 'Icon only' },
            ]}
            value={content}
            onChange={setContent}
          />
          <Sw label="Disabled" on={disabled} onChange={setDisabled} />
        </>
      }
      after={
        <div className="dx-exg" aria-live="polite">
          <p>
            <b>{g.hint}.</b> {g.text}
          </p>
          <p>
            <b>{size === 'lg' ? 'Large' : size === 'md' ? 'Medium' : 'Small'}.</b> {S_GUIDE[size]}
          </p>
          <p>
            <b>{icon ? 'Icon only' : content === 'label' ? 'Label' : 'Content'}.</b>{' '}
            {C_GUIDE[content]}
          </p>
          {disabled && (
            <p>
              <b>Disabled.</b> Use it when an action is not available yet. Say why nearby, because a
              disabled button cannot explain itself.
            </p>
          )}
        </div>
      }
    >
      <StudioButton
        sel={{
          variant,
          size,
          layout: content as Layout,
          state: disabled ? 'disabled' : 'rest',
        }}
        label={g.label}
      />
    </Shell>
  );
}
