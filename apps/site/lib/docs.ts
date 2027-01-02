/** The docs map: what pages exist, how they are grouped in the sidebar, and what search can find. */
export type DocPage = {
  slug: string;
  title: string;
  desc: string;
  status?: 'New' | 'Beta';
  /** A smaller heading in the sidebar that groups related components, such as "Dropdown". */
  sub?: string;
};
export type DocGroup = { title: string; pages: DocPage[] };

export const DOC_GROUPS: DocGroup[] = [
  {
    title: 'Get started',
    pages: [
      { slug: 'get-started', title: 'Overview', desc: 'What Pixxels is, and where to begin.' },
      { slug: 'get-started/design', title: 'Design', desc: 'Use the Figma library.' },
      {
        slug: 'get-started/develop',
        title: 'Develop',
        desc: 'Set up the tokens and components in React, Vue, Angular or plain HTML.',
      },
      {
        slug: 'get-started/ai-ready',
        title: 'AI-ready',
        desc: 'Plain-text docs and data that AI coding tools can read.',
      },
      {
        slug: 'get-started/about',
        title: 'About',
        desc: 'What Pixxels is, who makes it, and how it is licensed.',
      },
    ],
  },
  {
    title: 'Foundations',
    pages: [
      {
        slug: 'foundations',
        title: 'Overview',
        desc: 'Colour, type, space, shape and depth, in one place.',
      },
      {
        slug: 'foundations/colour',
        title: 'Colour',
        desc: 'How colour works: roles, pairs, states and the full palette.',
      },
      {
        slug: 'foundations/typography',
        title: 'Typography',
        desc: 'Type styles, sizes and weights.',
      },
      { slug: 'foundations/spacing', title: 'Spacing', desc: 'The spacing scale.' },
      {
        slug: 'foundations/layout',
        title: 'Layout and grid',
        desc: 'Columns, gutters and margins by screen size.',
      },
      { slug: 'foundations/radius', title: 'Radius', desc: 'Corner radius values.' },
      { slug: 'foundations/elevation', title: 'Elevation', desc: 'Shadows that show layers.' },
      { slug: 'foundations/icons', title: 'Icons', desc: 'The icon set.' },
      {
        slug: 'foundations/theming',
        title: 'Colour playground',
        desc: 'Re-colour the system with your brand, or add extra colours.',
      },
    ],
  },
  {
    title: 'Guidelines',
    pages: [
      {
        slug: 'guidelines/principles',
        title: 'Design principles',
        desc: 'Six ideas that guide every choice in Pixxels.',
      },
      {
        slug: 'guidelines/accessibility',
        title: 'Accessibility',
        desc: 'Contrast, focus, target size and a team checklist.',
      },
      {
        slug: 'guidelines/content',
        title: 'Content and writing',
        desc: 'Voice, labels and error messages.',
      },
      {
        slug: 'guidelines/states',
        title: 'States and interaction',
        desc: 'Hover, focus, pressed, disabled and error.',
      },
    ],
  },
  {
    title: 'Tokens',
    pages: [{ slug: 'tokens', title: 'All tokens', desc: 'Every design token, searchable.' }],
  },
  {
    title: 'Components',
    pages: [
      {
        slug: 'components',
        title: 'All components',
        desc: 'Every Pixxels component, with a live preview.',
      },
      {
        slug: 'components/alert',
        title: 'Alert',
        desc: 'Shows a message that needs attention.',
      },
      {
        slug: 'components/avatar',
        title: 'Avatar',
        desc: 'Shows a person by photo or initials.',
      },
      {
        slug: 'components/badge',
        title: 'Badge',
        desc: 'Labels the status of something.',
      },
      {
        slug: 'components/breadcrumbs',
        title: 'Breadcrumbs',
        desc: 'Shows where a page sits in the site.',
      },
      {
        slug: 'components/button',
        title: 'Button',
        desc: 'Starts an action. Four variants, three sizes, icons before or after the label, and an optional count.',
      },
      {
        slug: 'components/carousel-banner',
        title: 'Carousel banner',
        desc: 'Shows one banner at a time.',
      },
      {
        slug: 'components/checkbox',
        title: 'Checkbox',
        desc: 'Lets people pick any number of options.',
      },
      {
        slug: 'components/chip',
        title: 'Chip',
        desc: 'A small label that can be picked or removed.',
      },
      {
        slug: 'components/chip-input',
        title: 'Chip input',
        desc: 'Turns typed words into removable chips.',
      },
      {
        slug: 'components/date-picker',
        title: 'Date picker',
        desc: 'Picks a date or a range of dates.',
      },
      {
        slug: 'components/drawer',
        title: 'Drawer',
        desc: 'A panel that slides in from the right.',
      },
      {
        slug: 'components/file-upload',
        title: 'File upload',
        desc: 'Adds files by choosing or dropping them.',
      },
      {
        slug: 'components/number-stepper',
        title: 'Number stepper',
        desc: 'Raises or lowers a number.',
      },
      {
        slug: 'components/radio',
        title: 'Radio',
        desc: 'Lets people pick exactly one option.',
      },
      {
        slug: 'components/tabs',
        title: 'Tabs',
        desc: 'Switches between views of the same content.',
      },
      {
        slug: 'components/text-area',
        title: 'Text area',
        desc: 'Lets people type a longer answer.',
      },
      {
        slug: 'components/text-field',
        title: 'Text field',
        desc: 'Lets people type a short answer.',
      },
      {
        slug: 'components/toast',
        title: 'Toast',
        desc: 'A short message that hides by itself.',
      },
      {
        slug: 'components/toggle',
        title: 'Toggle',
        desc: 'Switches one setting on or off.',
      },
      {
        slug: 'components/tooltip',
        title: 'Tooltip',
        desc: 'A short hint on hover or focus.',
      },
      {
        slug: 'components/select',
        title: 'Single select',
        desc: 'Picks one option from a list.',
        sub: 'Dropdown',
      },
      {
        slug: 'components/multi-select',
        title: 'Multi select',
        desc: 'Picks several options from a list.',
        sub: 'Dropdown',
      },
      {
        slug: 'components/nested-select',
        title: 'Nested select',
        desc: 'A single select whose options open sub options.',
        status: 'New',
        sub: 'Dropdown',
      },
      {
        slug: 'components/country-select',
        title: 'Country select',
        desc: 'Picks a country from a list with flags.',
        status: 'New',
        sub: 'Dropdown',
      },
      {
        slug: 'components/phone-input',
        title: 'Phone number',
        desc: 'A phone field with a country calling code.',
        status: 'New',
        sub: 'Dropdown',
      },
      {
        slug: 'components/button-dropdown',
        title: 'Button dropdown',
        desc: 'A button that opens a menu of actions.',
        sub: 'Dropdown',
      },
      {
        slug: 'components/chip-dropdown',
        title: 'Chip dropdown',
        desc: 'A chip that opens a small menu.',
        status: 'New',
        sub: 'Dropdown',
      },
      {
        slug: 'components/checkbox-dropdown',
        title: 'Checkbox dropdown',
        desc: 'A compact menu where people tick several options.',
        status: 'New',
        sub: 'Dropdown',
      },
      {
        slug: 'components/search-field',
        title: 'Search field',
        desc: 'Searches a list or a page.',
        sub: 'Search',
      },
      {
        slug: 'components/advanced-search',
        title: 'Advanced search',
        desc: 'A search bar with a category.',
        sub: 'Search',
      },
      {
        slug: 'components/table',
        title: 'Table',
        desc: 'Shows data in rows and columns.',
        sub: 'Table',
      },
      {
        slug: 'components/table-toolbar',
        title: 'Table toolbar',
        desc: 'The bar above a table, with results, search and actions.',
        status: 'New',
        sub: 'Table',
      },
      {
        slug: 'components/column-visibility',
        title: 'Column visibility',
        desc: 'Lets people choose which table columns show.',
        status: 'New',
        sub: 'Table',
      },
      {
        slug: 'components/pagination',
        title: 'Pagination',
        desc: 'Moves between pages of results.',
        sub: 'Table',
      },
      {
        slug: 'components/main-navigation',
        title: 'Main navigation',
        desc: 'The side menu for the main areas of an app.',
        sub: 'Navigation',
      },
      {
        slug: 'components/sub-navigation',
        title: 'Sub navigation',
        desc: 'A small menu for the sections inside one main item.',
        sub: 'Navigation',
      },
    ],
  },
  {
    title: 'Resources',
    pages: [
      {
        slug: 'resources/why-pixxels',
        title: 'Why Pixxels',
        desc: 'The problem, the decisions behind the system, and what it holds today.',
      },
      {
        slug: 'resources/release-phases',
        title: 'Release phases',
        desc: 'What Beta, Stable, Caution and Deprecated mean.',
      },
      {
        slug: 'resources/whats-new',
        title: 'What’s new',
        desc: 'Releases and documentation updates.',
      },
      {
        slug: 'resources/contributing',
        title: 'Contributing',
        desc: 'Report a problem, suggest a change, or run the project locally.',
      },
      {
        slug: 'resources/contact',
        title: 'Contact',
        desc: 'How to reach the person who maintains Pixxels.',
      },
    ],
  },
];

// Components are listed A to Z. A group such as Dropdown sits at its own letter,
// and the pages inside it are A to Z too.
const componentsGroup = DOC_GROUPS.find((g) => g.title === 'Components');
if (componentsGroup) {
  const [all, ...rest] = componentsGroup.pages;
  const byName = (a: string, b: string) => a.localeCompare(b, 'en', { sensitivity: 'base' });
  rest.sort((a, b) => byName(a.sub ?? a.title, b.sub ?? b.title) || byName(a.title, b.title));
  componentsGroup.pages = [all, ...rest];
}

export const ALL_PAGES: (DocPage & { group: string })[] = DOC_GROUPS.flatMap((g) =>
  g.pages.map((p) => ({ ...p, group: g.title })),
);
export const pageFor = (slug: string) => ALL_PAGES.find((p) => p.slug === slug);
export const neighbours = (slug: string) => {
  const i = ALL_PAGES.findIndex((p) => p.slug === slug);
  return {
    prev: i > 0 ? ALL_PAGES[i - 1] : undefined,
    next: i >= 0 && i < ALL_PAGES.length - 1 ? ALL_PAGES[i + 1] : undefined,
  };
};

/** Every component in @pixxels/react, for the gallery. A card links to a page when `slug` is set; the rest show "Docs soon". */
export type ComponentCard = { name: string; cat: string; desc: string; pv: string; slug?: string };
export const COMPONENT_CATS = [
  'Actions',
  'Inputs',
  'Navigation',
  'Display',
  'Feedback and overlays',
];
export const COMPONENT_LIST: ComponentCard[] = [
  {
    cat: 'Actions',
    name: 'Button',
    pv: 'button',
    slug: 'components/button',
    desc: 'A button starts an action. It shows people what will happen next.',
  },
  {
    cat: 'Actions',
    name: 'Icon button',
    pv: 'iconbutton',
    slug: 'components/button',
    desc: 'An icon button starts an action using only an icon, for places where space is tight.',
  },
  {
    cat: 'Actions',
    name: 'Button dropdown',
    pv: 'buttondropdown',
    slug: 'components/button-dropdown',
    desc: 'A button dropdown is a button that opens a menu of related actions.',
  },
  {
    cat: 'Inputs',
    name: 'Text field',
    pv: 'textfield',
    slug: 'components/text-field',
    desc: 'A text field lets people type a short answer, like a name or an email.',
  },
  {
    cat: 'Inputs',
    name: 'Text area',
    pv: 'textarea',
    slug: 'components/text-area',
    desc: 'A text area lets people type a longer answer across several lines.',
  },
  {
    cat: 'Inputs',
    name: 'Chip input',
    pv: 'chipinput',
    slug: 'components/chip-input',
    desc: 'A chip input turns typed words into chips that people can remove.',
  },
  {
    cat: 'Inputs',
    name: 'Search field',
    pv: 'search',
    slug: 'components/search-field',
    desc: 'A search field lets people look for something in a list or on a page.',
  },
  {
    cat: 'Inputs',
    name: 'Number stepper',
    pv: 'stepper',
    slug: 'components/number-stepper',
    desc: 'A number stepper lets people raise or lower a number one step at a time.',
  },
  {
    cat: 'Inputs',
    name: 'Single select',
    pv: 'select',
    slug: 'components/select',
    desc: 'A single select lets people choose one option from a list.',
  },
  {
    cat: 'Inputs',
    name: 'Multi select',
    pv: 'multiselect',
    slug: 'components/multi-select',
    desc: 'A multi select lets people choose several options from a list.',
  },
  {
    cat: 'Inputs',
    name: 'Checkbox',
    pv: 'checkbox',
    slug: 'components/checkbox',
    desc: 'A checkbox lets people select any number of options from a set of choices.',
  },
  {
    cat: 'Inputs',
    name: 'Radio',
    pv: 'radio',
    slug: 'components/radio',
    desc: 'A radio lets people select exactly one option from a set of choices.',
  },
  {
    cat: 'Inputs',
    name: 'Toggle',
    pv: 'toggle',
    slug: 'components/toggle',
    desc: 'A toggle switches a single setting between on and off.',
  },
  {
    cat: 'Inputs',
    name: 'Date picker',
    pv: 'datepicker',
    slug: 'components/date-picker',
    desc: 'A date picker lets people choose a date or a range of dates from a calendar.',
  },
  {
    cat: 'Inputs',
    name: 'File upload',
    pv: 'fileupload',
    slug: 'components/file-upload',
    desc: 'A file upload lets people add files by choosing them or dropping them in.',
  },
  {
    cat: 'Navigation',
    name: 'Tabs',
    pv: 'tabs',
    slug: 'components/tabs',
    desc: 'Tabs switch between views of the same content without leaving the page.',
  },
  {
    cat: 'Navigation',
    name: 'Breadcrumbs',
    pv: 'breadcrumbs',
    slug: 'components/breadcrumbs',
    desc: 'Breadcrumbs show where a page sits in the site and let people go back up.',
  },
  {
    cat: 'Navigation',
    name: 'Main navigation',
    pv: 'sidebar',
    slug: 'components/main-navigation',
    desc: 'The main navigation is the side menu for the main areas of an app.',
  },
  {
    cat: 'Navigation',
    name: 'Sub navigation',
    pv: 'subnav',
    slug: 'components/sub-navigation',
    desc: 'A sub navigation is a small menu for the sections inside one main area.',
  },
  {
    cat: 'Navigation',
    name: 'Pagination',
    pv: 'pagination',
    slug: 'components/pagination',
    desc: 'Pagination divides a long list into pages and lets people move between them.',
  },
  {
    cat: 'Navigation',
    name: 'Advanced search',
    pv: 'advsearch',
    slug: 'components/advanced-search',
    desc: 'An advanced search is a search bar with a category, to narrow what people look for.',
  },
  {
    cat: 'Display',
    name: 'Badge',
    pv: 'badge',
    slug: 'components/badge',
    desc: 'A badge is a small label that shows the status of something, like Active or Pending.',
  },
  {
    cat: 'Display',
    name: 'Avatar',
    pv: 'avatar',
    slug: 'components/avatar',
    desc: 'An avatar is a picture or a set of initials that represents a person.',
  },
  {
    cat: 'Display',
    name: 'Chip',
    pv: 'chip',
    slug: 'components/chip',
    desc: 'A chip is a small label that people can pick or remove.',
  },
  {
    cat: 'Display',
    name: 'Table',
    pv: 'table',
    slug: 'components/table',
    desc: 'A table shows rows of data that people can sort, select and move through in pages.',
  },
  {
    cat: 'Display',
    name: 'Carousel banner',
    pv: 'carousel',
    slug: 'components/carousel-banner',
    desc: 'A carousel banner shows a few highlights, one at a time, in a single space.',
  },
  {
    cat: 'Feedback and overlays',
    name: 'Alert',
    pv: 'alert',
    slug: 'components/alert',
    desc: 'An alert is a message in the page that needs attention.',
  },
  {
    cat: 'Feedback and overlays',
    name: 'Toast',
    pv: 'toast',
    slug: 'components/toast',
    desc: 'A toast is a short message that appears briefly and then fades away.',
  },
  {
    cat: 'Feedback and overlays',
    name: 'Tooltip',
    pv: 'tooltip',
    slug: 'components/tooltip',
    desc: 'A tooltip is a small label that explains an element when people hover or focus on it.',
  },
  {
    cat: 'Feedback and overlays',
    name: 'Drawer',
    pv: 'drawer',
    slug: 'components/drawer',
    desc: 'A drawer is a panel that slides in from the side for extra detail or a task.',
  },
  {
    cat: 'Inputs',
    name: 'Nested select',
    pv: 'nested',
    slug: 'components/nested-select',
    desc: 'A nested select is a single select where some options open a list of sub options.',
  },
  {
    cat: 'Inputs',
    name: 'Country select',
    pv: 'country',
    slug: 'components/country-select',
    desc: 'A country select lets people choose a country, shown with its flag.',
  },
  {
    cat: 'Inputs',
    name: 'Phone number',
    pv: 'phone',
    slug: 'components/phone-input',
    desc: 'A phone number field lets people type a number with its calling code.',
  },
  {
    cat: 'Actions',
    name: 'Chip dropdown',
    pv: 'chipdropdown',
    slug: 'components/chip-dropdown',
    desc: 'A chip dropdown is a chip that opens a small menu of choices.',
  },
  {
    cat: 'Inputs',
    name: 'Checkbox dropdown',
    pv: 'checkboxdropdown',
    slug: 'components/checkbox-dropdown',
    desc: 'A checkbox dropdown is a checkbox with a menu, used in table headers.',
  },
  {
    cat: 'Display',
    name: 'Table toolbar',
    pv: 'toolbar',
    slug: 'components/table-toolbar',
    desc: 'A table toolbar sits above a table with the result count, tools and bulk actions.',
  },
  {
    cat: 'Display',
    name: 'Column visibility',
    pv: 'colvis',
    slug: 'components/column-visibility',
    desc: 'Column visibility lets people choose which columns a table shows.',
  },
];
