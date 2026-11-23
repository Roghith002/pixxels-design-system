import { PxIcon, CaretLeft, CaretRight } from '@pixxels/icons';
import { ButtonDropdown } from '../Dropdown';
import { cx } from '../../utils/cx';
import styles from './Table.module.css';

export interface PaginationProps {
  /** Current page, starting at 1. */
  page: number;
  pageCount: number;
  onPageChange: (page: number) => void;
  /** Current number of rows per page. Shows the "Show [10] entries" picker when `pageSizeOptions` is also set. */
  pageSize?: number;
  pageSizeOptions?: number[];
  onPageSizeChange?: (size: number) => void;
  className?: string;
}

function pageItems(page: number, count: number): (number | 'gap-start' | 'gap-end')[] {
  if (count <= 7) return Array.from({ length: count }, (_, i) => i + 1);
  const out: (number | 'gap-start' | 'gap-end')[] = [1];
  const from = Math.max(2, page - 1);
  const to = Math.min(count - 1, page + 1);
  if (from > 2) out.push('gap-start');
  for (let p = from; p <= to; p++) out.push(p);
  if (to < count - 1) out.push('gap-end');
  out.push(count);
  return out;
}

/** "Show [10] entries" on the left, Previous, page numbers and Next on the right. */
export function Pagination({
  page,
  pageCount,
  onPageChange,
  pageSize,
  pageSizeOptions,
  onPageSizeChange,
  className,
}: PaginationProps) {
  return (
    <div className={cx(styles.pagination, className)}>
      <div className={styles.pageSize}>
        {pageSizeOptions && pageSize !== undefined && (
          <>
            <span>Show</span>
            <ButtonDropdown
              variant="outline"
              size="sm"
              menuLabel="Rows per page"
              items={pageSizeOptions.map((n) => ({ value: String(n), label: String(n) }))}
              onSelect={(v) => onPageSizeChange?.(Number(v))}
            >
              {String(pageSize)}
            </ButtonDropdown>
            <span>entries</span>
          </>
        )}
      </div>
      <nav aria-label="Pagination" className={styles.pages}>
        <button
          type="button"
          className={styles.pageButton}
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
        >
          <PxIcon icon={CaretLeft} size={20} />
          Previous
        </button>
        {pageItems(page, pageCount).map((item) =>
          typeof item === 'number' ? (
            <button
              key={item}
              type="button"
              className={cx(styles.pageButton, styles.pageNumber, item === page && styles.current)}
              aria-current={item === page ? 'page' : undefined}
              aria-label={`Page ${item}`}
              onClick={() => onPageChange(item)}
            >
              {item}
            </button>
          ) : (
            <span key={item} className={styles.gap} aria-hidden="true">
              …
            </span>
          ),
        )}
        <button
          type="button"
          className={styles.pageButton}
          disabled={page >= pageCount}
          onClick={() => onPageChange(page + 1)}
        >
          Next
          <PxIcon icon={CaretRight} size={20} />
        </button>
      </nav>
    </div>
  );
}
