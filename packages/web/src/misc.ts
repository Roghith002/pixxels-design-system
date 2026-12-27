import { LitElement, css, html } from 'lit';
import { baseStyles, define, icon } from './base';

/**
 * A small number badge, or a plain dot with `size="sm"`.
 *
 * @element px-indicator-badge
 */
export class PxIndicatorBadge extends LitElement {
  static properties = {
    size: { reflect: true },
    count: { type: Number },
  };
  /** lg and md show a number, sm is a plain dot. Default "md". */
  declare size: 'lg' | 'md' | 'sm';
  declare count: number | undefined;

  constructor() {
    super();
    this.size = 'md';
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: inline-flex;
      }
      .dot {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        box-sizing: border-box;
        border-radius: var(--px-radius-full);
        background: var(--px-color-on-primary-container);
        color: var(--px-color-on-primary);
        font-weight: var(--px-font-weight-semibold);
        min-width: 16px;
        height: 16px;
        padding: 0 4px;
        font-size: 12px;
        line-height: 16px;
      }
      :host([size='lg']) .dot {
        min-width: 25px;
        height: 20px;
        font-size: 14px;
        line-height: 20px;
      }
      :host([size='sm']) .dot {
        min-width: 0;
        width: 6px;
        height: 6px;
        padding: 0;
      }
    `,
  ];

  render() {
    return html`<span class="dot">${this.size === 'sm' ? '' : this.count}</span>`;
  }
}

/**
 * The dark layer behind drawers, dialogs and other overlays.
 *
 * @element px-overlay
 */
export class PxOverlay extends LitElement {
  static properties = {
    position: { reflect: true },
  };
  /** "fixed" covers the whole screen, "absolute" covers the nearest positioned parent. Default "fixed". */
  declare position: 'fixed' | 'absolute';

  constructor() {
    super();
    this.position = 'fixed';
  }

  static styles = [
    baseStyles,
    css`
      :host {
        position: fixed;
        inset: 0;
        background: var(--px-color-scrim);
        backdrop-filter: blur(2px);
      }
      :host([position='absolute']) {
        position: absolute;
      }
    `,
  ];

  connectedCallback() {
    super.connectedCallback();
    this.setAttribute('aria-hidden', 'true');
  }
  render() {
    return html``;
  }
}

/**
 * A small picture for a table cell: a placeholder with no image, one thumbnail, or a stack with a "+n" count.
 *
 * @element px-table-image
 */
export class PxTableImage extends LitElement {
  static properties = {
    images: {
      converter: {
        fromAttribute: (v: string | null) =>
          (v ?? '')
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean),
      },
    },
    alt: {},
  };
  /** One or more picture addresses. Also accepted as a comma separated attribute. */
  declare images: string[];
  /** Describes the picture. Leave empty if the row already says the same in text. */
  declare alt: string;

  constructor() {
    super();
    this.images = [];
    this.alt = '';
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: inline-flex;
      }
      .stack {
        position: relative;
        display: inline-flex;
        align-self: flex-start;
        width: fit-content;
      }
      .thumb {
        display: block;
        width: 48px;
        height: 36px;
        border-radius: var(--px-radius-2xs);
        object-fit: cover;
      }
      .placeholder {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: var(--px-color-primary-a10);
        color: var(--px-color-primary);
      }
      .multi::before {
        content: '';
        position: absolute;
        inset: 3px -4px -3px 4px;
        z-index: 0;
        border-radius: var(--px-radius-2xs);
        background: var(--px-color-outline-2);
      }
      .multi .thumb {
        position: relative;
        z-index: 1;
      }
      .count {
        position: absolute;
        z-index: 2;
        top: -6px;
        inset-inline-end: -10px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 20px;
        height: 20px;
        padding: 0 4px;
        box-sizing: border-box;
        border-radius: var(--px-radius-full);
        background: var(--px-color-primary);
        color: var(--px-color-on-primary);
        font-size: 11px;
        line-height: 20px;
        font-weight: var(--px-font-weight-semibold);
      }
    `,
  ];

  render() {
    if (!this.images.length) {
      return html`<span class="thumb placeholder" role="img" aria-label=${this.alt || 'No image'}>
        ${icon('imageSquare', 20)}
      </span>`;
    }
    const extra = this.images.length - 1;
    return html`<span class="stack ${extra > 0 ? 'multi' : ''}">
      <img class="thumb" src=${this.images[0] ?? ''} alt=${this.alt} />
      ${
        extra > 0
          ? html`<span class="count" aria-label="${extra} more ${extra === 1 ? 'image' : 'images'}"
              >+${extra}</span
            >`
          : ''
      }
    </span>`;
  }
}

define('px-indicator-badge', PxIndicatorBadge);
define('px-overlay', PxOverlay);
define('px-table-image', PxTableImage);

declare global {
  interface HTMLElementTagNameMap {
    'px-indicator-badge': PxIndicatorBadge;
    'px-overlay': PxOverlay;
    'px-table-image': PxTableImage;
  }
}
