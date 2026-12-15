'use client';
import { useRef, useState } from 'react';
import { Btn, Decor, Eyebrow } from './ui';
const ITEMS = [
  { n: 'Avatar', m: '3 sizes · 4 states', p: <span className="av big t-title-l">AT</span> },
  {
    n: 'Tabs',
    m: 'Roving focus',
    p: (
      <div className="mini-tabs col">
        {['Overview', 'Usage', 'Code'].map((x, i) => (
          <span key={x} className={`t-label-m-e ${i === 0 ? 'on' : ''}`}>
            {x}
          </span>
        ))}
      </div>
    ),
  },
  {
    n: 'AvatarGroup',
    m: 'Max + overflow',
    p: (
      <div className="avgroup">
        {['AT', 'BK', 'CM', '+3'].map((x, i) => (
          <span key={x} className={`av t-label-m-e ${i === 3 ? 'pri' : ''}`}>
            {x}
          </span>
        ))}
      </div>
    ),
  },
  {
    n: 'Button',
    m: '4 types · 3 sizes',
    p: (
      <div className="stack">
        <Btn>Filled</Btn>
        <Btn variant="tonal">Tonal</Btn>
        <Btn variant="outline">Outline</Btn>
      </div>
    ),
  },
  {
    n: 'Search Field',
    m: '5 states',
    p: (
      <span className="mini-search t-body-s muted">
        Search<b>/</b>
      </span>
    ),
  },
  {
    n: 'Badge',
    m: '4 tones',
    p: (
      <div className="stack">
        <span className="pill pri t-label-m-e">New</span>
        <span className="pill ok t-label-m-e">Stable</span>
        <span className="pill warn t-label-m-e">Beta</span>
      </div>
    ),
  },
  {
    n: 'Chip',
    m: 'Selectable',
    p: (
      <div className="stack">
        <span className="chip on t-label-m">Design</span>
        <span className="chip t-label-m">Code</span>
        <span className="chip t-label-m">Tokens</span>
      </div>
    ),
  },
];
export default function Arc() {
  const [i, setI] = useState(3);
  const drag = useRef<number | null>(null);
  const go = (d: number) => setI((v) => Math.max(0, Math.min(ITEMS.length - 1, v + d)));
  return (
    <section className="section bg-white">
      <div className="giant-num" aria-hidden>
        42
      </div>
      <Decor kind="rings" />
      <div className="wrap">
        <div className="arc-head">
          <header className="section-header" style={{ marginBottom: 0 }}>
            <Eyebrow>05 — Try them</Eyebrow>
            <h2 className="t-display-m">
              Spin through
              <br />
              42 components.
            </h2>
            <p className="t-lede">
              Drag, flick or use the arrows. Every component ships with states, props and keyboard
              support.
            </p>
          </header>
          <Btn variant="outline" href="#">
            All components
          </Btn>
        </div>
        <div
          className="arc-stage"
          onKeyDown={(e) => {
            if (e.key === 'ArrowLeft') go(-1);
            if (e.key === 'ArrowRight') go(1);
          }}
          tabIndex={0}
          role="group"
          aria-label="Component carousel"
          onPointerDown={(e) => {
            drag.current = e.clientX;
          }}
          onPointerUp={(e) => {
            if (drag.current !== null) {
              const dx = e.clientX - drag.current;
              if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
              drag.current = null;
            }
          }}
        >
          {['tl', 'tr', 'bl', 'br'].map((c) => (
            <i key={c} className={`bracket ${c}`} />
          ))}
          <div className="arc-track">
            {ITEMS.map((it, k) => {
              const d = k - i;
              const ad = Math.abs(d);
              return (
                <article
                  key={it.n}
                  className="arc-card card"
                  onClick={() => setI(k)}
                  aria-hidden={ad > 0 && false}
                  style={{
                    transform: `translateX(${d * 270}px) scale(${1 - Math.min(ad, 3) * 0.14}) translateY(${Math.min(ad, 3) * 18}px)`,
                    zIndex: 20 - ad,
                    opacity: ad > 3 ? 0 : 1 - ad * 0.12,
                    filter: ad ? 'saturate(.9)' : 'none',
                  }}
                >
                  <div className="arc-preview">{it.p}</div>
                  <div>
                    <div className="arc-title">
                      <h3 className="t-title-l">{it.n}</h3>
                      <span className="pill ok t-label-m-e" style={{ fontSize: 10 }}>
                        Stable
                      </span>
                    </div>
                    <span className="t-eyebrow muted">{it.m}</span>
                  </div>
                </article>
              );
            })}
          </div>
          <button
            className="arrow-btn l"
            aria-label="Previous"
            onClick={() => go(-1)}
            disabled={i === 0}
          >
            ←
          </button>
          <button
            className="arrow-btn r"
            aria-label="Next"
            onClick={() => go(1)}
            disabled={i === ITEMS.length - 1}
          >
            →
          </button>
          <div className="arc-hud">
            <Eyebrow>Components</Eyebrow>
            <Eyebrow>{String(i + 1).padStart(2, '0')} / 42</Eyebrow>
            <Eyebrow>Stable</Eyebrow>
            <Eyebrow>Drag or use arrows</Eyebrow>
          </div>
        </div>
      </div>
    </section>
  );
}
