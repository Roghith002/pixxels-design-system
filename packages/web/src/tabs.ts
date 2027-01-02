import { LitElement, css, html } from 'lit';
import { baseStyles, define, emit } from './base';

/**
 * Tabs that switch between panels. Arrow keys move between tabs.
 *
 * @element px-tabs
 * @slot - `px-tab` elements first, then `px-tab-panel` elements.
 * @fires change - When another tab is chosen. Read `event.target.value`.
 */
export class PxTabs extends LitElement {
  static properties = {
    value: { reflect: true },
    type: { reflect: true },
    size: { reflect: true },
    expand: { type: Boolean, reflect: true },
    label: {},
  };

  declare value: string;
  /** underline, tonal or filled. Default "underline". */
  declare type: 'underline' | 'tonal' | 'filled';
  /** lg = 56px tall, sm = 40px tall. Default "lg". */
  declare size: 'lg' | 'sm';
  /** Tabs share the full width. */
  declare expand: boolean;
  declare label: string | undefined;

  constructor() {
    super();
    this.value = '';
    this.type = 'underline';
    this.size = 'lg';
    this.expand = false;
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
      }
      .list {
        display: flex;
        font-family: var(--px-font-family);
      }
      :host(:not([type='tonal']):not([type='filled'])) .list {
        border-bottom: var(--px-border-width-default) solid var(--px-color-outline-3);
      }
      :host([type='filled']) .list {
        border-radius: var(--px-radius-xs);
        background: var(--px-color-surface-container-low);
      }
    `,
  ];

  private get _tabs(): PxTab[] {
    return [...this.querySelectorAll('px-tab')] as PxTab[];
  }
  private get _panels(): PxTabPanel[] {
    return [...this.querySelectorAll('px-tab-panel')] as PxTabPanel[];
  }

  protected willUpdate() {
    this._sync();
  }
  private _sync() {
    const tabs = this._tabs;
    if (!this.value) {
      const first = tabs.find((t) => !t.disabled);
      if (first) this.value = first.value;
    }
    for (const t of tabs) {
      t.selected = t.value === this.value;
      t.type = this.type;
      t.size = this.size;
      t.expand = this.expand;
      t.requestUpdate();
    }
    for (const p of this._panels) {
      p.hidden = p.value !== this.value;
      p.labelledBy = tabs.find((t) => t.value === p.value)?.tabId ?? '';
      p.requestUpdate();
    }
  }

  private _select(t: PxTab) {
    if (t.disabled || t.value === this.value) return;
    this.value = t.value;
    this._sync();
    emit(this, 'change');
  }

  private _onClick(e: Event) {
    const t = (e.target as Element).closest('px-tab') as PxTab | null;
    if (t) this._select(t);
  }

  private _onKey(e: KeyboardEvent) {
    const keys = ['ArrowRight', 'ArrowLeft', 'Home', 'End'];
    if (!keys.includes(e.key)) return;
    const list = this._tabs.filter((t) => !t.disabled);
    const at = list.findIndex((t) => t.matches(':focus-within') || t === document.activeElement);
    if (at < 0) return;
    e.preventDefault();
    const rtl = getComputedStyle(this).direction === 'rtl';
    const fwd = rtl ? 'ArrowLeft' : 'ArrowRight';
    const i =
      e.key === 'Home'
        ? 0
        : e.key === 'End'
          ? list.length - 1
          : (at + (e.key === fwd ? 1 : -1) + list.length) % list.length;
    const next = list[i];
    if (!next) return;
    next.focus();
    this._select(next);
  }

  render() {
    return html`<div
        class="list"
        role="tablist"
        aria-label=${this.label ?? ''}
        @click=${this._onClick}
        @keydown=${this._onKey}
      >
        <slot name="tab" @slotchange=${() => this.requestUpdate()}></slot>
      </div>
      <slot @slotchange=${() => this.requestUpdate()}></slot>`;
  }
}

let uid = 0;

/**
 * One tab. Put it inside `px-tabs`.
 *
 * @element px-tab
 * @slot - The label.
 */
export class PxTab extends LitElement {
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
  static properties = {
    value: {},
    badge: {},
    disabled: { type: Boolean, reflect: true },
    selected: { type: Boolean, reflect: true },
    type: { reflect: true },
    size: { reflect: true },
    expand: { type: Boolean, reflect: true },
  };

  declare value: string;
  /** A small number shown after the label. */
  declare badge: string | undefined;
  declare disabled: boolean;
  declare selected: boolean;
  declare type: 'underline' | 'tonal' | 'filled';
  declare size: 'lg' | 'sm';
  declare expand: boolean;
  readonly tabId = `px-tab-${++uid}`;

  constructor() {
    super();
    this.value = '';
    this.disabled = false;
    this.selected = false;
    this.type = 'underline';
    this.size = 'lg';
    this.expand = false;
  }

  connectedCallback() {
    super.connectedCallback();
    this.slot = 'tab';
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: inline-flex;
      }
      :host([expand]) {
        flex: 1;
      }
      .tab {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: var(--px-space-10);
        box-sizing: border-box;
        width: 100%;
        margin: 0;
        border: 0;
        background: transparent;
        font-family: var(--px-font-family);
        color: var(--px-color-on-surface-variant);
        font-weight: var(--px-font-weight-medium);
        cursor: pointer;
        white-space: nowrap;
        transition: background-color 120ms ease;
      }
      .lg {
        height: 56px;
        padding: 0 var(--px-space-12);
        font-size: var(--px-text-title-md-size);
        line-height: var(--px-text-title-md-line-height);
      }
      .sm {
        height: 40px;
        padding: 0 var(--px-space-10);
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
      }
      .selected,
      .tab:hover:not(:disabled),
      .tab:active:not(:disabled),
      .tab:focus-visible {
        font-weight: var(--px-font-weight-semibold);
      }
      .tab:disabled {
        opacity: 0.6;
        cursor: not-allowed;
      }
      .tab:focus-visible {
        outline: none;
        box-shadow: 0 0 0 2px var(--px-color-primary-a40);
        border-radius: var(--px-radius-xs);
      }
      .underline {
        margin-bottom: calc(-1 * var(--px-border-width-default));
        border-bottom: 2px solid transparent;
      }
      .underline.selected {
        color: var(--px-color-primary);
        border-bottom-color: var(--px-color-primary);
      }
      .underline:hover:not(:disabled):not(.selected) {
        background: var(--px-color-surface-container-high);
      }
      .underline:active:not(:disabled):not(.selected) {
        background: var(--px-color-control-track);
      }
      .underline.selected:hover:not(:disabled) {
        background: var(--px-color-primary-container);
      }
      .underline.selected:active:not(:disabled) {
        background:
          linear-gradient(var(--px-color-primary-a10), var(--px-color-primary-a10)),
          var(--px-color-primary-container);
      }
      .tonal,
      .filled {
        border-radius: var(--px-radius-xs);
      }
      .tonal.selected {
        background: var(--px-color-primary-container);
        color: var(--px-color-primary);
      }
      .tonal.selected:hover:not(:disabled) {
        background:
          linear-gradient(var(--px-color-primary-a10), var(--px-color-primary-a10)),
          var(--px-color-primary-container);
      }
      .tonal.selected:active:not(:disabled) {
        background:
          linear-gradient(var(--px-color-primary-a20), var(--px-color-primary-a20)),
          var(--px-color-primary-container);
      }
      .tonal:hover:not(:disabled):not(.selected),
      .tonal:active:not(:disabled):not(.selected) {
        background: var(--px-color-control-track);
      }
      .filled.selected {
        background: var(--px-color-primary);
        color: var(--px-color-on-primary);
      }
      .filled.selected:hover:not(:disabled) {
        background:
          linear-gradient(var(--px-color-black-a10), var(--px-color-black-a10)),
          var(--px-color-primary);
      }
      .filled.selected:active:not(:disabled) {
        background:
          linear-gradient(var(--px-color-black-a16), var(--px-color-black-a16)),
          var(--px-color-primary);
      }
      .filled:hover:not(:disabled):not(.selected) {
        background: var(--px-color-primary-container);
        color: var(--px-color-primary);
      }
      .filled:active:not(:disabled):not(.selected) {
        background:
          linear-gradient(var(--px-color-primary-a20), var(--px-color-primary-a20)),
          var(--px-color-primary-container);
        color: var(--px-color-primary);
      }
      .badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        min-width: 18px;
        height: 18px;
        padding: 0 var(--px-space-4);
        border-radius: var(--px-radius-full);
        background: var(--px-color-primary);
        color: var(--px-color-on-primary);
        font-size: var(--px-text-body-sm-size);
        line-height: 18px;
        font-weight: var(--px-font-weight-regular);
      }
      .filled.selected .badge {
        background: var(--px-color-on-primary);
        color: var(--px-color-primary);
      }
    `,
  ];

  focus(options?: FocusOptions) {
    this.renderRoot?.querySelector('button')?.focus(options);
  }

  render() {
    return html`<button
      class="tab ${this.size} ${this.type} ${this.selected ? 'selected' : ''}"
      id=${this.tabId}
      type="button"
      role="tab"
      aria-selected=${this.selected ? 'true' : 'false'}
      tabindex=${this.selected ? 0 : -1}
      ?disabled=${this.disabled}
    >
      <slot></slot>${this.badge !== undefined ? html`<span class="badge">${this.badge}</span>` : ''}
    </button>`;
  }
}

/**
 * The content for one tab.
 *
 * @element px-tab-panel
 * @slot - The content.
 */
export class PxTabPanel extends LitElement {
  static properties = { value: {}, labelledBy: { state: true } };
  declare value: string;
  declare labelledBy: string;

  constructor() {
    super();
    this.value = '';
    this.labelledBy = '';
  }

  connectedCallback() {
    super.connectedCallback();
    this.setAttribute('role', 'tabpanel');
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
        outline: none;
      }
      :host(:focus-visible) {
        box-shadow: 0 0 0 2px var(--px-color-primary-a40);
        border-radius: var(--px-radius-xs);
      }
    `,
  ];

  protected updated() {
    if (this.labelledBy) this.setAttribute('aria-labelledby', this.labelledBy);
    this.tabIndex = this.hidden ? -1 : 0;
  }

  render() {
    return html`<slot></slot>`;
  }
}

define('px-tabs', PxTabs);
define('px-tab', PxTab);
define('px-tab-panel', PxTabPanel);

declare global {
  interface HTMLElementTagNameMap {
    'px-tabs': PxTabs;
    'px-tab': PxTab;
    'px-tab-panel': PxTabPanel;
  }
}
