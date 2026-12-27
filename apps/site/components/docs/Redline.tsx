'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * "Redline" drawing: the real component, enlarged, with its padding, gap, corner radius and size
 * drawn on top. Every number is measured from the component as it is rendered, so it can never
 * drift from the code.
 */
type Box = { x: number; y: number; w: number; h: number };
type M = {
  el: Box;
  pad: [number, number, number, number]; // top, right, bottom, left
  radius: number;
  gaps: Box[];
  scale: number;
  w: number;
  h: number;
};

const MARGIN = 72;

function tokenNames(): Map<string, string> {
  const out = new Map<string, string>();
  const cs = getComputedStyle(document.documentElement);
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
        const n = rule.style[i];
        if (n.startsWith('--px-space-') || n.startsWith('--px-radius-')) names.add(n);
      }
    }
  }
  for (const n of Array.from(names).sort()) {
    const v = parseFloat(cs.getPropertyValue(n));
    if (Number.isNaN(v)) continue;
    const key = `${n.startsWith('--px-space-') ? 'space' : 'radius'}:${Math.round(v * 2) / 2}`;
    if (!out.has(key)) out.set(key, n.replace('--px-', ''));
  }
  return out;
}

// A border is a whole number of CSS pixels. Browsers zoomed in or out report 0.8px or 1.25px for a 1px border.
const bw = (v: string) => {
  const n = parseFloat(v);
  return Number.isFinite(n) && n > 0 ? Math.max(1, Math.round(n)) : 0;
};
const num = (v: string) => (Number.isFinite(parseFloat(v)) ? parseFloat(v) : 0);

const SPACE_SCALE = new Set([
  0, 2, 4, 6, 8, 10, 12, 14, 16, 18, 20, 24, 32, 40, 48, 56, 64, 80, 96, 128,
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
const r1 = (n: number) =>
  Math.abs(n - Math.round(n)) < 0.25 ? Math.round(n) : Math.round(n * 10) / 10;

export default function Redline({ children, target }: { children: ReactNode; target?: string }) {
  const inner = useRef<HTMLDivElement>(null);
  const [m, setM] = useState<M | null>(null);
  const [names, setNames] = useState<Map<string, string>>(new Map());

  useEffect(() => {
    const host = inner.current;
    if (!host) return;
    const measure = () => {
      const el = ((target && host.querySelector(target)) ||
        host.firstElementChild) as HTMLElement | null;
      if (!el) return;
      const cur = host.getBoundingClientRect().width / (host.offsetWidth || 1) || 1;
      const ib = host.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      const box = (b: DOMRect): Box => ({
        x: (b.left - ib.left) / cur,
        y: (b.top - ib.top) / cur,
        w: b.width / cur,
        h: b.height / cur,
      });
      const cs = getComputedStyle(el);
      const eb = box(r);
      const flex = /flex|grid/.test(cs.display);
      const row = !cs.flexDirection.startsWith('column');
      // Parts that sit side by side: elements, and bare text such as a button label.
      const kids: DOMRect[] = [];
      for (const n of Array.from(el.childNodes)) {
        if (n.nodeType === 1) {
          const c = n as HTMLElement;
          if (getComputedStyle(c).position === 'absolute') continue;
          const b = c.getBoundingClientRect();
          if (b.width > 0 && b.height > 0) kids.push(b);
        } else if (n.nodeType === 3 && n.textContent?.trim()) {
          const rg = document.createRange();
          rg.selectNodeContents(n);
          const b = rg.getBoundingClientRect();
          if (b.width > 0 && b.height > 0) kids.push(b);
        }
      }
      const gaps: Box[] = [];
      if (flex) {
        for (let i = 0; i < kids.length - 1; i++) {
          const a = box(kids[i]);
          const b = box(kids[i + 1]);
          if (row && b.x - (a.x + a.w) > 0.5 && b.x - (a.x + a.w) <= 64) {
            gaps.push({
              x: a.x + a.w,
              y: eb.y + num(cs.paddingTop),
              w: b.x - (a.x + a.w),
              h: eb.h - num(cs.paddingTop) - num(cs.paddingBottom),
            });
          } else if (!row && b.y - (a.y + a.h) > 0.5 && b.y - (a.y + a.h) <= 64) {
            gaps.push({
              x: eb.x + num(cs.paddingLeft),
              y: a.y + a.h,
              w: eb.w - num(cs.paddingLeft) - num(cs.paddingRight),
              h: b.y - (a.y + a.h),
            });
          }
        }
      }
      const w = host.offsetWidth;
      const h = host.offsetHeight;
      const scale = w > 320 ? 1 : w > 160 ? 2 : 3;
      setM({
        el: eb,
        pad: padBox(cs, el.parentElement ? getComputedStyle(el.parentElement) : null),
        radius: num(cs.borderTopLeftRadius),
        gaps,
        scale,
        w,
        h,
      });
      setNames(tokenNames());
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(host);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, [target]);

  const S = m?.scale ?? 1;
  const stageW = m ? m.w * S + MARGIN * 2 : undefined;
  const stageH = m ? m.h * S + MARGIN * 2 : undefined;
  const X = (v: number) => MARGIN + v * S;
  const tok = (kind: 'space' | 'radius', px: number) =>
    names.get(`${kind}:${Math.round(px * 2) / 2}`);

  const rows: { key: string; label: string; value: string; token?: string }[] = [];
  if (m) {
    const [pt, pr, pb, pl] = m.pad;
    rows.push({ key: 'h', label: 'Height', value: `${r1(m.el.h)} px` });
    if (pt === pb && pt > 0)
      rows.push({
        key: 'pv',
        label: 'Padding, top and bottom',
        value: `${r1(pt)} px`,
        token: tok('space', pt),
      });
    else {
      if (pt > 0)
        rows.push({
          key: 'pt',
          label: 'Padding, top',
          value: `${r1(pt)} px`,
          token: tok('space', pt),
        });
      if (pb > 0)
        rows.push({
          key: 'pb',
          label: 'Padding, bottom',
          value: `${r1(pb)} px`,
          token: tok('space', pb),
        });
    }
    if (pl === pr && pl > 0)
      rows.push({
        key: 'ph',
        label: 'Padding, left and right',
        value: `${r1(pl)} px`,
        token: tok('space', pl),
      });
    else {
      if (pl > 0)
        rows.push({
          key: 'pl',
          label: 'Padding, left',
          value: `${r1(pl)} px`,
          token: tok('space', pl),
        });
      if (pr > 0)
        rows.push({
          key: 'pr',
          label: 'Padding, right',
          value: `${r1(pr)} px`,
          token: tok('space', pr),
        });
    }
    if (m.gaps.length) {
      const g = m.gaps[0];
      const v = g.w < g.h ? g.w : g.h;
      rows.push({
        key: 'g',
        label: 'Gap between parts',
        value: `${r1(v)} px`,
        token: tok('space', v),
      });
    }
    if (m.radius > 0) {
      const full = m.radius >= m.el.h / 2;
      rows.push({
        key: 'r',
        label: 'Corner radius',
        value: full ? 'Fully round' : `${r1(m.radius)} px`,
        token: tok('radius', m.radius),
      });
    }
  }

  const pill = (left: number, top: number, text: string, cls = '') => (
    <span className={`dx-rl__pill ${cls}`} style={{ left, top }}>
      {text}
    </span>
  );

  return (
    <div className="dx-rl">
      <div className="dx-rl__stage" style={{ width: stageW, height: stageH }}>
        <i className="dx-x dx-x--tl" aria-hidden="true" />
        <i className="dx-x dx-x--tr" aria-hidden="true" />
        <i className="dx-x dx-x--bl" aria-hidden="true" />
        <i className="dx-x dx-x--br" aria-hidden="true" />
        <div
          className="dx-rl__zoom"
          style={{
            left: m ? MARGIN : undefined,
            top: m ? MARGIN : undefined,
            transform: `scale(${S})`,
          }}
        >
          <div ref={inner} className="dx-rl__inner" inert>
            {children}
          </div>
          {m && (
            <div className="dx-rl__over" aria-hidden="true">
              <i
                className="dx-rl__box"
                style={{ left: m.el.x, top: m.el.y, width: m.el.w, height: m.el.h }}
              />
              {m.pad[0] > 0 && (
                <i
                  className="dx-rl__pad"
                  style={{ left: m.el.x, top: m.el.y, width: m.el.w, height: m.pad[0] }}
                />
              )}
              {m.pad[2] > 0 && (
                <i
                  className="dx-rl__pad"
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
                  className="dx-rl__pad"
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
                  className="dx-rl__pad"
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
                  className="dx-rl__gap"
                  style={{ left: g.x, top: g.y, width: g.w, height: g.h }}
                />
              ))}
              {m.radius > 0 && (
                <i
                  className="dx-rl__rad"
                  style={{
                    left: m.el.x,
                    top: m.el.y,
                    width: Math.min(m.radius, m.el.h / 2),
                    height: Math.min(m.radius, m.el.h / 2),
                    borderTopLeftRadius: Math.min(m.radius, m.el.h / 2),
                  }}
                />
              )}
            </div>
          )}
        </div>
        {m && (
          <div className="dx-rl__labels" aria-hidden="true">
            {/* height line */}
            <i
              className="dx-rl__line dx-rl__line--v"
              style={{ left: X(m.el.x + m.el.w) + 22, top: X(m.el.y), height: m.el.h * S }}
            />
            {pill(
              X(m.el.x + m.el.w) + 22,
              X(m.el.y) + (m.el.h * S) / 2,
              `${r1(m.el.h)}`,
              'dx-rl__pill--c',
            )}
            {/* width line */}
            <i
              className="dx-rl__line dx-rl__line--h"
              style={{ top: X(m.h) + 22, left: X(m.el.x), width: m.el.w * S }}
            />
            {pill(X(m.el.x) + (m.el.w * S) / 2, X(m.h) + 22, `${r1(m.el.w)}`, 'dx-rl__pill--c')}
            {/* padding numbers, when the band is big enough to hold one */}
            {m.pad[0] * S >= 16 &&
              pill(
                X(m.el.x) + (m.el.w * S) / 2,
                X(m.el.y) + (m.pad[0] * S) / 2,
                `${r1(m.pad[0])}`,
                'dx-rl__pill--c dx-rl__pill--pad',
              )}
            {m.pad[2] * S >= 16 &&
              pill(
                X(m.el.x) + (m.el.w * S) / 2,
                X(m.el.y + m.el.h) - (m.pad[2] * S) / 2,
                `${r1(m.pad[2])}`,
                'dx-rl__pill--c dx-rl__pill--pad',
              )}
            {m.pad[3] * S >= 16 &&
              pill(
                X(m.el.x) + (m.pad[3] * S) / 2,
                X(m.el.y) + (m.el.h * S) / 2,
                `${r1(m.pad[3])}`,
                'dx-rl__pill--c dx-rl__pill--pad',
              )}
            {m.pad[1] * S >= 16 &&
              pill(
                X(m.el.x + m.el.w) - (m.pad[1] * S) / 2,
                X(m.el.y) + (m.el.h * S) / 2,
                `${r1(m.pad[1])}`,
                'dx-rl__pill--c dx-rl__pill--pad',
              )}
            {m.gaps.map((g, i) => {
              const v = g.w < g.h ? g.w : g.h;
              return (
                v * S >= 16 && (
                  <span key={i}>
                    {pill(
                      X(g.x) + (g.w * S) / 2,
                      X(g.y) + (g.h * S) / 2,
                      `${r1(v)}`,
                      'dx-rl__pill--c dx-rl__pill--gap',
                    )}
                  </span>
                )
              );
            })}
            {m.radius > 0 &&
              pill(
                X(m.el.x) - 8,
                X(m.el.y) + 10,
                m.radius >= m.el.h / 2 ? 'r full' : `r ${r1(m.radius)}`,
                'dx-rl__pill--r dx-rl__pill--l',
              )}
          </div>
        )}
      </div>
      {rows.length > 0 && (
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
              {rows.map((r) => (
                <tr key={r.key}>
                  <th scope="row">{r.label}</th>
                  <td>{r.value}</td>
                  <td>
                    {r.token ? (
                      <code>{r.token}</code>
                    ) : (
                      <span className="dx-mute">
                        {r.key === 'h' ? 'Set by the component' : 'No exact token'}
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
