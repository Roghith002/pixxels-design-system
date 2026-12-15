import type { ReactNode } from 'react';
import CopyButton from './CopyButton';

type Lang = 'tsx' | 'css' | 'bash';

const KW = 'import|export|from|const|let|function|return|default|type|interface|extends|new|as';
function build(lang: Lang) {
  const parts = [
    lang === 'bash' ? String.raw`(#[^\n]*)` : String.raw`(\/\/[^\n]*|\/\*[\s\S]*?\*\/)`,
    String.raw`('[^'\n]*'|"[^"\n]*"|` + '`[^`]*`)',
    String.raw`(<\/?[A-Z][\w.]*)`,
    lang === 'bash'
      ? String.raw`(\b(?:git|cd|pnpm|npm|npx)\b)`
      : String.raw`(\b(?:` + KW + String.raw`)\b)`,
    String.raw`(--[\w-]+)`,
    String.raw`(\b[a-zA-Z][\w-]*(?==))`,
  ];
  return new RegExp(parts.join('|'), 'g');
}
const CLS = ['c', 's', 'f', 'k', 'v', 'a'];

function highlight(code: string, lang: Lang): ReactNode[] {
  const re = build(lang);
  const out: ReactNode[] = [];
  let last = 0,
    key = 0,
    m: RegExpExecArray | null;
  while ((m = re.exec(code))) {
    if (m.index > last) out.push(code.slice(last, m.index));
    const g = m.slice(1).findIndex((x) => x !== undefined);
    // For css, only treat "--" names as variables; a plain attribute-looking word stays plain text.
    if (lang === 'css' && CLS[g] === 'a') out.push(m[0]);
    else
      out.push(
        <span key={key++} className={`tk-${CLS[g]}`}>
          {m[0]}
        </span>,
      );
    last = m.index + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
}

/** A dark code window, like an editor. Colours come from the Pixxels tokens. */
export default function CodeBlock({
  code,
  lang = 'tsx',
  file,
}: {
  code: string;
  lang?: Lang;
  file?: string;
}) {
  const text = code.replace(/^\n+|\s+$/g, '');
  return (
    <figure className="dx-code">
      <figcaption className="dx-code__bar">
        <i />
        <i />
        <i />
        <span>
          {file ?? (lang === 'bash' ? 'Terminal' : lang === 'css' ? 'styles.css' : 'App.tsx')}
        </span>
        <CopyButton text={text} />
      </figcaption>
      <pre tabIndex={0}>
        <code>{highlight(text, lang)}</code>
      </pre>
    </figure>
  );
}
