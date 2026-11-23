import type { HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import styles from './Overlay.module.css';

export interface OverlayProps extends HTMLAttributes<HTMLDivElement> {
  /** "fixed" covers the whole screen, "absolute" covers the nearest positioned parent. Default "fixed". */
  position?: 'fixed' | 'absolute';
}

/** The dark layer behind drawers, dialogs and other overlays (Figma: Background Overlay). */
export function Overlay({ position = 'fixed', className, ...rest }: OverlayProps) {
  return (
    <div aria-hidden="true" className={cx(styles.overlay, styles[position], className)} {...rest} />
  );
}
