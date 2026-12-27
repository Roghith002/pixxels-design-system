import { LitElement, css, html } from 'lit';
import { baseStyles, define, emit, icon, type IconName } from './base';

export type ToastStatus = 'neutral' | 'success' | 'warning' | 'error' | 'info';

const ICON: Record<ToastStatus, IconName> = {
  neutral: 'neutral',
  success: 'success',
  warning: 'warning',
  error: 'error',
  info: 'info',
};

/**
 * A short message bar. Add `closable` for a close icon, `duration` to hide it by itself.
 * Use the `showToast()` helper to show one at the top of the page.
 *
 * @element px-toast
 * @slot - The message.
 * @slot action - A button on the right, for example Undo.
 * @fires close - When the toast is closed or its time runs out. Call preventDefault() to keep it.
 */
export class PxToast extends LitElement {
  static properties = {
    status: { reflect: true },
    closable: { type: Boolean },
    duration: { type: Number },
    closeLabel: { attribute: 'close-label' },
  };
  declare status: ToastStatus;
  declare closable: boolean;
  /** Milliseconds before it hides. 0 (default) keeps it until closed. */
  declare duration: number;
  declare closeLabel: string;

  private _timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    super();
    this.status = 'neutral';
    this.closable = false;
    this.duration = 0;
    this.closeLabel = 'Close';
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
        width: 100%;
        --toast-accent: var(--px-color-on-surface);
      }
      .toast {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--px-space-24);
        width: 100%;
        min-height: 56px;
        padding: calc(var(--px-space-12) - var(--px-border-width-default))
          calc(var(--px-space-20) - var(--px-border-width-default));
        border: var(--px-border-width-default) solid;
        border-radius: var(--px-radius-xs);
        color: var(--px-color-on-surface);
        box-shadow: var(--px-shadow-down-lg);
        background: var(--px-color-surface);
        border-color: var(--px-color-black-a40);
      }
      .main {
        display: flex;
        align-items: center;
        gap: var(--px-space-12);
        flex: 1;
        min-width: 0;
      }
      .icon {
        display: inline-flex;
        flex-shrink: 0;
      }
      .message {
        margin: 0;
        font-size: var(--px-text-body-lg-size);
        line-height: var(--px-text-body-lg-line-height);
      }
      .end {
        display: inline-flex;
        align-items: center;
        gap: var(--px-space-12);
        flex-shrink: 0;
      }
      .close {
        display: inline-flex;
        padding: 0;
        border: 0;
        background: none;
        cursor: pointer;
        color: var(--px-color-on-surface-variant);
        border-radius: var(--px-radius-xs);
      }
      .close:focus-visible {
        outline: none;
        box-shadow: 0 0 0 var(--px-border-width-focus-ring) var(--px-color-focus-ring);
      }
      :host([status='success']) {
        --toast-accent: var(--px-color-success);
      }
      :host([status='success']) .toast {
        background: var(--px-color-success-container);
        border-color: var(--px-color-success-a40);
      }
      :host([status='success']) .icon {
        color: var(--px-color-success);
      }
      :host([status='warning']) {
        --toast-accent: var(--px-color-on-warning-container);
      }
      :host([status='warning']) .toast {
        background: var(--px-color-warning-container);
        border-color: var(--px-color-warning-a40);
      }
      :host([status='warning']) .icon {
        color: var(--px-color-on-warning-container);
      }
      :host([status='error']) {
        --toast-accent: var(--px-color-error);
      }
      :host([status='error']) .toast {
        background: var(--px-color-error-container);
        border-color: var(--px-color-error-a40);
      }
      :host([status='error']) .icon {
        color: var(--px-color-error);
      }
      :host([status='info']) {
        --toast-accent: var(--px-color-info);
      }
      :host([status='info']) .toast {
        background: var(--px-color-info-container);
        border-color: var(--px-color-info-a40);
      }
      :host([status='info']) .icon {
        color: var(--px-color-info);
      }
      ::slotted([slot='action']) {
        background: var(--px-color-surface-container-lowest);
        border-color: var(--px-color-outline-2);
        color: var(--toast-accent);
      }
    `,
  ];

  connectedCallback() {
    super.connectedCallback();
    this._arm();
  }
  disconnectedCallback() {
    clearTimeout(this._timer);
    super.disconnectedCallback();
  }
  protected updated(changed: Map<string, unknown>) {
    if (changed.has('duration')) this._arm();
  }
  private _arm() {
    clearTimeout(this._timer);
    if (this.duration > 0) this._timer = setTimeout(() => this.dismiss(), this.duration);
  }

  /** Closes the toast the same way the close icon does. */
  dismiss() {
    if (emit(this, 'close', undefined, { cancelable: true })) this.remove();
  }

  render() {
    const live = this.status === 'error' ? 'alert' : 'status';
    return html`<div class="toast" role=${live}>
      <div class="main">
        <span class="icon">${icon(ICON[this.status] ?? 'neutral', 24)}</span>
        <p class="message"><slot></slot></p>
      </div>
      <div class="end">
        <slot name="action"></slot>
        ${
          this.closable
            ? html`<button
                type="button"
                class="close"
                aria-label=${this.closeLabel}
                @click=${() => this.dismiss()}
              >
                ${icon('x', 24)}
              </button>`
            : ''
        }
      </div>
    </div>`;
  }
}

/**
 * Where `showToast()` puts its toasts: a stack at the top centre of the page.
 *
 * @element px-toast-region
 */
export class PxToastRegion extends LitElement {
  static styles = [
    baseStyles,
    css`
      :host {
        position: fixed;
        top: var(--px-space-16);
        left: 50%;
        transform: translateX(-50%);
        z-index: 1100;
        display: flex;
        flex-direction: column;
        gap: var(--px-space-8);
        width: min(640px, calc(100vw - 32px));
      }
    `,
  ];
  render() {
    return html`<slot></slot>`;
  }
}

export interface ShowToastOptions {
  message: string;
  status?: ToastStatus;
  /** Milliseconds before it hides. Default 5000. Use 0 to keep it until closed. */
  duration?: number;
  /** Adds a close icon. Default true. */
  closable?: boolean;
}

/** Shows a toast at the top of the page and returns it. */
export function showToast({
  message,
  status = 'neutral',
  duration = 5000,
  closable = true,
}: ShowToastOptions): PxToast {
  let region = document.querySelector('px-toast-region');
  if (!region) {
    region = document.createElement('px-toast-region');
    document.body.append(region);
  }
  const toast = document.createElement('px-toast') as PxToast;
  toast.status = status;
  toast.duration = duration;
  toast.closable = closable;
  toast.textContent = message;
  region.append(toast);
  return toast;
}

define('px-toast', PxToast);
define('px-toast-region', PxToastRegion);

declare global {
  interface HTMLElementTagNameMap {
    'px-toast': PxToast;
    'px-toast-region': PxToastRegion;
  }
}
