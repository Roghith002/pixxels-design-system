import { css, html } from 'lit';
import { define, emit, icon } from './base';
import { PxMenuBase, itemsConverter, type MenuItem } from './menu';

/**
 * A search box with a category picker on the left and a Search button on the right.
 *
 * @element px-advanced-search
 * @fires search - On Enter or on the Search button. `event.detail` is `{ value, category }`.
 * @fires input - Each time the text changes. Read `event.target.value`.
 * @fires category-change - When another category is chosen. Read `event.target.category`.
 */
export class PxAdvancedSearch extends PxMenuBase {
  static properties = {
    ...PxMenuBase.properties,
    categories: { converter: itemsConverter },
    category: {},
    value: {},
    placeholder: {},
    label: {},
    disabled: { type: Boolean, reflect: true },
  };
  /** The things the user can search in, `{ value, label }`. Also accepted as a JSON attribute. */
  declare categories: MenuItem[];
  declare category: string;
  declare value: string;
  declare placeholder: string;
  /** Accessible name for the text box. Default "Search". */
  declare label: string;
  declare disabled: boolean;

  constructor() {
    super();
    this.categories = [];
    this.category = '';
    this.value = '';
    this.placeholder = 'Search';
    this.label = 'Search';
    this.disabled = false;
  }

  static styles = [
    ...PxMenuBase.styles,
    css`
      :host {
        display: block;
        width: 100%;
      }
      .bar {
        display: flex;
        align-items: center;
        height: 48px;
        overflow: hidden;
        background: var(--px-color-surface-container-lowest);
        border: var(--px-border-width-default) solid var(--px-color-outline-strong);
        border-radius: var(--px-radius-xs);
        transition:
          box-shadow 120ms ease,
          border-color 120ms ease;
      }
      .bar:focus-within {
        border-color: var(--px-color-primary);
        box-shadow: var(
          --px-input-ring,
          0 0 0 var(--px-border-width-focus-ring) var(--px-color-primary-a40)
        );
      }
      .category {
        display: inline-flex;
        align-items: center;
        gap: var(--px-space-6);
        flex-shrink: 0;
        height: 100%;
        padding: 0 var(--px-space-12);
        border: 0;
        background: transparent;
        font: inherit;
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        font-weight: var(--px-font-weight-medium);
        color: var(--px-color-on-surface);
        cursor: pointer;
      }
      .category:focus-visible {
        outline: none;
        background: var(--px-color-primary-a10);
      }
      .divider {
        align-self: center;
        width: 1px;
        height: 32px;
        background: var(--px-color-outline-2);
      }
      .input {
        flex: 1;
        min-width: 0;
        height: 100%;
        padding: 0 var(--px-space-12);
        border: 0;
        outline: none;
        background: transparent;
        font: inherit;
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        color: var(--px-color-on-surface);
      }
      .input::placeholder {
        color: var(--px-color-on-surface-variant);
      }
      .go {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        width: 48px;
        height: 100%;
        padding: 0;
        border: 0;
        background: var(--px-color-primary);
        color: var(--px-color-on-primary);
        cursor: pointer;
      }
      .go:hover:not(:disabled) {
        background: color-mix(in srgb, var(--px-color-primary), black 25%);
      }
      .go:focus-visible {
        outline: 2px solid var(--px-color-on-primary);
        outline-offset: -4px;
      }
      :host([disabled]) .bar {
        opacity: 0.6;
      }
      :host([disabled]) button {
        cursor: not-allowed;
      }
      .menu {
        min-width: 160px;
      }
    `,
  ];

  protected _trigger() {
    return this.renderRoot.querySelector<HTMLElement>('.category');
  }

  private _search() {
    emit(this, 'search', { value: this.value, category: this.category });
  }

  render() {
    const current = this.categories.find((c) => c.value === this.category);
    return html`<div class="anchor" role="search">
      <div class="bar">
        <button
          type="button"
          class="category"
          ?disabled=${this.disabled}
          aria-haspopup="menu"
          aria-expanded=${this._open ? 'true' : 'false'}
          aria-controls=${this._open ? this._menuId : ''}
          @click=${() => (this._open ? this._close(false) : (this._open = true))}
          @keydown=${this._triggerKey}
        >
          <span>${current?.label ?? this.category}</span
          >${icon(this._open ? 'caretUp' : 'caretDown', 20)}
        </button>
        <span class="divider" aria-hidden="true"></span>
        <input
          class="input"
          type="search"
          .value=${this.value}
          placeholder=${this.placeholder}
          aria-label=${this.label}
          ?disabled=${this.disabled}
          @input=${(e: Event) => {
            this.value = (e.target as HTMLInputElement).value;
            emit(this, 'input');
          }}
          @keydown=${(e: KeyboardEvent) => e.key === 'Enter' && this._search()}
        />
        <button
          type="button"
          class="go"
          aria-label="Search"
          ?disabled=${this.disabled}
          @click=${() => this._search()}
        >
          ${icon('search', 24)}
        </button>
      </div>
      ${this._renderMenu(
        this.categories,
        'Search in',
        (v) => {
          this.category = v;
          emit(this, 'category-change');
        },
        this.category,
      )}
    </div>`;
  }
}

define('px-advanced-search', PxAdvancedSearch);

declare global {
  interface HTMLElementTagNameMap {
    'px-advanced-search': PxAdvancedSearch;
  }
}
