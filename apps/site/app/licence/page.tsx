import type { Metadata } from 'next';
import { Alert } from '@/components/ui';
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
          <p>Use Pixxels in your own work. Please do not resell it or claim it as your own.</p>
        </div>
      </div>
      <article className="doc">
        <div className="notice">
          <Alert status="warning" heading="Draft, not legal advice">
            This is a plain-language summary of a draft licence (v0.1). It has not been reviewed by
            a lawyer. Check the full text before relying on it. The full text is in the LICENSE file
            in the repository.
          </Alert>
        </div>
        <h2>You may</h2>
        <ul>
          <li>Use Pixxels in your own products and projects.</li>
          <li>Modify it to fit your needs.</li>
          <li>Keep a personal fork so you can contribute changes back.</li>
        </ul>
        <h2>You may not</h2>
        <ul>
          <li>Sell, resell or sublicense Pixxels.</li>
          <li>Redistribute it on its own as a download.</li>
          <li>Use it to make another design system.</li>
          <li>Rebrand it or claim you made it.</li>
          <li>Remove the copyright and licence notices.</li>
        </ul>
        <h2>Third-party parts</h2>
        <p>
          Phosphor Icons and Nunito Sans keep their own licences. See THIRD-PARTY-NOTICES in the
          repository.
        </p>
        <h2>Ownership</h2>
        <p>
          Pixxels is copyright Roghith JM, who keeps all rights not listed above. For questions or
          permission requests, open an issue on GitHub.
        </p>
        <p style={{ marginTop: 24 }}>
          <a
            href={`${GITHUB}/blob/main/LICENSE`}
            target="_blank"
            rel="noreferrer"
            style={{ fontWeight: 700, color: 'var(--px-color-primary-700)' }}
          >
            Read the full LICENSE on GitHub →
          </a>
        </p>
      </article>
    </>
  );
}
