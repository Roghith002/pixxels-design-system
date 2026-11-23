import {
  forwardRef,
  useEffect,
  useId,
  useImperativeHandle,
  useRef,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import { PxIcon, Check, type Icon } from '@pixxels/icons';
import { cx } from '../../utils/cx';
import styles from './Checkbox.module.css';

export interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size'
> {
  /** Text next to the box. */
  label?: ReactNode;
  /** Small icon after the label. */
  labelIcon?: Icon;
  /** Smaller grey text under the label. */
  supportingText?: ReactNode;
  /** Shows the "some selected" dash instead of a tick. */
  indeterminate?: boolean;
  error?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(function Checkbox(
  { label, labelIcon, supportingText, indeterminate, error, disabled, className, id, ...rest },
  ref,
) {
  const auto = useId();
  const fid = id ?? auto;
  const inner = useRef<HTMLInputElement>(null);
  useImperativeHandle(ref, () => inner.current as HTMLInputElement);
  useEffect(() => {
    if (inner.current) inner.current.indeterminate = !!indeterminate;
  }, [indeterminate]);

  return (
    <span
      className={cx(
        'px-root',
        styles.root,
        error && styles.error,
        disabled && styles.disabled,
        className,
      )}
    >
      <label className={styles.row} htmlFor={fid}>
        <span className={styles.control}>
          <input
            ref={inner}
            id={fid}
            type="checkbox"
            className={styles.native}
            disabled={disabled}
            aria-invalid={error || undefined}
            aria-describedby={supportingText ? `${fid}-supporting` : undefined}
            {...rest}
          />
          <span className={styles.halo} />
          <span className={styles.box}>
            <span className={styles.check}>
              <PxIcon icon={Check} size={14} weight="regular" />
            </span>
            <span className={styles.dash} />
          </span>
        </span>
        {label && (
          <span className={styles.text}>
            {label}
            {labelIcon && (
              <span className={styles.icon}>
                <PxIcon icon={labelIcon} size={20} />
              </span>
            )}
          </span>
        )}
      </label>
      {supportingText && (
        <p id={`${fid}-supporting`} className={styles.supporting}>
          {supportingText}
        </p>
      )}
    </span>
  );
});

export interface CheckboxGroupProps {
  /** Title of the group. */
  label: ReactNode;
  required?: boolean;
  supportingText?: ReactNode;
  error?: boolean;
  /** Stack the options vertically. Default: side by side. */
  vertical?: boolean;
  className?: string;
  children: ReactNode;
}

/** Wraps several Checkbox elements under one title. */
export function CheckboxGroup({
  label,
  required,
  supportingText,
  error,
  vertical,
  className,
  children,
}: CheckboxGroupProps) {
  return (
    <fieldset className={cx('px-root', styles.group, error && styles.groupError, className)}>
      <legend className={styles.legend}>
        {label}
        {required && <span aria-hidden="true">*</span>}
      </legend>
      <div className={cx(styles.items, vertical && styles.vertical)}>{children}</div>
      {supportingText && <p className={styles.groupSupporting}>{supportingText}</p>}
    </fieldset>
  );
}
