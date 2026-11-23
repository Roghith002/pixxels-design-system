import type { ReactNode } from 'react';
import { cx } from '../../utils/cx';
import styles from './Table.module.css';

export interface TableToolbarProps {
  /** Text on the left when nothing is selected, for example "24 results available". */
  resultsText?: ReactNode;
  /** How many rows are selected. When above 0 the left side shows this count and `selectedActions`. */
  selectedCount?: number;
  /** Buttons for the selected rows, for example Delete and Export. */
  selectedActions?: ReactNode;
  /** Tools on the right: a search field, filter button and so on. */
  children?: ReactNode;
  className?: string;
}

/** The bar above the table. Turns into a "selected" bar when rows are selected. */
export function TableToolbar({
  resultsText,
  selectedCount = 0,
  selectedActions,
  children,
  className,
}: TableToolbarProps) {
  const selecting = selectedCount > 0;
  return (
    <div role="toolbar" aria-label="Table tools" className={cx(styles.toolbar, className)}>
      <div className={styles.toolbarStart}>
        {selecting ? (
          <>
            <span aria-live="polite">
              {selectedCount} {selectedCount === 1 ? 'result' : 'results'} selected
            </span>
            {selectedActions}
          </>
        ) : (
          resultsText
        )}
      </div>
      {children && <div className={styles.toolbarEnd}>{children}</div>}
    </div>
  );
}
