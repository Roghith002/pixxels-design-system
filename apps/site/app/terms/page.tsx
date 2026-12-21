import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalDoc';

export const metadata: Metadata = { title: 'Terms and conditions · Pixxels Design System' };

export default function Page() {
  return (
    <LegalPage
      id="terms"
      title="Terms of"
      accent="use"
      lede="The rules for using this website and the Pixxels Design System."
    />
  );
}
