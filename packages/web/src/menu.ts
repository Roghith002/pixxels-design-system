import { LitElement, css, html, type TemplateResult } from 'lit';
import { baseStyles } from './base';

export interface MenuItem {
  value: string;
  label: string;
  disabled?: boolean;
}

/** Turns a JSON attribute into a list of menu items. */
export const itemsConverter = {
  fromAttribute: (v: string | null) => {
    try {
      return JSON.parse(v ?? '[]');
    } catch {
      return [];
    }
  },
};

let uid = 0;

/** The pop-up list that Chip dropdown, Checkbox dropdown and Advanced search share. */
export const menuStyles = css`
  .anchor {
    position: relative;
  }
  .menu {
    position: absolute;
    z-index: 20;
    top: calc(100% + var(--px-space-4));
    inset-inline-start: 0;
    min-width: 160px;
    width: max-content;
    margin: 0;
    padding: 0;
    list-style: none;
    background: var(--px-color-surface-container-lowest);
    border-radius: var(--px-radius-xs);
    box-shadow: var(--px-shadow-down-lg);
    overflow: hidden;
  }
  .menu .item {
    display: flex;
    align-items: center;
    width: 100%;
    min-height: 40px;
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
  .menu li:last-child .item {
    box-shadow: none;
  }
  .menu .item:hover:not(:disabled),
  .menu .item:focus-visible {
    background: var(--px-color-primary-a10);
    outline: none;
  }
  .menu .item.on {
    background: var(--px-color-primary-a10);
    font-weight: var(--px-font-weight-medium);
  }
  .menu .item:disabled {
    opacity: 0.6;
    cursor: not-allowed;
  }
`;

/** Shared behaviour for elements that open a small menu: open and close, arrow keys, Escape, click outside. */
export abstract class PxMenuBase extends LitElement {
  static properties = {
    _open: { state: true },
  };
  declare _open: boolean;

  protected _menuId = `px-menu-${++uid}`;
  private _onDoc = (e: Event) => {
    if (!e.composedPath().includes(this)) this._open = false;
  };

  constructor() {
    super();
    this._open = false;
  }

  static styles = [baseStyles, menuStyles];

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('pointerdown', this._onDoc);
  }
  disconnectedCallback() {
    document.removeEventListener('pointerdown', this._onDoc);
    super.disconnectedCallback();
  }

  protected abstract _trigger(): HTMLElement | null;

  protected get _buttons() {
    return [...this.renderRoot.querySelectorAll<HTMLButtonElement>('.menu .item:not(:disabled)')];
  }
  protected async _show(last = false) {
    this._open = true;
    await this.updateComplete;
    const list = this._buttons;
    (last ? list[list.length - 1] : list[0])?.focus();
  }
  protected _close(refocus = true) {
    this._open = false;
    if (refocus) this._trigger()?.focus();
  }
  protected _triggerKey(e: KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      this._show();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      this._show(true);
    }
  }
  protected _menuKey(e: KeyboardEvent) {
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

  protected _renderMenu(
    items: MenuItem[],
    label: string,
    pick: (value: string) => void,
    selected?: string,
  ): TemplateResult | '' {
    if (!this._open) return '';
    return html`<ul
      class="menu"
      id=${this._menuId}
      role="menu"
      aria-label=${label}
      @keydown=${this._menuKey}
    >
      ${items.map(
        (it) =>
          html`<li role="none">
            <button
              type="button"
              role="menuitem"
              class="item ${it.value === selected ? 'on' : ''}"
              ?disabled=${it.disabled}
              @click=${() => {
                pick(it.value);
                this._close();
              }}
            >
              ${it.label}
            </button>
          </li>`,
      )}
    </ul>`;
  }
}
