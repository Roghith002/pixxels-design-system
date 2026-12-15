'use client';
import { useEffect, useRef, useState } from 'react';

export default function CopyButton({ text }: { text: string }) {
  const [done, setDone] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setDone(true);
      clearTimeout(t.current);
      t.current = setTimeout(() => setDone(false), 1800);
    } catch {
      /* clipboard blocked: the text stays selectable */
    }
  };
  return (
    <>
      <button type="button" className="dx-code__copy" onClick={copy} aria-label="Copy code">
        {done ? 'Copied' : 'Copy'}
      </button>
      <span className="dx-sr" role="status">
        {done ? 'Code copied' : ''}
      </span>
    </>
  );
}
