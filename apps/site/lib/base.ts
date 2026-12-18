/** Prefix for files in /public so images work on GitHub Pages sub-paths. */
export const BASE = process.env.NEXT_PUBLIC_BASE_PATH || '';
export const asset = (p: string) => `${BASE}${p}`;
/** Where the docs are published. Used in the files made for AI tools. */
export const SITE_URL = 'https://roghith002.github.io/pixxels-design-system';
export const GITHUB = 'https://github.com/Roghith002/pixxels-design-system';
/** Designer's portfolio. Leave empty until the address is known; the footer then shows the name without a link. */
export const PORTFOLIO = '';
/** Paste the Pixxels Figma Community link between the quotes to switch the Figma buttons on. */
export const FIGMA_COMMUNITY_URL = '';
