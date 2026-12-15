# Pixxels Design System

A clean, scalable design system: design tokens, icons, React components and a documentation
site. Designed in Figma, built for desktop-first product interfaces.

> Status: version 0.1.0, the first release, is on npm. It is early, so expect changes.

## Install

```bash
npm install @pixxels/react @pixxels/tokens react react-dom
```

```tsx
import '@pixxels/react/styles.css'; // once, at the top of your app
import { Button } from '@pixxels/react';
```

Docs: https://roghith002.github.io/pixxels-design-system/docs/

## Packages

| Package               | Purpose                                                        | Status               |
| --------------------- | -------------------------------------------------------------- | -------------------- |
| `@pixxels/tokens`     | Colour, typography, spacing, radius, elevation and grid tokens | Published            |
| `@pixxels/icons`      | Icon component wrapping Phosphor Icons                         | Published            |
| `@pixxels/react`      | React components                                               | Published            |
| `@pixxels/docs` (app) | Documentation site                                             | Built (in this repo) |

## Principles

Clarity, consistency, scalability and efficiency.

## Roadmap

0. Scaffold and licence (this commit)
1. Token audit and cleanup
2. Token package
3. Component foundations
4. Components, in four waves
5. Documentation site
6. Quality and release

Dark mode and tablet/mobile scales are intentionally out of scope for now.

## Development

To work on the system itself. Requires Node 20+ and pnpm 9.

```bash
pnpm install
pnpm build
```

## Licence

Pixxels is **source-available**, not open source. You may use and modify it in your own
products. You may not resell or redistribute it. See [LICENSE](./LICENSE) (draft, pending
review) and [THIRD-PARTY-NOTICES.md](./THIRD-PARTY-NOTICES.md).

Created by Roghith JM.
