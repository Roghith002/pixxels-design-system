import { LitElement, css, html } from 'lit';
import { baseStyles, define, emit, icon } from './base';

export interface BreadcrumbItem {
  label: string;
  /** Link address. The last item is the current page and is not a link. */
  href?: string;
}

/**
 * The path to the current page. Set `items` as a property, or as a JSON attribute.
 *
 * @element px-breadcrumbs
 * @fires navigate - When an item without `href` is pressed. `event.detail` is the item.
 */
export class PxBreadcrumbs extends LitElement {
  static properties = {
    items: {
      converter: {
        fromAttribute: (v: string | null) => {
          try {
            return v ? JSON.parse(v) : [];
          } catch {
            return [];
          }
        },
      },
    },
    size: { reflect: true },
    maxItems: { type: Number, attribute: 'max-items' },
    _expanded: { state: true },
  };

  declare items: BreadcrumbItem[];
  /** lg = 20px text, sm = 14px text. Default "sm". */
  declare size: 'lg' | 'sm';
  /** If there are more items than this, the middle ones fold into a "..." button. */
  declare maxItems: number | undefined;
  declare _expanded: boolean;

  constructor() {
    super();
    this.items = [];
    this.size = 'sm';
    this._expanded = false;
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
      }
      .list {
        display: flex;
        align-items: center;
        flex-wrap: wrap;
        gap: var(--px-space-6);
        margin: 0;
        padding: 0;
        list-style: none;
        font-family: var(--px-font-family);
      }
      .item {
        display: inline-flex;
        align-items: center;
        gap: var(--px-space-6);
        min-height: 24px;
      }
      .lg .item {
        min-height: 32px;
      }
      .sep {
        display: inline-flex;
        color: var(--px-color-on-surface-variant);
      }
      .link {
        display: inline-flex;
        padding: 0;
        margin: 0;
        border: 0;
        background: none;
        font-family: inherit;
        font-weight: var(--px-font-weight-medium);
        color: var(--px-color-on-surface-variant);
        text-decoration: none;
        cursor: pointer;
        border-radius: var(--px-radius-xs);
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        font-weight: var(--px-font-weight-regular);
      }
      .lg .link {
        font-size: 20px;
        line-height: 26px;
        font-weight: var(--px-font-weight-medium);
      }
      .link:hover {
        color: var(--px-color-on-primary-container);
        font-weight: var(--px-font-weight-medium);
      }
      .lg .link:hover {
        font-weight: var(--px-font-weight-semibold);
      }
      .link:active {
        color: var(--px-color-on-surface);
      }
      .link:focus-visible,
      .more:focus-visible {
        outline: none;
        box-shadow: 0 0 0 var(--px-border-width-focus-ring) var(--px-color-focus-ring);
      }
      .current,
      .current:hover {
        color: var(--px-color-primary);
        cursor: default;
        font-weight: var(--px-font-weight-medium);
      }
      .more {
        display: inline-flex;
        padding: 0;
        margin: 0;
        border: 0;
        background: none;
        cursor: pointer;
        color: var(--px-color-on-surface-variant);
        border-radius: var(--px-radius-xs);
      }
    `,
  ];

  render() {
    const px = this.size === 'lg' ? 24 : 20;
    const max = this.maxItems;
    const fold = !this._expanded && max !== undefined && this.items.length > max && max >= 2;
    const visible: (BreadcrumbItem | 'more')[] = fold
      ? [
          this.items[0] as BreadcrumbItem,
          'more',
          ...this.items.slice(this.items.length - (max - 1)),
        ]
      : this.items;
    const last = visible.length - 1;
    return html`<nav aria-label="Breadcrumb" class=${this.size}>
      <ol class="list">
        ${visible.map(
          (item, i) =>
            html`<li class="item">
              ${i > 0 ? html`<span class="sep" aria-hidden="true">${icon('caretRight', px)}</span>` : ''}
              ${
                item === 'more'
                  ? html`<button
                      type="button"
                      class="more"
                      aria-label="Show hidden pages"
                      @click=${() => (this._expanded = true)}
                    >
                      ${icon('dotsThree', px)}
                    </button>`
                  : i === last
                    ? html`<span class="link current" aria-current="page">${item.label}</span>`
                    : item.href
                      ? html`<a class="link" href=${item.href}>${item.label}</a>`
                      : html`<button
                          type="button"
                          class="link"
                          @click=${() => emit(this, 'navigate', item)}
                        >
                          ${item.label}
                        </button>`
              }
            </li>`,
        )}
      </ol>
    </nav>`;
  }
}

define('px-breadcrumbs', PxBreadcrumbs);

declare global {
  interface HTMLElementTagNameMap {
    'px-breadcrumbs': PxBreadcrumbs;
  }
}
