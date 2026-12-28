// Makes the docs readable by AI tools. Run after `next build`:  node scripts/gen-ai.mjs
//
// Writes into the built site (out/):
//   llms.txt            a short index of the docs, for AI tools
//   llms-full.txt       every docs page in one plain-text file
//   components.json     every component: import name, props, types, defaults, docs link
//   (DESIGN.md is written afterwards by gen-design.mjs)
//   docs/<page>/index.md   a plain-text copy of each docs page
//
// Everything is generated from the real source and the built pages, so it cannot drift.
import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';

const require = createRequire(import.meta.url);
const ts = require('typescript');

const here = import.meta.dirname;
const siteDir = path.resolve(here, '..');
const root = path.resolve(siteDir, '../..');
const out = path.join(siteDir, 'out');
const ORIGIN = process.env.SITE_ORIGIN || 'https://roghith002.github.io';
const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '/pixxels-design-system';
const SITE = `${ORIGIN}${BASE}`;

if (!fs.existsSync(path.join(out, 'docs')) || !fs.existsSync(path.join(out, 'ai-export'))) {
  console.error('gen-ai: run "next build" first (out/docs or out/ai-export is missing).');
  process.exit(1);
}

/* ------------------------------------------------------------ HTML to text */
const VOID = new Set(['br', 'hr', 'img', 'input', 'meta', 'link', 'source', 'wbr']);
const BLOCK = new Set(['div', 'section', 'figure', 'figcaption', 'dt', 'dd', 'header', 'footer']);
const decode = (s) =>
  s
    .replace(/&nbsp;/g, ' ')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;|&#39;/g, "'")
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&amp;/g, '&');

function articleOf(html) {
  const a = html.indexOf('<article');
  const b = html.lastIndexOf('</article>');
  return a >= 0 && b > a ? html.slice(a, b) : '';
}

function toMarkdown(html) {
  const tag = /<(\/?)([a-zA-Z][a-zA-Z0-9]*)([^>]*?)(\/?)>|([^<]+)|<!--[\s\S]*?-->/g;
  let md = '';
  const stack = []; // { name, skip }
  let skipDepth = 0;
  let inPre = false;
  let listDepth = 0;
  let shift = 0;
  let row = null;
  let cell = null;
  const breakLine = () => {
    if (cell !== null) cell += ' ';
    else if (md && !md.endsWith('\n')) md += '\n';
  };
  const write = (s) => {
    if (cell !== null) cell += s;
    else md += s;
  };
  let m;
  while ((m = tag.exec(html))) {
    if (m[5] !== undefined) {
      if (skipDepth) continue;
      let t = decode(m[5]);
      if (!inPre) t = t.replace(/\s+/g, ' ');
      write(t);
      continue;
    }
    if (!m[2]) continue;
    const close = m[1] === '/';
    const name = m[2].toLowerCase();
    const attrs = m[3] || '';
    const selfClose = m[4] === '/' || VOID.has(name);
    if (!close) {
      const skip =
        skipDepth > 0 ||
        ['script', 'style', 'svg', 'button', 'nav', 'img', 'input', 'select', 'textarea'].includes(
          name,
        ) ||
        /aria-hidden="true"/.test(attrs) ||
        /\sinert=/.test(attrs) ||
        /role="tablist"/.test(attrs) ||
        /class="[^"]*(dx-res|dx-ex__stage|dx-preview|dx-stage|dx-bhero|dx-code__bar|dx-helpful|dx-onthis)/.test(
          attrs,
        );
      if (!selfClose) {
        const starts = skip && !skipDepth;
        stack.push({ name, skip: starts });
        if (starts) skipDepth++;
      }
      if (skipDepth) continue;
      if (/^h[1-4]$/.test(name)) {
        if (/data-ai-tab/.test(attrs)) shift = 1;
        const level =
          name === 'h1'
            ? 1
            : Math.min(4, Number(name[1]) + (/data-ai-tab/.test(attrs) ? 0 : shift));
        write(`\n\n${'#'.repeat(level)} `);
      } else if (name === 'p') write('\n\n');
      else if (name === 'ul' || name === 'ol') {
        listDepth++;
        write('\n');
      } else if (name === 'li') write(`\n${'  '.repeat(Math.max(0, listDepth - 1))}- `);
      else if (name === 'pre') {
        inPre = true;
        write('\n\n```\n');
      } else if (name === 'code' && !inPre) write('`');
      else if (name === 'br' || BLOCK.has(name)) breakLine();
      else if (name === 'table') write('\n\n');
      else if (name === 'tr') row = [];
      else if (name === 'th' || name === 'td') cell = '';
      else if (name === 'tabpanel' || /role="tabpanel"/.test(attrs)) write('\n');
      continue;
    }
    // closing
    let top = stack.pop();
    while (top && top.name !== name && stack.length) top = stack.pop();
    const wasSkip = top?.skip;
    if (wasSkip) skipDepth--;
    if (skipDepth) continue;
    if (wasSkip) continue;
    if (/^h[1-4]$/.test(name) || name === 'p') write('\n');
    else if (BLOCK.has(name)) breakLine();
    else if (name === 'ul' || name === 'ol') listDepth = Math.max(0, listDepth - 1);
    else if (name === 'pre') {
      inPre = false;
      write('\n```\n\n');
    } else if (name === 'code' && !inPre) write('`');
    else if (name === 'th' || name === 'td') {
      row?.push((cell || '').replace(/\|/g, '\\|').trim());
      cell = null;
    } else if (name === 'tr' && row) {
      write(`| ${row.join(' | ')} |\n`);
      if (row.length && md.endsWith(' |\n') && !md.includes('---|', md.length - 400)) {
        // header separator after the first row of a table
        const before = md.slice(0, md.length - `| ${row.join(' | ')} |\n`.length);
        if (!/\|\n$/.test(before)) write(`|${' --- |'.repeat(row.length)}\n`);
      }
      row = null;
    }
  }
  return md
    .replace(/^(#{2,4}) (.+)\n\n#{2,4} \2$/gm, '$1 $2')
    .replace(/[ \t]+\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .replace(/(\n```\n)\n+/g, '$1')
    .trim();
}

const meta = (html, name) => {
  const m = html.match(new RegExp(`<meta name="${name}" content="([^"]*)"`));
  return m ? decode(m[1]) : '';
};

/* ------------------------------------------------------------ pages and order */
const docsTs = fs.readFileSync(path.join(siteDir, 'lib/docs.ts'), 'utf8');
const groups = [];
{
  const gRe = /title:\s*'([^']+)',\s*pages:\s*\[/g;
  const starts = [];
  let g;
  while ((g = gRe.exec(docsTs))) starts.push({ title: g[1], at: g.index });
  starts.forEach((s, i) => {
    const chunk = docsTs.slice(s.at, starts[i + 1]?.at ?? docsTs.length);
    const pages = [];
    const pRe = /slug:\s*'([^']+)',\s*title:\s*'([^']+)',\s*desc:\s*(?:\n\s*)?'((?:[^'\\]|\\.)*)'/g;
    let p;
    while ((p = pRe.exec(chunk)))
      pages.push({ slug: p[1], title: p[2], desc: p[3].replace(/\\'/g, "'") });
    groups.push({ title: s.title, pages });
  });
}
const pageUrl = (slug) => `${SITE}/docs/${slug}/`;
const mdUrl = (slug) => `${SITE}/docs/${slug}/index.md`;

const pages = [];
for (const g of groups) {
  for (const p of g.pages) {
    const file = path.join(out, 'ai-export', p.slug, 'index.html');
    const shown = path.join(out, 'docs', p.slug, 'index.html');
    if (!fs.existsSync(file) || !fs.existsSync(shown)) continue;
    const body = toMarkdown(articleOf(fs.readFileSync(file, 'utf8')));
    const desc = meta(fs.readFileSync(shown, 'utf8'), 'description') || p.desc;
    pages.push({ ...p, group: g.title, desc, body });
  }
}

// one plain-text copy of each page
for (const p of pages) {
  const text = `${p.body}\n\n---\nSource: ${pageUrl(p.slug)}\n`;
  fs.writeFileSync(path.join(out, 'docs', p.slug, 'index.md'), text);
}

/* ------------------------------------------------------------ components */
const tsconfigPath = path.join(root, 'packages/react/tsconfig.json');
const cfg = ts.readConfigFile(tsconfigPath, ts.sys.readFile);
const parsed = ts.parseJsonConfigFileContent(cfg.config, ts.sys, path.dirname(tsconfigPath));
const entry = path.join(root, 'packages/react/src/index.ts');
const program = ts.createProgram([entry], { ...parsed.options, noEmit: true });
const checker = program.getTypeChecker();
const sf = program.getSourceFile(entry);
const modSym = checker.getSymbolAtLocation(sf);
const exportsList = checker.getExportsOfModule(modSym);

const isLocal = (decl) => decl.getSourceFile().fileName.includes('/packages/react/src/');
const LITERAL =
  ts.TypeFlags.StringLiteral | ts.TypeFlags.NumberLiteral | ts.TypeFlags.BooleanLiteral;
const typeText = (t) => {
  const flags = ts.TypeFormatFlags.NoTruncation;
  // show the allowed values of a named union of literals, for example 'filled' | 'tonal'
  const expand = t.aliasSymbol && t.isUnion() && t.types.every((x) => x.flags & LITERAL);
  const text = expand
    ? t.types.map((x) => checker.typeToString(x, undefined, flags)).join(' | ')
    : checker.typeToString(t, undefined, flags);
  return text
    .replace(/\s*\|\s*undefined$/, '')
    .replace(/"([^"]*)"/g, "'$1'")
    .replace(/\s+/g, ' ');
};

const components = [];
const hooks = [];
for (const sym of exportsList) {
  const name = sym.getName();
  const real = sym.flags & ts.SymbolFlags.Alias ? checker.getAliasedSymbol(sym) : sym;
  if (!(real.flags & ts.SymbolFlags.Value)) continue;
  const decl = real.valueDeclaration ?? real.declarations?.[0];
  if (!decl) continue;
  const type = checker.getTypeOfSymbolAtLocation(real, decl);
  const sigs = type.getCallSignatures();
  if (/^use[A-Z]/.test(name)) {
    hooks.push({ name, signature: sigs[0] ? checker.signatureToString(sigs[0]) : '' });
    continue;
  }
  if (!/^[A-Z]/.test(name) || !sigs.length) continue;
  const param = sigs[0].getParameters()[0];
  const props = [];
  let nativeAttributes = false;
  if (param) {
    const pt = checker.getTypeOfSymbolAtLocation(param, decl);
    for (const prop of checker.getPropertiesOfType(pt)) {
      const pd = prop.valueDeclaration ?? prop.declarations?.[0];
      if (!pd) continue;
      if (!isLocal(pd)) {
        nativeAttributes = true;
        continue;
      }
      // read the written type, so a name such as ButtonType or ReactNode is kept
      const ptype =
        pd.type && ts.isPropertySignature(pd)
          ? checker.getTypeFromTypeNode(pd.type)
          : checker.getTypeOfSymbolAtLocation(prop, pd);
      const doc = ts.displayPartsToString(prop.getDocumentationComment(checker)).trim();
      const def = doc.match(/Default[: ]+(?:is )?"([^"]+)"/)?.[1];
      props.push({
        name: prop.getName(),
        type: typeText(ptype),
        required: !(prop.flags & ts.SymbolFlags.Optional),
        ...(def !== undefined ? { default: def } : {}),
        ...(doc ? { description: doc.replace(/\s+/g, ' ') } : {}),
      });
    }
  }
  components.push({ name, props, nativeAttributes });
}
components.sort((a, b) => a.name.localeCompare(b.name));

// which docs page documents which component: the page shows `import { A, B } from '@pixxels/react'`
const importOf = new Map();
for (const p of pages.filter((x) => x.group === 'Components')) {
  for (const m of p.body.matchAll(/import\s*\{([^}]+)\}\s*from\s*'@pixxels\/react'/g))
    for (const n of m[1].split(',').map((s) => s.trim()))
      if (n && !importOf.has(n)) importOf.set(n, p);
}

// tokens
const tokensCss = fs.readFileSync(path.join(root, 'packages/tokens/dist/tokens.css'), 'utf8');
const tokenNames = [...new Set([...tokensCss.matchAll(/(--px-[a-z0-9-]+)\s*:/g)].map((m) => m[1]))];
const tokenSet = new Set(tokenNames.map((n) => n.slice(5)));
const groupsOfTokens = {};
for (const n of tokenNames) {
  const g = n.split('-')[3] || 'other';
  (groupsOfTokens[g] ||= []).push(n);
}
const specs = JSON.parse(fs.readFileSync(path.join(siteDir, 'lib/specs.generated.json'), 'utf8'));
const tokensUsedBy = (key) => {
  const used = new Set();
  for (const r of specs[key] || [])
    for (const d of r.decls) if (tokenSet.has(d[1])) used.add(`--px-${d[1]}`);
  return [...used].sort();
};
const specKey = (name) => (specs[name] ? name : null);

const tokenPkg = JSON.parse(
  fs.readFileSync(path.join(root, 'packages/tokens/package.json'), 'utf8'),
);
const reactPkg = JSON.parse(
  fs.readFileSync(path.join(root, 'packages/react/package.json'), 'utf8'),
);

const manifest = {
  name: 'Pixxels Design System',
  description:
    'React components, design tokens and icons. Build screens from these components and the --px-* CSS variables instead of writing custom styles.',
  version: reactPkg.version,
  generated:
    'This file is generated from the source code and the built docs. Do not edit it by hand.',
  docs: `${SITE}/docs/`,
  llms: `${SITE}/llms.txt`,
  install: 'npm install @pixxels/react @pixxels/tokens',
  setup: [`import '@pixxels/react/styles.css';`],
  rules: [
    'Import components from "@pixxels/react". Do not rebuild a component that exists.',
    'Use the --px-* CSS variables for colour, spacing, radius, type and shadow. Do not hard-code hex values or pixel sizes.',
    'Use colour roles (for example --px-color-primary, --px-color-on-surface), not raw ramp shades such as --px-color-primary-500.',
    'There is no secondary or tertiary colour in the system.',
    'Icons come from "@pixxels/icons".',
  ],
  tokens: {
    cssFile: '@pixxels/tokens/tokens.css',
    files: Object.keys(tokenPkg.exports).filter((k) => k.endsWith('.css') || k.endsWith('.json')),
    prefix: '--px-',
    groups: groupsOfTokens,
  },
  components: components.map((c) => {
    const page = importOf.get(c.name);
    const key = specKey(c.name) || (page && specKey(page.title.replace(/\s+/g, ''))) || null;
    return {
      name: c.name,
      import: `import { ${c.name} } from '@pixxels/react';`,
      ...(page ? { docs: pageUrl(page.slug), markdown: mdUrl(page.slug), summary: page.desc } : {}),
      props: c.props,
      acceptsNativeAttributes: c.nativeAttributes,
      ...(key && tokensUsedBy(key).length ? { tokensUsed: tokensUsedBy(key) } : {}),
    };
  }),
  hooks,
};
fs.writeFileSync(path.join(out, 'components.json'), JSON.stringify(manifest, null, 2) + '\n');

/* ------------------------------------------------------------ llms.txt */
let llms = `# Pixxels Design System

> Pixxels is a design system with React components, design tokens (CSS variables) and icons. Use its components and tokens to build screens, instead of writing custom styles.

Install: \`npm install @pixxels/react @pixxels/tokens\`, then \`import '@pixxels/react/styles.css';\` once.

Rules for building with Pixxels:

${manifest.rules.map((r) => `- ${r}`).join('\n')}

Machine-readable files:

- [components.json](${SITE}/components.json): every component with its props, types, defaults and tokens
- [llms-full.txt](${SITE}/llms-full.txt): all documentation in one file
- [DESIGN.md](${SITE}/DESIGN.md): how Pixxels looks and behaves: principles, tokens, states, accessibility and content rules
`;
for (const g of groups) {
  const list = pages.filter((p) => p.group === g.title);
  if (!list.length) continue;
  llms += `\n## ${g.title}\n\n`;
  for (const p of list) llms += `- [${p.title}](${mdUrl(p.slug)}): ${p.desc}\n`;
}
fs.writeFileSync(path.join(out, 'llms.txt'), llms);

let full = `# Pixxels Design System: full documentation\n\nSource: ${SITE}/docs/\n`;
for (const p of pages) full += `\n\n---\n\n${p.body}\n\nSource: ${pageUrl(p.slug)}\n`;
fs.writeFileSync(path.join(out, 'llms-full.txt'), full);

// the helper pages are only a way to collect the text, so they do not ship
fs.rmSync(path.join(out, 'ai-export'), { recursive: true, force: true });

console.log(
  `gen-ai: ${pages.length} pages, ${manifest.components.length} components, ${tokenNames.length} tokens.`,
);
