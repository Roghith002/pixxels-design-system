import { notFound } from 'next/navigation';
import { PAGES } from '@/components/docs/pages';
import { pageFor } from '@/lib/docs';

export const dynamicParams = false;
export function generateStaticParams() {
  return Object.keys(PAGES).map((s) => ({ slug: s.split('/') }));
}
export async function generateMetadata({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const p = pageFor(slug.join('/'));
  // Several groups have a page called Overview, so the group name makes the tab title clear.
  const title = p?.title === 'Overview' ? `${slug[0].replace(/-/g, ' ')} overview` : p?.title;
  return p ? { title: title!.charAt(0).toUpperCase() + title!.slice(1), description: p.desc } : {};
}
export default async function DocPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const Page = PAGES[slug.join('/')];
  if (!Page) notFound();
  return <Page />;
}
