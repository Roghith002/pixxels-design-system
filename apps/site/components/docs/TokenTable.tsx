'use client';
import { useMemo, useState } from 'react';
import type { Token } from '@/lib/tokens';

const KINDS: [string, string][] = [
  ['all', 'All'],
  ['color', 'Colour'],
  ['text', 'Type'],
  ['space', 'Spacing'],
  ['radius', 'Radius'],
  ['shadow', 'Shadow'],
  ['other', 'Other'],
];
const kind = (n: string) => {
  const m = n.match(/^--px-([a-z]+)-/);
  const k = m?.[1] ?? 'other';
  return ['color', 'text', 'space', 'radius', 'shadow'].includes(k) ? k : 'other';
};

/** Every token, filterable. The list is read from the real token file when the site is built. */
export default function TokenTable({ tokens }: { tokens: Token[] }) {
  const [q, setQ] = useState('');
  const [k, setK] = useState('all');
  const [copied, setCopied] = useState('');
  const rows = useMemo(() => {
    const s = q.trim().toLowerCase();
    return tokens.filter(
      (t) =>
        (k === 'all' || kind(t.name) === k) &&
        (!s || t.name.toLowerCase().includes(s) || t.resolved.toLowerCase().includes(s)),
    );
  }, [tokens, q, k]);
  const copy = async (name: string) => {
    try {
      await navigator.clipboard.writeText(`var(${name})`);
      setCopied(name);
      setTimeout(() => setCopied(''), 1500);
    } catch {
      /* ignore */
    }
  };
  return (
    <div className="dx-tok">
      <div className="dx-tok__bar">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search tokens, for example primary or 16px"
          aria-label="Search tokens"
        />
        <div role="group" aria-label="Filter by type">
          {KINDS.map(([id, l]) => (
            <button
              key={id}
              type="button"
              aria-pressed={k === id}
              className={k === id ? 'is-on' : ''}
              onClick={() => setK(id)}
            >
              {l}
            </button>
          ))}
        </div>
      </div>
      <p className="dx-tok__count" role="status">
        {rows.length} of {tokens.length} tokens
      </p>
      <div className="dx-table" role="region" aria-label="Tokens" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">Token</th>
              <th scope="col">Value</th>
              <th scope="col">
                <span className="dx-sr">Copy</span>
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.slice(0, 400).map((t) => (
              <tr key={t.name}>
                <th scope="row">
                  <code>{t.name}</code>
                </th>
                <td>
                  {kind(t.name) === 'color' && /^(#|rgb)/.test(t.resolved) && (
                    <i
                      className="dx-tok__sw"
                      style={{ background: t.resolved }}
                      aria-hidden="true"
                    />
                  )}
                  <code>{t.resolved}</code>
                  {t.value !== t.resolved && (
                    <span className="dx-mute"> from {t.value.replace(/^var\(|\)$/g, '')}</span>
                  )}
                </td>
                <td>
                  <button
                    type="button"
                    className="dx-tok__cp"
                    onClick={() => copy(t.name)}
                    aria-label={`Copy var(${t.name})`}
                  >
                    {copied === t.name ? 'Copied' : 'Copy'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {rows.length === 0 && <p className="dx-mute">No tokens match. Try a shorter word.</p>}
    </div>
  );
}
