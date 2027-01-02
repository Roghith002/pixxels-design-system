import { useCallback, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { PxIcon, CaretDown, CaretUp } from '@pixxels/icons';
import { FieldShell, fieldStyles } from '../Field/Field';
import { cx } from '../../utils/cx';
import { useDismiss } from './useDismiss';
import { useUpOffset } from './useUpOffset';
import { COUNTRIES, Flag, type Country } from './countries';
import styles from './Dropdown.module.css';
import phoneStyles from './PhoneInput.module.css';

export interface PhoneInputProps {
  /** The number without the calling code, for example "9876543210". */
  value: string;
  onChange: (value: string) => void;
  /** Two letter code of the chosen country, for example "IN". */
  country: string;
  onCountryChange: (code: string) => void;
  countries?: Country[];
  label?: ReactNode;
  required?: boolean;
  placeholder?: string;
  supportingText?: ReactNode;
  error?: boolean;
  disabled?: boolean;
  /** Which way the country list opens. Default "down". */
  placement?: 'down' | 'up';
  /** Opens the list on first render. For docs and screenshots. */
  defaultOpen?: boolean;
  id?: string;
  className?: string;
}

/** A phone number field. A country picker on the left sets the calling code, and the number is typed on the right. */
export function PhoneInput({
  value,
  onChange,
  country,
  onCountryChange,
  countries = COUNTRIES,
  label = 'Mobile number',
  required,
  placeholder = 'Enter your mobile number',
  supportingText,
  error,
  disabled,
  placement = 'down',
  defaultOpen = false,
  id,
  className,
}: PhoneInputProps) {
  const auto = useId();
  const fid = id ?? auto;
  const listId = `${fid}-countries`;
  const [open, setOpen] = useState(defaultOpen);
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, root, close);
  const upStyle = useUpOffset(open && placement === 'up', root);
  const current = countries.find((c) => c.code === country) ?? countries[0];

  const choose = (c: Country) => {
    onCountryChange(c.code);
    close();
  };
  const onKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) {
        setActive(
          Math.max(
            0,
            countries.findIndex((c) => c.code === current?.code),
          ),
        );
        setOpen(true);
      } else {
        setActive((a) =>
          e.key === 'ArrowDown'
            ? (a + 1) % countries.length
            : (a - 1 + countries.length) % countries.length,
        );
      }
    } else if (e.key === 'Enter' && open) {
      e.preventDefault();
      const c = countries[active];
      if (c) choose(c);
    } else if (e.key === 'Escape' && open) {
      e.stopPropagation();
      close();
    } else if (e.key === 'Tab') close();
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
      <div ref={root} className={styles.anchor}>
        <div className={cx(fieldStyles.box, phoneStyles.box)}>
          <button
            type="button"
            className={phoneStyles.code}
            disabled={disabled}
            aria-haspopup="listbox"
            aria-expanded={open}
            aria-controls={open ? listId : undefined}
            aria-label={`Country calling code, ${current?.name ?? ''} ${current?.dial ?? ''}`}
            aria-activedescendant={open ? `${fid}-c-${active}` : undefined}
            onClick={() => {
              setActive(
                Math.max(
                  0,
                  countries.findIndex((c) => c.code === current?.code),
                ),
              );
              setOpen((o) => !o);
            }}
            onKeyDown={onKey}
          >
            {current && <Flag code={current.code} />}
            <span>{current?.dial}</span>
            <PxIcon icon={open ? CaretUp : CaretDown} size={20} />
          </button>
          <input
            id={fid}
            type="tel"
            inputMode="tel"
            autoComplete="tel-national"
            className={fieldStyles.input}
            value={value}
            placeholder={placeholder}
            disabled={disabled}
            required={required}
            aria-invalid={error || undefined}
            aria-describedby={supportingText ? `${fid}-supporting` : undefined}
            onChange={(e) => onChange(e.target.value)}
          />
        </div>
        {open && (
          <ul
            id={listId}
            role="listbox"
            aria-label="Countries"
            className={cx(styles.popup, styles.listbox, placement === 'up' && styles.popupUp)}
            style={upStyle}
          >
            {countries.map((c, i) => (
              <li
                key={c.code}
                id={`${fid}-c-${i}`}
                role="option"
                aria-selected={c.code === current?.code}
                data-active={i === active || undefined}
                className={cx(
                  styles.option,
                  phoneStyles.row,
                  c.code === current?.code && styles.optionSelected,
                )}
                onMouseEnter={() => setActive(i)}
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => choose(c)}
              >
                <span className={styles.leading}>
                  <Flag code={c.code} />
                </span>
                <span className={phoneStyles.dial}>{c.dial}</span>
                <span className={phoneStyles.name}>{c.name}</span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </FieldShell>
  );
}
