'use client';
import { useMemo, useState } from 'react';
import {
  Badge,
  Button,
  IconButton,
  LabelledAvatar,
  Pagination,
  SearchField,
  Table,
  TableToolbar,
  Toggle,
} from '../ui';
import {
  CaretDown,
  CheckCircle,
  Columns,
  FunnelSimple,
  PencilSimple,
  Plus,
  XCircle,
} from '../icons';
import { PEOPLE, type Person } from './HeroScreens';

/**
 * The table used across the docs: the same one as the page hero, with a toolbar, photos and emails,
 * a status badge, a date, row actions and pagination. Pages turn parts off when they show one piece.
 */
export default function RealTable({
  toolbar = true,
  pagination = true,
  selectable = true,
  sortable = false,
  rows = 5,
  empty = false,
  width,
  only,
  hover,
  selectedIds,
  onSelectedChange,
}: {
  toolbar?: boolean;
  pagination?: boolean;
  selectable?: boolean;
  sortable?: boolean;
  rows?: number;
  empty?: boolean;
  width?: number | string;
  /** Show only these columns, by key. Used where the table is drawn small. */
  only?: string[];
  /** Shows this row (1 is the first) as if the pointer were over it, with its actions visible. */
  hover?: number;
  selectedIds?: string[];
  onSelectedChange?: (ids: string[]) => void;
}) {
  const [sort, setSort] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);
  const [sel, setSel] = useState<string[]>([]);
  const [q, setQ] = useState('');
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const data = useMemo(() => {
    if (empty) return [] as Person[];
    const list = PEOPLE.slice(0, rows);
    if (!sort) return list;
    const k = sort.key as 'name' | 'role';
    return [...list].sort((a, b) => (sort.direction === 'asc' ? 1 : -1) * a[k].localeCompare(b[k]));
  }, [rows, empty, sort]);

  const all = [
    {
      key: 'name',
      header: 'User',
      sortable,
      cell: (r: Person) => (
        <LabelledAvatar name={r.name} secondary={r.email} size="sm" src={r.photo} />
      ),
    },
    { key: 'role', header: 'Role', sortable, cell: (r: Person) => r.role },
    { key: 'dept', header: 'Department', cell: (r: Person) => r.dept },
    {
      key: 'status',
      header: 'Status',
      cell: (r: Person) =>
        r.status === 'Active' ? (
          <Badge type="success" icon={CheckCircle}>
            Active
          </Badge>
        ) : (
          <Badge type="error" icon={XCircle}>
            Inactive
          </Badge>
        ),
    },
    { key: 'date', header: 'Date', cell: () => '12/03/2025' },
    {
      key: 'act',
      header: '',
      width: 132,
      cell: (r: Person) => (
        <span className="dx-rt__act">
          <Toggle aria-label={`${r.name} active`} defaultChecked={r.status === 'Active'} />
          <IconButton variant="text" size="md" icon={PencilSimple} label="Edit" />
        </span>
      ),
    },
  ];

  return (
    <div className="dx-rt" data-hover={hover} style={{ width: width ?? '100%' }}>
      <Table<Person>
        rows={data}
        getRowId={(r) => r.id}
        selectable={selectable}
        selectedIds={selectedIds ?? sel}
        onSelectedChange={onSelectedChange ?? setSel}
        getRowLabel={(r) => `Select ${r.name}`}
        sort={sortable ? sort : null}
        onSortChange={sortable ? setSort : undefined}
        emptyMessage="No people yet"
        toolbar={
          toolbar ? (
            <TableToolbar resultsText="24 results available">
              <Toggle label="Show hidden" />
              <SearchField value={q} onChange={setQ} placeholder="Search" className="hw-tsearch" />
              <IconButton variant="tonal" size="md" icon={Columns} label="Columns" />
              <Button variant="tonal" size="md" rightIcon={FunnelSimple}>
                Filter
              </Button>
              <Button variant="filled" size="md" leftIcon={Plus} rightIcon={CaretDown}>
                Create
              </Button>
            </TableToolbar>
          ) : undefined
        }
        columns={all.filter((c) => !only || only.includes(c.key))}
        pagination={
          pagination ? (
            <Pagination
              page={page}
              pageCount={10}
              onPageChange={setPage}
              pageSize={size}
              pageSizeOptions={[10, 20, 50]}
              onPageSizeChange={setSize}
            />
          ) : undefined
        }
      />
    </div>
  );
}
