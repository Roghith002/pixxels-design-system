import { LitElement, css, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { baseStyles, define, icon } from './base';

const ITEMS = 'px-sidebar-toggle, px-sidebar-item, px-sidebar-menu-item';

/**
 * The main app menu on the left. Wide (240px) shows icons and labels, narrow (80px) shows icons only.
 *
 * @element px-sidebar
 * @slot header - Top area, usually a `px-sidebar-toggle`.
 * @slot - Menu entries.
 * @slot footer - Bottom area.
 */
export class PxSidebar extends LitElement {
  static properties = {
    open: { type: Boolean, reflect: true },
    label: {},
  };

  /** Wide (icons and labels) or narrow (icons only). Default true. */
  declare open: boolean;
  /** Accessible name of the navigation. Default "Main navigation". */
  declare label: string;

  constructor() {
    super();
    this.open = true;
    this.label = 'Main navigation';
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
        height: 100%;
        width: 240px;
        transition: width 160ms ease;
      }
      :host(:not([open])) {
        width: 80px;
      }
      .sidebar {
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        height: 100%;
        min-height: 0;
        background: var(--px-color-primary);
        color: var(--px-color-on-primary);
        font-family: var(--px-font-family);
        overflow: hidden;
      }
      .header {
        display: flex;
        align-items: center;
        height: 64px;
        flex-shrink: 0;
        border-bottom: var(--px-border-width-default) solid var(--px-color-primary-400);
      }
      .nav {
        display: flex;
        flex-direction: column;
        gap: var(--px-space-16);
        padding: var(--px-space-16) var(--px-space-12);
        overflow-y: auto;
        flex: 1;
        scrollbar-width: thin;
        scrollbar-color: color-mix(in srgb, var(--px-color-primary), var(--px-color-white) 60%)
          transparent;
      }
      :host(:not([open])) .nav {
        align-items: center;
      }
      .footer {
        padding: var(--px-space-12);
        flex-shrink: 0;
      }
    `,
  ];

  protected updated() {
    this._push();
  }
  private _push() {
    for (const el of this.querySelectorAll(ITEMS))
      (el as HTMLElement & { open: boolean }).open = this.open;
  }

  render() {
    return html`<aside class="sidebar">
      <div class="header"><slot name="header" @slotchange=${() => this._push()}></slot></div>
      <nav class="nav" aria-label=${this.label}>
        <slot @slotchange=${() => this._push()}></slot>
      </nav>
      <div class="footer"><slot name="footer"></slot></div>
    </aside>`;
  }
}

/**
 * The top row of the sidebar. When open it shows the logo and name, with a sidebar button at the end
 * that closes the menu. When narrow it shows only the logo, which turns into the sidebar icon while the
 * pointer is over it, and opens the menu when pressed.
 *
 * @element px-sidebar-toggle
 * @slot logo - The logo in the small square.
 * @slot - Text next to the logo, shown when the sidebar is open.
 */
export class PxSidebarToggle extends LitElement {
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
  static properties = { open: { type: Boolean, reflect: true } };
  declare open: boolean;
  constructor() {
    super();
    this.open = true;
  }
  connectedCallback() {
    super.connectedCallback();
    if (!this.hasAttribute('slot')) this.slot = 'header';
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
        width: 100%;
      }
      .toggle {
        display: inline-flex;
        align-items: center;
        gap: var(--px-space-10);
        height: 64px;
        width: 100%;
        padding: 0 var(--px-space-16);
        margin: 0;
        border: 0;
        background: transparent;
        color: var(--px-color-on-primary);
        font: inherit;
        cursor: pointer;
      }
      .toggle:hover {
        background: var(--px-color-primary-600);
      }
      .toggle:focus-visible {
        outline: none;
        box-shadow: inset 0 0 0 3px var(--px-color-focus-ring);
      }
      .logo {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: 32px;
        flex-shrink: 0;
        border: var(--px-border-width-default) solid
          var(--px-color-white-a40, rgb(255 255 255 / 0.4));
        border-radius: var(--px-radius-xs);
      }
      .toggle.row {
        cursor: default;
      }
      .toggle.row:hover {
        background: transparent;
      }
      .title {
        flex: 1;
        min-width: 0;
        overflow: hidden;
        text-align: start;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .menu {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
        box-sizing: border-box;
        width: 32px;
        height: 32px;
        margin: 0 0 0 auto;
        padding: 0;
        border: 0;
        border-radius: var(--px-radius-xs);
        background: transparent;
        color: inherit;
        cursor: pointer;
      }
      .menu:hover {
        background: var(--px-color-primary-600);
      }
      .menu:focus-visible {
        outline: none;
        box-shadow: 0 0 0 3px var(--px-color-focus-ring);
      }
      .swap {
        position: relative;
        display: inline-flex;
        width: 32px;
        height: 32px;
        flex-shrink: 0;
      }
      .swap-icon {
        position: absolute;
        inset: 0;
        display: none;
        align-items: center;
        justify-content: center;
      }
      .toggle:hover .swap .logo,
      .toggle:focus-visible .swap .logo {
        display: none;
      }
      .toggle:hover .swap-icon,
      .toggle:focus-visible .swap-icon {
        display: inline-flex;
      }
    `,
  ];

  render() {
    if (!this.open) {
      return html`<button
        class="toggle"
        type="button"
        aria-label="Expand sidebar"
        aria-expanded="false"
      >
        <span class="swap">
          <span class="logo"><slot name="logo"></slot></span>
          <span class="swap-icon">${icon('sidebarSimple')}</span>
        </span>
      </button>`;
    }
    return html`<div class="toggle row">
      <span class="logo"><slot name="logo"></slot></span>
      <span class="title"><slot></slot></span>
      <button class="menu" type="button" aria-label="Collapse sidebar" aria-expanded="true">
        ${icon('sidebarSimple')}
      </button>
    </div>`;
  }
}

const itemStyles = css`
  :host {
    display: block;
    width: 100%;
  }
  .item {
    display: flex;
    align-items: center;
    gap: var(--px-space-6);
    box-sizing: border-box;
    width: 100%;
    height: 48px;
    padding: 0 var(--px-space-8);
    margin: 0;
    border: 0;
    border-radius: var(--px-radius-xs);
    background: transparent;
    color: var(--px-color-on-primary);
    font-family: var(--px-font-family);
    font-size: var(--px-text-body-md-size);
    line-height: var(--px-text-body-md-line-height);
    font-weight: var(--px-font-weight-regular);
    text-align: start;
    text-decoration: none;
    cursor: pointer;
  }
  :host(:not([open])) {
    width: 56px;
  }
  :host(:not([open])) .item {
    justify-content: center;
    padding: 0 var(--px-space-12);
  }
  .item:hover:not([aria-current='page']) {
    /* One step darker than the bar so the white text keeps AA contrast (6.5:1). */
    background: var(--px-color-primary-600);
    font-weight: var(--px-font-weight-medium);
  }
  .item:focus-visible {
    outline: none;
    box-shadow: 0 0 0 3px var(--px-color-focus-ring);
  }
  .item[aria-current='page'] {
    background: var(--px-color-surface-container-lowest);
    color: var(--px-color-primary);
    font-weight: var(--px-font-weight-medium);
  }
  .icon {
    display: inline-flex;
    flex-shrink: 0;
  }
  .label {
    flex: 1;
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .menu {
    display: inline-flex;
    flex-shrink: 0;
  }
`;

/**
 * One menu entry. Add `href` to make it a link, otherwise it is a button. When the sidebar is narrow only the icon shows.
 *
 * @element px-sidebar-item
 * @slot icon - A 24px icon.
 */
export class PxSidebarItem extends LitElement {
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
  static properties = {
    label: {},
    href: {},
    selected: { type: Boolean, reflect: true },
    open: { type: Boolean, reflect: true },
  };
  declare label: string;
  declare href: string | undefined;
  declare selected: boolean;
  declare open: boolean;
  constructor() {
    super();
    this.label = '';
    this.selected = false;
    this.open = true;
  }
  static styles = [baseStyles, itemStyles];

  render() {
    const content = html`<span class="icon"><slot name="icon"></slot></span>${
        this.open ? html`<span class="label">${this.label}</span>` : ''
      }`;
    const current = this.selected ? 'page' : undefined;
    return this.href
      ? html`<a
          class="item"
          href=${this.href}
          aria-current=${ifDefined(current)}
          title=${ifDefined(this.open ? undefined : this.label)}
          aria-label=${ifDefined(this.open ? undefined : this.label)}
          >${content}</a
        >`
      : html`<button
          class="item"
          type="button"
          aria-current=${ifDefined(current)}
          title=${ifDefined(this.open ? undefined : this.label)}
          aria-label=${ifDefined(this.open ? undefined : this.label)}
        >
          ${content}
        </button>`;
  }
}

/**
 * An item that opens a sub menu. Shows three dots at the end.
 *
 * @element px-sidebar-menu-item
 * @slot icon - A 24px icon.
 */
export class PxSidebarMenuItem extends PxSidebarItem {
  render() {
    return html`<button
      class="item"
      type="button"
      aria-haspopup="menu"
      aria-current=${ifDefined(this.selected ? 'page' : undefined)}
      aria-label=${ifDefined(this.open ? undefined : this.label)}
      title=${ifDefined(this.open ? undefined : this.label)}
    >
      <span class="icon"><slot name="icon"></slot></span>
      ${
        this.open
          ? html`<span class="label">${this.label}</span
              ><span class="menu">${icon('dotsThreeVertical', 24)}</span>`
          : ''
      }
    </button>`;
  }
}

/**
 * The rounded box that holds `px-sidebar-sub-item` entries.
 *
 * @element px-sidebar-sub-menu
 */
export class PxSidebarSubMenu extends LitElement {
  static properties = { label: {} };
  declare label: string | undefined;
  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
      }
      .sub {
        display: flex;
        flex-direction: column;
        gap: var(--px-space-8);
        box-sizing: border-box;
        padding: var(--px-space-12);
        border-radius: var(--px-radius-sm);
        background: var(--px-color-on-primary-container);
        border: var(--px-border-width-default) solid
          color-mix(in srgb, var(--px-color-primary), var(--px-color-white) 30%);
      }
    `,
  ];
  render() {
    return html`<div class="sub" role="group" aria-label=${ifDefined(this.label)}>
      <slot></slot>
    </div>`;
  }
}

/**
 * One entry inside a sub menu.
 *
 * @element px-sidebar-sub-item
 */
export class PxSidebarSubItem extends LitElement {
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };
  static properties = { label: {}, selected: { type: Boolean, reflect: true } };
  declare label: string;
  declare selected: boolean;
  constructor() {
    super();
    this.label = '';
    this.selected = false;
  }
  static styles = [
    baseStyles,
    itemStyles,
    css`
      :host(:not([open])) {
        width: 100%;
      }
      :host(:not([open])) .item,
      .item {
        justify-content: flex-start;
        padding: 0 var(--px-space-8) 0 var(--px-space-14);
      }
      .item[aria-current='page'] {
        background: var(--px-color-surface-container-lowest);
      }
    `,
  ];
  render() {
    return html`<button
      class="item"
      type="button"
      aria-current=${ifDefined(this.selected ? 'page' : undefined)}
    >
      <span class="label">${this.label}</span>
    </button>`;
  }
}

define('px-sidebar', PxSidebar);
define('px-sidebar-toggle', PxSidebarToggle);
define('px-sidebar-item', PxSidebarItem);
define('px-sidebar-menu-item', PxSidebarMenuItem);
define('px-sidebar-sub-menu', PxSidebarSubMenu);
define('px-sidebar-sub-item', PxSidebarSubItem);

declare global {
  interface HTMLElementTagNameMap {
    'px-sidebar': PxSidebar;
    'px-sidebar-toggle': PxSidebarToggle;
    'px-sidebar-item': PxSidebarItem;
    'px-sidebar-menu-item': PxSidebarMenuItem;
    'px-sidebar-sub-menu': PxSidebarSubMenu;
    'px-sidebar-sub-item': PxSidebarSubItem;
  }
}
