# @pixxels/react

## 0.4.0

### Patch Changes

- a5fa6a3: Drawer and File upload headings now use the Title Large Emphasized style (20/26, semibold) so they match Figma. Number stepper is now 164px wide, the same as Figma.
- 62d9b4e: New Caption (12/16) and Overline (10/15) text styles for the smallest regular text. Tooltip description and the small Labelled avatar email line now use Caption.

  The count number on the Small button is now 20px wide with 10/15 text, as in Figma. The web Button now has this Small count too.

- Updated dependencies [62d9b4e]
  - @pixxels/tokens@0.4.0
  - @pixxels/icons@0.4.0

## 0.3.0

### Minor Changes

- 9a909d5: Closer match to the Figma file, with accessible colours.

  - Button: Medium and Small sizes now have Figma's padding. Small icons are 16px.
  - Alert and Toast: soft shadow, status-coloured action buttons, grey close icon.
  - Chip: purple text, black when it has a remove icon.
  - Text field, Text area and Select: 48px field box (72px with label), 10px side padding, new disabled look, Select menu rows with dividers.
  - Drawer and Overlay: 2px background blur. Drawer uses the 2XL shadow.
  - Tooltip: soft shadow and 16px line height.
  - Badge: each status shows its own icon (pass `icon={false}` to hide it).
  - Sidebar: item padding and a darker hover colour that keeps AA contrast.
  - Table: Figma's cell padding. Date picker: 332px wide.
  - Labelled avatar: name and email sizes follow the avatar size.
  - Checkbox and Radio borders are darker so they pass 3:1 contrast.

  Sizes now follow the 2/4/8 rule: Tabs Large 56, Tooltip 32, Alert 88, Toast 56, Table 40/56, Breadcrumbs 24/32, Labelled Avatar Small 32, Text Area 160. Input borders use the new `outline-strong` token (3.4:1 on white).

### Patch Changes

- 91cea9e: New tokens for border width (none, default, strong, focus ring), control sizes (small, medium, large), icon sizes (extra small to extra large) and space 28. Components now use them for focus rings, borders and sizes instead of plain numbers. Body text in Advanced search, Date picker, Number stepper and Pagination now uses the 14/20 body style, and Avatar initials use the type scale. Nothing changes visually.
- Updated dependencies [9a909d5]
- Updated dependencies [91cea9e]
  - @pixxels/tokens@0.3.0
  - @pixxels/icons@0.3.0

## 0.2.0

### Minor Changes

- 010266e: Add CountrySelect, PhoneInput, ColumnVisibility and TableImage, with real flag pictures. Select gains `placement` ("down" or "up") and `defaultOpen`, and opens the groups that hold the chosen value. ChipDropdown and CheckboxDropdown gain `defaultOpen`. SidebarMenuItem now shows a selected state and passes extra button props through.
- 2d5295e: File upload now matches the Figma design. The drop area has a dashed border and a new picture, the button says "Browse files" by default, and each file shows a progress bar and a close icon. A new `dragging` option shows the drag over look without dragging a file.

### Patch Changes

- 3baacaa: Badge text now uses the darker "on container" colours so every status passes WCAG AA contrast. All packages now ship the Pixxels Licence Agreement version 1.0.
- 2df2ff1: Icons now match the Figma file. Alert and Toast use WarningCircle for warning, Warning for error and Diamond for neutral. Badge icons use the regular weight. DatePicker uses the Calendar icon and FileUpload uses the File icon. You can swap icons with the new `icon` and `closeIcon` props on Alert and Toast, `iconWeight` on Badge and `icon` on DatePicker.
- b7c69c3: Tabs no longer show the keyboard focus ring when you click a tab with the mouse. The ring still appears when you move between tabs with the arrow keys.
- Updated dependencies [3baacaa]
  - @pixxels/tokens@0.2.0
  - @pixxels/icons@0.2.0
