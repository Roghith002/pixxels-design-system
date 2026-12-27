import { LitElement, css, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';
import { baseStyles, define, emit } from './base';
import { fieldStyles, fieldLabel, fieldSupporting } from './field';

let uid = 0;

/**
 * A multi-line text field. It is 160px tall by default and grows with `rows`.
 *
 * @element px-text-area
 * @fires input - Each time the value changes. Read `event.target.value`.
 * @fires change - When the field loses focus after its value changed.
 */
export class PxTextArea extends LitElement {
  static formAssociated = true;
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    supportingText: { attribute: 'supporting-text' },
    value: {},
    name: {},
    placeholder: {},
    rows: { type: Number },
    required: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    readonly: { type: Boolean, reflect: true },
    error: { type: Boolean, reflect: true },
  };

  declare label: string | undefined;
  declare supportingText: string | undefined;
  declare value: string;
  declare name: string | undefined;
  declare placeholder: string | undefined;
  declare rows: number;
  declare required: boolean;
  declare disabled: boolean;
  declare readonly: boolean;
  declare error: boolean;

  private _id = `px-ta-${++uid}`;
  private _internals = (this as HTMLElement).attachInternals?.();

  constructor() {
    super();
    this.value = '';
    this.rows = 5;
    this.required = false;
    this.disabled = false;
    this.readonly = false;
    this.error = false;
  }

  static styles = [
    baseStyles,
    fieldStyles,
    css`
      .box {
        align-items: flex-start;
        min-height: 160px;
        padding-block: calc(var(--px-space-14) - var(--px-border-width-default));
      }
      .input {
        resize: vertical;
        align-self: stretch;
      }
    `,
  ];

  private get _input(): HTMLTextAreaElement | null {
    return this.renderRoot?.querySelector('textarea') ?? null;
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
    this._input?.focus(options);
  }

  render() {
    const id = this._id;
    return html`<div class="root ${this.error ? 'error' : ''} ${this.disabled ? 'disabled' : ''}">
      ${fieldLabel(id, this.label, this.required)}
      <div class="box" part="box">
        <textarea
          id=${id}
          class="input"
          rows=${this.rows}
          .value=${live(this.value)}
          name=${ifDefined(this.name)}
          placeholder=${ifDefined(this.placeholder)}
          ?required=${this.required}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          aria-label=${ifDefined(this.label ? undefined : (this.getAttribute('aria-label') ?? undefined))}
          aria-invalid=${ifDefined(this.error ? 'true' : undefined)}
          aria-describedby=${ifDefined(this.supportingText ? `${id}-supporting` : undefined)}
          @input=${(e: Event) => (this.value = (e.target as HTMLTextAreaElement).value)}
          @change=${() => emit(this, 'change')}
        ></textarea>
      </div>
      ${fieldSupporting(id, this.supportingText)}
    </div>`;
  }
}

define('px-text-area', PxTextArea);

declare global {
  interface HTMLElementTagNameMap {
    'px-text-area': PxTextArea;
  }
}
