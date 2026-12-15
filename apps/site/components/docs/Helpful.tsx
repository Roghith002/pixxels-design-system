'use client';
import { useState } from 'react';
import { GITHUB } from '@/lib/base';

/** "Was this page helpful?" Nothing is sent anywhere; "No" opens a pre-filled GitHub issue. */
export default function Helpful({ title }: { title: string }) {
  const [vote, setVote] = useState<'yes' | 'no' | null>(null);
  const issue = `${GITHUB}/issues/new?title=${encodeURIComponent(`Docs feedback: ${title}`)}`;
  return (
    <div className="dx-help" role="group" aria-label="Page feedback">
      <b>Was this page helpful?</b>
      {vote === null && (
        <span className="dx-help__btns">
          <button type="button" onClick={() => setVote('yes')}>
            Yes
          </button>
          <button type="button" onClick={() => setVote('no')}>
            No
          </button>
        </span>
      )}
      {vote === 'yes' && <span aria-live="polite">Thanks, glad it helped.</span>}
      {vote === 'no' && (
        <span aria-live="polite">
          Sorry about that.{' '}
          <a href={issue} target="_blank" rel="noreferrer">
            Tell us what is missing
          </a>
        </span>
      )}
    </div>
  );
}
