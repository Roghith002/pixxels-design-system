import {
  forwardRef,
  useId,
  useRef,
  useState,
  type InputHTMLAttributes,
  type KeyboardEvent,
  type TextareaHTMLAttributes,
} from 'react';
import { PxIcon, type Icon } from '@pixxels/icons';
import { Chip } from '../Chip';
import { FieldShell, fieldStyles as f, type FieldShellProps } from '../Field/Field';
import { cx } from '../../utils/cx';
import chipStyles from './ChipInput.module.css';

type Shared = Pick<
  FieldShellProps,
  'label' | 'required' | 'labelInfo' | 'supportingText' | 'error'
>;

export interface TextFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size'>, Shared {
  /** Icon at the end of the field. */
  trailingIcon?: Icon;
}

export const TextField = forwardRef<HTMLInputElement, TextFieldProps>(function TextField(
  {
    label,
    required,
    labelInfo,
    supportingText,
    error,
    trailingIcon,
    disabled,
    id,
    className,
    ...rest
  },
  ref,
) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <FieldShell
      id={fid}
      label={label}
      required={required}
      labelInfo={labelInfo}
      supportingText={supportingText}
      error={error}
      disabled={disabled}
      className={className}
    >
      <div className={f.box}>
        <input
          ref={ref}
          id={fid}
          className={f.input}
          disabled={disabled}
          required={required}
          aria-invalid={error || undefined}
          aria-describedby={supportingText ? `${fid}-supporting` : undefined}
          {...rest}
        />
        {trailingIcon && (
          <span className={f.trail}>
            <PxIcon icon={trailingIcon} size={20} />
          </span>
        )}
      </div>
    </FieldShell>
  );
});

export interface TextAreaProps extends TextareaHTMLAttributes<HTMLTextAreaElement>, Shared {}

export const TextArea = forwardRef<HTMLTextAreaElement, TextAreaProps>(function TextArea(
  { label, required, labelInfo, supportingText, error, disabled, id, className, rows = 5, ...rest },
  ref,
) {
  const auto = useId();
  const fid = id ?? auto;
  return (
    <FieldShell
      id={fid}
      label={label}
      required={required}
      labelInfo={labelInfo}
      supportingText={supportingText}
      error={error}
      disabled={disabled}
      className={className}
    >
      <div className={cx(f.box, chipStyles.alignTop, chipStyles.areaBox)}>
        <textarea
          ref={ref}
          id={fid}
          rows={rows}
          className={f.input}
          disabled={disabled}
          required={required}
          aria-invalid={error || undefined}
          aria-describedby={supportingText ? `${fid}-supporting` : undefined}
          {...rest}
        />
      </div>
    </FieldShell>
  );
});

export interface ChipInputProps extends Shared {
  /** The chips (values) currently in the field. */
  value: string[];
  onChange: (value: string[]) => void;
  placeholder?: string;
  disabled?: boolean;
  /** Taller field, like the Text Area. */
  multiline?: boolean;
  id?: string;
  className?: string;
}

/** A field that turns what you type into removable chips. Enter or comma adds a chip, Backspace removes the last one. */
export function ChipInput({
  value,
  onChange,
  placeholder,
  disabled,
  multiline,
  label,
  required,
  labelInfo,
  supportingText,
  error,
  id,
  className,
}: ChipInputProps) {
  const auto = useId();
  const fid = id ?? auto;
  const [draft, setDraft] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const commit = () => {
    const v = draft.trim();
    if (v && !value.includes(v)) onChange([...value, v]);
    setDraft('');
  };
  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      commit();
    } else if (e.key === 'Backspace' && !draft && value.length) {
      onChange(value.slice(0, -1));
    }
  };

  return (
    <FieldShell
      id={fid}
      label={label}
      required={required}
      labelInfo={labelInfo}
      supportingText={supportingText}
      error={error}
      disabled={disabled}
      className={className}
    >
      <div
        className={cx(f.box, chipStyles.chips, multiline && chipStyles.multiline)}
        onClick={() => inputRef.current?.focus()}
      >
        {value.map((v) => (
          <Chip
            key={v}
            onRemove={() => onChange(value.filter((x) => x !== v))}
            removeLabel={`Remove ${v}`}
            disabled={disabled}
          >
            {v}
          </Chip>
        ))}
        <input
          ref={inputRef}
          id={fid}
          className={cx(f.input, chipStyles.input)}
          value={draft}
          placeholder={value.length ? undefined : placeholder}
          disabled={disabled}
          aria-invalid={error || undefined}
          aria-describedby={supportingText ? `${fid}-supporting` : undefined}
          onChange={(e) => setDraft(e.target.value)}
          onKeyDown={onKeyDown}
          onBlur={commit}
        />
      </div>
    </FieldShell>
  );
}
