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
        status: 'New',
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
        slug: 'components/overlay',
        title: 'Overlay',
        desc: 'Dims the page behind a drawer or dialog.',
        status: 'New',
      },
      {
        slug: 'components/radio',
        title: 'Radio',
        desc: 'Lets people pick exactly one option.',
      },
      {
        slug: 'components/slot',
        title: 'Slot',
        desc: 'A placeholder that holds a place for another component.',
        status: 'New',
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
        title: 'Select',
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
        desc: 'A select whose options open sub options.',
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
        slug: 'components/sidebar',
        title: 'Sidebar',
        desc: 'Main navigation and sub navigation for an app.',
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
    desc: 'Starts an action.',
  },
  {
    cat: 'Actions',
    name: 'Icon button',
    pv: 'iconbutton',
    slug: 'components/button',
    desc: 'A button with only an icon.',
  },
  {
    cat: 'Actions',
    name: 'Button dropdown',
    pv: 'buttondropdown',
    slug: 'components/button-dropdown',
    desc: 'A button that opens a menu of actions.',
  },
  {
    cat: 'Inputs',
    name: 'Text field',
    pv: 'textfield',
    slug: 'components/text-field',
    desc: 'Lets people type a short answer.',
  },
  {
    cat: 'Inputs',
    name: 'Text area',
    pv: 'textarea',
    slug: 'components/text-area',
    desc: 'Lets people type a longer answer.',
  },
  {
    cat: 'Inputs',
    name: 'Chip input',
    pv: 'chipinput',
    slug: 'components/chip-input',
    desc: 'Turns typed words into removable chips.',
  },
  {
    cat: 'Inputs',
    name: 'Search field',
    pv: 'search',
    slug: 'components/search-field',
    desc: 'Searches a list or a page.',
  },
  {
    cat: 'Inputs',
    name: 'Number stepper',
    pv: 'stepper',
    slug: 'components/number-stepper',
    desc: 'Raises or lowers a number.',
  },
  {
    cat: 'Inputs',
    name: 'Select',
    pv: 'select',
    slug: 'components/select',
    desc: 'Picks one option from a list.',
  },
  {
    cat: 'Inputs',
    name: 'Multi select',
    pv: 'multiselect',
    slug: 'components/multi-select',
    desc: 'Picks several options from a list.',
  },
  {
    cat: 'Inputs',
    name: 'Checkbox',
    pv: 'checkbox',
    slug: 'components/checkbox',
    desc: 'Lets people pick any number of options.',
  },
  {
    cat: 'Inputs',
    name: 'Radio',
    pv: 'radio',
    slug: 'components/radio',
    desc: 'Lets people pick exactly one option.',
  },
  {
    cat: 'Inputs',
    name: 'Toggle',
    pv: 'toggle',
    slug: 'components/toggle',
    desc: 'Switches one setting on or off.',
  },
  {
    cat: 'Inputs',
    name: 'Date picker',
    pv: 'datepicker',
    slug: 'components/date-picker',
    desc: 'Picks a date or a range of dates.',
  },
  {
    cat: 'Inputs',
    name: 'File upload',
    pv: 'fileupload',
    slug: 'components/file-upload',
    desc: 'Adds files by choosing or dropping them.',
  },
  {
    cat: 'Navigation',
    name: 'Tabs',
    pv: 'tabs',
    slug: 'components/tabs',
    desc: 'Switches between views of the same content.',
  },
  {
    cat: 'Navigation',
    name: 'Breadcrumbs',
    pv: 'breadcrumbs',
    slug: 'components/breadcrumbs',
    desc: 'Shows where a page sits in the site.',
  },
  {
    cat: 'Navigation',
    name: 'Sidebar',
    pv: 'sidebar',
    slug: 'components/sidebar',
    desc: 'The main navigation of an app.',
  },
  {
    cat: 'Navigation',
    name: 'Pagination',
    pv: 'pagination',
    slug: 'components/pagination',
    desc: 'Moves between pages of results.',
  },
  {
    cat: 'Navigation',
    name: 'Advanced search',
    pv: 'advsearch',
    slug: 'components/advanced-search',
    desc: 'A search bar with a category.',
  },
  {
    cat: 'Display',
    name: 'Badge',
    pv: 'badge',
    slug: 'components/badge',
    desc: 'Labels the status of something.',
  },
  {
    cat: 'Display',
    name: 'Avatar',
    pv: 'avatar',
    slug: 'components/avatar',
    desc: 'Shows a person by photo or initials.',
  },
  {
    cat: 'Display',
    name: 'Chip',
    pv: 'chip',
    slug: 'components/chip',
    desc: 'A small label that can be picked or removed.',
  },
  {
    cat: 'Display',
    name: 'Table',
    pv: 'table',
    slug: 'components/table',
    desc: 'Shows rows of data to sort, select and page.',
  },
  {
    cat: 'Display',
    name: 'Carousel banner',
    pv: 'carousel',
    slug: 'components/carousel-banner',
    desc: 'Shows a few highlights, one at a time.',
  },
  {
    cat: 'Feedback and overlays',
    name: 'Alert',
    pv: 'alert',
    slug: 'components/alert',
    desc: 'Shows a message that needs attention.',
  },
  {
    cat: 'Feedback and overlays',
    name: 'Toast',
    pv: 'toast',
    slug: 'components/toast',
    desc: 'A short message that fades away.',
  },
  {
    cat: 'Feedback and overlays',
    name: 'Tooltip',
    pv: 'tooltip',
    slug: 'components/tooltip',
    desc: 'Explains an element on hover or focus.',
  },
  {
    cat: 'Feedback and overlays',
    name: 'Drawer',
    pv: 'drawer',
    slug: 'components/drawer',
    desc: 'A panel that slides in from the side.',
  },
  {
    cat: 'Inputs',
    name: 'Nested select',
    pv: 'select',
    slug: 'components/nested-select',
    desc: 'A select with sub options.',
  },
  {
    cat: 'Inputs',
    name: 'Country select',
    pv: 'select',
    slug: 'components/country-select',
    desc: 'Picks a country, with flags.',
  },
  {
    cat: 'Inputs',
    name: 'Phone number',
    pv: 'textfield',
    slug: 'components/phone-input',
    desc: 'A number field with a calling code.',
  },
  {
    cat: 'Actions',
    name: 'Chip dropdown',
    pv: 'chip',
    slug: 'components/chip-dropdown',
    desc: 'A chip that opens a small menu.',
  },
  {
    cat: 'Inputs',
    name: 'Checkbox dropdown',
    pv: 'checkbox',
    slug: 'components/checkbox-dropdown',
    desc: 'A checkbox with a menu, for table headers.',
  },
  {
    cat: 'Display',
    name: 'Table toolbar',
    pv: 'table',
    slug: 'components/table-toolbar',
    desc: 'Results, tools and bulk actions above a table.',
  },
  {
    cat: 'Display',
    name: 'Column visibility',
    pv: 'table',
    slug: 'components/column-visibility',
    desc: 'Chooses which table columns show.',
  },
  {
    cat: 'Display',
    name: 'Slot',
    pv: 'slot',
    slug: 'components/slot',
    desc: 'A placeholder for another component.',
  },
  {
    cat: 'Feedback and overlays',
    name: 'Overlay',
    pv: 'overlay',
    slug: 'components/overlay',
    desc: 'The dark layer behind drawers and dialogs.',
  },
];
