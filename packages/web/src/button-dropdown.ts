import { LitElement, css, html } from 'lit';
import { baseStyles, define, emit, icon } from './base';
import './button';

export interface MenuItem {
  value: string;
  label: string;
  disabled?: boolean;
}

let uid = 0;

/**
 * A button with a caret that opens a menu of choices. Set `items` to a list of `{ value, label }`.
 *
 * @element px-button-dropdown
 * @slot - The button text.
 * @fires select - When an item is chosen. Read `event.detail.value`.
 */
export class PxButtonDropdown extends LitElement {
  static properties = {
    variant: {},
    size: {},
    disabled: { type: Boolean, reflect: true },
    menuLabel: { attribute: 'menu-label' },
    items: {
      converter: {
        fromAttribute: (v: string | null) => {
          try {
            return JSON.parse(v ?? '[]');
          } catch {
            return [];
          }
        },
      },
    },
    _open: { state: true },
  };
  declare variant: string;
  declare size: string;
  declare disabled: boolean;
  declare menuLabel: string;
  /** The menu items. Also accepted as a JSON attribute. */
  declare items: MenuItem[];
  declare _open: boolean;

  private _id = `px-bd-${++uid}`;
  private _onDoc = (e: Event) => {
    if (!e.composedPath().includes(this)) this._open = false;
  };

  constructor() {
    super();
    this.variant = 'filled';
    this.size = 'md';
    this.disabled = false;
    this.menuLabel = 'Menu';
    this.items = [];
    this._open = false;
  }

  static styles = [
    baseStyles,
    css`
      :host {
        position: relative;
        display: inline-block;
      }
      .menu {
        position: absolute;
        z-index: 10;
        top: calc(100% + var(--px-space-4));
        inset-inline-start: 0;
        min-width: 100%;
        width: max-content;
        margin: 0;
        padding: 0;
        list-style: none;
        background: var(--px-color-surface-container-lowest);
        border-radius: var(--px-radius-xs);
        box-shadow: var(--px-shadow-down-lg);
      }
      .item {
        display: flex;
        align-items: center;
        width: 100%;
        min-height: 48px;
        padding: 0 var(--px-space-10);
        border: 0;
        background: transparent;
        font: inherit;
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        color: var(--px-color-on-surface);
        text-align: start;
        cursor: pointer;
        box-shadow: inset 0 -1px 0 var(--px-color-outline-2);
      }
      li:last-child .item {
        box-shadow: none;
      }
      .item:hover:not(:disabled),
      .item:focus-visible {
        background: var(--px-color-primary-a10);
        outline: none;
      }
      .item:disabled {
        opacity: 0.4;
        cursor: not-allowed;
      }
    `,
  ];

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('pointerdown', this._onDoc);
  }
  disconnectedCallback() {
    document.removeEventListener('pointerdown', this._onDoc);
    super.disconnectedCallback();
  }

  private get _buttons() {
    return [...this.renderRoot.querySelectorAll<HTMLButtonElement>('.item:not(:disabled)')];
  }
  private _focusButton() {
    (this.renderRoot.querySelector('px-button') as HTMLElement | null)?.focus();
  }
  private async _show(last = false) {
    this._open = true;
    await this.updateComplete;
    const list = this._buttons;
    (last ? list[list.length - 1] : list[0])?.focus();
  }
  private _close(refocus = true) {
    this._open = false;
    if (refocus) this._focusButton();
  }
  private _triggerKey(e: KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      this._show();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      this._show(true);
    }
  }
  private _menuKey(e: KeyboardEvent) {
    const list = this._buttons;
    const at = list.indexOf(e.composedPath()[0] as HTMLButtonElement);
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      list[(at + 1) % list.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      list[(at - 1 + list.length) % list.length]?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      list[0]?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      list[list.length - 1]?.focus();
    } else if (e.key === 'Escape') {
      e.stopPropagation();
      this._close();
    } else if (e.key === 'Tab') this._close(false);
  }

  render() {
    const id = this._id;
    return html`<px-button
        variant=${this.variant}
        size=${this.size}
        ?disabled=${this.disabled}
        aria-haspopup="menu"
        aria-expanded=${this._open ? 'true' : 'false'}
        aria-controls=${this._open ? `${id}-menu` : ''}
        @click=${() => (this._open ? this._close(false) : (this._open = true))}
        @keydown=${this._triggerKey}
        ><slot></slot
        ><span slot="end">${icon(this._open ? 'caretUp' : 'caretDown', 24)}</span></px-button
      >
      ${
        this._open
          ? html`<ul
              class="menu"
              id="${id}-menu"
              role="menu"
              aria-label=${this.menuLabel}
              @keydown=${this._menuKey}
            >
              ${this.items.map(
                (it) =>
                  html`<li role="none">
                    <button
                      type="button"
                      role="menuitem"
                      class="item"
                      ?disabled=${it.disabled}
                      @click=${() => {
                        emit(this, 'select', { value: it.value });
                        this._close();
                      }}
                    >
                      ${it.label}
                    </button>
                  </li>`,
              )}
            </ul>`
          : ''
      }`;
  }
}

define('px-button-dropdown', PxButtonDropdown);

declare global {
  interface HTMLElementTagNameMap {
    'px-button-dropdown': PxButtonDropdown;
  }
}
