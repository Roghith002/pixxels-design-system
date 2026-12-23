import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './Slot.module.css';

export interface SlotProps extends HTMLAttributes<HTMLDivElement> {
  /** What goes in the slot. Leave empty to show the placeholder. */
  children?: ReactNode;
  /** Text in the placeholder. Default "Swap with another component". */
  label?: string;
}

/** A placeholder that holds a place for another component. Put a component inside it to swap the placeholder out. */
export function Slot({
  children,
  label = 'Swap with another component',
  className,
  ...rest
}: SlotProps) {
  if (children) {
    return (
      <div className={cx('px-root', className)} {...rest}>
        {children}
      </div>
    );
  }
  return (
    <div className={cx('px-root', styles.slot, className)} {...rest}>
      {label}
    </div>
  );
}
