import { forwardRef, type InputHTMLAttributes, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './Toggle.module.css';

export interface ToggleProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'size'> {
  /** sm = 40x20, md = 48x24, lg = 64x32. Default "md". */
  size?: 'sm' | 'md' | 'lg';
  /** Text next to the switch. If you leave it out, pass aria-label instead. */
  label?: ReactNode;
}

/** An on/off switch. Works with a keyboard (Space) and is announced as a switch. */
export const Toggle = forwardRef<HTMLInputElement, ToggleProps>(function Toggle(
  { size = 'md', label, disabled, className, ...rest },
  ref,
) {
  return (
    <label className={cx('px-root', styles.root, disabled && styles.disabled, className)}>
      <span className={cx(styles.track, styles[size])}>
        <input
          ref={ref}
          type="checkbox"
          role="switch"
          className={styles.native}
          disabled={disabled}
          {...rest}
        />
        <span className={styles.halo} />
        <span className={styles.knob} />
      </span>
      {label && <span className={styles.label}>{label}</span>}
    </label>
  );
});
