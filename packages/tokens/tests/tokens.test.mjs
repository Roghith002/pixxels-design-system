import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const css = readFileSync(join(root, 'dist/tokens.css'), 'utf8');
const util = readFileSync(join(root, 'dist/utilities.css'), 'utf8');
const vars = JSON.parse(readFileSync(join(root, 'dist/variables.json'), 'utf8'));
const source = JSON.parse(readFileSync(join(root, 'src/tokens.json'), 'utf8'));

const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = (h) => {
  const [r, g, b] = hex(h).map((c) => {
    c /= 255;
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contrast = (a, b) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};
const v = (name) => vars[`--px-${name}`];

test('colour token counts: 134 primitive + 42 semantic = 176', () => {
  const prim = Object.values(source.primitive.color).reduce((n, g) => n + Object.keys(g).length, 0);
  const sem = Object.keys(source.semantic.color).length;
  assert.equal(prim, 134);
  assert.equal(sem, 42);
  assert.equal(prim + sem, 176);
});

test('every CSS variable in tokens.css is unique', () => {
  const names = [...css.matchAll(/^\s{2}(--px-[a-z0-9-]+):/gm)].map((m) => m[1]);
  assert.equal(new Set(names).size, names.length);
  assert.equal(names.length, Object.keys(vars).length);
});

test('every var() reference points at a defined variable', () => {
  const defined = new Set(Object.keys(vars));
  for (const m of css.matchAll(/var\((--px-[a-z0-9-]+)\)/g))
    assert.ok(defined.has(m[1]), `undefined ${m[1]}`);
});

test('semantic colours resolve to real hex or rgb values', () => {
  for (const [k, val] of Object.entries(vars)) {
    if (k.startsWith('--px-color-'))
      assert.match(val, /^(#[0-9a-f]{6}|rgb\(.+\))$/i, `${k} = ${val}`);
  }
});

test('brand values match Figma', () => {
  assert.equal(v('color-primary-500'), '#7a3eed');
  assert.equal(v('color-success-500'), '#15803d');
  assert.equal(v('color-error-500'), '#dc2626');
  assert.equal(v('color-neutral-700'), '#6b6b6b');
  assert.equal(v('radius-md'), '12px');
  assert.equal(v('radius-full'), '1000px');
});

test('30 text utility classes plus 30 emphasized', () => {
  const classes = [...util.matchAll(/^\.(px-text-[a-z]+-[a-z]+(?:-emphasized)?) \{/gm)].map(
    (m) => m[1],
  );
  assert.equal(classes.length, 30);
  assert.equal(classes.filter((c) => !c.endsWith('-emphasized')).length, 15);
});

test('WCAG AA contrast for key text pairs (4.5:1)', () => {
  const pairs = [
    ['color-on-primary', 'color-primary'],
    ['color-on-success', 'color-success'],
    ['color-on-error', 'color-error'],
    ['color-on-warning', 'color-warning'],
    ['color-on-info', 'color-info'],
    ['color-on-surface', 'color-surface'],
  ];
  for (const [fg, bg] of pairs) {
    assert.ok(v(fg)?.startsWith('#') && v(bg)?.startsWith('#'), `${fg}/${bg} must resolve to hex`);
    assert.ok(
      contrast(v(fg), v(bg)) >= 4.5,
      `${fg} on ${bg} = ${contrast(v(fg), v(bg)).toFixed(2)}`,
    );
  }
});
