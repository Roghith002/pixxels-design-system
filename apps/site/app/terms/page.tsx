import type { Metadata } from 'next';
import { LegalDoc, RelatedLegal } from '@/components/LegalDoc';
export const metadata: Metadata = { title: 'Terms and conditions · Pixxels Design System' };

export default function Terms() {
  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <span className="eyebrow" style={{ color: 'var(--px-color-primary-200)' }}>
            Terms and conditions
          </span>
          <h1>Terms of use</h1>
          <p>The rules for using this website and the Pixxels Design System.</p>
        </div>
      </div>
      <article className="doc">
        <LegalDoc id="terms" />
        <RelatedLegal current="/terms/" />
      </article>
    </>
  );
}
