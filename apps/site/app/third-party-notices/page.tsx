import type { Metadata } from 'next';
import { LegalDoc, RelatedLegal } from '@/components/LegalDoc';
export const metadata: Metadata = { title: 'Third-party notices · Pixxels Design System' };

export default function Page() {
  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <span className="eyebrow" style={{ color: 'var(--px-color-primary-200)' }}>
            Third-party notices
          </span>
          <h1>Third-party notices</h1>
          <p>The other people's work that Pixxels is built on, and its licences.</p>
        </div>
      </div>
      <article className="doc">
        <LegalDoc id="third-party-notices" />
        <RelatedLegal current="/third-party-notices/" />
      </article>
    </>
  );
}
