import { asset } from './base';

/** Where the published Storybook lives (built into the same site, in the /storybook folder). */
export const STORYBOOK_URL = asset('/storybook/');

const A = 'components-actions-and-status';
const F = 'components-forms-and-inputs';
const N = 'components-navigation-and-overlays';
const P = 'components-pickers-and-search';
const D = 'components-data-display';

/** Docs component page -> the Storybook story that shows it. */
const STORY: Record<string, string> = {
  'components/button': `${A}--buttons`,
  'components/badge': `${A}--badges`,
  'components/avatar': `${A}--avatars`,
  'components/chip': `${A}--chips`,
  'components/alert': `${A}--alerts`,
  'components/text-field': `${F}--text-fields`,
  'components/text-area': `${F}--text-fields`,
  'components/chip-input': `${F}--chip-inputs`,
  'components/checkbox': `${F}--checkboxes-and-radios`,
  'components/radio': `${F}--checkboxes-and-radios`,
  'components/toggle': `${F}--toggles`,
  'components/search-field': `${F}--search-fields`,
  'components/file-upload': `${F}--file-uploads`,
  'components/tabs': `${N}--tabs-story`,
  'components/breadcrumbs': `${N}--breadcrumbs-story`,
  'components/main-navigation': `${N}--sidebar-story`,
  'components/sub-navigation': `${N}--sidebar-story`,
  'components/number-stepper': `${N}--steppers`,
  'components/tooltip': `${N}--tooltips`,
  'components/toast': `${N}--toasts`,
  'components/drawer': `${N}--drawers`,
  'components/select': `${P}--dropdowns`,
  'components/multi-select': `${P}--dropdowns`,
  'components/button-dropdown': `${P}--dropdowns`,
  'components/advanced-search': `${P}--advanced-search-story`,
  'components/date-picker': `${P}--date-pickers`,
  'components/table': `${D}--data-table`,
  'components/pagination': `${D}--data-table`,
  'components/carousel-banner': `${D}--carousel`,
};

export const storyUrl = (slug: string) =>
  STORY[slug] ? `${STORYBOOK_URL}?path=/story/${STORY[slug]}` : STORYBOOK_URL;
