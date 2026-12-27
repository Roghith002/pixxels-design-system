import { H2 } from './parts';
import VariantStrip from './VariantStrip';
import { OVERVIEW } from '@/lib/overview';
import { pageFor } from '@/lib/docs';
import { storyUrl } from '@/lib/storybook';
import { FIGMA_COMMUNITY_URL, GITHUB } from '@/lib/base';

/** The components that are also in @pixxels/web today. */
const WEB = new Set([
  'components/alert',
  'components/badge',
  'components/button',
  'components/checkbox',
  'components/chip',
  'components/breadcrumbs',
  'components/carousel-banner',
  'components/chip-input',
  'components/main-navigation',
  'components/pagination',
  'components/sub-navigation',
  'components/table',
  'components/table-toolbar',
  'components/tabs',
  'components/multi-select',
  'components/number-stepper',
  'components/radio',
  'components/search-field',
  'components/select',
  'components/text-area',
  'components/text-field',
  'components/toggle',
  'components/tooltip',
  'components/toast',
  'components/drawer',
  'components/button-dropdown',
  'components/date-picker',
  'components/file-upload',
  'components/country-select',
  'components/phone-input',
  'components/avatar',
  'components/chip-dropdown',
  'components/checkbox-dropdown',
  'components/advanced-search',
  'components/column-visibility',
  'components/nested-select',
]);

/**
 * The first tab of every component page: what it is, when to use it, what it is made of, where to
 * get it, what is new and what to read next. Short on purpose. The detail lives in the other tabs.
 */
export default function OverviewTab({ slug, source }: { slug: string; source: string }) {
  const o = OVERVIEW[slug];
  const p = pageFor(slug);
  if (!o || !p) return null;
  const rows: { label: string; text: string }[] = [
    { label: 'Use it for', text: o.use },
    { label: 'Use something else when', text: o.avoid },
    { label: 'Made of', text: o.parts },
    { label: 'What you can change', text: o.options },
  ];
  const where = [
    {
      name: 'React',
      status: 'Available',
      link: { text: '@pixxels/react', href: 'https://www.npmjs.com/package/@pixxels/react' },
    },
    {
      name: 'Vue, Angular and plain HTML',
      status: WEB.has(slug) ? 'Available' : 'React only for now',
      link: WEB.has(slug)
        ? { text: '@pixxels/web', href: 'https://www.npmjs.com/package/@pixxels/web' }
        : null,
    },
    {
      name: 'Figma',
      status: FIGMA_COMMUNITY_URL ? 'Available' : 'Coming soon',
      link: FIGMA_COMMUNITY_URL ? { text: 'Design kit', href: FIGMA_COMMUNITY_URL } : null,
    },
    {
      name: 'Storybook',
      status: 'Available',
      link: { text: 'Open the story', href: storyUrl(slug) },
    },
    {
      name: 'Source code',
      status: 'Available',
      link: {
        text: 'View on GitHub',
        href: `${GITHUB}/tree/main/packages/react/src/components/${source}`,
      },
    },
  ];
  return (
    <div className="ov">
      <p className="ov__lead">{o.intro}</p>
      <VariantStrip slug={slug} />
      <H2>At a glance</H2>
      <dl className="ov__glance">
        {rows.map((r) => (
          <div key={r.label}>
            <dt>{r.label}</dt>
            <dd>{r.text}</dd>
          </div>
        ))}
      </dl>
      <H2>Availability and resources</H2>
      <div className="dx-table" role="group" aria-label="Availability" tabIndex={0}>
        <table>
          <thead>
            <tr>
              <th scope="col">Where</th>
              <th scope="col">Status</th>
              <th scope="col">Link</th>
            </tr>
          </thead>
          <tbody>
            {where.map((w) => (
              <tr key={w.name}>
                <th scope="row">{w.name}</th>
                <td>{w.status}</td>
                <td>
                  {w.link ? (
                    <a href={w.link.href} target="_blank" rel="noopener noreferrer">
                      {w.link.text}
                    </a>
                  ) : (
                    <span className="dx-mute">None yet</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
