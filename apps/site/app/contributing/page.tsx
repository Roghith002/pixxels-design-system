import type { Metadata } from 'next';
import { LegalDoc, RelatedLegal } from '@/components/LegalDoc';
export const metadata: Metadata = { title: 'Contributor agreement · Pixxels Design System' };

export default function Page() {
  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <span className="eyebrow" style={{ color: 'var(--px-color-primary-200)' }}>
            Contributor agreement
          </span>
          <h1>Contributor agreement</h1>
          <p>The terms for sending changes to Pixxels.</p>
        </div>
      </div>
      <article className="doc">
        <LegalDoc id="contributing" />
        <RelatedLegal current="/contributing/" />
      </article>
    </>
  );
}
