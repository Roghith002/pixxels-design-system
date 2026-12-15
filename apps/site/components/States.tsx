'use client';
import { useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/base';
import { Button, Checkbox, TextArea, TextField, Toggle } from './ui';

/* Live states: each control is the real library component. The label follows what the browser reports
   (pointer, focus, press, typing), so it is never faked. Hover and focus on the phone table are pinned
   with data-pin, using the library's own rules (see app/pinned-states.css). */

type Key = 'email' | 'check' | 'toggle' | 'create';
const LEGEND: { n: string; note: string }[] = [
  { n: 'Default', note: 'At rest. Nothing is touching it.' },
  { n: 'Hover', note: 'The pointer is over it.' },
  { n: 'Focus', note: 'Reached with the keyboard. A ring marks the spot.' },
  { n: 'Pressed', note: 'Held down, mid-click.' },
  { n: 'Typing', note: 'Text is being entered.' },
  { n: 'Typed', note: 'A value is in and the field is at rest.' },
  { n: 'Error', note: 'The value needs attention.' },
  { n: 'Disabled', note: 'Not available yet. It ignores input.' },
];
const PIN: Record<string, string> = {
  Hover: 'hover',
  Focus: 'focus',
  Typing: 'focus',
  Pressed: 'pressed',
};
const initial = (): Record<Key, string> => ({
  email: 'Default',
  check: 'Default',
  toggle: 'Default',
  create: 'Default',
});
const wait = (ms: number) => new Promise<void>((r) => setTimeout(r, ms));
const EMAIL = 'asha@company.com';
const validEmail = (v: string) => /^\S+@\S+\.\S+$/.test(v);

/* A sign-up form that behaves like the real thing: the button stays disabled until the email is valid and the terms are accepted. */
const TARGET: Record<Key, string> = {
  email: '[class*="Field-module__box"]',
  check: 'input',
  toggle: 'input',
  create: 'button',
};

function StatesLive() {
  const stage = useRef<HTMLDivElement>(null);
  const refs = useRef<Record<Key, HTMLDivElement | null>>({
    email: null,
    check: null,
    toggle: null,
    create: null,
  });
  const curEl = useRef<HTMLDivElement>(null);
  const pos = useRef<{ x: number; y: number } | null>(null);
  const side = useRef(1);
  const run = useRef(0);
  const pulseN = useRef(0);
  const [st, setSt] = useState(initial);
  const [now, setNow] = useState<{ key: Key | null; state: string }>({
    key: null,
    state: 'Default',
  });
  const [text, setText] = useState('');
  const [agree, setAgree] = useState(false);
  const [news, setNews] = useState(false);
  const [live, setLive] = useState(false);
  const [showCur, setShowCur] = useState(false);
  const [down, setDown] = useState(false);
  const [pulse, setPulse] = useState<{ n: number; x: number; y: number } | null>(null);
  const [keyHint, setKeyHint] = useState(false);
  const [tag, setTag] = useState<{ x: number; y: number } | null>(null);
  const [inView, setInView] = useState(false);
  const [panel, setPanel] = useState(false);
  const reduce =
    typeof window !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const blocked = !agree || !validEmail(text);

  const put = (key: Key, state: string) => {
    setSt((o) => ({ ...o, [key]: state }));
    setNow({ key, state });
  };
  /* Where the pointer should land (the real input, switch or button) and where the tag sits (beside the whole control). */
  const where = (key: Key, dx = 0.5, dy = 0.5) => {
    const wrap = refs.current[key];
    const sg = stage.current;
    if (!wrap || !sg) return null;
    const inner = (wrap.querySelector(TARGET[key]) as HTMLElement | null) ?? wrap;
    const r = inner.getBoundingClientRect();
    const w = wrap.getBoundingClientRect();
    const g = sg.getBoundingClientRect();
    return {
      x: r.left - g.left + r.width * dx,
      y: r.top - g.top + r.height * dy,
      rx: w.right - g.left,
      cy: w.top - g.top + w.height / 2,
    };
  };
  useEffect(() => {
    if (!now.key || now.state === 'Default') {
      setTag(null);
      return;
    }
    const w = where(now.key);
    if (w) setTag({ x: w.rx + 14, y: w.cy }); // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [now]);

  /* The drawn pointer glides along a gentle curve with ease-in-out, and only ever moves with transform. */
  const place = (x: number, y: number) => {
    pos.current = { x, y };
    if (curEl.current) curEl.current.style.transform = `translate(${x}px, ${y}px)`;
  };
  const glide = (key: Key, dx: number, dy: number, ok: () => boolean) =>
    new Promise<void>((res) => {
      const t = where(key, dx, dy);
      if (!t) {
        res();
        return;
      }
      const from = pos.current ?? { x: t.x + 160, y: t.y + 120 };
      const dist = Math.hypot(t.x - from.x, t.y - from.y);
      const dur = Math.min(1300, 450 + dist * 1.3);
      const nx = -(t.y - from.y) / (dist || 1);
      const ny = (t.x - from.x) / (dist || 1);
      side.current *= -1;
      const bend = Math.min(70, dist * 0.14) * side.current;
      const cx = (from.x + t.x) / 2 + nx * bend;
      const cy = (from.y + t.y) / 2 + ny * bend;
      const t0 = performance.now();
      const step = (tn: number) => {
        if (!ok()) {
          res();
          return;
        }
        const k = Math.min(1, (tn - t0) / dur);
        const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
        const a = (1 - e) * (1 - e);
        const b = 2 * (1 - e) * e;
        const c = e * e;
        place(a * from.x + b * cx + c * t.x, a * from.y + b * cy + c * t.y);
        if (k < 1) requestAnimationFrame(step);
        else res();
      };
      requestAnimationFrame(step);
    });
  const tap = async (hold = 160) => {
    if (!pos.current) return;
    setPulse({ n: ++pulseN.current, x: pos.current.x, y: pos.current.y });
    setDown(true);
    await wait(hold);
    setDown(false);
  };

  useEffect(() => {
    const el = stage.current;
    if (!el || !('IntersectionObserver' in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver((es) => setInView(es.some((e) => e.isIntersecting)), {
      threshold: 0.35,
    });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (live || !inView || reduce) return;
    const my = ++run.current;
    const ok = () => run.current === my;
    (async () => {
      if (!pos.current) {
        const sg = stage.current;
        if (sg) place(sg.clientWidth * 0.8, sg.clientHeight * 0.82);
      }
      setShowCur(true);
      while (ok()) {
        setSt(initial());
        setText('');
        setAgree(false);
        setNews(false);
        setNow({ key: null, state: 'Default' });
        // the button starts disabled
        await glide('create', 0.55, 0.5, ok);
        if (!ok()) return;
        put('create', 'Disabled');
        await wait(1500);
        if (!ok()) return;
        // the email: click in, type, leave with an incomplete address
        put('create', 'Default');
        await glide('email', 0.25, 0.5, ok);
        if (!ok()) return;
        await tap();
        put('email', 'Focus');
        await wait(800);
        if (!ok()) return;
        for (let i = 1; i <= EMAIL.length - 4; i++) {
          setText(EMAIL.slice(0, i));
          put('email', 'Typing');
          await wait(75);
          if (!ok()) return;
        }
        await wait(600);
        if (!ok()) return;
        put('email', 'Error');
        await glide('check', 0.5, 0.5, ok);
        if (!ok()) return;
        await wait(1200);
        if (!ok()) return;
        // go back and fix it
        await glide('email', 0.8, 0.5, ok);
        if (!ok()) return;
        await tap();
        put('email', 'Typing');
        await wait(300);
        if (!ok()) return;
        for (let i = EMAIL.length - 3; i <= EMAIL.length; i++) {
          setText(EMAIL.slice(0, i));
          await wait(110);
          if (!ok()) return;
        }
        await wait(500);
        if (!ok()) return;
        put('email', 'Typed');
        await glide('check', 0.5, 0.5, ok);
        if (!ok()) return;
        // terms and updates
        put('check', 'Hover');
        await wait(900);
        if (!ok()) return;
        await tap();
        setAgree(true);
        await wait(800);
        if (!ok()) return;
        put('check', 'Default');
        await glide('toggle', 0.5, 0.5, ok);
        if (!ok()) return;
        put('toggle', 'Hover');
        await wait(900);
        if (!ok()) return;
        await tap();
        setNews(true);
        await wait(900);
        if (!ok()) return;
        // the button is now ready: hover, press
        put('toggle', 'Default');
        await glide('create', 0.55, 0.5, ok);
        if (!ok()) return;
        put('create', 'Hover');
        await wait(1000);
        if (!ok()) return;
        put('create', 'Pressed');
        await tap(520);
        if (!ok()) return;
        put('create', 'Hover');
        await wait(600);
        if (!ok()) return;
        // the keyboard: the pointer steps aside and Tab lands on the button
        put('create', 'Default');
        setShowCur(false);
        await wait(500);
        if (!ok()) return;
        setKeyHint(true);
        await wait(700);
        if (!ok()) return;
        put('create', 'Focus');
        await wait(1500);
        if (!ok()) return;
        setKeyHint(false);
        put('create', 'Default');
        setShowCur(true);
        await wait(600);
        if (!ok()) return;
      }
    })();
    return () => {
      run.current++;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, inView, reduce]);

  // Real mouse takes over; the drawn cursor steps aside.
  const takeOver = (e: React.PointerEvent) => {
    if (live || e.pointerType !== 'mouse') return;
    run.current++;
    setLive(true);
    setShowCur(false);
    setKeyHint(false);
    setDown(false);
    setSt(initial());
    setText('');
    setAgree(false);
    setNews(false);
    setNow({ key: null, state: 'Default' });
  };
  const resume = () => {
    setLive(false);
  };

  const bind = (key: Key) =>
    live
      ? {
          onPointerEnter: () =>
            put(
              key,
              key === 'create' && blocked ? 'Disabled' : key === 'email' ? st.email : 'Hover',
            ),
          onPointerLeave: () => {
            if (key !== 'email') put(key, 'Default');
          },
          onPointerDown: () => {
            if (key === 'create' && !blocked) put('create', 'Pressed');
          },
          onPointerUp: () => {
            if (key === 'create' && !blocked) put('create', 'Hover');
          },
          onFocus: (e: React.FocusEvent) => {
            if (key === 'email') put('email', text ? 'Typing' : 'Focus');
            else if ((e.target as HTMLElement).matches(':focus-visible')) put(key, 'Focus');
          },
          onBlur: () => {
            if (key === 'email')
              put('email', text ? (validEmail(text) ? 'Typed' : 'Error') : 'Default');
            else put(key, 'Default');
          },
        }
      : {};

  const pin = (key: Key) => (live ? undefined : PIN[st[key]]);
  const emailState = st.email;
  const cur_ = now.state;
  const note = LEGEND.find((l) => l.n === cur_)?.note ?? '';

  return (
    <div className={`sd${panel ? ' sd--open' : ''}`}>
      <div
        className="sd__stage"
        data-notrail
        ref={stage}
        onPointerMove={takeOver}
        onPointerLeave={() => {
          if (live) setTimeout(resume, 1800);
        }}
      >
        <i className="st__x st__x--tl" style={{ opacity: 1 }} />
        <i className="st__x st__x--tr" style={{ opacity: 1 }} />
        <i className="st__x st__x--bl" style={{ opacity: 1 }} />
        <i className="st__x st__x--br" style={{ opacity: 1 }} />
        <form className="sd__form" onSubmit={(e) => e.preventDefault()} aria-label="Sign up form">
          <div className="sd__head">
            <img src={asset('/brand/logomark.png')} alt="" width={40} height={40} />
            <div>
              <h3>Create your account</h3>
              <p>Start with the Pixxels library.</p>
            </div>
          </div>
          <div
            ref={(el) => {
              refs.current.email = el;
            }}
            data-pin={pin('email')}
            {...bind('email')}
          >
            <TextField
              label="Email"
              placeholder="name@company.com"
              value={text}
              error={emailState === 'Error'}
              supportingText={emailState === 'Error' ? 'Enter a valid email address.' : undefined}
              onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                setText(e.target.value);
                if (live) put('email', 'Typing');
              }}
              readOnly={!live}
            />
          </div>
          <div className="sd__rows">
            <div
              ref={(el) => {
                refs.current.check = el;
              }}
              data-pin={pin('check')}
              {...bind('check')}
              className="sd__it"
            >
              <Checkbox
                label="I agree to the terms"
                checked={agree}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  if (live) setAgree(e.target.checked);
                }}
              />
            </div>
            <div
              ref={(el) => {
                refs.current.toggle = el;
              }}
              data-pin={pin('toggle')}
              {...bind('toggle')}
              className="sd__it sd__it--between"
            >
              <span className="sd__lbl">Send me product updates</span>
              <Toggle
                aria-label="Send me product updates"
                checked={news}
                onChange={(e: React.ChangeEvent<HTMLInputElement>) => {
                  if (live) setNews(e.target.checked);
                }}
              />
            </div>
          </div>
          <div
            ref={(el) => {
              refs.current.create = el;
            }}
            data-pin={pin('create')}
            {...bind('create')}
            className="sd__btn"
          >
            <Button variant="filled" size="lg" disabled={blocked}>
              Create account
            </Button>
          </div>
        </form>
        {tag && now.key && (
          <div
            className="sd__tag"
            style={{ transform: `translate(${tag.x}px, ${tag.y}px) translateY(-50%)` }}
            key={`${now.key}-${now.state}`}
          >
            {now.state}
          </div>
        )}
        {pulse && !live && (
          <span
            className="sd__pulse"
            key={pulse.n}
            style={{ transform: `translate(${pulse.x}px, ${pulse.y}px)` }}
            aria-hidden="true"
          >
            <i />
          </span>
        )}
        <div
          ref={curEl}
          className={`sd__cur${showCur && !live ? '' : ' is-hidden'}${down ? ' is-down' : ''}`}
          aria-hidden="true"
        >
          <svg width="22" height="26" viewBox="0 0 22 26">
            <path
              d="M2 2 L2 20 L7 15.5 L10.5 23 L13.5 21.6 L10 14.5 L17 14.5 Z"
              fill="#1a1a1a"
              stroke="#fff"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        {keyHint && !live && (
          <span className="sd__key" aria-hidden="true">
            Tab
          </span>
        )}
        <p className="sd__hint">
          {live
            ? 'You are in control. Move, tab and type.'
            : 'Move your mouse over the form to take over.'}
        </p>
      </div>
      <button
        type="button"
        className="sd__toggle"
        aria-expanded={panel}
        aria-controls="sd-side"
        onClick={() => setPanel((v) => !v)}
      >
        {panel ? 'Hide states' : 'Show states'}
      </button>
      <aside className="sd__side" id="sd-side" aria-hidden={!panel}>
        <div className="st__row">
          <span>Right now</span>
          <span className="sl__live" aria-hidden="true">
            {live ? 'Live' : 'Demo'}
          </span>
        </div>
        <div className="sd__now">
          <b>{cur_}</b>
          <span>{note}</span>
        </div>
        <ol className="sd__legend" aria-label="States">
          {LEGEND.map((l) => (
            <li
              key={l.n}
              className={l.n === cur_ ? 'is-on' : ''}
              aria-current={l.n === cur_ ? 'true' : undefined}
            >
              <span>{l.n}</span>
            </li>
          ))}
        </ol>
      </aside>
      <span className="sl__sr" aria-live="polite">
        {now.key ? `State: ${now.state}` : ''}
      </span>
    </div>
  );
}

/* Phone table: Button, Toggle and Checkbox only, states down the side. */
const PHONE_STATES = ['Default', 'Hover', 'Focus', 'Disabled'];
const PHONE_PIN: Record<string, string> = { Hover: 'hover', Focus: 'focus' };
function PhoneTable() {
  return (
    <div className="sg__scroll sp" role="region" aria-label="Button, toggle and checkbox states">
      <div
        className="sg__grid"
        role="table"
        aria-label="States"
        style={{ ['--cols' as string]: 3 } as React.CSSProperties}
      >
        <div className="sg__row sg__row--head" role="row">
          <span role="columnheader">State</span>
          <span role="columnheader">Button</span>
          <span role="columnheader">Toggle</span>
          <span role="columnheader">Checkbox</span>
        </div>
        {PHONE_STATES.map((s) => (
          <div className="sg__row" role="row" key={s}>
            <span className="sg__name" role="rowheader">
              <span>{s}</span>
            </span>
            <div role="cell" className="sg__cell">
              <div className="sg__demo" data-pin={PHONE_PIN[s]} inert>
                <Button variant="filled" size="sm" disabled={s === 'Disabled'}>
                  Create
                </Button>
              </div>
            </div>
            <div role="cell" className="sg__cell">
              <div className="sg__demo" data-pin={PHONE_PIN[s]} inert>
                <Toggle aria-label="Toggle" defaultChecked disabled={s === 'Disabled'} />
              </div>
            </div>
            <div role="cell" className="sg__cell">
              <div className="sg__demo" data-pin={PHONE_PIN[s]} inert>
                <Checkbox aria-label="Checkbox" defaultChecked disabled={s === 'Disabled'} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export function StatesSection() {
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
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          el.classList.add('is-in');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el.querySelector('.st__h') ?? el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="st sg" id="states" aria-labelledby="sg-h">
      <div className="st__head">
        <div>
          <span className="st__label">States</span>
          <h2 id="sg-h" className="st__h">
            Every state, drawn.
          </h2>
        </div>
        <p className="st__lede">
          <span className="sl__only-live">
            Watch the controls change state, then take over with your own mouse and keyboard.
          </span>
          <span className="sl__only-phone">
            Every state is designed for each control, so nothing is left to guess.
          </span>
        </p>
      </div>
      <StatesLive />
      <PhoneTable />
    </section>
  );
}
