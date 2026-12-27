import { LitElement, css, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { baseStyles, define } from './base';

export type ButtonVariant = 'filled' | 'tonal' | 'outline' | 'text';
export type ButtonSize = 'lg' | 'md' | 'sm';

/**
 * A button.
 *
 * @element px-button
 * @slot - The label.
 * @slot start - An icon before the label.
 * @slot end - An icon after the label.
 */
export class PxButton extends LitElement {
  static formAssociated = true;
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    variant: { reflect: true },
    size: { reflect: true },
    type: { reflect: true },
    disabled: { type: Boolean, reflect: true },
    count: { type: Number },
    iconOnly: { type: Boolean, attribute: 'icon-only', reflect: true },
    label: {},
  };

  /** Visual style. Default "filled". */
  declare variant: ButtonVariant;
  /** lg = 48px, md = 40px, sm = 32px. Default "md". */
  declare size: ButtonSize;
  /** "button" (default), "submit" or "reset". */
  declare type: 'button' | 'submit' | 'reset';
  declare disabled: boolean;
  /** Small round number shown after the label. */
  declare count: number | undefined;
  /** A button with only an icon. Set `label` so it has an accessible name. */
  declare iconOnly: boolean;
  /** Accessible name. Needed when `icon-only` is set. */
  declare label: string | undefined;

  private _internals = (this as HTMLElement).attachInternals?.();

  constructor() {
    super();
    this.variant = 'filled';
    this.size = 'md';
    this.type = 'button';
    this.disabled = false;
    this.iconOnly = false;
    this.addEventListener('click', (e) => {
      if (this.disabled) {
        e.stopImmediatePropagation();
        e.preventDefault();
        return;
      }
      const form = this._internals?.form;
      if (this.type === 'submit') form?.requestSubmit();
      else if (this.type === 'reset') form?.reset();
    });
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: inline-flex;
      }
      :host([disabled]) {
        pointer-events: none;
      }
      .root {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        gap: var(--px-space-8);
        margin: 0;
        border: var(--px-border-width-default) solid transparent;
        border-radius: var(--px-radius-xs);
        font-family: var(--px-font-family);
        font-size: var(--px-text-body-lg-size);
        line-height: var(--px-text-body-lg-line-height);
        font-weight: var(--px-text-body-lg-weight);
        white-space: nowrap;
        cursor: pointer;
        user-select: none;
        transition:
          box-shadow 120ms ease,
          background-color 120ms ease;
      }
      ::slotted([slot='start']),
      ::slotted([slot='end']) {
        display: inline-flex;
        flex-shrink: 0;
      }
      .lg {
        height: 48px;
      }
      .md {
        height: 40px;
      }
      .sm {
        height: 32px;
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
      }
      .hasLabel.lg,
      .hasLabel.md {
        padding-inline: 11px;
      }
      .hasLabel.sm {
        padding-inline: 9px;
      }
      .iconOnly {
        padding: 0;
      }
      .iconOnly.lg {
        width: 48px;
      }
      .iconOnly.md {
        width: 40px;
      }
      .iconOnly.sm {
        width: var(--px-size-icon-xl);
      }
      .filled {
        background: var(--px-color-primary);
        color: var(--px-color-on-primary);
      }
      .tonal {
        background: var(--px-color-primary-container);
        color: var(--px-color-primary);
      }
      .outline {
        background: var(--px-color-surface-container-lowest);
        color: var(--px-color-primary);
        border-color: var(--px-color-primary);
      }
      .text {
        background: transparent;
        color: var(--px-color-primary);
      }
      .root:hover:not(:disabled) {
        box-shadow: var(--px-shadow-down-md);
      }
      .tonal:hover:not(:disabled) {
        color: var(--px-color-on-primary-container);
      }
      .text:hover:not(:disabled) {
        background: var(--px-color-surface-container-lowest);
        border-color: var(--px-color-primary);
      }
      .root:active:not(:disabled) {
        box-shadow: none;
      }
      .tonal:active:not(:disabled) {
        color: var(--px-color-on-primary-container);
      }
      .text:active:not(:disabled) {
        background: var(--px-color-surface-container-lowest);
        border-color: var(--px-color-primary);
      }
      .root:focus-visible {
        outline: none;
        box-shadow: 0 0 0 var(--px-border-width-focus-ring) var(--px-color-focus-ring);
      }
      .root:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .count {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 24px;
        height: 24px;
        padding: 0 6px;
        border-radius: var(--px-radius-md);
        background: var(--px-color-primary);
        color: var(--px-color-on-primary);
        font-size: var(--px-text-label-lg-size, 14px);
        line-height: 20px;
        font-weight: var(--px-font-weight-medium);
      }
      .filled .count {
        background: var(--px-color-surface-container-lowest);
        color: var(--px-color-primary);
      }
      .sm .count {
        min-width: 20px;
        height: 20px;
        padding: 0;
        border-radius: var(--px-radius-full);
        font-size: var(--px-text-overline-md-size);
        line-height: var(--px-text-overline-md-line-height);
        font-weight: var(--px-text-overline-md-weight);
      }
    `,
  ];

  render() {
    const cls = `root ${this.variant} ${this.size} ${this.iconOnly ? 'iconOnly' : 'hasLabel'}`;
    return html`<button
      class=${cls}
      type="button"
      part="button"
      ?disabled=${this.disabled}
      aria-label=${ifDefined(this.label)}
    >
      <slot name="start"></slot>
      ${this.iconOnly ? '' : html`<slot></slot>`}
      ${
        this.count !== undefined && this.count !== null && !this.iconOnly
          ? html`<span class="count">${this.count}</span>`
          : ''
      }
      <slot name="end"></slot>
    </button>`;
  }
}

define('px-button', PxButton);

declare global {
  interface HTMLElementTagNameMap {
    'px-button': PxButton;
  }
}
