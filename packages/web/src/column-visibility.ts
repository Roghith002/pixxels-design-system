import { LitElement, css, html } from 'lit';
import { baseStyles, define, emit, icon } from './base';
import './toggle';

export interface ColumnVisibilityItem {
  id: string;
  label: string;
}

const json = {
  fromAttribute: (v: string | null) => {
    try {
      return JSON.parse(v ?? '[]');
    } catch {
      return [];
    }
  },
};

/**
 * A button that opens a list of columns, each with a switch, so people can choose what a table shows.
 *
 * @element px-column-visibility
 * @fires change - When a switch changes. `event.detail.visible` is the list of shown column ids.
 * @fires reorder - When columns are dragged into a new order (needs `reorderable`). `event.detail.order` is the new list of ids.
 */
export class PxColumnVisibility extends LitElement {
  static properties = {
    columns: { converter: json },
    visible: { converter: json },
    reorderable: { type: Boolean },
    label: {},
    open: { type: Boolean, reflect: true },
    _drag: { state: true },
  };
  declare columns: ColumnVisibilityItem[];
  /** Ids of the columns that are shown. */
  declare visible: string[];
  /** Lets people drag columns into a new order, or press Alt and an arrow key on the handle. */
  declare reorderable: boolean;
  /** Name for the button, read by screen readers. Default "Show or hide columns". */
  declare label: string;
  declare open: boolean;
  declare _drag: string | null;

  private _onDoc = (e: Event) => {
    if (!e.composedPath().includes(this)) this.open = false;
  };

  constructor() {
    super();
    this.columns = [];
    this.visible = [];
    this.reorderable = false;
    this.label = 'Show or hide columns';
    this.open = false;
    this._drag = null;
  }

  static styles = [
    baseStyles,
    css`
      :host {
        position: relative;
        display: inline-flex;
      }
      .trigger {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 32px;
        height: var(--px-size-control-sm);
        padding: 0;
        border: var(--px-border-width-default) solid transparent;
        border-radius: var(--px-radius-xs);
        background: transparent;
        color: var(--px-color-primary);
        cursor: pointer;
      }
      .trigger:hover,
      .trigger.on {
        background: var(--px-color-primary-a10);
      }
      .trigger:focus-visible {
        outline: none;
        box-shadow: 0 0 0 var(--px-border-width-focus-ring) var(--px-color-focus-ring);
      }
      .panel {
        position: absolute;
        z-index: 20;
        top: calc(100% + var(--px-space-4));
        inset-inline-end: 0;
        width: 224px;
        background: var(--px-color-surface-container-lowest);
        border: var(--px-border-width-default) solid var(--px-color-outline-2);
        border-radius: var(--px-radius-xs);
        box-shadow: var(--px-shadow-down-md);
        font-size: var(--px-text-body-sm-size);
        line-height: var(--px-text-body-sm-line-height);
      }
      :host([align='start']) .panel {
        inset-inline-start: 0;
        inset-inline-end: auto;
      }
      .head {
        margin: 0;
        padding: var(--px-space-8) var(--px-space-12);
        color: var(--px-color-on-surface-variant);
      }
      .list {
        margin: 0;
        padding: 0;
        list-style: none;
        max-height: 264px;
        overflow-y: auto;
      }
      .row {
        display: flex;
        align-items: center;
        gap: var(--px-space-8);
        min-height: 36px;
        padding: 0 var(--px-space-12);
      }
      .row:hover {
        background: var(--px-color-primary-a10);
      }
      .row.dragging {
        opacity: 0.5;
      }
      .handle {
        display: inline-flex;
        padding: 0;
        border: 0;
        border-radius: var(--px-radius-2xs);
        background: transparent;
        color: var(--px-color-on-surface-variant);
        cursor: grab;
      }
      .handle:focus-visible {
        outline: 2px solid var(--px-color-primary);
      }
      .foot {
        display: flex;
        justify-content: space-between;
        align-items: center;
        min-height: 40px;
        padding: var(--px-space-8) var(--px-space-12);
        border-top: var(--px-border-width-default) solid var(--px-color-outline-2);
      }
      .foot button {
        padding: 0;
        border: 0;
        background: transparent;
        font: inherit;
        color: var(--px-color-primary);
        cursor: pointer;
      }
      .foot button:hover {
        text-decoration: underline;
      }
      .foot button:focus-visible {
        outline: 2px solid var(--px-color-primary);
        outline-offset: 2px;
      }
    `,
  ];

  connectedCallback() {
    super.connectedCallback();
    document.addEventListener('pointerdown', this._onDoc);
  }
  disconnectedCallback() {
    document.removeEventListener('pointerdown', this._onDoc);
    super.disconnectedCallback();
  }

  private _set(visible: string[]) {
    this.visible = visible;
    emit(this, 'change', { visible });
  }
  private _move(id: string, to: number) {
    const ids = this.columns.map((c) => c.id);
    const from = ids.indexOf(id);
    if (from < 0 || to < 0 || to >= ids.length) return;
    ids.splice(to, 0, ids.splice(from, 1)[0] as string);
    this.columns = ids.map((i) => this.columns.find((c) => c.id === i) as ColumnVisibilityItem);
    emit(this, 'reorder', { order: ids });
  }

  render() {
    return html`<button
        type="button"
        class="trigger ${this.open ? 'on' : ''}"
        aria-label=${this.label}
        aria-haspopup="true"
        aria-expanded=${this.open ? 'true' : 'false'}
        @click=${() => (this.open = !this.open)}
        @keydown=${(e: KeyboardEvent) => e.key === 'Escape' && (this.open = false)}
      >
        ${icon('columns', 20)}
      </button>
      ${
        this.open
          ? html`<div
              class="panel"
              role="group"
              aria-label="Columns"
              @keydown=${(e: KeyboardEvent) => {
                if (e.key !== 'Escape') return;
                e.stopPropagation();
                this.open = false;
                this.renderRoot.querySelector<HTMLElement>('.trigger')?.focus();
              }}
            >
              <p class="head">Columns</p>
              <ul class="list">
                ${this.columns.map(
                  (c, i) =>
                    html`<li
                      class="row ${this._drag === c.id ? 'dragging' : ''}"
                      draggable=${this.reorderable ? 'true' : 'false'}
                      @dragstart=${() => (this._drag = c.id)}
                      @dragend=${() => (this._drag = null)}
                      @dragover=${(e: Event) => this.reorderable && e.preventDefault()}
                      @drop=${() => this._drag && this._move(this._drag, i)}
                    >
                      ${
                        this.reorderable
                          ? html`<button
                              type="button"
                              class="handle"
                              aria-label="Move ${c.label}. Hold Alt and press the up or down arrow."
                              @keydown=${(e: KeyboardEvent) => {
                                if (e.altKey && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) {
                                  e.preventDefault();
                                  this._move(c.id, i + (e.key === 'ArrowUp' ? -1 : 1));
                                }
                              }}
                            >
                              ${icon('dotsSixVertical', 16)}
                            </button>`
                          : ''
                      }
                      <px-toggle
                        size="sm"
                        label=${c.label}
                        .checked=${this.visible.includes(c.id)}
                        @change=${(e: Event) => {
                          e.stopPropagation();
                          const on = (e.target as HTMLInputElement).checked;
                          this._set(
                            on
                              ? this.columns
                                  .map((x) => x.id)
                                  .filter((id) => id === c.id || this.visible.includes(id))
                              : this.visible.filter((id) => id !== c.id),
                          );
                        }}
                      ></px-toggle>
                    </li>`,
                )}
              </ul>
              <div class="foot">
                <button type="button" @click=${() => this._set([])}>Hide all</button>
                <button type="button" @click=${() => this._set(this.columns.map((c) => c.id))}>
                  Show all
                </button>
              </div>
            </div>`
          : ''
      }`;
  }
}

define('px-column-visibility', PxColumnVisibility);

declare global {
  interface HTMLElementTagNameMap {
    'px-column-visibility': PxColumnVisibility;
  }
}
