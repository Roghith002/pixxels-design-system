import type { ReactNode } from 'react';
import CodeBlock from './CodeBlock';
import CopyButton from './CopyButton';
import { FIGMA_COMMUNITY_URL, GITHUB } from '@/lib/base';
import { STORYBOOK_URL, storyUrl } from '@/lib/storybook';

const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const text = (n: ReactNode): string =>
  typeof n === 'string' ? n : Array.isArray(n) ? n.map(text).join('') : '';

export const H2 = ({ children }: { children: ReactNode }) => (
  <h2 id={slug(text(children))}>{children}</h2>
);
export const H3 = ({ children }: { children: ReactNode }) => (
  <h3 id={slug(text(children))}>{children}</h3>
);

/** A live preview on the ruled sheet, with its code underneath. */
export function Example({
  title,
  desc,
  code,
  children,
  center = true,
}: {
  title: string;
  desc?: string;
  code: string;
  children: ReactNode;
  center?: boolean;
}) {
  return (
    <section className="dx-ex">
      <h3 id={slug(title)}>{title}</h3>
      {desc && <p>{desc}</p>}
      <div className={`dx-ex__stage${center ? '' : ' dx-ex__stage--start'}`}>
        <i className="dx-x dx-x--tl" aria-hidden="true" />
        <i className="dx-x dx-x--tr" aria-hidden="true" />
        <i className="dx-x dx-x--bl" aria-hidden="true" />
        <i className="dx-x dx-x--br" aria-hidden="true" />
        {children}
      </div>
      <CodeBlock code={code} />
    </section>
  );
}

export type Prop = { name: string; type: string; def?: string; desc: string };
export function PropsTable({ props }: { props: Prop[] }) {
  return (
    <div className="dx-table" role="region" aria-label="Props" tabIndex={0}>
      <table>
        <thead>
          <tr>
            <th scope="col">Prop</th>
            <th scope="col">Type</th>
            <th scope="col">Default</th>
            <th scope="col">What it does</th>
          </tr>
        </thead>
        <tbody>
          {props.map((p) => (
            <tr key={p.name}>
              <th scope="row">
                <code>{p.name}</code>
              </th>
              <td>
                <code>{p.type}</code>
              </td>
              <td>{p.def ? <code>{p.def}</code> : <span className="dx-mute">None</span>}</td>
              <td>{p.desc}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function DoDont({
  doIt,
  dont,
  caution,
}: {
  doIt: { title: string; children: ReactNode };
  dont: { title: string; children: ReactNode };
  caution?: { title: string; children: ReactNode };
}) {
  return (
    <div className={`dx-dd${caution ? ' dx-dd--3' : ''}`}>
      <div className="dx-dd__c dx-dd__c--do">
        <div className="dx-dd__stage">{doIt.children}</div>
        <p>
          <b>Do</b> {doIt.title}
        </p>
      </div>
      <div className="dx-dd__c dx-dd__c--dont">
        <div className="dx-dd__stage">{dont.children}</div>
        <p>
          <b>Don’t</b> {dont.title}
        </p>
      </div>
      {caution && (
        <div className="dx-dd__c dx-dd__c--caution">
          <div className="dx-dd__stage">{caution.children}</div>
          <p>
            <b>Caution</b> {caution.title}
          </p>
        </div>
      )}
    </div>
  );
}

export const Note = ({ children }: { children: ReactNode }) => (
  <div className="dx-note">{children}</div>
);

/** Page title block. */
export function PageHead({
  group,
  title,
  desc,
  status,
  meta,
  hero,
}: {
  group: string;
  title: string;
  desc: string;
  status?: string;
  meta?: { importLine: string; source: string; slug?: string };
  hero?: boolean;
}) {
  return (
    <header className={`dx-head${hero ? ' dx-head--hero' : ''}`}>
      {hero && (
        <>
          <i className="dx-x dx-x--tl" aria-hidden="true" />
          <i className="dx-x dx-x--tr" aria-hidden="true" />
          <i className="dx-x dx-x--bl" aria-hidden="true" />
          <i className="dx-x dx-x--br" aria-hidden="true" />
        </>
      )}
      <span className="dx-head__crumb">{group}</span>
      <h1>
        {title}
        {!hero && status && (
          <em className={`dx-chip dx-chip--${status.toLowerCase()}`}>{status}</em>
        )}
      </h1>
      <p>{desc}</p>
      {hero && (
        <dl className="dx-facts">
          <div>
            <dt>Section</dt>
            <dd>{group}</dd>
          </div>
          {status && (
            <div>
              <dt>Status</dt>
              <dd>{status}</dd>
            </div>
          )}
          <div>
            <dt>Version</dt>
            <dd>0.1.0</dd>
          </div>
        </dl>
      )}
      {meta && (
        <div className="dx-meta">
          <div className="dx-imp">
            <code>{meta.importLine}</code>
            <CopyButton text={meta.importLine} />
          </div>
          <a
            href={`${GITHUB}/tree/main/packages/react/src/components/${meta.source}`}
            target="_blank"
            rel="noreferrer"
          >
            View source
          </a>
          {FIGMA_COMMUNITY_URL && (
            <a href={FIGMA_COMMUNITY_URL} target="_blank" rel="noreferrer">
              Open in Figma
            </a>
          )}
          <a href={`${GITHUB}/issues`} target="_blank" rel="noreferrer">
            Report an issue
          </a>
        </div>
      )}
      {meta && <StatusStrip slug={meta.slug} />}
    </header>
  );
}

/** Where a component is available, at a glance. Only says what is true today. */
function StatusStrip({ slug }: { slug?: string }) {
  const items: { label: string; value: string; ok: boolean; href?: string; external?: boolean }[] =
    [
      {
        label: 'Figma',
        value: FIGMA_COMMUNITY_URL ? 'Available' : 'Unavailable',
        ok: !!FIGMA_COMMUNITY_URL,
        href: FIGMA_COMMUNITY_URL || undefined,
      },
      {
        label: 'React',
        value: 'Available',
        ok: true,
        href: 'https://www.npmjs.com/package/@pixxels/react',
      },
      {
        label: 'Storybook',
        value: 'Available',
        ok: true,
        href: slug ? storyUrl(slug) : STORYBOOK_URL,
        external: true,
      },
      { label: 'Accessibility', value: 'Documented', ok: true, href: '#accessibility' },
    ];
  return (
    <ul className="dx-status" aria-label="Availability">
      {items.map((i) => (
        <li key={i.label}>
          <span>{i.label}</span>
          {i.href ? (
            <a
              href={i.href}
              className={i.ok ? 'is-ok' : undefined}
              {...(i.external ? { target: '_blank', rel: 'noreferrer' } : {})}
            >
              {i.value}
            </a>
          ) : (
            <em className={i.ok ? 'is-ok' : undefined}>{i.value}</em>
          )}
        </li>
      ))}
    </ul>
  );
}

/** The parts of a component: the real thing with numbered markers, and a numbered list. */
export function Anatomy({
  children,
  parts,
  wide,
}: {
  children: ReactNode;
  parts: { label: string; desc: string; x: number; y: number; dir?: 'up' | 'down' }[];
  wide?: boolean;
}) {
  return (
    <div className="dx-an">
      <div className="dx-ex__stage dx-an__stage">
        <i className="dx-x dx-x--tl" aria-hidden="true" />
        <i className="dx-x dx-x--tr" aria-hidden="true" />
        <i className="dx-x dx-x--bl" aria-hidden="true" />
        <i className="dx-x dx-x--br" aria-hidden="true" />
        <div className={`dx-an__item${wide ? ' dx-an__item--wide' : ''}`}>
          <div className="dx-an__inert" inert>
            {children}
          </div>
          {parts.map((p, i) => (
            <span
              key={p.label}
              className={`dx-an__pin dx-an__pin--${p.dir ?? 'up'}`}
              style={{ left: `${p.x}%`, top: `${p.y}%` }}
              aria-hidden="true"
            >
              {i + 1}
            </span>
          ))}
        </div>
      </div>
      <ol className="dx-an__list">
        {parts.map((p) => (
          <li key={p.label}>
            <b>{p.label}</b> {p.desc}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function Changelog({
  entries,
}: {
  entries: { version: string; date: string; notes: string[] }[];
}) {
  return (
    <ol className="dx-log">
      {entries.map((e) => (
        <li key={e.version}>
          <div className="dx-log__h">
            <b>{e.version}</b>
            <span>{e.date}</span>
          </div>
          <ul>
            {e.notes.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </li>
      ))}
    </ol>
  );
}
