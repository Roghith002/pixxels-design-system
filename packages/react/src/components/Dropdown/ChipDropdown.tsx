import { useCallback, useRef, useState } from 'react';
import { Chip, type ChipProps } from '../Chip';
import { cx } from '../../utils/cx';
import { MenuList, type MenuItem } from './MenuList';
import { useDismiss } from './useDismiss';
import styles from './Dropdown.module.css';

export interface ChipDropdownProps extends Omit<ChipProps, 'onClick' | 'caret' | 'onChange'> {
  items: MenuItem[];
  /** Value of the chosen item. When set, the chip shows that item's label. */
  value?: string;
  onChange: (value: string) => void;
}

/** A chip that opens a small menu. Shows the chosen item as its text. */
export function ChipDropdown({
  items,
  value,
  onChange,
  children,
  className,
  ...rest
}: ChipDropdownProps) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, root, close);
  const current = items.find((i) => i.value === value);

  return (
    <div ref={root} className={cx('px-root', styles.anchor, className)}>
      <Chip
        {...rest}
        caret
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        {current ? current.label : children}
      </Chip>
      {open && (
        <div className={cx(styles.popup, styles.popupMin)}>
          <MenuList
            items={items}
            selected={value}
            label={typeof children === 'string' ? children : 'Options'}
            size="sm"
            onClose={close}
            onSelect={(v) => {
              onChange(v);
              close();
            }}
          />
        </div>
      )}
    </div>
  );
}
