'use client';
import { useEffect, useRef, useState } from 'react';
import { Button, Checkbox, IconButton, Radio, RadioGroup, TextField } from './ui';
import { ArrowUpRight, Check, Copy, GithubLogo, UserPlus, X } from './icons';
import { GITHUB } from '@/lib/base';

/* Three columns in the page's spec-sheet style: what you get, how to start, and it working. */
const CLONE = `git clone ${GITHUB}.git`;
const INSTALL = 'npm install @pixxels/react @pixxels/tokens';

function CopyLine({ text, label, tag }: { text: string; label: string; tag: string }) {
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
    <div className="cmd">
      <span className="cmd__tag">{tag}</span>
      <code>{text.replace(/(?<!\/)\/(?!\/)/g, '\u200b/')}</code>
      <button
        type="button"
        className={`cmd__copy${done ? ' is-done' : ''}`}
        onClick={copy}
        aria-label={`Copy ${label}`}
      >
        {done ? <Check size={16} weight="bold" /> : <Copy size={16} />}
        <span>{done ? 'Copied' : 'Copy'}</span>
      </button>
      <span className="sl__sr" role="status">
        {done ? `${label} copied` : ''}
      </span>
    </div>
  );
}

/* A small invite dialog on top of a dimmed app, built from the real components. */
function InviteDialog() {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('editor');
  const [sent, setSent] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  const valid = /^\S+@\S+\.\S+$/.test(email);
  const send = () => {
    if (!valid || sent) return;
    setSent(true);
    timer.current = setTimeout(() => {
      setSent(false);
      setEmail('');
    }, 2200);
  };
  return (
    <div className="md">
      <div className="md__app" aria-hidden="true" inert>
        <div className="md__side">
          <i />
          <i />
          <i />
          <i />
        </div>
        <div className="md__main">
          <div className="md__bar">
            <b />
            <span />
          </div>
          <div className="md__cards">
            <i />
            <i />
            <i />
          </div>
          <div className="md__rows">
            {Array.from({ length: 6 }, (_, k) => (
              <div key={k}>
                <i />
                <b />
                <span />
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="md__scrim" aria-hidden="true" />
      <form
        className="md__dlg"
        role="dialog"
        aria-labelledby="md-t"
        onSubmit={(e) => {
          e.preventDefault();
          send();
        }}
      >
        <header className="md__head">
          <span className="md__tile" aria-hidden="true">
            <UserPlus size={22} />
          </span>
          <div>
            <h4 id="md-t">Invite people to your workspace</h4>
            <p>They will get an email with a link to join.</p>
          </div>
          <IconButton variant="text" size="md" icon={X} label="Close" type="button" />
        </header>
        <div className="md__body">
          <TextField
            label="Email address"
            placeholder="name@company.com"
            value={email}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
          />
          <RadioGroup label="Role" value={role} onChange={setRole} name="invite-role">
            <Radio value="viewer" label="Viewer" />
            <Radio value="editor" label="Editor" />
            <Radio value="admin" label="Admin" />
          </RadioGroup>
          <Checkbox label="Send a welcome email" defaultChecked />
        </div>
        <footer className="md__foot">
          <Button variant="outline" size="md" type="button">
            Cancel
          </Button>
          <Button variant="filled" size="md" type="submit" disabled={!valid && !sent}>
            {sent ? 'Invite sent' : 'Send invite'}
          </Button>
        </footer>
      </form>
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
            <div className="bf__cmds">
              <CopyLine text={INSTALL} label="the install command" tag="npm" />
              <CopyLine text={CLONE} label="the clone command" tag="Clone" />
            </div>
            <a className="gh" href={GITHUB} target="_blank" rel="noreferrer">
              <GithubLogo size={20} weight="fill" aria-hidden="true" />
              View on GitHub
              <ArrowUpRight size={16} weight="bold" aria-hidden="true" />
              <span className="sl__sr"> (opens in a new tab)</span>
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
            <InviteDialog />
          </div>
        </section>
      </div>
      <p className="bf__cap bd__rev">These are the real components. Try them.</p>
    </section>
  );
}
