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
  return p ? { title: p.title, description: p.desc } : {};
}
export default async function DocPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const Page = PAGES[slug.join('/')];
  if (!Page) notFound();
  return <Page />;
}
