import { describe, it, expect } from 'vitest';
import '../src/index';
import { showToast, fromIso } from '../src/index';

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

describe('batch 1 elements', () => {
  it('registers them', () => {
    for (const tag of [
      'px-text-area',
      'px-search-field',
      'px-number-stepper',
      'px-chip',
      'px-chip-input',
      'px-radio',
      'px-radio-group',
      'px-select',
      'px-option',
    ]) {
      expect(customElements.get(tag)).toBeTruthy();
    }
  });

  it('px-text-area keeps its value', async () => {
    const el = await make('<px-text-area label="Notes" value="hi"></px-text-area>');
    const ta = el.shadowRoot!.querySelector('textarea')!;
    expect(ta.value).toBe('hi');
    ta.value = 'hello';
    ta.dispatchEvent(new Event('input'));
    expect(el.value).toBe('hello');
  });

  it('px-search-field clears and fires search', async () => {
    const el = await make('<px-search-field value="abc"></px-search-field>');
    let searched = '';
    el.addEventListener('search', (e) => (searched = (e as CustomEvent).detail));
    el.shadowRoot!.querySelector('input')!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Enter' }),
    );
    expect(searched).toBe('abc');
    (el.shadowRoot!.querySelector('.clear') as HTMLButtonElement).click();
    await el.updateComplete;
    expect(el.value).toBe('');
  });

  it('px-number-stepper steps within its limits', async () => {
    const el = await make('<px-number-stepper min="0" max="2" value="1"></px-number-stepper>');
    const [minus, plus] = el.shadowRoot!.querySelectorAll<HTMLButtonElement>('button');
    plus!.click();
    await el.updateComplete;
    expect(el.value).toBe(2);
    expect(plus!.disabled).toBe(true);
    minus!.click();
    minus!.click();
    await el.updateComplete;
    expect(el.value).toBe(0);
  });

  it('px-chip fires remove', async () => {
    const el = await make('<px-chip removable>Tag</px-chip>');
    let n = 0;
    el.addEventListener('remove', () => n++);
    (el.shadowRoot!.querySelector('.close') as HTMLButtonElement).click();
    expect(n).toBe(1);
  });

  it('px-chip-input adds with Enter and removes with Backspace', async () => {
    const el = await make('<px-chip-input></px-chip-input>');
    const input = el.shadowRoot!.querySelector('input')!;
    input.value = 'one';
    input.dispatchEvent(new Event('input'));
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', cancelable: true }));
    await el.updateComplete;
    expect(el.value).toEqual(['one']);
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Backspace' }));
    await el.updateComplete;
    expect(el.value).toEqual([]);
  });

  it('px-radio-group selects one and moves with arrow keys', async () => {
    const el = await make(
      '<px-radio-group label="Plan" value="a"><px-radio value="a">A</px-radio><px-radio value="b">B</px-radio></px-radio-group>',
    );
    await el.updateComplete;
    const [a, b] = [...el.querySelectorAll('px-radio')] as any[];
    expect(a.checked).toBe(true);
    expect(b.checked).toBe(false);
    a.shadowRoot!.querySelector('input')!.focus();
    el.shadowRoot!.querySelector('.items')!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }),
    );
    expect(el.value).toBe('b');
  });

  it('px-select opens, picks and closes', async () => {
    const el = await make(
      '<px-select label="Fruit"><px-option value="a">Apple</px-option><px-option value="p">Pear</px-option></px-select>',
    );
    await el.updateComplete;
    (el.shadowRoot!.querySelector('.box') as HTMLElement).click();
    await el.updateComplete;
    const options = el.shadowRoot!.querySelectorAll<HTMLElement>('[role=option]');
    expect(options.length).toBe(2);
    options[1]!.click();
    await el.updateComplete;
    expect(el.value).toBe('p');
    expect(el.shadowRoot!.querySelector('[role=listbox]')).toBeNull();
  });

  it('px-select with multiple keeps several picks', async () => {
    const el = await make(
      '<px-select multiple><px-option value="a">Apple</px-option><px-option value="p">Pear</px-option></px-select>',
    );
    await el.updateComplete;
    (el.shadowRoot!.querySelector('.box') as HTMLElement).click();
    await el.updateComplete;
    for (const o of el.shadowRoot!.querySelectorAll<HTMLElement>('[role=option]')) o.click();
    await el.updateComplete;
    expect(el.value).toEqual(['a', 'p']);
  });
});

describe('batch 2 elements', () => {
  it('registers them', () => {
    for (const tag of [
      'px-tabs',
      'px-tab',
      'px-tab-panel',
      'px-breadcrumbs',
      'px-sidebar',
      'px-sidebar-toggle',
      'px-sidebar-item',
      'px-sidebar-menu-item',
      'px-sidebar-sub-menu',
      'px-sidebar-sub-item',
      'px-table',
      'px-table-toolbar',
      'px-pagination',
      'px-carousel-banner',
    ]) {
      expect(customElements.get(tag)).toBeTruthy();
    }
  });

  it('px-tabs selects the first tab and switches panels', async () => {
    const el = await make(
      '<px-tabs><px-tab value="a">A</px-tab><px-tab value="b">B</px-tab><px-tab-panel value="a">One</px-tab-panel><px-tab-panel value="b">Two</px-tab-panel></px-tabs>',
    );
    await el.updateComplete;
    const [a, b] = [...el.querySelectorAll('px-tab')] as any[];
    const [pa, pb] = [...el.querySelectorAll('px-tab-panel')] as any[];
    expect(el.value).toBe('a');
    expect(pa.hidden).toBe(false);
    expect(pb.hidden).toBe(true);
    let changed = '';
    el.addEventListener('change', () => (changed = el.value));
    b.shadowRoot.querySelector('button').click();
    await el.updateComplete;
    expect(changed).toBe('b');
    expect(b.selected).toBe(true);
    expect(pa.hidden).toBe(true);
    expect(a.selected).toBe(false);
  });

  it('px-tabs moves with arrow keys', async () => {
    const el = await make(
      '<px-tabs><px-tab value="a">A</px-tab><px-tab value="b">B</px-tab></px-tabs>',
    );
    await el.updateComplete;
    const a = el.querySelector('px-tab') as any;
    a.focus();
    el.shadowRoot!.querySelector('.list')!.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true, cancelable: true }),
    );
    expect(el.value).toBe('b');
  });

  it('px-breadcrumbs folds the middle and unfolds', async () => {
    const el = await make('<px-breadcrumbs max-items="3"></px-breadcrumbs>');
    el.items = [
      { label: 'Home', href: '/' },
      { label: 'A', href: '/a' },
      { label: 'B', href: '/b' },
      { label: 'C', href: '/c' },
      { label: 'Now' },
    ];
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll('li').length).toBe(4);
    (el.shadowRoot!.querySelector('.more') as HTMLButtonElement).click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll('li').length).toBe(5);
    expect(el.shadowRoot!.querySelector('[aria-current=page]')!.textContent).toContain('Now');
  });

  it('px-sidebar tells its items whether it is open', async () => {
    const el = await make(
      '<px-sidebar><px-sidebar-item label="Home"></px-sidebar-item></px-sidebar>',
    );
    await el.updateComplete;
    const item = el.querySelector('px-sidebar-item') as any;
    expect(item.open).toBe(true);
    el.open = false;
    await el.updateComplete;
    expect(item.open).toBe(false);
  });

  it('px-table sorts, selects and shows rows', async () => {
    const el = await make('<px-table selectable></px-table>');
    el.columns = [
      { key: 'name', header: 'Name', sortable: true },
      { key: 'age', header: 'Age' },
    ];
    el.rows = [
      { id: '1', name: 'Ada', age: 36 },
      { id: '2', name: 'Alan', age: 41 },
    ];
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll('tbody tr').length).toBe(2);
    let sort: any = 'none';
    el.addEventListener('sort-change', (e: any) => (sort = e.detail));
    (el.shadowRoot!.querySelector('.sort') as HTMLButtonElement).click();
    expect(sort).toEqual({ key: 'name', direction: 'asc' });
    let ids: string[] = [];
    el.addEventListener('selection-change', (e: any) => (ids = e.detail));
    (el.shadowRoot!.querySelectorAll('tbody input')[1] as HTMLInputElement).click();
    expect(ids).toEqual(['2']);
  });

  it('px-table-toolbar shows the selected count', async () => {
    const el = await make(
      '<px-table-toolbar results-text="2 results" selected-count="3"></px-table-toolbar>',
    );
    expect(el.shadowRoot!.textContent).toContain('3 results selected');
  });

  it('px-pagination changes page and disables the ends', async () => {
    const el = await make('<px-pagination page="1" page-count="3"></px-pagination>');
    const prev = el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.pageButton')[0]!;
    expect(prev.disabled).toBe(true);
    let got = 0;
    el.addEventListener('page-change', (e: any) => (got = e.detail));
    (el.shadowRoot!.querySelector('[aria-label="Page 3"]') as HTMLButtonElement).click();
    expect(got).toBe(3);
  });

  it('px-carousel-banner jumps with its bars', async () => {
    const el = await make(
      '<px-carousel-banner autoplay="false"><div>1</div><div>2</div></px-carousel-banner>',
    );
    el.autoplay = false;
    await new Promise((r) => setTimeout(r, 0));
    await el.updateComplete;
    const bars = el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.bar');
    expect(bars.length).toBe(2);
    bars[1]!.click();
    await el.updateComplete;
    expect(el.index).toBe(1);
    expect(el.children[0]!.getAttribute('aria-hidden')).toBe('true');
  });
});

describe('batch 3', () => {
  it('px-tooltip shows on focus and hides with Escape', async () => {
    const el = await make('<px-tooltip content="Save" delay="0"><button>Go</button></px-tooltip>');
    el.dispatchEvent(new Event('focusin'));
    await new Promise((r) => setTimeout(r, 5));
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[role="tooltip"]')).toBeTruthy();
    el.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }));
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[role="tooltip"]')).toBeFalsy();
    expect(el.getAttribute('aria-description')).toBe('Save');
  });

  it('px-toast closes with its icon and can be kept', async () => {
    const el = await make('<px-toast status="success" closable>Saved</px-toast>');
    el.addEventListener('close', (e: Event) => e.preventDefault(), { once: true });
    el.shadowRoot!.querySelector<HTMLButtonElement>('.close')!.click();
    expect(el.isConnected).toBe(true);
    el.shadowRoot!.querySelector<HTMLButtonElement>('.close')!.click();
    expect(el.isConnected).toBe(false);
  });

  it('showToast adds a toast to the page', () => {
    const t = showToast({ message: 'Hello', duration: 0 });
    expect(t.parentElement?.localName).toBe('px-toast-region');
    expect(t.textContent).toBe('Hello');
    t.dismiss();
  });

  it('px-drawer opens, labels itself and closes with Escape', async () => {
    const el = await make('<px-drawer open heading="Filters"><p>Body</p></px-drawer>');
    const panel = el.shadowRoot!.querySelector('[role="dialog"]')!;
    expect(panel.getAttribute('aria-modal')).toBe('true');
    expect(el.shadowRoot!.querySelector('.title')!.textContent).toBe('Filters');
    panel.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, composed: true }),
    );
    await el.updateComplete;
    expect(el.open).toBe(false);
    expect(el.shadowRoot!.querySelector('[role="dialog"]')).toBeFalsy();
  });

  it('px-button-dropdown opens, selects and closes', async () => {
    const el = await make(
      `<px-button-dropdown items='[{"value":"a","label":"Alpha"},{"value":"b","label":"Beta"}]'>Actions</px-button-dropdown>`,
    );
    el.shadowRoot!.querySelector<HTMLElement>('px-button')!.click();
    await el.updateComplete;
    const items = el.shadowRoot!.querySelectorAll<HTMLButtonElement>('[role="menuitem"]');
    expect(items.length).toBe(2);
    let got = '';
    el.addEventListener('select', (e: any) => (got = e.detail.value));
    items[1]!.click();
    await el.updateComplete;
    expect(got).toBe('b');
    expect(el.shadowRoot!.querySelector('[role="menu"]')).toBeFalsy();
  });

  it('px-date-picker picks a date and changes month', async () => {
    const el = await make('<px-date-picker value="2025-03-05"></px-date-picker>');
    expect(el.shadowRoot!.querySelector('.title')!.textContent).toContain('March 2025');
    el.shadowRoot!.querySelector<HTMLButtonElement>('[aria-label="Next month"]')!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.title')!.textContent).toContain('April 2025');
    let changed = 0;
    el.addEventListener('change', () => changed++);
    el.shadowRoot!.querySelector<HTMLButtonElement>('[aria-label="10 April 2025"]')!.click();
    await el.updateComplete;
    expect(el.value).toBe('2025-04-10');
    expect(changed).toBe(1);
    expect(fromIso('2025-02-31')).toBe(null);
  });

  it('px-date-field reads typed dates and shows the picked one', async () => {
    const el = await make('<px-date-field label="Start"></px-date-field>');
    const input = el.shadowRoot!.querySelector('input')!;
    input.value = '05/03/2025';
    input.dispatchEvent(new Event('input'));
    await el.updateComplete;
    expect(el.value).toBe('2025-03-05');
    input.value = '31/02/2025';
    input.dispatchEvent(new Event('input'));
    await el.updateComplete;
    expect(el.value).toBe('2025-03-05');
  });

  it('px-file-upload reports files and removals', async () => {
    const el = await make('<px-file-upload multiple></px-file-upload>');
    el.files = [{ id: '1', name: 'a.pdf', sizeLabel: '1 MB', status: 'uploaded' }];
    await el.updateComplete;
    let removed = '';
    el.addEventListener('remove', (e: any) => (removed = e.detail.file.id));
    el.shadowRoot!.querySelector<HTMLButtonElement>('.remove')!.click();
    expect(removed).toBe('1');
    let n = 0;
    el.addEventListener('files-selected', (e: any) => (n = e.detail.files.length));
    const input = el.shadowRoot!.querySelector<HTMLInputElement>('.native')!;
    Object.defineProperty(input, 'files', { value: [new File(['x'], 'b.png')] });
    input.dispatchEvent(new Event('change'));
    expect(n).toBe(1);
  });

  it('px-country-select lists countries with flags', async () => {
    const el = await make('<px-country-select value="IN"></px-country-select>');
    const sel = el.shadowRoot!.querySelector('px-select') as HTMLElement & Record<string, any>;
    await sel.updateComplete;
    expect(sel.querySelectorAll('px-option').length).toBeGreaterThan(10);
    expect(sel.querySelector('px-option[value="IN"]')!.getAttribute('leading')).toContain(
      'data:image',
    );
  });

  it('px-phone-input changes country and keeps the number', async () => {
    const el = await make('<px-phone-input country="IN"></px-phone-input>');
    el.shadowRoot!.querySelector<HTMLButtonElement>('.code')!.click();
    await el.updateComplete;
    const opts = el.shadowRoot!.querySelectorAll<HTMLElement>('[role="option"]');
    let got = '';
    el.addEventListener('country-change', () => (got = el.country));
    [...opts].find((o) => o.textContent!.includes('Japan'))!.click();
    await el.updateComplete;
    expect(got).toBe('JP');
    expect(el.shadowRoot!.querySelector('.code')!.textContent).toContain('+81');
  });
});

describe('batch 4', () => {
  it('px-select opens nested options with their caret', async () => {
    const el = await make(
      '<px-select label="Area"><px-option value="design">Design<px-option value="ux">UX</px-option></px-option><px-option value="ship">Ship</px-option></px-select>',
    );
    await new Promise((r) => setTimeout(r, 0));
    el.shadowRoot!.querySelector<HTMLElement>('.box')!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll('[role="option"]').length).toBe(2);
    expect(el.shadowRoot!.querySelector('[role="option"]')!.textContent).toContain('Design');
    el.shadowRoot!.querySelector<HTMLButtonElement>('.fold')!.click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll('[role="option"]').length).toBe(3);
    (el.shadowRoot!.querySelectorAll('[role="option"]')[1] as HTMLElement).click();
    await el.updateComplete;
    expect(el.value).toBe('ux');
  });

  it('px-chip-dropdown shows the chosen label', async () => {
    const el = await make(
      `<px-chip-dropdown items='[{"value":"a","label":"Alpha"},{"value":"b","label":"Beta"}]'>Status</px-chip-dropdown>`,
    );
    el.shadowRoot!.querySelector<HTMLButtonElement>('.chip')!.click();
    await el.updateComplete;
    let got = '';
    el.addEventListener('change', () => (got = el.value));
    el.shadowRoot!.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')[1]!.click();
    await el.updateComplete;
    expect(got).toBe('b');
    expect(el.shadowRoot!.querySelector('.chip')!.textContent).toContain('Beta');
  });

  it('px-checkbox-dropdown toggles and reports menu picks', async () => {
    const el = await make(
      `<px-checkbox-dropdown items='[{"value":"all","label":"Select all"}]'></px-checkbox-dropdown>`,
    );
    let picked = '';
    el.addEventListener('select', (e: any) => (picked = e.detail.value));
    el.shadowRoot!.querySelector<HTMLButtonElement>('.mini')!.click();
    await el.updateComplete;
    el.shadowRoot!.querySelector<HTMLButtonElement>('[role="menuitem"]')!.click();
    expect(picked).toBe('all');
    const cb = el.shadowRoot!.querySelector('px-checkbox') as HTMLElement & Record<string, any>;
    await cb.updateComplete;
    cb.shadowRoot!.querySelector('input')!.click();
    await el.updateComplete;
    expect(el.checked).toBe(true);
  });

  it('px-advanced-search searches with the chosen category', async () => {
    const el = await make(
      `<px-advanced-search category="name" categories='[{"value":"name","label":"Name"},{"value":"mail","label":"Email"}]'></px-advanced-search>`,
    );
    el.shadowRoot!.querySelector<HTMLButtonElement>('.category')!.click();
    await el.updateComplete;
    el.shadowRoot!.querySelectorAll<HTMLButtonElement>('[role="menuitem"]')[1]!.click();
    await el.updateComplete;
    const input = el.shadowRoot!.querySelector('input')!;
    input.value = 'ada';
    input.dispatchEvent(new Event('input'));
    let got: any = null;
    el.addEventListener('search', (e: any) => (got = e.detail));
    el.shadowRoot!.querySelector<HTMLButtonElement>('.go')!.click();
    expect(got).toEqual({ value: 'ada', category: 'mail' });
  });

  it('px-column-visibility switches columns', async () => {
    const el = await make('<px-column-visibility open></px-column-visibility>');
    el.columns = [
      { id: 'a', label: 'Name' },
      { id: 'b', label: 'Role' },
    ];
    el.visible = ['a', 'b'];
    await el.updateComplete;
    let got: string[] = [];
    el.addEventListener('change', (e: any) => (got = e.detail.visible));
    el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.foot button')[0]!.click();
    expect(got).toEqual([]);
    el.shadowRoot!.querySelectorAll<HTMLButtonElement>('.foot button')[1]!.click();
    expect(got).toEqual(['a', 'b']);
  });

  it('px-avatar makes initials and px-indicator-badge shows a count', async () => {
    const a = await make('<px-avatar name="Ada Lovelace"></px-avatar>');
    expect(a.shadowRoot!.textContent).toContain('AL');
    const b = await make('<px-indicator-badge count="7"></px-indicator-badge>');
    expect(b.shadowRoot!.textContent).toContain('7');
    const t = await make('<px-table-image images="a.png,b.png"></px-table-image>');
    expect(t.shadowRoot!.textContent).toContain('+1');
  });
});
