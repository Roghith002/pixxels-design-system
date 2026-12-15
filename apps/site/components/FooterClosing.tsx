'use client';
import { useEffect, useState } from 'react';
import FooterTunnel from './FooterTunnel';

/**
 * The closing block in two layouts so the choice can be made by eye.
 * Default is the split layout. Add ?closing=full to the address for the full-width one.
 */
export default function FooterClosing({ href, arrow }: { href: string; arrow: React.ReactNode }) {
  const [mode, setMode] = useState<'split' | 'full'>('split');
  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get('closing');
    if (q === 'full' || q === 'b') setMode('full');
  }, []);

  const text = (
    <>
      <h2 className="fc__h">
        Start building
        <br />
        with Pixxels.
      </h2>
      <p className="fc__p">Read the code, try the components and make them yours.</p>
      <a className="fc__go" href={href} target="_blank" rel="noreferrer">
        <span>View on GitHub</span>
        {arrow}
      </a>
    </>
  );
  const head = (a: string, b: string) => (
    <div className="fc__head">
      <span>{a}</span>
      <span>{b}</span>
    </div>
  );

  if (mode === 'full') {
    return (
      <div className="fc fc--full">
        {head('The system, in flight', '[01]')}
        <div className="fc__stage">
          <FooterTunnel />
        </div>
        <div className="fc__plate">{text}</div>
      </div>
    );
  }
  return (
    <div className="fc fc--split">
      <div className="fc__cell">
        {head('Start', '[01]')}
        <div className="fc__body">{text}</div>
      </div>
      <div className="fc__cell">
        {head('The system, in flight', '[02]')}
        <div className="fc__stage">
          <FooterTunnel />
        </div>
      </div>
    </div>
  );
}
