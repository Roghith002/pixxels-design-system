import { LitElement, css, html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import { baseStyles, define, emit, icon } from './base';

export interface TableColumn {
  /** Unique name of the column. Also the key of the value in each row, and the sort key. */
  key: string;
  header: string;
  sortable?: boolean;
  /** Width in pixels or any CSS width. */
  width?: number | string;
}
export interface TableSort {
  key: string;
  direction: 'asc' | 'desc';
}

let uid = 0;

/**
 * A data table card: heading, toolbar, sortable header, selectable rows and pagination.
 * Set `columns` and `rows` as properties. The table shows what you give it. Sorting, paging and
 * filtering stay in your app: listen for the events and give it new rows.
 *
 * @element px-table
 * @slot toolbar - A `px-table-toolbar`.
 * @slot pagination - A `px-pagination`.
 * @fires sort-change - A sortable header was pressed. `event.detail` is `{ key, direction }`, or `null` for no sort.
 * @fires selection-change - Rows were selected. `event.detail` is the list of selected row ids.
 */
export class PxTable extends LitElement {
  static properties = {
    columns: { attribute: false },
    rows: { attribute: false },
    rowKey: { attribute: 'row-key' },
    heading: {},
    selectable: { type: Boolean, reflect: true },
    selectedIds: { attribute: false },
    highlightedIds: { attribute: false },
    sort: { attribute: false },
    maxHeight: { type: Number, attribute: 'max-height' },
    emptyMessage: { attribute: 'empty-message' },
  };

  declare columns: TableColumn[];
  declare rows: Record<string, unknown>[];
  /** The key that holds each row's unique id. Default "id". */
  declare rowKey: string;
  declare heading: string | undefined;
  declare selectable: boolean;
  declare selectedIds: string[];
  declare highlightedIds: string[];
  declare sort: TableSort | null;
  declare maxHeight: number | undefined;
  declare emptyMessage: string;

  private _id = `px-table-${++uid}`;

  constructor() {
    super();
    this.columns = [];
    this.rows = [];
    this.rowKey = 'id';
    this.selectable = false;
    this.selectedIds = [];
    this.highlightedIds = [];
    this.sort = null;
    this.emptyMessage = 'No results';
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
      }
      .card {
        display: flex;
        flex-direction: column;
        box-sizing: border-box;
        width: 100%;
        overflow: hidden;
        background: var(--px-color-surface-container-lowest);
        border: var(--px-border-width-default) solid var(--px-color-outline-2);
        border-radius: var(--px-radius-lg);
        font-family: var(--px-font-family);
        color: var(--px-color-on-surface);
      }
      .heading {
        margin: 0;
        padding: var(--px-space-12) var(--px-space-16);
        font-size: var(--px-text-title-lg-size);
        line-height: var(--px-text-title-lg-line-height);
        font-weight: var(--px-text-title-lg-weight);
      }
      .scroll {
        overflow: auto;
      }
      table {
        width: 100%;
        border-collapse: collapse;
      }
      th {
        position: sticky;
        top: 0;
        z-index: 1;
        height: 40px;
        padding: 0 var(--px-space-6);
        background: var(--px-color-surface-container-lowest);
        box-shadow: inset 0 -1px 0 var(--px-color-outline-2);
        text-align: start;
        font-size: var(--px-text-body-lg-size);
        line-height: var(--px-text-body-lg-line-height);
        font-weight: var(--px-font-weight-regular);
        color: var(--px-color-on-surface-variant);
        white-space: nowrap;
      }
      td {
        padding: var(--px-space-8) var(--px-space-6);
        box-shadow: inset 0 -1px 0 var(--px-color-outline-2);
        font-size: var(--px-text-body-lg-size);
        line-height: var(--px-text-body-lg-line-height);
        vertical-align: middle;
        white-space: nowrap;
      }
      th:first-child,
      td:first-child {
        padding-inline-start: var(--px-space-16);
      }
      th:last-child,
      td:last-child {
        padding-inline-end: var(--px-space-16);
      }
      tr.row {
        height: 56px;
        transition: background-color 120ms ease;
      }
      tr.row:hover {
        background: var(--px-color-primary-a10);
      }
      tr.selected,
      tr.selected:hover {
        background: var(--px-color-primary-container);
      }
      tr.highlighted {
        background: var(--px-color-success-container);
      }
      .check {
        width: 48px;
      }
      .check input {
        width: 18px;
        height: 18px;
        margin: 0;
        accent-color: var(--px-color-primary);
        cursor: pointer;
      }
      .sort {
        display: inline-flex;
        align-items: center;
        gap: var(--px-space-4);
        padding: 0;
        border: 0;
        background: transparent;
        font: inherit;
        color: inherit;
        cursor: pointer;
        border-radius: var(--px-radius-2xs);
      }
      .sort:hover {
        color: var(--px-color-on-surface);
      }
      .sort:focus-visible,
      .check input:focus-visible {
        outline: none;
        box-shadow: 0 0 0 var(--px-border-width-focus-ring) var(--px-color-focus-ring);
      }
      .empty {
        padding: var(--px-space-32);
        text-align: center;
        color: var(--px-color-on-surface-variant);
      }
    `,
  ];

  private _rid(row: Record<string, unknown>) {
    return String(row[this.rowKey] ?? '');
  }
  private _nextSort(key: string): TableSort | null {
    if (!this.sort || this.sort.key !== key) return { key, direction: 'asc' };
    return this.sort.direction === 'asc' ? { key, direction: 'desc' } : null;
  }
  private _toggleRow(id: string, on: boolean) {
    this.selectedIds = on ? [...this.selectedIds, id] : this.selectedIds.filter((x) => x !== id);
    emit(this, 'selection-change', this.selectedIds);
  }
  private _setAll(on: boolean) {
    const ids = this.rows.map((r) => this._rid(r));
    this.selectedIds = on
      ? [...this.selectedIds, ...ids.filter((id) => !this.selectedIds.includes(id))]
      : this.selectedIds.filter((id) => !ids.includes(id));
    emit(this, 'selection-change', this.selectedIds);
  }

  protected updated() {
    const bar = this.querySelector('px-table-toolbar') as
      (HTMLElement & { selectedCount: number }) | null;
    if (bar && this.selectable) bar.selectedCount = this.selectedIds.length;
  }

  render() {
    const ids = this.rows.map((r) => this._rid(r));
    const here = ids.filter((id) => this.selectedIds.includes(id));
    const all = ids.length > 0 && here.length === ids.length;
    const some = here.length > 0 && !all;
    const hid = `${this._id}-h`;
    return html`<section class="card" aria-labelledby=${ifDefined(this.heading ? hid : undefined)}>
      ${this.heading ? html`<h3 id=${hid} class="heading">${this.heading}</h3>` : ''}
      <slot name="toolbar"></slot>
      <div
        class="scroll"
        style=${ifDefined(this.maxHeight ? `max-height:${this.maxHeight}px` : undefined)}
      >
        <table>
          <thead>
            <tr>
              ${
                this.selectable
                  ? html`<th scope="col" class="check">
                      <input
                        type="checkbox"
                        aria-label="Select all rows"
                        .checked=${all}
                        .indeterminate=${some}
                        @change=${(e: Event) => this._setAll((e.target as HTMLInputElement).checked)}
                      />
                    </th>`
                  : ''
              }
              ${this.columns.map((col) => {
                const active = this.sort?.key === col.key ? this.sort.direction : null;
                return html`<th
                  scope="col"
                  style=${ifDefined(col.width !== undefined ? `width:${typeof col.width === 'number' ? col.width + 'px' : col.width}` : undefined)}
                  aria-sort=${ifDefined(
                    col.sortable
                      ? active === 'asc'
                        ? 'ascending'
                        : active === 'desc'
                          ? 'descending'
                          : 'none'
                      : undefined,
                  )}
                >
                  ${
                    col.sortable
                      ? html`<button
                          class="sort"
                          type="button"
                          @click=${() => {
                            this.sort = this._nextSort(col.key);
                            emit(this, 'sort-change', this.sort);
                          }}
                        >
                          ${col.header}${icon(active === 'asc' ? 'caretUp' : active === 'desc' ? 'caretDown' : 'caretUpDown', 20)}
                        </button>`
                      : col.header
                  }
                </th>`;
              })}
            </tr>
          </thead>
          <tbody>
            ${
              this.rows.length === 0
                ? html`<tr>
                    <td class="empty" colspan=${this.columns.length + (this.selectable ? 1 : 0)}>
                      ${this.emptyMessage}
                    </td>
                  </tr>`
                : ''
            }
            ${this.rows.map((row) => {
              const id = this._rid(row);
              const selected = this.selectedIds.includes(id);
              return html`<tr
                class="row ${selected ? 'selected' : ''} ${!selected && this.highlightedIds.includes(id) ? 'highlighted' : ''}"
                aria-selected=${ifDefined(this.selectable ? String(selected) : undefined)}
              >
                ${
                  this.selectable
                    ? html`<td class="check">
                        <input
                          type="checkbox"
                          aria-label="Select row"
                          .checked=${selected}
                          @change=${(e: Event) => this._toggleRow(id, (e.target as HTMLInputElement).checked)}
                        />
                      </td>`
                    : ''
                }
                ${this.columns.map((col) => html`<td>${row[col.key] ?? ''}</td>`)}
              </tr>`;
            })}
          </tbody>
        </table>
      </div>
      <slot name="pagination"></slot>
    </section>`;
  }
}

/**
 * The bar above the table. Turns into a "selected" bar when rows are selected.
 *
 * @element px-table-toolbar
 * @slot - Tools on the right: a search field, a filter button and so on.
 * @slot selected-actions - Buttons for the selected rows, for example Delete.
 */
export class PxTableToolbar extends LitElement {
  static properties = {
    resultsText: { attribute: 'results-text' },
    selectedCount: { type: Number, attribute: 'selected-count' },
  };
  /** Text on the left when nothing is selected, for example "24 results available". */
  declare resultsText: string | undefined;
  declare selectedCount: number;
  constructor() {
    super();
    this.selectedCount = 0;
  }
  connectedCallback() {
    super.connectedCallback();
    if (!this.hasAttribute('slot')) this.slot = 'toolbar';
  }
  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
      }
      .toolbar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--px-space-24);
        padding: var(--px-space-12) var(--px-space-16);
        font-family: var(--px-font-family);
        font-size: var(--px-text-body-lg-size);
        line-height: var(--px-text-body-lg-line-height);
      }
      .start,
      .end {
        display: flex;
        align-items: center;
        gap: var(--px-space-16);
        min-height: 32px;
      }
      .start {
        flex-shrink: 0;
        white-space: nowrap;
      }
      .end {
        gap: var(--px-space-12);
      }
    `,
  ];
  render() {
    const n = this.selectedCount;
    return html`<div class="toolbar" role="toolbar" aria-label="Table tools">
      <div class="start">
        ${
          n > 0
            ? html`<span aria-live="polite">${n} ${n === 1 ? 'result' : 'results'} selected</span
                ><slot name="selected-actions"></slot>`
            : this.resultsText
        }
      </div>
      <div class="end"><slot></slot></div>
    </div>`;
  }
}

define('px-table', PxTable);
define('px-table-toolbar', PxTableToolbar);

declare global {
  interface HTMLElementTagNameMap {
    'px-table': PxTable;
    'px-table-toolbar': PxTableToolbar;
  }
}
