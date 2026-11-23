# @pixxels/react

The Pixxels React component library. This release holds the foundations only (shared helpers, base styles, font); components arrive in Phase 4.

```tsx
import '@pixxels/react/styles.css'; // once, at the top of your app: tokens, text styles and the Nunito Sans font
import { VisuallyHidden } from '@pixxels/react';
```

`styles.css` already includes the Nunito Sans font, so nothing else needs to be loaded.

## Develop

```sh
pnpm --filter @pixxels/react storybook   # live component workshop on http://localhost:6006
pnpm --filter @pixxels/react test
```

Components are plain React + CSS Modules that read the `--px-*` CSS variables from `@pixxels/tokens`.
