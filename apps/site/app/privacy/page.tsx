import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalDoc';

export const metadata: Metadata = { title: 'Privacy policy · Pixxels Design System' };

export default function Page() {
  return (
    <LegalPage
      id="privacy"
      title="Privacy"
      accent="policy"
      lede="What the website collects, what it does not, and who to ask."
    />
  );
}
