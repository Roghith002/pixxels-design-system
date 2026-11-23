import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { PxIcon, CaretDown, CaretLeft, CaretRight, CaretUp } from '@pixxels/icons';
import { Button, IconButton } from '../Button';
import { cx } from '../../utils/cx';
import {
  MONTHS,
  WEEKDAYS,
  addDays,
  addMonths,
  day,
  dayKey,
  monthGrid,
  monthStart,
  sameDay,
} from './dates';
import styles from './DatePicker.module.css';

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface DateRangePreset {
  label: string;
  range: { start: Date; end: Date };
}

interface CommonProps {
  /** Earliest date the user can pick. */
  minDate?: Date;
  /** Latest date the user can pick. */
  maxDate?: Date;
  /** Return true for dates the user may not pick. */
  isDateDisabled?: (date: Date) => boolean;
  /** Shows a footer with Close, Clear and OK. Close and OK call this. */
  onClose?: () => void;
  className?: string;
}

export interface DatePickerProps extends CommonProps {
  value: Date | null;
  onChange: (value: Date | null) => void;
}

export interface DateRangePickerProps extends CommonProps {
  value: DateRange;
  onChange: (value: DateRange) => void;
  /** Quick choices such as "Last 7 days". */
  presets?: DateRangePreset[];
  /** "start" puts the quick choices on the left, "top" puts them above. Default "start". */
  presetsPlacement?: 'start' | 'top';
}

type View = 'days' | 'months' | 'years';

type PanelProps = CommonProps &
  (
    | { mode: 'single'; value: Date | null; onChange: (v: Date | null) => void }
    | {
        mode: 'range';
        value: DateRange;
        onChange: (v: DateRange) => void;
        presets?: DateRangePreset[];
        presetsPlacement?: 'start' | 'top';
      }
  );

function Panel(props: PanelProps) {
  const { minDate, maxDate, isDateDisabled, onClose, className } = props;
  const today = useMemo(() => day(new Date()), []);
  const anchor = props.mode === 'single' ? props.value : (props.value.start ?? props.value.end);
  const [view, setView] = useState<View>('days');
  const [cursor, setCursor] = useState(() => monthStart(anchor ?? today));
  const [focusDate, setFocusDate] = useState(() => anchor ?? today);
  const [yearPage, setYearPage] = useState(
    () => Math.floor((anchor ?? today).getFullYear() / 12) * 12,
  );
  const cells = useRef(new Map<string, HTMLButtonElement>());
  const wantFocus = useRef(false);

  useEffect(() => {
    if (wantFocus.current) {
      wantFocus.current = false;
      cells.current.get(dayKey(focusDate))?.focus();
    }
  }, [focusDate, cursor]);

  const blocked = (d: Date) =>
    (!!minDate && d < day(minDate)) || (!!maxDate && d > day(maxDate)) || !!isDateDisabled?.(d);

  const range = props.mode === 'range' ? props.value : null;
  const pick = (d: Date) => {
    if (blocked(d)) return;
    setFocusDate(d);
    if (d.getMonth() !== cursor.getMonth() || d.getFullYear() !== cursor.getFullYear()) {
      setCursor(monthStart(d));
    }
    if (props.mode === 'single') {
      props.onChange(d);
    } else {
      const { start, end } = props.value;
      if (!start || end) props.onChange({ start: d, end: null });
      else if (d < start) props.onChange({ start: d, end: start });
      else props.onChange({ start, end: d });
    }
  };

  const onGridKey = (e: KeyboardEvent) => {
    const step: Record<string, (d: Date) => Date> = {
      ArrowLeft: (d) => addDays(d, -1),
      ArrowRight: (d) => addDays(d, 1),
      ArrowUp: (d) => addDays(d, -7),
      ArrowDown: (d) => addDays(d, 7),
      PageUp: (d) => addMonths(d, -1),
      PageDown: (d) => addMonths(d, 1),
      Home: (d) => addDays(d, -d.getDay()),
      End: (d) => addDays(d, 6 - d.getDay()),
    };
    const fn = step[e.key];
    if (!fn) return;
    e.preventDefault();
    const next = fn(focusDate);
    wantFocus.current = true;
    setFocusDate(next);
    setCursor(monthStart(next));
  };

  const goPrev = () => {
    if (view === 'days') setCursor((c) => addMonths(c, -1));
    else if (view === 'months') setCursor((c) => addMonths(c, -12));
    else setYearPage((p) => p - 12);
  };
  const goNext = () => {
    if (view === 'days') setCursor((c) => addMonths(c, 1));
    else if (view === 'months') setCursor((c) => addMonths(c, 12));
    else setYearPage((p) => p + 12);
  };
  const unit = view === 'days' ? 'month' : view === 'months' ? 'year' : 'years';

  const title =
    view === 'years'
      ? `${yearPage} – ${yearPage + 11}`
      : `${MONTHS[cursor.getMonth()]} ${cursor.getFullYear()}`;
  const inRange = (d: Date) => !!range?.start && !!range.end && d > range.start && d < range.end;
  const grid = monthGrid(cursor);

  const calendar = (
    <div className={styles.calendar}>
      <div className={styles.header}>
        <button
          type="button"
          className={styles.title}
          aria-live="polite"
          onClick={() => setView((v) => (v === 'days' ? 'months' : 'days'))}
        >
          {title}
          <PxIcon icon={view === 'days' ? CaretDown : CaretUp} size={20} />
        </button>
        <div className={styles.nav}>
          <IconButton
            label={`Previous ${unit}`}
            variant="text"
            size="sm"
            icon={CaretLeft}
            onClick={goPrev}
          />
          <IconButton
            label={`Next ${unit}`}
            variant="text"
            size="sm"
            icon={CaretRight}
            onClick={goNext}
          />
        </div>
      </div>

      <div className={styles.body}>
        {view === 'days' && (
          <div role="grid" aria-label={title} className={styles.grid} onKeyDown={onGridKey}>
            <div role="row" className={styles.row}>
              {WEEKDAYS.map((w) => (
                <div key={w} role="columnheader" aria-label={w} className={styles.weekday}>
                  {w[0]}
                </div>
              ))}
            </div>
            {Array.from({ length: 6 }, (_, r) => (
              <div key={r} role="row" className={styles.row}>
                {grid.slice(r * 7, r * 7 + 7).map((d) => {
                  const selected =
                    props.mode === 'single'
                      ? sameDay(d, props.value)
                      : sameDay(d, range!.start) || sameDay(d, range!.end);
                  const mid = inRange(d);
                  const outside = d.getMonth() !== cursor.getMonth();
                  return (
                    <div
                      key={dayKey(d)}
                      role="gridcell"
                      aria-selected={selected || mid || undefined}
                    >
                      <button
                        ref={(el) => {
                          if (el) cells.current.set(dayKey(d), el);
                          else cells.current.delete(dayKey(d));
                        }}
                        type="button"
                        tabIndex={sameDay(d, focusDate) ? 0 : -1}
                        disabled={blocked(d)}
                        aria-label={`${WEEKDAYS[d.getDay()]}, ${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`}
                        aria-current={sameDay(d, today) ? 'date' : undefined}
                        className={cx(
                          styles.day,
                          sameDay(d, today) && styles.today,
                          mid && styles.mid,
                          selected && styles.selected,
                          outside && styles.outside,
                        )}
                        onClick={() => pick(d)}
                      >
                        {d.getDate()}
                      </button>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        )}

        {view === 'months' && (
          <div className={styles.picker}>
            <button
              type="button"
              className={styles.pickerLabel}
              onClick={() => {
                setYearPage(Math.floor(cursor.getFullYear() / 12) * 12);
                setView('years');
              }}
            >
              Year {cursor.getFullYear()}
            </button>
            <div className={styles.choices}>
              {MONTHS.map((m, i) => (
                <button
                  key={m}
                  type="button"
                  className={cx(styles.choice, i === cursor.getMonth() && styles.choiceOn)}
                  aria-pressed={i === cursor.getMonth()}
                  onClick={() => {
                    setCursor(new Date(cursor.getFullYear(), i, 1));
                    setView('days');
                  }}
                >
                  {m.slice(0, 3)}
                </button>
              ))}
            </div>
          </div>
        )}

        {view === 'years' && (
          <div className={styles.picker}>
            <span className={styles.pickerLabel}>Year</span>
            <div className={styles.choices}>
              {Array.from({ length: 12 }, (_, i) => yearPage + i).map((y) => (
                <button
                  key={y}
                  type="button"
                  className={cx(styles.choice, y === cursor.getFullYear() && styles.choiceOn)}
                  aria-pressed={y === cursor.getFullYear()}
                  onClick={() => {
                    setCursor(new Date(y, cursor.getMonth(), 1));
                    setView('months');
                  }}
                >
                  {y}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {onClose && (
        <div className={styles.footer}>
          <Button variant="text" size="sm" onClick={onClose}>
            Close
          </Button>
          <div className={styles.footerEnd}>
            <Button
              variant="text"
              size="sm"
              onClick={() =>
                props.mode === 'single'
                  ? props.onChange(null)
                  : props.onChange({ start: null, end: null })
              }
            >
              Clear
            </Button>
            <Button variant="text" size="sm" onClick={onClose}>
              OK
            </Button>
          </div>
        </div>
      )}
    </div>
  );

  const presets = props.mode === 'range' ? props.presets : undefined;
  if (!presets?.length)
    return <div className={cx('px-root', styles.root, className)}>{calendar}</div>;

  return (
    <div
      className={cx(
        'px-root',
        styles.root,
        props.mode === 'range' && props.presetsPlacement === 'top'
          ? styles.presetsTop
          : styles.presetsStart,
        className,
      )}
    >
      <div className={styles.presets} role="group" aria-label="Quick ranges">
        {presets.map((p) => {
          const on =
            props.mode === 'range' &&
            sameDay(props.value.start, p.range.start) &&
            sameDay(props.value.end, p.range.end);
          return (
            <button
              key={p.label}
              type="button"
              className={cx(styles.preset, on && styles.presetOn)}
              aria-pressed={on}
              onClick={() => {
                if (props.mode !== 'range') return;
                props.onChange({ start: day(p.range.start), end: day(p.range.end) });
                setCursor(monthStart(p.range.start));
                setFocusDate(day(p.range.start));
              }}
            >
              {p.label}
            </button>
          );
        })}
      </div>
      {calendar}
    </div>
  );
}

/** A calendar for picking one date. Add `onClose` to show the footer. */
export function DatePicker(props: DatePickerProps) {
  return <Panel {...props} mode="single" />;
}

/** A calendar for picking a start and an end date. Add `presets` for quick ranges. */
export function DateRangePicker(props: DateRangePickerProps) {
  return <Panel {...props} mode="range" />;
}
