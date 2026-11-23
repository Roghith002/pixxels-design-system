import { useState } from 'react';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { Plus } from '@pixxels/icons';
import {
  Select,
  MultiSelect,
  ButtonDropdown,
  ChipDropdown,
  CheckboxDropdown,
  AdvancedSearch,
  DatePicker,
  DateRangePicker,
  DatePickerField,
  parseDate,
  formatDate,
  type SelectOption,
  type DateRange,
} from '../src';

const check = async (container: HTMLElement) =>
  (await axe.run(container, { rules: { 'color-contrast': { enabled: false } } })).violations;

const fruit: SelectOption[] = [
  { value: 'apple', label: 'Apple' },
  { value: 'pear', label: 'Pear' },
  { value: 'plum', label: 'Plum', disabled: true },
];

function SingleDemo({ error }: { error?: boolean }) {
  const [v, setV] = useState<string | null>(null);
  return <Select label="Fruit" required options={fruit} value={v} onChange={setV} error={error} />;
}
function MultiDemo() {
  const [v, setV] = useState<string[]>(['apple']);
  return <MultiSelect label="Fruits" options={fruit} value={v} onChange={setV} />;
}

describe('Select', () => {
  it('opens, picks an option with the mouse and closes', async () => {
    const user = userEvent.setup();
    render(<SingleDemo />);
    const box = screen.getByRole('combobox', { name: /Fruit/ });
    expect(screen.getByPlaceholderText('Select')).toBeInTheDocument();
    await user.click(box);
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    await user.click(screen.getByRole('option', { name: 'Pear' }));
    expect(screen.queryByRole('listbox')).toBeNull();
    expect(box).toHaveValue('Pear');
  });

  it('works with the keyboard and skips nothing but picks the highlighted option', async () => {
    const user = userEvent.setup();
    render(<SingleDemo />);
    screen.getByRole('combobox').focus();
    await user.keyboard('{ArrowDown}');
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    await user.keyboard('{ArrowDown}{Enter}');
    expect(screen.getByRole('combobox')).toHaveValue('Pear');
  });

  it('closes on Escape and on an outside click', async () => {
    const user = userEvent.setup();
    render(
      <div>
        <SingleDemo />
        <button>outside</button>
      </div>,
    );
    await user.click(screen.getByRole('combobox'));
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('listbox')).toBeNull();
    await user.click(screen.getByRole('combobox'));
    await user.click(screen.getByText('outside'));
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('does not pick disabled options', async () => {
    const user = userEvent.setup();
    render(<SingleDemo />);
    await user.click(screen.getByRole('combobox'));
    await user.click(screen.getByRole('option', { name: 'Plum' }));
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toHaveValue('');
  });

  it('does not open when the field is disabled', async () => {
    const user = userEvent.setup();
    render(<Select label="Off" options={fruit} value={null} onChange={() => {}} disabled />);
    await user.click(screen.getByRole('combobox', { name: 'Off' }));
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('filters the list as the user types, and says so when nothing matches', async () => {
    const user = userEvent.setup();
    render(<SingleDemo />);
    await user.type(screen.getByRole('combobox'), 'PE');
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['Pear']);
    await user.clear(screen.getByRole('combobox'));
    expect(screen.getAllByRole('option')).toHaveLength(3);
    await user.type(screen.getByRole('combobox'), 'zzz');
    expect(screen.queryAllByRole('option')).toHaveLength(0);
    expect(screen.getByText('No results found')).toBeInTheDocument();
  });

  it('picks the first match with Enter and clears the typed text', async () => {
    const user = userEvent.setup();
    render(<SingleDemo />);
    await user.type(screen.getByRole('combobox'), 'pe{Enter}');
    expect(screen.getByRole('combobox')).toHaveValue('Pear');
    expect(screen.queryByRole('listbox')).toBeNull();
  });

  it('shows a nested option when a sub option matches', async () => {
    const user = userEvent.setup();
    render(
      <Select
        label="Nested"
        options={[
          { value: 'a', label: 'Group', options: [{ value: 'a1', label: 'Child' }] },
          { value: 'b', label: 'Other' },
        ]}
        value={null}
        onChange={() => {}}
      />,
    );
    await user.type(screen.getByRole('combobox'), 'chi');
    expect(screen.getAllByRole('option').map((o) => o.textContent)).toEqual(['Group', 'Child']);
  });

  it('shows a leading picture, like a flag', async () => {
    const user = userEvent.setup();
    render(
      <Select
        label="Country"
        options={[{ value: 'in', label: 'India', leading: <span data-testid="flag">F</span> }]}
        value="in"
        onChange={() => {}}
      />,
    );
    expect(screen.getByTestId('flag')).toBeInTheDocument();
    await user.click(screen.getByRole('combobox'));
    expect(within(screen.getByRole('listbox')).getByTestId('flag')).toBeInTheDocument();
  });

  it('opens sub options of a nested option', async () => {
    const user = userEvent.setup();
    render(
      <Select
        label="Nested"
        options={[{ value: 'a', label: 'Group', options: [{ value: 'a1', label: 'Child' }] }]}
        value={null}
        onChange={() => {}}
      />,
    );
    await user.click(screen.getByRole('combobox'));
    expect(screen.queryByRole('option', { name: 'Child' })).toBeNull();
    await user.click(screen.getByRole('button', { name: 'Show Group options' }));
    expect(screen.getByRole('option', { name: 'Child' })).toBeInTheDocument();
  });

  it('has no accessibility violations (closed, open, error)', async () => {
    const user = userEvent.setup();
    const { container } = render(<SingleDemo error />);
    expect(await check(container)).toEqual([]);
    await user.click(screen.getByRole('combobox'));
    expect(await check(container)).toEqual([]);
  });
});

describe('MultiSelect', () => {
  it('toggles options and shows chips that can be removed', async () => {
    const user = userEvent.setup();
    render(<MultiDemo />);
    expect(screen.getByRole('button', { name: 'Remove Apple' })).toBeInTheDocument();
    await user.click(screen.getByRole('combobox'));
    expect(screen.getByRole('listbox')).toHaveAttribute('aria-multiselectable', 'true');
    await user.click(screen.getByRole('option', { name: 'Pear' }));
    expect(screen.getByRole('listbox')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Remove Pear' })).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Remove Apple' }));
    expect(screen.queryByRole('button', { name: 'Remove Apple' })).toBeNull();
  });

  it('filters, adds with Enter, and removes the last chip with Backspace', async () => {
    const user = userEvent.setup();
    render(<MultiDemo />);
    await user.type(screen.getByRole('combobox'), 'pe{Enter}');
    expect(screen.getByRole('button', { name: 'Remove Pear' })).toBeInTheDocument();
    expect(screen.getByRole('combobox')).toHaveValue('');
    await user.keyboard('{Backspace}');
    expect(screen.queryByRole('button', { name: 'Remove Pear' })).toBeNull();
    expect(screen.getByRole('button', { name: 'Remove Apple' })).toBeInTheDocument();
  });
});

describe('Menus', () => {
  it('ButtonDropdown opens a menu and reports the chosen item', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <ButtonDropdown
        leftIcon={Plus}
        items={[{ value: 'x', label: 'New file' }]}
        onSelect={onSelect}
      >
        Create
      </ButtonDropdown>,
    );
    await user.click(screen.getByRole('button', { name: 'Create' }));
    await user.click(screen.getByRole('menuitem', { name: 'New file' }));
    expect(onSelect).toHaveBeenCalledWith('x');
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('ButtonDropdown menu works with arrow keys and Escape', async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <ButtonDropdown
        items={[
          { value: 'a', label: 'One' },
          { value: 'b', label: 'Two' },
        ]}
        onSelect={onSelect}
      >
        Menu
      </ButtonDropdown>,
    );
    await user.click(screen.getByRole('button', { name: 'Menu' }));
    expect(screen.getByRole('menuitem', { name: 'One' })).toHaveFocus();
    await user.keyboard('{ArrowDown}{Enter}');
    expect(onSelect).toHaveBeenCalledWith('b');
    await user.click(screen.getByRole('button', { name: 'Menu' }));
    await user.keyboard('{Escape}');
    expect(screen.queryByRole('menu')).toBeNull();
  });

  it('ChipDropdown shows the chosen label', async () => {
    const user = userEvent.setup();
    function Demo() {
      const [v, setV] = useState<string>();
      return (
        <ChipDropdown
          items={[
            { value: 'w', label: 'Week' },
            { value: 'm', label: 'Month' },
          ]}
          value={v}
          onChange={setV}
        >
          Period
        </ChipDropdown>
      );
    }
    render(<Demo />);
    await user.click(screen.getByRole('button', { name: 'Period' }));
    await user.click(screen.getByRole('menuitem', { name: 'Month' }));
    expect(screen.getByRole('button', { name: 'Month' })).toBeInTheDocument();
  });

  it('CheckboxDropdown has a checkbox and a menu', async () => {
    const user = userEvent.setup();
    const onCheckedChange = vi.fn();
    const onSelect = vi.fn();
    const { container } = render(
      <CheckboxDropdown
        checked={false}
        onCheckedChange={onCheckedChange}
        items={[{ value: 'all', label: 'Select all' }]}
        onSelect={onSelect}
      />,
    );
    await user.click(screen.getByRole('checkbox', { name: 'Select all rows' }));
    expect(onCheckedChange).toHaveBeenCalledWith(true);
    await user.click(screen.getByRole('button', { name: 'More selection options' }));
    await user.click(screen.getByRole('menuitem', { name: 'Select all' }));
    expect(onSelect).toHaveBeenCalledWith('all');
    expect(await check(container)).toEqual([]);
  });
});

describe('AdvancedSearch', () => {
  const cats = [
    { value: 'name', label: 'Name' },
    { value: 'email', label: 'Email' },
  ];
  function Demo({ onSearch }: { onSearch: (v: string, c: string) => void }) {
    const [q, setQ] = useState('');
    const [c, setC] = useState('name');
    return (
      <AdvancedSearch
        categories={cats}
        category={c}
        onCategoryChange={setC}
        value={q}
        onChange={setQ}
        onSearch={onSearch}
      />
    );
  }
  it('changes category, types and searches with Enter and the button', async () => {
    const user = userEvent.setup();
    const onSearch = vi.fn();
    const { container } = render(<Demo onSearch={onSearch} />);
    await user.click(screen.getByRole('button', { name: /Name/ }));
    await user.click(screen.getByRole('menuitem', { name: 'Email' }));
    expect(screen.getByRole('button', { name: /Email/ })).toBeInTheDocument();
    await user.type(screen.getByRole('searchbox'), 'ann{Enter}');
    expect(onSearch).toHaveBeenLastCalledWith('ann', 'email');
    await user.click(screen.getByRole('button', { name: 'Search' }));
    expect(onSearch).toHaveBeenCalledTimes(2);
    expect(await check(container)).toEqual([]);
  });
});

describe('date helpers', () => {
  it('formats and parses DD/MM/YYYY and rejects impossible dates', () => {
    expect(formatDate(new Date(2025, 2, 5))).toBe('05/03/2025');
    expect(parseDate('05/03/2025')?.getMonth()).toBe(2);
    expect(parseDate('31/02/2025')).toBeNull();
    expect(parseDate('5/3/2025')).toBeNull();
    expect(parseDate('hello')).toBeNull();
  });
});

describe('DatePicker', () => {
  it('shows the month, picks a day and moves between months', async () => {
    const user = userEvent.setup();
    function Demo() {
      const [v, setV] = useState<Date | null>(new Date(2025, 2, 15));
      return <DatePicker value={v} onChange={setV} />;
    }
    const { container } = render(<Demo />);
    expect(screen.getByRole('button', { name: 'March 2025' })).toBeInTheDocument();
    expect(
      screen.getByRole('button', { name: /15 March 2025/ }).closest('[role=gridcell]'),
    ).toHaveAttribute('aria-selected', 'true');
    await user.click(screen.getByRole('button', { name: /20 March 2025/ }));
    expect(
      screen.getByRole('button', { name: /20 March 2025/ }).closest('[role=gridcell]'),
    ).toHaveAttribute('aria-selected', 'true');
    await user.click(screen.getByRole('button', { name: 'Next month' }));
    expect(screen.getByRole('button', { name: 'April 2025' })).toBeInTheDocument();
    expect(await check(container)).toEqual([]);
  });

  it('moves with arrow keys and PageDown', async () => {
    const user = userEvent.setup();
    render(<DatePicker value={new Date(2025, 2, 31)} onChange={() => {}} />);
    screen.getByRole('button', { name: /31 March 2025/ }).focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('button', { name: /^\w+, 1 April 2025$/ })).toHaveFocus();
    await user.keyboard('{PageDown}');
    expect(screen.getByRole('button', { name: /^\w+, 1 May 2025$/ })).toHaveFocus();
  });

  it('switches to month and year choices', async () => {
    const user = userEvent.setup();
    function Demo() {
      const [v, setV] = useState<Date | null>(new Date(2025, 2, 15));
      return <DatePicker value={v} onChange={setV} />;
    }
    render(<Demo />);
    await user.click(screen.getByRole('button', { name: 'March 2025' }));
    await user.click(screen.getByRole('button', { name: 'Year 2025' }));
    await user.click(screen.getByRole('button', { name: '2027' }));
    await user.click(screen.getByRole('button', { name: 'Jun' }));
    expect(screen.getByRole('button', { name: 'June 2027' })).toBeInTheDocument();
  });

  it('does not allow dates before minDate', async () => {
    const today = new Date();
    const min = new Date(today.getFullYear(), today.getMonth(), 10);
    render(<DatePicker value={null} onChange={() => {}} minDate={min} />);
    expect(screen.getAllByRole('button').some((b) => (b as HTMLButtonElement).disabled)).toBe(true);
  });

  it('shows the footer when onClose is given', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    const onChange = vi.fn();
    render(<DatePicker value={new Date(2025, 2, 15)} onChange={onChange} onClose={onClose} />);
    await user.click(screen.getByRole('button', { name: 'Clear' }));
    expect(onChange).toHaveBeenCalledWith(null);
    await user.click(screen.getByRole('button', { name: 'Close' }));
    await user.click(screen.getByRole('button', { name: 'OK' }));
    expect(onClose).toHaveBeenCalledTimes(2);
  });
});

describe('DateRangePicker', () => {
  function Demo() {
    const [r, setR] = useState<DateRange>({ start: null, end: null });
    return (
      <>
        <DateRangePicker
          value={r}
          onChange={setR}
          presets={[
            {
              label: 'Week one',
              range: { start: new Date(2025, 2, 3), end: new Date(2025, 2, 9) },
            },
          ]}
        />
        <output data-testid="out">
          {r.start ? formatDate(r.start) : '-'} to {r.end ? formatDate(r.end) : '-'}
        </output>
      </>
    );
  }
  it('picks a start and an end, in either order', async () => {
    const user = userEvent.setup();
    render(<Demo />);
    await user.click(screen.getByRole('button', { name: 'Week one' }));
    expect(screen.getByTestId('out')).toHaveTextContent('03/03/2025 to 09/03/2025');
    await user.click(screen.getByRole('button', { name: /20 March 2025/ }));
    expect(screen.getByTestId('out')).toHaveTextContent('20/03/2025 to -');
    await user.click(screen.getByRole('button', { name: /12 March 2025/ }));
    expect(screen.getByTestId('out')).toHaveTextContent('12/03/2025 to 20/03/2025');
    expect(
      screen.getByRole('button', { name: /15 March 2025/ }).closest('[role=gridcell]'),
    ).toHaveAttribute('aria-selected', 'true');
  });
});

describe('DatePickerField', () => {
  function Demo({ onChange }: { onChange?: (d: Date | null) => void }) {
    const [v, setV] = useState<Date | null>(null);
    return (
      <DatePickerField
        label="Date"
        required
        value={v}
        onChange={(d) => {
          setV(d);
          onChange?.(d);
        }}
      />
    );
  }
  it('accepts typed dates and ignores incomplete or impossible ones', async () => {
    const user = userEvent.setup();
    const onChange = vi.fn();
    render(<Demo onChange={onChange} />);
    const input = screen.getByLabelText(/Date/);
    await user.type(input, '31/02/2025');
    expect(onChange).not.toHaveBeenCalled();
    await user.clear(input);
    await user.type(input, '05/03/2025');
    expect(onChange).toHaveBeenLastCalledWith(new Date(2025, 2, 5));
    await user.tab();
    expect(input).toHaveValue('05/03/2025');
  });

  it('opens the calendar, picks a day, closes and fills the text', async () => {
    const user = userEvent.setup();
    const { container } = render(<Demo />);
    await user.click(screen.getByRole('button', { name: 'Open calendar' }));
    expect(screen.getByRole('dialog', { name: 'Choose a date' })).toBeInTheDocument();
    expect(await check(container)).toEqual([]);
    const buttons = screen.getAllByRole('button', { name: /^\w+, 15 \w+ \d{4}$/ });
    await user.click(buttons[0]!);
    expect(screen.queryByRole('dialog')).toBeNull();
    const now = new Date();
    expect(screen.getByLabelText(/Date/)).toHaveValue(
      formatDate(new Date(now.getFullYear(), now.getMonth(), 15)),
    );
  });
});
