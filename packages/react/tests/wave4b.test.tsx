import { useState } from 'react';
import { render, screen, within, act } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import {
  Table,
  TableToolbar,
  Pagination,
  CarouselBanner,
  Badge,
  type TableColumn,
  type TableSort,
} from '../src';

const check = async (container: HTMLElement) =>
  (await axe.run(container, { rules: { 'color-contrast': { enabled: false } } })).violations;

interface Person {
  id: string;
  name: string;
  role: string;
}
const people: Person[] = [
  { id: '1', name: 'Asha', role: 'Admin' },
  { id: '2', name: 'Ben', role: 'Editor' },
  { id: '3', name: 'Chen', role: 'Viewer' },
];
const columns: TableColumn<Person>[] = [
  { key: 'name', header: 'Name', sortable: true, cell: (p) => p.name },
  { key: 'role', header: 'Role', cell: (p) => <Badge type="info">{p.role}</Badge> },
];

function Demo({ onSort }: { onSort?: (s: TableSort | null) => void }) {
  const [sel, setSel] = useState<string[]>([]);
  const [sort, setSort] = useState<TableSort | null>(null);
  return (
    <Table
      heading="People"
      columns={columns}
      rows={people}
      getRowId={(p) => p.id}
      getRowLabel={(p) => `Select ${p.name}`}
      selectable
      selectedIds={sel}
      onSelectedChange={setSel}
      sort={sort}
      onSortChange={(s) => {
        setSort(s);
        onSort?.(s);
      }}
      toolbar={
        <TableToolbar resultsText="3 results available" selectedCount={sel.length}>
          <span>tools</span>
        </TableToolbar>
      }
    />
  );
}

describe('Table', () => {
  it('shows headings, rows and the results text', () => {
    render(<Demo />);
    expect(screen.getByRole('region', { name: 'People' })).toBeInTheDocument();
    expect(screen.getAllByRole('row')).toHaveLength(4);
    expect(screen.getByText('3 results available')).toBeInTheDocument();
    expect(screen.getByText('Chen')).toBeInTheDocument();
  });

  it('selects rows, updates the toolbar and the select-all state', async () => {
    const user = userEvent.setup();
    render(<Demo />);
    const all = screen.getByRole('checkbox', { name: 'Select all rows' });
    await user.click(screen.getByRole('checkbox', { name: 'Select Asha' }));
    expect(screen.getByText('1 result selected')).toBeInTheDocument();
    expect(all).toHaveProperty('indeterminate', true);
    await user.click(all);
    expect(screen.getByText('3 results selected')).toBeInTheDocument();
    expect(all).toBeChecked();
    await user.click(all);
    expect(screen.getByText('3 results available')).toBeInTheDocument();
  });

  it('select-all menu can select and clear', async () => {
    const user = userEvent.setup();
    render(<Demo />);
    await user.click(screen.getByRole('button', { name: 'More selection options' }));
    await user.click(screen.getByRole('menuitem', { name: 'Select all' }));
    expect(screen.getByText('3 results selected')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'More selection options' }));
    await user.click(screen.getByRole('menuitem', { name: 'Clear selection' }));
    expect(screen.getByText('3 results available')).toBeInTheDocument();
  });

  it('cycles sort: ascending, descending, none, and sets aria-sort', async () => {
    const user = userEvent.setup();
    const onSort = vi.fn();
    render(<Demo onSort={onSort} />);
    const th = screen.getByRole('columnheader', { name: /Name/ });
    expect(th).toHaveAttribute('aria-sort', 'none');
    await user.click(within(th).getByRole('button'));
    expect(onSort).toHaveBeenLastCalledWith({ key: 'name', direction: 'asc' });
    expect(th).toHaveAttribute('aria-sort', 'ascending');
    await user.click(within(th).getByRole('button'));
    expect(th).toHaveAttribute('aria-sort', 'descending');
    await user.click(within(th).getByRole('button'));
    expect(onSort).toHaveBeenLastCalledWith(null);
  });

  it('shows the empty message', () => {
    render(
      <Table
        columns={columns}
        rows={[]}
        getRowId={(p: Person) => p.id}
        emptyMessage="Nothing here"
      />,
    );
    expect(screen.getByText('Nothing here')).toBeInTheDocument();
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<Demo />);
    expect(await check(container)).toEqual([]);
  });
});

describe('Pagination', () => {
  function Demo({ pages = 10 }: { pages?: number }) {
    const [page, setPage] = useState(1);
    const [size, setSize] = useState(10);
    return (
      <Pagination
        page={page}
        pageCount={pages}
        onPageChange={setPage}
        pageSize={size}
        pageSizeOptions={[10, 20]}
        onPageSizeChange={setSize}
      />
    );
  }
  it('moves between pages and disables Previous and Next at the ends', async () => {
    const user = userEvent.setup();
    render(<Demo />);
    expect(screen.getByRole('button', { name: /Previous/ })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Page 1' })).toHaveAttribute('aria-current', 'page');
    await user.click(screen.getByRole('button', { name: /Next/ }));
    expect(screen.getByRole('button', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page');
    await user.click(screen.getByRole('button', { name: 'Page 10' }));
    expect(screen.getByRole('button', { name: /Next/ })).toBeDisabled();
  });
  it('folds long page lists with dots, and changes the page size', async () => {
    const user = userEvent.setup();
    const { container } = render(<Demo />);
    expect(screen.queryByRole('button', { name: 'Page 5' })).toBeNull();
    expect(screen.getAllByText('…').length).toBeGreaterThan(0);
    await user.click(screen.getByRole('button', { name: '10' }));
    await user.click(screen.getByRole('menuitem', { name: '20' }));
    expect(screen.getByRole('button', { name: '20' })).toBeInTheDocument();
    expect(await check(container)).toEqual([]);
  });
});

describe('CarouselBanner', () => {
  const slides = ['One', 'Two', 'Three'].map((t) => <p key={t}>{t}</p>);
  afterEach(() => vi.useRealTimers());

  it('shows the first banner and jumps when a bar is clicked', async () => {
    const user = userEvent.setup();
    const { container } = render(<CarouselBanner slides={slides} autoPlay={false} />);
    expect(screen.getByRole('button', { name: 'Go to banner 1' })).toHaveAttribute(
      'aria-current',
      'true',
    );
    await user.click(screen.getByRole('button', { name: 'Go to banner 3' }));
    expect(screen.getByRole('button', { name: 'Go to banner 3' })).toHaveAttribute(
      'aria-current',
      'true',
    );
    expect(await check(container)).toEqual([]);
  });

  it('changes by itself and wraps around', () => {
    vi.useFakeTimers();
    const onIndexChange = vi.fn();
    render(<CarouselBanner slides={slides} interval={1000} onIndexChange={onIndexChange} />);
    act(() => void vi.advanceTimersByTime(1000));
    expect(onIndexChange).toHaveBeenLastCalledWith(1);
    act(() => void vi.advanceTimersByTime(1000));
    expect(onIndexChange).toHaveBeenLastCalledWith(2);
    act(() => void vi.advanceTimersByTime(1000));
    expect(onIndexChange).toHaveBeenLastCalledWith(0);
  });

  it('stops while the pointer is over it and can be switched off', () => {
    vi.useFakeTimers();
    const onIndexChange = vi.fn();
    const { rerender } = render(
      <CarouselBanner slides={slides} interval={1000} onIndexChange={onIndexChange} />,
    );
    const group = screen.getByRole('group', { name: 'Banners' });
    act(() => {
      group.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
    });
    // React listens to mouseover for onMouseEnter.
    act(() => void vi.advanceTimersByTime(3000));
    expect(onIndexChange).not.toHaveBeenCalled();
    rerender(
      <CarouselBanner
        slides={slides}
        interval={1000}
        autoPlay={false}
        onIndexChange={onIndexChange}
      />,
    );
    act(() => void vi.advanceTimersByTime(3000));
    expect(onIndexChange).not.toHaveBeenCalled();
  });

  it('has a pause button that stops and restarts the changing', async () => {
    const onIndexChange = vi.fn();
    render(<CarouselBanner slides={slides} interval={1000} onIndexChange={onIndexChange} />);
    vi.useFakeTimers();
    act(() => screen.getByRole('button', { name: 'Pause banners' }).click());
    act(() => void vi.advanceTimersByTime(3000));
    expect(onIndexChange).not.toHaveBeenCalled();
    act(() => screen.getByRole('button', { name: 'Play banners' }).click());
    act(() => void vi.advanceTimersByTime(1000));
    expect(onIndexChange).toHaveBeenCalledWith(1);
  });

  it('has no pause button when it does not change by itself', () => {
    render(<CarouselBanner slides={slides} autoPlay={false} />);
    expect(screen.queryByRole('button', { name: /banners$/ })).toBeNull();
  });

  it('can be controlled from outside', () => {
    render(<CarouselBanner slides={slides} index={2} autoPlay={false} />);
    expect(screen.getByRole('button', { name: 'Go to banner 3' })).toHaveAttribute(
      'aria-current',
      'true',
    );
  });
});
