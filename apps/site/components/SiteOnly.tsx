'use client';
import { usePathname } from 'next/navigation';

/** Renders its children on the landing site only. The docs have their own header, so the landing chrome is left out there. */
export default function SiteOnly({ children }: { children: React.ReactNode }) {
  const p = usePathname() || '';
  return /(^|\/)docs(\/|$)/.test(p) ? null : <>{children}</>;
}
