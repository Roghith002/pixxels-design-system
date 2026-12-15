import type { Metadata } from 'next';
import { Alert } from '@/components/ui';
import { GITHUB } from '@/lib/base';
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
          <p>The simple rules for using this website and the Pixxels Design System.</p>
        </div>
      </div>
      <article className="doc">
        <div className="notice">
          <Alert status="warning" heading="Draft, not legal advice">
            These terms are a plain-language draft. They have not been reviewed by a lawyer. Read
            them before relying on them.
          </Alert>
        </div>
        <h2>Using Pixxels</h2>
        <p>
          Pixxels is free to use and modify in your own work. The licence page lists what you may
          and may not do, and it is the part that applies to the code, tokens and icons.
        </p>
        <h2>As is</h2>
        <p>
          Pixxels is provided as it is, without any promise that it fits your needs or is free of
          mistakes. You are responsible for testing it, including for accessibility, before you use
          it in your own product.
        </p>
        <h2>Third-party parts</h2>
        <p>
          Phosphor Icons and Nunito Sans keep their own licences. See THIRD-PARTY-NOTICES in the
          repository.
        </p>
        <h2>This website</h2>
        <p>
          This website shows the design system and its documentation. Its content may change without
          notice. If you email the address shown in the footer, your message and email address are
          used only to reply to you.
        </p>
        <h2>Contact</h2>
        <p>For questions about Pixxels or these terms, open an issue on GitHub.</p>
        <p style={{ marginTop: 24 }}>
          <a
            href={`${GITHUB}/issues`}
            target="_blank"
            rel="noreferrer"
            style={{ fontWeight: 700, color: 'var(--px-color-primary-700)' }}
          >
            Open an issue on GitHub →
          </a>
        </p>
      </article>
    </>
  );
}
