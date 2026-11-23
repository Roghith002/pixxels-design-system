# @pixxels/tokens

The design tokens of the Pixxels Design System: colour, typography, spacing, corner radius, elevation and grids. They are generated from `src/tokens.json`, which mirrors the Figma file variable for variable.

## Use in CSS

```css
@import '@pixxels/tokens/tokens.css';
@import '@pixxels/tokens/utilities.css';

.card {
  background: var(--px-color-surface-container-lowest);
  border-radius: var(--px-radius-md);
  box-shadow: var(--px-shadow-down-sm);
  padding: var(--px-space-16);
}
```

Text styles are ready-made classes: `px-text-body-md`, `px-text-heading-lg`, and so on. Add `-emphasized` (for example `px-text-body-md-emphasized`) for the heavier weight.

## Use in JavaScript or TypeScript

```ts
import { tokens, cssVars } from '@pixxels/tokens';

tokens.semantic.color.primary; // "#7a3eed" (resolved value)
cssVars.semantic.color.primary; // "var(--px-color-primary)"
```

## Naming

The CSS variable name is the token path without the `primitive` or `semantic` tier, joined with `-` and prefixed with `px`: `primitive.color.primary.500` becomes `--px-color-primary-500`.

## Build and test

```sh
pnpm --filter @pixxels/tokens build   # writes dist/ and preview/index.html
pnpm --filter @pixxels/tokens test    # builds, then runs the checks
```

Open `preview/index.html` (double-click it) to see every token drawn with its real CSS variable.

## Editing tokens

Change `src/tokens.json` only when the Figma variable changes too, then rebuild. The `$extensions.pixxels.figma` field of each token records its Figma variable name.
