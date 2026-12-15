/** The docs map: what pages exist, how they are grouped in the sidebar, and what search can find. */
export type DocPage = { slug: string; title: string; desc: string; status?: 'New' | 'Beta' };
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
        desc: 'Set up the tokens and components in a React project.',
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
        desc: 'Colour ramps and the roles components use.',
      },
      {
        slug: 'foundations/typography',
        title: 'Typography',
        desc: 'Type styles, sizes and weights.',
      },
      { slug: 'foundations/spacing', title: 'Spacing', desc: 'The spacing scale.' },
      { slug: 'foundations/radius', title: 'Radius', desc: 'Corner radius values.' },
      { slug: 'foundations/elevation', title: 'Elevation', desc: 'Shadows that show layers.' },
      { slug: 'foundations/icons', title: 'Icons', desc: 'The icon set.' },
      {
        slug: 'foundations/theming',
        title: 'Add your own colours',
        desc: 'Re-colour the system with your brand, or add extra colours.',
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
      { slug: 'components/button', title: 'Button', desc: 'Starts an action.' },
      {
        slug: 'components/text-field',
        title: 'Text field',
        desc: 'Lets people type a short answer.',
      },
      {
        slug: 'components/checkbox',
        title: 'Checkbox',
        desc: 'Lets people pick any number of options.',
      },
      { slug: 'components/toggle', title: 'Toggle', desc: 'Switches one setting on or off.' },
      { slug: 'components/alert', title: 'Alert', desc: 'Shows a message that needs attention.' },
    ],
  },
];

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
    desc: 'A button that opens a menu of actions.',
  },
  {
    cat: 'Inputs',
    name: 'Text field',
    pv: 'textfield',
    slug: 'components/text-field',
    desc: 'Lets people type a short answer.',
  },
  { cat: 'Inputs', name: 'Text area', pv: 'textarea', desc: 'Lets people type a longer answer.' },
  {
    cat: 'Inputs',
    name: 'Chip input',
    pv: 'chipinput',
    desc: 'Turns typed words into removable chips.',
  },
  { cat: 'Inputs', name: 'Search field', pv: 'search', desc: 'Searches a list or a page.' },
  { cat: 'Inputs', name: 'Number stepper', pv: 'stepper', desc: 'Raises or lowers a number.' },
  { cat: 'Inputs', name: 'Select', pv: 'select', desc: 'Picks one option from a list.' },
  {
    cat: 'Inputs',
    name: 'Multi select',
    pv: 'multiselect',
    desc: 'Picks several options from a list.',
  },
  {
    cat: 'Inputs',
    name: 'Checkbox',
    pv: 'checkbox',
    slug: 'components/checkbox',
    desc: 'Lets people pick any number of options.',
  },
  { cat: 'Inputs', name: 'Radio', pv: 'radio', desc: 'Lets people pick exactly one option.' },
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
    desc: 'Picks a date or a range of dates.',
  },
  {
    cat: 'Inputs',
    name: 'File upload',
    pv: 'fileupload',
    desc: 'Adds files by choosing or dropping them.',
  },
  {
    cat: 'Navigation',
    name: 'Tabs',
    pv: 'tabs',
    desc: 'Switches between views of the same content.',
  },
  {
    cat: 'Navigation',
    name: 'Breadcrumbs',
    pv: 'breadcrumbs',
    desc: 'Shows where a page sits in the site.',
  },
  { cat: 'Navigation', name: 'Sidebar', pv: 'sidebar', desc: 'The main navigation of an app.' },
  {
    cat: 'Navigation',
    name: 'Pagination',
    pv: 'pagination',
    desc: 'Moves between pages of results.',
  },
  {
    cat: 'Navigation',
    name: 'Advanced search',
    pv: 'advsearch',
    desc: 'A search bar with a category.',
  },
  { cat: 'Display', name: 'Badge', pv: 'badge', desc: 'Labels the status of something.' },
  { cat: 'Display', name: 'Avatar', pv: 'avatar', desc: 'Shows a person by photo or initials.' },
  {
    cat: 'Display',
    name: 'Chip',
    pv: 'chip',
    desc: 'A small label that can be picked or removed.',
  },
  {
    cat: 'Display',
    name: 'Table',
    pv: 'table',
    desc: 'Shows rows of data to sort, select and page.',
  },
  {
    cat: 'Display',
    name: 'Carousel banner',
    pv: 'carousel',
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
    desc: 'A short message that fades away.',
  },
  {
    cat: 'Feedback and overlays',
    name: 'Tooltip',
    pv: 'tooltip',
    desc: 'Explains an element on hover or focus.',
  },
  {
    cat: 'Feedback and overlays',
    name: 'Drawer',
    pv: 'drawer',
    desc: 'A panel that slides in from the side.',
  },
];
