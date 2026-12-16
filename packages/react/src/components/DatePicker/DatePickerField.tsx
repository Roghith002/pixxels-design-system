import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
import { PxIcon, Calendar, type Icon } from '@pixxels/icons';
import { FieldShell, fieldStyles } from '../Field/Field';
import { useDismiss } from '../Dropdown/useDismiss';
import { cx } from '../../utils/cx';
import { DatePicker } from './DatePicker';
import { formatDate, parseDate } from './dates';
import styles from './DatePicker.module.css';

export interface DatePickerFieldProps {
  value: Date | null;
  onChange: (value: Date | null) => void;
  label?: ReactNode;
  /** Swap the calendar icon for any Phosphor icon. */
  icon?: Icon;
  required?: boolean;
  /** Default "DD/MM/YYYY". */
  placeholder?: string;
  supportingText?: ReactNode;
  error?: boolean;
  disabled?: boolean;
  minDate?: Date;
  maxDate?: Date;
  isDateDisabled?: (date: Date) => boolean;
  id?: string;
  className?: string;
}

/** A text field where the user can type a date (DD/MM/YYYY) or open a calendar. */
export function DatePickerField({
  value,
  onChange,
  label,
  icon,
  required,
  placeholder = 'DD/MM/YYYY',
  supportingText,
  error,
  disabled,
  minDate,
  maxDate,
  isDateDisabled,
  id,
  className,
}: DatePickerFieldProps) {
  const auto = useId();
  const fid = id ?? auto;
  const [open, setOpen] = useState(false);
  const [text, setText] = useState(value ? formatDate(value) : '');
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, root, close);

  // Keep the text in step when the value is changed from outside or from the calendar.
  useEffect(() => {
    setText(value ? formatDate(value) : '');
  }, [value]);

  const allowed = (d: Date) =>
    !(
      (minDate && d < new Date(minDate.getFullYear(), minDate.getMonth(), minDate.getDate())) ||
      (maxDate && d > new Date(maxDate.getFullYear(), maxDate.getMonth(), maxDate.getDate())) ||
      isDateDisabled?.(d)
    );

  const onType = (next: string) => {
    setText(next);
    if (next === '') {
      onChange(null);
      return;
    }
    const parsed = parseDate(next);
    if (parsed && allowed(parsed)) onChange(parsed);
  };

  return (
    <FieldShell
      id={fid}
      label={label}
      required={required}
      supportingText={supportingText}
      error={error}
      disabled={disabled}
      className={className}
    >
      <div ref={root} className={styles.fieldAnchor}>
        <div className={fieldStyles.box}>
          <input
            ref={input}
            id={fid}
            type="text"
            inputMode="numeric"
            autoComplete="off"
            maxLength={10}
            className={fieldStyles.input}
            value={text}
            placeholder={placeholder}
            disabled={disabled}
            aria-invalid={error || undefined}
            aria-required={required || undefined}
            aria-describedby={supportingText ? `${fid}-supporting` : undefined}
            onChange={(e) => onType(e.target.value)}
            onBlur={() => setText(value ? formatDate(value) : '')}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown' && e.altKey) setOpen(true);
            }}
          />
          <button
            type="button"
            className={styles.calendarButton}
            aria-label="Open calendar"
            aria-haspopup="dialog"
            aria-expanded={open}
            disabled={disabled}
            onClick={() => setOpen((o) => !o)}
          >
            <PxIcon icon={icon ?? Calendar} size={24} />
          </button>
        </div>
        {open && (
          <div role="dialog" aria-label="Choose a date" className={cx(styles.popup)}>
            <DatePicker
              value={value}
              minDate={minDate}
              maxDate={maxDate}
              isDateDisabled={isDateDisabled}
              onChange={(d) => {
                onChange(d);
                if (d) {
                  setOpen(false);
                  input.current?.focus();
                }
              }}
              onClose={() => {
                setOpen(false);
                input.current?.focus();
              }}
            />
          </div>
        )}
      </div>
    </FieldShell>
  );
}
