import {
  createContext,
  forwardRef,
  useContext,
  useId,
  type InputHTMLAttributes,
  type ReactNode,
} from 'react';
import type { Icon } from '@pixxels/icons';
import { PxIcon } from '@pixxels/icons';
import { cx } from '../../utils/cx';
import styles from './Radio.module.css';

interface GroupContext {
  name?: string;
  value?: string;
  onChange?: (value: string) => void;
  error?: boolean;
  disabled?: boolean;
}
const Ctx = createContext<GroupContext>({});

export interface RadioProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type' | 'size' | 'value'
> {
  /** The value this option stands for. Required. */
  value: string;
  label?: ReactNode;
  labelIcon?: Icon;
  supportingText?: ReactNode;
  error?: boolean;
}

export const Radio = forwardRef<HTMLInputElement, RadioProps>(function Radio(
  {
    value,
    label,
    labelIcon,
    supportingText,
    error,
    disabled,
    className,
    id,
    onChange,
    checked,
    ...rest
  },
  ref,
) {
  const group = useContext(Ctx);
  const auto = useId();
  const fid = id ?? auto;
  const isError = error ?? group.error;
  const isDisabled = disabled ?? group.disabled;
  const inGroup = group.onChange !== undefined;
  return (
    <span
      className={cx(
        'px-root',
        styles.root,
        isError && styles.error,
        isDisabled && styles.disabled,
        className,
      )}
    >
      <label className={styles.row} htmlFor={fid}>
        <span className={styles.control}>
          <input
            ref={ref}
            id={fid}
            type="radio"
            className={styles.native}
            name={group.name}
            value={value}
            disabled={isDisabled}
            aria-describedby={supportingText ? `${fid}-supporting` : undefined}
            {...(inGroup
              ? { checked: group.value === value, onChange: () => group.onChange?.(value) }
              : { checked, onChange })}
            {...rest}
          />
          <span className={styles.halo} />
          <span className={styles.circle} />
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

export interface RadioGroupProps {
  /** Title of the group. */
  label: ReactNode;
  /** Shared name of the radios. */
  name?: string;
  /** The selected option's value. */
  value?: string;
  onChange?: (value: string) => void;
  required?: boolean;
  supportingText?: ReactNode;
  error?: boolean;
  disabled?: boolean;
  vertical?: boolean;
  className?: string;
  children: ReactNode;
}

export function RadioGroup({
  label,
  name,
  value,
  onChange,
  required,
  supportingText,
  error,
  disabled,
  vertical,
  className,
  children,
}: RadioGroupProps) {
  const auto = useId();
  return (
    <Ctx.Provider
      value={{ name: name ?? auto, value, onChange: onChange ?? (() => {}), error, disabled }}
    >
      <fieldset
        className={cx('px-root', styles.group, error && styles.groupError, className)}
        disabled={disabled}
      >
        <legend className={styles.legend}>
          {label}
          {required && <span aria-hidden="true">*</span>}
        </legend>
        <div className={cx(styles.items, vertical && styles.vertical)}>{children}</div>
        {supportingText && <p className={styles.groupSupporting}>{supportingText}</p>}
      </fieldset>
    </Ctx.Provider>
  );
}
