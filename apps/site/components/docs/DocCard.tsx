import Link from 'next/link';
import type { ReactNode } from 'react';
import { ArrowRight } from '../icons';
import PvScale from './PvScale';

/** The one card used across the docs: a grey picture area, a title and a short line. */
export function DocCard({
  href,
  title,
  desc,
  children,
}: {
  href: string;
  title: string;
  desc: string;
  children: ReactNode;
}) {
  return (
    <Link className="dc" href={href}>
      <div className="dc-pv" aria-hidden="true">
        <PvScale>{children}</PvScale>
      </div>
      <div className="dc-txt">
        <b>{title}</b>
        <span>{desc}</span>
      </div>
      <ArrowRight className="dc-go" size={18} aria-hidden="true" />
    </Link>
  );
}

/** Cards in rows of the same size: 1 on a phone, 2 on a tablet, 3 on a laptop, 4 on a wide screen. */
export function DocGrid({ children }: { children: ReactNode }) {
  return <div className="dc-grid">{children}</div>;
}
