// Writes DESIGN.md: one file that describes how Pixxels looks and behaves, for people and for AI tools.
// Run after `gen-ai.mjs`:  node scripts/gen-design.mjs
//
// Writes DESIGN.md at the repository root (so it shows up on GitHub) and into the built site
// (out/DESIGN.md, published next to llms.txt).
//
// Every value (colours, type, spacing, radius, shadows, grid, components) is read from the real
// source, so the numbers cannot drift. The written guidance comes from the Guidelines pages.
import fs from 'node:fs';
import path from 'node:path';

const here = import.meta.dirname;
const siteDir = path.resolve(here, '..');
const root = path.resolve(siteDir, '../..');
const out = path.join(siteDir, 'out');

const read = (p) => fs.readFileSync(p, 'utf8');
const base = read(path.join(siteDir, 'lib', 'base.ts'));
const constant = (name) => (base.match(new RegExp(`${name}\\s*=\\s*'([^']*)'`)) || [])[1] || '';
const GITHUB = constant('GITHUB');
const FIGMA = constant('FIGMA_COMMUNITY_URL');
const SITE = constant('SITE_URL');

const tokens = JSON.parse(read(path.join(root, 'packages/tokens/src/tokens.json')));
const vars = JSON.parse(read(path.join(root, 'packages/tokens/dist/variables.json')));
const manifestPath = path.join(out, 'components.json');
if (!fs.existsSync(manifestPath)) {
  console.error('gen-design: run "gen-ai.mjs" first (out/components.json is missing).');
  process.exit(1);
}
const manifest = JSON.parse(read(manifestPath));
const pkg = JSON.parse(read(path.join(root, 'packages/react/package.json')));

const v = (name) => {
  if (!(name in vars)) throw new Error(`gen-design: token ${name} not found`);
  return vars[name];
};
const code = (s) => `\`${s}\``;
// Wrap token names and package names in backticks, so Markdown shows them as code.
const inlineCode = (s) =>
  s.replace(/--px-[a-z0-9*-]+|"@pixxels\/[a-z-]+"/g, (m) => code(m.replace(/"/g, '')));
const table = (head, rows) =>
  [
    `| ${head.join(' | ')} |`,
    `| ${head.map(() => '---').join(' | ')} |`,
    ...rows.map((r) => `| ${r.join(' | ')} |`),
  ].join('\n');

/* ----------------------------------------------------------------- contrast */
const rgb = (hex) => {
  const h = hex.replace('#', '');
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
};
const lum = (hex) => {
  const [r, g, b] = rgb(hex).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a, b) => {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
};
const pairs = [
  ['Body text', 'on-surface', 'surface-container-lowest', 4.5],
  ['Supporting text', 'on-surface-variant', 'surface-container-lowest', 4.5],
  ['Primary button label', 'on-primary', 'primary', 4.5],
  ['Primary text on tint', 'on-primary-container', 'primary-container', 4.5],
  ['Error button label', 'on-error', 'error', 4.5],
  ['Error text on tint', 'on-error-container', 'error-container', 4.5],
  ['Field border', 'outline-strong', 'surface-container-lowest', 3],
].map(([use, fg, bg, need]) => {
  const r = ratio(v(`--px-color-${fg}`), v(`--px-color-${bg}`));
  return [use, code(fg), code(bg), `${r.toFixed(2)} : 1`, r >= need ? 'Pass' : 'Check'];
});

/* ------------------------------------------------------------------- colour */
const ROLE_USE = {
  primary: 'Main buttons, links, selected items and focus',
  'on-primary': 'Text and icons on a primary fill',
  'primary-container': 'Soft fills such as chips, tonal buttons and highlights',
  'on-primary-container': 'Text and icons on a primary container',
  success: 'Confirmed steps, success messages and positive badges',
  warning: 'Cautions and things that need a second look',
  error: 'Failed fields, error messages and delete actions',
  info: 'Helpful notes, tips and neutral information',
  background: 'The page behind everything',
  surface: 'Large, quiet areas such as sidebars',
  'surface-bright': 'Areas that should feel slightly lifted',
  'surface-container-lowest': 'Cards, fields and popovers',
  'surface-container-low': 'Sections inside a page',
  'surface-container': 'Default container fill',
  'surface-container-high': 'Hovered or raised containers',
  'surface-container-highest': 'The strongest container fill',
  'on-surface': 'Headings and body text',
  'on-surface-variant': 'Helper text, captions and icons',
  'outline-1': 'The softest divider',
  'outline-2': 'A line between outline-1 and outline-3',
  'outline-4': 'A line between outline-3 and outline-5',
  'outline-3': 'Field borders and dividers',
  'outline-5': 'The strongest line',
  'outline-strong': 'Border for inputs and controls',
  'control-track': 'The track behind a toggle or a tab list',
  'control-border-strong': 'A stronger border for controls',
  white: 'Fixed white. It does not change with roles',
  'control-border': 'Borders of checkboxes, radios and switches',
  'focus-ring': 'The halo around a focused control',
  scrim: 'The dimmed layer behind dialogs',
};
const statusUse = (n) => {
  const m = n.match(/^(on-)?(success|warning|error|info)(-container)?$/);
  if (!m) return null;
  const [, on, role, cont] = m;
  if (on && cont) return `Text and icons on a ${role} container`;
  if (on) return `Text and icons on a ${role} fill`;
  if (cont) return `Soft fill for ${role} messages`;
  return ROLE_USE[role];
};
const roleNames = Object.keys(tokens.semantic.color);
const roleRows = roleNames.map((n) => [
  code(`--px-color-${n}`),
  code(v(`--px-color-${n}`)),
  ROLE_USE[n] ||
    statusUse(n) ||
    (tokens.semantic.color[n].$description || '').replace(/\s*\d+(\.\d+)?:1.*$/, '') ||
    '',
]);
const rampNames = Object.keys(tokens.primitive.color).filter(
  (k) => !['black', 'white'].includes(k),
);
const shades = Object.keys(tokens.primitive.color.primary).filter((s) => /^\d+$/.test(s));

/* --------------------------------------------------------------------- type */
const sizes = ['lg', 'md', 'sm'];
const typeRows = [];
for (const [group, steps] of Object.entries(tokens.text)) {
  for (const s of sizes) {
    if (!steps[s]) continue;
    const p = `--px-text-${group}-${s}`;
    typeRows.push([
      code(`${group}-${s}`),
      v(`${p}-size`),
      v(`${p}-line-height`),
      v(`${p}-weight`),
      v(`${p}-weight-emphasized`),
    ]);
  }
}

/* ------------------------------------------------------------ spacing etc. */
const keysOf = (obj) => Object.keys(obj).filter((k) => !k.startsWith('$'));
const spaceRows = keysOf(tokens.space).map((k) => [code(`--px-space-${k}`), v(`--px-space-${k}`)]);
const radiusRows = keysOf(tokens.radius).map((k) => [
  code(`--px-radius-${k}`),
  v(`--px-radius-${k}`),
]);
const borderRows = keysOf(tokens['border-width']).map((k) => [
  code(`--px-border-width-${k}`),
  v(`--px-border-width-${k}`),
]);
const sizeRows = [
  'control-sm',
  'control-md',
  'control-lg',
  'icon-xs',
  'icon-sm',
  'icon-md',
  'icon-lg',
  'icon-xl',
].map((k) => [code(`--px-size-${k}`), v(`--px-size-${k}`)]);
const shadowRows = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'].map((k) => [
  code(`--px-shadow-down-${k}`),
  code(v(`--px-shadow-down-${k}`)),
]);
const grid = (d) =>
  `${v(`--px-grid-${d}-columns`)} columns, ${v(`--px-grid-${d}-gutter`)} gutter` +
  (`--px-grid-${d}-margin` in vars ? `, ${v(`--px-grid-${d}-margin`)} margin` : '') +
  (`--px-grid-${d}-column-width` in vars ? `, ${v(`--px-grid-${d}-column-width`)} columns` : '');

/* --------------------------------------------------------------- components */
const compRows = manifest.components.map((c) => [
  code(c.name),
  c.summary ? c.summary.replace(/\|/g, '\\|') : '',
  `[docs](${c.docs})`,
]);

/* ----------------------------------------------------------------- document */
const md = `# Pixxels Design System

> How Pixxels looks and behaves, in one file. Written for designers, developers and AI coding tools.
> Generated from the source by \`apps/site/scripts/gen-design.mjs\`. Do not edit by hand: change the tokens, the docs or the script, then rebuild.

Pixxels is a design system with a Figma library and matching code. The tokens, components and icons are the same in both, so designers and developers build from one source.

| | |
| --- | --- |
| Version | ${pkg.version} |
| Documentation | ${SITE}/docs/ |
| Figma library | ${FIGMA || 'Not published yet'} |
| Source code | ${GITHUB} |
| Packages | ${code('@pixxels/react')}, ${code('@pixxels/tokens')}, ${code('@pixxels/icons')}, ${code('@pixxels/web')} |
| Licence | Source-available, not open source. See [LICENSE](LICENSE). |

## Principles

When two options both look fine, these six ideas help pick one. Each comes with a question to ask.

${table(
  ['Principle', 'In short', 'Ask yourself'],
  [
    [
      'Calm first',
      'Neutral surfaces, thin lines and one strong colour, so content stands out.',
      'Is there one thing on this screen that should stand out, and does it?',
    ],
    [
      'One source of truth',
      'Every colour, size and space is a token. Figma and code read the same values.',
      'Is every colour, size and space a token, and not a number I typed?',
    ],
    [
      'Simple before clever',
      'A component does one job with few options.',
      'Can I take an option away and still get the job done?',
    ],
    [
      'Clear states',
      'Hover, focus, disabled and error always look different from the normal state.',
      'Could someone tell the state without reading the label?',
    ],
    [
      'Usable by everyone',
      'Keyboard, screen readers and low vision are part of the design from the start.',
      'Can I do this with the keyboard alone, and does a screen reader say what it is?',
    ],
    [
      'Built to be changed',
      'Teams can add their own colours and keep the same structure.',
      'If a team changes the colours, does this still work?',
    ],
  ],
)}

When two principles disagree, keep what people need to act on, and quiet everything else.

## Rules for building with Pixxels

These apply to people and to AI tools alike.

${manifest.rules.map((r) => `- ${inlineCode(r)}`).join('\n')}
- Use sentence case for titles, buttons and labels, and start a button label with a verb that says what happens.
- Never use colour alone to say something. Add a word or an icon.
- Every interactive element must be reachable and usable with the keyboard, with a visible focus ring.

Install and set up:

\`\`\`bash
${manifest.install}
\`\`\`

\`\`\`js
${manifest.setup.join('\n')}
\`\`\`

## Colour

Colour has two layers. **Ramps** are the raw shades. **Roles** give a shade a job. Components read roles, never raw shades, so changing a role re-colours everything that uses it. Each fill role has an ${code('on-')} role for the text and icons that sit on it. Always use the two together.

Ramps: ${rampNames.map(code).join(', ')}. Shades run ${shades.join(', ')} (${code('neutral')} also has 150). There are also ${code('black')} and ${code('white')} alpha ramps (for example ${code('--px-color-black-a10')}). Ramp tokens follow the pattern ${code('--px-color-<ramp>-<shade>')}.

The brand colour is ${code('primary')}. There is no secondary or tertiary colour. Status colours are ${code('success')}, ${code('warning')}, ${code('error')} and ${code('info')}, each with a solid role, a container role and an ${code('on-')} role for each.

${table(['Role token', 'Value', 'Use'], roleRows)}

## Typography

The typeface is ${code('Nunito Sans')} (${code('--px-font-family')}). Weights: regular ${v('--px-font-weight-regular')}, medium ${v('--px-font-weight-medium')}, semibold ${v('--px-font-weight-semibold')}, bold ${v('--px-font-weight-bold')}. Use the type tokens, not raw sizes.

${table(['Style', 'Size', 'Line height', 'Weight', 'Emphasised weight'], typeRows)}

Each style is a set of four tokens: ${code('--px-text-<group>-<size>-size')}, ${code('-line-height')}, ${code('-weight')} and ${code('-weight-emphasized')}.

## Spacing

Space comes from one scale. Use ${code('--px-space-<n>')} for padding, margins and gaps.

${table(['Token', 'Value'], spaceRows)}

## Radius

${table(['Token', 'Value'], radiusRows)}

## Border width

${table(['Token', 'Value'], borderRows)}

## Sizes

Controls come in three heights. Icons come in five sizes.

${table(['Token', 'Value'], sizeRows)}

## Elevation

Shadows show layers. Use the down shadows for raised surfaces. Matching ${code('--px-shadow-up-*')} tokens exist for surfaces that cast upward.

${table(['Token', 'Value'], shadowRows)}

## Layout grid

- Desktop: ${grid('desktop')}
- Tablet: ${grid('tablet')}
- Mobile: ${grid('mobile')}

## States

Every interactive component uses the same states, so the same kind of control behaves the same way everywhere.

${table(
  ['State', 'What changes'],
  [
    ['Enabled', 'The resting look.'],
    [
      'Hover',
      `Buttons and chips get a soft shadow (${code('--px-shadow-down-md')}). It never changes size.`,
    ],
    ['Focus', `A halo from ${code('--px-color-focus-ring')} appears around the control.`],
    ['Pressed', 'The hover shadow goes, so the control looks pushed in.'],
    ['Disabled', 'The control fades to 60 percent opacity and ignores input.'],
    [
      'Error',
      'A red border and tint, and a message below that says how to fix the problem, in text.',
    ],
  ],
)}

\`\`\`css
.control:hover:not(:disabled)  { box-shadow: var(--px-shadow-down-md); }
.control:active:not(:disabled) { box-shadow: none; }
.control:focus-visible         { box-shadow: 0 0 0 4px var(--px-color-focus-ring); }
.control:disabled              { opacity: 0.6; cursor: not-allowed; }
\`\`\`

## Accessibility

Pixxels aims to meet WCAG 2.2 level AA. That is a goal the system is designed and tested towards, not a certificate, and the system has not had an outside audit. Components still need to be checked in your own product, because content and layout change the result.

- Text needs a contrast ratio of at least 4.5 : 1 (3 : 1 for large text). The edge of a control, or an icon that carries meaning, needs at least 3 : 1.
- Use the real control. A button, link or field from the system already works with a keyboard and a screen reader.
- Fields have visible labels. Icon-only buttons have a name for screen readers.
- Text can grow and layouts can reflow. Check screens at 200 percent zoom.
- Motion is small and respects ${code('prefers-reduced-motion')}.

Contrast of the main pairs, calculated from the token values when this file is built:

${table(['Use', 'Text', 'Background', 'Ratio', 'AA'], pairs)}

## Content and writing

Write the way a helpful colleague would talk: plain, calm and direct.

- Say what happens. A label that names the result, such as "Delete project", beats "OK".
- Use the person's words, not the system's.
- Be brief. One idea to a sentence.
- Do not blame. Say what went wrong and how to fix it.
- Error messages say what went wrong, then how to fix it, next to the field.
- Empty states explain why they are empty and offer one next step.
- Use the same word for the same thing everywhere.
- Write dates as DD/MM/YYYY. Use numerals for numbers: "3 files", not "three files".
- Link text makes sense on its own. Write "See the grid values", not "Click here".

## Components

${manifest.components.length} exports from ${code('@pixxels/react')}. Import them by name, for example ${code("import { Button } from '@pixxels/react'")}. The full props, types and defaults of every component are in [components.json](${SITE}/components.json).

${table(['Component', 'Summary', 'Docs'], compRows)}

## Design and code stay in sync

${code('packages/tokens/src/tokens.json')} is the source of truth for the code, and it mirrors the Figma file. The tokens package builds the CSS variables, JSON and TypeScript from it. To change a value, change the token, then rebuild.

## More for AI tools

- [llms.txt](${SITE}/llms.txt): a short index of the docs
- [llms-full.txt](${SITE}/llms-full.txt): all documentation in one file
- [components.json](${SITE}/components.json): every component with its props, types, defaults and tokens
`;

fs.writeFileSync(path.join(root, 'DESIGN.md'), md);
fs.writeFileSync(path.join(out, 'DESIGN.md'), md);

// Format it the same way as the rest of the repository, if Prettier is installed.
try {
  const { execFileSync } = await import('node:child_process');
  execFileSync('npx', ['--no-install', 'prettier', '--write', path.join(root, 'DESIGN.md')], {
    stdio: 'ignore',
    shell: process.platform === 'win32',
  });
  fs.copyFileSync(path.join(root, 'DESIGN.md'), path.join(out, 'DESIGN.md'));
} catch {}

console.log(`gen-design: DESIGN.md written (${md.split('\n').length} lines).`);
