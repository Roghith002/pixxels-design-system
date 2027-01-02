import { LitElement, css, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { baseStyles, define, emit, icon } from './base';

let uid = 0;

/**
 * A number with minus and plus buttons.
 *
 * @element px-number-stepper
 * @fires change - When the number changes. Read `event.target.value`.
 */
export class PxNumberStepper extends LitElement {
  static formAssociated = true;
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    supportingText: { attribute: 'supporting-text' },
    value: { type: Number },
    min: { type: Number },
    max: { type: Number },
    step: { type: Number },
    name: {},
    disabled: { type: Boolean, reflect: true },
    error: { type: Boolean, reflect: true },
  };

  declare label: string | undefined;
  declare supportingText: string | undefined;
  declare value: number;
  declare min: number | undefined;
  declare max: number | undefined;
  declare step: number;
  declare name: string | undefined;
  declare disabled: boolean;
  declare error: boolean;

  private _id = `px-ns-${++uid}`;
  private _internals = (this as HTMLElement).attachInternals?.();

  constructor() {
    super();
    this.value = 0;
    this.step = 1;
    this.disabled = false;
    this.error = false;
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: inline-block;
      }
      .root {
        display: inline-flex;
        flex-direction: column;
        gap: var(--px-space-4);
        font-family: var(--px-font-family);
      }
      .label {
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        font-weight: var(--px-font-weight-medium);
        color: var(--px-color-on-surface);
      }
      .row {
        display: inline-flex;
        align-items: stretch;
        height: var(--px-size-control-lg);
        border: var(--px-border-width-default) solid var(--px-color-outline-strong);
        border-radius: var(--px-radius-xs);
        background: var(--px-color-surface-container-lowest);
        overflow: hidden;
        transition: box-shadow 120ms ease;
      }
      .row:has(input:focus) {
        border-color: var(--px-color-primary);
      }
      .row:has(:focus-visible) {
        box-shadow: var(
          --px-input-ring,
          0 0 0 var(--px-border-width-focus-ring) var(--px-color-primary-a40)
        );
      }
      .btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 48px;
        padding: 0;
        margin: 0;
        border: 0;
        background: var(--px-color-surface-container-lowest);
        color: var(--px-color-primary);
        cursor: pointer;
      }
      .btn:hover:not(:disabled) {
        background: var(--px-color-primary-container);
      }
      .btn:active:not(:disabled) {
        background: var(--px-color-primary-a10);
      }
      .btn:focus-visible {
        outline: none;
        box-shadow: inset 0 0 0 var(--px-border-width-strong) var(--px-color-primary);
      }
      .btn:disabled {
        cursor: not-allowed;
        opacity: 0.4;
      }
      .input {
        width: 66px;
        padding: 0 var(--px-space-10);
        margin: 0;
        border: 0;
        border-inline: var(--px-border-width-default) solid var(--px-color-outline-strong);
        outline: none;
        background: transparent;
        text-align: center;
        font: inherit;
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        font-weight: var(--px-font-weight-medium);
        color: var(--px-color-on-surface);
        appearance: textfield;
        -moz-appearance: textfield;
      }
      .input::-webkit-outer-spin-button,
      .input::-webkit-inner-spin-button {
        -webkit-appearance: none;
        margin: 0;
      }
      .supporting {
        margin: 0;
        font-size: var(--px-text-body-sm-size);
        line-height: var(--px-text-body-sm-line-height);
        color: var(--px-color-on-surface-variant);
      }
      .error .row {
        border-color: var(--px-color-error);
      }
      .error .input {
        background: var(--px-color-error-container);
        border-inline-color: var(--px-color-error);
      }
      .error .supporting {
        color: var(--px-color-error);
      }
      .disabled {
        opacity: 0.6;
      }
    `,
  ];

  protected updated() {
    this._internals?.setFormValue?.(this.disabled ? null : String(this.value));
  }
  formResetCallback() {
    this.value = Number(this.getAttribute('value') ?? 0);
  }
  formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }
  focus(options?: FocusOptions) {
    this.renderRoot?.querySelector('input')?.focus(options);
  }

  private _set(n: number) {
    if (Number.isNaN(n)) return;
    if (this.min !== undefined) n = Math.max(this.min, n);
    if (this.max !== undefined) n = Math.min(this.max, n);
    if (n === this.value) return;
    this.value = n;
    emit(this, 'change');
  }

  render() {
    const id = this._id;
    const atMin = this.min !== undefined && this.value <= this.min;
    const atMax = this.max !== undefined && this.value >= this.max;
    return html`<div class="root ${this.error ? 'error' : ''} ${this.disabled ? 'disabled' : ''}">
      ${this.label ? html`<label for=${id} class="label">${this.label}</label>` : ''}
      <div class="row" role="group" aria-label=${this.label ?? 'Number'}>
        <button
          class="btn"
          type="button"
          aria-label="Decrease"
          ?disabled=${this.disabled || atMin}
          @click=${() => this._set(this.value - this.step)}
        >
          ${icon('minus', 24)}
        </button>
        <input
          id=${id}
          class="input"
          type="number"
          inputmode="numeric"
          name=${ifDefined(this.name)}
          min=${ifDefined(this.min)}
          max=${ifDefined(this.max)}
          step=${this.step}
          .value=${String(this.value)}
          ?disabled=${this.disabled}
          aria-invalid=${ifDefined(this.error ? 'true' : undefined)}
          aria-describedby=${ifDefined(this.supportingText ? `${id}-supporting` : undefined)}
          @change=${(e: Event) => this._set(Number((e.target as HTMLInputElement).value))}
        />
        <button
          class="btn"
          type="button"
          aria-label="Increase"
          ?disabled=${this.disabled || atMax}
          @click=${() => this._set(this.value + this.step)}
        >
          ${icon('plus', 24)}
        </button>
      </div>
      ${this.supportingText ? html`<p id="${id}-supporting" class="supporting">${this.supportingText}</p>` : ''}
    </div>`;
  }
}

define('px-number-stepper', PxNumberStepper);

declare global {
  interface HTMLElementTagNameMap {
    'px-number-stepper': PxNumberStepper;
  }
}
