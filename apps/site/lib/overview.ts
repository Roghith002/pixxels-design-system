/**
 * Words for the Overview tab of each component page.
 * Plain and short on purpose: what it is, when to use it, what it is made of, what you can change.
 */
export type OverviewInfo = {
  /** One or two sentences that say what the component is. */
  intro: string;
  /** When it is the right choice. */
  use: string;
  /** When another component is the better choice. */
  avoid: string;
  /** The parts it is made of. */
  parts: string;
  /** What can be changed. */
  options: string;
};

export const OVERVIEW: Record<string, OverviewInfo> = {
  'components/alert': {
    intro:
      'An alert is a message that sits in the page and tells people something they need to know. It stays until the problem is fixed or the person closes it.',
    use: 'Use it for a warning, an error, a success or a plain notice that belongs to the whole page or one section.',
    avoid:
      'For a short message that should go away by itself, use a toast. For a hint on one control, use a tooltip.',
    parts: 'An icon, a heading, a message, optional actions and an optional close button.',
    options:
      'Five types: neutral, success, warning, error and info. The icon can sit at the start or the top, and the heading and actions are optional.',
  },
  'components/avatar': {
    intro:
      'An avatar shows a person, a team or a placeholder as a small round picture. When there is no photo it falls back to initials or an icon.',
    use: 'Use it next to names in lists, comments, tables and menus so people can be found at a glance.',
    avoid: 'For a status or a count, use a badge. For a removable label, use a chip.',
    parts: 'A round frame with a photo, initials or an icon inside.',
    options:
      'Several sizes, a photo, initials or an icon, and a secondary colour for the fallback.',
  },
  'components/badge': {
    intro:
      'A badge is a small label that tells people the status of something, or how many items need attention.',
    use: 'Use it for a status such as Active or Failed, and for counts on tabs, menu items and icons.',
    avoid: 'For a label people can pick or remove, use a chip. For a longer message, use an alert.',
    parts: 'A coloured pill with a short text, an optional icon, or only a number.',
    options: 'Status types, two sizes, an optional icon and a count mode.',
  },
  'components/breadcrumbs': {
    intro:
      'Breadcrumbs show the path from the top of the site to the page you are on, and let people jump back up to any level.',
    use: 'Use them on pages that sit three or more levels deep, such as a detail page inside a list inside a section.',
    avoid:
      'For switching between views of the same page, use tabs. For the main areas of the app, use main navigation.',
    parts:
      'A row of links separated by a divider. The last item is the current page and is not a link.',
    options:
      'Two sizes, and a maximum number of items. Longer paths fold the middle until it is opened.',
  },
  'components/button': {
    intro:
      'A button starts an action: save, create, send, delete. It is the most common way for a person to tell the product to do something.',
    use: 'Use it for actions on the page. Use one primary button per area so the main action is clear.',
    avoid: 'To go to another page, use a link. To open a menu of actions, use a button dropdown.',
    parts:
      'A label, an optional icon before or after it, and an optional count. An icon button has only an icon.',
    options:
      'Four variants, three sizes, icons on either side, a count, and loading and disabled states.',
  },
  'components/button-dropdown': {
    intro:
      'A button dropdown is a button that opens a menu of related actions, so one control can hold several choices.',
    use: 'Use it when a few actions belong together, such as Export as CSV or PDF, and showing all of them would crowd the page.',
    avoid:
      'To pick a value for a form field, use a single select. To open a page, use a plain button or link.',
    parts: 'A button with a caret, and a menu of items that opens below it.',
    options: 'The button variant and size, the list of items, and an icon on each item.',
  },
  'components/carousel-banner': {
    intro:
      'A carousel banner shows one large banner at a time and lets people move through the rest with arrows or dots.',
    use: 'Use it near the top of a page to share a few offers, news items or features of equal weight.',
    avoid:
      'For content people must read, show it in the page. For switching between views, use tabs.',
    parts: 'The banner slides, previous and next controls, dots for position and a pause button.',
    options: 'Auto play with a set time, a start slide, and the option to hide the pause button.',
  },
  'components/checkbox': {
    intro:
      'A checkbox lets people turn an option on or off. In a group, people can pick any number of options.',
    use: 'Use it when several options can be chosen together, or for one agreement such as accepting terms.',
    avoid:
      'When only one option can be chosen, use radio. For a setting that takes effect right away, use a toggle.',
    parts: 'A square box, a label, an optional icon and optional supporting text.',
    options:
      'Checked, unchecked and mixed states, an error state, a required mark and a vertical group.',
  },
  'components/checkbox-dropdown': {
    intro:
      'A checkbox dropdown is a compact menu where people tick several options without leaving the page.',
    use: 'Use it for filters where many choices are possible, such as picking several statuses in a table toolbar.',
    avoid:
      'To pick only one option, use a single select. For a long form field, use a multi select.',
    parts: 'A trigger that shows the choice, and a menu of checkbox rows.',
    options: 'The list of options, a count on the trigger, and whether the menu starts open.',
  },
  'components/chip': {
    intro:
      'A chip is a small label that can be picked, switched on or removed. It stands for a filter, a tag or a choice.',
    use: 'Use it for filters, tags and small choices that sit in a row.',
    avoid: 'For a status, use a badge. For several settings, use checkboxes or toggles.',
    parts:
      'A label, an optional icon or image before it, an optional caret and an optional remove button.',
    options: 'Two sizes, a leading icon or image, a caret, a remove button and a disabled state.',
  },
  'components/chip-dropdown': {
    intro:
      'A chip dropdown is a chip that opens a small menu, so a filter can hold its own choices.',
    use: 'Use it for filters in a toolbar when each filter has a short list of values.',
    avoid:
      'For a field inside a form, use a single select. For many ticked values, use a checkbox dropdown.',
    parts: 'A chip with a caret and a menu of options below it.',
    options: 'The list of options, the chip size and whether the menu starts open.',
  },
  'components/chip-input': {
    intro:
      'A chip input turns the words people type into chips, which can each be removed. It collects a list of short values in one field.',
    use: 'Use it for tags, email addresses and keywords where people add items one after another.',
    avoid: 'For picking from a fixed list, use a multi select. For one value, use a text field.',
    parts: 'A field that holds chips and a text area to type the next one.',
    options: 'A label, supporting text, an error message and a disabled state.',
  },
  'components/column-visibility': {
    intro:
      'Column visibility lets people choose which columns a table shows, and in what order they appear.',
    use: 'Use it on wide tables where different people need different columns.',
    avoid: 'To narrow the rows, use filters in the table toolbar.',
    parts:
      'A trigger button and a panel with a checkbox for each column. Columns can be reordered.',
    options: 'The list of columns, which ones show, and a way to reorder them.',
  },
  'components/country-select': {
    intro: 'A country select picks one country from a list. Each country shows its flag.',
    use: 'Use it for address forms and for any place that needs a country on its own.',
    avoid:
      'For a phone number, use the phone number field, which includes the calling code. For other lists, use a single select.',
    parts: 'A field showing the chosen flag and name, and a searchable list of countries.',
    options: 'A label, a placeholder, an error state and a disabled state.',
  },
  'components/date-picker': {
    intro: 'A date picker lets people choose a date, or a range of dates, from a calendar.',
    use: 'Use it for booking, reporting and filters where the exact day matters.',
    avoid:
      'For a date everyone knows by heart, such as a birth year, a plain text field can be faster.',
    parts: 'A field, a calendar for one or two months, and an optional list of quick ranges.',
    options:
      'A single date or a range, earliest and latest dates, dates that are switched off and a list of presets.',
  },
  'components/drawer': {
    intro:
      'A drawer is a panel that slides in from the right. It holds extra detail or a short task without leaving the page.',
    use: 'Use it to show the details of a row, a filter panel or a short form while the page stays visible.',
    avoid: 'For a message that needs an answer, use a dialog. For a hint, use a tooltip.',
    parts:
      'A header with a title and a close button, a body that scrolls, and an optional footer for actions.',
    options: 'Three sizes, a footer, and open and close control from your code.',
  },
  'components/file-upload': {
    intro:
      'File upload lets people add files by choosing them or by dropping them on an area. It also shows the progress of each file.',
    use: 'Use it when people need to attach documents, images or spreadsheets to a form.',
    avoid: 'For a single short answer, use a text field. For links to files, use a text field.',
    parts:
      'A dashed drop area with a picture, a title, help text and a Browse files button, plus a list of file rows.',
    options:
      'Default, drag over, uploading, uploaded and error states, one or many files and the file types you accept.',
  },
  'components/main-navigation': {
    intro:
      'Main navigation is the side menu for the main areas of an app. It can open wide with labels or fold into a thin bar with icons.',
    use: 'Use it for the top level of a product, where people move between areas such as Home, Reports and Settings.',
    avoid:
      'For the sections inside one area, use sub navigation. For views of the same content, use tabs.',
    parts: 'A logo, a list of menu items with icons, a footer and a button to open or close it.',
    options: 'Open and closed widths, the selected item, and hover and focus states.',
  },
  'components/multi-select': {
    intro: 'A multi select picks several options from a list and shows them in the field.',
    use: 'Use it in forms when people choose more than one value from a list they can search.',
    avoid:
      'For only one value, use a single select. For a few filters in a toolbar, use a checkbox dropdown.',
    parts: 'A field showing the chosen values, and a list of options with checkboxes.',
    options: 'A label, a placeholder, search in the list, an error state and a disabled state.',
  },
  'components/nested-select': {
    intro:
      'A nested select is a single select whose options open sub options, so people can pick from a tree.',
    use: 'Use it for choices that sit in groups, such as a category with its sub categories.',
    avoid: 'For a flat list, use a single select. For many levels, consider a page of its own.',
    parts: 'A field, a first list of options with arrows, and a second list that opens beside it.',
    options: 'The tree of options, a label, an error state and a disabled state.',
  },
  'components/number-stepper': {
    intro:
      'A number stepper lets people raise or lower a number with plus and minus buttons, or type it.',
    use: 'Use it for small quantities such as seats, items or days.',
    avoid: 'For a large range, use a text field. For picking a date, use a date picker.',
    parts: 'A minus button, the number and a plus button, with a label and supporting text.',
    options: 'The smallest and largest value, the step size, an error state and a disabled state.',
  },
  'components/pagination': {
    intro:
      'Pagination moves between pages of results. It also lets people choose how many rows each page shows.',
    use: 'Use it under a table or a long list that is split into pages.',
    avoid: 'For a few items, show them all. For a story told in steps, use a stepper.',
    parts: 'Previous and next buttons, page numbers and a Show entries menu for the page size.',
    options: 'The current page, the page size and the list of page sizes.',
  },
  'components/phone-input': {
    intro: 'A phone number field has a country calling code and a number in one control.',
    use: 'Use it in sign up, contact and checkout forms where a phone number is needed.',
    avoid:
      'For a country on its own, use the country select. For any other text, use a text field.',
    parts: 'A flag and code selector, a number field, a label and supporting text.',
    options:
      'A label, supporting text, which way the list opens, an error state and a disabled state.',
  },
  'components/radio': {
    intro: 'Radio buttons let people pick exactly one option from a short list.',
    use: 'Use them when all choices should be visible at once, and one must be chosen.',
    avoid:
      'For several choices, use checkboxes. For a long list, use a single select. For on or off, use a toggle.',
    parts: 'A round button, a label, an optional icon and optional supporting text.',
    options:
      'A group with a name, a vertical layout, a required mark, an error state and a disabled state.',
  },
  'components/search-field': {
    intro: 'A search field lets people type a word and find matching items in a list or on a page.',
    use: 'Use it above a list, a table or a page where people look for something specific.',
    avoid:
      'To search inside a category, use advanced search. For a short answer in a form, use a text field.',
    parts: 'A magnifying glass icon, an input, a clear button and an optional search button.',
    options: 'Two sizes, a search button, a label and a message for no results.',
  },
  'components/advanced-search': {
    intro:
      'Advanced search is a search bar with a category menu, so people can say where to look before they type.',
    use: 'Use it when the same word can mean different things in different places, such as people, files and projects.',
    avoid: 'When there is only one place to search, use the search field.',
    parts: 'A category menu, a divider, an input and a search button.',
    options: 'The list of categories, the chosen category and a placeholder.',
  },
  'components/select': {
    intro: 'A single select picks one option from a list that opens below the field.',
    use: 'Use it for a choice from five or more options, where showing them all would take too much room.',
    avoid:
      'For fewer than five options, radio buttons are quicker. For several choices, use a multi select.',
    parts: 'A field with a label and a caret, and a list of options.',
    options:
      'A label, a placeholder, search, where the list opens, an error state and a disabled state.',
  },
  'components/sub-navigation': {
    intro:
      'Sub navigation is a small menu for the sections inside one main item. It sits beside the page and stays in view.',
    use: 'Use it when one area has several sections, such as Settings with Profile, Billing and Team.',
    avoid:
      'For the main areas of the app, use main navigation. For views of the same content, use tabs.',
    parts: 'A title, a list of links and a selected marker.',
    options: 'The list of items, the selected item, and hover and focus states.',
  },
  'components/table': {
    intro: 'A table shows data in rows and columns so people can scan, compare and act on it.',
    use: 'Use it for records that share the same fields, such as orders, people or files.',
    avoid:
      'For a few facts about one item, use a list. For a picture-first set of items, use cards.',
    parts: 'A heading, a toolbar, a header row, data rows, row selection and a pagination bar.',
    options:
      'Sorting, row selection, highlighted rows, a fixed height with scroll, an empty message and cells that hold images.',
  },
  'components/table-toolbar': {
    intro:
      'The table toolbar is the bar above a table. It holds the results count, search and the actions for the table.',
    use: 'Use it with every table that people can search, filter or act on.',
    avoid: 'For a page title or page actions, use the page header.',
    parts: 'A results count, a search field, filter chips, a column menu and buttons.',
    options: 'Which tools show, and a switch to show hidden columns.',
  },
  'components/tabs': {
    intro:
      'Tabs switch between views of the same content, one view at a time, without leaving the page.',
    use: 'Use them for a few related views that people move between often, such as Overview, Activity and Settings.',
    avoid:
      'For steps that must be done in order, use a stepper. For the main areas of an app, use navigation.',
    parts: 'A row of tab labels with a selected marker, and a panel for each tab.',
    options: 'Two types, sizes, full width, an optional badge on a tab and disabled tabs.',
  },
  'components/text-area': {
    intro: 'A text area lets people type a longer answer over several lines.',
    use: 'Use it for comments, descriptions and messages.',
    avoid: 'For a short answer on one line, use a text field.',
    parts: 'A label, a multi line box and supporting text.',
    options: 'A placeholder, a required mark, an error state and a disabled state.',
  },
  'components/text-field': {
    intro: 'A text field lets people type a short answer on one line.',
    use: 'Use it for names, emails, titles and other short pieces of text.',
    avoid: 'For longer text, use a text area. For a fixed list of answers, use a single select.',
    parts: 'A label, an input, an optional icon, supporting text and an error message.',
    options:
      'A placeholder, a trailing icon, a required mark, an error state and a disabled state.',
  },
  'components/toast': {
    intro: 'A toast is a short message that appears for a moment and then hides by itself.',
    use: 'Use it to confirm something that just happened, such as Saved or Link copied.',
    avoid:
      'For a problem the person must fix, use an alert. For a message that must stay, use an alert.',
    parts: 'An icon, a message, an optional action and a close button.',
    options: 'Five statuses, an action, how long it stays and where it appears.',
  },
  'components/toggle': {
    intro: 'A toggle switches one setting on or off, and the change takes effect right away.',
    use: 'Use it for settings such as notifications or a feature flag.',
    avoid:
      'When people must press Save first, use a checkbox. For one choice from several, use radio buttons.',
    parts: 'A track, a thumb and an optional label.',
    options: 'Two sizes, a label and a disabled state.',
  },
  'components/tooltip': {
    intro:
      'A tooltip is a short hint that appears when someone hovers over or focuses on a control.',
    use: 'Use it to name an icon button or explain a control in a few words.',
    avoid:
      'Do not hide important information in a tooltip, because phones and some keyboards cannot see it. Put it on the page or in an alert.',
    parts: 'A small bubble with text and an arrow that points at the control.',
    options:
      'Which side it opens on, how it lines up, a description line, the delay and whether the arrow shows.',
  },
};
