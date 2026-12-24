# @pixxels/react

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
