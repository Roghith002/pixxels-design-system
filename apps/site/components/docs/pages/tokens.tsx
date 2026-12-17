import TokenTable from '../TokenTable';
import { H2 } from '../parts';
import PageFrame from '../PageFrame';
import { allTokens, byPrefix } from '@/lib/tokens';

export function Tokens() {
  const t = allTokens();
  const n = (p: string) => byPrefix(p).length;
  return (
    <PageFrame
      group="Tokens"
      title="All tokens"
      desc="Every design token in Pixxels, with its value."
      scene="tokens"
    >
      <p>
        Tokens are the design decisions behind Pixxels, stored as CSS variables. Use them in your
        styles with <code>var(--px-…)</code>. This list is read from the real token file, so it
        always matches what the components use.
      </p>
      <ul className="dx-stats" aria-label="Token counts">
        <li>
          <b>{t.length}</b>
          <span>tokens in total</span>
        </li>
        <li>
          <b>{n('--px-color-')}</b>
          <span>colour</span>
        </li>
        <li>
          <b>{n('--px-text-')}</b>
          <span>type</span>
        </li>
        <li>
          <b>{n('--px-space-') + n('--px-radius-') + n('--px-shadow-')}</b>
          <span>spacing, radius and shadow</span>
        </li>
      </ul>
      <H2>How names work</H2>
      <p>Every token name is read left to right, from the general to the specific.</p>
      <div
        className="dx-name"
        aria-label="--px-color-primary-500 is made of px, color, primary and 500"
      >
        <span>
          <b>--px</b>
          <small>Pixxels</small>
        </span>
        <span>
          <b>-color</b>
          <small>what it styles</small>
        </span>
        <span>
          <b>-primary</b>
          <small>which family</small>
        </span>
        <span>
          <b>-500</b>
          <small>which shade</small>
        </span>
      </div>
      <H2>Token list</H2>
      <TokenTable tokens={t} />
    </PageFrame>
  );
}
