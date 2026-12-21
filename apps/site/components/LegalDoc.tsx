import { Fragment, type ReactNode } from 'react';
import { LEGAL, type LegalBlock } from '@/lib/legal.generated';
import { asset } from '@/lib/base';
import { LegalRail } from './LegalRail';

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

export function sectionId(t: string) {
  return t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function Block({ b }: { b: LegalBlock }) {
  switch (b.t) {
    case 'h2': {
      const m = b.text.match(/^(\d+)\.\s*(.*)$/);
      return (
        <h2 id={sectionId(b.text)}>
          {m && <span className="lg__n">{m[1].padStart(2, '0')}</span>}
          {m ? m[2] : b.text}
        </h2>
      );
    }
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
  { id: 'licence', href: '/licence/', label: 'Licence' },
  { id: 'terms', href: '/terms/', label: 'Terms and conditions' },
  { id: 'privacy', href: '/privacy/', label: 'Privacy policy' },
  { id: 'contributing', href: '/contributing/', label: 'Contributor agreement' },
  { id: 'third-party-notices', href: '/third-party-notices/', label: 'Third-party notices' },
];

const FACTS: [string, string[]][] = [
  ['Version', ['Version']],
  ['Effective', ['Effective Date']],
  ['Owner', ['Owner', 'Copyright Owner']],
  ['Contact', ['Contact']],
];

/** The shared frame for every legal page: framed header, section list, document, previous and next. */
export function LegalPage({
  id,
  title,
  accent,
  lede,
  summary,
}: {
  id: string;
  title: string;
  accent: string;
  lede: string;
  summary?: ReactNode;
}) {
  const d = LEGAL[id];
  const i = LEGAL_LINKS.findIndex((l) => l.id === id);
  const prev = LEGAL_LINKS[(i + LEGAL_LINKS.length - 1) % LEGAL_LINKS.length];
  const next = LEGAL_LINKS[(i + 1) % LEGAL_LINKS.length];
  const meta = Object.fromEntries(d.meta);
  const sections = d.blocks
    .filter((b): b is Extract<LegalBlock, { t: 'h2' }> => b.t === 'h2')
    .map((b) => ({ id: sectionId(b.text), label: b.text }));
  return (
    <main className="lg" id="main">
      <header className="lg__head">
        <i className="ft__x ft__x--tl" />
        <i className="ft__x ft__x--tr" />
        <div className="lg__top">
          <span className="lg__label">Legal · Version {meta['Version']}</span>
          <h1 className="lg__h">
            {title} <em>{accent}</em>
          </h1>
          <p className="lg__lede">{lede}</p>
        </div>
        <dl className="lg__facts">
          {FACTS.map(([label, keys]) => {
            const v = keys.map((k) => meta[k]).find(Boolean);
            return v ? (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{inline(v)}</dd>
              </div>
            ) : null;
          })}
        </dl>
      </header>
      <div className="lg__body">
        <LegalRail
          sections={sections}
          docs={LEGAL_LINKS.map((l) => ({ ...l, href: asset(l.href) }))}
          current={id}
        />
        <article className="lg__doc">
          {summary}
          <LegalDoc id={id} />
          <nav className="lg__pager" aria-label="Other legal documents">
            <a href={asset(prev.href)} rel="prev">
              <span>Previous</span>
              {prev.label}
            </a>
            <a href={asset(next.href)} rel="next">
              <span>Next</span>
              {next.label}
            </a>
          </nav>
        </article>
      </div>
    </main>
  );
}
