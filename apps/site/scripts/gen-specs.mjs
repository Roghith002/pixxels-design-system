// Reads the built @pixxels/react stylesheet and writes lib/specs.generated.json,
// so the docs "Specs" tab always shows the real sizes, spacing and colours.
// Run after a build:  node apps/site/scripts/gen-specs.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '../../..');
const cssPath = path.join(root, 'packages/react/dist/styles.css');
let css = fs.readFileSync(cssPath, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');

// token values from :root
const tokens = new Map();
for (const m of css.matchAll(/(--px-[a-z0-9-]+)\s*:\s*([^;}]+)/g))
  if (!tokens.has(m[1])) tokens.set(m[1], m[2].trim());
const resolve = (v, d = 0) =>
  d > 8
    ? v
    : v.replace(/var\((--px-[a-z0-9-]+)(?:,[^)]*)?\)/g, (_, n) =>
        tokens.has(n) ? resolve(tokens.get(n), d + 1) : _,
      );
const named = (v) => v.replace(/var\(--px-([a-z0-9-]+)(?:,[^)]*)?\)/g, '$1');

const KEEP = new Set([
  'width',
  'height',
  'min-width',
  'max-width',
  'min-height',
  'max-height',
  'padding',
  'padding-inline',
  'padding-block',
  'padding-left',
  'padding-right',
  'padding-top',
  'padding-bottom',
  'margin',
  'gap',
  'border',
  'border-width',
  'border-color',
  'border-radius',
  'font-size',
  'line-height',
  'font-weight',
  'background',
  'background-color',
  'color',
  'box-shadow',
  'opacity',
  'outline',
  'fill',
  'stroke',
]);

const short = (sel) =>
  sel
    .replace(/\.px_[A-Za-z]+-module__([A-Za-z0-9-]+?)__[A-Za-z0-9_-]{4,6}(?![A-Za-z0-9_-])/g, '.$1')
    .replace(/\s*>\s*/g, ' › ')
    .replace(/\s+/g, ' ')
    .trim();

const out = {};
// walk top-level rules (skip @-blocks)
let i = 0;
while (i < css.length) {
  if (css[i] === '@') {
    // skip whole at-rule block
    let depth = 0,
      j = css.indexOf('{', i);
    if (j < 0) break;
    for (; j < css.length; j++) {
      if (css[j] === '{') depth++;
      else if (css[j] === '}') {
        depth--;
        if (depth === 0) {
          j++;
          break;
        }
      }
    }
    i = j;
    continue;
  }
  const open = css.indexOf('{', i);
  if (open < 0) break;
  const close = css.indexOf('}', open);
  const selector = css.slice(i, open).trim();
  const body = css.slice(open + 1, close);
  i = close + 1;
  const mod = selector.match(/\.px_([A-Za-z]+)-module__/)?.[1];
  if (!mod || mod === 'VisuallyHidden') continue;
  const decls = [];
  for (const d of body.split(';')) {
    const k = d.indexOf(':');
    if (k < 0) continue;
    const prop = d.slice(0, k).trim();
    const val = d.slice(k + 1).trim();
    if (!KEEP.has(prop)) continue;
    decls.push([prop, named(val), resolve(val)]);
  }
  if (!decls.length) continue;
  for (const s of selector.split(',')) {
    const sel = short(s);
    const state = (
      sel.match(
        /:(hover|active|focus-visible|focus-within|focus|disabled|checked|indeterminate|not\([^)]*\)|has\([^)]*\))/g,
      ) || []
    ).join('');
    (out[mod] ||= []).push({ selector: sel, state: Boolean(state), decls });
  }
}
fs.writeFileSync(
  path.join(import.meta.dirname, '../lib/specs.generated.json'),
  JSON.stringify(out),
);
console.log(
  'specs written for',
  Object.keys(out).length,
  'components,',
  Object.values(out).flat().length,
  'rules',
);
