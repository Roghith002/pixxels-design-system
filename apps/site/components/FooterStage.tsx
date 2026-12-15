'use client';
import { useEffect, useRef, useState } from 'react';

/* Isometric plate geometry (SVG units). All three plates share it; each one is moved up or down. */
const TX = 450,
  TY = 150,
  U = [208, 120],
  V = [-208, 120],
  TH = 14;
const P = (a: number, b: number): [number, number] => [
  TX + U[0] * a + V[0] * b,
  TY + U[1] * a + V[1] * b,
];
const pts = (list: [number, number][]) => list.map((p) => p.join(',')).join(' ');
const FACE = pts([P(0, 0), P(1, 0), P(1, 1), P(0, 1)]);
const side = (a: [number, number], b: [number, number]) =>
  pts([a, b, [b[0], b[1] + TH], [a[0], a[1] + TH]]);
const SIDE_L = side(P(0, 1), P(1, 1));
const SIDE_R = side(P(1, 0), P(1, 1));
const line = (a: number, b: number, a2: number, b2: number) => `M${P(a, b)}L${P(a2, b2)}`;
const quad = (a0: number, b0: number, a1: number, b1: number) =>
  pts([P(a0, b0), P(a1, b0), P(a1, b1), P(a0, b1)]);

const LAYERS = [
  { name: 'Figma', note: 'The design file', tone: '100', side: '300' },
  { name: 'Tokens', note: '297 values, shared by both', tone: '200', side: '500' },
  { name: 'Code', note: 'React components', tone: '300', side: '700' },
] as const;

function Details({ i }: { i: number }) {
  if (i === 0) {
    const c = P(0.5, 0.5);
    return (
      <g>
        <polygon points={quad(0.26, 0.26, 0.74, 0.74)} className="fs3__ln" />
        {[P(0.26, 0.26), P(0.74, 0.26), P(0.74, 0.74), P(0.26, 0.74)].map((p, k) => (
          <circle key={k} cx={p[0]} cy={p[1]} r="5.5" className="fs3__hd" />
        ))}
        <path
          className="fs3__cur"
          transform={`translate(${c[0] - 12},${c[1] - 16})`}
          d="M0 0 L28 11 Q31 12.5 28 14 L18 17 L14 27 Q12.5 30 11 27 Z"
        />
      </g>
    );
  }
  if (i === 1) {
    return (
      <g>
        {['100', '300', '500', '700', '900'].map((n, k) => (
          <polygon
            key={n}
            points={quad(0.1 + k * 0.17, 0.4, 0.1 + k * 0.17 + 0.13, 0.6)}
            className="fs3__sw"
            style={{ ['--c' as string]: `var(--px-color-primary-${n})` }}
          />
        ))}
      </g>
    );
  }
  const rows: [number, number, number][] = [
    [0.18, 0.5, 0.26],
    [0.28, 0.4, 0.4],
    [0.28, 0.58, 0.52],
    [0.18, 0.3, 0.64],
    [0.28, 0.46, 0.76],
  ];
  return (
    <g className="fs3__code">
      {rows.map(([a0, len, b], k) => (
        <path key={k} d={line(a0, b, a0 + len, b)} />
      ))}
    </g>
  );
}

/** Closing drawing: one block made of three layers. Scroll builds it, hover lifts a layer, click pulls it apart. */
export default function FooterStage() {
  const root = useRef<HTMLDivElement>(null);
  const lh = useRef<HTMLSpanElement>(null);
  const lv = useRef<HTMLSpanElement>(null);
  const [hov, setHov] = useState<number | null>(null);
  const [burst, setBurst] = useState(false);

  useEffect(() => {
    const el = root.current!;
    const clamp = (n: number) => Math.max(0, Math.min(1, n));
    const set = (d: number, g: number, f: number, a: number) => {
      el.style.setProperty('--d', String(d));
      el.style.setProperty('--g', String(g));
      el.style.setProperty('--lab', String(Math.max(0, Math.min(1, (g - 18) / 60))));
      el.style.setProperty('--f', String(f));
      el.style.setProperty('--a', String(a));
    };
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      set(1, 18, 1, 1);
      return;
    }
    let raf = 0;
    const tick = () => {
      raf = 0;
      const vh = window.innerHeight;
      const p = clamp((vh * 0.95 - el.getBoundingClientRect().top) / (vh * 0.7));
      const close = clamp((p - 0.3) / 0.45);
      set(
        clamp(p / 0.25),
        112 - 94 * (1 - Math.pow(1 - close, 3)),
        clamp((p - 0.55) / 0.3),
        clamp((p - 0.8) / 0.2),
      );
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    tick();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const r = root.current!.getBoundingClientRect();
    lh.current!.style.transform = `translateY(${e.clientY - r.top}px)`;
    lv.current!.style.transform = `translateX(${e.clientX - r.left}px)`;
  };

  return (
    <div
      className={`fs3${burst ? ' is-burst' : ''}${hov !== null ? ' has-hov' : ''}`}
      ref={root}
      onPointerMove={onMove}
    >
      <button
        type="button"
        className="fs3__btn"
        aria-pressed={burst}
        onClick={() => setBurst((b) => !b)}
        aria-label="Pull the three layers apart. Figma design file, tokens, and React code."
      >
        <svg viewBox="0 0 900 540" className="fs3__svg" aria-hidden="true">
          <ellipse cx="450" cy="400" rx="240" ry="70" className="fs3__gr" />
          <path className="fs3__gr" d="M0 150H900M0 270H900M450 0V540" />
          {[2, 1, 0].map((i) => {
            const L = LAYERS[i];
            return (
              <g
                key={i}
                className={`fs3__L fs3__L--${i}`}
                onPointerEnter={() => setHov(i)}
                onPointerLeave={() => setHov(null)}
              >
                <g className={`fs3__in${hov === i ? ' is-hov' : ''}`}>
                  <polygon
                    points={SIDE_L}
                    className="fs3__side"
                    style={{ ['--s' as string]: `var(--px-color-primary-${L.side})` }}
                  />
                  <polygon
                    points={SIDE_R}
                    className="fs3__side fs3__side--r"
                    style={{ ['--s' as string]: `var(--px-color-primary-${L.side})` }}
                  />
                  <polygon points={FACE} className="fs3__face" />
                  <polygon
                    points={FACE}
                    className="fs3__tint"
                    style={{ ['--c' as string]: `var(--px-color-primary-${L.tone})` }}
                  />
                  <polygon points={FACE} className="fs3__edge" />
                  <Details i={i} />
                  <g className="fs3__lab">
                    <path
                      className="fs3__lead"
                      d={`M${P(1, 0)[0] + 10},${P(1, 0)[1]}H${P(1, 0)[0] + 70}`}
                    />
                    <text x={P(1, 0)[0] + 80} y={P(1, 0)[1] - 2} className="fs3__name">
                      {L.name}
                    </text>
                    <text x={P(1, 0)[0] + 80} y={P(1, 0)[1] + 18} className="fs3__note">
                      {L.note}
                    </text>
                  </g>
                  {i === 0 && (
                    <>
                      <circle cx={P(0, 0)[0]} cy={P(0, 0)[1]} r="8" className="fs3__dot" />
                      <rect
                        x={P(0, 1)[0] - 5}
                        y={P(0, 1)[1] - 5}
                        width="10"
                        height="10"
                        className="fs3__sq"
                      />
                    </>
                  )}
                </g>
              </g>
            );
          })}
        </svg>
      </button>
      <ul className="fs3__list">
        {LAYERS.map((L) => (
          <li key={L.name}>
            <b>{L.name}</b> {L.note}
          </li>
        ))}
      </ul>
      <p className="fs3__hint" aria-hidden="true">
        {burst ? 'Click to put it back together' : 'Hover a layer. Click to pull it apart.'}
      </p>
      <span ref={lh} className="ft__lead ft__lead--h" aria-hidden="true" />
      <span ref={lv} className="ft__lead ft__lead--v" aria-hidden="true" />
    </div>
  );
}
