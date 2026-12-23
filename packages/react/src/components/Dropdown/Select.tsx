import {
  useCallback,
  useId,
  useMemo,
  useRef,
  useState,
  type KeyboardEvent,
  type ReactNode,
} from 'react';
import { PxIcon, CaretDown, CaretUp, Check } from '@pixxels/icons';
import { FieldShell, fieldStyles } from '../Field/Field';
import { Chip } from '../Chip';
import { cx } from '../../utils/cx';
import { useDismiss } from './useDismiss';
import { useUpOffset } from './useUpOffset';
import styles from './Dropdown.module.css';

export interface SelectOption {
  value: string;
  label: string;
  /** Small picture before the label, for example a country flag. */
  leading?: ReactNode;
  disabled?: boolean;
  /** Sub options. The option gets a caret that opens them (a nested dropdown). */
  options?: SelectOption[];
}

interface BaseProps {
  options: SelectOption[];
  label?: ReactNode;
  required?: boolean;
  placeholder?: string;
  /** Shown in the list when typing matches nothing. Default "No results found". */
  noResultsText?: string;
  supportingText?: ReactNode;
  error?: boolean;
  disabled?: boolean;
  /** Which way the list opens. Default "down". Use "up" near the bottom of the screen. */
  placement?: 'down' | 'up';
  /** Opens the list on first render. For docs and screenshots. */
  defaultOpen?: boolean;
  id?: string;
  className?: string;
}

export interface SelectProps extends BaseProps {
  value: string | null;
  onChange: (value: string) => void;
}

export interface MultiSelectProps extends BaseProps {
  value: string[];
  onChange: (value: string[]) => void;
}

interface Row {
  option: SelectOption;
  depth: number;
  parent: boolean;
  expanded: boolean;
}

function findOption(list: SelectOption[], value: string): SelectOption | undefined {
  for (const o of list) {
    if (o.value === value) return o;
    const inner = o.options && findOption(o.options, value);
    if (inner) return inner;
  }
  return undefined;
}

/** The values of every group that holds `value`, so the list opens with the chosen option in view. */
function ancestorsOf(list: SelectOption[], value: string, trail: string[] = []): string[] | null {
  for (const o of list) {
    if (o.value === value) return trail;
    const inner = o.options && ancestorsOf(o.options, value, [...trail, o.value]);
    if (inner) return inner;
  }
  return null;
}

/** Keeps options whose label contains `query`, or that have a sub option that does. */
function filterOptions(list: SelectOption[], query: string): SelectOption[] {
  const q = query.trim().toLowerCase();
  if (!q) return list;
  const out: SelectOption[] = [];
  for (const o of list) {
    const kids = o.options ? filterOptions(o.options, query) : undefined;
    if (o.label.toLowerCase().includes(q) || kids?.length) {
      out.push(kids?.length ? { ...o, options: kids } : { ...o, options: undefined });
    }
  }
  return out;
}

function SelectBase(
  props: BaseProps &
    (
      | { multiple: false; value: string | null; onChange: (v: string) => void }
      | { multiple: true; value: string[]; onChange: (v: string[]) => void }
    ),
) {
  const {
    options,
    label,
    required,
    placeholder = 'Select',
    noResultsText = 'No results found',
    supportingText,
    error,
    disabled,
    placement = 'down',
    defaultOpen = false,
    className,
  } = props;
  const auto = useId();
  const id = props.id ?? auto;
  const listId = `${id}-list`;
  const [open, setOpen] = useState(defaultOpen);
  const [active, setActive] = useState(0);
  const [query, setQuery] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const [expandedSet, setExpandedSet] = useState<Set<string>>(() => {
    const first = props.multiple ? props.value[0] : props.value;
    return new Set((first && ancestorsOf(options, first)) || []);
  });
  const root = useRef<HTMLDivElement>(null);
  const box = useRef<HTMLDivElement>(null);
  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
  }, []);
  useDismiss(open, root, close);
  const upStyle = useUpOffset(open && placement === 'up', root);

  const selected: string[] = props.multiple ? props.value : props.value ? [props.value] : [];

  const rows = useMemo(() => {
    const out: Row[] = [];
    const searching = query.trim() !== '';
    const walk = (list: SelectOption[], depth: number) => {
      for (const option of list) {
        const parent = !!option.options?.length;
        const expanded = parent && (searching || expandedSet.has(option.value));
        out.push({ option, depth, parent, expanded });
        if (expanded) walk(option.options!, depth + 1);
      }
    };
    walk(filterOptions(options, query), 0);
    return out;
  }, [options, expandedSet, query]);

  const toggleExpand = (value: string, to?: boolean) =>
    setExpandedSet((prev) => {
      const next = new Set(prev);
      const want = to ?? !next.has(value);
      if (want) next.add(value);
      else next.delete(value);
      return next;
    });

  const choose = (option: SelectOption) => {
    if (option.disabled) return;
    if (props.multiple) {
      const has = props.value.includes(option.value);
      props.onChange(
        has ? props.value.filter((v) => v !== option.value) : [...props.value, option.value],
      );
      setQuery('');
    } else {
      props.onChange(option.value);
      close();
    }
    input.current?.focus();
  };

  const openList = () => {
    if (disabled) return;
    const first = rows.findIndex((r) => selected.includes(r.option.value));
    setActive(Math.max(first, 0));
    setOpen(true);
  };

  const onKeyDown = (e: KeyboardEvent) => {
    if (disabled) return;
    if (!open) {
      if (['ArrowDown', 'ArrowUp', 'Enter'].includes(e.key)) {
        e.preventDefault();
        openList();
      }
      return;
    }
    const row = rows[active];
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setActive((a) => Math.min(a + 1, rows.length - 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActive((a) => Math.max(a - 1, 0));
        break;
      case 'ArrowRight':
        if (query === '' && row?.parent) {
          e.preventDefault();
          toggleExpand(row.option.value, true);
        }
        break;
      case 'ArrowLeft':
        if (query === '' && row?.parent && row.expanded) {
          e.preventDefault();
          toggleExpand(row.option.value, false);
        }
        break;
      case 'Enter':
        e.preventDefault();
        if (row) choose(row.option);
        break;
      case 'Backspace':
        if (props.multiple && query === '' && props.value.length) {
          props.onChange(props.value.slice(0, -1));
        }
        break;
      case 'Tab':
        close();
        break;
    }
  };

  const labelId = label ? `${id}-label` : undefined;
  const singleOption =
    !props.multiple && selected[0] ? findOption(options, selected[0]) : undefined;

  return (
    <FieldShell
      id={id}
      label={label}
      required={required}
      supportingText={supportingText}
      error={error}
      disabled={disabled}
      className={className}
    >
      <div ref={root} className={styles.anchor}>
        <div
          ref={box}
          className={cx(fieldStyles.box, styles.trigger, props.multiple && styles.triggerMulti)}
          onMouseDown={(e) => {
            const t = e.target as HTMLElement;
            if (t !== input.current && !t.closest('button')) {
              e.preventDefault();
              input.current?.focus();
            }
          }}
          onClick={(e) => {
            if (disabled) return;
            if (!open) openList();
            else if (e.target !== input.current) close();
          }}
        >
          <div className={styles.value}>
            {!props.multiple && !open && singleOption?.leading && (
              <span className={styles.leading}>{singleOption.leading}</span>
            )}
            {props.multiple &&
              selected.map((v) => {
                const o = findOption(options, v);
                return (
                  <Chip
                    key={v}
                    size="lg"
                    disabled={disabled}
                    removeLabel={`Remove ${o?.label ?? v}`}
                    onRemove={(e) => {
                      e.stopPropagation();
                      props.onChange(props.value.filter((x) => x !== v));
                    }}
                  >
                    {o?.label ?? v}
                  </Chip>
                );
              })}
            <input
              ref={input}
              id={id}
              role="combobox"
              type="text"
              autoComplete="off"
              aria-autocomplete="list"
              aria-haspopup="listbox"
              aria-expanded={open}
              aria-controls={listId}
              aria-invalid={error || undefined}
              aria-required={required || undefined}
              aria-activedescendant={open && rows[active] ? `${id}-opt-${active}` : undefined}
              className={cx(styles.search, !open && !props.multiple && styles.searchClosed)}
              disabled={disabled}
              value={open || props.multiple ? query : (singleOption?.label ?? '')}
              placeholder={
                props.multiple
                  ? selected.length
                    ? ''
                    : placeholder
                  : open && singleOption
                    ? singleOption.label
                    : placeholder
              }
              onFocus={(e) => e.target.select()}
              onChange={(e) => {
                setQuery(e.target.value);
                setActive(0);
                if (!open) setOpen(true);
              }}
              onKeyDown={onKeyDown}
            />
          </div>
          <span className={styles.caret} aria-hidden="true">
            <PxIcon icon={open ? CaretUp : CaretDown} size={24} />
          </span>
        </div>
        {open && (
          <ul
            id={listId}
            role="listbox"
            aria-multiselectable={props.multiple || undefined}
            aria-labelledby={labelId}
            className={cx(styles.popup, styles.listbox, placement === 'up' && styles.popupUp)}
            style={upStyle}
          >
            {rows.length === 0 && (
              <li role="presentation" className={styles.empty}>
                {noResultsText}
              </li>
            )}
            {rows.map((row, i) => {
              const isSel = selected.includes(row.option.value);
              return (
                <li
                  key={row.option.value}
                  id={`${id}-opt-${i}`}
                  role="option"
                  aria-selected={isSel}
                  aria-disabled={row.option.disabled || undefined}
                  data-active={i === active || undefined}
                  className={cx(styles.option, isSel && styles.optionSelected)}
                  style={{ paddingInlineStart: 14 + row.depth * 24 }}
                  onMouseEnter={() => setActive(i)}
                  onMouseDown={(e) => e.preventDefault()}
                  onClick={() => choose(row.option)}
                >
                  {props.multiple && (
                    <span className={cx(styles.tick, isSel && styles.tickOn)} aria-hidden="true">
                      {isSel && <PxIcon icon={Check} size={16} />}
                    </span>
                  )}
                  {row.option.leading && (
                    <span className={styles.leading}>{row.option.leading}</span>
                  )}
                  <span className={styles.itemLabel}>{row.option.label}</span>
                  {row.parent && (
                    <button
                      type="button"
                      tabIndex={-1}
                      className={styles.expand}
                      aria-label={`${row.expanded ? 'Hide' : 'Show'} ${row.option.label} options`}
                      aria-expanded={row.expanded}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleExpand(row.option.value);
                      }}
                    >
                      <PxIcon icon={row.expanded ? CaretUp : CaretDown} size={24} />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </FieldShell>
  );
}

/** A dropdown field where the user picks one option. Options can have sub options (nested) and a leading picture such as a flag. */
export function Select(props: SelectProps) {
  return <SelectBase {...props} multiple={false} />;
}

/** A dropdown field where the user picks several options. Picked options show as removable chips. */
export function MultiSelect(props: MultiSelectProps) {
  return <SelectBase {...props} multiple={true} />;
}
