import { LitElement, css, html } from 'lit';
import { baseStyles, define } from './base';

export type BadgeType = 'neutral' | 'info' | 'warning' | 'success' | 'error';

/**
 * A small label that shows a status.
 *
 * @element px-badge
 * @slot - The text.
 * @slot icon - An icon before the text.
 */
export class PxBadge extends LitElement {
  static properties = {
    type: { reflect: true },
  };

  /** Status colour. Default "neutral". */
  declare type: BadgeType;

  constructor() {
    super();
    this.type = 'neutral';
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: inline-flex;
      }
      .badge {
        display: inline-flex;
        align-items: center;
        gap: var(--px-space-4);
        height: 32px;
        padding: 0 var(--px-space-6);
        border: var(--px-border-width-default) solid;
        border-radius: var(--px-radius-sm);
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        font-weight: var(--px-text-body-md-weight-emphasized);
        white-space: nowrap;
      }
      ::slotted([slot='icon']) {
        display: inline-flex;
      }
      .neutral {
        background: var(--px-color-surface-bright);
        border-color: var(--px-color-black-a30);
        color: var(--px-color-on-surface);
      }
      .info {
        background: var(--px-color-info-container);
        border-color: var(--px-color-info-a30);
        color: var(--px-color-info);
      }
      .warning {
        background: var(--px-color-warning-container);
        border-color: var(--px-color-warning-a30);
        color: var(--px-color-warning);
      }
      .success {
        background: var(--px-color-success-container);
        border-color: var(--px-color-success-a30);
        color: var(--px-color-success);
      }
      .error {
        background: var(--px-color-error-container);
        border-color: var(--px-color-error-a30);
        color: var(--px-color-error);
      }
    `,
  ];

  render() {
    return html`<span class="badge ${this.type}" part="badge"
      ><slot name="icon"></slot><slot></slot
    ></span>`;
  }
}

define('px-badge', PxBadge);

declare global {
  interface HTMLElementTagNameMap {
    'px-badge': PxBadge;
  }
}
