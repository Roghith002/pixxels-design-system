# Phase 4, Wave 4: data and pickers (draft, read from Figma)

Status: approved. Wave 4a (Dropdown, Advanced Search, Date Picker) is built and green; Wave 4b (Table, Carousel Banner) is built and green. Source: Figma file `veNPKQxgwuV2yhE2HD5QC8`, component pages.

## Dropdown (six kinds)

All dropdowns open a white list box under the field (radius 4, 1px border). Each option is 48px high (14 Regular, padding 14 / 10). The highlighted option has a light Primary tint.

- Single Select: label, field 48px (placeholder in grey, value in dark text), caret that flips up when open. States: Default, Open, Selected, Error, Error Selected, Disabled, Disabled Selected.
- Multi Select: same field, but picked values show as Chips inside the field. Each option has a checkbox on the left.
- Nested: options have a caret on the right that opens a sub list. Comes as Single Select or Multi Select.
- Country: options and the field show a flag next to the name.
- Button Dropdown: a Primary button with a caret that opens a menu. Sizes Large (48), Medium, Small.
- Chip Dropdown: a Chip with a caret that opens a small menu (options 40px high).
- Checkbox Dropdown (used in table headers): a checkbox plus a small caret that opens a menu ("select all", and so on).

## Advanced Search

- A 48px bar split in two: a category picker on the left (opens a small menu), a thin divider, the text box, and a Primary search button on the right.
- States: Default, Hover, Focused, Filter (menu open), Filter Selected, Typing, Typed, Disabled.

## Date Picker

- Date Picker Field: a Text Field with a calendar icon and the placeholder `DD/MM/YYYY`. States: Default, Typing, Typed, Calendar open, Error, Disabled.
- Calendar panel (332 wide, radius 4): header with the month and year (20) and previous/next buttons, a 7-column grid of days (cells 44 x 32), footer with Close, and two text buttons.
- Types: Default (one day), Range (start, middle, end), Range Filter (adds a list of quick ranges on the left, Horizontal), Year picker and Month picker.
- Day cell states: Default, Hover, Pressed, Focused, Disabled. Types: Default, Current (today), Selected (Primary fill, white text), Midrange (Primary Container fill, dark Primary text).

## Table

- A white card (radius 12) with: heading (20), toolbar, column header row (40px), rows (56px, or 80px with an image) and pagination (64px).
- Toolbar: "24 results available" on the left; search field, column visibility button, filter button, export button on the right. When rows are selected it turns into "05 results selected" with bulk action buttons.
- Column header: grey 16 label, optional sort arrows (up/down).
- Row: checkbox, then any cells (avatar and name, text, image, badge, date). States: Default, Hover, Selected (Primary Container fill), New Entries.
- Pagination: "Show [10] entries" and Previous, page numbers (current in Primary), Next.
- Scrollbar: a thin 6px bar at 20% dark on the right side.

## Carousel Banner

- A 712 x 900 banner showing one image at a time out of five. Below it a row of progress bars: the current one is long (260 x 8, solid white), the others short (88 x 8, 50% white). Rounded ends.

## Choices made while building Wave 4a (please check against Figma)

- Select and Multi Select can be typed into: the list narrows to options whose label contains the text (a nested option stays if a sub option matches), and "No results found" shows when nothing matches. Enter picks the highlighted option; in Multi Select, Backspace on empty text removes the last chip.
- A nested option opens its sub options below it inside the same list, with a caret on the right.
- Country Dropdown is a normal Select where each option has a `leading` picture (the flag). Flags themselves are not part of the library.
- The Date Picker footer buttons are called Close, Clear and OK. Figma only shows their sizes, so these names are a guess.
- Quick ranges (Range Filter) are passed in with `presets`, because Figma shows no fixed list. `presetsPlacement` is `start` (left) or `top`.
- The calendar starts the week on Sunday and uses English month names, as in Figma. Days from the neighbouring months are shown in grey and can be chosen.
- The Date Picker Field opens the calendar from its icon button and closes after a day is chosen.

## Choices made while building Wave 4b (please check against Figma)

- The Table shows the columns and rows you give it. Sorting, paging and searching stay in your app: the table only tells you what was clicked. Sort cycles ascending, descending, off.
- Table, `TableToolbar` and `Pagination` are separate pieces that you put together, so you can leave out any of them.
- Select-all in the header is a checkbox with a small menu ("Select all", "Clear selection"). It only affects the rows currently shown.
- Rows have a hover tint, a selected tint (Primary Container) and an optional `highlightedIds` tint for new entries. The new-entries tint uses the Success Container colour, which is a guess because Figma was not checked for this.
- The selected count reads "1 result selected" or "5 results selected" (Figma shows "05"; the leading zero is dropped).
- The Carousel Banner takes any content per banner, usually an image. It changes every 5 seconds, stops while the pointer or keyboard focus is on it, and does not auto-play if the person's system asks for reduced motion. The bars jump to a banner when clicked.
- A small pause/play button sits in the top corner (added on request, for accessibility). Figma now has the same button: a "Carousel Pause Button" component (Playing and Paused states, 32 px circle, 16 px from the top and right edge) placed in every Carousel Banner variant, with a "Show Pause Button" switch that matches `hidePauseButton`.
- Figma's 712 x 900 size is not fixed in the code: the banner fills the width you give it.
