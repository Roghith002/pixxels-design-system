# @pixxels/web

## 0.4.0

### Patch Changes

- a5fa6a3: Drawer and File upload headings now use the Title Large Emphasized style (20/26, semibold) so they match Figma. Number stepper is now 164px wide, the same as Figma.
- 62d9b4e: New Caption (12/16) and Overline (10/15) text styles for the smallest regular text. Tooltip description and the small Labelled avatar email line now use Caption.

  The count number on the Small button is now 20px wide with 10/15 text, as in Figma. The web Button now has this Small count too.

- Updated dependencies [62d9b4e]
  - @pixxels/tokens@0.4.0

## 0.3.0

### Minor Changes

- e58a6e4: Eight more web components: Text area, Search field, Number stepper, Chip, Chip input, Radio and Radio group, and Select (with Multi select through the `multiple` attribute). They work in plain HTML, Vue and Angular.
- e58a6e4: Navigation and data components as web components: Tabs, Breadcrumbs, Sidebar (with toggle, menu item and sub menu), Table with Table toolbar and Pagination, and Carousel banner.
- e58a6e4: Overlays, feedback and pickers as web components: Tooltip, Toast (with a `showToast()` helper), Drawer, Button dropdown, Date picker and Date field, File upload, Country select and Phone input. Select options can now show a small picture before the text.
- e58a6e4: The rest of the components as web components: Avatar, Labelled avatar and Avatar group, Indicator badge, Chip dropdown, Checkbox dropdown, Advanced search, Column visibility, Overlay and Table image. Select now supports nested options, which open with a caret.

### Patch Changes

- 91cea9e: New tokens for border width (none, default, strong, focus ring), control sizes (small, medium, large), icon sizes (extra small to extra large) and space 28. Components now use them for focus rings, borders and sizes instead of plain numbers. Body text in Advanced search, Date picker, Number stepper and Pagination now uses the 14/20 body style, and Avatar initials use the type scale. Nothing changes visually.
- Updated dependencies [9a909d5]
- Updated dependencies [91cea9e]
  - @pixxels/tokens@0.3.0

## 0.2.0

### Patch Changes

- 2793bd0: First release of Pixxels web components. Use the same components in plain HTML, Vue, Angular or any other framework.
- Updated dependencies [3baacaa]
  - @pixxels/tokens@0.2.0
