import { LitElement, css, html } from 'lit';
import { baseStyles, define, emit, icon } from './base';
import { fieldStyles, fieldLabel, fieldSupporting } from './field';
import './button';

const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];
const WEEKDAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];

const pad = (n: number, len = 2) => String(n).padStart(len, '0');
const dayOf = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const same = (a: Date | null, b: Date | null) =>
  !!a &&
  !!b &&
  a.getFullYear() === b.getFullYear() &&
  a.getMonth() === b.getMonth() &&
  a.getDate() === b.getDate();
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d: Date, n: number) => {
  const target = new Date(d.getFullYear(), d.getMonth() + n, 1);
  const last = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate();
  return new Date(target.getFullYear(), target.getMonth(), Math.min(d.getDate(), last));
};
const grid = (cursor: Date) => {
  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
  return Array.from(
    { length: 42 },
    (_, i) => new Date(first.getFullYear(), first.getMonth(), 1 - first.getDay() + i),
  );
};

/** 2025-03-05 */
export const toIso = (d: Date) =>
  `${pad(d.getFullYear(), 4)}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
/** Reads 2025-03-05. Returns null when the text is not a real date. */
export function fromIso(text: string | null | undefined): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec((text ?? '').trim());
  if (!m) return null;
  const d = new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3]));
  return d.getMonth() === Number(m[2]) - 1 && d.getDate() === Number(m[3]) ? d : null;
}
/** 05/03/2025 */
const show = (d: Date) => `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${pad(d.getFullYear(), 4)}`;
/** Reads 05/03/2025. */
function parseShown(text: string): Date | null {
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(text.trim());
  return m ? fromIso(`${m[3]}-${m[2]}-${m[1]}`) : null;
}

type View = 'days' | 'months' | 'years';

/**
 * A calendar for picking one date. The value is a date as text, like `2025-03-05`.
 * Add `footer` to show Close, Clear and OK.
 *
 * @element px-date-picker
 * @fires change - When a date is picked or cleared. Read `event.target.value`.
 * @fires close - When Close or OK is pressed in the footer.
 */
export class PxDatePicker extends LitElement {
  static properties = {
    value: {},
    min: {},
    max: {},
    footer: { type: Boolean },
    disabledDates: { attribute: false },
    _view: { state: true },
    _cursor: { state: true },
    _focus: { state: true },
  };
  /** The picked date as YYYY-MM-DD, or an empty string. */
  declare value: string;
  /** Earliest date that can be picked, as YYYY-MM-DD. */
  declare min: string | undefined;
  /** Latest date that can be picked, as YYYY-MM-DD. */
  declare max: string | undefined;
  /** Shows a footer with Close, Clear and OK. */
  declare footer: boolean;
  /** Set to a function that returns true for dates that cannot be picked. */
  declare disabledDates: ((date: Date) => boolean) | undefined;
  declare _view: View;
  declare _cursor: Date;
  declare _focus: Date;

  constructor() {
    super();
    this.value = '';
    this.footer = false;
    this._view = 'days';
    this._cursor = dayOf(new Date());
    this._focus = this._cursor;
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: inline-flex;
      }
      .root {
        display: inline-flex;
        width: fit-content;
        background: var(--px-color-surface-container-lowest);
        outline: var(--px-border-width-default) solid var(--px-color-outline-2);
        outline-offset: -1px;
        border-radius: var(--px-radius-xs);
        color: var(--px-color-on-surface);
      }
      .calendar {
        display: flex;
        flex-direction: column;
        width: 332px;
      }
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: var(--px-space-12);
      }
      .title {
        display: inline-flex;
        align-items: center;
        gap: var(--px-space-6);
        padding: 0;
        border: 0;
        background: transparent;
        font: inherit;
        font-size: var(--px-text-title-lg-size);
        line-height: var(--px-text-title-lg-line-height);
        font-weight: var(--px-text-title-lg-weight);
        color: var(--px-color-on-surface);
        cursor: pointer;
        border-radius: var(--px-radius-2xs);
      }
      .nav {
        display: inline-flex;
        gap: var(--px-space-12);
      }
      .navbtn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: var(--px-size-control-sm);
        padding: 0;
        border: 0;
        border-radius: var(--px-radius-xs);
        background: transparent;
        color: var(--px-color-primary);
        cursor: pointer;
      }
      .navbtn:hover {
        background: var(--px-color-primary-a10);
      }
      button:focus-visible {
        outline: none;
        box-shadow: 0 0 0 var(--px-border-width-focus-ring) var(--px-color-focus-ring);
      }
      .body {
        padding: var(--px-space-12);
        min-height: 236px;
      }
      .row {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
      }
      .weekday {
        height: 20px;
        text-align: center;
        font-size: var(--px-text-label-md-size);
        line-height: var(--px-text-label-md-line-height);
        color: var(--px-color-on-surface-variant);
      }
      .day {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        height: 32px;
        padding: 0;
        border: var(--px-border-width-default) solid transparent;
        border-radius: var(--px-radius-xs);
        background: transparent;
        font: inherit;
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        color: var(--px-color-on-surface);
        cursor: pointer;
      }
      .outside {
        color: var(--px-color-on-surface-variant);
      }
      .day:hover:not(:disabled) {
        background: var(--px-color-primary-a10);
      }
      .today {
        border-color: var(--px-color-primary);
      }
      .selected,
      .selected:hover:not(:disabled) {
        background: var(--px-color-primary);
        color: var(--px-color-on-primary);
      }
      .day:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .choices {
        display: grid;
        grid-template-columns: repeat(4, 1fr);
        gap: var(--px-space-4);
      }
      .choice {
        height: 56px;
        border: 0;
        border-radius: var(--px-radius-xs);
        background: transparent;
        font: inherit;
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        color: var(--px-color-on-surface);
        cursor: pointer;
      }
      .choice:hover {
        background: var(--px-color-primary-a10);
      }
      .choice.on,
      .choice.on:hover {
        background: var(--px-color-primary);
        color: var(--px-color-on-primary);
      }
      .foot {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: calc(var(--px-space-6) - var(--px-border-width-default)) var(--px-space-12)
          var(--px-space-6);
        border-top: var(--px-border-width-default) solid var(--px-color-outline-2);
      }
      .footEnd {
        display: inline-flex;
        gap: var(--px-space-16);
      }
    `,
  ];

  private get _picked() {
    return fromIso(this.value);
  }

  willUpdate(changed: Map<string, unknown>) {
    if (changed.has('value')) {
      const d = this._picked;
      if (d) {
        this._cursor = d;
        this._focus = d;
      }
    }
  }

  private _allowed(d: Date) {
    const lo = fromIso(this.min);
    const hi = fromIso(this.max);
    return !((lo && d < lo) || (hi && d > hi) || this.disabledDates?.(d));
  }

  private _choose(d: Date | null) {
    this.value = d ? toIso(d) : '';
    emit(this, 'change');
  }

  private _step(dir: 1 | -1) {
    const c = this._cursor;
    this._cursor =
      this._view === 'days'
        ? addMonths(c, dir)
        : this._view === 'months'
          ? new Date(c.getFullYear() + dir, c.getMonth(), 1)
          : new Date(c.getFullYear() + dir * 12, c.getMonth(), 1);
  }

  private _gridKey(e: KeyboardEvent) {
    const move: Record<string, (d: Date) => Date> = {
      ArrowLeft: (d) => addDays(d, -1),
      ArrowRight: (d) => addDays(d, 1),
      ArrowUp: (d) => addDays(d, -7),
      ArrowDown: (d) => addDays(d, 7),
      PageUp: (d) => addMonths(d, -1),
      PageDown: (d) => addMonths(d, 1),
    };
    const fn = move[e.key];
    if (!fn) return;
    e.preventDefault();
    this._focus = fn(this._focus);
    this._cursor = this._focus;
    this.updateComplete.then(() =>
      this.renderRoot.querySelector<HTMLElement>('.day[tabindex="0"]')?.focus(),
    );
  }

  private _days() {
    const picked = this._picked;
    const today = dayOf(new Date());
    const cells = grid(this._cursor);
    const month = this._cursor.getMonth();
    return html`<div
      role="grid"
      aria-label="${MONTHS[month]} ${this._cursor.getFullYear()}"
      @keydown=${this._gridKey}
    >
      <div role="row" class="row">
        ${WEEKDAYS.map(
          (w) => html`<div role="columnheader" aria-label=${w} class="weekday">${w[0]}</div>`,
        )}
      </div>
      ${[0, 1, 2, 3, 4, 5].map(
        (r) =>
          html`<div role="row" class="row">
            ${cells.slice(r * 7, r * 7 + 7).map((d) => {
              const on = same(d, picked);
              const label = `${d.getDate()} ${MONTHS[d.getMonth()]} ${d.getFullYear()}`;
              return html`<button
                type="button"
                role="gridcell"
                class="day ${d.getMonth() !== month ? 'outside' : ''} ${same(d, today) ? 'today' : ''} ${on ? 'selected' : ''}"
                tabindex=${same(d, this._focus) ? '0' : '-1'}
                aria-label=${label}
                aria-selected=${on ? 'true' : 'false'}
                aria-current=${same(d, today) ? 'date' : 'false'}
                ?disabled=${!this._allowed(d)}
                @click=${() => {
                  this._focus = d;
                  this._choose(d);
                }}
              >
                ${d.getDate()}
              </button>`;
            })}
          </div>`,
      )}
    </div>`;
  }

  private _months() {
    const picked = this._picked;
    return html`<div class="choices">
      ${MONTHS.map(
        (m, i) =>
          html`<button
            type="button"
            class="choice ${picked && picked.getMonth() === i && picked.getFullYear() === this._cursor.getFullYear() ? 'on' : ''}"
            @click=${() => {
              this._cursor = new Date(this._cursor.getFullYear(), i, 1);
              this._view = 'days';
            }}
          >
            ${m.slice(0, 3)}
          </button>`,
      )}
    </div>`;
  }

  private _years() {
    const start = this._cursor.getFullYear() - (this._cursor.getFullYear() % 12);
    const picked = this._picked;
    return html`<div class="choices">
      ${Array.from({ length: 12 }, (_, i) => start + i).map(
        (y) =>
          html`<button
            type="button"
            class="choice ${picked?.getFullYear() === y ? 'on' : ''}"
            @click=${() => {
              this._cursor = new Date(y, this._cursor.getMonth(), 1);
              this._view = 'months';
            }}
          >
            ${y}
          </button>`,
      )}
    </div>`;
  }

  render() {
    const c = this._cursor;
    const start = c.getFullYear() - (c.getFullYear() % 12);
    const title =
      this._view === 'days'
        ? `${MONTHS[c.getMonth()]} ${c.getFullYear()}`
        : this._view === 'months'
          ? String(c.getFullYear())
          : `${start} – ${start + 11}`;
    const unit = this._view === 'days' ? 'month' : this._view === 'months' ? 'year' : '12 years';
    return html`<div class="root" part="root">
      <div class="calendar">
        <div class="header">
          <button
            type="button"
            class="title"
            aria-live="polite"
            @click=${() => (this._view = this._view === 'days' ? 'months' : this._view === 'months' ? 'years' : 'days')}
          >
            ${title} ${icon(this._view === 'days' ? 'caretDown' : 'caretUp', 20)}
          </button>
          <div class="nav">
            <button
              type="button"
              class="navbtn"
              aria-label="Previous ${unit}"
              @click=${() => this._step(-1)}
            >
              ${icon('caretLeft', 24)}
            </button>
            <button
              type="button"
              class="navbtn"
              aria-label="Next ${unit}"
              @click=${() => this._step(1)}
            >
              ${icon('caretRight', 24)}
            </button>
          </div>
        </div>
        <div class="body">
          ${this._view === 'days' ? this._days() : this._view === 'months' ? this._months() : this._years()}
        </div>
        ${
          this.footer
            ? html`<div class="foot">
                <px-button variant="text" size="sm" @click=${() => emit(this, 'close')}
                  >Close</px-button
                >
                <div class="footEnd">
                  <px-button variant="text" size="sm" @click=${() => this._choose(null)}
                    >Clear</px-button
                  >
                  <px-button variant="text" size="sm" @click=${() => emit(this, 'close')}
                    >OK</px-button
                  >
                </div>
              </div>`
            : ''
        }
      </div>
    </div>`;
  }
}

let uid = 0;

/**
 * A text field for typing a date as DD/MM/YYYY, with a calendar that opens from the icon.
 * The value is a date as text, like `2025-03-05`.
 *
 * @element px-date-field
 * @fires change - When a date is typed or picked. Read `event.target.value`.
 */
export class PxDateField extends LitElement {
  static formAssociated = true;
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    supportingText: { attribute: 'supporting-text' },
    placeholder: {},
    name: {},
    value: {},
    min: {},
    max: {},
    required: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    error: { type: Boolean, reflect: true },
    _open: { state: true },
    _text: { state: true },
  };
  declare label: string | undefined;
  declare supportingText: string | undefined;
  declare placeholder: string;
  declare name: string | undefined;
  declare value: string;
  declare min: string | undefined;
  declare max: string | undefined;
  declare required: boolean;
  declare disabled: boolean;
  declare error: boolean;
  declare _open: boolean;
  declare _text: string;

  private _id = `px-df-${++uid}`;
  private _internals = (this as HTMLElement).attachInternals?.();
  private _onDoc = (e: Event) => {
    if (!e.composedPath().includes(this)) this._open = false;
  };

  constructor() {
    super();
    this.placeholder = 'DD/MM/YYYY';
    this.value = '';
    this.required = false;
    this.disabled = false;
    this.error = false;
    this._open = false;
    this._text = '';
  }

  static styles = [
    baseStyles,
    fieldStyles,
    css`
      .anchor {
        position: relative;
      }
      .cal {
        display: inline-flex;
        padding: 0;
        border: 0;
        background: transparent;
        color: var(--px-color-on-surface-variant);
        border-radius: var(--px-radius-2xs);
        cursor: pointer;
      }
      .cal:focus-visible {
        outline: none;
        box-shadow: 0 0 0 var(--px-border-width-focus-ring) var(--px-color-focus-ring);
      }
      .cal:disabled {
        cursor: not-allowed;
      }
      .popup {
        position: absolute;
        z-index: 20;
        top: calc(100% + var(--px-space-4));
        inset-inline-start: 0;
        box-shadow: var(--px-shadow-down-md);
        border-radius: var(--px-radius-xs);
      }
    `,
  ];

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('pointerdown', this._onDoc);
  }
  disconnectedCallback() {
    document.removeEventListener('pointerdown', this._onDoc);
    super.disconnectedCallback();
  }

  willUpdate(changed: Map<string, unknown>) {
    if (changed.has('value')) {
      const d = fromIso(this.value);
      this._text = d ? show(d) : '';
    }
  }
  protected updated() {
    this._internals?.setFormValue?.(this.disabled ? null : this.value);
  }
  formResetCallback() {
    this.value = this.getAttribute('value') ?? '';
  }
  formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }
  focus(options?: FocusOptions) {
    this.renderRoot?.querySelector<HTMLElement>('input')?.focus(options);
  }

  private _allowed(d: Date) {
    const lo = fromIso(this.min);
    const hi = fromIso(this.max);
    return !((lo && d < lo) || (hi && d > hi));
  }

  private _type(e: Event) {
    const text = (e.target as HTMLInputElement).value;
    this._text = text;
    if (text === '') {
      this.value = '';
      emit(this, 'change');
      return;
    }
    const d = parseShown(text);
    if (d && this._allowed(d)) {
      this.value = toIso(d);
      emit(this, 'change');
    }
  }

  render() {
    const id = this._id;
    return html`<div class="root ${this.error ? 'error' : ''} ${this.disabled ? 'disabled' : ''}">
      ${fieldLabel(id, this.label, this.required)}
      <div class="anchor">
        <div class="box">
          <input
            id=${id}
            class="input"
            type="text"
            inputmode="numeric"
            autocomplete="off"
            maxlength="10"
            .value=${this._text}
            placeholder=${this.placeholder}
            ?disabled=${this.disabled}
            ?required=${this.required}
            aria-invalid=${this.error ? 'true' : 'false'}
            aria-describedby=${this.supportingText ? `${id}-supporting` : ''}
            @input=${this._type}
            @blur=${() => {
              const d = fromIso(this.value);
              this._text = d ? show(d) : '';
            }}
            @keydown=${(e: KeyboardEvent) => {
              if (e.key === 'ArrowDown' && e.altKey) this._open = true;
              if (e.key === 'Escape') this._open = false;
            }}
          />
          <button
            type="button"
            class="cal"
            aria-label="Open calendar"
            aria-haspopup="dialog"
            aria-expanded=${this._open ? 'true' : 'false'}
            ?disabled=${this.disabled}
            @click=${() => (this._open = !this._open)}
          >
            ${icon('calendar', 24)}
          </button>
        </div>
        ${
          this._open
            ? html`<div class="popup" role="dialog" aria-label="Choose a date">
                <px-date-picker
                  .value=${this.value}
                  .min=${this.min}
                  .max=${this.max}
                  footer
                  @change=${(e: Event) => {
                    e.stopPropagation();
                    this.value = (e.target as PxDatePicker).value;
                    emit(this, 'change');
                    if (this.value) {
                      this._open = false;
                      this.focus();
                    }
                  }}
                  @close=${(e: Event) => {
                    e.stopPropagation();
                    this._open = false;
                    this.focus();
                  }}
                ></px-date-picker>
              </div>`
            : ''
        }
      </div>
      ${fieldSupporting(id, this.supportingText)}
    </div>`;
  }
}

define('px-date-picker', PxDatePicker);
define('px-date-field', PxDateField);

declare global {
  interface HTMLElementTagNameMap {
    'px-date-picker': PxDatePicker;
    'px-date-field': PxDateField;
  }
}
