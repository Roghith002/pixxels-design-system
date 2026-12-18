import type { Metadata } from 'next';
import { LegalDoc, RelatedLegal } from '@/components/LegalDoc';
import { GITHUB } from '@/lib/base';
export const metadata: Metadata = { title: 'Licence · Pixxels Design System' };

export default function Licence() {
  return (
    <>
      <div className="page-hero">
        <div className="wrap">
          <span className="eyebrow" style={{ color: 'var(--px-color-primary-200)' }}>
            Licence
          </span>
          <h1>Free to use and modify</h1>
          <p>
            Use Pixxels in your own work, personal or commercial. Please do not resell it or claim
            it as your own.
          </p>
        </div>
      </div>
      <article className="doc">
        <section className="legal-summary" aria-labelledby="in-short">
          <h2 id="in-short">In short</h2>
          <p>This summary is for convenience. The full agreement below is the part that counts.</p>
          <h3>You may</h3>
          <ul>
            <li>
              Use Pixxels in personal, educational, freelance, agency and commercial projects,
              including client work.
            </li>
            <li>Modify it to fit your product.</li>
            <li>Duplicate the Figma library into your own workspace and build on it.</li>
            <li>Use it without credit. Credit is appreciated.</li>
          </ul>
          <h3>You may not, without written permission</h3>
          <ul>
            <li>
              Sell, sublicense or redistribute the original Pixxels resources as a standalone
              product.
            </li>
            <li>Offer Pixxels as your own template, UI kit, design system or component library.</li>
            <li>Remove copyright or licence notices, or claim you made it.</li>
            <li>Suggest that Pixxels endorses or is affiliated with your product.</li>
          </ul>
          <p>
            Pixxels is source-available. It is not open source as defined by the Open Source
            Initiative.
          </p>
        </section>
        <LegalDoc id="licence" />
        <p style={{ marginTop: 24 }}>
          <a
            href={`${GITHUB}/blob/main/LICENSE`}
            target="_blank"
            rel="noreferrer"
            style={{ fontWeight: 700, color: 'var(--px-color-primary-700)' }}
          >
            Read the LICENSE file on GitHub →
          </a>
        </p>
        <RelatedLegal current="/licence/" />
      </article>
    </>
  );
}
