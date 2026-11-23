import { useEffect, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './Dropdown.module.css';

export interface MenuItem {
  value: string;
  label: string;
  /** Small picture or icon before the label. */
  leading?: ReactNode;
  disabled?: boolean;
}

export interface MenuListProps {
  items: MenuItem[];
  /** Value of the item to mark as current. */
  selected?: string;
  onSelect: (value: string) => void;
  /** Called when the user presses Escape or Tab inside the menu. */
  onClose: () => void;
  /** md = 48px items, sm = 40px items. Default "md". */
  size?: 'md' | 'sm';
  label: string;
  className?: string;
}

/** A pop-up list of actions. Arrow keys move, Enter chooses, Escape closes. */
export function MenuList({
  items,
  selected,
  onSelect,
  onClose,
  size = 'md',
  label,
  className,
}: MenuListProps) {
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  useEffect(() => {
    const first = items.findIndex((i) => !i.disabled);
    refs.current[Math.max(first, 0)]?.focus();
    // Only on first show.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const move = (from: number, dir: 1 | -1) => {
    for (let n = 1; n <= items.length; n++) {
      const i = (from + dir * n + items.length * n) % items.length;
      if (!items[i]!.disabled) {
        refs.current[i]?.focus();
        return;
      }
    }
  };
  const onKeyDown = (e: KeyboardEvent, i: number) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      move(i, 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      move(i, -1);
    } else if (e.key === 'Home') {
      e.preventDefault();
      move(-1, 1);
    } else if (e.key === 'End') {
      e.preventDefault();
      move(items.length, -1);
    } else if (e.key === 'Tab') {
      onClose();
    }
  };

  return (
    <div role="menu" aria-label={label} className={cx(styles.list, styles[size], className)}>
      {items.map((item, i) => (
        <button
          key={item.value}
          ref={(el) => {
            refs.current[i] = el;
          }}
          type="button"
          role="menuitem"
          disabled={item.disabled}
          className={cx(styles.item, item.value === selected && styles.itemSelected)}
          onClick={() => onSelect(item.value)}
          onKeyDown={(e) => onKeyDown(e, i)}
        >
          {item.leading && <span className={styles.leading}>{item.leading}</span>}
          <span className={styles.itemLabel}>{item.label}</span>
        </button>
      ))}
    </div>
  );
}
