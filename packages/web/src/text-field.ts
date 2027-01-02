import { LitElement, css, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';
import { baseStyles, define, emit } from './base';

let uid = 0;

/**
 * A single-line text field, with a label and supporting text.
 *
 * @element px-text-field
 * @slot trailing - An icon at the end of the field.
 * @fires input - Each time the value changes. Read `event.target.value`.
 * @fires change - When the field loses focus after its value changed.
 */
export class PxTextField extends LitElement {
  static formAssociated = true;
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    supportingText: { attribute: 'supporting-text' },
    value: {},
    name: {},
    type: {},
    placeholder: {},
    autocomplete: {},
    required: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    readonly: { type: Boolean, reflect: true },
    error: { type: Boolean, reflect: true },
  };

  declare label: string | undefined;
  declare supportingText: string | undefined;
  declare value: string;
  declare name: string | undefined;
  declare type: string;
  declare placeholder: string | undefined;
  declare autocomplete: string | undefined;
  declare required: boolean;
  declare disabled: boolean;
  declare readonly: boolean;
  declare error: boolean;

  private _id = `px-tf-${++uid}`;
  private _internals = (this as HTMLElement).attachInternals?.();

  constructor() {
    super();
    this.value = '';
    this.type = 'text';
    this.required = false;
    this.disabled = false;
    this.readonly = false;
    this.error = false;
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
        width: 100%;
      }
      .root {
        display: flex;
        flex-direction: column;
        gap: var(--px-space-4);
        font-family: var(--px-font-family);
        width: 100%;
      }
      .label {
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        font-weight: var(--px-font-weight-medium);
        color: var(--px-color-on-surface);
      }
      .required {
        margin-inline-start: 1px;
      }
      .supporting {
        margin: 0;
        font-size: var(--px-text-body-sm-size);
        line-height: var(--px-text-body-sm-line-height);
        color: var(--px-color-on-surface-variant);
      }
      .error .supporting {
        color: var(--px-color-error);
      }
      .box {
        display: flex;
        align-items: center;
        gap: var(--px-space-10);
        width: 100%;
        min-height: 48px;
        padding: var(--px-space-8) var(--px-space-10) var(--px-space-8) var(--px-space-14);
        background: var(--px-color-surface-container-lowest);
        border: var(--px-border-width-default) solid var(--px-color-outline-strong);
        border-radius: var(--px-radius-xs);
        transition:
          box-shadow 120ms ease,
          border-color 120ms ease;
      }
      .box:focus-within {
        border-color: var(--px-color-primary);
        box-shadow: var(
          --px-input-ring,
          0 0 0 var(--px-border-width-focus-ring) var(--px-color-primary-a40)
        );
      }
      .error .box {
        background: var(--px-color-error-container);
        border-color: var(--px-color-error);
      }
      .error .box:focus-within {
        box-shadow: var(
          --px-input-ring,
          0 0 0 var(--px-border-width-focus-ring) var(--px-color-error-a40)
        );
      }
      .disabled {
        opacity: 0.6;
      }
      .disabled .box {
        cursor: not-allowed;
      }
      .input {
        flex: 1;
        min-width: 0;
        padding: 0;
        margin: 0;
        border: 0;
        outline: none;
        background: transparent;
        font: inherit;
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        color: var(--px-color-on-surface);
      }
      .input::placeholder {
        color: var(--px-color-on-surface-variant);
        opacity: 1;
      }
      .input:disabled {
        cursor: not-allowed;
      }
      ::slotted([slot='trailing']) {
        display: inline-flex;
        flex-shrink: 0;
        color: var(--px-color-on-surface-variant);
      }
    `,
  ];

  private get _input(): HTMLInputElement | null {
    return this.renderRoot?.querySelector('input') ?? null;
  }

  protected updated() {
    this._internals?.setFormValue?.(this.disabled ? null : this.value);
    const input = this._input;
    if (input && this._internals?.setValidity) {
      if (input.validity.valid) this._internals.setValidity({});
      else this._internals.setValidity(input.validity, input.validationMessage, input);
    }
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
  /** The field's validity, like a native input's. */
  get validity() {
    return this._input?.validity;
  }
  checkValidity() {
    return this._input?.checkValidity() ?? true;
  }
  reportValidity() {
    return this._input?.reportValidity() ?? true;
  }

  private _onInput(e: Event) {
    this.value = (e.target as HTMLInputElement).value;
  }
  private _onChange() {
    emit(this, 'change');
  }

  render() {
    const id = this._id;
    return html`<div class="root ${this.error ? 'error' : ''} ${this.disabled ? 'disabled' : ''}">
      ${
        this.label
          ? html`<div>
              <label for=${id} class="label"
                >${this.label}${
                  this.required ? html`<span class="required" aria-hidden="true">*</span>` : ''
                }</label
              >
            </div>`
          : ''
      }
      <div class="box" part="box">
        <input
          id=${id}
          class="input"
          .value=${live(this.value)}
          type=${this.type}
          name=${ifDefined(this.name)}
          placeholder=${ifDefined(this.placeholder)}
          autocomplete=${ifDefined(this.autocomplete)}
          ?required=${this.required}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          aria-label=${ifDefined(this.label ? undefined : (this.getAttribute('aria-label') ?? undefined))}
          aria-invalid=${ifDefined(this.error ? 'true' : undefined)}
          aria-describedby=${ifDefined(this.supportingText ? `${id}-supporting` : undefined)}
          @input=${this._onInput}
          @change=${this._onChange}
        />
        <slot name="trailing"></slot>
      </div>
      ${
        this.supportingText
          ? html`<p id="${id}-supporting" class="supporting">${this.supportingText}</p>`
          : ''
      }
    </div>`;
  }
}

define('px-text-field', PxTextField);

declare global {
  interface HTMLElementTagNameMap {
    'px-text-field': PxTextField;
  }
}
