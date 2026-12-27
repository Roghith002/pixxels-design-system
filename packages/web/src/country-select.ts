import { LitElement, html } from 'lit';
import { define, emit } from './base';
import { COUNTRIES, FLAG_IMAGES, type Country } from './countries';
import './select';

export type { Country };
export { COUNTRIES };

/**
 * A select for choosing a country. Each option shows its flag. The value is the two letter code, for example "IN".
 *
 * @element px-country-select
 * @fires change - When a country is chosen. Read `event.target.value`.
 */
export class PxCountrySelect extends LitElement {
  static formAssociated = true;
  static shadowRootOptions = { ...LitElement.shadowRootOptions, delegatesFocus: true };

  static properties = {
    label: {},
    supportingText: { attribute: 'supporting-text' },
    placeholder: {},
    name: {},
    value: {},
    countries: { attribute: false },
    required: { type: Boolean, reflect: true },
    disabled: { type: Boolean, reflect: true },
    error: { type: Boolean, reflect: true },
  };
  declare label: string;
  declare supportingText: string | undefined;
  declare placeholder: string;
  declare name: string | undefined;
  declare value: string;
  /** The countries to list. Defaults to a starter list. */
  declare countries: Country[];
  declare required: boolean;
  declare disabled: boolean;
  declare error: boolean;

  private _internals = (this as HTMLElement).attachInternals?.();

  constructor() {
    super();
    this.label = 'Country';
    this.placeholder = 'Select a country';
    this.value = '';
    this.countries = COUNTRIES;
    this.required = false;
    this.disabled = false;
    this.error = false;
  }

  protected updated() {
    this._internals?.setFormValue?.(this.disabled ? null : this.value);
  }
  formResetCallback() {
    this.value = this.getAttribute('value') ?? '';
  }
  formDisabledCallback(disabled: boolean) {
    this.disabled = disabled;
  }
  focus(options?: FocusOptions) {
    this.renderRoot?.querySelector<HTMLElement>('px-select')?.focus(options);
  }

  render() {
    return html`<px-select
      .label=${this.label}
      .supportingText=${this.supportingText}
      .placeholder=${this.placeholder}
      .value=${this.value}
      ?required=${this.required}
      ?disabled=${this.disabled}
      ?error=${this.error}
      @change=${(e: Event) => {
        e.stopPropagation();
        this.value = (e.target as HTMLElement & { value: string }).value;
        emit(this, 'change');
      }}
      >${this.countries.map(
        (c) =>
          html`<px-option value=${c.code} leading=${FLAG_IMAGES[c.code] ?? ''}
            >${c.name}</px-option
          >`,
      )}</px-select
    >`;
  }
}

define('px-country-select', PxCountrySelect);

declare global {
  interface HTMLElementTagNameMap {
    'px-country-select': PxCountrySelect;
  }
}
