import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { Info, CaretDown, Heart } from '@pixxels/icons';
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
  type UploadFile,
} from '..';

const col = { display: 'grid', gap: 24, width: 478 } as const;
const row = { display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' } as const;

const meta: Meta = { title: 'Components/Forms and inputs', parameters: { layout: 'padded' } };
export default meta;
type S = StoryObj;

export const TextFields: S = {
  render: () => (
    <div style={col}>
      <TextField
        label="Label"
        required
        labelInfo="Help text"
        placeholder="Placeholder"
        supportingText="Supporting text"
      />
      <TextField label="With icon" placeholder="Placeholder" trailingIcon={CaretDown} />
      <TextField label="Typed" defaultValue="Input" />
      <TextField label="Error" error defaultValue="Input" supportingText="Something is wrong" />
      <TextField
        label="Disabled"
        disabled
        placeholder="Placeholder"
        supportingText="Supporting text"
      />
      <TextArea label="Text area" placeholder="Placeholder" supportingText="Supporting text" />
    </div>
  ),
};

export const ChipInputs: S = {
  render: () => {
    const [a, setA] = useState(['Lorem ipsum', 'Dolor sit']);
    const [b, setB] = useState<string[]>([]);
    return (
      <div style={col}>
        <ChipInput
          label="Tags"
          value={a}
          onChange={setA}
          placeholder="Type and press Enter"
          supportingText="Press Enter or comma to add"
        />
        <ChipInput
          label="Multiline"
          multiline
          value={b}
          onChange={setB}
          placeholder="Type and press Enter"
        />
      </div>
    );
  },
};

export const CheckboxesAndRadios: S = {
  render: () => {
    const [v, setV] = useState('b');
    return (
      <div style={{ display: 'grid', gap: 32 }}>
        <div style={row}>
          <Checkbox label="Unchecked" />
          <Checkbox label="Checked" defaultChecked />
          <Checkbox label="Indeterminate" indeterminate />
          <Checkbox label="Error" error />
          <Checkbox label="Error checked" error defaultChecked />
          <Checkbox label="Disabled" disabled defaultChecked />
        </div>
        <CheckboxGroup label="Group" required supportingText="Supporting text">
          <Checkbox label="One" labelIcon={Heart} />
          <Checkbox label="Two" supportingText="Extra detail" />
          <Checkbox label="Three" />
        </CheckboxGroup>
        <RadioGroup label="Radio group" value={v} onChange={setV} supportingText="Supporting text">
          <Radio value="a" label="A" />
          <Radio value="b" label="B" supportingText="Extra detail" />
          <Radio value="c" label="C" disabled />
        </RadioGroup>
        <RadioGroup
          label="Error group"
          error
          value="a"
          onChange={() => {}}
          supportingText="Choose one"
        >
          <Radio value="a" label="A" />
          <Radio value="b" label="B" />
        </RadioGroup>
      </div>
    );
  },
};

export const Toggles: S = {
  render: () => (
    <div style={{ display: 'grid', gap: 16 }}>
      {(['sm', 'md', 'lg'] as const).map((s) => (
        <div key={s} style={row}>
          <Toggle size={s} aria-label={`${s} off`} />
          <Toggle size={s} defaultChecked aria-label={`${s} on`} />
          <Toggle size={s} disabled aria-label={`${s} disabled`} />
          <Toggle size={s} label={`Label (${s})`} />
        </div>
      ))}
    </div>
  ),
};

export const SearchFields: S = {
  render: () => {
    const [a, setA] = useState('');
    const [b, setB] = useState('Daniel Hayes');
    const [c, setC] = useState('Ralph Edwards');
    return (
      <div style={col}>
        <SearchField value={a} onChange={setA} />
        <SearchField value={b} onChange={setB} withButton />
        <SearchField value={c} onChange={setC} noResultsMessage="No results found" />
        <SearchField size="sm" value={a} onChange={setA} />
        <SearchField value="" onChange={() => {}} disabled />
      </div>
    );
  },
};

export const FileUploads: S = {
  render: () => {
    const [files, setFiles] = useState<UploadFile[]>([
      { id: '1', name: 'brief.pdf', sizeLabel: '1.2 MB', status: 'uploading', progress: 60 },
      { id: '2', name: 'logo.png', sizeLabel: '240 KB', status: 'uploaded' },
      { id: '3', name: 'huge.zip', status: 'error', errorMessage: 'File is larger than 5MB' },
    ]);
    return (
      <div style={{ display: 'grid', gap: 32, width: 640 }}>
        <FileUpload
          onFilesSelected={(f) => alert(f.map((x) => x.name).join(', '))}
          helpText="Maximum file size is 5MB"
          multiple
        />
        <FileUpload
          onFilesSelected={() => {}}
          files={files}
          onRemove={(f) => setFiles(files.filter((x) => x.id !== f.id))}
          helpText="Maximum file size is 5MB"
        />
        <FileUpload
          onFilesSelected={() => {}}
          error="Upload failed. Try again."
          helpText="Maximum file size is 5MB"
        />
      </div>
    );
  },
};
