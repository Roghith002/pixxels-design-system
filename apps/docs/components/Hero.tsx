'use client';
import { useState } from 'react';
import { Btn } from './ui';
const TYPES = ['filled', 'tonal', 'outline', 'text'] as const;
export default function Hero() {
  const [type, setType] = useState<(typeof TYPES)[number]>('filled');
  return (
    <section className="hero">
      <div className="hero-decor" aria-hidden />
      <nav className="hero-nav">
        <a href="#" className="logo">
          Pixxels
          <span className="logo-dot" />
        </a>
        <div className="hero-links">
          {['Getting started', 'Foundations', 'Components', 'Examples'].map((l) => (
            <a key={l} href="#" className="t-label-l">
              {l}
            </a>
          ))}
        </div>
        <div className="hero-right">
          <button className="hero-search t-body-s" aria-label="Search">
            <span>Search</span>
            <kbd>⌘K</kbd>
          </button>
          <a className="t-label-l" href="https://github.com/Roghith002/pixxels-design-system">
            GitHub ↗
          </a>
        </div>
      </nav>
      <div className="hero-grid">
        <div className="hero-content">
          <span className="status-chip t-label-l">
            <i />
            Open design system · v0.x
          </span>
          <h1 className="t-display-l">
            <span>Figma.</span>
            <span>Code.</span>
            <span>One system.</span>
          </h1>
          <p className="t-lede">
            Same tokens. Same components. Pixxels keeps your design and your code identical, and it
            is free to use and modify.
          </p>
          <div className="hero-ctas">
            <Btn size="lg" onDark href="#path">
              Get started <span aria-hidden>→</span>
            </Btn>
            <Btn size="lg" variant="text" className="hero-sec" href="#components">
              Browse components
            </Btn>
          </div>
        </div>
        <div className="hero-mock" aria-hidden>
          <div className="win win-figma">
            <div className="win-bar">
              <i />
              <i />
              <i />
              <span className="t-label-m">Pixxels / Button · Variants</span>
            </div>
            <div className="fig-body">
              <div className="fig-layers">
                <span className="t-eyebrow">Layers</span>
                {['Button', 'Type', 'Size', 'State', 'Label'].map((l) => (
                  <div key={l} className="fig-layer t-label-m">
                    <b />
                    {l}
                  </div>
                ))}
              </div>
              <div className="fig-canvas">
                <span className="t-eyebrow">Button · 4 types</span>
                <div className="fig-card">
                  <div className="fig-row">
                    <Btn variant="filled" size="md" tabIndex={-1}>
                      Filled
                    </Btn>
                    <Btn variant="tonal" tabIndex={-1}>
                      Tonal
                    </Btn>
                  </div>
                  <div className="fig-row">
                    <Btn variant="outline" tabIndex={-1}>
                      Outline
                    </Btn>
                    <Btn variant="text" tabIndex={-1}>
                      Text
                    </Btn>
                  </div>
                  <div className="fig-row">
                    <Btn variant={type} state="hover" tabIndex={-1}>
                      Hover
                    </Btn>
                    <span className="t-eyebrow">← hover</span>
                  </div>
                </div>
              </div>
              <div className="fig-props">
                <span className="t-eyebrow">Properties</span>
                <label className="fig-prop t-label-m">
                  Type
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value as typeof type)}
                    tabIndex={-1}
                  >
                    {TYPES.map((t) => (
                      <option key={t}>{t}</option>
                    ))}
                  </select>
                </label>
                <label className="fig-prop t-label-m">
                  Size<span className="fig-fake t-label-m">md</span>
                </label>
                <label className="fig-prop t-label-m">
                  State<span className="fig-fake t-label-m">default</span>
                </label>
                <div className="fig-fill t-label-m">
                  <i />
                  color/primary
                </div>
              </div>
            </div>
          </div>
          <div className="win win-code">
            <div className="win-bar">
              <i />
              <i />
              <i />
              <span className="t-eyebrow">Button.tsx</span>
            </div>
            <pre className="code">
              <code>{`import { Button } from '@pixxels/react'

export const Cta = () => (
  <Button variant="${type}" size="md">
    Get started
  </Button>
)`}</code>
            </pre>
          </div>
          <div className="float float-sync t-label-l">
            <i />
            Figma = Code · in sync
          </div>
          <div className="float float-token">
            <span className="t-eyebrow">Token</span>
            <div className="tok-row">
              {['100', '200', '300', '500', '700'].map((s) => (
                <b key={s} style={{ background: `var(--px-primary-${s})` }} />
              ))}
            </div>
            <span className="t-label-m">color/primary #7A3EED</span>
          </div>
        </div>
      </div>
      <div className="ticker" aria-label="Key numbers">
        <div className="ticker-track">
          {[0, 1].map((k) => (
            <div key={k} className="ticker-set" aria-hidden={k === 1}>
              {[
                '297 tokens',
                '42 components',
                '112 icons',
                'Figma = Code',
                'Free to use and modify',
              ].map((t) => (
                <span key={t} className="t-eyebrow">
                  {t} <em>◆</em>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
