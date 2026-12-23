import { useCallback, useRef, useState } from 'react';
import { PxIcon, CaretDown, CaretUp } from '@pixxels/icons';
import { Checkbox } from '../Checkbox';
import { cx } from '../../utils/cx';
import { MenuList, type MenuItem } from './MenuList';
import { useDismiss } from './useDismiss';
import styles from './Dropdown.module.css';

export interface CheckboxDropdownProps {
  checked: boolean;
  indeterminate?: boolean;
  onCheckedChange: (checked: boolean) => void;
  /** Choices in the menu, for example "Select all" and "Clear selection". */
  items: MenuItem[];
  onSelect: (value: string) => void;
  /** Accessible name of the checkbox. Default "Select all rows". */
  checkboxLabel?: string;
  /** Accessible name of the caret button. Default "More selection options". */
  menuLabel?: string;
  disabled?: boolean;
  className?: string;
  /** Starts with the menu open. Handy for showing the open state. */
  defaultOpen?: boolean;
}

/** A checkbox with a small caret that opens a menu. Used in table header rows. */
export function CheckboxDropdown({
  checked,
  indeterminate,
  onCheckedChange,
  items,
  onSelect,
  checkboxLabel = 'Select all rows',
  menuLabel = 'More selection options',
  disabled,
  className,
  defaultOpen = false,
}: CheckboxDropdownProps) {
  const [open, setOpen] = useState(defaultOpen);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, root, close);

  return (
    <div ref={root} className={cx('px-root', styles.anchor, styles.checkboxRow, className)}>
      <Checkbox
        aria-label={checkboxLabel}
        checked={checked}
        indeterminate={indeterminate}
        disabled={disabled}
        onChange={(e) => onCheckedChange(e.target.checked)}
      />
      <button
        ref={btn}
        type="button"
        className={styles.miniCaret}
        aria-label={menuLabel}
        aria-haspopup="menu"
        aria-expanded={open}
        disabled={disabled}
        onClick={() => setOpen((o) => !o)}
      >
        <PxIcon icon={open ? CaretUp : CaretDown} size={16} weight="fill" />
      </button>
      {open && (
        <div className={cx(styles.popup, styles.popupMin)}>
          <MenuList
            items={items}
            label={menuLabel}
            size="sm"
            onClose={() => {
              close();
              btn.current?.focus();
            }}
            onSelect={(v) => {
              onSelect(v);
              close();
              btn.current?.focus();
            }}
          />
        </div>
      )}
    </div>
  );
}
