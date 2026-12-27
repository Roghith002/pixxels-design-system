# @pixxels/web

Pixxels components as web components. Use the same buttons, fields and alerts in plain HTML, Vue, Angular, or anything else that runs in a browser.

Status: beta. Thirty-six components: Button, Text field, Text area, Search field, Number stepper, Select and Multi select, Radio, Checkbox, Toggle, Chip, Chip input, Badge, Alert, Tabs, Breadcrumbs, Sidebar, Table with Toolbar and Pagination, Carousel banner, Tooltip, Toast, Drawer, Button dropdown, Date picker and Date field, File upload, Country select, Phone input, Avatar (with Labelled avatar and Avatar group), Indicator badge, Chip dropdown, Checkbox dropdown, Advanced search, Column visibility, Nested select, Overlay and Table image. The Date picker picks one date; picking a range is React only for now.

## Install

```bash
npm install @pixxels/web
```

## Use

```js
import '@pixxels/web';
import '@pixxels/web/styles.css';
import '@pixxels/web/font.css';
```

```html
<px-button variant="filled">Save</px-button>
<px-text-field label="Email" type="email" required></px-text-field>
<px-checkbox>Accept terms</px-checkbox>
<px-select label="Fruit">
  <px-option value="a">Apple</px-option>
  <px-option value="p">Pear</px-option>
</px-select>
<px-radio-group label="Plan" value="free">
  <px-radio value="free">Free</px-radio>
  <px-radio value="pro">Pro</px-radio>
</px-radio-group>
<px-tabs value="a">
  <px-tab value="a">Overview</px-tab>
  <px-tab value="b">Activity</px-tab>
  <px-tab-panel value="a">First</px-tab-panel>
  <px-tab-panel value="b">Second</px-tab-panel>
</px-tabs>
<px-tooltip content="Save your work"><px-button>Save</px-button></px-tooltip>
<px-date-field label="Start date" value="2025-03-05"></px-date-field>
<px-phone-input country="IN"></px-phone-input>
<px-drawer heading="Filters" open>Content</px-drawer>
```

Toasts are shown from code:

```js
import { showToast } from '@pixxels/web';
showToast({ message: 'Saved', status: 'success' });
```

No build step? Load one file instead:

```html
<link rel="stylesheet" href="node_modules/@pixxels/web/dist/styles.css" />
<script type="module" src="node_modules/@pixxels/web/dist/standalone/pixxels-web.js"></script>
```

## Vue

```ts
import vue from '@vitejs/plugin-vue';
import { isPixxelsElement } from '@pixxels/web/vue';

export default {
  plugins: [vue({ template: { compilerOptions: { isCustomElement: isPixxelsElement } } })],
};
```

## Angular

Add `CUSTOM_ELEMENTS_SCHEMA` to the component (or module) that uses the tags, and import `@pixxels/web` once in `main.ts`.

Full guide: the Pixxels docs, Get started, Vue, Angular and web components.

See LICENSE.

## Tables and breadcrumbs

`px-table`, `px-breadcrumbs` and the tab labels take lists, so set them from JavaScript:

```js
const table = document.querySelector('px-table');
table.columns = [{ key: 'name', header: 'Name', sortable: true }];
table.rows = [{ id: '1', name: 'Ada' }];
table.addEventListener('sort-change', (e) => console.log(e.detail));

document.querySelector('px-breadcrumbs').items = [{ label: 'Home', href: '/' }, { label: 'Now' }];
```
