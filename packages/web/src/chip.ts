import { LitElement, css, html } from 'lit';
import { baseStyles, define, emit, icon } from './base';

/**
 * A small label that can be pressed or removed.
 *
 * @element px-chip
 * @slot - The text.
 * @slot leading - An icon before the text.
 * @fires remove - When the remove button is pressed. Only fires if `removable` is set.
 */
export class PxChip extends LitElement {
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    size: { reflect: true },
    removable: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
  };

  /** md = 32px tall, sm = 24px tall. Default "md". */
  declare size: 'md' | 'sm';
  declare removable: boolean;
  declare disabled: boolean;

  constructor() {
    super();
    this.size = 'md';
    this.removable = false;
    this.disabled = false;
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
        box-sizing: border-box;
        height: 32px;
        padding: 0 5px;
        gap: var(--px-space-8);
        border: var(--px-border-width-default) solid var(--px-color-primary-a30);
        border-radius: var(--px-radius-sm);
        background: var(--px-color-primary-container);
        color: var(--px-color-primary);
        font-family: var(--px-font-family);
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        font-weight: var(--px-text-body-md-weight-emphasized);
        white-space: nowrap;
        transition: box-shadow 120ms ease;
      }
      .sm {
        height: 24px;
        padding: 0 3px;
        border-radius: var(--px-radius-xs);
      }
      .root:hover:not(.disabled) {
        box-shadow: var(--px-shadow-down-md);
      }
      .root:has(:focus-visible) {
        box-shadow: 0 0 0 var(--px-border-width-focus-ring) var(--px-color-focus-ring);
      }
      .removable {
        color: var(--px-color-on-surface);
      }
      .disabled {
        opacity: 0.6;
      }
      .text {
        display: inline-flex;
        align-items: center;
        gap: var(--px-space-4);
      }
      ::slotted([slot='leading']) {
        display: inline-flex;
        color: var(--px-color-primary);
      }
      .close {
        display: inline-flex;
        padding: 0;
        margin: 0;
        border: 0;
        background: none;
        color: var(--px-color-primary);
        cursor: pointer;
      }
      .close:focus-visible {
        outline: none;
      }
      .close:disabled {
        cursor: not-allowed;
      }
    `,
  ];

  render() {
    const px = this.size === 'sm' ? 16 : 20;
    return html`<span
      class="root ${this.size === 'sm' ? 'sm' : ''} ${this.removable ? 'removable' : ''} ${this.disabled ? 'disabled' : ''}"
    >
      <span class="text"><slot name="leading"></slot><slot></slot></span>
      ${
        this.removable
          ? html`<button
              class="close"
              type="button"
              aria-label="Remove"
              ?disabled=${this.disabled}
              @click=${() => emit(this, 'remove')}
            >
              ${icon('x', px)}
            </button>`
          : ''
      }
    </span>`;
  }
}

define('px-chip', PxChip);

declare global {
  interface HTMLElementTagNameMap {
    'px-chip': PxChip;
  }
}
