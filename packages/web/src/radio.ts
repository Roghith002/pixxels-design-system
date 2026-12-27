import { LitElement, css, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { baseStyles, define, emit } from './base';

let uid = 0;

/**
 * One choice in a radio group. Put it inside `px-radio-group`.
 *
 * @element px-radio
 * @slot - The label.
 * @fires change - When it becomes selected.
 */
export class PxRadio extends LitElement {
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    value: {},
    name: {},
    checked: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    error: { type: Boolean, reflect: true },
    supportingText: { attribute: 'supporting-text' },
  };

  declare value: string;
  declare name: string | undefined;
  declare checked: boolean;
  declare disabled: boolean;
  declare error: boolean;
  declare supportingText: string | undefined;
  /** Set by the group: only the selected radio (or the first) is reachable with Tab. */
  tabStop = true;
  private _id = `px-radio-${++uid}`;

  constructor() {
    super();
    this.value = '';
    this.checked = false;
    this.disabled = false;
    this.error = false;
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
      .circle {
        position: relative;
        width: 20px;
        height: 20px;
        border-radius: var(--px-radius-full);
        border: 2px solid var(--px-color-on-surface-variant);
        background: var(--px-color-surface-container-lowest);
        pointer-events: none;
      }
      .circle::after {
        content: '';
        position: absolute;
        inset: 3px;
        border-radius: var(--px-radius-full);
        background: var(--px-color-primary);
        transform: scale(0);
        transition: transform 120ms ease;
      }
      .native:checked ~ .circle {
        border-color: var(--px-color-primary);
      }
      .native:checked ~ .circle::after {
        transform: scale(1);
      }
      .error .circle,
      .error .native:checked ~ .circle {
        border-color: var(--px-color-error);
      }
      .error .circle::after {
        background: var(--px-color-error);
      }
    `,
  ];

  focus(options?: FocusOptions) {
    this.renderRoot?.querySelector('input')?.focus(options);
  }

  private _onChange(e: Event) {
    this.checked = (e.target as HTMLInputElement).checked;
    if (this.checked) emit(this, 'change');
  }

  render() {
    return html`<div class="root ${this.error ? 'error' : ''} ${this.disabled ? 'disabled' : ''}">
      <label class="row">
        <span class="control">
          <input
            class="native"
            type="radio"
            name=${ifDefined(this.name)}
            value=${this.value}
            tabindex=${this.tabStop ? 0 : -1}
            .checked=${this.checked}
            ?disabled=${this.disabled}
            aria-describedby=${ifDefined(this.supportingText ? `${this._id}-s` : undefined)}
            @change=${this._onChange}
          />
          <span class="halo"></span>
          <span class="circle"></span>
        </span>
        <span class="text"><slot></slot></span>
      </label>
      ${this.supportingText ? html`<p id="${this._id}-s" class="supporting">${this.supportingText}</p>` : ''}
    </div>`;
  }
}

/**
 * A set of radios where one can be chosen. Arrow keys move between them.
 *
 * @element px-radio-group
 * @slot - `px-radio` elements.
 * @fires change - When the choice changes. Read `event.target.value`.
 */
export class PxRadioGroup extends LitElement {
  static formAssociated = true;

  static properties = {
    label: {},
    supportingText: { attribute: 'supporting-text' },
    name: {},
    value: {},
    orientation: { reflect: true },
    required: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    error: { type: Boolean, reflect: true },
  };

  declare label: string | undefined;
  declare supportingText: string | undefined;
  declare name: string | undefined;
  declare value: string;
  /** horizontal or vertical. Default "horizontal". */
  declare orientation: 'horizontal' | 'vertical';
  declare required: boolean;
  declare disabled: boolean;
  declare error: boolean;

  private _internals = (this as HTMLElement).attachInternals?.();
  private _id = `px-rg-${++uid}`;

  constructor() {
    super();
    this.value = '';
    this.orientation = 'horizontal';
    this.required = false;
    this.disabled = false;
    this.error = false;
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
      }
      .group {
        display: flex;
        flex-direction: column;
        gap: var(--px-space-4);
        font-family: var(--px-font-family);
      }
      .legend {
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        font-weight: var(--px-font-weight-medium);
        color: var(--px-color-on-surface);
      }
      .items {
        display: flex;
        flex-wrap: wrap;
        gap: var(--px-space-16);
        padding: var(--px-space-8) 0;
      }
      .vertical {
        flex-direction: column;
        gap: var(--px-space-8);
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
    `,
  ];

  private get _radios(): PxRadio[] {
    return [...this.querySelectorAll('px-radio')] as PxRadio[];
  }

  protected willUpdate() {
    this._sync();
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

  /** Pushes the group's name, value and error state down to each radio. */
  private _sync() {
    const radios = this._radios;
    const enabled = radios.filter((r) => !r.disabled && !this.disabled);
    const current = radios.find((r) => r.value === this.value && this.value !== '');
    for (const r of radios) {
      r.name = this.name ?? this._id;
      r.checked = r === current;
      r.error = this.error;
      if (this.disabled) r.disabled = true;
      r.tabStop = current ? r === current : r === enabled[0];
      r.requestUpdate();
    }
  }

  private _onChange(e: Event) {
    const r = e.target as PxRadio;
    if (!(r instanceof PxRadio)) return;
    this.value = r.value;
    this._sync();
    emit(this, 'change');
  }

  private _onKey(e: KeyboardEvent) {
    const keys = ['ArrowDown', 'ArrowRight', 'ArrowUp', 'ArrowLeft'];
    if (!keys.includes(e.key)) return;
    const list = this._radios.filter((r) => !r.disabled && !this.disabled);
    const at = list.findIndex((r) => r === document.activeElement || r.matches(':focus-within'));
    if (at < 0) return;
    e.preventDefault();
    const next =
      list[
        (at + (e.key === 'ArrowDown' || e.key === 'ArrowRight' ? 1 : -1) + list.length) %
          list.length
      ];
    if (!next) return;
    this.value = next.value;
    this._sync();
    next.focus();
    emit(this, 'change');
  }

  render() {
    return html`<div
      class="group ${this.error ? 'error' : ''}"
      role="radiogroup"
      aria-labelledby=${ifDefined(this.label ? `${this._id}-l` : undefined)}
      aria-required=${ifDefined(this.required ? 'true' : undefined)}
      aria-invalid=${ifDefined(this.error ? 'true' : undefined)}
    >
      ${this.label ? html`<div id="${this._id}-l" class="legend">${this.label}</div>` : ''}
      <div
        class="items ${this.orientation === 'vertical' ? 'vertical' : ''}"
        @change=${this._onChange}
        @keydown=${this._onKey}
      >
        <slot @slotchange=${() => this._sync()}></slot>
      </div>
      ${this.supportingText ? html`<p class="supporting">${this.supportingText}</p>` : ''}
    </div>`;
  }
}

define('px-radio', PxRadio);
define('px-radio-group', PxRadioGroup);

declare global {
  interface HTMLElementTagNameMap {
    'px-radio': PxRadio;
    'px-radio-group': PxRadioGroup;
  }
}
