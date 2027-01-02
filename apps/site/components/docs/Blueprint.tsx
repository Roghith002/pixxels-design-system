'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * Anatomy blueprint: the real component, enlarged, with padding, gaps, corner and height drawn as
 * a technical figure, and every text style and colour named with its Pixxels token. Everything is
 * measured from the component as rendered, then matched to the token files, so it cannot drift.
 */
type Box = { x: number; y: number; w: number; h: number };
type Part = {
  name: string;
  box: Box;
  font: string;
  size: number;
  lh: number;
  weight: number;
  color: string;
  style?: string;
};
type Meas = {
  el: Box;
  hExtra: number;
  pad: [number, number, number, number];
  radius: number;
  border: number;
  gaps: (Box & { axis: 'v' | 'h' })[];
  root: Box;
  rootRadius: number;
  extras: { name: string; box: Box; pad: [number, number, number, number] }[];
  parts: Part[];
  bg: string;
  borderColor: string;
  w: number;
  h: number;
  scale: number;
};
type Tokens = {
  space: Map<number, string>;
  radius: Map<number, string>;
  colour: Map<string, string>;
  text: { name: string; size: number; lh: number; w: number; wEm: number }[];
  font: string;
};

export type SpecRow = { name: string; value: string; token?: string };

const LM_FULL = 110; // room on the left for the height line
const TM = 28;
const RM_FULL = 150; // room on the right for the vertical-spacing labels
const ROW = 28;

const num = (v: string) => (Number.isFinite(parseFloat(v)) ? parseFloat(v) : 0);

// A border is a whole number of CSS pixels. Browsers zoomed in or out report 0.8px or 1.25px for a 1px border.
const bw = (v: string) => {
  const n = parseFloat(v);
  return Number.isFinite(n) && n > 0 ? Math.max(1, Math.round(n)) : 0;
};

const SPACE_SCALE = new Set([
  0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 28, 32, 40, 48, 56, 64, 80, 96, 128,
]);

/**
 * Padding as the design file draws it. In Figma the border sits inside the box, so a 20px padding with a
 * 1px border is one 20px padding. In CSS the border is added on top, so the stylesheet takes it off the
 * padding (19px + 1px border). When the CSS value is off the spacing scale but adding the border puts it
 * back on the scale, the border is added back. A border on the parent counts when the element has none.
 */
const padBox = (
  c: CSSStyleDeclaration,
  parent?: CSSStyleDeclaration | null,
): [number, number, number, number] => {
  const side = (p: number, own: number, outer: number) => {
    const b = own || (p > 0 ? outer : 0);
    return !SPACE_SCALE.has(p) && SPACE_SCALE.has(p + b) ? p + b : p;
  };
  const o = (k: 'Top' | 'Right' | 'Bottom' | 'Left') =>
    parent && num(parent.paddingTop) === 0 ? bw(parent[`border${k}Width`]) : 0;
  return [
    side(num(c.paddingTop), bw(c.borderTopWidth), o('Top')),
    side(num(c.paddingRight), bw(c.borderRightWidth), o('Right')),
    side(num(c.paddingBottom), bw(c.borderBottomWidth), o('Bottom')),
    side(num(c.paddingLeft), bw(c.borderLeftWidth), o('Left')),
  ];
};
/**
 * Puts the labels under the component in an order, and on a side, where no label sits on another
 * mark's dashed line. Every mark drops a line down to its own row, so a label can be crossed by
 * the lines of the marks whose rows are lower. With at most six marks, trying every order and every
 * side is quick. When several answers are equally clean, the usual side wins.
 */
function orderRows<T extends { label: string }>(
  list: T[],
  xOf: (k: T) => number,
  usualLeft: (k: T) => boolean,
): (T & { left: boolean })[] {
  const fallback = list.map((k) => ({ ...k, left: usualLeft(k) }));
  if (list.length < 2 || list.length > 6) return fallback;
  const cost = (order: T[], sides: boolean[]) => {
    let c = 0;
    order.forEach((a, ra) => {
      const w = a.label.length * 9 + 24;
      const x0 = sides[ra] ? xOf(a) - 22 - w : xOf(a) + 22;
      const x1 = sides[ra] ? xOf(a) - 22 : xOf(a) + 22 + w;
      order.forEach((b, rb) => {
        if (rb > ra && xOf(b) > x0 - 4 && xOf(b) < x1 + 4) c += 1;
      });
      if (sides[ra] !== usualLeft(a)) c += 0.01;
    });
    return c;
  };
  const perms = (arr: T[]): T[][] =>
    arr.length <= 1
      ? [arr]
      : arr.flatMap((x, i) =>
          perms([...arr.slice(0, i), ...arr.slice(i + 1)]).map((p) => [x, ...p]),
        );
  let best = fallback;
  let bestCost = cost(
    list,
    list.map((k) => usualLeft(k)),
  );
  for (const p of perms(list)) {
    for (let bits = 0; bits < 1 << p.length; bits++) {
      const sides = p.map((_, n) => Boolean(bits & (1 << n)));
      const c = cost(p, sides);
      if (c < bestCost - 1e-9) {
        best = p.map((k, n) => ({ ...k, left: sides[n] }));
        bestCost = c;
      }
    }
  }
  return best;
}
// Sizes come out as whole pixels. Small values keep a half pixel, because a 2.5px gap is real.
const fmt = (n: number) => (n < 10 ? `${Math.round(n * 2) / 2}` : `${Math.round(n)}`);

function toRgb(c: string): string {
  const t = document.createElement('i');
  t.style.color = c;
  document.body.appendChild(t);
  const out = getComputedStyle(t).color;
  t.remove();
  return out;
}
function hex(rgb: string): string {
  const m = rgb.match(/[\d.]+/g);
  if (!m) return rgb;
  const [r, g, b] = m.map(Number);
  return `#${[r, g, b].map((n) => Math.round(n).toString(16).padStart(2, '0')).join('')}`;
}

function readTokens(): Tokens {
  const root = getComputedStyle(document.documentElement);
  const names = new Set<string>();
  for (const sheet of Array.from(document.styleSheets)) {
    let rules: CSSRuleList;
    try {
      rules = sheet.cssRules;
    } catch {
      continue;
    }
    for (const rule of Array.from(rules)) {
      if (!(rule instanceof CSSStyleRule)) continue;
      for (let i = 0; i < rule.style.length; i++) {
        if (rule.style[i].startsWith('--px-')) names.add(rule.style[i]);
      }
    }
  }
  const space = new Map<number, string>();
  const radius = new Map<number, string>();
  const colour = new Map<string, string>();
  const styles = new Map<string, { size: number; lh: number; w: number; wEm: number }>();
  const semantic = (n: string) => !/-(\d+|a\d+)$/.test(n);
  for (const n of Array.from(names).sort()) {
    const v = root.getPropertyValue(n).trim();
    const short = n.replace('--px-', '');
    if (n.startsWith('--px-space-')) {
      const k = Math.round(parseFloat(v) * 2) / 2;
      if (!Number.isNaN(k) && !space.has(k)) space.set(k, short);
    } else if (n.startsWith('--px-radius-')) {
      const k = Math.round(parseFloat(v) * 2) / 2;
      if (!Number.isNaN(k) && !radius.has(k)) radius.set(k, short);
    } else if (n.startsWith('--px-color-') && v) {
      const key = toRgb(v);
      const prev = colour.get(key);
      const rank = (x: string) =>
        /surface/.test(x)
          ? 3
          : /^color-on-(error|primary)/.test(x)
            ? 0
            : /-(\d+|a\d+)$/.test(x)
              ? 1
              : 2;
      if (!prev || rank(short) > rank(prev)) colour.set(key, short);
    } else if (n.startsWith('--px-text-')) {
      const m = n.match(/^--px-text-([a-z]+-[a-z]+)-(size|line-height|weight|weight-emphasized)$/);
      if (!m) continue;
      const s = styles.get(m[1]) ?? { size: 0, lh: 0, w: 0, wEm: 0 };
      const val = parseFloat(v);
      if (m[2] === 'size') s.size = val;
      else if (m[2] === 'line-height') s.lh = val;
      else if (m[2] === 'weight') s.w = val;
      else s.wEm = val;
      styles.set(m[1], s);
    }
  }
  const text = Array.from(styles.entries()).map(([name, s]) => ({ name: `text-${name}`, ...s }));
  return { space, radius, colour, text, font: 'Nunito Sans' };
}

function textStyle(t: Tokens, p: Part): string | undefined {
  const hits = t.text.filter((s) => Math.abs(s.size - p.size) < 0.5 && Math.abs(s.lh - p.lh) < 0.5);
  if (!hits.length) return undefined;
  const pref = /label|title/.test(p.name)
    ? 'label'
    : /heading|head/.test(p.name)
      ? 'heading'
      : 'body';
  const pick = hits.find((h) => h.name.startsWith(`text-${pref}`)) ?? hits[0];
  const emph = Math.abs(pick.wEm - p.weight) < 1 && Math.abs(pick.w - p.weight) >= 1;
  return emph ? `${pick.name} · emphasized` : pick.name;
}

export default function Blueprint({
  children,
  target,
  width,
  depth = 99,
  extras = [],
  compact = false,
  scale: fixedScale,
  legend = true,
  table = true,
  textRows = true,
  hideRows = [],
  showHeight = true,
  onRows,
}: {
  children: ReactNode;
  target?: string;
  width?: number;
  depth?: number;
  extras?: { name: string; selector: string }[];
  /** Narrower margins and a smaller scale, for figures shown side by side. */
  compact?: boolean;
  /** Use this scale instead of working one out, so side-by-side figures match. */
  scale?: number;
  /** Show the colour key under the figure. */
  legend?: boolean;
  /** Show the measurements table under the figure. */
  table?: boolean;
  /** Include the text-style and colour rows in the table. */
  textRows?: boolean;
  /** Names of spacing rows to leave out (they are shown once elsewhere). */
  hideRows?: string[];
  /** Draw the height line. Off for parts that fill the screen, such as a drawer. */
  showHeight?: boolean;
  /** Called with the spacing rows once they are measured. */
  onRows?: (rows: SpecRow[]) => void;
}) {
  const LM = compact ? 88 : LM_FULL;
  const RM = compact ? 112 : RM_FULL;
  const HO = compact ? 24 : 36; // distance of the height line from the component
  const host = useRef<HTMLDivElement>(null);
  const [m, setM] = useState<Meas | null>(null);
  const [tok, setTok] = useState<Tokens | null>(null);
  const scroller = useRef<HTMLDivElement>(null);
  const [box, setBox] = useState({ w: 0, h: 0 });

  // The size of the card, so the component can sit in the middle of it.
  useEffect(() => {
    const el = scroller.current;
    if (!el) return;
    const read = () => setBox({ w: el.clientWidth, h: el.clientHeight });
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const h = host.current;
    if (!h) return;
    const measureNow = () => {
      const root = h.firstElementChild as HTMLElement | null;
      const el = ((target && h.querySelector(target)) || root) as HTMLElement | null;
      if (!el || !root) return;
      const t = readTokens();
      const ib = h.getBoundingClientRect();
      // The diagram is measured at its real size (see measure below), so no scaling to undo.
      const cur = 1;
      const box = (b: DOMRect): Box => ({
        x: (b.left - ib.left) / cur,
        y: (b.top - ib.top) / cur,
        w: b.width / cur,
        h: b.height / cur,
      });
      const cs = getComputedStyle(el);
      const eb = box(el.getBoundingClientRect());
      const rb = box(root.getBoundingClientRect());
      const rootRadius = Math.max(
        num(cs.borderTopLeftRadius),
        num(getComputedStyle(root).borderTopRightRadius),
      );

      // text parts
      const parts: Part[] = [];
      const seen = new Set<string>();
      for (const n of Array.from(h.querySelectorAll<HTMLElement>('*'))) {
        if (n.closest('svg')) continue;
        const own = Array.from(n.childNodes).some((c) => c.nodeType === 3 && c.textContent?.trim());
        const isField = n.tagName === 'INPUT' || n.tagName === 'TEXTAREA';
        if (!own && !isField) continue;
        const b = n.getBoundingClientRect();
        if (b.width < 2 || b.height < 2) continue;
        const c = getComputedStyle(n);
        const cls = (n.getAttribute('class') ?? '').match(/-module__([A-Za-z]+)__/);
        const name = cls ? cls[1] : n.tagName.toLowerCase();
        const colorSrc =
          isField && !(n as HTMLInputElement).value ? getComputedStyle(n, '::placeholder') : c;
        const part: Part = {
          name,
          box: box(b),
          font: c.fontFamily.split(',')[0].replace(/["']/g, '').replace(' Variable', ''),
          size: num(c.fontSize),
          lh: num(c.lineHeight) || num(c.fontSize) * 1.4,
          weight: num(c.fontWeight),
          color: toRgb(colorSrc.color),
        };
        const key = `${name}|${part.size}|${part.weight}|${part.color}`;
        if (seen.has(key)) continue;
        seen.add(key);
        part.style = textStyle(t, part);
        parts.push(part);
      }

      // spaces between neighbouring parts, found anywhere inside (and just around) the component
      const gaps: (Box & { axis: 'v' | 'h' })[] = [];
      const containers: HTMLElement[] = [];
      for (let a = el.parentElement; a && h.contains(a) && a !== h; a = a.parentElement)
        containers.push(a);
      const levels = (n: HTMLElement) => {
        let d = 0;
        for (let p: HTMLElement | null = n; p && p !== el; p = p.parentElement) d++;
        return d;
      };
      containers.push(
        el,
        ...Array.from(el.querySelectorAll<HTMLElement>('*')).filter((n) => levels(n) <= depth),
      );
      for (const c of containers) {
        if (c.closest('svg')) continue;
        const kids: DOMRect[] = [];
        for (const n of Array.from(c.childNodes)) {
          if (n.nodeType === 1) {
            const k = n as HTMLElement;
            const b = k.getBoundingClientRect();
            if (b.width > 0 && b.height > 0 && getComputedStyle(k).position !== 'absolute')
              kids.push(b);
          } else if (n.nodeType === 3 && n.textContent?.trim()) {
            const rg = document.createRange();
            rg.selectNodeContents(n);
            const b = rg.getBoundingClientRect();
            if (b.width > 0) kids.push(b);
          }
        }
        for (let i = 0; i < kids.length - 1; i++) {
          const a = box(kids[i]);
          const b2 = box(kids[i + 1]);
          const xo = Math.min(a.x + a.w, b2.x + b2.w) - Math.max(a.x, b2.x);
          const yo = Math.min(a.y + a.h, b2.y + b2.h) - Math.max(a.y, b2.y);
          const dv = b2.y - (a.y + a.h);
          const dh = b2.x - (a.x + a.w);
          let g: (Box & { axis: 'v' | 'h' }) | null = null;
          if (xo >= 0.3 * Math.min(a.w, b2.w) && dv >= 1 && dv <= 64)
            g = { x: Math.max(a.x, b2.x), y: a.y + a.h, w: xo, h: dv, axis: 'v' };
          else if (yo >= 0.3 * Math.min(a.h, b2.h) && dh >= 1 && dh <= 64)
            g = { x: a.x + a.w, y: Math.max(a.y, b2.y), w: dh, h: yo, axis: 'h' };
          if (!g) continue;
          // A header that pushes its parts to opposite sides leaves free space, not a design gap.
          // Skip it when the space is not on the spacing scale.
          const spread = /space-(between|around|evenly)/.test(getComputedStyle(c).justifyContent);
          const size = g.axis === 'v' ? g.h : g.w;
          if (
            spread &&
            !(Math.abs(size - Math.round(size)) < 0.25 && SPACE_SCALE.has(Math.round(size)))
          )
            continue;
          const dup = gaps.some(
            (o) =>
              o.axis === g!.axis &&
              Math.abs(o.x - g!.x) < 1 &&
              Math.abs(o.y - g!.y) < 1 &&
              Math.abs(o.w - g!.w) < 1 &&
              Math.abs(o.h - g!.h) < 1,
          );
          if (!dup) gaps.push(g);
        }
      }
      gaps.sort((a, b) => a.y - b.y || a.x - b.x);

      const ex = extras.flatMap((x) => {
        const n = h.querySelector<HTMLElement>(x.selector);
        if (!n) return [];
        const c = getComputedStyle(n);
        return [
          {
            name: x.name,
            box: box(n.getBoundingClientRect()),
            pad: padBox(c, n.parentElement ? getComputedStyle(n.parentElement) : null),
          },
        ];
      });
      setTok(t);
      setM({
        extras: ex,
        el: eb,
        // When the border sits on the parent, the element measured is that much shorter than the box.
        hExtra: (() => {
          const par = el.parentElement ? getComputedStyle(el.parentElement) : null;
          const own = bw(cs.borderTopWidth) + bw(cs.borderBottomWidth);
          return par && own === 0 && num(par.paddingTop) === 0
            ? bw(par.borderTopWidth) + bw(par.borderBottomWidth)
            : 0;
        })(),
        root: rb,
        rootRadius,
        pad: padBox(cs, el.parentElement ? getComputedStyle(el.parentElement) : null),
        radius: rootRadius,
        border: bw(cs.borderTopWidth),
        gaps: gaps.slice(0, 8),
        parts: parts.slice(0, 6),
        bg: toRgb(cs.backgroundColor),
        borderColor: toRgb(cs.borderTopColor),
        w: h.offsetWidth,
        h: h.offsetHeight,
        scale:
          fixedScale ??
          Math.min(3, Math.max(1, Math.floor(((compact ? 190 : 460) / Math.max(rb.w, 1)) * 2) / 2)),
      });
    };
    // Measure with the magnification switched off for a moment. Browsers snap a magnified box to
    // whole screen pixels, which made some sizes read a few tenths of a pixel off.
    const measure = () => {
      const z = h.closest<HTMLElement>('.dx-bp__zoom');
      const prev = z ? z.style.transform : '';
      if (z) z.style.transform = 'none';
      try {
        measureNow();
      } finally {
        if (z) z.style.transform = prev;
      }
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(h);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [target, depth, compact, fixedScale, extras.map((x) => x.selector).join('|')]);

  const S = m?.scale ?? 1;
  // Where the component's top-left corner sits in the card. Set once the marks are counted below.
  let OX = LM;
  let OY = TM;
  const X = (v: number) => OX + v * S;
  const Y = (v: number) => OY + v * S;
  const tspace = (px: number) => tok?.space.get(Math.round(px * 2) / 2);

  /* ---- spacing numbers: the only things drawn on the figure ---- */
  type Mark = {
    key: string;
    name: string;
    label: string;
    token?: string;
    mx: number;
    my: number;
    cap: 'v' | 'h';
    len: number;
  };
  const marks: Mark[] = [];
  if (m) {
    const [pt, pr, pb, pl] = m.pad;
    const e = m.el;
    const add = (name: string, v: number, mx: number, my: number, cap: 'v' | 'h') =>
      v > 0 &&
      marks.push({
        key: `${marks.length}`,
        name,
        label: fmt(v),
        token: tspace(v),
        mx,
        my,
        cap,
        len: v * S,
      });
    add('Padding, top', pt, e.x + e.w * 0.5, e.y + pt / 2, 'v');
    add('Padding, bottom', pb, e.x + e.w * 0.5, e.y + e.h - pb / 2, 'v');
    add('Padding, left', pl, e.x + pl / 2, e.y + e.h / 2, 'h');
    add('Padding, right', pr, e.x + e.w - pr / 2, e.y + e.h / 2, 'h');
    const seenPad = new Set<string>();
    m.extras.forEach((x) => {
      const [t2, r2, b2, l2] = x.pad;
      const bx = x.box;
      const once = (side: string, v: number) => {
        const k = `${side}${v}`;
        if (seenPad.has(k)) return 0;
        seenPad.add(k);
        return v;
      };
      add(`${x.name} padding, top`, once('t', t2), bx.x + bx.w * 0.5, bx.y + t2 / 2, 'v');
      add(`${x.name} padding, bottom`, once('b', b2), bx.x + bx.w * 0.5, bx.y + bx.h - b2 / 2, 'v');
      add(`${x.name} padding, left`, once('l', l2), bx.x + l2 / 2, bx.y + bx.h / 2, 'h');
      add(`${x.name} padding, right`, once('r', r2), bx.x + bx.w - r2 / 2, bx.y + bx.h / 2, 'h');
    });
    const seenGap = new Set<string>();
    m.gaps.forEach((g, i) => {
      const v = g.axis === 'v' ? g.h : g.w;
      const gk = `${g.axis}${Math.round(v * 2)}`;
      if (seenGap.has(gk)) return;
      seenGap.add(gk);
      add(
        `Space between parts ${i + 1}`,
        v,
        g.axis === 'v' ? g.x + g.w * (0.3 + 0.1 * (i % 3)) : g.x + g.w / 2,
        g.axis === 'v' ? g.y + g.h / 2 : g.y + g.h / 2,
        g.axis === 'v' ? 'v' : 'h',
      );
    });
  }
  if (m) {
    // Centre the component in the card. Across, it moves over only as far as the height line and
    // the labels still fit; down, the same space goes above and below.
    const hCount = marks.filter((k) => k.cap === 'h').length;
    const maxBottom = Math.max(m.el.y + m.el.h, m.root.y + m.root.h);
    const below = Math.max(0, (maxBottom - m.h) * S) + 30 + hCount * ROW + 16;
    OX = Math.max(LM, Math.min((box.w - m.w * S) / 2, box.w - m.w * S - RM));
    OY = Math.max(Math.max(TM, below), (box.h - m.h * S) / 2);
  }
  const vMarks = marks.filter((k) => k.cap === 'v');
  const hMarks = m
    ? orderRows(
        marks.filter((k) => k.cap === 'h').sort((a, b) => b.mx - a.mx),
        (k) => X(k.mx),
        (k) => k.mx > m.el.x + m.el.w * 0.6,
      )
    : [];
  const rightEdge = m ? X(m.el.x + m.el.w) : 0;
  const bottom = m ? Y(Math.max(m.el.y + m.el.h, m.root.y + m.root.h)) : 0;
  // vertical-spacing labels go in a column on the right, pushed apart where they would touch
  let lastTy = m && m.radius > 0 ? Y(m.el.y) - 14 : -999;
  const vPlaced = [...vMarks]
    .sort((a, b) => a.my - b.my)
    .map((k, i, arr) => {
      const ty = Math.max(Y(k.my), lastTy + 24);
      lastTy = ty;
      return { ...k, ty, cx: rightEdge + 14 + (arr.length - 1 - i) * 5 };
    });
  const radiusCall = m && m.radius > 0 ? { y: Y(m.el.y) + 0 } : null;
  const rightBottom = Math.max(
    vPlaced.length ? vPlaced[vPlaced.length - 1].ty + 20 : 0,
    radiusCall ? radiusCall.y + 24 : 0,
  );
  const stageW = m ? Math.max(OX + m.w * S + RM, box.w) : undefined;
  const stageH = m
    ? Math.max(2 * OY + m.h * S, bottom + 30 + hMarks.length * ROW + 16, rightBottom + 16, box.h)
    : undefined;

  const cols: { role: string; rgb: string; token?: string }[] = [];
  if (m && tok) {
    const add = (role: string, rgb: string) => {
      if (
        !rgb ||
        /rgba\(.*,\s*0\)$/.test(rgb) ||
        cols.some((c) => c.rgb === rgb && c.role === role)
      )
        return;
      cols.push({ role, rgb, token: tok.colour.get(rgb) });
    };
    add('Background', m.bg);
    if (m.border > 0) add('Border', m.borderColor);
    for (const p of m.parts) add(`${cap(p.name)} text`, p.color);
  }

  const rows: SpecRow[] = [];
  if (m) {
    if (showHeight) rows.push({ name: 'Height', value: `${fmt(m.el.h + m.hExtra)}px` });
    for (const k of marks) rows.push({ name: k.name, value: `${k.label}px`, token: k.token });
    if (m.radius > 0)
      rows.push({
        name: 'Corner radius',
        value: m.radius >= m.el.h / 2 ? 'Fully round' : `${fmt(m.radius)}px`,
        token: tok?.radius.get(Math.round(m.radius * 2) / 2),
      });
  }
  const rowSig = rows.map((r) => `${r.name}|${r.value}|${r.token ?? ''}`).join(';');
  useEffect(() => {
    if (onRows && rowSig) onRows(rows);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [rowSig]);

  const fillOf = (c: string) => `dx-bp__band dx-bp__band--${c}`;
  const tr = m ? Math.min(m.radius, m.el.h / 2) : 0;

  return (
    <div className="dx-bp">
      <div className="dx-bp__scroll" ref={scroller}>
        <div className="dx-bp__stage" style={{ width: stageW, height: stageH }}>
          <div className="dx-bp__zoom" style={{ left: OX, top: OY, transform: `scale(${S})` }}>
            <div
              ref={host}
              className={`dx-bp__host${width ? ' dx-bp__host--w' : ''}`}
              style={width ? { width } : undefined}
              inert
            >
              {children}
            </div>
            {m && (
              <div className="dx-bp__over" aria-hidden="true">
                {[{ name: '', box: m.el, pad: m.pad }, ...m.extras].flatMap((set, si) => {
                  const { box: bx, pad: pd } = set;
                  const out: ReactNode[] = [];
                  if (pd[0] > 0)
                    out.push(
                      <i
                        key={`${si}t`}
                        className={fillOf('v')}
                        style={{ left: bx.x, top: bx.y, width: bx.w, height: pd[0] }}
                      />,
                    );
                  if (pd[2] > 0)
                    out.push(
                      <i
                        key={`${si}b`}
                        className={fillOf('v')}
                        style={{ left: bx.x, top: bx.y + bx.h - pd[2], width: bx.w, height: pd[2] }}
                      />,
                    );
                  if (pd[3] > 0)
                    out.push(
                      <i
                        key={`${si}l`}
                        className={fillOf('h')}
                        style={{
                          left: bx.x,
                          top: bx.y + pd[0],
                          width: pd[3],
                          height: bx.h - pd[0] - pd[2],
                        }}
                      />,
                    );
                  if (pd[1] > 0)
                    out.push(
                      <i
                        key={`${si}r`}
                        className={fillOf('h')}
                        style={{
                          left: bx.x + bx.w - pd[1],
                          top: bx.y + pd[0],
                          width: pd[1],
                          height: bx.h - pd[0] - pd[2],
                        }}
                      />,
                    );
                  return out;
                })}
                {m.gaps.map((g, i) => (
                  <i
                    key={i}
                    className={fillOf('g')}
                    style={{ left: g.x, top: g.y, width: g.w, height: g.h }}
                  />
                ))}
              </div>
            )}
          </div>
          {m && (
            <svg className="dx-bp__svg" width={stageW} height={stageH} aria-hidden="true">
              {showHeight && (
                <>
                  {/* height */}
                  <g className="dx-bp__dim">
                    <line
                      x1={X(Math.min(m.el.x, m.root.x)) - HO}
                      x2={X(Math.min(m.el.x, m.root.x)) - HO}
                      y1={Y(m.el.y)}
                      y2={Y(m.el.y + m.el.h)}
                    />
                    <line
                      x1={X(Math.min(m.el.x, m.root.x)) - (HO + 8)}
                      x2={X(Math.min(m.el.x, m.root.x)) - (HO - 8)}
                      y1={Y(m.el.y)}
                      y2={Y(m.el.y)}
                    />
                    <line
                      x1={X(Math.min(m.el.x, m.root.x)) - (HO + 8)}
                      x2={X(Math.min(m.el.x, m.root.x)) - (HO - 8)}
                      y1={Y(m.el.y + m.el.h)}
                      y2={Y(m.el.y + m.el.h)}
                    />
                  </g>
                  <text
                    className="dx-bp__val"
                    x={X(Math.min(m.el.x, m.root.x)) - (HO + 14)}
                    y={Y(m.el.y + m.el.h / 2) + 5}
                    textAnchor="end"
                  >
                    {fmt(m.el.h + m.hExtra)}px
                  </text>
                </>
              )}
              {/* corner radius */}
              {radiusCall && (
                <g>
                  <path
                    className="dx-bp__arc"
                    d={`M${X(m.el.x + m.el.w) - tr * S} ${Y(m.el.y)} A${tr * S} ${tr * S} 0 0 1 ${X(m.el.x + m.el.w)} ${Y(m.el.y) + tr * S}`}
                  />
                  <path
                    className="dx-bp__leader"
                    d={`M${X(m.el.x + m.el.w) - tr * S * 0.3} ${Y(m.el.y) + tr * S * 0.3} L${rightEdge + 26} ${Y(m.el.y) - 14}`}
                  />
                  <text className="dx-bp__val" x={rightEdge + 32} y={Y(m.el.y) - 9}>
                    {m.radius >= m.el.h / 2 ? 'Fully round' : `${fmt(m.radius)}px radius`}
                  </text>
                </g>
              )}
              {/* spacing along the top-to-bottom direction: labelled on the right */}
              {vPlaced.map((k) => {
                const mx = X(k.mx);
                const my = Y(k.my);
                const half = k.len / 2;
                return (
                  <g key={k.key}>
                    <g className="dx-bp__dim">
                      <line x1={mx} x2={mx} y1={my - half} y2={my + half} />
                      <line x1={mx - 6} x2={mx + 6} y1={my - half} y2={my - half} />
                      <line x1={mx - 6} x2={mx + 6} y1={my + half} y2={my + half} />
                    </g>
                    <path
                      className="dx-bp__leader"
                      d={`M${mx} ${my} H${k.cx} V${k.ty} H${k.cx + 10}`}
                    />
                    <text className="dx-bp__val" x={k.cx + 16} y={k.ty + 5}>
                      {k.label}px
                    </text>
                  </g>
                );
              })}
              {/* spacing along the left-to-right direction: labelled underneath */}
              {hMarks.map((k, i) => {
                const mx = X(k.mx);
                const my = Y(k.my);
                const ry = bottom + 28 + i * ROW;
                const left = k.left;
                const half = k.len / 2;
                return (
                  <g key={k.key}>
                    <g className="dx-bp__dim">
                      <line x1={mx - half} x2={mx + half} y1={my} y2={my} />
                      <line x1={mx - half} x2={mx - half} y1={my - 6} y2={my + 6} />
                      <line x1={mx + half} x2={mx + half} y1={my - 6} y2={my + 6} />
                    </g>
                    <path
                      className="dx-bp__leader"
                      d={`M${mx} ${my + 6} V${ry} H${left ? mx - 16 : mx + 16}`}
                    />
                    <text
                      className="dx-bp__val"
                      x={left ? mx - 22 : mx + 22}
                      y={ry + 5}
                      textAnchor={left ? 'end' : 'start'}
                    >
                      {k.label}px
                    </text>
                  </g>
                );
              })}
            </svg>
          )}
        </div>
      </div>
      {m && (
        <>
          {legend && (
            <ul className="dx-bp__key" aria-label="Key">
              <li>
                <i className="dx-bp__sw dx-bp__sw--v" /> Padding, top and bottom
              </li>
              <li>
                <i className="dx-bp__sw dx-bp__sw--h" /> Padding, left and right
              </li>
              {m.gaps.length > 0 && (
                <li>
                  <i className="dx-bp__sw dx-bp__sw--g" /> Space between parts
                </li>
              )}
            </ul>
          )}
          {table && (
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
                  {rows
                    .filter((r) => !hideRows.includes(r.name))
                    .map((r) => (
                      <tr key={r.name}>
                        <th scope="row">{r.name}</th>
                        <td>{r.value}</td>
                        <td>
                          {r.token ? (
                            <code>{r.token}</code>
                          ) : r.name === 'Height' ? (
                            <span className="dx-mute">Set by the component</span>
                          ) : (
                            <span className="dx-mute">No exact token</span>
                          )}
                        </td>
                      </tr>
                    ))}
                  {(textRows ? m.parts : []).map((p) => (
                    <tr key={`tp-${p.name}`}>
                      <th scope="row">{cap(p.name)} text</th>
                      <td>
                        {p.font}, {fmt(p.size)} / {fmt(p.lh)}, {p.weight}
                      </td>
                      <td>
                        {p.style ? (
                          <code>{p.style}</code>
                        ) : (
                          <span className="dx-mute">No exact style</span>
                        )}
                      </td>
                    </tr>
                  ))}
                  {(textRows ? cols : []).map((c) => (
                    <tr key={c.role + c.rgb}>
                      <th scope="row">
                        <i className="dx-bp__dot2" style={{ background: c.rgb }} />
                        {c.role}
                      </th>
                      <td>{hex(c.rgb)}</td>
                      <td>
                        {c.token ? (
                          <code>{c.token}</code>
                        ) : (
                          <span className="dx-mute">No token</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function cap(s: string) {
  const w = s
    .replace(/([A-Z])/g, ' $1')
    .trim()
    .toLowerCase();
  return w[0].toUpperCase() + w.slice(1);
}
