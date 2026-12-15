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
