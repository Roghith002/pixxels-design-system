import { LitElement, css, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { baseStyles, define, emit } from './base';
import { fieldStyles, fieldLabel, fieldSupporting } from './field';
import './chip';

let uid = 0;

/**
 * A field that turns typed words into removable chips. Enter or a comma adds one, Backspace removes the last.
 *
 * @element px-chip-input
 * @fires change - When a chip is added or removed. Read `event.target.value` (an array of text).
 */
export class PxChipInput extends LitElement {
  static formAssociated = true;
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    supportingText: { attribute: 'supporting-text' },
    placeholder: {},
    name: {},
    value: { attribute: false },
    required: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    error: { type: Boolean, reflect: true },
    _draft: { state: true },
  };

  declare label: string | undefined;
  declare supportingText: string | undefined;
  declare placeholder: string | undefined;
  declare name: string | undefined;
  declare value: string[];
  declare required: boolean;
  declare disabled: boolean;
  declare error: boolean;
  declare _draft: string;

  private _id = `px-ci-${++uid}`;
  private _internals = (this as HTMLElement).attachInternals?.();

  constructor() {
    super();
    this.value = [];
    this._draft = '';
    this.required = false;
    this.disabled = false;
    this.error = false;
  }

  static styles = [
    baseStyles,
    fieldStyles,
    css`
      .box {
        flex-wrap: wrap;
        gap: var(--px-space-8);
        padding-block: calc(var(--px-space-8) - var(--px-border-width-default));
        cursor: text;
      }
      .input {
        min-width: 80px;
      }
    `,
  ];

  protected updated() {
    const data = new FormData();
    if (!this.disabled && this.name) for (const v of this.value) data.append(this.name, v);
    this._internals?.setFormValue?.(this.name ? data : null);
  }
  formResetCallback() {
    this.value = [];
  }
  formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }
  focus(options?: FocusOptions) {
    this.renderRoot?.querySelector('input')?.focus(options);
  }

  private _add() {
    const t = this._draft.trim().replace(/,$/, '').trim();
    this._draft = '';
    if (!t || this.value.includes(t)) return;
    this.value = [...this.value, t];
    emit(this, 'change');
  }
  private _remove(i: number) {
    this.value = this.value.filter((_, j) => j !== i);
    emit(this, 'change');
  }
  private _key(e: KeyboardEvent) {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      this._add();
    } else if (e.key === 'Backspace' && !this._draft && this.value.length) {
      this._remove(this.value.length - 1);
    }
  }

  render() {
    const id = this._id;
    return html`<div class="root ${this.error ? 'error' : ''} ${this.disabled ? 'disabled' : ''}">
      ${fieldLabel(id, this.label, this.required)}
      <div class="box" part="box" @click=${() => this.focus()}>
        ${this.value.map(
          (v, i) =>
            html`<px-chip removable ?disabled=${this.disabled} @remove=${() => this._remove(i)}
              >${v}</px-chip
            >`,
        )}
        <input
          id=${id}
          class="input"
          .value=${this._draft}
          placeholder=${ifDefined(this.value.length ? undefined : this.placeholder)}
          ?disabled=${this.disabled}
          aria-label=${ifDefined(this.label ? undefined : (this.getAttribute('aria-label') ?? undefined))}
          aria-invalid=${ifDefined(this.error ? 'true' : undefined)}
          aria-describedby=${ifDefined(this.supportingText ? `${id}-supporting` : undefined)}
          @input=${(e: Event) => (this._draft = (e.target as HTMLInputElement).value)}
          @keydown=${this._key}
          @blur=${() => this._add()}
        />
      </div>
      ${fieldSupporting(id, this.supportingText)}
    </div>`;
  }
}

define('px-chip-input', PxChipInput);

declare global {
  interface HTMLElementTagNameMap {
    'px-chip-input': PxChipInput;
  }
}
