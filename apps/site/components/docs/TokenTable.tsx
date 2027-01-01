'use client';
import { useMemo, useState } from 'react';
import type { Token } from '@/lib/tokens';
import { MagnifyingGlass } from '../icons';

type Cat = 'color' | 'type' | 'space' | 'radius' | 'shadow' | 'grid';

const CATS: [Cat | 'all', string][] = [
  ['all', 'All'],
  ['color', 'Colour'],
  ['type', 'Type'],
  ['space', 'Spacing'],
  ['radius', 'Radius'],
  ['shadow', 'Shadow'],
  ['grid', 'Grid'],
];

const FAMILIES = ['primary', 'success', 'warning', 'error', 'info', 'neutral'];
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

type Where = { cat: Cat; group: string; note: string; order: number };

/** Puts one token into a category and a named group, with a one-line purpose for the group. */
function where(name: string): Where {
  const n = name.replace(/^--px-/, '');
  if (n.startsWith('color-')) {
    const rest = n.slice(6);
    const parts = rest.split('-');
    const last = parts[parts.length - 1];
    if (/^a\d+$/.test(last))
      return {
        cat: 'color',
        group: 'Transparent shades',
        note: 'The same colours at fixed levels of transparency. Names end in an a and a number, such as primary-a90.',
        order: 300,
      };
    if (/^\d+$/.test(last) && FAMILIES.includes(parts[0]))
      return {
        cat: 'color',
        group: `${cap(parts[0])} palette`,
        note: 'Raw shades, from light to dark. Components read a role instead of a shade.',
        order: 100 + FAMILIES.indexOf(parts[0]),
      };
    return {
      cat: 'color',
      group: 'Roles',
      note: 'Colours named by their job, such as primary or surface. Use these in components.',
      order: 0,
    };
  }
  if (n.startsWith('font-'))
    return {
      cat: 'type',
      group: 'Font',
      note: 'The typeface and its four weights.',
      order: 0,
    };
  if (n.startsWith('text-')) {
    const [style, size] = n.slice(5).split('-');
    return {
      cat: 'type',
      group: `${cap(style)} ${size}`,
      note: `Size, line height and weight for this style. The ready-made class is px-text-${style}-${size}.`,
      order: 10,
    };
  }
  if (n.startsWith('space-'))
    return {
      cat: 'space',
      group: 'Spacing scale',
      note: 'Steps from 0 to 256px for gaps, padding and margins.',
      order: 0,
    };
  if (n.startsWith('radius-'))
    return {
      cat: 'radius',
      group: 'Corner radius',
      note: 'Steps from square to fully round.',
      order: 0,
    };
  if (n.startsWith('shadow-')) {
    const down = n.startsWith('shadow-down');
    return {
      cat: 'shadow',
      group: down ? 'Down shadows' : 'Up shadows',
      note: down
        ? 'Shadows that fall below a surface. Most raised things use these.'
        : 'Shadows that fall above a surface, for things attached to the bottom edge.',
      order: down ? 0 : 1,
    };
  }
  const dev = n.split('-')[1];
  return {
    cat: 'grid',
    group: `${cap(dev)} grid`,
    note: 'Column count, gutter and margin for this screen size.',
    order: ['desktop', 'tablet', 'mobile'].indexOf(dev),
  };
}

const px = (v: string) => (/^-?\d+(\.\d+)?px$/.test(v) ? parseFloat(v) : null);

function Preview({ t, cat }: { t: Token; cat: Cat }) {
  const n = t.name;
  if (cat === 'color' && /^(#|rgb)/.test(t.resolved))
    return (
      <i className="dx-tkp dx-tkp--sw" style={{ background: `var(${n})` }} aria-hidden="true" />
    );
  if (cat === 'space') {
    const w = px(t.resolved);
    return (
      <i
        className="dx-tkp dx-tkp--bar"
        style={{ width: Math.max(2, Math.min(w ?? 0, 96)) }}
        aria-hidden="true"
      />
    );
  }
  if (cat === 'radius')
    return (
      <i className="dx-tkp dx-tkp--rad" style={{ borderRadius: `var(${n})` }} aria-hidden="true" />
    );
  if (cat === 'shadow')
    return (
      <i className="dx-tkp dx-tkp--sh" style={{ boxShadow: `var(${n})` }} aria-hidden="true" />
    );
  if (cat === 'type' && n.endsWith('-size'))
    return (
      <b className="dx-tkp dx-tkp--ty" style={{ fontSize: `var(${n})` }} aria-hidden="true">
        Aa
      </b>
    );
  if (cat === 'type' && n.includes('-weight'))
    return (
      <b className="dx-tkp dx-tkp--ty" style={{ fontWeight: `var(${n})` }} aria-hidden="true">
        Aa
      </b>
    );
  return <span className="dx-tkp" aria-hidden="true" />;
}

/** Every token, searchable and grouped. The list is read from the real token file when the site is built. */
export default function TokenTable({ tokens }: { tokens: Token[] }) {
  const [q, setQ] = useState('');
  const [cat, setCat] = useState<Cat | 'all'>('all');
  const [plain, setPlain] = useState(false);
  const [copied, setCopied] = useState('');

  const all = useMemo(() => tokens.map((t) => ({ t, w: where(t.name) })), [tokens]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: all.length };
    all.forEach(({ w }) => (c[w.cat] = (c[w.cat] ?? 0) + 1));
    return c;
  }, [all]);

  const groups = useMemo(() => {
    const s = q.trim().toLowerCase();
    const rows = all.filter(
      ({ t, w }) =>
        (cat === 'all' || w.cat === cat) &&
        (!s || t.name.toLowerCase().includes(s) || t.resolved.toLowerCase().includes(s)),
    );
    const map = new Map<string, { w: Where; rows: typeof rows }>();
    rows.forEach((r) => {
      const key = `${r.w.cat}|${r.w.group}`;
      if (!map.has(key)) map.set(key, { w: r.w, rows: [] });
      map.get(key)!.rows.push(r);
    });
    const order = CATS.map(([id]) => id);
    return {
      total: rows.length,
      list: [...map.values()].sort(
        (a, b) => order.indexOf(a.w.cat) - order.indexOf(b.w.cat) || a.w.order - b.w.order,
      ),
    };
  }, [all, q, cat]);

  const copy = async (name: string) => {
    try {
      await navigator.clipboard.writeText(plain ? name : `var(${name})`);
      setCopied(name);
      setTimeout(() => setCopied(''), 1500);
    } catch {
      /* ignore */
    }
  };

  return (
    <div className="tb">
      <div className="tb-bar">
        <div className="tb-top">
          <label className="tb-search">
            <MagnifyingGlass size={20} aria-hidden="true" />
            <input
              type="search"
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search tokens, for example primary or 16px"
              aria-label="Search tokens"
            />
          </label>
          <div className="tb-copyas">
            <span id="tb-copyas">Copy as</span>
            <div role="group" aria-labelledby="tb-copyas" className="tb-seg">
              <button
                type="button"
                aria-pressed={!plain}
                className={!plain ? 'is-on' : ''}
                onClick={() => setPlain(false)}
              >
                var( )
              </button>
              <button
                type="button"
                aria-pressed={plain}
                className={plain ? 'is-on' : ''}
                onClick={() => setPlain(true)}
              >
                Name only
              </button>
            </div>
          </div>
        </div>
        <div className="tb-filters">
          <div className="tb-cats" role="group" aria-label="Filter by category">
            {CATS.map(([id, l]) => (
              <button
                key={id}
                type="button"
                aria-pressed={cat === id}
                className={cat === id ? 'is-on' : ''}
                onClick={() => setCat(id)}
              >
                {l} <span>{counts[id] ?? 0}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
      <p className="tb-count" role="status">
        {groups.total} of {tokens.length} tokens
      </p>
      {groups.list.map(({ w, rows }) => (
        <section key={`${w.cat}|${w.group}`} className="tb-group" aria-label={w.group}>
          <header className="tb-group__head">
            <h3>{w.group}</h3>
            <span className="tb-pill">{rows.length}</span>
          </header>
          <p className="tb-group__note">{w.note}</p>
          <div className="tb-scroll" role="group" aria-label={`${w.group} tokens`} tabIndex={0}>
            <table className="tb-table">
              <thead>
                <tr>
                  <th scope="col" className="tb-pre">
                    <span className="dx-sr">Preview</span>
                  </th>
                  <th scope="col">Token</th>
                  <th scope="col">Value</th>
                  <th scope="col" className="tb-act">
                    <span className="dx-sr">Copy</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {rows.map(({ t }) => (
                  <tr key={t.name}>
                    <td className="tb-pre">
                      <Preview t={t} cat={w.cat} />
                    </td>
                    <th scope="row">
                      <code>{t.name}</code>
                    </th>
                    <td>
                      <code className="tb-val">{t.resolved}</code>
                      {t.value !== t.resolved && (
                        <small className="tb-from">
                          from {t.value.replace(/^var\(|\)$/g, '').replace(/^--px-/, '')}
                        </small>
                      )}
                    </td>
                    <td className="tb-act">
                      <button
                        type="button"
                        className="tb-copy"
                        onClick={() => copy(t.name)}
                        aria-label={`Copy ${plain ? t.name : `var(${t.name})`}`}
                      >
                        {copied === t.name ? 'Copied' : 'Copy'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
      {groups.total === 0 && <p className="dx-mute">No tokens match. Try a shorter word.</p>}
    </div>
  );
}
