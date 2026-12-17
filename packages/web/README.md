# @pixxels/web

Pixxels components as web components. Use the same buttons, fields and alerts in plain HTML, Vue, Angular, or anything else that runs in a browser.

Status: beta. Six components so far: Button, Text field, Checkbox, Toggle, Badge, Alert.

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
