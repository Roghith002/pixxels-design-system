import { Fragment, type ReactNode } from 'react';
import { LEGAL, type LegalBlock } from '@/lib/legal.generated';
import { asset } from '@/lib/base';

/** Turns **bold**, web addresses and email addresses in a line of text into elements. */
function inline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|https?:\/\/[^\s)]+|[\w.+-]+@[\w-]+\.[\w.]+)/g);
  return parts.map((p, i) => {
    if (!p) return null;
    if (p.startsWith('**')) return <strong key={i}>{p.slice(2, -2)}</strong>;
    if (/^https?:\/\//.test(p)) {
      const url = p.replace(/[.,]$/, '');
      return (
        <Fragment key={i}>
          <a href={url} target="_blank" rel="noreferrer">
            {url}
          </a>
          {p.slice(url.length)}
        </Fragment>
      );
    }
    if (/^[\w.+-]+@/.test(p))
      return (
        <a key={i} href={`mailto:${p}`}>
          {p}
        </a>
      );
    return <Fragment key={i}>{p}</Fragment>;
  });
}

function Block({ b }: { b: LegalBlock }) {
  switch (b.t) {
    case 'h2':
      return <h2>{b.text}</h2>;
    case 'p':
      return <p>{inline(b.text)}</p>;
    case 'lines':
      return (
        <p>
          {b.lines.map((l, i) => (
            <Fragment key={i}>
              {i > 0 && <br />}
              {inline(l)}
            </Fragment>
          ))}
        </p>
      );
    case 'ul':
      return (
        <ul>
          {b.items.map((it, i) => (
            <li key={i}>{inline(it)}</li>
          ))}
        </ul>
      );
    case 'table':
      return (
        <div className="legal-table" role="group" aria-label="Third-party materials" tabIndex={0}>
          <table>
            <thead>
              <tr>
                {b.head.map((h) => (
                  <th key={h} scope="col">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {b.rows.map((r, i) => (
                <tr key={i}>
                  {r.map((c, j) =>
                    j === 0 ? (
                      <th key={j} scope="row">
                        {c}
                      </th>
                    ) : (
                      <td key={j}>{c}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
  }
}

export function LegalDoc({ id }: { id: string }) {
  const d = LEGAL[id];
  return (
    <>
      <dl className="legal-meta">
        {d.meta.map(([k, v]) => (
          <div key={k}>
            <dt>{k}</dt>
            <dd>{inline(v)}</dd>
          </div>
        ))}
      </dl>
      {d.blocks.map((b, i) => (
        <Block key={i} b={b} />
      ))}
      {d.closing.map((c, i) => (
        <p key={i} className="legal-closing">
          {inline(c)}
        </p>
      ))}
    </>
  );
}

export const LEGAL_LINKS = [
  { href: '/licence/', label: 'Licence' },
  { href: '/terms/', label: 'Terms and conditions' },
  { href: '/privacy/', label: 'Privacy policy' },
  { href: '/contributing/', label: 'Contributor agreement' },
  { href: '/third-party-notices/', label: 'Third-party notices' },
];

export function RelatedLegal({ current }: { current: string }) {
  return (
    <nav className="legal-related" aria-label="Legal documents">
      <h2>Legal documents</h2>
      <ul>
        {LEGAL_LINKS.map((l) => (
          <li key={l.href}>
            {l.href === current ? (
              <span aria-current="page">{l.label}</span>
            ) : (
              <a href={asset(l.href)}>{l.label}</a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
