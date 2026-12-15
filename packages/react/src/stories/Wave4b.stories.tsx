import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Download, Funnel } from '@pixxels/icons';
import {
  Table,
  TableToolbar,
  Pagination,
  CarouselBanner,
  LabelledAvatar,
  Badge,
  Button,
  SearchField,
  type TableColumn,
  type TableSort,
} from '..';

const meta: Meta = { title: 'Components/Data display', parameters: { layout: 'padded' } };
export default meta;
type S = StoryObj;

interface Person {
  id: string;
  name: string;
  email: string;
  role: string;
  department: string;
  status: 'Active' | 'Pending';
}
const all: Person[] = Array.from({ length: 24 }, (_, i) => ({
  id: String(i + 1),
  name: ['Asha Rao', 'Ben Cole', 'Chen Li', 'Dana Ortiz', 'Eli Park', 'Farah Khan'][i % 6]!,
  email: `person${i + 1}@example.com`,
  role: ['Admin', 'Editor', 'Viewer'][i % 3]!,
  department: ['Marketing', 'Sales', 'Design', 'Support'][i % 4]!,
  status: i % 5 === 0 ? 'Pending' : 'Active',
}));

const columns: TableColumn<Person>[] = [
  {
    key: 'name',
    header: 'User',
    sortable: true,
    width: 260,
    cell: (p) => <LabelledAvatar name={p.name} secondary={p.email} />,
  },
  { key: 'role', header: 'Role', sortable: true, cell: (p) => p.role },
  { key: 'department', header: 'Department', cell: (p) => p.department },
  {
    key: 'status',
    header: 'Status',
    cell: (p) => <Badge type={p.status === 'Active' ? 'success' : 'warning'}>{p.status}</Badge>,
  },
];

export const DataTable: S = {
  name: 'Table',
  render: function Render() {
    const [page, setPage] = useState(1);
    const [size, setSize] = useState(5);
    const [sel, setSel] = useState<string[]>(['2']);
    const [sort, setSort] = useState<TableSort | null>(null);
    const [q, setQ] = useState('');

    let data = all.filter((p) => p.name.toLowerCase().includes(q.toLowerCase()));
    if (sort) {
      const k = sort.key as keyof Person;
      data = [...data].sort(
        (a, b) => String(a[k]).localeCompare(String(b[k])) * (sort.direction === 'asc' ? 1 : -1),
      );
    }
    const pageCount = Math.max(1, Math.ceil(data.length / size));
    const rows = data.slice((page - 1) * size, page * size);

    return (
      <Table
        heading="Team members"
        columns={columns}
        rows={rows}
        getRowId={(p) => p.id}
        getRowLabel={(p) => `Select ${p.name}`}
        selectable
        selectedIds={sel}
        onSelectedChange={setSel}
        sort={sort}
        onSortChange={setSort}
        highlightedIds={['4']}
        toolbar={
          <TableToolbar
            resultsText={`${data.length} results available`}
            selectedCount={sel.length}
            selectedActions={
              <Button variant="outline" size="sm" leftIcon={Download}>
                Export
              </Button>
            }
          >
            <SearchField
              size="sm"
              value={q}
              onChange={(v) => {
                setQ(v);
                setPage(1);
              }}
            />
            <Button variant="tonal" size="sm" leftIcon={Funnel}>
              Filter
            </Button>
          </TableToolbar>
        }
        pagination={
          <Pagination
            page={page}
            pageCount={pageCount}
            onPageChange={setPage}
            pageSize={size}
            pageSizeOptions={[5, 10, 20]}
            onPageSizeChange={(n) => {
              setSize(n);
              setPage(1);
            }}
          />
        }
      />
    );
  },
};

const colours = ['#7a3eed', '#2a9d8f', '#e76f51', '#264653', '#f4a261'];
export const Carousel: S = {
  name: 'Carousel Banner',
  render: () => (
    <div style={{ width: 712 }}>
      <CarouselBanner
        slides={colours.map((c, i) => (
          <div
            key={c}
            style={{
              height: 400,
              background: c,
              color: '#fff',
              display: 'grid',
              placeItems: 'center',
              fontFamily: 'var(--px-font-family)',
              fontSize: 32,
            }}
          >
            Banner {i + 1}
          </div>
        ))}
      />
    </div>
  ),
};
