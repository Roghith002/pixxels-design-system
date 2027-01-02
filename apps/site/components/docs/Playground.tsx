'use client';
import { useState, type ReactNode } from 'react';
import CodeBlock from './CodeBlock';
import { Alert, Button, Checkbox, TextField, Toggle } from '../ui';
import { MagnifyingGlass, Plus } from '../icons';

type Opt = { id: string; label?: string };
export function Seg({
  label,
  opts,
  value,
  onChange,
}: {
  label: string;
  opts: Opt[];
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <div className="dx-pg__ctl">
      <span id={`pg-${label}`}>{label}</span>
      <div className="dx-seg" role="radiogroup" aria-labelledby={`pg-${label}`}>
        {opts.map((o) => (
          <button
            key={o.id}
            type="button"
            role="radio"
            aria-checked={value === o.id}
            className={value === o.id ? 'is-on' : ''}
            onClick={() => onChange(o.id)}
          >
            {o.label ?? o.id}
          </button>
        ))}
      </div>
    </div>
  );
}
export function Sw({
  label,
  on,
  onChange,
}: {
  label: string;
  on: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      className={`dx-sw${on ? ' is-on' : ''}`}
      onClick={() => onChange(!on)}
    >
      <i aria-hidden="true" />
      {label}
    </button>
  );
}

export function Shell({
  controls,
  code,
  children,
  start,
  after,
}: {
  controls: ReactNode;
  code: string;
  children: ReactNode;
  start?: boolean;
  /** Extra content between the preview and the code. */
  after?: ReactNode;
}) {
  return (
    <div className="dx-pg">
      <div className="dx-pg__bar">{controls}</div>
      <div className={`dx-ex__stage dx-pg__stage${start ? ' dx-ex__stage--start' : ''}`}>
        <i className="dx-x dx-x--tl" aria-hidden="true" />
        <i className="dx-x dx-x--tr" aria-hidden="true" />
        <i className="dx-x dx-x--bl" aria-hidden="true" />
        <i className="dx-x dx-x--br" aria-hidden="true" />
        {children}
      </div>
      {after}
      <CodeBlock code={code} />
    </div>
  );
}

/** Build a JSX tag. Long ones break onto several lines. */
export function tag(name: string, attrs: string[], body?: string): string {
  const one = `<${name}${attrs.length ? ' ' + attrs.join(' ') : ''}`;
  if (body === undefined) {
    return one.length > 70 ? `<${name}\n  ${attrs.join('\n  ')}\n/>` : `${one} />`;
  }
  return one.length > 70
    ? `<${name}\n  ${attrs.join('\n  ')}\n>\n  ${body}\n</${name}>`
    : `${one}>${body}</${name}>`;
}

const VARIANTS = ['filled', 'tonal', 'outline', 'text'].map((id) => ({ id }));
const SIZES = ['lg', 'md', 'sm'].map((id) => ({ id }));

function ButtonPg() {
  const [variant, setVariant] = useState('filled');
  const [size, setSize] = useState('md');
  const [icon, setIcon] = useState('none');
  const [disabled, setDisabled] = useState(false);
  const attrs: string[] = [];
  if (variant !== 'filled') attrs.push(`variant="${variant}"`);
  if (size !== 'md') attrs.push(`size="${size}"`);
  if (icon === 'left') attrs.push('leftIcon={Plus}');
  if (icon === 'right') attrs.push('rightIcon={Plus}');
  if (disabled) attrs.push('disabled');
  const code =
    (icon !== 'none' ? `import { Plus } from '@phosphor-icons/react';\n\n` : '') +
    tag('Button', attrs, 'Create');
  return (
    <Shell
      code={code}
      controls={
        <>
          <Seg label="Variant" opts={VARIANTS} value={variant} onChange={setVariant} />
          <Seg label="Size" opts={SIZES} value={size} onChange={setSize} />
          <Seg
            label="Icon"
            opts={[{ id: 'none' }, { id: 'left' }, { id: 'right' }]}
            value={icon}
            onChange={setIcon}
          />
          <Sw label="Disabled" on={disabled} onChange={setDisabled} />
        </>
      }
    >
      <Button
        variant={variant as 'filled'}
        size={size as 'md'}
        leftIcon={icon === 'left' ? Plus : undefined}
        rightIcon={icon === 'right' ? Plus : undefined}
        disabled={disabled}
      >
        Create
      </Button>
    </Shell>
  );
}

function AlertPg() {
  const [status, setStatus] = useState('info');
  const [type, setType] = useState('tonal');
  const [pos, setPos] = useState('left');
  const [heading, setHeading] = useState(true);
  const [actions, setActions] = useState(false);
  const [close, setClose] = useState(true);
  const attrs: string[] = [`status="${status}"`];
  if (type !== 'tonal') attrs.push(`type="${type}"`);
  if (pos !== 'left') attrs.push(`iconPosition="${pos}"`);
  if (heading) attrs.push('heading="Heads up"');
  if (actions) attrs.push('actions={<Button size="sm">Review</Button>}');
  if (close) attrs.push('onClose={() => {}}');
  const code = tag('Alert', attrs, 'Your trial ends in 3 days.');
  return (
    <Shell
      start
      code={code}
      controls={
        <>
          <Seg
            label="Status"
            opts={['info', 'success', 'warning', 'error', 'neutral'].map((id) => ({ id }))}
            value={status}
            onChange={setStatus}
          />
          <Seg
            label="Type"
            opts={[{ id: 'tonal' }, { id: 'filled' }]}
            value={type}
            onChange={setType}
          />
          <Seg label="Icon" opts={[{ id: 'left' }, { id: 'top' }]} value={pos} onChange={setPos} />
          <Sw label="Heading" on={heading} onChange={setHeading} />
          <Sw label="Actions" on={actions} onChange={setActions} />
          <Sw label="Close" on={close} onChange={setClose} />
        </>
      }
    >
      <Alert
        status={status as 'info'}
        type={type as 'tonal'}
        iconPosition={pos as 'left'}
        heading={heading ? 'Heads up' : undefined}
        actions={actions ? <Button size="sm">Review</Button> : undefined}
        onClose={close ? () => {} : undefined}
      >
        Your trial ends in 3 days.
      </Alert>
    </Shell>
  );
}

function TogglePg() {
  const [on, setOn] = useState(true);
  const [label, setLabel] = useState(true);
  const [disabled, setDisabled] = useState(false);
  const attrs: string[] = [];
  if (label) attrs.push('label="Email alerts"');
  else attrs.push('aria-label="Email alerts"');
  if (on) attrs.push('defaultChecked');
  if (disabled) attrs.push('disabled');
  return (
    <Shell
      code={tag('Toggle', attrs)}
      controls={
        <>
          <Sw label="On" on={on} onChange={setOn} />
          <Sw label="Visible label" on={label} onChange={setLabel} />
          <Sw label="Disabled" on={disabled} onChange={setDisabled} />
        </>
      }
    >
      <Toggle
        key={`${on}`}
        label={label ? 'Email alerts' : undefined}
        aria-label="Email alerts"
        defaultChecked={on}
        disabled={disabled}
      />
    </Shell>
  );
}

function CheckboxPg() {
  const [state, setState] = useState('checked');
  const [support, setSupport] = useState(false);
  const [error, setError] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const attrs: string[] = ['label="Send me updates"'];
  if (support) attrs.push('supportingText="You can change this later."');
  if (state === 'checked') attrs.push('defaultChecked');
  if (state === 'mixed') attrs.push('indeterminate');
  if (error) attrs.push('error');
  if (disabled) attrs.push('disabled');
  return (
    <Shell
      code={tag('Checkbox', attrs)}
      controls={
        <>
          <Seg
            label="State"
            opts={[{ id: 'unchecked' }, { id: 'checked' }, { id: 'mixed', label: 'some selected' }]}
            value={state}
            onChange={setState}
          />
          <Sw label="Supporting text" on={support} onChange={setSupport} />
          <Sw label="Error" on={error} onChange={setError} />
          <Sw label="Disabled" on={disabled} onChange={setDisabled} />
        </>
      }
    >
      <Checkbox
        key={state}
        label="Send me updates"
        supportingText={support ? 'You can change this later.' : undefined}
        defaultChecked={state === 'checked'}
        indeterminate={state === 'mixed'}
        error={error}
        disabled={disabled}
      />
    </Shell>
  );
}

function TextFieldPg() {
  const [label, setLabel] = useState(true);
  const [ph, setPh] = useState(true);
  const [help, setHelp] = useState(true);
  const [required, setRequired] = useState(false);
  const [icon, setIcon] = useState(false);
  const [error, setError] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const attrs: string[] = [];
  if (label) attrs.push('label="Project name"');
  else attrs.push('aria-label="Project name"');
  if (ph) attrs.push('placeholder="For example, Pixxels website"');
  if (help)
    attrs.push(`supportingText="${error ? 'Enter a project name.' : 'Shown on your dashboard.'}"`);
  if (error) attrs.push('error');
  if (required) attrs.push('required');
  if (icon) attrs.push('trailingIcon={MagnifyingGlass}');
  if (disabled) attrs.push('disabled');
  const code =
    (icon ? `import { MagnifyingGlass } from '@phosphor-icons/react';\n\n` : '') +
    tag('TextField', attrs);
  return (
    <Shell
      start
      code={code}
      controls={
        <>
          <Sw label="Label" on={label} onChange={setLabel} />
          <Sw label="Placeholder" on={ph} onChange={setPh} />
          <Sw label="Supporting text" on={help} onChange={setHelp} />
          <Sw label="Required" on={required} onChange={setRequired} />
          <Sw label="Icon" on={icon} onChange={setIcon} />
          <Sw label="Error" on={error} onChange={setError} />
          <Sw label="Disabled" on={disabled} onChange={setDisabled} />
        </>
      }
    >
      <TextField
        label={label ? 'Project name' : undefined}
        aria-label="Project name"
        placeholder={ph ? 'For example, Pixxels website' : undefined}
        supportingText={
          help ? (error ? 'Enter a project name.' : 'Shown on your dashboard.') : undefined
        }
        error={error}
        required={required}
        trailingIcon={icon ? MagnifyingGlass : undefined}
        disabled={disabled}
      />
    </Shell>
  );
}

export const KINDS = {
  button: ButtonPg,
  alert: AlertPg,
  toggle: TogglePg,
  checkbox: CheckboxPg,
  'text-field': TextFieldPg,
};
/** A live component with switches. Change a switch and the preview and the code change together. */
export default function Playground({ kind }: { kind: keyof typeof KINDS }) {
  const Pg = KINDS[kind];
  return <Pg />;
}
