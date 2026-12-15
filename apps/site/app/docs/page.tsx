import type { Metadata } from 'next';
import { PAGES } from '@/components/docs/pages';
export const metadata: Metadata = { title: 'Get started' };
export default function DocsHome() {
  const Page = PAGES['get-started'];
  return <Page />;
}
