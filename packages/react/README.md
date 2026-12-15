# @pixxels/react

The Pixxels React component library: typed React components styled with the Pixxels design tokens. Requires React 18 or newer.

> Not on npm yet. Until the first release, use it from the repository (see [Develop](#develop)). The install line below works once it is published.

## Install

```sh
npm install @pixxels/react
```

## Use

```tsx
import '@pixxels/react/styles.css'; // once, at the top of your app: tokens, text styles and the Nunito Sans font
import { Button } from '@pixxels/react';

export function Example() {
  return <Button>Save</Button>;
}
```

`styles.css` already includes the tokens and the Nunito Sans font, so nothing else needs to be loaded. ### Next.js (App Router)

The components use React state, so they must run in the browser. Re-export them from one client file and import from that file:

```ts
// components/ui.ts
'use client';
export * from '@pixxels/react';
```

## What is inside

Button, IconButton, Badge, Avatar, Chip, Alert, Overlay, TextField, TextArea, ChipInput, Checkbox, Radio, Toggle, SearchField, FileUpload, Tabs, Breadcrumbs, Sidebar, NumberStepper, Tooltip, Toast, Drawer, Select, MultiSelect, the dropdowns, AdvancedSearch, DatePicker, DateRangePicker, Table, Pagination and CarouselBanner. Every component and its props are typed.

Open Storybook (below) to see each one with its variants and states.

## Develop

```sh
pnpm --filter @pixxels/react storybook   # live component workshop on http://localhost:6006
pnpm --filter @pixxels/react test
```

Components are plain React + CSS Modules that read the `--px-*` CSS variables from `@pixxels/tokens`.
