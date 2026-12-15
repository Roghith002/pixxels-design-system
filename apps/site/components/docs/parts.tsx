import type { ReactNode } from 'react';
import CodeBlock from './CodeBlock';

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
}: {
  doIt: { title: string; children: ReactNode };
  dont: { title: string; children: ReactNode };
}) {
  return (
    <div className="dx-dd">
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
}: {
  group: string;
  title: string;
  desc: string;
  status?: string;
}) {
  return (
    <header className="dx-head">
      <span className="dx-head__crumb">{group}</span>
      <h1>
        {title}
        {status && <em>{status}</em>}
      </h1>
      <p>{desc}</p>
    </header>
  );
}
