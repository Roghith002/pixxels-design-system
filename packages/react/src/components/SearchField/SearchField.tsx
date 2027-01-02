import { forwardRef, type InputHTMLAttributes, type KeyboardEvent } from 'react';
import { PxIcon, MagnifyingGlass, X } from '@pixxels/icons';
import { cx } from '../../utils/cx';
import { useInputModality } from '../../utils/inputModality';
import styles from './SearchField.module.css';

export interface SearchFieldProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'size' | 'type' | 'value' | 'onChange'
> {
  value: string;
  onChange: (value: string) => void;
  /** lg = 48px, sm = 32px. Default "lg". */
  size?: 'lg' | 'sm';
  /** Called when the user presses Enter (or clicks the search button). */
  onSearch?: (value: string) => void;
  /** Shows a Search button at the end of the field. */
  withButton?: boolean;
  /** Accessible name for the field (there is no visible label). Default "Search". */
  label?: string;
  /** Shows this message under the field, for when nothing matched. */
  noResultsMessage?: string;
}

export const SearchField = forwardRef<HTMLInputElement, SearchFieldProps>(function SearchField(
  {
    value,
    onChange,
    size = 'lg',
    onSearch,
    withButton,
    label = 'Search',
    noResultsMessage,
    disabled,
    className,
    placeholder = 'Search',
    ...rest
  },
  ref,
) {
  useInputModality();
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') onSearch?.(value);
    else if (e.key === 'Escape' && value) onChange('');
  };
  const iconSize = size === 'lg' ? 24 : 20;
  return (
    <div
      className={cx('px-root', styles.root, disabled && styles.disabled, className)}
      role="search"
    >
      <div className={cx(styles.box, styles[size])}>
        <div className={styles.inner}>
          <PxIcon icon={MagnifyingGlass} size={iconSize} />
          <input
            ref={ref}
            type="search"
            className={styles.input}
            value={value}
            placeholder={placeholder}
            aria-label={label}
            disabled={disabled}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={onKeyDown}
            {...rest}
          />
          {value && !disabled && (
            <button
              type="button"
              className={styles.clear}
              aria-label="Clear search"
              onClick={() => onChange('')}
            >
              <PxIcon icon={X} size={iconSize} />
            </button>
          )}
        </div>
        {withButton && (
          <button
            type="button"
            className={styles.go}
            aria-label="Search"
            disabled={disabled}
            onClick={() => onSearch?.(value)}
          >
            <PxIcon icon={MagnifyingGlass} size={iconSize} />
          </button>
        )}
      </div>
      {noResultsMessage && <p className={styles.message}>{noResultsMessage}</p>}
    </div>
  );
});
