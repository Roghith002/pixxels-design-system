'use client';
import { Button, useToast } from './ui';
import { GITHUB } from '@/lib/base';

function CopyBtn({ text }: { text: string }) {
  const { toast } = useToast();
  return (
    <Button
      variant="tonal"
      size="sm"
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          toast({ status: 'success', message: 'Copied to clipboard' });
        } catch {
          toast({
            status: 'error',
            message: 'Could not copy. Select the text and copy it by hand.',
          });
        }
      }}
    >
      Copy
    </Button>
  );
}
function Code({ name, code }: { name: string; code: string }) {
  return (
    <div className="codeblock">
      <div className="codeblock__head">
        <span>{name}</span>
        <CopyBtn text={code} />
      </div>
      <pre>
        <code>{code}</code>
      </pre>
    </div>
  );
}
const SAVE = `import { Button } from "@pixxels/react";
import "@pixxels/react/styles.css";

export function Save() {
  return <Button variant="filled">Save</Button>;
}`;
const TOKENS = `:root {
  --px-color-primary-500: #7A3EED;
  --px-radius-md: 12px;
}
.card {
  border-radius: var(--px-radius-md);
  color: var(--px-color-primary-500);
}`;

export function Builders() {
  const f = [
    ['React and TypeScript', 'Typed components you can read, search and extend.'],
    ['Tokens as CSS variables', 'Colour, type, spacing and radius are plain variables.'],
    ['Keyboard friendly', 'Every control can be reached and used without a mouse.'],
    ['Take only what you use', 'Import a single component without pulling in the rest.'],
  ];
  return (
    <section className="sec sec--p900" id="builders" aria-labelledby="b-h">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">07 · Built for builders</span>
          <h2 id="b-h">Made to be read, changed and shipped</h2>
          <p>Real code you can open, test and change. No black box.</p>
        </div>
        <div className="builders">
          <ul className="features">
            {f.map(([t, d]) => (
              <li key={t} data-reveal>
                <span className="tick" aria-hidden="true">
                  ✓
                </span>
                <div>
                  <h3>{t}</h3>
                  <p>{d}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="codes">
            <div data-reveal>
              <Code name="Save.tsx" code={SAVE} />
            </div>
            <div data-reveal>
              <Code name="tokens.css" code={TOKENS} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function WhatsNew() {
  const rel = [
    ['Sample release', 'New components land here with a plain-language note on what changed.'],
    ['Sample release', 'Fixes and small improvements are listed so nothing surprises you.'],
    ['Sample release', 'Breaking changes are called out first, with the steps to update.'],
    ['Sample release', 'Design and code changes ship together, so Figma and React stay in step.'],
  ];
  return (
    <section className="sec sec--n50" id="whats-new" aria-labelledby="wn-h">
      <div className="wrap" style={{ maxWidth: 900 }}>
        <div className="sec-head">
          <span className="eyebrow">08 · What’s new</span>
          <h2 id="wn-h">Follow what changes</h2>
          <p>
            Every release is written up in plain language. Entries below are sample text for the
            layout.
          </p>
        </div>
        <div className="timeline">
          {rel.map(([t, d], i) => (
            <div className="tl" key={i} data-reveal>
              <div className="tl__rail">
                <span className="tl__dot" />
                <span className="tl__line" />
              </div>
              <div>
                <h3>
                  {t} {rel.length - i}
                </h3>
                <p>{d}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GetStarted() {
  const steps = [
    ['Install', 'pnpm add @pixxels/react'],
    ['Import', 'import "@pixxels/react/styles.css";'],
    ['Build', '<Button>Save</Button>'],
  ];
  return (
    <section className="sec sec--n200" id="get-started" aria-labelledby="gs-h">
      <div className="wrap">
        <div className="sec-head">
          <span className="eyebrow">09 · Get started</span>
          <h2 id="gs-h">From zero to a working screen in three steps</h2>
          <p>Install, import, build. Nothing else to configure.</p>
        </div>
        <div className="route">
          <svg
            className="route__svg"
            viewBox="0 0 1000 40"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <path
              data-route
              d="M20 20 L980 20"
              stroke="#A87BF5"
              strokeWidth="3"
              strokeDasharray="8 8"
              fill="none"
            />
          </svg>
          <div className="steps">
            {steps.map(([t, c], i) => (
              <div className="step" key={t} data-reveal>
                <span className="step__node">{i + 1}</span>
                <h3>{t}</h3>
                <Code name={t.toLowerCase()} code={c} />
              </div>
            ))}
          </div>
        </div>
        <p style={{ marginTop: 32 }}>
          <a
            href={GITHUB}
            target="_blank"
            rel="noreferrer"
            style={{ fontWeight: 700, color: 'var(--px-color-primary-700)' }}
          >
            Read the source on GitHub →
          </a>
        </p>
      </div>
    </section>
  );
}

export function CTA() {
  const text = 'PIXXELS DESIGN SYSTEM · FREE TO USE · ';
  const n = text.length;
  return (
    <section className="sec sec--p100" id="cta" aria-labelledby="cta-h">
      <div className="wrap cta">
        <div className="cta__copy">
          <span className="eyebrow">Ready when you are</span>
          <h2 id="cta-h" data-words>
            Start with the same system in Figma and in code
          </h2>
          <p>Free to use and modify. Please do not resell it or claim it as your own.</p>
          <div className="hero__actions" data-pop>
            <Button variant="filled" size="lg" onClick={() => (location.hash = 'get-started')}>
              Get started
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => window.open(GITHUB, '_blank', 'noopener')}
            >
              View on GitHub
            </Button>
          </div>
        </div>
        <div className="badge-ring" aria-hidden="true">
          <div className="badge-ring__disc" />
          <div className="badge-ring__text">
            {text.split('').map((c, i) => (
              <span key={i} style={{ transform: `rotate(${(i / n) * 360}deg)` }}>
                {c}
              </span>
            ))}
          </div>
          <span className="badge-ring__arrow">↗</span>
        </div>
      </div>
    </section>
  );
}
