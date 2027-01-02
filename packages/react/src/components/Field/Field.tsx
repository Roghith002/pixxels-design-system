import type { ReactNode } from 'react';
import { PxIcon, Info } from '@pixxels/icons';
import { cx } from '../../utils/cx';
import { useInputModality } from '../../utils/inputModality';
import styles from './Field.module.css';

export { styles as fieldStyles };

export interface FieldShellProps {
  id: string;
  label?: ReactNode;
  required?: boolean;
  /** Short help text shown in an info icon next to the label (as a tooltip). */
  labelInfo?: string;
  supportingText?: ReactNode;
  error?: boolean;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}

/** Label on top, the field in the middle, supporting text underneath. Used by the text-like fields. */
export function FieldShell({
  id,
  label,
  required,
  labelInfo,
  supportingText,
  error,
  disabled,
  className,
  children,
}: FieldShellProps) {
  useInputModality();
  return (
    <div
      className={cx(
        'px-root',
        styles.root,
        error && styles.error,
        disabled && styles.disabled,
        className,
      )}
    >
      {label && (
        <div className={styles.labelRow}>
          <label id={`${id}-label`} htmlFor={id} className={styles.label}>
            {label}
            {required && (
              <span className={styles.required} aria-hidden="true">
                *
              </span>
            )}
          </label>
          {labelInfo && (
            <span className={styles.info} title={labelInfo} role="img" aria-label={labelInfo}>
              <PxIcon icon={Info} size={20} />
            </span>
          )}
        </div>
      )}
      {children}
      {supportingText && (
        <p id={`${id}-supporting`} className={styles.supporting}>
          {supportingText}
        </p>
      )}
    </div>
  );
}
