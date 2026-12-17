import { describe, it, expect } from 'vitest';
import '../src/index';

async function make(html: string) {
  const host = document.createElement('div');
  host.innerHTML = html;
  document.body.append(host);
  const el = host.firstElementChild as HTMLElement & Record<string, any>;
  await el.updateComplete;
  return el;
}

describe('registration', () => {
  it('registers all six elements', () => {
    for (const tag of [
      'px-button',
      'px-text-field',
      'px-checkbox',
      'px-toggle',
      'px-badge',
      'px-alert',
    ]) {
      expect(customElements.get(tag)).toBeTruthy();
    }
  });
});

describe('px-checkbox', () => {
  it('toggles and fires change', async () => {
    const el = await make('<px-checkbox>Accept</px-checkbox>');
    let got: boolean | null = null;
    el.addEventListener('change', () => (got = el.checked));
    el.shadowRoot!.querySelector('input')!.click();
    await el.updateComplete;
    expect(el.checked).toBe(true);
    expect(got).toBe(true);
  });
  it('does not toggle when disabled', async () => {
    const el = await make('<px-checkbox disabled>Accept</px-checkbox>');
    el.shadowRoot!.querySelector('input')!.click();
    await el.updateComplete;
    expect(el.checked).toBeFalsy();
  });
});

describe('px-toggle', () => {
  it('uses the switch role and flips', async () => {
    const el = await make('<px-toggle></px-toggle>');
    const input = el.shadowRoot!.querySelector('input')!;
    expect(input.getAttribute('role')).toBe('switch');
    input.click();
    await el.updateComplete;
    expect(el.checked).toBe(true);
  });
});

describe('px-text-field', () => {
  it('reports typed values', async () => {
    const el = await make('<px-text-field label="Name"></px-text-field>');
    const input = el.shadowRoot!.querySelector('input')!;
    input.value = 'Ana';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    expect(el.value).toBe('Ana');
  });
});

describe('px-alert', () => {
  it('fires px-close when dismissed', async () => {
    const el = await make('<px-alert status="error" heading="Oops" dismissible>Text</px-alert>');
    let closed = false;
    el.addEventListener('px-close', () => (closed = true));
    el.shadowRoot!.querySelector('button')!.click();
    expect(closed).toBe(true);
  });
});

describe('px-button', () => {
  it('reflects disabled on the inner button', async () => {
    const el = await make('<px-button disabled>Save</px-button>');
    expect(el.shadowRoot!.querySelector('button')!.disabled).toBe(true);
  });
});
