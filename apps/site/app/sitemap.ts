import type { MetadataRoute } from 'next';
import { ALL_PAGES } from '@/lib/docs';
import { SITE_URL } from '@/lib/base';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    '',
    'licence',
    'terms',
    'privacy',
    'contributing',
    'third-party-notices',
    'docs',
    ...ALL_PAGES.map((p) => `docs/${p.slug}`),
  ];
  return pages.map((p) => ({ url: `${SITE_URL}/${p}${p ? '/' : ''}` }));
}
