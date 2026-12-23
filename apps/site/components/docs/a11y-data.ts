/** What each component does for keyboard and screen reader users. Plain text; `code` is shown in a code style. */
export type A11y = { keys: [string, string][]; notes: string[] };

const ENTER_SPACE: [string, string] = ['Enter or Space', 'Presses the control.'];
const TAB: [string, string] = ['Tab', 'Moves focus to the next control. Shift and Tab moves back.'];

export const A11Y: Record<string, A11y> = {
  'components/button': {
    keys: [TAB, ENTER_SPACE],
    notes: [
      'It is a real `button` element, so it is announced as a button and works with the keyboard without extra code.',
      'An icon button needs a `label`. That label is its accessible name, because there is no visible text.',
      'A disabled button cannot be reached by keyboard. If people need to know why an action is unavailable, say so in text nearby.',
      'The focus ring is a 4px halo in the focus-ring colour. Do not remove it.',
      'The three sizes are 32px, 40px and 48px tall. Prefer 40px or 48px for touch screens.',
    ],
  },
  'components/button-dropdown': {
    keys: [
      TAB,
      ['Enter, Space or ArrowDown', 'Opens the menu.'],
      ['ArrowDown and ArrowUp', 'Move between items.'],
      ['Home and End', 'Jump to the first or last item.'],
      ['Enter', 'Chooses the item and closes the menu.'],
      ['Escape or Tab', 'Closes the menu.'],
    ],
    notes: [
      'The button says whether a menu is open, and the list is announced as a menu.',
      'Set `menuLabel` when the button text alone does not describe the choices.',
      'Disabled items are skipped by the keyboard.',
    ],
  },
  'components/text-field': {
    keys: [TAB, ['Type', 'Enters text. All normal text editing keys work.']],
    notes: [
      'The label is connected to the field, so screen readers read it when the field gets focus.',
      'Supporting text and error text are connected to the field, so they are read after the label.',
      'Errors are shown in words as well as in red, so they do not depend on colour.',
      'If there is no visible label, pass `aria-label`. A placeholder alone is not a label.',
      '`required` marks the field in the interface and for assistive technology.',
    ],
  },
  'components/text-area': {
    keys: [TAB, ['Type', 'Enters text. Enter starts a new line.']],
    notes: [
      'The label and the help text are connected to the box and are read when it gets focus.',
      'Errors are shown in words as well as in red.',
      'If there is no visible label, pass `aria-label`.',
    ],
  },
  'components/chip-input': {
    keys: [
      TAB,
      ['Enter or comma', 'Turns the typed text into a chip.'],
      ['Backspace', 'With empty text, removes the last chip.'],
    ],
    notes: [
      'Each chip has a remove button with an accessible name.',
      'Tell people how to add a chip in the supporting text, because the keys are not obvious.',
      'Errors are shown in words as well as in red.',
    ],
  },
  'components/search-field': {
    keys: [
      TAB,
      ['Type', 'Enters the search text.'],
      ['Enter', 'Runs the search, when you pass `onSearch`.'],
    ],
    notes: [
      'There is no visible label, so the field is named by `label` ("Search" by default). Make it specific, such as "Search people".',
      'The search area is marked as a search landmark.',
      'The clear icon and the Search button have names and work with the keyboard.',
      'Use `noResultsMessage` so people are told when nothing matched.',
    ],
  },
  'components/number-stepper': {
    keys: [
      TAB,
      ['Type', 'Enters a number directly.'],
      ['Enter or Space', 'On the plus or minus button, changes the number by the step.'],
    ],
    notes: [
      'The plus and minus buttons have accessible names.',
      'The buttons turn off at the minimum and the maximum.',
      'The label, supporting text and error are connected to the number.',
    ],
  },
  'components/select': {
    keys: [
      TAB,
      ['ArrowDown or ArrowUp', 'Opens the list, then moves between options.'],
      ['Type', 'Filters the options.'],
      ['Enter', 'Chooses the highlighted option.'],
      ['ArrowRight and ArrowLeft', 'Open or close a nested group of options.'],
      ['Escape', 'Closes the list.'],
    ],
    notes: [
      'The field is a combobox and the list is a listbox, so screen readers announce the options and the chosen one.',
      'The label and help text are connected to the field.',
      'Disabled options are skipped.',
    ],
  },
  'components/multi-select': {
    keys: [
      TAB,
      ['ArrowDown or ArrowUp', 'Opens the list, then moves between options.'],
      ['Enter', 'Adds or removes the highlighted option.'],
      ['Backspace', 'With empty text, removes the last chosen option.'],
      ['Escape', 'Closes the list.'],
    ],
    notes: [
      'The list allows several choices and says so to screen readers.',
      'Each chosen chip has a remove button with an accessible name.',
      'Use a short label for each option, so the chips stay readable.',
    ],
  },
  'components/checkbox': {
    keys: [TAB, ['Space', 'Checks or unchecks the box.']],
    notes: [
      'It is a real checkbox, so it is announced as checked, unchecked or "mixed" (some selected).',
      'The label is part of the click and tap area.',
      'The error look is shown with the error flag, so say what is wrong in text near the group.',
      'Put related checkboxes in a `CheckboxGroup`, so the group has a name.',
    ],
  },
  'components/radio': {
    keys: [
      TAB,
      ['ArrowDown or ArrowRight', 'Selects the next option.'],
      ['ArrowUp or ArrowLeft', 'Selects the previous option.'],
      ['Space', 'Selects the focused option, if none is selected.'],
    ],
    notes: [
      'Tab moves into and out of the group as one stop. The arrow keys move inside it.',
      'The group needs a label, so people know the question. `RadioGroup` requires one.',
      'The group and every option can show an error, but also say what is wrong in text.',
    ],
  },
  'components/toggle': {
    keys: [TAB, ['Space', 'Switches the setting on or off.']],
    notes: [
      'It is announced as a switch with its state, on or off.',
      'The switch takes effect straight away. If a save step is needed, use a checkbox instead.',
      'If there is no visible label, pass `aria-label`.',
      'A disabled toggle cannot be reached by keyboard.',
    ],
  },
  'components/date-picker': {
    keys: [
      TAB,
      ['ArrowLeft and ArrowRight', 'Move one day.'],
      ['ArrowUp and ArrowDown', 'Move one week.'],
      ['PageUp and PageDown', 'Move one month.'],
      ['Home and End', 'Move to the start or end of the week.'],
      ['Enter or Space', 'Chooses the day.'],
    ],
    notes: [
      'The calendar is a grid, and each day is announced with its date.',
      'Days you disable are announced as unavailable and cannot be chosen.',
      'The field accepts a typed date as DD/MM/YYYY and tells people when a date is not real.',
      'Do not make a calendar the only way to enter a date that people know by heart. Use the field.',
    ],
  },
  'components/file-upload': {
    keys: [TAB, ['Enter or Space', 'On the Browse button, opens the file picker.']],
    notes: [
      'Dropping files is optional. The Browse button works with the keyboard and on touch screens.',
      'Errors are shown in words and are connected to the drop area.',
      'Each listed file has a remove icon whose name includes the file name.',
      'Say the allowed types and sizes before people choose, not only after an error.',
    ],
  },
  'components/tabs': {
    keys: [
      TAB,
      ['ArrowLeft and ArrowRight', 'Move between the tabs.'],
      ['Home and End', 'Jump to the first or last tab.'],
    ],
    notes: [
      'The tabs follow the standard tab pattern: a tab list, tabs and panels, each connected to the others.',
      'Only the selected tab is a tab stop. The arrow keys move inside the list.',
      'Give the list a name with `aria-label`.',
      'A disabled tab is skipped.',
    ],
  },
  'components/breadcrumbs': {
    keys: [TAB, ['Enter', 'Follows a link, or opens the folded items.']],
    notes: [
      'The trail is a navigation landmark, and the last item is marked as the current page.',
      'The folded "…" button has an accessible name and lists the hidden pages when pressed.',
      'The separators are decoration and are not read out.',
    ],
  },
  'components/sidebar': {
    keys: [
      TAB,
      ['Enter or Space', 'Opens an item, or opens and closes the sidebar from the logo button.'],
    ],
    notes: [
      'The sidebar is a navigation landmark. Name it with `label`.',
      'The selected item is marked as the current page.',
      'When narrow, each icon keeps its label as its accessible name.',
      'Do not use an icon alone that people may not recognise. The narrow mode shows icons only.',
    ],
  },
  'components/pagination': {
    keys: [TAB, ['Enter or Space', 'Goes to the page, or to the previous or next page.']],
    notes: [
      'Pagination is a navigation landmark, and the current page is marked as current.',
      'Previous and Next turn off on the first and last page.',
      'Tell people when a new page of results has loaded, if the table changes without a page load.',
    ],
  },
  'components/advanced-search': {
    keys: [
      TAB,
      ['Enter', 'Runs the search.'],
      ['ArrowDown or ArrowUp', 'Move between categories when the picker is open.'],
    ],
    notes: [
      'The category picker and the text box each have an accessible name.',
      'Name the text box with `label`, for example "Search people".',
      'The search area is marked as a search landmark.',
    ],
  },
  'components/badge': {
    keys: [],
    notes: [
      'A badge is text, so it is read as normal text. It is not focusable.',
      'Colour is never the only signal. The words say the status.',
      'Check the contrast of each type. The text colours are chosen to pass on their own background.',
      'An indicator dot has no text. Use it only next to something that already explains it.',
    ],
  },
  'components/avatar': {
    keys: [],
    notes: [
      'A photo uses `name` as its alt text. Without a name it has no description.',
      'When the person’s name is written next to the avatar, the picture is decoration. `LabelledAvatar` does this for you.',
      'Initials are readable text, so they keep their contrast against the background.',
    ],
  },
  'components/chip': {
    keys: [TAB, ENTER_SPACE],
    notes: [
      'A chip with `onClick` is a real button. A chip without it is plain text.',
      'The remove icon is a separate button. Set `removeLabel` to name what is removed, for example "Remove Design".',
      'A disabled chip cannot be reached by keyboard.',
    ],
  },
  'components/table': {
    keys: [
      TAB,
      ['Enter or Space', 'On a sortable header, changes the sort. On a checkbox, selects the row.'],
    ],
    notes: [
      'It is a real table with column headers, so screen readers read the header for each cell.',
      'The sorted column is announced as ascending or descending.',
      'Name each row checkbox with `getRowLabel`, for example "Select Ada Lovelace".',
      'Keep cell text short. Long text should wrap, not be cut off.',
    ],
  },
  'components/carousel-banner': {
    keys: [TAB, ENTER_SPACE],
    notes: [
      'Automatic changes stop while the pointer or keyboard focus is on the carousel.',
      'The pause button lets people stop the changes. Only hide it when the banners do not change by themselves.',
      'Each position bar is a button with a name. Name the carousel with `label`.',
      'Give every image a clear alt text. Never put required information only in a banner.',
    ],
  },
  'components/toast': {
    keys: [TAB, ['Enter or Space', 'On the action or close button, presses it.']],
    notes: [
      'A toast is announced politely by screen readers, so it does not interrupt.',
      'A toast that hides by itself can be missed. Do not put the only copy of important information in one.',
      'Use `duration: 0` to keep a toast until it is closed.',
      'Toast movement is turned off when the person has asked for reduced motion.',
    ],
  },
  'components/tooltip': {
    keys: [
      ['Tab', 'Moves focus to the trigger, which shows the tooltip.'],
      ['Escape', 'Hides the tooltip.'],
    ],
    notes: [
      'The tooltip shows on keyboard focus as well as on hover.',
      'The text is connected to the trigger as its description.',
      'The trigger must be something people can focus, such as a button or a link.',
      'Touch screens cannot hover. Do not put required information only in a tooltip.',
      'The fade is turned off when the person has asked for reduced motion.',
    ],
  },
  'components/drawer': {
    keys: [TAB, ['Escape', 'Closes the drawer.']],
    notes: [
      'Keyboard focus is kept inside the drawer while it is open, and returns to the button that opened it.',
      'The title is the drawer’s accessible name, and the drawer is announced as a dialog.',
      'A click on the dark area also closes it.',
      'The slide is turned off when the person has asked for reduced motion.',
    ],
  },
  'components/nested-select': {
    keys: [
      TAB,
      ['ArrowDown or ArrowUp', 'Opens the list, then moves between options.'],
      ['ArrowRight and ArrowLeft', 'Open or close the sub options of the highlighted option.'],
      ['Type', 'Filters every level.'],
      ['Enter', 'Chooses the highlighted option.'],
      ['Escape', 'Closes the list.'],
    ],
    notes: [
      'It is the same combobox and listbox as Select, so screen readers announce options and the chosen one.',
      'The caret on a group has its own name, such as “Show Design options”.',
      'Sub options are indented, but the indent is not the only cue. Each is announced as an option.',
    ],
  },
  'components/country-select': {
    keys: [
      TAB,
      ['ArrowDown or ArrowUp', 'Opens the list, then moves between countries.'],
      ['Type', 'Filters the countries by name.'],
      ['Enter', 'Chooses the highlighted country.'],
      ['Escape', 'Closes the list.'],
    ],
    notes: [
      'Flags are decorative and hidden from screen readers. The country name is always the accessible name.',
      'The label and any error text are connected to the field.',
      'Do not rely on the flag alone to tell countries apart.',
    ],
  },
  'components/phone-input': {
    keys: [
      TAB,
      ['Enter or Space', 'On the country code button, opens the list.'],
      ['ArrowDown or ArrowUp', 'Moves between countries in the open list.'],
      ['Enter', 'Chooses the highlighted country.'],
      ['Escape', 'Closes the list.'],
    ],
    notes: [
      'The country code button is named with the country and its code, such as “Country calling code, India +91”.',
      'The number field is a `tel` input, so phones show a number keypad.',
      'The label, supporting text and error are connected to the number field.',
    ],
  },
  'components/chip-dropdown': {
    keys: [
      TAB,
      ['Enter or Space', 'Opens the menu.'],
      ['ArrowDown or ArrowUp', 'Moves between items.'],
      ['Enter', 'Chooses the item.'],
      ['Escape', 'Closes the menu and returns focus to the chip.'],
    ],
    notes: [
      'The chip is a button that says it opens a menu and whether it is open.',
      'After a choice the chip shows the chosen label, so the value is visible without opening.',
    ],
  },
  'components/checkbox-dropdown': {
    keys: [
      TAB,
      ['Space', 'On the checkbox, ticks or clears it.'],
      ['Enter or Space', 'On the caret, opens the menu.'],
      ['ArrowDown or ArrowUp', 'Moves between menu items.'],
      ['Escape', 'Closes the menu.'],
    ],
    notes: [
      'The checkbox and the caret are two controls with two names: “Select all rows” and “More selection options”.',
      'The partial state is announced as mixed.',
    ],
  },
  'components/table-toolbar': {
    keys: [TAB],
    notes: [
      'The bar has the `toolbar` role and the name “Table tools”.',
      'The count of selected rows is a live region, so a screen reader announces it when it changes.',
      'Every tool inside is a normal control with its own name.',
    ],
  },
  'components/column-visibility': {
    keys: [
      TAB,
      ['Enter or Space', 'Opens the panel, or flips the focused switch.'],
      ['Alt and ArrowUp or ArrowDown', 'On a drag handle, moves the column up or down.'],
      ['Escape', 'Closes the panel.'],
    ],
    notes: [
      'The button is named “Show or hide columns” and says whether the panel is open.',
      'Each column is a switch with its label. Dragging is never the only way to reorder.',
    ],
  },
  'components/overlay': {
    keys: [],
    notes: [
      'The overlay is decorative and hidden from assistive technology.',
      'It does not trap focus or close anything. Use Drawer, or build the focus handling and Escape key yourself.',
      'The dim layer must give enough contrast for the content on top. Do not make it lighter.',
    ],
  },
  'components/slot': {
    keys: [],
    notes: [
      'The placeholder is plain text. Replace it before you ship.',
      'Once a component is inside, the slot adds nothing for assistive technology.',
    ],
  },
  'components/alert': {
    keys: [TAB, ['Enter or Space', 'On the close button or an action, presses it.']],
    notes: [
      'An alert shows its status with an icon and words as well as colour.',
      'Errors that appear after an action are announced to screen readers.',
      'The close button has an accessible name. Change it with `closeLabel`.',
      'Keep the text short, and say what to do next.',
    ],
  },
};
