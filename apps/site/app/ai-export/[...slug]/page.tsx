import { notFound } from 'next/navigation';
import { PAGES } from '@/components/docs/pages';
import { FlatTabs } from '@/components/docs/FlatTabs';

/**
 * Build-time helper for the AI files (llms.txt and the .md copies of each page).
 * It prints each docs page with every tab shown, so the text can be collected.
 * `scripts/gen-ai.mjs` reads these pages and then deletes them from the output.
 */
export const dynamicParams = false;
export const metadata = { robots: { index: false, follow: false } };
export function generateStaticParams() {
  return Object.keys(PAGES).map((s) => ({ slug: s.split('/') }));
}
export default async function AiExportPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const Page = PAGES[slug.join('/')];
  if (!Page) notFound();
  return (
    <main id="main">
      <article className="dx-article">
        <FlatTabs>
          <Page />
        </FlatTabs>
      </article>
    </main>
  );
}
