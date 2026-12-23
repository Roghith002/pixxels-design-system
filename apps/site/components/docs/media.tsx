import { asset } from '@/lib/base';

/** The ten people in the Figma file, in three photo backgrounds. */
export const PEOPLE = [
  'Aiko Tanaka',
  'Daniel Hayes',
  'Emily Carter',
  'Ethan Park',
  'Hana Mori',
  'Kevin Liu',
  'Marco Bennett',
  'Maya Johnson',
  'Ryan Brooks',
  'Sofia Martinez',
];
export type Backdrop = 'context' | 'plain' | 'none';
export const face = (name: string, back: Backdrop = 'context') =>
  asset(`/people/${back}/${name.toLowerCase().replace(' ', '-')}.jpg`);

const BANNER_ALTS = [
  'A pond in a rainforest',
  'A granite cliff above a meadow',
  'A waterfall under a footbridge',
  'Blossom trees beside a river',
  'A turquoise river between rocks',
];
/** The five carousel photos from the Figma file. Each is 4:5, like the banners there. */
export const bannerSlides = () =>
  [1, 2, 3, 4, 5].map((n) => (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      key={n}
      src={asset(`/carousel/banner-${n}.jpg`)}
      alt={BANNER_ALTS[n - 1]}
      width={712}
      height={900}
      style={{ aspectRatio: '4 / 5', objectFit: 'cover' }}
    />
  ));
export const BANNER_W = 356;
