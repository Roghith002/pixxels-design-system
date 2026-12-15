import fs from 'node:fs';
import path from 'node:path';

/**
 * Reads the real token file at build time, so the docs can never drift from the values the components use.
 * Run on the server only (these pages are exported as static HTML).
 */
export type Token = { name: string; value: string; resolved: string };

const CANDIDATES = [
  'node_modules/@pixxels/tokens/dist/tokens.css',
  '../../packages/tokens/dist/tokens.css',
];

function readCss(): string {
  for (const c of CANDIDATES) {
    const p = path.join(process.cwd(), c);
    if (fs.existsSync(p)) return fs.readFileSync(p, 'utf8');
  }
  return '';
}

let cache: Token[] | null = null;
export function allTokens(): Token[] {
  if (cache) return cache;
  const css = readCss();
  const raw = new Map<string, string>();
  for (const m of css.matchAll(/^\s*(--px-[a-z0-9-]+)\s*:\s*([^;]+);/gm))
    raw.set(m[1], m[2].trim());
  const resolve = (v: string, depth = 0): string => {
    const m = v.match(/^var\((--px-[a-z0-9-]+)\)$/);
    if (!m || depth > 6) return v;
    const next = raw.get(m[1]);
    return next ? resolve(next, depth + 1) : v;
  };
  cache = [...raw.entries()].map(([name, value]) => ({ name, value, resolved: resolve(value) }));
  return cache;
}

export const byPrefix = (prefix: string) => allTokens().filter((t) => t.name.startsWith(prefix));

/** Colour ramps such as primary-50 to primary-900, keyed by family. */
export function colourRamps(): { family: string; steps: Token[] }[] {
  const fam = new Map<string, Token[]>();
  for (const t of byPrefix('--px-color-')) {
    const m = t.name.match(/^--px-color-([a-z]+)-(\d+)$/);
    if (!m) continue;
    if (!fam.has(m[1])) fam.set(m[1], []);
    fam.get(m[1])!.push(t);
  }
  const order = ['primary', 'neutral', 'success', 'warning', 'error', 'info'];
  return [...fam.entries()]
    .filter(([f]) => order.includes(f))
    .sort((a, b) => order.indexOf(a[0]) - order.indexOf(b[0]))
    .map(([family, steps]) => ({
      family,
      steps: steps.sort(
        (a, b) => Number(a.name.match(/(\d+)$/)![1]) - Number(b.name.match(/(\d+)$/)![1]),
      ),
    }));
}

/** Colour roles, such as primary, on-primary and surface. */
export function colourRoles(): Token[] {
  return byPrefix('--px-color-').filter(
    (t) => !/-(\d+)$/.test(t.name) && !/-a\d+$/.test(t.name) && t.value.startsWith('var('),
  );
}
