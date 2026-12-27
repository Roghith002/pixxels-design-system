import { LitElement, css, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { baseStyles, define, emit, icon } from './base';

let uid = 0;

/**
 * A checkbox, with an optional label and supporting text.
 *
 * @element px-checkbox
 * @slot - The label. You can also use the `label` attribute.
 * @fires change - When it is ticked or unticked. Read `event.target.checked`.
 */
export class PxCheckbox extends LitElement {
  static formAssociated = true;
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    supportingText: { attribute: 'supporting-text' },
    checked: { type: Boolean, reflect: true },
    indeterminate: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    required: { type: Boolean, reflect: true },
    error: { type: Boolean, reflect: true },
    name: {},
    value: {},
  };

  declare label: string | undefined;
  declare supportingText: string | undefined;
  declare checked: boolean;
  declare indeterminate: boolean;
  declare disabled: boolean;
  declare required: boolean;
  declare error: boolean;
  declare name: string | undefined;
  declare value: string;

  private _id = `px-cb-${++uid}`;
  private _internals = (this as HTMLElement).attachInternals?.();

  constructor() {
    super();
    this.checked = false;
    this.indeterminate = false;
    this.disabled = false;
    this.required = false;
    this.error = false;
    this.value = 'on';
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: inline-flex;
      }
      .root {
        display: inline-flex;
        flex-direction: column;
        gap: var(--px-space-4);
        font-family: var(--px-font-family);
      }
      .row {
        display: inline-flex;
        align-items: center;
        gap: var(--px-space-4);
        cursor: pointer;
      }
      .disabled {
        opacity: 0.6;
      }
      .disabled .row {
        cursor: not-allowed;
      }
      .text {
        display: inline-flex;
        align-items: center;
        gap: var(--px-space-4);
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        font-weight: var(--px-font-weight-medium);
        color: var(--px-color-on-surface);
      }
      .supporting {
        margin: 0 0 0 var(--px-space-28);
        font-size: var(--px-text-body-sm-size);
        line-height: var(--px-text-body-sm-line-height);
        color: var(--px-color-on-surface-variant);
      }
      .error .supporting {
        color: var(--px-color-error);
      }
      .control {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 24px;
        height: 24px;
        flex-shrink: 0;
      }
      .native {
        position: absolute;
        inset: 0;
        width: 100%;
        height: 100%;
        margin: 0;
        opacity: 0;
        cursor: inherit;
        font: inherit;
      }
      .halo {
        position: absolute;
        width: 32px;
        height: 32px;
        border-radius: var(--px-radius-full);
        background: transparent;
        pointer-events: none;
        transition: background-color 120ms ease;
      }
      .row:hover .native:not(:disabled) ~ .halo,
      .native:focus-visible ~ .halo {
        background: var(--px-color-black-a10);
      }
      .box {
        position: relative;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 18px;
        height: 18px;
        border-radius: var(--px-radius-2xs);
        border: var(--px-border-width-default) solid var(--px-color-control-border);
        background: var(--px-color-surface-container-lowest);
        color: var(--px-color-on-primary);
        pointer-events: none;
      }
      .native:checked ~ .box {
        background: var(--px-color-primary);
        border-color: var(--px-color-primary);
      }
      .native:checked ~ .box .check {
        display: inline-flex;
      }
      .native:indeterminate ~ .box {
        background: var(--px-color-surface-container-lowest);
        border-color: var(--px-color-primary);
      }
      .native:indeterminate ~ .box .check {
        display: none;
      }
      .native:indeterminate ~ .box .dash {
        display: block;
      }
      .dash {
        display: none;
        width: 12px;
        height: 2px;
        border-radius: 10px;
        background: var(--px-color-primary);
      }
      .check {
        display: none;
      }
      .error .box {
        border-color: var(--px-color-error);
      }
      .error .native:checked ~ .box {
        background: var(--px-color-error);
        border-color: var(--px-color-error);
      }
      .error .native:indeterminate ~ .box {
        border-color: var(--px-color-error);
      }
      .error .dash {
        background: var(--px-color-error);
      }
    `,
  ];

  protected updated() {
    this._internals?.setFormValue?.(this.checked && !this.disabled ? this.value : null);
    const input = this.renderRoot?.querySelector('input');
    if (input && this._internals?.setValidity) {
      if (input.validity.valid) this._internals.setValidity({});
      else this._internals.setValidity(input.validity, input.validationMessage, input);
    }
  }

  formResetCallback() {
    this.checked = this.hasAttribute('checked');
    this.indeterminate = false;
  }
  formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }
  focus(options?: FocusOptions) {
    this.renderRoot?.querySelector('input')?.focus(options);
  }

  /** With no visible label, the box uses the aria-label you put on the element. */
  private _ariaLabel() {
    const hasText = !!this.label || !!this.textContent?.trim();
    return hasText ? undefined : (this.getAttribute('aria-label') ?? undefined);
  }

  private _onChange(e: Event) {
    const input = e.target as HTMLInputElement;
    this.checked = input.checked;
    this.indeterminate = false;
    emit(this, 'change');
  }

  render() {
    const id = this._id;
    return html`<span class="root ${this.error ? 'error' : ''} ${this.disabled ? 'disabled' : ''}">
      <label class="row" for=${id}>
        <span class="control">
          <input
            id=${id}
            class="native"
            type="checkbox"
            name=${ifDefined(this.name)}
            .checked=${this.checked}
            .indeterminate=${this.indeterminate}
            ?disabled=${this.disabled}
            ?required=${this.required}
            aria-label=${ifDefined(this._ariaLabel())}
            aria-invalid=${ifDefined(this.error ? 'true' : undefined)}
            aria-describedby=${ifDefined(this.supportingText ? `${id}-supporting` : undefined)}
            @change=${this._onChange}
          />
          <span class="halo"></span>
          <span class="box">
            <span class="check">${icon('check', 14)}</span>
            <span class="dash"></span>
          </span>
        </span>
        <span class="text"><slot>${this.label ?? ''}</slot></span>
      </label>
      ${
        this.supportingText
          ? html`<p id="${id}-supporting" class="supporting">${this.supportingText}</p>`
          : ''
      }
    </span>`;
  }
}

define('px-checkbox', PxCheckbox);

declare global {
  interface HTMLElementTagNameMap {
    'px-checkbox': PxCheckbox;
  }
}
