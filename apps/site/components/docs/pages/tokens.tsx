import TokenTable from '../TokenTable';
import { H2, PageHead } from '../parts';
import { allTokens } from '@/lib/tokens';

export function Tokens() {
  const t = allTokens();
  return (
    <>
      <PageHead
        group="Tokens"
        title="All tokens"
        desc="Every design token in Pixxels, with its value."
      />
      <p>
        Tokens are the design decisions behind Pixxels, stored as CSS variables. Use them in your
        styles with <code>var(--px-…)</code>. This list is read from the real token file, so it
        always matches what the components use.
      </p>
      <H2>Token list</H2>
      <TokenTable tokens={t} />
    </>
  );
}
