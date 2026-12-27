import { LitElement, css, html } from 'lit';
import { baseStyles, define, emit, icon } from './base';

/**
 * A banner that shows one item at a time. Bars underneath show the position and let the person jump.
 *
 * @element px-carousel-banner
 * @slot - One element per banner, usually an `<img>`.
 * @fires change - When the banner changes. Read `event.target.index`.
 */
export class PxCarouselBanner extends LitElement {
  static properties = {
    index: { type: Number, reflect: true },
    autoplay: { type: Boolean },
    interval: { type: Number },
    hidePauseButton: { type: Boolean, attribute: 'hide-pause-button' },
    label: {},
    _count: { state: true },
    _paused: { state: true },
    _stopped: { state: true },
    _reduced: { state: true },
  };

  declare index: number;
  /** Changes the banner by itself. Stops while the pointer or keyboard focus is on it. Default true. */
  declare autoplay: boolean;
  /** Milliseconds between banners. Default 5000. */
  declare interval: number;
  declare hidePauseButton: boolean;
  declare label: string;
  declare _count: number;
  declare _paused: boolean;
  declare _stopped: boolean;
  declare _reduced: boolean;

  private _timer: ReturnType<typeof setTimeout> | undefined;

  constructor() {
    super();
    this.index = 0;
    this.autoplay = true;
    this.interval = 5000;
    this.hidePauseButton = false;
    this.label = 'Banners';
    this._count = 0;
    this._paused = false;
    this._stopped = false;
    this._reduced = false;
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
        position: relative;
        width: 100%;
      }
      .root {
        position: relative;
        font-family: var(--px-font-family);
      }
      .viewport {
        overflow: hidden;
        border-radius: var(--px-radius-lg);
      }
      .track {
        display: flex;
        transition: transform 400ms ease;
      }
      @media (prefers-reduced-motion: reduce) {
        .track {
          transition: none;
        }
      }
      ::slotted(*) {
        flex: 0 0 100%;
        min-width: 0;
        width: 100%;
        box-sizing: border-box;
        object-fit: cover;
      }
      .bars {
        position: absolute;
        inset-inline: 0;
        bottom: var(--px-space-24);
        display: flex;
        justify-content: center;
        gap: var(--px-space-10);
        padding-inline: var(--px-space-32);
      }
      .bar {
        flex: 1 1 0;
        max-width: 88px;
        height: 8px;
        padding: 0;
        border: 0;
        border-radius: var(--px-radius-full);
        background: var(--px-color-white-a50);
        cursor: pointer;
        transition:
          flex-grow 300ms ease,
          max-width 300ms ease,
          background-color 200ms ease;
      }
      .bar:hover {
        background: var(--px-color-white-a80);
      }
      .bar:focus-visible,
      .pause:focus-visible {
        outline: 2px solid var(--px-color-white);
        outline-offset: 2px;
      }
      .bar.on,
      .bar.on:hover {
        flex-grow: 3;
        max-width: 260px;
        background: var(--px-color-white);
      }
      .pause {
        position: absolute;
        top: var(--px-space-16);
        inset-inline-end: var(--px-space-16);
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        padding: 0;
        border: 0;
        border-radius: var(--px-radius-full);
        background: var(--px-color-black-a50);
        color: var(--px-color-white);
        cursor: pointer;
      }
      .pause:hover {
        background: var(--px-color-black-a70);
      }
    `,
  ];

  connectedCallback() {
    super.connectedCallback();
    const q =
      typeof matchMedia === 'function' ? matchMedia('(prefers-reduced-motion: reduce)') : null;
    this._reduced = !!q?.matches;
  }
  disconnectedCallback() {
    clearTimeout(this._timer);
    super.disconnectedCallback();
  }

  private _slides(): Element[] {
    return [...this.children];
  }

  protected updated() {
    const slides = this._slides();
    slides.forEach((s, i) => {
      s.setAttribute('role', 'group');
      s.setAttribute('aria-roledescription', 'slide');
      s.setAttribute('aria-label', `${i + 1} of ${slides.length}`);
      s.setAttribute('aria-hidden', i === this.index ? 'false' : 'true');
      (s as HTMLElement & { inert: boolean }).inert = i !== this.index;
    });
    clearTimeout(this._timer);
    if (this.autoplay && !this._paused && !this._stopped && !this._reduced && this._count > 1) {
      this._timer = setTimeout(() => this._go((this.index + 1) % this._count), this.interval);
    }
  }

  private _go(i: number) {
    this.index = i;
    emit(this, 'change');
  }

  render() {
    return html`<div
      class="root"
      role="group"
      aria-roledescription="carousel"
      aria-label=${this.label}
      @mouseenter=${() => (this._paused = true)}
      @mouseleave=${() => (this._paused = false)}
      @focusin=${() => (this._paused = true)}
      @focusout=${() => (this._paused = false)}
    >
      <div class="viewport">
        <div class="track" style="transform: translateX(-${this.index * 100}%)">
          <slot @slotchange=${() => (this._count = this._slides().length)}></slot>
        </div>
      </div>
      ${
        this.autoplay && this._count > 1 && !this.hidePauseButton
          ? html`<button
              class="pause"
              type="button"
              aria-label=${this._stopped ? 'Play banners' : 'Pause banners'}
              @click=${() => (this._stopped = !this._stopped)}
            >
              ${icon(this._stopped ? 'play' : 'pause', 16)}
            </button>`
          : ''
      }
      ${
        this._count > 1
          ? html`<div class="bars">
              ${Array.from(
                { length: this._count },
                (_, i) =>
                  html`<button
                    class="bar ${i === this.index ? 'on' : ''}"
                    type="button"
                    aria-label="Go to banner ${i + 1}"
                    aria-current=${i === this.index ? 'true' : 'false'}
                    @click=${() => this._go(i)}
                  ></button>`,
              )}
            </div>`
          : ''
      }
    </div>`;
  }
}

define('px-carousel-banner', PxCarouselBanner);

declare global {
  interface HTMLElementTagNameMap {
    'px-carousel-banner': PxCarouselBanner;
  }
}
