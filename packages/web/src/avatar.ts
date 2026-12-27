import { LitElement, css, html } from 'lit';
import { baseStyles, define, icon } from './base';

export function initialsOf(name?: string) {
  if (!name) return '';
  const parts = name.trim().split(/\s+/);
  return (
    (parts[0]?.[0] ?? '') + (parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? '') : '')
  ).toUpperCase();
}

const avatarCss = css`
  .avatar {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    overflow: hidden;
    border-radius: var(--px-radius-full);
    background: var(--px-color-primary-container);
    border: var(--px-border-width-default) solid var(--px-color-primary-a30);
    color: var(--px-color-primary);
    font-weight: var(--px-font-weight-semibold);
    width: 40px;
    height: 40px;
    font-size: var(--px-text-title-lg-size);
    line-height: var(--px-text-title-lg-line-height);
  }
  .avatar.lg {
    width: 48px;
    height: 48px;
    font-size: var(--px-text-heading-sm-size);
    line-height: var(--px-text-heading-sm-line-height);
    font-weight: var(--px-text-heading-sm-weight-emphasized);
  }
  .avatar.sm {
    width: 32px;
    height: 32px;
    font-size: var(--px-text-title-md-size);
    line-height: var(--px-text-title-md-line-height);
  }
  .avatar.image {
    border: 0;
    background: var(--px-color-surface-container-high);
  }
  .avatar img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
`;

const ICON_PX = { lg: 32, md: 24, sm: 20 } as const;

/**
 * Shows a photo, else initials, else a person icon.
 *
 * @element px-avatar
 */
export class PxAvatar extends LitElement {
  static properties = {
    src: {},
    name: {},
    initials: {},
    size: { reflect: true },
  };
  /** Photo address. If set, the photo is shown. */
  declare src: string | undefined;
  /** The person's name. Used for the alt text and to make initials. */
  declare name: string | undefined;
  /** Initials to show when there is no photo, for example "AB". Made from `name` if left out. */
  declare initials: string | undefined;
  /** lg = 48px, md = 40px, sm = 32px. Default "md". */
  declare size: 'lg' | 'md' | 'sm';

  constructor() {
    super();
    this.size = 'md';
  }

  static styles = [
    baseStyles,
    avatarCss,
    css`
      :host {
        display: inline-flex;
      }
    `,
  ];

  render() {
    const size = this.size === 'lg' || this.size === 'sm' ? this.size : 'md';
    if (this.src) {
      return html`<span class="avatar image ${size}"
        ><img src=${this.src} alt=${this.name ?? ''}
      /></span>`;
    }
    const text = this.initials ?? initialsOf(this.name);
    return html`<span
      class="avatar ${size}"
      role=${this.name ? 'img' : 'presentation'}
      aria-label=${this.name ?? ''}
    >
      ${text ? html`<span aria-hidden=${this.name ? 'true' : 'false'}>${text}</span>` : icon('user', ICON_PX[size])}
    </span>`;
  }
}

/**
 * An avatar with the person's name and a second line next to it.
 *
 * @element px-labelled-avatar
 * @slot - The second line, usually an email.
 */
export class PxLabelledAvatar extends LitElement {
  static properties = {
    src: {},
    name: {},
    initials: {},
    size: { reflect: true },
  };
  declare src: string | undefined;
  declare name: string;
  declare initials: string | undefined;
  declare size: 'lg' | 'md' | 'sm';

  constructor() {
    super();
    this.name = '';
    this.size = 'md';
  }

  static styles = [
    baseStyles,
    avatarCss,
    css`
      :host {
        display: inline-flex;
      }
      .labelled {
        display: inline-flex;
        align-items: center;
        gap: var(--px-space-8);
      }
      .text {
        display: flex;
        flex-direction: column;
        min-width: 0;
      }
      .name {
        font-size: var(--px-text-title-md-size);
        line-height: var(--px-text-title-md-line-height);
        font-weight: var(--px-font-weight-semibold);
        color: var(--px-color-on-surface);
      }
      .secondary {
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        color: var(--px-color-on-surface-variant);
      }
      :host([size='md']) .name,
      :host([size='sm']) .name,
      :host(:not([size])) .name {
        font-size: var(--px-text-title-sm-size);
        line-height: 20px;
      }
      :host([size='md']) .secondary,
      :host([size='sm']) .secondary,
      :host(:not([size])) .secondary {
        font-size: var(--px-text-body-sm-size);
        line-height: 18px;
      }
      :host([size='sm']) .name {
        line-height: 16px;
      }
      :host([size='sm']) .secondary {
        line-height: var(--px-text-caption-md-line-height);
      }
    `,
  ];

  render() {
    const size = this.size === 'lg' || this.size === 'sm' ? this.size : 'md';
    const text = this.initials ?? initialsOf(this.name);
    return html`<span class="labelled">
      <!-- The name is written next to the avatar, so the avatar itself is hidden from screen readers. -->
      ${
        this.src
          ? html`<span class="avatar image ${size}" aria-hidden="true"
              ><img src=${this.src} alt=""
            /></span>`
          : html`<span class="avatar ${size}" aria-hidden="true"
              >${text || icon('user', ICON_PX[size])}</span
            >`
      }
      <span class="text">
        <span class="name">${this.name}</span>
        <span class="secondary"><slot></slot></span>
      </span>
    </span>`;
  }
}

/**
 * Avatars that overlap each other.
 *
 * @element px-avatar-group
 * @slot - `px-avatar` elements.
 */
export class PxAvatarGroup extends LitElement {
  static styles = [
    baseStyles,
    css`
      :host {
        display: inline-flex;
        align-items: center;
      }
      ::slotted(*) {
        border: 2px solid var(--px-color-surface-container-low);
        border-radius: var(--px-radius-full);
        box-sizing: content-box;
      }
      ::slotted(:not(:first-child)) {
        margin-inline-start: -12px;
      }
    `,
  ];
  render() {
    return html`<span role="group" style="display:contents"><slot></slot></span>`;
  }
}

define('px-avatar', PxAvatar);
define('px-labelled-avatar', PxLabelledAvatar);
define('px-avatar-group', PxAvatarGroup);

declare global {
  interface HTMLElementTagNameMap {
    'px-avatar': PxAvatar;
    'px-labelled-avatar': PxLabelledAvatar;
    'px-avatar-group': PxAvatarGroup;
  }
}
