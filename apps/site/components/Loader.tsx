'use client';
import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/base';

type Item = {
  k: 'line' | 'rect' | 'circle';
  a: Record<string, number>;
  g: 0 | 1 | 2 | 3 | 4;
  soft?: boolean;
  bar?: boolean;
  faint?: boolean;
};
type Plan = {
  w: number;
  h: number;
  logo: { x: number; y: number; h: number } | null;
  band: { top: number } | null;
  items: Item[];
};

const GROUPS: { d: number; t: number; step: number }[] = [
  { d: 0.0, t: 0.7, step: 0.04 }, // frame lines from the four screen edges
  { d: 0.3, t: 0.7, step: 0.05 }, // long construction lines through the table corners, nav and band lines
  { d: 0.85, t: 0.5, step: 0.03 }, // boxes: table, toolbar, buttons
  { d: 1.15, t: 0.4, step: 0.045 }, // header, row and column lines
  { d: 1.4, t: 0.3, step: 0.012 }, // text bars, photos, badges
];
const HOLD = 2.9;

// Bottom strip, set where the hero's own band sits. The numbers are the same ones the Numbers section shows.
const BOOT: [string, number][] = [
  ['Colour', 176],
  ['Text', 68],
  ['Space', 23],
  ['Shadow', 14],
  ['Radius', 12],
  ['Inputs', 16],
  ['Actions', 4],
  ['Navigation', 6],
  ['Display', 7],
  ['Feedback and overlays', 4],
];
const FACTS: [string, string][] = [
  ['Components', '37'],
  ['Tokens', '319'],
  ['Packages', '4, on npm'],
  ['Made by', 'Roghith JM'],
];
// seconds until the screen starts to fade

const vis = (r: DOMRect) => r.width > 1 && r.height > 1;

/** Reads where the real hero parts sit and turns them into a list of lines to draw. */
function plan(): Plan {
  const W = window.innerWidth,
    H = window.innerHeight;
  const items: Item[] = [];
  const add = (it: Item) => items.push(it);
  const R = (el: Element | null) => (el ? el.getBoundingClientRect() : null);
  const box = (r: DOMRect | null, g: Item['g'], rx = 0, soft = false) => {
    if (r && vis(r))
      add({ k: 'rect', a: { x: r.left, y: r.top, w: r.width, h: r.height, rx }, g, soft });
  };

  const stage = R(document.querySelector('.hero2__stage'));
  const table = R(document.querySelector('.hero2__table'));
  const nav = R(document.querySelector('.nav'));
  const band = R(document.querySelector('.hero2__band'));
  const wide = W > 1180;
  const stop = wide && band ? band.top : H - 200; // the bottom strip sits on the hero's band; on narrow screens it is a fixed 200px at the bottom
  // rows that sit below the table's scroll window are not drawn
  const scEl = document.querySelector('.hero2__table [class*="scroll"]');
  const sc = scEl ? scEl.getBoundingClientRect() : null;
  const clipped = (el: Element, r: { top: number; bottom: number }) =>
    !!(sc && scEl && scEl.contains(el) && (r.top < sc.top - 1 || r.bottom > sc.bottom + 1));

  // frame lines come in from the four screen edges
  if (stage && wide) {
    const t = stage.top + 24,
      b = stage.bottom - 24;
    add({ k: 'line', a: { x1: 0, y1: t, x2: W, y2: t }, g: 0 });
    add({ k: 'line', a: { x1: W, y1: b, x2: 0, y2: b }, g: 0 });
  } else {
    add({ k: 'line', a: { x1: 0, y1: 2, x2: W, y2: 2 }, g: 0 });
    add({ k: 'line', a: { x1: W, y1: H - 2, x2: 0, y2: H - 2 }, g: 0 });
    add({ k: 'line', a: { x1: 2, y1: H, x2: 2, y2: 0 }, g: 0 });
    add({ k: 'line', a: { x1: W - 2, y1: 0, x2: W - 2, y2: H }, g: 0 });
  }
  if (nav) add({ k: 'line', a: { x1: 0, y1: nav.bottom, x2: W, y2: nav.bottom }, g: 1 });
  add({ k: 'line', a: { x1: W, y1: stop, x2: 0, y2: stop }, g: 1 });
  if (table && wide) {
    add({ k: 'line', a: { x1: 0, y1: table.top, x2: W, y2: table.top }, g: 1, soft: true });
    add({ k: 'line', a: { x1: W, y1: table.bottom, x2: 0, y2: table.bottom }, g: 1, soft: true });
    add({
      k: 'line',
      a: { x1: table.left, y1: stop, x2: table.left, y2: nav ? nav.bottom : 0 },
      g: 1,
      soft: true,
    });
    add({
      k: 'line',
      a: { x1: table.right, y1: nav ? nav.bottom : 0, x2: table.right, y2: stop },
      g: 1,
      soft: true,
    });
  }

  // boxes
  box(table, 2, 12);
  document.querySelectorAll('.nav__right > *:not(.nav__search)').forEach((e) => box(R(e), 2, 6));
  document
    .querySelectorAll(
      '.hero2__table [data-part="search"] > *, .hero2__table [data-part="columns"] > *, .hero2__table [data-part="filter"] > *, .hero2__table [data-part="config"] > *, .hero2__table [data-part="create"] > *',
    )
    .forEach((e) => box(R(e), 2, 6));
  document.querySelectorAll('.hero2__table [data-part="toggle"] > *').forEach((e) => {
    const r = R(e);
    if (r && vis(r))
      add({ k: 'rect', a: { x: r.left, y: r.top + r.height / 2 - 7, w: 28, h: 14, rx: 7 }, g: 2 });
  });
  document
    .querySelectorAll(
      '.hero2__table [data-part="pagination"] button, .hero2__table [data-part="pagination"] [role="combobox"]',
    )
    .forEach((e) => box(R(e), 2, 4));
  document
    .querySelectorAll('.hero2__table input[type="checkbox"]:not([role="switch"])')
    .forEach((e) => {
      const l = e.closest('label') ?? e;
      const r = R(l);
      if (r && !clipped(l, r)) box(r, 2, 3, true);
    });

  // header, row and column lines
  if (table) {
    const th = R(document.querySelector('.hero2__table thead'));
    if (th)
      add({
        k: 'line',
        a: { x1: table.left, y1: th.bottom, x2: table.right, y2: th.bottom },
        g: 3,
        soft: true,
        faint: true,
      });
    document.querySelectorAll('.hero2__table tbody tr').forEach((tr, i, all) => {
      const r = R(tr);
      if (!r || !vis(r) || clipped(tr, r)) return;
      const left = i % 2 === 0;
      add({
        k: 'line',
        a: left
          ? { x1: table.left, y1: r.bottom, x2: table.right, y2: r.bottom }
          : { x1: table.right, y1: r.bottom, x2: table.left, y2: r.bottom },
        g: 3,
        soft: true,
        faint: true,
      });
      void all;
    });
    // the 16-column grid: both edges of every column band
    const bands = Array.from(
      document.querySelectorAll('.hero2__table ~ .tg .tg__col, .tg .tg__col'),
    )
      .map((e) => R(e))
      .filter((r): r is DOMRect => !!r && vis(r));
    const edges = bands.flatMap((r) => [r.left, r.right]);
    // rulers outside the table only: nothing of the grid is drawn inside the table
    edges.forEach((x) => {
      if (wide && stage) {
        add({
          k: 'line',
          a: { x1: x, y1: table.top - 20, x2: x, y2: stage.top + 24 },
          g: 3,
          soft: true,
          faint: true,
        });
        add({
          k: 'line',
          a: { x1: x, y1: table.bottom + 20, x2: x, y2: stage.bottom - 24 },
          g: 3,
          soft: true,
        });
      }
    });
    // row rulers outside the table, on the row boundaries
    if (wide && stage) {
      const ys = [
        ...(th ? [th.bottom] : []),
        ...Array.from(document.querySelectorAll('.hero2__table tbody tr'))
          .filter((tr) => !clipped(tr, tr.getBoundingClientRect()))
          .map((tr) => tr.getBoundingClientRect().bottom),
      ];
      ys.forEach((y) => {
        add({
          k: 'line',
          a: { x1: 24, y1: y, x2: table.left - 20, y2: y },
          g: 3,
          soft: true,
          faint: true,
        });
        add({
          k: 'line',
          a: { x1: W - 24, y1: y, x2: table.right + 20, y2: y },
          g: 3,
          soft: true,
          faint: true,
        });
      });
    }
  }

  // photos and badges
  document.querySelectorAll('.hero2__table tbody img').forEach((e) => {
    const r = R(e);
    if (r && vis(r) && !clipped(e, r))
      add({
        k: 'circle',
        a: { cx: r.left + r.width / 2, cy: r.top + r.height / 2, r: r.width / 2 },
        g: 4,
      });
  });
  document.querySelectorAll('.hero2__table [data-part="badge"] > *').forEach((e) => {
    const r = R(e);
    if (r && !clipped(e, r)) box(r, 4, 6);
  });

  // text drawn as short bars
  const walk = (root: Element | null) => {
    if (!root) return;
    const tw = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    let n: Node | null;
    while ((n = tw.nextNode())) {
      if (!n.textContent?.trim()) continue;
      const p = (n as Text).parentElement;
      if (
        !p ||
        getComputedStyle(p).visibility === 'hidden' ||
        p.closest(
          '[aria-hidden="true"], .sr-only, button, [role="combobox"], input, [data-part="badge"], [data-part="search"], [data-part="filter"], [data-part="config"], [data-part="create"]',
        )
      )
        continue;
      const rg = document.createRange();
      rg.selectNodeContents(n);
      Array.from(rg.getClientRects()).forEach((r) => {
        if (r.width < 6 || r.top > H || r.bottom < 0 || clipped(p, r)) return;
        const y = r.top + r.height / 2;
        add({
          k: 'line',
          a: { x1: r.left, y1: y, x2: r.right, y2: y },
          g: 4,
          soft: true,
          bar: true,
        });
      });
    }
  };
  walk(document.querySelector('.nav__links'));
  walk(document.querySelector('.hero2__table'));

  // corner crosses
  if (stage && wide) {
    [
      [12, stage.top + 12],
      [W - 12, stage.top + 12],
      [12, stage.bottom - 12],
      [W - 12, stage.bottom - 12],
    ].forEach(([x, y]) => {
      add({ k: 'line', a: { x1: x - 6, y1: y, x2: x + 6, y2: y }, g: 4 });
      add({ k: 'line', a: { x1: x, y1: y - 6, x2: x, y2: y + 6 }, g: 4 });
    });
  }

  const brand = R(document.querySelector('.nav__brand'));
  return {
    w: W,
    h: H,
    logo:
      brand && vis(brand) ? { x: brand.left, y: brand.top + (brand.height - 40) / 2, h: 40 } : null,
    band: { top: stop },
    items,
  };
}

/** Blueprint loader: on a Primary screen, lines draw in from the screen edges and outline the hero
 *  (nav, table, band), then the screen fades to reveal the real page. Plays on every load. */
export default function Loader() {
  const ref = useRef<HTMLDivElement>(null);
  const [p, setP] = useState<Plan | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    let raf = 0;
    const save = () => {
      raf = 0;
      if (!root.classList.contains('has-loader')) {
        try {
          sessionStorage.setItem('px-sy', String(Math.round(window.scrollY)));
        } catch {}
      }
    };
    const on = () => {
      if (!raf) raf = requestAnimationFrame(save);
    };
    window.addEventListener('scroll', on, { passive: true });
    window.addEventListener('pagehide', save);
    return () => {
      window.removeEventListener('scroll', on);
      window.removeEventListener('pagehide', save);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (!root.classList.contains('has-loader')) return;
    // measure after the hero has settled its size (the table scales to the stage), so the drawing matches the final page
    const measure = setTimeout(() => {
      root.classList.add('ld-measure');
      try {
        setP(plan());
      } catch {
        /* the screen still fades out below */
      }
      root.classList.remove('ld-measure');
    }, 120);

    const el = ref.current;
    let done = false;
    const leave = () => {
      if (done || !el) return;
      done = true;
      root.classList.add('loader-out'); // hero entrance starts while the screen fades
      el.classList.add('is-leaving');
      const end = () => {
        root.classList.remove('has-loader', 'loader-out');
        window.dispatchEvent(new Event('px-loader-done'));
      };
      el.addEventListener('transitionend', end, { once: true });
      setTimeout(end, 800);
    };
    const t0 = performance.now();
    const ready = () => setTimeout(leave, Math.max(0, HOLD * 1000 - (performance.now() - t0)));
    if (document.readyState === 'complete') ready();
    else window.addEventListener('load', ready, { once: true });
    const failsafe = setTimeout(leave, 5500);
    return () => {
      clearTimeout(failsafe);
      clearTimeout(measure);
    };
  }, []);

  const counts = [0, 0, 0, 0, 0];
  return (
    <div ref={ref} className="loader" aria-hidden="true">
      {p?.logo && (
        <img
          className="loader__logo"
          src={asset('/brand/logo-lockup-white.png')}
          alt=""
          style={{ left: p.logo.x, top: p.logo.y, height: p.logo.h }}
        />
      )}
      {p?.band && (
        <div className="loader__info" style={{ top: p.band.top }}>
          <h2 className="loader__big">
            One design system
            <br />
            behind every part
            <br />
            of your product.
          </h2>
          <div className="loader__facts">
            <p className="loader__welcome">A product that looks and behaves the same everywhere.</p>
            <dl>
              {FACTS.map(([k, v]) => (
                <div key={k}>
                  <dt>{k}</dt>
                  <dd>{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <ol className="loader__boot">
            {BOOT.map(([t, n], i) => (
              <li
                key={t}
                className={i === BOOT.length - 1 ? 'is-last' : undefined}
                style={{ ['--i' as string]: i }}
              >
                <span>{String(i + 1).padStart(3, '0')}</span> {t}
                <b>{n}</b>
              </li>
            ))}
          </ol>
        </div>
      )}
      {p && (
        <svg className="loader__svg" viewBox={`0 0 ${p.w} ${p.h}`} preserveAspectRatio="none">
          {p.items.map((it, i) => {
            const g = GROUPS[it.g];
            const n = counts[it.g]++;
            const style = {
              ['--d' as string]: `${g.d + Math.min(n * g.step, 0.7)}s`,
              ['--t' as string]: `${g.t}s`,
            };
            const cls = `ld-d${it.soft ? ' ld-soft' : ''}${it.bar ? ' ld-bar' : ''}${it.faint ? ' ld-faint' : ''}`;
            if (it.k === 'line')
              return (
                <line
                  key={i}
                  className={cls}
                  style={style}
                  pathLength={1}
                  x1={it.a.x1}
                  y1={it.a.y1}
                  x2={it.a.x2}
                  y2={it.a.y2}
                />
              );
            if (it.k === 'circle')
              return (
                <circle
                  key={i}
                  className={cls}
                  style={style}
                  pathLength={1}
                  cx={it.a.cx}
                  cy={it.a.cy}
                  r={it.a.r}
                />
              );
            return (
              <rect
                key={i}
                className={cls}
                style={style}
                pathLength={1}
                x={it.a.x}
                y={it.a.y}
                width={it.a.w}
                height={it.a.h}
                rx={it.a.rx}
              />
            );
          })}
        </svg>
      )}
    </div>
  );
}
