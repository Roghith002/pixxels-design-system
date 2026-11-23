import { forwardRef, type ReactNode } from 'react';
import type { Icon, IconProps } from '@phosphor-icons/react';

/**
 * Makes a Pixxels icon that behaves like a Phosphor icon: it takes `size`, `color`,
 * `weight` ("regular" or "fill") and any normal SVG props, so `PxIcon` can draw it.
 * Shapes are drawn on a 24 x 24 grid, exported from the Pixxels Figma file.
 */
export function createCustomIcon(
  name: string,
  shapes: { regular: ReactNode; fill?: ReactNode },
): Icon {
  const Component = forwardRef<SVGSVGElement, IconProps>(function CustomIcon(
    { size = '1em', color = 'currentColor', weight = 'regular', mirrored, children, ...rest },
    ref,
  ) {
    // Some icons only exist in one weight in Figma: they draw the same shape for both.
    const body = weight === 'fill' ? (shapes.fill ?? shapes.regular) : shapes.regular;
    return (
      <svg
        ref={ref}
        xmlns="http://www.w3.org/2000/svg"
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        color={color}
        transform={mirrored ? 'scale(-1, 1)' : undefined}
        {...rest}
      >
        {children}
        {body}
      </svg>
    );
  });
  Component.displayName = name;
  return Component as unknown as Icon;
}
