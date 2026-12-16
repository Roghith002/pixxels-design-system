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
  pad: [number, number, number, number];
  radius: number;
  border: number;
  gaps: Box[];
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

const LM = 100; // room on the left for the height line
const TM = 28;
const RM = 360; // room on the right for callouts
const ROW = 34;

const num = (v: string) => (Number.isFinite(parseFloat(v)) ? parseFloat(v) : 0);
const fmt = (n: number) =>
  Math.abs(n - Math.round(n)) < 0.25 ? `${Math.round(n)}` : `${Math.round(n * 10) / 10}`;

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
}: {
  children: ReactNode;
  target?: string;
  width?: number;
}) {
  const host = useRef<HTMLDivElement>(null);
  const [m, setM] = useState<Meas | null>(null);
  const [tok, setTok] = useState<Tokens | null>(null);

  useEffect(() => {
    const h = host.current;
    if (!h) return;
    const measure = () => {
      const el = ((target && h.querySelector(target)) || h.firstElementChild) as HTMLElement | null;
      if (!el) return;
      const t = readTokens();
      const ib = h.getBoundingClientRect();
      const cur = ib.width / (h.offsetWidth || 1) || 1;
      const box = (b: DOMRect): Box => ({
        x: (b.left - ib.left) / cur,
        y: (b.top - ib.top) / cur,
        w: b.width / cur,
        h: b.height / cur,
      });
      const cs = getComputedStyle(el);
      const eb = box(el.getBoundingClientRect());
      // text parts
      const parts: Part[] = [];
      const seen = new Set<string>();
      for (const n of Array.from(h.querySelectorAll<HTMLElement>('*'))) {
        if (n.closest('svg') || n.tagName === 'svg') continue;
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
      // gaps between neighbouring parts of the measured element
      const flex = /flex|grid/.test(cs.display);
      const row = !cs.flexDirection.startsWith('column');
      const kids: DOMRect[] = [];
      for (const n of Array.from(el.childNodes)) {
        if (n.nodeType === 1) {
          const b = (n as HTMLElement).getBoundingClientRect();
          if (
            b.width > 0 &&
            b.height > 0 &&
            getComputedStyle(n as HTMLElement).position !== 'absolute'
          )
            kids.push(b);
        } else if (n.nodeType === 3 && n.textContent?.trim()) {
          const rg = document.createRange();
          rg.selectNodeContents(n);
          const b = rg.getBoundingClientRect();
          if (b.width > 0) kids.push(b);
        }
      }
      const gaps: Box[] = [];
      if (flex) {
        for (let i = 0; i < kids.length - 1; i++) {
          const a = box(kids[i]);
          const b2 = box(kids[i + 1]);
          const d = row ? b2.x - (a.x + a.w) : b2.y - (a.y + a.h);
          if (d > 0.5 && d <= 64) {
            gaps.push(
              row
                ? {
                    x: a.x + a.w,
                    y: eb.y + num(cs.paddingTop),
                    w: d,
                    h: eb.h - num(cs.paddingTop) - num(cs.paddingBottom),
                  }
                : {
                    x: eb.x + num(cs.paddingLeft),
                    y: a.y + a.h,
                    w: eb.w - num(cs.paddingLeft) - num(cs.paddingRight),
                    h: d,
                  },
            );
          }
        }
      }
      const par = el.parentElement;
      if (par && par !== h.parentElement) {
        const sib = Array.from(par.children)
          .map((c) => c as HTMLElement)
          .filter((c) => {
            const b = c.getBoundingClientRect();
            return b.width > 0 && b.height > 0 && getComputedStyle(c).position !== 'absolute';
          });
        for (let i = 0; i < sib.length - 1; i++) {
          const a = box(sib[i].getBoundingClientRect());
          const b2 = box(sib[i + 1].getBoundingClientRect());
          const d = b2.y - (a.y + a.h);
          if (d > 0.5 && d <= 64) gaps.push({ x: eb.x, y: a.y + a.h, w: eb.w, h: d });
        }
      }
      const w = h.offsetWidth;
      const hh = h.offsetHeight;
      setTok(t);
      setM({
        el: eb,
        pad: [num(cs.paddingTop), num(cs.paddingRight), num(cs.paddingBottom), num(cs.paddingLeft)],
        radius: num(cs.borderTopLeftRadius),
        border: num(cs.borderTopWidth),
        gaps,
        parts,
        bg: toRgb(cs.backgroundColor),
        borderColor: toRgb(cs.borderTopColor),
        w,
        h: hh,
        scale: Math.min(3, Math.max(1, Math.floor((360 / w) * 2) / 2)),
      });
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(h);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [target]);

  const S = m?.scale ?? 1;
  const X = (v: number) => LM + v * S;
  const Y = (v: number) => TM + v * S;

  /* ---- spacing markers ---- */
  type Mark = {
    key: string;
    label: string;
    token?: string;
    mx: number;
    my: number;
    cap: 'v' | 'h';
    len: number;
    colour: string;
  };
  const marks: Mark[] = [];
  const tspace = (px: number) => tok?.space.get(Math.round(px * 2) / 2);
  if (m) {
    const [pt, pr, pb, pl] = m.pad;
    const e = m.el;
    if (pt > 0)
      marks.push({
        key: 'pt',
        label: fmt(pt),
        token: tspace(pt),
        mx: e.x + e.w * 0.5,
        my: e.y + pt / 2,
        cap: 'v',
        len: pt * S,
        colour: 'v',
      });
    if (pb > 0 && pb !== pt)
      marks.push({
        key: 'pb',
        label: fmt(pb),
        token: tspace(pb),
        mx: e.x + e.w * 0.62,
        my: e.y + e.h - pb / 2,
        cap: 'v',
        len: pb * S,
        colour: 'v',
      });
    if (pl > 0)
      marks.push({
        key: 'pl',
        label: fmt(pl),
        token: tspace(pl),
        mx: e.x + pl / 2,
        my: e.y + e.h / 2,
        cap: 'h',
        len: pl * S,
        colour: 'h',
      });
    if (pr > 0 && pr !== pl)
      marks.push({
        key: 'pr',
        label: fmt(pr),
        token: tspace(pr),
        mx: e.x + e.w - pr / 2,
        my: e.y + e.h / 2,
        cap: 'h',
        len: pr * S,
        colour: 'h',
      });
    if (pr > 0 && pr === pl)
      marks.push({
        key: 'prr',
        label: fmt(pr),
        token: tspace(pr),
        mx: e.x + e.w - pr / 2,
        my: e.y + e.h / 2,
        cap: 'h',
        len: pr * S,
        colour: 'h',
      });
    m.gaps.forEach((g, i) => {
      const row = g.w < g.h;
      const v = row ? g.w : g.h;
      marks.push({
        key: `gap${i}`,
        label: fmt(v),
        token: tspace(v),
        mx: g.x + (row ? g.w / 2 : g.w * (0.3 + 0.12 * i)),
        my: g.y + g.h / 2,
        cap: row ? 'h' : 'v',
        len: v * S,
        colour: 'g',
      });
    });
  }
  // deeper rows go to the markers further left, so no leader line crosses another label
  const ordered = [...marks].sort((a, b) => b.mx - a.mx);
  const bottom = m ? Y(m.h) : 0;
  const stageW = m ? LM + m.w * S + RM : undefined;

  /* ---- right column callouts: text styles, colours and corner, with their tokens ---- */
  type Line = { t: string; k: 'h' | 'tok' | 'sub'; sw?: string };
  type Call = { key: string; ax: number; ay: number; lines: Line[] };
  const calls: Call[] = [];
  const colTok = (rgb: string) => tok?.colour.get(rgb)?.replace(/^color-/, '');
  if (m) {
    const lines: Line[] = [{ t: 'Field', k: 'h' }];
    if (m.radius > 0) {
      const full = m.radius >= m.el.h / 2;
      const tk = tok?.radius.get(Math.round(m.radius * 2) / 2);
      lines.push({
        t: `${full ? 'Fully round' : `${fmt(m.radius)}px radius`}${tk ? ` · ${tk}` : ''}`,
        k: 'tok',
      });
    }
    lines.push({ t: `${colTok(m.bg) ?? hex(m.bg)}`, k: 'tok', sw: m.bg });
    if (m.border > 0)
      lines.push({
        t: `${fmt(m.border)}px border · ${colTok(m.borderColor) ?? hex(m.borderColor)}`,
        k: 'tok',
        sw: m.borderColor,
      });
    calls.push({ key: 'field', ax: X(m.el.x + m.el.w), ay: Y(m.el.y + 4), lines });
    for (const p of m.parts.slice(0, 4)) {
      const isPh = p.name === 'input' || p.name === 'textarea';
      calls.push({
        key: `t-${p.name}`,
        ax: X(p.box.x + p.box.w),
        ay: Y(p.box.y + p.box.h / 2),
        lines: [
          { t: isPh ? 'Input text' : `${cap(p.name)} text`, k: 'h' },
          { t: p.style ?? 'No exact text style', k: 'tok' },
          { t: `${p.font} · ${fmt(p.size)} / ${fmt(p.lh)} · ${p.weight}`, k: 'sub' },
          { t: colTok(p.color) ?? hex(p.color), k: 'tok', sw: p.color },
        ],
      });
    }
    calls.sort((a, b) => a.ay - b.ay);
  }
  const CALL_H = 84;
  let lastY = -999;
  const edge = m ? X(m.el.x + m.el.w) : 0;
  const placed = calls.map((c, i) => {
    const ty = Math.max(c.ay, lastY + CALL_H);
    lastY = ty;
    // later callouts turn earlier, so no leader crosses another
    return { ...c, ty, cx: edge + 84 + (calls.length - 1 - i) * 8 };
  });
  const callBottom = placed.length ? placed[placed.length - 1].ty + CALL_H : 0;

  const stageH = m ? Math.max(bottom + 36 + ordered.length * ROW + 16, TM + callBottom) : undefined;

  /* ---- colours ---- */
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
    for (const p of m.parts.slice(0, 4)) add(`${cap(p.name)} text`, p.color);
  }

  const rows: [string, string, string?][] = [];
  if (m) {
    rows.push(['Height', `${fmt(m.el.h)}px`]);
    for (const k of marks)
      rows.push([
        {
          pt: 'Padding, top',
          pb: 'Padding, bottom',
          pl: 'Padding, left',
          pr: 'Padding, right',
          prr: 'Padding, right',
        }[k.key] ?? `Space between parts ${Number(k.key.slice(3)) + 1}`,
        `${k.label}px`,
        k.token,
      ]);
    for (const c of cols) rows.push([c.role, hex(c.rgb), c.token]);
    if (m.radius > 0)
      rows.push([
        'Corner radius',
        m.radius >= m.el.h / 2 ? 'Fully round' : `${fmt(m.radius)}px`,
        tok?.radius.get(Math.round(m.radius * 2) / 2),
      ]);
  }

  const fillOf = (c: string) => `dx-bp__band dx-bp__band--${c}`;

  return (
    <div className="dx-bp">
      <div className="dx-bp__scroll">
        <div className="dx-bp__stage" style={{ width: stageW, height: stageH }}>
          <div className="dx-bp__zoom" style={{ left: LM, top: TM, transform: `scale(${S})` }}>
            <div ref={host} className="dx-bp__host" style={width ? { width } : undefined} inert>
              {children}
            </div>
            {m && (
              <div className="dx-bp__over" aria-hidden="true">
                {m.pad[0] > 0 && (
                  <i
                    className={fillOf('v')}
                    style={{ left: m.el.x, top: m.el.y, width: m.el.w, height: m.pad[0] }}
                  />
                )}
                {m.pad[2] > 0 && (
                  <i
                    className={fillOf('v')}
                    style={{
                      left: m.el.x,
                      top: m.el.y + m.el.h - m.pad[2],
                      width: m.el.w,
                      height: m.pad[2],
                    }}
                  />
                )}
                {m.pad[3] > 0 && (
                  <i
                    className={fillOf('h')}
                    style={{
                      left: m.el.x,
                      top: m.el.y + m.pad[0],
                      width: m.pad[3],
                      height: m.el.h - m.pad[0] - m.pad[2],
                    }}
                  />
                )}
                {m.pad[1] > 0 && (
                  <i
                    className={fillOf('h')}
                    style={{
                      left: m.el.x + m.el.w - m.pad[1],
                      top: m.el.y + m.pad[0],
                      width: m.pad[1],
                      height: m.el.h - m.pad[0] - m.pad[2],
                    }}
                  />
                )}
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
              {/* height line */}
              <g className="dx-bp__dim">
                <line
                  x1={X(m.el.x) - 36}
                  x2={X(m.el.x) - 36}
                  y1={Y(m.el.y)}
                  y2={Y(m.el.y + m.el.h)}
                />
                <line x1={X(m.el.x) - 44} x2={X(m.el.x) - 28} y1={Y(m.el.y)} y2={Y(m.el.y)} />
                <line
                  x1={X(m.el.x) - 44}
                  x2={X(m.el.x) - 28}
                  y1={Y(m.el.y + m.el.h)}
                  y2={Y(m.el.y + m.el.h)}
                />
              </g>
              <text
                className="dx-bp__val"
                x={X(m.el.x) - 48}
                y={Y(m.el.y + m.el.h / 2) + 5}
                textAnchor="end"
              >
                {fmt(m.el.h)}px
              </text>
              {/* spacing markers and leaders */}
              {ordered.map((k, i) => {
                const mx = X(k.mx);
                const my = Y(k.my);
                const ry = bottom + 30 + i * ROW;
                const half = k.len / 2;
                return (
                  <g key={k.key}>
                    <g className="dx-bp__dim">
                      {k.cap === 'v' ? (
                        <>
                          <line x1={mx} x2={mx} y1={my - half} y2={my + half} />
                          <line x1={mx - 6} x2={mx + 6} y1={my - half} y2={my - half} />
                          <line x1={mx - 6} x2={mx + 6} y1={my + half} y2={my + half} />
                        </>
                      ) : (
                        <>
                          <line x1={mx - half} x2={mx + half} y1={my} y2={my} />
                          <line x1={mx - half} x2={mx - half} y1={my - 6} y2={my + 6} />
                          <line x1={mx + half} x2={mx + half} y1={my - 6} y2={my + 6} />
                        </>
                      )}
                    </g>
                    <path
                      className="dx-bp__leader"
                      d={`M${mx} ${my + (k.cap === 'v' ? half : 6)} V${ry} H${mx + 18}`}
                    />
                    <text className="dx-bp__val" x={mx + 26} y={ry + (k.token ? -2 : 5)}>
                      {k.label}px
                    </text>
                    {k.token && (
                      <text className="dx-bp__tok" x={mx + 26} y={ry + 13}>
                        {k.token}
                      </text>
                    )}
                  </g>
                );
              })}
              {/* right-hand callouts */}
              {placed.map((c) => (
                <g key={c.key}>
                  <circle className="dx-bp__dot" cx={c.ax} cy={c.ay} r="3" />
                  <path
                    className="dx-bp__leader"
                    d={`M${c.ax} ${c.ay} H${c.cx} V${c.ty} H${c.cx + 14}`}
                  />
                  {c.lines.map((l, j) => {
                    const y = c.ty + 5 + j * 18 - 4;
                    const tx = c.cx + 22 + (l.sw ? 20 : 0);
                    return (
                      <g key={j}>
                        {l.sw && (
                          <rect
                            className="dx-bp__chip"
                            x={c.cx + 22}
                            y={y - 11}
                            width="14"
                            height="14"
                            fill={l.sw}
                          />
                        )}
                        <text className={`dx-bp__${l.k === 'h' ? 'val' : l.k}`} x={tx} y={y}>
                          {l.t}
                        </text>
                      </g>
                    );
                  })}
                </g>
              ))}
            </svg>
          )}
        </div>
      </div>
      {m && (
        <>
          <ul className="dx-bp__key" aria-label="Key">
            <li>
              <i className="dx-bp__sw dx-bp__sw--v" /> Vertical padding
            </li>
            <li>
              <i className="dx-bp__sw dx-bp__sw--h" /> Horizontal padding
            </li>
            {m.gaps.length > 0 && (
              <li>
                <i className="dx-bp__sw dx-bp__sw--g" /> Space between parts
              </li>
            )}
          </ul>
          <div className="dx-table" role="region" aria-label="Measurements" tabIndex={0}>
            <table>
              <thead>
                <tr>
                  <th scope="col">Measure</th>
                  <th scope="col">Value</th>
                  <th scope="col">Token</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r) => (
                  <tr key={r[0]}>
                    <th scope="row">{r[0]}</th>
                    <td>{r[1]}</td>
                    <td>
                      {r[2] ? (
                        <code>{r[2]}</code>
                      ) : (
                        <span className="dx-mute">
                          {r[0] === 'Height' ? 'Set by the component' : 'No exact token'}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
                {m.parts.slice(0, 4).map((p) => (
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
              </tbody>
            </table>
          </div>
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
