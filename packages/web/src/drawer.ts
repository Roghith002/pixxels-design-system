import { LitElement, css, html } from 'lit';
import { baseStyles, define, emit, icon } from './base';

let uid = 0;
const FOCUSABLE =
  'a[href],button:not([disabled]),input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

/**
 * A panel that slides in from the right. Keeps keyboard focus inside, and closes with Escape or a click on the dark area.
 *
 * @element px-drawer
 * @slot - The content.
 * @slot footer - Buttons at the bottom, for example Cancel and Save.
 * @fires close - When the user closes it. The drawer sets `open` to false itself. Call preventDefault() to keep it open.
 */
export class PxDrawer extends LitElement {
  static properties = {
    open: { type: Boolean, reflect: true },
    heading: {},
    size: { reflect: true },
    closeLabel: { attribute: 'close-label' },
    _hasFooter: { state: true },
  };
  declare open: boolean;
  /** Heading at the top. Also the accessible name of the drawer. */
  declare heading: string;
  /** lg = 600px wide, sm = 400px wide. Default "lg". */
  declare size: 'lg' | 'sm';
  declare closeLabel: string;
  declare _hasFooter: boolean;

  private _id = `px-drawer-${++uid}`;
  private _return: HTMLElement | null = null;

  constructor() {
    super();
    this.open = false;
    this.heading = '';
    this.size = 'lg';
    this.closeLabel = 'Close';
    this._hasFooter = false;
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: contents;
      }
      .overlay {
        position: fixed;
        inset: 0;
        z-index: 1000;
        background: var(--px-color-scrim);
        backdrop-filter: blur(2px);
        animation: fadeIn 160ms ease;
      }
      .panel {
        position: fixed;
        top: 0;
        right: 0;
        bottom: 0;
        z-index: 1001;
        display: flex;
        flex-direction: column;
        max-width: 100vw;
        width: 600px;
        background: var(--px-color-surface-container-lowest);
        border-inline-start: var(--px-border-width-default) solid var(--px-color-outline-3);
        box-shadow: var(--px-shadow-down-2xl);
        animation: slideIn 200ms ease;
        outline: none;
      }
      :host([size='sm']) .panel {
        width: 400px;
      }
      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--px-space-10);
        padding: var(--px-space-16);
        border-bottom: var(--px-border-width-default) solid var(--px-color-outline-3);
        flex-shrink: 0;
      }
      .title {
        margin: 0;
        font-size: var(--px-text-heading-sm-size, 20px);
        line-height: var(--px-text-heading-sm-line-height, 26px);
        font-weight: var(--px-font-weight-semibold);
        color: var(--px-color-on-surface);
      }
      .close {
        display: inline-flex;
        padding: 0;
        border: 0;
        background: none;
        cursor: pointer;
        color: var(--px-color-on-surface);
        border-radius: var(--px-radius-xs);
      }
      .close:focus-visible {
        outline: none;
        box-shadow: 0 0 0 var(--px-border-width-focus-ring) var(--px-color-focus-ring);
      }
      .body {
        flex: 1;
        min-height: 0;
        overflow-y: auto;
        padding: var(--px-space-16);
        display: flex;
        flex-direction: column;
        gap: var(--px-space-16);
      }
      .footer {
        display: none;
        justify-content: flex-end;
        gap: var(--px-space-16);
        padding: var(--px-space-12) var(--px-space-16);
        border-top: var(--px-border-width-default) solid var(--px-color-outline-3);
        flex-shrink: 0;
      }
      .footer.has {
        display: flex;
      }
      @keyframes fadeIn {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      @keyframes slideIn {
        from {
          transform: translateX(32px);
          opacity: 0;
        }
        to {
          transform: none;
          opacity: 1;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .overlay,
        .panel {
          animation: none;
        }
      }
    `,
  ];

  protected updated(changed: Map<string, unknown>) {
    if (!changed.has('open')) return;
    if (this.open) {
      const active = document.activeElement;
      this._return = active instanceof HTMLElement ? active : null;
      this.renderRoot.querySelector<HTMLElement>('.panel')?.focus();
    } else if (changed.get('open')) {
      this._return?.focus();
      this._return = null;
    }
  }

  /** Closes the drawer the same way the close icon does. */
  close() {
    if (emit(this, 'close', undefined, { cancelable: true })) this.open = false;
  }

  private _focusables(): HTMLElement[] {
    const inside = [...this.renderRoot.querySelectorAll<HTMLElement>(FOCUSABLE)];
    const slotted = [...this.querySelectorAll<HTMLElement>(FOCUSABLE)];
    // Close icon first, then the content, then the footer buttons.
    const [closeBtn, ...rest] = inside;
    return [closeBtn, ...slotted, ...rest].filter(Boolean) as HTMLElement[];
  }

  private _key(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      e.stopPropagation();
      this.close();
      return;
    }
    if (e.key !== 'Tab') return;
    const list = this._focusables();
    if (!list.length) return;
    const first = list[0] as HTMLElement;
    const last = list[list.length - 1] as HTMLElement;
    const path = e.composedPath();
    const panel = this.renderRoot.querySelector('.panel');
    if (e.shiftKey && (path[0] === panel || path.includes(first))) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && path.includes(last)) {
      e.preventDefault();
      first.focus();
    }
  }

  render() {
    if (!this.open) return html``;
    const id = this._id;
    return html`<div class="overlay" @click=${() => this.close()}></div>
      <div
        class="panel"
        part="panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="${id}-title"
        tabindex="-1"
        @keydown=${this._key}
      >
        <div class="header">
          <h2 class="title" id="${id}-title">${this.heading}</h2>
          <button
            type="button"
            class="close"
            aria-label=${this.closeLabel}
            @click=${() => this.close()}
          >
            ${icon('x', 24)}
          </button>
        </div>
        <div class="body"><slot></slot></div>
        <div class="footer ${this._hasFooter ? 'has' : ''}">
          <slot
            name="footer"
            @slotchange=${(e: Event) =>
              (this._hasFooter = (e.target as HTMLSlotElement).assignedNodes().length > 0)}
          ></slot>
        </div>
      </div>`;
  }
}

define('px-drawer', PxDrawer);

declare global {
  interface HTMLElementTagNameMap {
    'px-drawer': PxDrawer;
  }
}
