'use client';
import { useEffect, useRef, useState } from 'react';
import { Badge, Button, Checkbox, TextField, Toggle } from './ui';
import { GITHUB } from '@/lib/base';

/* Three columns in the page's spec-sheet style: what you get, how to start, and it working. */
const CLONE = `git clone ${GITHUB}.git`;

function CopyLine({ text, label }: { text: string; label: string }) {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(() => setDone(false), 1800);
    } catch {
      /* clipboard blocked: the text stays selectable */
    }
  };
  return (
    <div className="bp__use">
      <code>{text.replace(/(?<!\/)\/(?!\/)/g, '\u200b/')}</code>
      <button type="button" onClick={copy} aria-label={`Copy ${label}`}>
        {done ? 'Copied' : 'Copy'}
      </button>
      <span className="sl__sr" role="status">
        {done ? `${label} copied` : ''}
      </span>
    </div>
  );
}

export function BuildersSection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    )
      return;
    el.classList.add('is-armed');
    const num = el.querySelector<HTMLElement>('.bf__facts dt');
    const run = () => {
      if (!num) return;
      const to = Number(num.textContent),
        t0 = performance.now() + 1100;
      const tick = (now: number) => {
        const k = Math.min(1, Math.max(0, (now - t0) / 900));
        num.textContent = String(Math.round(to * (1 - Math.pow(1 - k, 3))));
        if (k < 1) requestAnimationFrame(tick);
      };
      num.textContent = '0';
      requestAnimationFrame(tick);
    };
    const io = new IntersectionObserver(
      (es) => {
        if (
          es.some((e) => e.isIntersecting || e.boundingClientRect.top < (e.rootBounds?.top ?? 0))
        ) {
          el.classList.add('is-in');
          run();
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    // The section is fully clipped until it plays, so watch a 1px marker just above it instead.
    const mark = document.createElement('div');
    mark.setAttribute('aria-hidden', 'true');
    mark.style.cssText = 'height:1px;margin-bottom:-1px;pointer-events:none';
    el.before(mark);
    io.observe(mark);
    return () => {
      io.disconnect();
      mark.remove();
    };
  }, []);

  return (
    <section ref={ref} className="bd" id="builders" aria-labelledby="bd-h">
      <div className="bd__head bd__rev">
        <div>
          <span className="bd__label">Builders</span>
          <h2 id="bd-h" className="bd__h">
            Take what you need.
          </h2>
        </div>
        <p className="bd__lede">
          Components and design tokens work on their own. Free to use and modify.
        </p>
      </div>

      <div className="bf bd__rev">
        <section className="bf__c" aria-labelledby="bf-1">
          <header className="bf__h">
            <h3 id="bf-1">What you get</h3>
            <span aria-hidden="true">[01]</span>
          </header>
          <dl className="bf__facts">
            <div>
              <dt>319</dt>
              <dd>design tokens as CSS variables</dd>
            </div>
            <div>
              <dt>React 18+</dt>
              <dd>with TypeScript types</dd>
            </div>
            <div>
              <dt>Components</dt>
              <dd>Button, TextField, Select, DatePicker, Table, Tabs, Toast, Drawer and more</dd>
            </div>
          </dl>
        </section>

        <section className="bf__c" aria-labelledby="bf-2">
          <header className="bf__h">
            <h3 id="bf-2">Start</h3>
            <span aria-hidden="true">[02]</span>
          </header>
          <div className="bf__start">
            <p>Install from npm, or start from the project on GitHub.</p>
            <CopyLine text={CLONE} label="the clone command" />
            <a className="bk__btn" href={GITHUB} target="_blank" rel="noreferrer">
              View on GitHub<span className="sl__sr"> (opens in a new tab)</span>
            </a>
          </div>
        </section>

        <section className="bf__c bf__c--live" aria-labelledby="bf-3">
          <header className="bf__h">
            <h3 id="bf-3">See it work</h3>
            <span aria-hidden="true">[03]</span>
          </header>
          <div className="bf__stage">
            <i className="bd__x bd__x--tl" />
            <i className="bd__x bd__x--tr" />
            <i className="bd__x bd__x--bl" />
            <i className="bd__x bd__x--br" />
            <div className="bw__card">
              <div className="bw__top">
                <h4>Invite a teammate</h4>
                <Badge type="success">Active</Badge>
              </div>
              <TextField
                label="Email"
                placeholder="name@company.com"
                supportingText="They will get an invite by email."
              />
              <div className="bw__row">
                <Checkbox label="Send invite" defaultChecked />
                <Toggle label="Admin" />
              </div>
              <div className="bw__btns">
                <Button variant="filled" size="lg">
                  Save
                </Button>
                <Button variant="outline" size="lg">
                  Cancel
                </Button>
              </div>
            </div>
          </div>
        </section>
      </div>
      <p className="bf__cap bd__rev">These are the real components. Try them.</p>
    </section>
  );
}
