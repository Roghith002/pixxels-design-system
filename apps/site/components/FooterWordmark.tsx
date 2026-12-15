'use client';
import { useEffect, useRef } from 'react';
import { LETTERS, VB } from '@/lib/wordmark-glyphs';

/**
 * Giant thin-outlined wordmark, taken from the brand SVG.
 * Hover a letter: its vector points and handles appear, and a blob of liquid fills it.
 * The liquid is a set of droplets run through a "goo" filter, so they merge and stretch like real liquid. Move to another letter and the droplets stream across to it. All of it is clipped to the letter shapes.
 */
const DROPS = 9;
/** Where each droplet sits inside a letter, as a fraction of the letter's half-width and half-height. */
const SLOTS: [number, number][] = [
  [-0.6, -0.7],
  [0.55, -0.6],
  [0, 0],
  [-0.5, 0.55],
  [0.6, 0.6],
  [0, -0.85],
  [0, 0.85],
  [-0.85, 0],
  [0.85, 0],
];

/** Unity-style critically damped smoothing: no bounce, frame-rate independent. */
function damp(x: number, v: number, to: number, smooth: number, dt: number): [number, number] {
  const w = 2 / smooth,
    k = w * dt,
    e = 1 / (1 + k + 0.48 * k * k + 0.235 * k * k * k);
  const c = x - to,
    t = (v + w * c) * dt;
  return [to + (c + t) * e, (v - w * t) * e];
}

export default function FooterWordmark() {
  const box = useRef<HTMLDivElement>(null);
  const svg = useRef<SVGSVGElement>(null);
  const back = useRef<SVGGElement>(null);
  const front = useRef<SVGGElement>(null);
  const h = useRef<HTMLSpanElement>(null);
  const v = useRef<HTMLSpanElement>(null);
  const target = useRef<number>(-1);
  const pointer = useRef<{ x: number; y: number } | null>(null);
  const wake = useRef<() => void>(() => {});

  useEffect(() => {
    const s = svg.current!;
    const fit = () => s.style.setProperty('--k', String(VB.w / Math.max(1, s.clientWidth)));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(s);

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    /* two layers of droplets; the lighter back layer is slower, so it trails behind and the liquid has depth */
    const layers = [back.current!, front.current!].map((g, li) => ({
      circles: Array.from(g.querySelectorAll('circle')) as SVGCircleElement[],
      st: Array.from({ length: DROPS }, (_, i) => ({
        x: 0,
        y: 0,
        r: 0,
        vx: 0,
        vy: 0,
        vr: 0,
        lag: (li ? 0.16 : 0.3) + i * 0.035,
      })),
      scale: li ? 1 : 1.18,
    }));
    let raf = 0,
      last = 0,
      t = 0;

    const frame = (now: number) => {
      raf = 0;
      const dt = last ? Math.min((now - last) / 1000, 0.05) : 1 / 60;
      last = now;
      t += dt;
      const L = target.current >= 0 ? LETTERS[target.current] : null;
      let busy = false;
      layers.forEach((ly, li) =>
        ly.st.forEach((d, i) => {
          let tx = d.x,
            ty = d.y,
            tr = 0;
          if (L) {
            const sl = SLOTS[i];
            const lean = pointer.current
              ? [(pointer.current.x - L.cx) * 0.18, (pointer.current.y - L.cy) * 0.12]
              : [0, 0];
            tx =
              L.cx + sl[0] * L.rx * 0.75 + lean[0] + Math.sin(t * 1.1 + i * 1.7 + li) * L.rx * 0.18;
            ty =
              L.cy + sl[1] * L.ry * 0.75 + lean[1] + Math.cos(t * 0.9 + i * 2.3 + li) * L.ry * 0.1;
            tr =
              Math.max(L.rx * 0.8, L.ry * 0.3, 34) * ly.scale * (1 + 0.08 * Math.sin(t * 1.6 + i));
          }
          if (reduce) {
            d.x = tx;
            d.y = ty;
            d.r = tr;
          } else {
            [d.x, d.vx] = damp(d.x, d.vx, tx, d.lag, dt);
            [d.y, d.vy] = damp(d.y, d.vy, ty, d.lag, dt);
            [d.r, d.vr] = damp(d.r, d.vr, tr, d.lag * 0.9, dt);
            if (
              Math.abs(tx - d.x) + Math.abs(ty - d.y) + Math.abs(tr - d.r) > 0.6 ||
              Math.abs(d.vx) > 0.3
            )
              busy = true;
          }
          const c = ly.circles[i];
          c.setAttribute('cx', d.x.toFixed(1));
          c.setAttribute('cy', d.y.toFixed(1));
          c.setAttribute('r', Math.max(0, d.r).toFixed(1));
        }),
      );
      if ((busy || L) && !reduce) raf = requestAnimationFrame(frame);
      else last = 0;
    };
    wake.current = () => {
      if (target.current >= 0 && !reduce) {
        const L = LETTERS[target.current];
        /* coming in from nothing: start the droplets together at the letter's centre */
        if (layers[1].st.every((d) => d.r < 0.5))
          layers.forEach((ly) =>
            ly.st.forEach((d) => {
              d.x = L.cx;
              d.y = L.cy;
              d.vx = d.vy = 0;
            }),
          );
      }
      if (reduce) {
        last = 0;
        frame(performance.now());
        return;
      }
      if (!raf) raf = requestAnimationFrame(frame);
    };
    return () => {
      ro.disconnect();
      cancelAnimationFrame(raf);
    };
  }, []);

  const enter = (i: number) => {
    target.current = i;
    wake.current();
  };
  const leave = () => {
    target.current = -1;
    wake.current();
  };
  const move = (e: React.PointerEvent) => {
    const sr = svg.current!.getBoundingClientRect();
    pointer.current = {
      x: VB.x + ((e.clientX - sr.left) / sr.width) * VB.w,
      y: VB.y + ((e.clientY - sr.top) / sr.height) * VB.h,
    };
    const r = box.current!.getBoundingClientRect();
    h.current!.style.transform = `translateY(${e.clientY - r.top}px)`;
    v.current!.style.transform = `translateX(${e.clientX - r.left}px)`;
  };

  return (
    <div
      ref={box}
      className="ft__giant"
      aria-hidden="true"
      onPointerMove={move}
      onPointerLeave={leave}
    >
      <i className="ft__x ft__x--tl" />
      <i className="ft__x ft__x--tr" />
      <i className="ft__x ft__x--bl" />
      <i className="ft__x ft__x--br" />
      <div className="ft__ruler ft__ruler--t" />
      <div className="ft__ruler ft__ruler--b" />
      <div className="ft__word" data-foot="giant">
        <svg
          ref={svg}
          className="ft__svg"
          viewBox={`${VB.x} ${VB.y} ${VB.w} ${VB.h}`}
          role="presentation"
        >
          <defs>
            <clipPath id="ft-wm-clip" clipRule="evenodd">
              {LETTERS.map((l, i) => (
                <path key={i} d={l.d} clipRule="evenodd" />
              ))}
            </clipPath>
            <filter
              id="ft-goo"
              filterUnits="userSpaceOnUse"
              x={VB.x}
              y={VB.y}
              width={VB.w}
              height={VB.h}
              colorInterpolationFilters="sRGB"
            >
              <feGaussianBlur in="SourceGraphic" stdDeviation="13" result="b" />
              <feColorMatrix
                in="b"
                mode="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8"
              />
            </filter>
          </defs>
          <g clipPath="url(#ft-wm-clip)" className="ft__fluid">
            <g ref={back} className="ft__fl ft__fl--b" filter="url(#ft-goo)">
              {Array.from({ length: DROPS }, (_, i) => (
                <circle key={i} r="0" />
              ))}
            </g>
            <g ref={front} className="ft__fl ft__fl--f" filter="url(#ft-goo)">
              {Array.from({ length: DROPS }, (_, i) => (
                <circle key={i} r="0" />
              ))}
            </g>
          </g>
          {LETTERS.map((l, i) => (
            <g key={i} className="ft__l" onPointerEnter={() => enter(i)}>
              <rect
                className="ft__hit"
                x={l.x0 - 12}
                y={VB.y}
                width={l.x1 - l.x0 + 24}
                height={VB.h}
              />
              <path className="ft__o" d={l.d} />
              <g className="ft__pts">
                {l.h.map((q, j) => (
                  <line key={j} x1={q[0]} y1={q[1]} x2={q[2]} y2={q[3]} />
                ))}
                {l.h.map((q, j) => (
                  <g key={j} transform={`translate(${q[2]} ${q[3]})`}>
                    <circle r="3.5" />
                  </g>
                ))}
                {l.pts.map((p, j) => (
                  <g key={j} transform={`translate(${p[0]} ${p[1]})`}>
                    <rect x="-3.5" y="-3.5" width="7" height="7" />
                  </g>
                ))}
              </g>
            </g>
          ))}
        </svg>
      </div>
      <span ref={h} className="ft__lead ft__lead--h" />
      <span ref={v} className="ft__lead ft__lead--v" />
      <span className="ft__sq" />
    </div>
  );
}
