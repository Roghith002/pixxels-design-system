'use client';
import { useEffect, useRef, useState } from 'react';

/** A token name that copies itself when pressed. */
export default function TokenChip({ token, swatch }: { token: string; swatch?: boolean }) {
  const [done, setDone] = useState(false);
  const t = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(() => () => clearTimeout(t.current), []);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(token);
      setDone(true);
      clearTimeout(t.current);
      t.current = setTimeout(() => setDone(false), 1500);
    } catch {
      /* clipboard blocked: the name stays selectable */
    }
  };
  return (
    <button type="button" className="dx-tokchip" onClick={copy} aria-label={`Copy ${token}`}>
      {swatch && (
        <i className="dx-tok__sw" style={{ background: `var(--px-${token})` }} aria-hidden="true" />
      )}
      <code>{token}</code>
      <span className="dx-tokchip__hint" aria-live="polite">
        {done ? 'Copied' : 'Copy'}
      </span>
    </button>
  );
}
