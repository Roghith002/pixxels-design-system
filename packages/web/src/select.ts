import { LitElement, css, html, nothing } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { baseStyles, define, emit, icon } from './base';
import { fieldStyles, fieldLabel, fieldSupporting } from './field';
import './chip';

let uid = 0;

/**
 * One choice inside a `px-select`.
 *
 * @element px-option
 * @slot - The text.
 */
export class PxOption extends LitElement {
  static properties = {
    value: {},
    /** Address of a small picture shown before the text, for example a flag. */
    leading: {},
    disabled: { type: Boolean, reflect: true },
  };
  declare value: string;
  declare leading: string | undefined;
  declare disabled: boolean;
  constructor() {
    super();
    this.value = '';
    this.disabled = false;
  }
  // The select reads this element's text and value. It draws nothing itself.
  protected createRenderRoot() {
    return this;
  }
  render() {
    return html``;
  }
}

/**
 * A list to choose from. Add `multiple` to pick several; the picks show as chips.
 *
 * @element px-select
 * @slot - `px-option` elements.
 * @fires change - When the choice changes. Read `event.target.value` (text, or an array with `multiple`).
 */
export class PxSelect extends LitElement {
  static formAssociated = true;
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    supportingText: { attribute: 'supporting-text' },
    placeholder: {},
    name: {},
    value: {},
    multiple: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    error: { type: Boolean, reflect: true },
    _open: { state: true },
    _active: { state: true },
    _opts: { state: true },
    _expanded: { state: true },
  };

  declare label: string | undefined;
  declare supportingText: string | undefined;
  declare placeholder: string;
  declare name: string | undefined;
  declare value: string | string[];
  declare multiple: boolean;
  declare required: boolean;
  declare disabled: boolean;
  declare error: boolean;
  declare _open: boolean;
  declare _active: number;
  declare _opts: PxOption[];
  declare _expanded: PxOption[];

  private _id = `px-sel-${++uid}`;
  private _internals = (this as HTMLElement).attachInternals?.();
  private _onDoc = (e: Event) => {
    if (!e.composedPath().includes(this)) this._open = false;
  };

  constructor() {
    super();
    this.placeholder = 'Select';
    this.value = '';
    this.multiple = false;
    this.required = false;
    this.disabled = false;
    this.error = false;
    this._open = false;
    this._active = 0;
    this._opts = [];
    this._expanded = [];
  }

  static styles = [
    baseStyles,
    fieldStyles,
    css`
      .wrap {
        position: relative;
      }
      .box {
        cursor: pointer;
        text-align: start;
        flex-wrap: wrap;
        gap: var(--px-space-8);
      }
      .value {
        flex: 1;
        min-width: 0;
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        color: var(--px-color-on-surface);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .ph {
        color: var(--px-color-on-surface-variant);
      }
      .chips {
        flex: 1;
        display: flex;
        flex-wrap: wrap;
        gap: var(--px-space-8);
      }
      .caret {
        display: inline-flex;
        margin-inline-start: auto;
        color: var(--px-color-primary);
        transition: transform 120ms ease;
      }
      .open .caret {
        transform: rotate(180deg);
      }
      .list {
        position: absolute;
        z-index: 10;
        inset-inline: 0;
        top: calc(100% + var(--px-space-4));
        margin: 0;
        padding: 0;
        list-style: none;
        max-height: 288px;
        overflow: auto;
        background: var(--px-color-surface-container-lowest);
        border-radius: var(--px-radius-xs);
        box-shadow: var(--px-shadow-down-lg);
      }
      .opt {
        display: flex;
        align-items: center;
        justify-content: space-between;
        min-height: 48px;
        box-sizing: border-box;
        padding: 0 var(--px-space-10);
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        color: var(--px-color-on-surface);
        cursor: pointer;
        box-shadow: inset 0 -1px 0 var(--px-color-outline-2);
      }
      .opt:last-child {
        box-shadow: none;
      }
      .opt.active {
        background: var(--px-color-primary-a10);
      }
      .opt[aria-selected='true'] {
        background: var(--px-color-primary-container);
        color: var(--px-color-primary);
      }
      .opt[aria-disabled='true'] {
        opacity: 0.4;
        cursor: not-allowed;
      }
      .lead {
        display: inline-flex;
        align-items: center;
        gap: var(--px-space-8);
        min-width: 0;
      }
      .end {
        display: inline-flex;
        align-items: center;
        gap: var(--px-space-4);
      }
      .fold {
        display: inline-flex;
        padding: 0;
        border: 0;
        background: transparent;
        color: var(--px-color-primary);
        cursor: pointer;
        border-radius: var(--px-radius-2xs);
      }
      .pic {
        width: 24px;
        height: 16px;
        border-radius: 2px;
        object-fit: cover;
        flex-shrink: 0;
      }
      .slot {
        display: none;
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

  private get _list(): string[] {
    if (Array.isArray(this.value)) return this.value;
    if (!this.value) return [];
    return this.multiple ? this.value.split(',') : [this.value];
  }
  /** The option's own text, without the text of options nested inside it. */
  private _text(o: PxOption) {
    return [...o.childNodes]
      .filter((n) => n.nodeType === Node.TEXT_NODE)
      .map((n) => n.textContent ?? '')
      .join('')
      .trim();
  }
  private _kids(o: PxOption) {
    return [...o.children].filter((c): c is PxOption => c.localName === 'px-option');
  }
  private _depth(o: PxOption) {
    let d = 0;
    for (let p = o.parentElement; p && p.localName === 'px-option'; p = p.parentElement) d++;
    return d;
  }
  /** The options that are on screen: the top ones, plus the contents of opened parents. */
  private get _shown(): PxOption[] {
    const out: PxOption[] = [];
    const walk = (list: PxOption[]) => {
      for (const o of list) {
        out.push(o);
        if (this._expanded.includes(o)) walk(this._kids(o));
      }
    };
    walk(this._kids(this as unknown as PxOption));
    return out;
  }
  private _fold(o: PxOption, open: boolean) {
    this._expanded = open
      ? [...this._expanded, o]
      : this._expanded.filter((x) => x !== o && !o.contains(x));
  }
  private _lead(o: PxOption) {
    return o.leading
      ? html`<img class="pic" src=${o.leading} alt="" width="24" height="16" />`
      : '';
  }
  private _isOn(o: PxOption) {
    return this._list.includes(o.value);
  }

  protected updated() {
    if (this.multiple) {
      const data = new FormData();
      if (!this.disabled && this.name) for (const v of this._list) data.append(this.name, v);
      this._internals?.setFormValue?.(this.name ? data : null);
    } else {
      this._internals?.setFormValue?.(this.disabled ? null : String(this.value ?? ''));
    }
  }
  formResetCallback() {
    this.value = this.multiple ? [] : (this.getAttribute('value') ?? '');
  }
  formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }
  focus(options?: FocusOptions) {
    this.renderRoot?.querySelector<HTMLElement>('.box')?.focus(options);
  }

  private _read() {
    this._opts = [...this.querySelectorAll('px-option')] as PxOption[];
  }

  private _pick(o: PxOption) {
    if (o.disabled) return;
    if (this.multiple) {
      this.value = this._isOn(o)
        ? this._list.filter((v) => v !== o.value)
        : [...this._list, o.value];
    } else {
      this.value = o.value;
      this._open = false;
    }
    emit(this, 'change');
  }

  private _key(e: KeyboardEvent) {
    if (this.disabled) return;
    const shown = this._shown;
    const n = shown.length;
    if (!this._open) {
      if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
        e.preventDefault();
        this._open = true;
        const at = shown.findIndex((o) => this._isOn(o));
        this._active = at < 0 ? 0 : at;
      }
      return;
    }
    if (e.key === 'Escape') {
      e.preventDefault();
      this._open = false;
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      this._active = (this._active + 1) % n;
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      this._active = (this._active - 1 + n) % n;
    } else if (e.key === 'Home') {
      e.preventDefault();
      this._active = 0;
    } else if (e.key === 'End') {
      e.preventDefault();
      this._active = n - 1;
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      const o = shown[this._active];
      if (o) this._pick(o);
    } else if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      const o = shown[this._active];
      if (o && this._kids(o).length) {
        e.preventDefault();
        this._fold(o, e.key === 'ArrowRight');
      }
    } else if (e.key === 'Tab') {
      this._open = false;
    }
  }

  private _display() {
    const picked = this._opts.filter((o) => this._isOn(o));
    if (!picked.length) return html`<span class="value ph">${this.placeholder}</span>`;
    if (!this.multiple) {
      const o = picked[0] as PxOption;
      return html`<span class="value lead">${this._lead(o)}${this._text(o)}</span>`;
    }
    return html`<span class="chips"
      >${picked.map(
        (o) =>
          html`<px-chip
            removable
            size="sm"
            @remove=${(e: Event) => {
              e.stopPropagation();
              this._pick(o);
            }}
            >${this._text(o)}</px-chip
          >`,
      )}</span
    >`;
  }

  render() {
    const id = this._id;
    return html`<div
      class="root ${this.error ? 'error' : ''} ${this.disabled ? 'disabled' : ''} ${this._open ? 'open' : ''}"
    >
      ${this.label ? html`<div><span id="${id}-l" class="label">${this.label}${this.required ? html`<span class="required" aria-hidden="true">*</span>` : ''}</span></div>` : ''}
      <div class="wrap">
        <div
          class="box"
          part="box"
          id=${id}
          role="combobox"
          tabindex=${this.disabled ? -1 : 0}
          aria-haspopup="listbox"
          aria-expanded=${this._open ? 'true' : 'false'}
          aria-controls="${id}-list"
          aria-labelledby=${ifDefined(this.label ? `${id}-l` : undefined)}
          aria-label=${ifDefined(this.label ? undefined : (this.getAttribute('aria-label') ?? undefined))}
          aria-required=${ifDefined(this.required ? 'true' : undefined)}
          aria-invalid=${ifDefined(this.error ? 'true' : undefined)}
          aria-activedescendant=${ifDefined(this._open ? `${id}-o${this._active}` : undefined)}
          aria-describedby=${ifDefined(this.supportingText ? `${id}-supporting` : undefined)}
          @click=${() => !this.disabled && (this._open = !this._open)}
          @keydown=${this._key}
        >
          ${this._display()}
          <span class="caret">${icon('caretDown', 24)}</span>
        </div>
        ${
          this._open
            ? html`<ul
                class="list"
                id="${id}-list"
                role="listbox"
                aria-multiselectable=${this.multiple ? 'true' : 'false'}
              >
                ${this._shown.map((o, i) => {
                  const kids = this._kids(o).length > 0;
                  const open = this._expanded.includes(o);
                  return html`<li
                    id="${id}-o${i}"
                    class="opt ${i === this._active ? 'active' : ''}"
                    style="padding-inline-start:calc(var(--px-space-10) + ${this._depth(o) * 16}px)"
                    role="option"
                    aria-selected=${this._isOn(o) ? 'true' : 'false'}
                    aria-disabled=${o.disabled ? 'true' : 'false'}
                    aria-expanded=${kids ? (open ? 'true' : 'false') : nothing}
                    @click=${() => this._pick(o)}
                    @pointermove=${() => (this._active = i)}
                  >
                    <span class="lead">${this._lead(o)}${this._text(o)}</span>
                    <span class="end"
                      >${this._isOn(o) ? icon('check', 20) : ''}${
                        kids
                          ? html`<button
                              type="button"
                              class="fold"
                              tabindex="-1"
                              aria-label="${open ? 'Hide' : 'Show'} ${this._text(o)} options"
                              @click=${(e: Event) => {
                                e.stopPropagation();
                                this._fold(o, !open);
                              }}
                            >
                              ${icon(open ? 'caretUp' : 'caretDown', 20)}
                            </button>`
                          : ''
                      }</span
                    >
                  </li>`;
                })}
              </ul>`
            : ''
        }
      </div>
      ${fieldSupporting(id, this.supportingText)}
      <slot class="slot" @slotchange=${() => this._read()}></slot>
    </div>`;
  }
}

define('px-option', PxOption);
define('px-select', PxSelect);

declare global {
  interface HTMLElementTagNameMap {
    'px-option': PxOption;
    'px-select': PxSelect;
  }
}
