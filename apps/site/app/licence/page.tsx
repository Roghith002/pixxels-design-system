import type { Metadata } from 'next';
import { LegalPage } from '@/components/LegalDoc';
import { GITHUB } from '@/lib/base';

export const metadata: Metadata = { title: 'Licence · Pixxels Design System' };

function Summary() {
  return (
    <section className="lg__sum" aria-labelledby="in-short">
      <h2 id="in-short">In short</h2>
      <p>This summary is for convenience. The full agreement below is the part that counts.</p>
      <div className="lg__sum-grid">
        <div>
          <b>You may</b>
          <ul>
            <li>
              Use Pixxels in personal, educational, freelance, agency and commercial projects,
              including client work.
            </li>
            <li>Modify it to fit your product.</li>
            <li>Duplicate the Figma library into your own workspace and build on it.</li>
            <li>Use it without credit. Credit is appreciated.</li>
          </ul>
        </div>
        <div>
          <b>You may not, without written permission</b>
          <ul>
            <li>
              Sell, sublicense or redistribute the original Pixxels resources as a standalone
              product.
            </li>
            <li>Offer Pixxels as your own template, UI kit, design system or component library.</li>
            <li>Remove copyright or licence notices, or claim you made it.</li>
            <li>Suggest that Pixxels endorses or is affiliated with your product.</li>
          </ul>
        </div>
      </div>
      <p className="lg__sum-note">
        Pixxels is source-available. It is not open source as defined by the Open Source Initiative.{' '}
        <a href={`${GITHUB}/blob/main/LICENSE`} target="_blank" rel="noreferrer">
          Read the LICENSE file on GitHub
        </a>
        .
      </p>
    </section>
  );
}

export default function Licence() {
  return (
    <LegalPage
      id="licence"
      title="Free to use and"
      accent="modify"
      lede="Use Pixxels in your own work, personal or commercial. Please do not resell it or claim it as your own."
      summary={<Summary />}
    />
  );
}
