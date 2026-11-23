import { useState } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import axe from 'axe-core';
import {
  TextField,
  TextArea,
  ChipInput,
  Checkbox,
  CheckboxGroup,
  Radio,
  RadioGroup,
  Toggle,
  SearchField,
  FileUpload,
} from '../src';

const check = async (container: HTMLElement) =>
  (await axe.run(container, { rules: { 'color-contrast': { enabled: false } } })).violations;

describe('TextField and TextArea', () => {
  it('connects the label to the input and shows supporting text', async () => {
    const { container } = render(
      <TextField label="Email" required supportingText="We never share it" />,
    );
    const input = screen.getByLabelText(/Email/);
    expect(input).toBeRequired();
    expect(input).toHaveAccessibleDescription('We never share it');
    expect(await check(container)).toEqual([]);
  });
  it('marks errors for assistive tech', () => {
    render(<TextField label="Name" error supportingText="Required" />);
    expect(screen.getByLabelText('Name')).toHaveAttribute('aria-invalid', 'true');
  });
  it('disables the input', () => {
    render(<TextField label="Name" disabled />);
    expect(screen.getByLabelText('Name')).toBeDisabled();
  });
  it('TextArea works and passes accessibility checks', async () => {
    const { container } = render(<TextArea label="Notes" placeholder="Type here" />);
    expect(screen.getByLabelText('Notes').tagName).toBe('TEXTAREA');
    expect(await check(container)).toEqual([]);
  });
});

describe('ChipInput', () => {
  function Harness() {
    const [v, setV] = useState<string[]>(['one']);
    return <ChipInput label="Tags" value={v} onChange={setV} />;
  }
  it('adds a chip on Enter and removes it with the close icon', () => {
    render(<Harness />);
    const input = screen.getByLabelText('Tags');
    fireEvent.change(input, { target: { value: 'two' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getByText('two')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Remove one' }));
    expect(screen.queryByText('one')).toBeNull();
  });
  it('removes the last chip with Backspace on an empty input', () => {
    render(<Harness />);
    fireEvent.keyDown(screen.getByLabelText('Tags'), { key: 'Backspace' });
    expect(screen.queryByText('one')).toBeNull();
  });
  it('does not add the same chip twice', () => {
    render(<Harness />);
    const input = screen.getByLabelText('Tags');
    fireEvent.change(input, { target: { value: 'one' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(screen.getAllByText('one')).toHaveLength(1);
  });
});

describe('Checkbox', () => {
  it('toggles and reports the change', () => {
    const onChange = vi.fn();
    render(<Checkbox label="Agree" onChange={onChange} />);
    fireEvent.click(screen.getByLabelText('Agree'));
    expect(onChange).toHaveBeenCalled();
    expect(screen.getByLabelText('Agree')).toBeChecked();
  });
  it('supports the indeterminate state', () => {
    render(<Checkbox label="Some" indeterminate />);
    expect((screen.getByLabelText('Some') as HTMLInputElement).indeterminate).toBe(true);
  });
  it('group passes accessibility checks', async () => {
    const { container } = render(
      <CheckboxGroup label="Fruit" required supportingText="Pick any">
        <Checkbox label="Apple" />
        <Checkbox label="Pear" supportingText="Juicy" />
      </CheckboxGroup>,
    );
    expect(screen.getByRole('group', { name: /Fruit/ })).toBeInTheDocument();
    expect(await check(container)).toEqual([]);
  });
});

describe('Radio', () => {
  function Harness({ onChange }: { onChange?: (v: string) => void }) {
    const [v, setV] = useState('a');
    return (
      <RadioGroup
        label="Choice"
        value={v}
        onChange={(x) => {
          setV(x);
          onChange?.(x);
        }}
      >
        <Radio value="a" label="A" />
        <Radio value="b" label="B" />
      </RadioGroup>
    );
  }
  it('selects one option at a time', () => {
    const onChange = vi.fn();
    render(<Harness onChange={onChange} />);
    expect(screen.getByLabelText('A')).toBeChecked();
    fireEvent.click(screen.getByLabelText('B'));
    expect(onChange).toHaveBeenCalledWith('b');
    expect(screen.getByLabelText('B')).toBeChecked();
    expect(screen.getByLabelText('A')).not.toBeChecked();
  });
  it('passes accessibility checks', async () => {
    const { container } = render(<Harness />);
    expect(await check(container)).toEqual([]);
  });
});

describe('Toggle', () => {
  it('is announced as a switch and flips', () => {
    render(<Toggle label="Wi-Fi" />);
    const sw = screen.getByRole('switch', { name: 'Wi-Fi' });
    expect(sw).not.toBeChecked();
    fireEvent.click(sw);
    expect(sw).toBeChecked();
  });
  it('works for every size and passes accessibility checks', async () => {
    const { container } = render(
      <div>
        <Toggle size="sm" aria-label="s" />
        <Toggle size="md" aria-label="m" />
        <Toggle size="lg" aria-label="l" disabled />
      </div>,
    );
    expect(screen.getAllByRole('switch')).toHaveLength(3);
    expect(await check(container)).toEqual([]);
  });
});

describe('SearchField', () => {
  function Harness({ onSearch }: { onSearch?: (v: string) => void }) {
    const [v, setV] = useState('');
    return <SearchField value={v} onChange={setV} onSearch={onSearch} withButton />;
  }
  it('types, searches on Enter and clears', () => {
    const onSearch = vi.fn();
    render(<Harness onSearch={onSearch} />);
    const input = screen.getByRole('searchbox', { name: 'Search' });
    fireEvent.change(input, { target: { value: 'cats' } });
    fireEvent.keyDown(input, { key: 'Enter' });
    expect(onSearch).toHaveBeenCalledWith('cats');
    fireEvent.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(input).toHaveValue('');
  });
  it('shows the no-results message and passes accessibility checks', async () => {
    const { container } = render(
      <SearchField value="zzz" onChange={() => {}} noResultsMessage="No results found" />,
    );
    expect(screen.getByText('No results found')).toBeInTheDocument();
    expect(await check(container)).toEqual([]);
  });
});

describe('FileUpload', () => {
  it('reports chosen files', () => {
    const onFilesSelected = vi.fn();
    const { container } = render(<FileUpload onFilesSelected={onFilesSelected} accept=".pdf" />);
    const file = new File(['x'], 'a.pdf', { type: 'application/pdf' });
    fireEvent.change(container.querySelector('input[type=file]')!, { target: { files: [file] } });
    expect(onFilesSelected).toHaveBeenCalledWith([file]);
  });
  it('reports dropped files', () => {
    const onFilesSelected = vi.fn();
    render(<FileUpload onFilesSelected={onFilesSelected} />);
    const file = new File(['x'], 'b.png');
    fireEvent.drop(screen.getByText('Drag and drop file here').closest('div')!.parentElement!, {
      dataTransfer: { files: [file] },
    });
    expect(onFilesSelected).toHaveBeenCalledWith([file]);
  });
  it('lists files with progress, errors and remove', async () => {
    const onRemove = vi.fn();
    const files = [
      { id: '1', name: 'one.pdf', sizeLabel: '1 MB', status: 'uploading' as const, progress: 40 },
      { id: '2', name: 'two.pdf', sizeLabel: '2 MB', status: 'uploaded' as const },
      { id: '3', name: 'three.pdf', status: 'error' as const, errorMessage: 'Too large' },
    ];
    const { container } = render(
      <FileUpload
        onFilesSelected={() => {}}
        files={files}
        onRemove={onRemove}
        error="Some files failed"
      />,
    );
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '40');
    expect(screen.getByText('Too large')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Remove two.pdf' }));
    expect(onRemove).toHaveBeenCalledWith(files[1]);
    expect(await check(container)).toEqual([]);
  });
});
