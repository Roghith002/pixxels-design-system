import { css, html, type TemplateResult } from 'lit';

/** The label, bordered box and supporting text that every text-like Pixxels field shares. */
export const fieldStyles = css`
  :host {
    display: block;
    width: 100%;
  }
  .root {
    display: flex;
    flex-direction: column;
    gap: var(--px-space-4);
    width: 100%;
    font-family: var(--px-font-family);
  }
  .label {
    font-size: var(--px-text-body-md-size);
    line-height: var(--px-text-body-md-line-height);
    font-weight: var(--px-font-weight-medium);
    color: var(--px-color-on-surface);
  }
  .required {
    margin-inline-start: 1px;
  }
  .supporting {
    margin: 0;
    font-size: var(--px-text-body-sm-size);
    line-height: var(--px-text-body-sm-line-height);
    color: var(--px-color-on-surface-variant);
  }
  .error .supporting {
    color: var(--px-color-error);
  }
  /* 48px tall: the 1px border is inside the box, as in Figma (12 + 24 + 12). */
  .box {
    display: flex;
    align-items: center;
    gap: var(--px-space-10);
    width: 100%;
    min-height: 48px;
    box-sizing: border-box;
    padding: calc(var(--px-space-12) - var(--px-border-width-default))
      calc(var(--px-space-10) - var(--px-border-width-default));
    background: var(--px-color-surface-container-lowest);
    border: var(--px-border-width-default) solid var(--px-color-outline-strong);
    border-radius: var(--px-radius-xs);
    transition:
      box-shadow 120ms ease,
      border-color 120ms ease;
  }
  .box:focus-within {
    border-color: var(--px-color-primary);
    box-shadow: var(
      --px-input-ring,
      0 0 0 var(--px-border-width-focus-ring) var(--px-color-primary-a40)
    );
  }
  .error .box {
    background: var(--px-color-error-container);
    border-color: var(--px-color-error);
  }
  .error .box:focus-within {
    box-shadow: var(
      --px-input-ring,
      0 0 0 var(--px-border-width-focus-ring) var(--px-color-error-a40)
    );
  }
  .disabled .box {
    cursor: not-allowed;
    background-image: linear-gradient(var(--px-color-black-a4), var(--px-color-black-a4));
  }
  .disabled .box > * {
    opacity: 0.6;
  }
  .input {
    flex: 1;
    min-width: 0;
    padding: 0;
    margin: 0;
    border: 0;
    outline: none;
    background: transparent;
    font: inherit;
    font-size: var(--px-text-body-md-size);
    line-height: var(--px-text-body-md-line-height);
    color: var(--px-color-on-surface);
  }
  .input::placeholder {
    color: var(--px-color-on-surface-variant);
    opacity: 1;
  }
  .input:disabled {
    cursor: not-allowed;
  }
  .icon {
    display: inline-flex;
    flex-shrink: 0;
    color: var(--px-color-on-surface-variant);
  }
`;

export function fieldLabel(id: string, label?: string, required?: boolean): TemplateResult | '' {
  return label
    ? html`<div>
        <label for=${id} class="label"
          >${label}${required ? html`<span class="required" aria-hidden="true">*</span>` : ''}</label
        >
      </div>`
    : '';
}

export function fieldSupporting(id: string, text?: string): TemplateResult | '' {
  return text ? html`<p id="${id}-supporting" class="supporting">${text}</p>` : '';
}
