import type { Metadata } from 'next';
import './docs.css';
import DocsShell from '@/components/docs/DocsShell';

export const metadata: Metadata = {
  title: { default: 'Docs · Pixxels Design System', template: '%s · Pixxels docs' },
};

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return <DocsShell>{children}</DocsShell>;
}
