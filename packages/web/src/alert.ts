import { LitElement, css, html } from 'lit';
import { baseStyles, define, emit, icon, type IconName } from './base';

export type AlertStatus = 'neutral' | 'success' | 'warning' | 'error' | 'info';

/**
 * A message that needs attention.
 *
 * @element px-alert
 * @slot - The message.
 * @slot actions - Buttons or links shown under the message.
 * @fires px-close - When the close icon is clicked. The alert stays until you remove it.
 */
export class PxAlert extends LitElement {
  static properties = {
    status: { reflect: true },
    type: { reflect: true },
    iconPosition: { attribute: 'icon-position', reflect: true },
    heading: {},
    dismissible: { type: Boolean, reflect: true },
    closeLabel: { attribute: 'close-label' },
  };

  declare status: AlertStatus;
  /** "tonal" (light, with a coloured stripe) or "filled" (solid colour). Default "tonal". */
  declare type: 'tonal' | 'filled';
  /** Icon "left" of the text, or "top" above it. Default "left". */
  declare iconPosition: 'left' | 'top';
  /** Bold first line. */
  declare heading: string | undefined;
  /** Shows a close icon. */
  declare dismissible: boolean;
  /** Accessible name of the close icon. Default "Close". */
  declare closeLabel: string;

  constructor() {
    super();
    this.status = 'neutral';
    this.type = 'tonal';
    this.iconPosition = 'left';
    this.dismissible = false;
    this.closeLabel = 'Close';
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
      }
      .root {
        display: flex;
        width: 100%;
        overflow: hidden;
        border-radius: var(--px-radius-xs);
        font-family: var(--px-font-family);
      }
      .stripe {
        width: 4px;
        flex-shrink: 0;
      }
      .body {
        display: flex;
        flex: 1;
        gap: var(--px-space-12);
        padding: var(--px-space-20);
        min-width: 0;
      }
      .top .body {
        flex-direction: column;
        gap: var(--px-space-4);
      }
      .top .head {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
      }
      .content {
        display: flex;
        flex-direction: column;
        gap: var(--px-space-4);
        flex: 1;
        min-width: 0;
      }
      .heading {
        font-size: var(--px-text-title-md-size);
        line-height: var(--px-text-title-md-line-height);
        font-weight: var(--px-text-title-md-weight);
        margin: 0;
      }
      .message {
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        margin: 0;
      }
      .actions {
        display: flex;
        gap: var(--px-space-12);
        margin-top: var(--px-space-12);
      }
      .actions.empty {
        display: none;
      }
      .icon {
        display: inline-flex;
        flex-shrink: 0;
      }
      .close {
        display: inline-flex;
        flex-shrink: 0;
        align-self: flex-start;
        padding: 0;
        margin: 0;
        border: 0;
        background: none;
        cursor: pointer;
        color: inherit;
        border-radius: var(--px-radius-xs);
      }
      .close:focus-visible {
        outline: none;
        box-shadow: 0 0 0 var(--px-border-width-focus-ring) var(--px-color-focus-ring);
      }
      .tonal {
        border: var(--px-border-width-default) solid var(--px-color-outline-1);
        color: var(--px-color-on-surface);
      }
      .tonal .message {
        color: var(--px-color-on-surface-variant);
      }
      .tonal.neutral {
        background: var(--px-color-surface);
      }
      .tonal.neutral .stripe {
        background: var(--px-color-on-surface);
      }
      .tonal.neutral .icon {
        color: var(--px-color-on-surface);
      }
      .tonal.success {
        background: var(--px-color-success-container);
      }
      .tonal.success .icon {
        color: var(--px-color-success);
      }
      .tonal.success .stripe {
        background: var(--px-color-success);
      }
      .tonal.warning {
        background: var(--px-color-warning-container);
      }
      .tonal.warning .icon {
        color: var(--px-color-on-warning-container);
      }
      .tonal.warning .stripe {
        background: var(--px-color-warning);
      }
      .tonal.error {
        background: var(--px-color-error-container);
      }
      .tonal.error .icon {
        color: var(--px-color-error);
      }
      .tonal.error .stripe {
        background: var(--px-color-error);
      }
      .tonal.info {
        background: var(--px-color-info-container);
      }
      .tonal.info .icon {
        color: var(--px-color-info);
      }
      .tonal.info .stripe {
        background: var(--px-color-info);
      }
      .filled .stripe {
        display: none;
      }
      .filled.neutral {
        background: var(--px-color-on-surface);
        color: var(--px-color-surface-container-lowest);
      }
      .filled.success {
        background: var(--px-color-success);
        color: var(--px-color-on-success);
      }
      .filled.warning {
        background: var(--px-color-warning);
        color: var(--px-color-on-warning);
      }
      .filled.error {
        background: var(--px-color-error);
        color: var(--px-color-on-error);
      }
      .filled.info {
        background: var(--px-color-info);
        color: var(--px-color-on-info);
      }
    `,
  ];

  private _hasActions = false;

  private _onActions(e: Event) {
    const has = (e.target as HTMLSlotElement).assignedNodes().length > 0;
    if (has !== this._hasActions) {
      this._hasActions = has;
      this.requestUpdate();
    }
  }

  render() {
    const urgent = this.status === 'error' || this.status === 'warning';
    const name: IconName = this.status;
    const ic = html`<span class="icon">${icon(name, 24)}</span>`;
    const text = html`<span class="content">
      ${this.heading ? html`<p class="heading">${this.heading}</p>` : ''}
      <p class="message"><slot></slot></p>
      <span class="actions ${this._hasActions ? '' : 'empty'}"
        ><slot name="actions" @slotchange=${this._onActions}></slot
      ></span>
    </span>`;
    const close = this.dismissible
      ? html`<button
          type="button"
          class="close"
          aria-label=${this.closeLabel}
          @click=${() => emit(this, 'px-close')}
        >
          ${icon('x', 24)}
        </button>`
      : '';
    return html`<div
      role=${urgent ? 'alert' : 'status'}
      class="root ${this.type} ${this.status} ${this.iconPosition === 'top' ? 'top' : ''}"
    >
      <span class="stripe"></span>
      ${
        this.iconPosition === 'top'
          ? html`<div class="body">
              <span class="head">${ic}${close}</span>
              ${text}
            </div>`
          : html`<div class="body">${ic}${text}${close}</div>`
      }
    </div>`;
  }
}

define('px-alert', PxAlert);

declare global {
  interface HTMLElementTagNameMap {
    'px-alert': PxAlert;
  }
}
