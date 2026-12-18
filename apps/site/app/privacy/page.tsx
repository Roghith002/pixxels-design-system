import type { Metadata } from 'next';
import { LegalDoc, RelatedLegal } from '@/components/LegalDoc';
export const metadata: Metadata = { title: 'Privacy policy · Pixxels Design System' };

export default function Page() {
  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <span className="eyebrow" style={{ color: 'var(--px-color-primary-200)' }}>
            Privacy policy
          </span>
          <h1>Privacy policy</h1>
          <p>What the website collects, what it does not, and who to ask.</p>
        </div>
      </div>
      <article className="doc">
        <LegalDoc id="privacy" />
        <RelatedLegal current="/privacy/" />
      </article>
    </>
  );
}
