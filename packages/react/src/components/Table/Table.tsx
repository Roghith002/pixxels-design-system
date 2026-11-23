import { useId, type ReactNode } from 'react';
import { PxIcon, CaretDown, CaretUp, CaretUpDown } from '@pixxels/icons';
import { Checkbox } from '../Checkbox';
import { CheckboxDropdown } from '../Dropdown';
import { cx } from '../../utils/cx';
import styles from './Table.module.css';

export type SortDirection = 'asc' | 'desc';
export interface TableSort {
  key: string;
  direction: SortDirection;
}

export interface TableColumn<T> {
  /** Unique name of the column. Also used as the sort key. */
  key: string;
  header: string;
  /** Shows sort arrows in the header. */
  sortable?: boolean;
  /** Width in pixels or any CSS width. Columns without a width share the rest. */
  width?: number | string;
  /** Draws the cell content: text, an Avatar, a Badge, an image... */
  cell: (row: T) => ReactNode;
}

export interface TableProps<T> {
  columns: TableColumn<T>[];
  rows: T[];
  /** A unique, stable id for each row. */
  getRowId: (row: T) => string;
  /** Title shown at the top of the card. */
  heading?: string;
  /** Put a `TableToolbar` here. */
  toolbar?: ReactNode;
  /** Put a `Pagination` here. */
  pagination?: ReactNode;
  /** Adds a checkbox column. */
  selectable?: boolean;
  selectedIds?: string[];
  onSelectedChange?: (ids: string[]) => void;
  /** Accessible name for each row checkbox. Default "Select row". */
  getRowLabel?: (row: T) => string;
  sort?: TableSort | null;
  /** Called when a sortable header is clicked: ascending, then descending, then `null` (no sort). */
  onSortChange?: (sort: TableSort | null) => void;
  /** Rows to tint, for example freshly added ones ("New Entries"). */
  highlightedIds?: string[];
  /** Makes the rows scroll inside the card when taller than this (pixels). */
  maxHeight?: number;
  /** Shown when there are no rows. Default "No results". */
  emptyMessage?: ReactNode;
  className?: string;
}

/** A data table card: heading, toolbar, sortable header, selectable rows and pagination. The table shows what you give it; sorting, paging and filtering stay in your app. */
export function Table<T>({
  columns,
  rows,
  getRowId,
  heading,
  toolbar,
  pagination,
  selectable,
  selectedIds = [],
  onSelectedChange,
  getRowLabel,
  sort,
  onSortChange,
  highlightedIds = [],
  maxHeight,
  emptyMessage = 'No results',
  className,
}: TableProps<T>) {
  const headingId = useId();
  const ids = rows.map(getRowId);
  const selectedHere = ids.filter((id) => selectedIds.includes(id));
  const allSelected = ids.length > 0 && selectedHere.length === ids.length;
  const someSelected = selectedHere.length > 0 && !allSelected;

  const toggleRow = (id: string, on: boolean) =>
    onSelectedChange?.(on ? [...selectedIds, id] : selectedIds.filter((x) => x !== id));
  const setAll = (on: boolean) =>
    onSelectedChange?.(
      on
        ? [...selectedIds, ...ids.filter((id) => !selectedIds.includes(id))]
        : selectedIds.filter((id) => !ids.includes(id)),
    );

  const nextSort = (key: string) => {
    if (!sort || sort.key !== key) return { key, direction: 'asc' as const };
    return sort.direction === 'asc' ? { key, direction: 'desc' as const } : null;
  };

  return (
    <section
      className={cx('px-root', styles.card, className)}
      aria-labelledby={heading ? headingId : undefined}
    >
      {heading && (
        <h3 id={headingId} className={styles.heading}>
          {heading}
        </h3>
      )}
      {toolbar}
      <div className={styles.scroll} style={maxHeight ? { maxHeight } : undefined}>
        <table className={styles.table}>
          <thead>
            <tr>
              {selectable && (
                <th scope="col" className={cx(styles.th, styles.checkCell)}>
                  <CheckboxDropdown
                    checked={allSelected}
                    indeterminate={someSelected}
                    onCheckedChange={setAll}
                    items={[
                      { value: 'all', label: 'Select all' },
                      { value: 'none', label: 'Clear selection' },
                    ]}
                    onSelect={(v) => setAll(v === 'all')}
                  />
                </th>
              )}
              {columns.map((col) => {
                const active = sort?.key === col.key ? sort.direction : null;
                return (
                  <th
                    key={col.key}
                    scope="col"
                    className={styles.th}
                    style={col.width !== undefined ? { width: col.width } : undefined}
                    aria-sort={
                      col.sortable
                        ? active === 'asc'
                          ? 'ascending'
                          : active === 'desc'
                            ? 'descending'
                            : 'none'
                        : undefined
                    }
                  >
                    {col.sortable ? (
                      <button
                        type="button"
                        className={styles.sortButton}
                        onClick={() => onSortChange?.(nextSort(col.key))}
                      >
                        {col.header}
                        <PxIcon
                          icon={
                            active === 'asc' ? CaretUp : active === 'desc' ? CaretDown : CaretUpDown
                          }
                          size={20}
                        />
                      </button>
                    ) : (
                      col.header
                    )}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td className={styles.empty} colSpan={columns.length + (selectable ? 1 : 0)}>
                  {emptyMessage}
                </td>
              </tr>
            )}
            {rows.map((row) => {
              const id = getRowId(row);
              const selected = selectedIds.includes(id);
              return (
                <tr
                  key={id}
                  className={cx(
                    styles.row,
                    selected && styles.selected,
                    !selected && highlightedIds.includes(id) && styles.highlighted,
                  )}
                  aria-selected={selectable ? selected : undefined}
                >
                  {selectable && (
                    <td className={cx(styles.td, styles.checkCell)}>
                      <Checkbox
                        aria-label={getRowLabel?.(row) ?? 'Select row'}
                        checked={selected}
                        onChange={(e) => toggleRow(id, e.target.checked)}
                      />
                    </td>
                  )}
                  {columns.map((col) => (
                    <td key={col.key} className={styles.td}>
                      {col.cell(row)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {pagination}
    </section>
  );
}
