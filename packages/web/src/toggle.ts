import { LitElement, css, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { baseStyles, define, emit } from './base';

/**
 * An on/off switch. It works with a keyboard (Space) and is announced as a switch.
 *
 * @element px-toggle
 * @slot - The label. You can also use the `label` attribute.
 * @fires change - When it is switched. Read `event.target.checked`.
 */
export class PxToggle extends LitElement {
  static formAssociated = true;
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    size: { reflect: true },
    checked: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    name: {},
    value: {},
  };

  declare label: string | undefined;
  /** sm = 40x20, md = 48x24, lg = 64x32. Default "md". */
  declare size: 'sm' | 'md' | 'lg';
  declare checked: boolean;
  declare disabled: boolean;
  declare name: string | undefined;
  declare value: string;

  private _internals = (this as HTMLElement).attachInternals?.();

  constructor() {
    super();
    this.size = 'md';
    this.checked = false;
    this.disabled = false;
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
        align-items: center;
        gap: var(--px-space-8);
        font-family: var(--px-font-family);
        cursor: pointer;
      }
      .disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .label {
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        font-weight: var(--px-font-weight-medium);
        color: var(--px-color-on-surface);
      }
      .track {
        position: relative;
        display: inline-flex;
        align-items: center;
        flex-shrink: 0;
        border-radius: var(--px-radius-full);
        background: var(--px-color-control-track);
        transition: background-color 120ms ease;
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
      .knob {
        position: absolute;
        border-radius: var(--px-radius-full);
        background: var(--px-color-surface-container-lowest);
        pointer-events: none;
        transition: transform 120ms ease;
      }
      .halo {
        position: absolute;
        width: 32px;
        height: 32px;
        border-radius: var(--px-radius-full);
        background: transparent;
        pointer-events: none;
        transition:
          background-color 120ms ease,
          transform 120ms ease;
      }
      .root:hover .native:not(:disabled) ~ .halo,
      .native:focus-visible ~ .halo {
        background: var(--px-color-black-a10);
      }
      .track:has(.native:checked) {
        background: var(--px-color-primary);
      }
      .sm {
        width: 40px;
        height: 20px;
      }
      .sm .knob {
        width: 16px;
        height: 16px;
        left: 2px;
      }
      .sm .halo {
        left: -6px;
      }
      .sm .native:checked ~ .knob,
      .sm .native:checked ~ .halo {
        transform: translateX(20px);
      }
      .md {
        width: 48px;
        height: 24px;
      }
      .md .knob {
        width: 20px;
        height: 20px;
        left: 2px;
      }
      .md .halo {
        left: -4px;
      }
      .md .native:checked ~ .knob,
      .md .native:checked ~ .halo {
        transform: translateX(24px);
      }
      .lg {
        width: 64px;
        height: 32px;
      }
      .lg .knob {
        width: 26px;
        height: 26px;
        left: 3px;
      }
      .lg .halo {
        left: -3px;
      }
      .lg .native:checked ~ .knob,
      .lg .native:checked ~ .halo {
        transform: translateX(32px);
      }
    `,
  ];

  protected updated() {
    this._internals?.setFormValue?.(this.checked && !this.disabled ? this.value : null);
  }

  formResetCallback() {
    this.checked = this.hasAttribute('checked');
  }
  formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }
  focus(options?: FocusOptions) {
    this.renderRoot?.querySelector('input')?.focus(options);
  }

  private _ariaLabel() {
    const hasText = !!this.label || !!this.textContent?.trim();
    return hasText ? undefined : (this.getAttribute('aria-label') ?? undefined);
  }

  private _onChange(e: Event) {
    this.checked = (e.target as HTMLInputElement).checked;
    emit(this, 'change');
  }

  render() {
    return html`<label class="root ${this.disabled ? 'disabled' : ''}">
      <span class="track ${this.size}">
        <input
          class="native"
          type="checkbox"
          role="switch"
          name=${ifDefined(this.name)}
          .checked=${this.checked}
          ?disabled=${this.disabled}
          aria-label=${ifDefined(this._ariaLabel())}
          @change=${this._onChange}
        />
        <span class="halo"></span>
        <span class="knob"></span>
      </span>
      <span class="label"><slot>${this.label ?? ''}</slot></span>
    </label>`;
  }
}

define('px-toggle', PxToggle);

declare global {
  interface HTMLElementTagNameMap {
    'px-toggle': PxToggle;
  }
}
