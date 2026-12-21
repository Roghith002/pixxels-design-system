import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalDoc';

export const metadata: Metadata = { title: 'Contributor agreement · Pixxels Design System' };

export default function Page() {
  return (
    <LegalPage
      id="contributing"
      title="Contributor"
      accent="agreement"
      lede="The terms for sending changes to Pixxels."
    />
  );
}
