import type { Icon as PhosphorIcon } from '@phosphor-icons/react';

/** The three icon sizes used across Pixxels components, in px. */
export const iconSizes = [16, 20, 24] as const;
export type PxIconSize = (typeof iconSizes)[number];

/** Pixxels uses two Phosphor weights: Outline (called "regular") and Filled ("fill"). */
export type PxIconWeight = 'regular' | 'fill';

export interface PxIconProps {
  /** Any Phosphor icon, for example `MagnifyingGlass`. */
  icon: PhosphorIcon;
  /** 16, 20 or 24. Other pixel sizes are allowed for one-off cases. Default 20. */
  size?: PxIconSize | (number & {});
  /** Outline ("regular") or "fill". Default "regular". */
  weight?: PxIconWeight;
  /** Accessible name. Leave empty for decorative icons: they are hidden from screen readers. */
  label?: string;
  className?: string;
  /** Any CSS colour. Defaults to the surrounding text colour (currentColor). */
  color?: string;
}

export function PxIcon({
  icon: Glyph,
  size = 20,
  weight = 'regular',
  label,
  className,
  color = 'currentColor',
}: PxIconProps) {
  return (
    <Glyph
      size={size}
      weight={weight}
      color={color}
      className={className}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? 'img' : undefined}
      focusable="false"
    />
  );
}
