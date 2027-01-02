import { useCallback, useId, useRef, useState, type KeyboardEvent } from 'react';
import { PxIcon, Columns, DotsSixVertical } from '@pixxels/icons';
import { Toggle } from '../Toggle';
import { cx } from '../../utils/cx';
import { useDismiss } from '../Dropdown/useDismiss';
import styles from './ColumnVisibility.module.css';

export interface ColumnVisibilityItem {
  id: string;
  label: string;
}

export interface ColumnVisibilityProps {
  columns: ColumnVisibilityItem[];
  /** Ids of the columns that are shown. */
  visible: string[];
  onChange: (visible: string[]) => void;
  /** Add this to let people drag columns into a new order. Gets the new order of ids. */
  onReorder?: (order: string[]) => void;
  /** Name for the button, read by screen readers. Default "Show or hide columns". */
  label?: string;
  /** Which edge of the button the list lines up with. Use "start" when the button sits on the left. Default "end". */
  align?: 'start' | 'end';
  /** Opens the panel on first render. For docs and screenshots. */
  defaultOpen?: boolean;
  className?: string;
}

/** A button that opens a list of columns, each with a switch, so people can choose what the table shows. */
export function ColumnVisibility({
  columns,
  visible,
  onChange,
  onReorder,
  label = 'Show or hide columns',
  align = 'end',
  defaultOpen = false,
  className,
}: ColumnVisibilityProps) {
  const [open, setOpen] = useState(defaultOpen);
  const [drag, setDrag] = useState<string | null>(null);
  const root = useRef<HTMLDivElement>(null);
  const panelId = useId();
  const close = useCallback(() => setOpen(false), []);
  useDismiss(open, root, close);

  const move = (id: string, to: number) => {
    const ids = columns.map((c) => c.id);
    const from = ids.indexOf(id);
    if (from < 0 || to < 0 || to >= ids.length) return;
    ids.splice(to, 0, ids.splice(from, 1)[0]!);
    onReorder?.(ids);
  };
  const onHandleKey = (e: KeyboardEvent, id: string, index: number) => {
    if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
      e.preventDefault();
      move(id, index + (e.key === 'ArrowUp' ? -1 : 1));
    }
  };

  return (
    <div ref={root} className={cx('px-root', styles.root, className)}>
      <button
        type="button"
        className={cx(styles.trigger, open && styles.triggerOpen)}
        aria-label={label}
        aria-haspopup="true"
        aria-expanded={open}
        aria-controls={open ? panelId : undefined}
        onClick={() => setOpen((o) => !o)}
      >
        <PxIcon icon={Columns} size={20} />
      </button>
      {open && (
        <div
          id={panelId}
          role="group"
          aria-label="Columns"
          className={cx(styles.panel, align === 'start' && styles.panelStart)}
        >
          <p className={styles.head}>Columns</p>
          <ul className={styles.list}>
            {columns.map((c, i) => (
              <li
                key={c.id}
                className={cx(styles.row, drag === c.id && styles.dragging)}
                draggable={!!onReorder}
                onDragStart={() => setDrag(c.id)}
                onDragEnd={() => setDrag(null)}
                onDragOver={(e) => onReorder && e.preventDefault()}
                onDrop={() => drag && move(drag, i)}
              >
                {onReorder && (
                  <button
                    type="button"
                    className={styles.handle}
                    aria-label={`Move ${c.label}. Hold Alt and press the up or down arrow.`}
                    onKeyDown={(e) => onHandleKey(e, c.id, i)}
                  >
                    <PxIcon icon={DotsSixVertical} size={16} />
                  </button>
                )}
                <Toggle
                  size="sm"
                  label={c.label}
                  checked={visible.includes(c.id)}
                  onChange={(e) =>
                    onChange(
                      e.target.checked
                        ? columns
                            .map((x) => x.id)
                            .filter((id) => id === c.id || visible.includes(id))
                        : visible.filter((id) => id !== c.id),
                    )
                  }
                />
              </li>
            ))}
          </ul>
          <div className={styles.foot}>
            <button type="button" onClick={() => onChange([])}>
              Hide all
            </button>
            <button type="button" onClick={() => onChange(columns.map((c) => c.id))}>
              Show all
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
