import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalDoc';

export const metadata: Metadata = { title: 'Third-party notices · Pixxels Design System' };

export default function Page() {
  return (
    <LegalPage
      id="third-party-notices"
      title="Third-party"
      accent="notices"
      lede="The work of others that Pixxels is built on, and the licence each part comes with."
    />
  );
}
