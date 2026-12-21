'use client';
import { useState } from 'react';
import { GITHUB } from '@/lib/base';

/**
 * The feedback row at the end of a docs page. "Was this page helpful?" sends nothing anywhere;
 * "No" opens a pre-filled GitHub issue. The edit and report links are always shown.
 */
export default function Helpful({
  title,
  vote: showVote = true,
}: {
  title: string;
  vote?: boolean;
}) {
  const [vote, setVote] = useState<'yes' | 'no' | null>(null);
  const issue = `${GITHUB}/issues/new?title=${encodeURIComponent(`Docs feedback: ${title}`)}`;
  return (
    <div className="dx-end__row">
      {showVote ? (
        <div className="dx-end__vote" role="group" aria-label="Page feedback">
          <b>Was this page helpful?</b>
          {vote === null && (
            <span className="dx-end__btns">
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
      ) : (
        <span className="dx-end__q">Found a mistake or something missing?</span>
      )}
      <div className="dx-end__links">
        <a
          href={`${GITHUB}/edit/main/apps/site/components/docs/pages`}
          target="_blank"
          rel="noreferrer"
        >
          Edit on GitHub
        </a>
        <a href={`${GITHUB}/issues`} target="_blank" rel="noreferrer">
          Report an issue
        </a>
      </div>
    </div>
  );
}
