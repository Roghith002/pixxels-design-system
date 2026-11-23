import { useCallback, useRef, useState } from 'react';
import { CaretDown, CaretUp } from '@pixxels/icons';
import { Button, type ButtonProps } from '../Button';
import { cx } from '../../utils/cx';
import { MenuList, type MenuItem } from './MenuList';
import { useDismiss } from './useDismiss';
import styles from './Dropdown.module.css';

export interface ButtonDropdownProps extends Omit<
  ButtonProps,
  'rightIcon' | 'onSelect' | 'onClick' | 'count'
> {
  items: MenuItem[];
  onSelect: (value: string) => void;
  /** Accessible name for the menu. Default: the button text. */
  menuLabel?: string;
}

/** A button with a caret that opens a menu of choices. */
export function ButtonDropdown({
  items,
  onSelect,
  menuLabel,
  children,
  className,
  size = 'md',
  ...rest
}: ButtonDropdownProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const btn = useRef<HTMLButtonElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, root, close);
  const label = menuLabel ?? (typeof children === 'string' ? children : 'Menu');

  return (
    <div ref={root} className={cx('px-root', styles.anchor, className)}>
      <Button
        ref={btn}
        size={size}
        aria-haspopup="menu"
        aria-expanded={open}
        rightIcon={open ? CaretUp : CaretDown}
        onClick={() => setOpen((o) => !o)}
        {...rest}
      >
        {children}
      </Button>
      {open && (
        <div className={cx(styles.popup, styles.popupMin)}>
          <MenuList
            items={items}
            label={label}
            size="md"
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
