import type { ReactNode, ButtonHTMLAttributes } from 'react';
type BtnProps = {
  variant?: 'filled' | 'tonal' | 'outline' | 'text';
  size?: 'lg' | 'md' | 'sm';
  href?: string;
  onDark?: boolean;
  state?: 'hover' | 'pressed' | 'focused' | 'disabled';
  children: ReactNode;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'>;
export function Btn({
  variant = 'filled',
  size = 'md',
  href,
  onDark,
  state,
  children,
  className = '',
  ...rest
}: BtnProps) {
  const cls = `btn btn-${variant} ${size === 'lg' ? 'btn-lg' : size === 'sm' ? 'btn-sm' : ''} ${onDark ? 'btn-on-dark' : ''} ${state && state !== 'disabled' ? 'is-' + state : ''} ${className}`;
  if (href)
    return (
      <a className={cls} href={href}>
        {children}
      </a>
    );
  return (
    <button className={cls} disabled={state === 'disabled'} {...rest}>
      {children}
    </button>
  );
}
export function Eyebrow({ children, color }: { children: ReactNode; color?: string }) {
  return (
    <span className="t-eyebrow" style={color ? { color } : undefined}>
      {children}
    </span>
  );
}
export function SectionHeader({
  n,
  label,
  title,
  lede,
  dark,
  accent,
}: {
  n: string;
  label: string;
  title: ReactNode;
  lede: string;
  dark?: boolean;
  accent?: boolean;
}) {
  return (
    <header className="section-header">
      <Eyebrow
        color={dark ? 'var(--px-primary-100)' : accent ? 'var(--px-color-primary)' : undefined}
      >
        {n} — {label}
      </Eyebrow>
      <h2 className="t-display-m" style={{ color: dark ? '#fff' : undefined }}>
        {title}
      </h2>
      <p className="t-lede" style={dark ? { color: 'var(--px-primary-100)' } : undefined}>
        {lede}
      </p>
    </header>
  );
}
type PatternKind =
  | 'columns'
  | 'dots'
  | 'baseline'
  | 'mosaic'
  | 'rings'
  | 'cross'
  | 'halftone'
  | 'layers'
  | 'timeline'
  | 'stairs'
  | 'burst'
  | 'dissolve';
const PAT: Record<PatternKind, string> = {
  columns: 'repeating-linear-gradient(90deg,rgba(122,62,237,.07) 0 1px,transparent 1px 108px)',
  dots: 'radial-gradient(rgba(122,62,237,.18) 1.2px,transparent 1.4px) 0 0/24px 24px',
  baseline: 'repeating-linear-gradient(0deg,rgba(122,62,237,.08) 0 1px,transparent 1px 24px)',
  mosaic:
    'linear-gradient(90deg,rgba(122,62,237,.07) 50%,transparent 50%) 0 0/48px 48px,linear-gradient(0deg,rgba(122,62,237,.05) 50%,transparent 50%) 0 0/48px 48px',
  rings:
    'repeating-radial-gradient(circle at 85% 20%,rgba(122,62,237,.09) 0 1.5px,transparent 1.5px 56px)',
  cross:
    'linear-gradient(rgba(18,18,18,.06),rgba(18,18,18,.06)) 0 0/1px 100% repeat-x,linear-gradient(rgba(18,18,18,.06),rgba(18,18,18,.06)) 0 0/100% 1px repeat-y',
  halftone: 'radial-gradient(rgba(122,62,237,.16) 2.5px,transparent 3px) 0 0/22px 22px',
  layers: 'repeating-linear-gradient(135deg,rgba(18,18,18,.045) 0 1px,transparent 1px 28px)',
  timeline: 'repeating-linear-gradient(90deg,rgba(18,18,18,.07) 0 1px,transparent 1px 96px)',
  stairs: 'repeating-linear-gradient(45deg,rgba(122,62,237,.08) 0 2px,transparent 2px 36px)',
  burst: 'radial-gradient(rgba(166,126,243,.18) 2px,transparent 2.4px) 0 0/20px 20px',
  dissolve: 'radial-gradient(rgba(122,62,237,.14) 1.5px,transparent 1.8px) 0 0/16px 16px',
};
export function Decor({
  kind,
  dark,
  mask = 'radial-gradient(ellipse at 50% 0%,#000 20%,transparent 75%)',
}: {
  kind: PatternKind;
  dark?: boolean;
  mask?: string;
}) {
  return (
    <div
      className="decor"
      aria-hidden
      style={{
        backgroundImage: PAT[kind],
        filter: dark ? 'invert(1) opacity(.5)' : undefined,
        WebkitMaskImage: mask,
        maskImage: mask,
      }}
    />
  );
}
