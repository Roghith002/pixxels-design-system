// After the Vite build: ship the Nunito Sans font files next to styles.css (not inlined as base64),
// and put their @font-face rules at the top of dist/styles.css.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const pkgDir = dirname(
  createRequire(import.meta.url).resolve('@fontsource-variable/nunito-sans/package.json'),
);
const fontCss = readFileSync(join(pkgDir, 'wght.css'), 'utf8');
const files = [...fontCss.matchAll(/url\(\.\/files\/([^)]+\.woff2)\)/g)].map((m) => m[1]);
mkdirSync(join(root, 'dist/fonts'), { recursive: true });
for (const f of files) copyFileSync(join(pkgDir, 'files', f), join(root, 'dist/fonts', f));
const rewritten = fontCss.replace(/url\(\.\/files\//g, 'url(./fonts/');
const stylesPath = join(root, 'dist/styles.css');
writeFileSync(
  stylesPath,
  `/* Nunito Sans (SIL Open Font License 1.1) */\n${rewritten}\n${readFileSync(stylesPath, 'utf8')}`,
);
console.log(`fonts: copied ${files.length} font files`);
