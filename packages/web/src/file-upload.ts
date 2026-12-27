import { LitElement, css, html, svg } from 'lit';
import { baseStyles, define, emit, icon } from './base';

export interface UploadFile {
  /** Your own id for the file (used when it is removed). */
  id: string;
  name: string;
  /** Text under the name, for example "2.4 MB". */
  sizeLabel?: string;
  status: 'uploading' | 'uploaded' | 'error';
  /** 0 to 100, shown as a bar while uploading. */
  progress?: number;
  /** Shown instead of the size when status is "error". */
  errorMessage?: string;
}

const art = svg`<svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
  <g transform="rotate(-24 23.7 32.2)">
    <rect x="11.2" y="16.7" width="25" height="31" rx="3" fill="#B99DEC" />
    <rect x="14.2" y="19.7" width="13" height="1.5" rx="0.75" fill="#fff" />
    <rect x="14.2" y="22.7" width="7" height="1.5" rx="0.75" fill="#fff" />
  </g>
  <g transform="rotate(24 40.2 32.2)">
    <rect x="27.7" y="16.7" width="25" height="31" rx="3" fill="#C6AAF6" />
    <path d="M46 16.7 L52.7 23.4 H49 a3 3 0 0 1 -3 -3 Z" fill="#D6C3F9" />
  </g>
  <path d="M20.5 14.5 H38.5 L46.5 22.5 V47.5 a3 3 0 0 1 -3 3 H20.5 a3 3 0 0 1 -3 -3 V17.5 a3 3 0 0 1 3 -3 Z" fill="#7A3EED" />
  <path d="M38.5 14.5 L46.5 22.5 H41.5 a3 3 0 0 1 -3 -3 Z" fill="#D6C3F9" />
  <rect x="20.5" y="17.5" width="13" height="1.5" rx="0.75" fill="#fff" />
  <rect x="20.5" y="20.5" width="7" height="1.5" rx="0.75" fill="#fff" />
  <circle cx="32" cy="38" r="7" fill="#fff" />
  <g fill="none" stroke="#7A3EED" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">
    <path d="M32 39.8 V34.2 M29.8 36.2 L32 34 L34.2 36.2" />
    <path d="M29 38.6 V40.6 H35 V38.6" />
  </g>
</svg>`;

/**
 * A drop area with a Browse button and a list of files. It only reports files; your app does the upload.
 *
 * @element px-file-upload
 * @fires files-selected - With the chosen or dropped files in `event.detail.files`.
 * @fires remove - When the close icon of a listed file is clicked. `event.detail.file` is the item you passed in `files`.
 */
export class PxFileUpload extends LitElement {
  static properties = {
    heading: {},
    helpText: { attribute: 'help-text' },
    error: {},
    accept: {},
    multiple: { type: Boolean },
    disabled: { type: Boolean, reflect: true },
    dragging: { type: Boolean },
    buttonLabel: { attribute: 'button-label' },
    files: { attribute: false },
    _over: { state: true },
  };
  /** The title inside the drop area. */
  declare heading: string;
  /** Grey text under the title, for example "Maximum file size is 5MB". */
  declare helpText: string | undefined;
  /** Red message under the drop area (puts the whole area in the error look). */
  declare error: string | undefined;
  /** File types, same format as the HTML accept attribute, for example ".pdf,.png". */
  declare accept: string | undefined;
  declare multiple: boolean;
  declare disabled: boolean;
  /** Shows the drag-over look without a drag. */
  declare dragging: boolean;
  declare buttonLabel: string;
  /** Files to list below the drop area. */
  declare files: UploadFile[];
  declare _over: boolean;

  constructor() {
    super();
    this.heading = 'Drag and drop file here';
    this.multiple = false;
    this.disabled = false;
    this.dragging = false;
    this.buttonLabel = 'Browse files';
    this.files = [];
    this._over = false;
  }

  static styles = [
    baseStyles,
    css`
      :host {
        display: block;
        width: 100%;
        max-width: 640px;
      }
      .root {
        display: flex;
        flex-direction: column;
        gap: var(--px-space-12);
      }
      .zone {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: var(--px-space-16);
        padding: calc(var(--px-space-32) - var(--px-border-width-default))
          calc(var(--px-space-24) - var(--px-border-width-default));
        background: var(--px-color-surface-bright);
        border: var(--px-border-width-default) dashed var(--px-color-outline-3);
        border-radius: var(--px-radius-xs);
        text-align: center;
        transition:
          background-color 120ms ease,
          border-color 120ms ease;
      }
      .zone.drag {
        background: var(--px-color-primary-container);
        border-color: var(--px-color-primary);
      }
      .zone.invalid {
        background: var(--px-color-error-container);
        border-color: var(--px-color-error);
      }
      .zone.off {
        opacity: 0.6;
      }
      .badge {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 64px;
        height: 64px;
        border-radius: var(--px-radius-full);
        background: var(--px-color-surface-container-lowest);
        border: 0.5px solid var(--px-color-outline-1);
        overflow: hidden;
      }
      .text {
        display: flex;
        flex-direction: column;
        gap: var(--px-space-4);
      }
      .title {
        margin: 0;
        font-size: var(--px-text-title-lg-size);
        line-height: var(--px-text-title-lg-line-height);
        font-weight: var(--px-text-title-lg-weight-emphasized);
        color: var(--px-color-on-surface);
      }
      .help {
        margin: 0;
        font-size: var(--px-text-body-md-size);
        line-height: var(--px-text-body-md-line-height);
        color: var(--px-color-on-surface-variant);
      }
      .err {
        margin: 0;
        font-size: var(--px-text-body-sm-size);
        line-height: var(--px-text-body-sm-line-height);
        color: var(--px-color-error);
      }
      .native {
        position: absolute;
        width: 1px;
        height: 1px;
        opacity: 0;
        pointer-events: none;
      }
      .browse {
        display: inline-flex;
        align-items: center;
        padding: calc(var(--px-space-6) - var(--px-border-width-default)) var(--px-space-16);
        border: var(--px-border-width-default) solid var(--px-color-primary);
        border-radius: var(--px-radius-xs);
        background: transparent;
        font: inherit;
        font-size: var(--px-text-label-lg-size, 14px);
        line-height: 24px;
        font-weight: var(--px-font-weight-medium);
        color: var(--px-color-primary);
        cursor: pointer;
      }
      .browse:hover:not(:disabled) {
        background: var(--px-color-primary-a10);
      }
      .browse:disabled {
        cursor: not-allowed;
      }
      .browse:focus-visible,
      .remove:focus-visible {
        outline: none;
        box-shadow: 0 0 0 var(--px-border-width-focus-ring) var(--px-color-focus-ring);
      }
      .list {
        display: flex;
        flex-direction: column;
        gap: var(--px-space-8);
        margin: 0;
        padding: 0;
        list-style: none;
      }
      .file {
        position: relative;
        display: flex;
        align-items: center;
        gap: var(--px-space-12);
        padding: calc(var(--px-space-12) - var(--px-border-width-default));
        background: var(--px-color-surface-container-lowest);
        border: var(--px-border-width-default) solid var(--px-color-outline-2);
        border-radius: var(--px-radius-xs);
      }
      .file.bad {
        border-color: var(--px-color-error);
        background: var(--px-color-error-container);
      }
      .fileIcon {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: var(--px-size-icon-xl);
        height: var(--px-size-icon-xl);
        flex-shrink: 0;
        border-radius: var(--px-radius-full);
        background: var(--px-color-primary-container);
        color: var(--px-color-primary);
      }
      .bad .fileIcon {
        background: transparent;
        color: var(--px-color-error);
      }
      .fileBody {
        flex: 1;
        min-width: 0;
        display: flex;
        flex-direction: column;
      }
      .fileName {
        font-size: var(--px-text-body-lg-size);
        line-height: var(--px-text-body-lg-line-height);
        font-weight: var(--px-font-weight-medium);
        overflow: hidden;
        text-overflow: ellipsis;
        white-space: nowrap;
      }
      .fileMeta {
        font-size: var(--px-text-body-sm-size);
        line-height: var(--px-text-body-sm-line-height);
        color: var(--px-color-on-surface-variant);
      }
      .bad .fileMeta {
        color: var(--px-color-error);
      }
      .progress {
        flex: 0 1 220px;
        height: 8px;
        margin-inline-end: var(--px-space-20, 20px);
        border-radius: var(--px-radius-full);
        background: var(--px-color-surface-container-high);
        overflow: hidden;
      }
      .bar {
        display: block;
        height: 100%;
        border-radius: var(--px-radius-full);
        background: var(--px-color-primary);
      }
      .remove {
        display: inline-flex;
        padding: 0;
        border: 0;
        background: none;
        cursor: pointer;
        color: var(--px-color-on-surface-variant);
        border-radius: var(--px-radius-xs);
      }
      .sr {
        position: absolute;
        width: 1px;
        height: 1px;
        overflow: hidden;
        clip: rect(0 0 0 0);
      }
    `,
  ];

  private _pick(chosen: File[]) {
    if (!chosen.length) return;
    emit(this, 'files-selected', { files: chosen });
  }

  private _drop(e: DragEvent) {
    e.preventDefault();
    this._over = false;
    if (this.disabled) return;
    const dropped = Array.from(e.dataTransfer?.files ?? []);
    this._pick(this.multiple ? dropped : dropped.slice(0, 1));
  }

  render() {
    const drag = this.dragging || this._over;
    return html`<div class="root">
      <div
        class="zone ${drag ? 'drag' : ''} ${this.error ? 'invalid' : ''} ${this.disabled ? 'off' : ''}"
        @dragover=${(e: DragEvent) => {
          e.preventDefault();
          if (!this.disabled) this._over = true;
        }}
        @dragleave=${() => (this._over = false)}
        @drop=${this._drop}
      >
        <span class="badge">${art}</span>
        <div class="text">
          <p class="title">${this.heading}</p>
          ${this.helpText ? html`<p class="help">${this.helpText}</p>` : ''}
        </div>
        <input
          class="native"
          type="file"
          accept=${this.accept ?? ''}
          ?multiple=${this.multiple}
          ?disabled=${this.disabled}
          tabindex="-1"
          aria-hidden="true"
          @change=${(e: Event) => {
            const input = e.target as HTMLInputElement;
            this._pick(Array.from(input.files ?? []));
            input.value = '';
          }}
        />
        <button
          type="button"
          class="browse"
          ?disabled=${this.disabled}
          @click=${() => this.renderRoot.querySelector<HTMLInputElement>('.native')?.click()}
        >
          ${this.buttonLabel}
        </button>
      </div>
      ${this.error ? html`<p class="err" role="alert">${this.error}</p>` : ''}
      ${
        this.files.length
          ? html`<ul class="list">
              ${this.files.map(
                (f) =>
                  html`<li class="file ${f.status === 'error' ? 'bad' : ''}">
                    <span class="fileIcon"
                      >${icon(f.status === 'error' ? 'warningCircle' : 'fileFill', 24)}</span
                    >
                    <span class="fileBody">
                      <span class="fileName">${f.name}</span>
                      <span class="fileMeta"
                        >${f.status === 'error' ? (f.errorMessage ?? 'Upload failed') : (f.sizeLabel ?? '')}</span
                      >
                    </span>
                    ${
                      f.status === 'uploading'
                        ? html`<span
                            class="progress"
                            role="progressbar"
                            aria-label="Uploading ${f.name}"
                            aria-valuemin="0"
                            aria-valuemax="100"
                            aria-valuenow=${f.progress ?? 0}
                            ><span class="bar" style="width:${f.progress ?? 0}%"></span
                          ></span>`
                        : ''
                    }
                    ${f.status === 'uploaded' ? html`<span class="sr">Uploaded</span>` : ''}
                    <button
                      type="button"
                      class="remove"
                      aria-label="Remove ${f.name}"
                      @click=${() => emit(this, 'remove', { file: f })}
                    >
                      ${icon('x', 24)}
                    </button>
                  </li>`,
              )}
            </ul>`
          : ''
      }
    </div>`;
  }
}

define('px-file-upload', PxFileUpload);

declare global {
  interface HTMLElementTagNameMap {
    'px-file-upload': PxFileUpload;
  }
}
