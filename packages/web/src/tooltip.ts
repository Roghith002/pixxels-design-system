import { LitElement, css, html } from 'lit';
import { baseStyles, define } from './base';

let uid = 0;

/**
 * A short hint that shows on hover and on keyboard focus, and hides with Escape.
 * Put the element it explains inside, for example a button.
 *
 * @element px-tooltip
 * @slot - The element that triggers the tooltip.
 */
export class PxTooltip extends LitElement {
  static properties = {
    content: {},
    description: {},
    side: { reflect: true },
    align: { reflect: true },
    hideArrow: { type: Boolean, attribute: 'hide-arrow' },
    delay: { type: Number },
    open: { type: Boolean, reflect: true },
  };
  /** The short text. */
  declare content: string;
  /** Smaller second line under the text. */
  declare description: string | undefined;
  /** top, bottom, left or right. Default "top". */
  declare side: 'top' | 'bottom' | 'left' | 'right';
  /** start, center or end. Default "center". */
  declare align: 'start' | 'center' | 'end';
  declare hideArrow: boolean;
  /** Milliseconds before it shows when hovering. Default 200. */
  declare delay: number;
  declare open: boolean;

  private _id = `px-tip-${++uid}`;
  private _timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    super();
    this.content = '';
    this.side = 'top';
    this.align = 'center';
    this.hideArrow = false;
    this.delay = 200;
    this.open = false;
  }

  static styles = [
    baseStyles,
    css`
      :host {
        position: relative;
        display: inline-flex;
      }
      .tip {
        position: absolute;
        z-index: 1000;
        width: max-content;
        max-width: 320px;
        padding: var(--px-space-8);
        border-radius: var(--px-radius-sm);
        background: var(--px-color-neutral-800);
        color: var(--px-color-white);
        font-size: var(--px-text-body-sm-size);
        line-height: 16px;
        font-weight: var(--px-font-weight-medium);
        box-shadow: var(--px-shadow-down-md);
        pointer-events: none;
        animation: fade 120ms ease;
      }
      .title {
        display: block;
      }
      .desc {
        display: block;
        margin-top: var(--px-space-4);
        font-size: var(--px-text-caption-md-size);
        line-height: var(--px-text-caption-md-line-height);
        font-weight: var(--px-text-caption-md-weight);
        color: rgb(255 255 255 / 0.8);
      }
      .arrow {
        position: absolute;
        width: var(--px-size-icon-sm);
        height: 8px;
        background: var(--px-color-neutral-800);
      }
      /* top and bottom */
      :host([side='top']) .tip,
      :host(:not([side])) .tip {
        bottom: calc(100% + 6px);
      }
      :host([side='bottom']) .tip {
        top: calc(100% + 6px);
      }
      :host([side='top']) .tip,
      :host([side='bottom']) .tip,
      :host(:not([side])) .tip {
        left: 50%;
        transform: translateX(-50%);
      }
      :host([side='top'][align='start']) .tip,
      :host([side='bottom'][align='start']) .tip {
        left: 0;
        transform: none;
      }
      :host([side='top'][align='end']) .tip,
      :host([side='bottom'][align='end']) .tip {
        left: auto;
        right: 0;
        transform: none;
      }
      :host([side='top']) .arrow,
      :host(:not([side])) .arrow {
        top: 100%;
        left: calc(50% - 8px);
        clip-path: polygon(0 0, 100% 0, 50% 100%);
      }
      :host([side='bottom']) .arrow {
        bottom: 100%;
        left: calc(50% - 8px);
        clip-path: polygon(50% 0, 0 100%, 100% 100%);
      }
      :host([side='top'][align='start']) .arrow,
      :host([side='bottom'][align='start']) .arrow {
        left: 12px;
      }
      :host([side='top'][align='end']) .arrow,
      :host([side='bottom'][align='end']) .arrow {
        left: auto;
        right: 12px;
      }
      /* left and right */
      :host([side='left']) .tip,
      :host([side='right']) .tip {
        top: 50%;
        transform: translateY(-50%);
      }
      :host([side='left']) .tip {
        right: calc(100% + 6px);
      }
      :host([side='right']) .tip {
        left: calc(100% + 6px);
      }
      :host([side='left']) .arrow,
      :host([side='right']) .arrow {
        width: 8px;
        height: var(--px-size-icon-sm);
        top: calc(50% - 8px);
      }
      :host([side='left']) .arrow {
        left: 100%;
        clip-path: polygon(0 0, 0 100%, 100% 50%);
      }
      :host([side='right']) .arrow {
        right: 100%;
        clip-path: polygon(100% 0, 100% 100%, 0 50%);
      }
      @keyframes fade {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }
      @media (prefers-reduced-motion: reduce) {
        .tip {
          animation: none;
        }
      }
    `,
  ];

  private _show = () => {
    clearTimeout(this._timer);
    this._timer = setTimeout(() => (this.open = true), this.delay);
  };
  private _hide = () => {
    clearTimeout(this._timer);
    this.open = false;
  };
  private _key = (e: KeyboardEvent) => {
    if (e.key === 'Escape' && this.open) this._hide();
  };

  connectedCallback() {
    super.connectedCallback();
    this.addEventListener('mouseenter', this._show);
    this.addEventListener('mouseleave', this._hide);
    this.addEventListener('focusin', this._show);
    this.addEventListener('focusout', this._hide);
    this.addEventListener('keydown', this._key);
  }
  disconnectedCallback() {
    clearTimeout(this._timer);
    this.removeEventListener('mouseenter', this._show);
    this.removeEventListener('mouseleave', this._hide);
    this.removeEventListener('focusin', this._show);
    this.removeEventListener('focusout', this._hide);
    this.removeEventListener('keydown', this._key);
    super.disconnectedCallback();
  }

  protected updated() {
    // The trigger lives outside the shadow tree, so the text is also given as the host's description.
    const text = [this.content, this.description].filter(Boolean).join('. ');
    this.setAttribute('aria-description', text);
  }

  render() {
    return html`<slot></slot>${
        this.open
          ? html`<div class="tip" role="tooltip" id=${this._id}>
              <span class="title">${this.content}</span>
              ${this.description ? html`<span class="desc">${this.description}</span>` : ''}
              ${this.hideArrow ? '' : html`<span class="arrow"></span>`}
            </div>`
          : ''
      }`;
  }
}

define('px-tooltip', PxTooltip);

declare global {
  interface HTMLElementTagNameMap {
    'px-tooltip': PxTooltip;
  }
}
