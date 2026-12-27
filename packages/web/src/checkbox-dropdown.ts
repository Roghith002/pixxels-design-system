import { css, html } from 'lit';
import { define, emit, icon } from './base';
import { PxMenuBase, itemsConverter, type MenuItem } from './menu';
import './checkbox';

/**
 * A checkbox with a small caret that opens a menu. Used in table header rows.
 *
 * @element px-checkbox-dropdown
 * @fires change - When the checkbox is toggled. Read `event.target.checked`.
 * @fires select - When a menu item is chosen. Read `event.detail.value`.
 */
export class PxCheckboxDropdown extends PxMenuBase {
  static properties = {
    ...PxMenuBase.properties,
    checked: { type: Boolean, reflect: true },
    indeterminate: { type: Boolean, reflect: true },
    items: { converter: itemsConverter },
    checkboxLabel: { attribute: 'checkbox-label' },
    menuLabel: { attribute: 'menu-label' },
    disabled: { type: Boolean, reflect: true },
  };
  declare checked: boolean;
  declare indeterminate: boolean;
  /** Choices in the menu, for example "Select all" and "Clear selection". */
  declare items: MenuItem[];
  declare checkboxLabel: string;
  declare menuLabel: string;
  declare disabled: boolean;

  constructor() {
    super();
    this.checked = false;
    this.indeterminate = false;
    this.items = [];
    this.checkboxLabel = 'Select all rows';
    this.menuLabel = 'More selection options';
    this.disabled = false;
  }

  static styles = [
    ...PxMenuBase.styles,
    css`
      :host {
        display: inline-block;
      }
      .row {
        display: inline-flex;
        align-items: center;
        gap: 2px;
        padding: var(--px-space-8) 0;
      }
      .mini {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 16px;
        height: 24px;
        padding: 0;
        border: 0;
        background: transparent;
        color: var(--px-color-on-surface-variant);
        border-radius: var(--px-radius-2xs);
        cursor: pointer;
      }
      .mini:focus-visible {
        outline: none;
        box-shadow: 0 0 0 var(--px-border-width-focus-ring) var(--px-color-focus-ring);
      }
      .mini:disabled {
        cursor: not-allowed;
      }
      .menu {
        top: 100%;
      }
    `,
  ];

  protected _trigger() {
    return this.renderRoot.querySelector<HTMLElement>('.mini');
  }

  render() {
    return html`<div class="anchor row">
      <px-checkbox
        aria-label=${this.checkboxLabel}
        .checked=${this.checked}
        .indeterminate=${this.indeterminate}
        ?disabled=${this.disabled}
        @change=${(e: Event) => {
          e.stopPropagation();
          this.checked = (e.target as HTMLInputElement).checked;
          this.indeterminate = false;
          emit(this, 'change');
        }}
      ></px-checkbox>
      <button
        type="button"
        class="mini"
        aria-label=${this.menuLabel}
        aria-haspopup="menu"
        aria-expanded=${this._open ? 'true' : 'false'}
        ?disabled=${this.disabled}
        @click=${() => (this._open ? this._close(false) : (this._open = true))}
        @keydown=${this._triggerKey}
      >
        ${icon(this._open ? 'caretUp' : 'caretDown', 16)}
      </button>
      ${this._renderMenu(this.items, this.menuLabel, (value) => emit(this, 'select', { value }))}
    </div>`;
  }
}

define('px-checkbox-dropdown', PxCheckboxDropdown);

declare global {
  interface HTMLElementTagNameMap {
    'px-checkbox-dropdown': PxCheckboxDropdown;
  }
}
