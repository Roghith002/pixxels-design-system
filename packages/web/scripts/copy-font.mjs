// Writes dist/font.css. It only points at the Nunito Sans package, so the font files are not copied into every build.
import { writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(dirname(fileURLToPath(import.meta.url)), '..', 'dist');
mkdirSync(dist, { recursive: true });
writeFileSync(
  join(dist, 'font.css'),
  "/* The Pixxels typeface, Nunito Sans. Load it once, next to styles.css. */\n@import '@fontsource-variable/nunito-sans/index.css';\n",
);
