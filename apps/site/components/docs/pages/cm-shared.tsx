import type { ReactNode } from 'react';
import CodeBlock from '../CodeBlock';
import { DoDont, H2, PropsTable, type Prop } from '../parts';
import { TokensNote } from './components';

/** The Usage tab body, in the same order on every component page. */
export function DocUsage({
  when,
  tips,
  doIt,
  dont,
  a11y,
  related,
}: {
  when: ReactNode;
  tips: ReactNode[];
  doIt: { title: string; node: ReactNode };
  dont: { title: string; node: ReactNode };
  a11y: ReactNode[];
  related?: ReactNode;
}) {
  return (
    <>
      <H2>When to use</H2>
      <p>{when}</p>
      <H2>Best practices</H2>
      <ul>
        {tips.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
      <DoDont
        doIt={{ title: doIt.title, children: doIt.node }}
        dont={{ title: dont.title, children: dont.node }}
      />
      <H2>Accessibility</H2>
      <ul>
        {a11y.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
      {related && (
        <>
          <H2>Related</H2>
          <p>{related}</p>
        </>
      )}
    </>
  );
}

/** The Code tab body: import line, then one props table per piece. */
export function Api({
  names,
  tables,
}: {
  names: string;
  tables: { title: string; props: Prop[] }[];
}) {
  return (
    <>
      <H2>Import</H2>
      <CodeBlock code={`import { ${names} } from '@pixxels/react';`} />
      {tables.map((t) => (
        <div key={t.title}>
          <H2>{t.title}</H2>
          <PropsTable props={t.props} />
        </div>
      ))}
      <TokensNote />
    </>
  );
}
