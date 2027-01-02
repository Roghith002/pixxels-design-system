import { useCallback, useId, useRef, useState, type KeyboardEvent } from 'react';
import { PxIcon, CaretDown, CaretUp, MagnifyingGlass } from '@pixxels/icons';
import { cx } from '../../utils/cx';
import { useInputModality } from '../../utils/inputModality';
import { MenuList, type MenuItem } from '../Dropdown/MenuList';
import { useDismiss } from '../Dropdown/useDismiss';
import styles from './AdvancedSearch.module.css';

export interface AdvancedSearchProps {
  /** The things the user can search in, for example "Name", "Email". */
  categories: MenuItem[];
  category: string;
  onCategoryChange: (value: string) => void;
  value: string;
  onChange: (value: string) => void;
  /** Called when the user presses Enter or clicks the search button. */
  onSearch?: (value: string, category: string) => void;
  placeholder?: string;
  /** Accessible name for the text box. Default "Search". */
  label?: string;
  disabled?: boolean;
  className?: string;
}

/** A search box with a category picker on the left and a Search button on the right. */
export function AdvancedSearch({
  categories,
  category,
  onCategoryChange,
  value,
  onChange,
  onSearch,
  placeholder = 'Search',
  label = 'Search',
  disabled,
  className,
}: AdvancedSearchProps) {
  useInputModality();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, root, close);
  const menuId = useId();
  const current = categories.find((c) => c.value === category);

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') onSearch?.(value, category);
  };

  return (
    <div
      ref={root}
      role="search"
      className={cx('px-root', styles.root, disabled && styles.disabled, className)}
    >
      <div className={styles.bar}>
        <button
          ref={trigger}
          type="button"
          className={styles.category}
          aria-haspopup="menu"
          aria-expanded={open}
          aria-controls={open ? menuId : undefined}
          disabled={disabled}
          onClick={() => setOpen((o) => !o)}
        >
          <span>{current?.label ?? category}</span>
          <PxIcon icon={open ? CaretUp : CaretDown} size={20} />
        </button>
        <span className={styles.divider} aria-hidden="true" />
        <input
          type="search"
          className={styles.input}
          value={value}
          placeholder={placeholder}
          aria-label={label}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <button
          type="button"
          className={styles.go}
          aria-label="Search"
          disabled={disabled}
          onClick={() => onSearch?.(value, category)}
        >
          <PxIcon icon={MagnifyingGlass} size={24} />
        </button>
      </div>
      {open && (
        <div id={menuId} className={styles.menu}>
          <MenuList
            items={categories}
            selected={category}
            label="Search in"
            size="sm"
            onClose={() => {
              close();
              trigger.current?.focus();
            }}
            onSelect={(v) => {
              onCategoryChange(v);
              close();
              trigger.current?.focus();
            }}
          />
        </div>
      )}
    </div>
  );
}
