'use client';
import { useState } from 'react';
export default function CopyBtn() {
  const [ok, setOk] = useState(false);
  return (
    <button
      className="btn btn-filled btn-sm"
      onClick={() => {
        navigator.clipboard?.writeText('npm install @pixxels/react');
        setOk(true);
        setTimeout(() => setOk(false), 1500);
      }}
    >
      {ok ? 'Copied' : 'Copy'}
    </button>
  );
}
