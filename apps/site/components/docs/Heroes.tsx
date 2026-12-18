'use client';
import HeroScreen, { hasScreen } from './HeroScreens';
import StateStrip from './StateStrip';

export function hasHero(slug: string) {
  return hasScreen(slug.replace('components/', ''));
}

/** The mesh-gradient scene at the top of a component page. It is for show, so nothing in it can be used. */
export default function ComponentHero({ slug, title }: { slug: string; title: string }) {
  const key = slug.replace('components/', '');
  if (!hasScreen(key)) return null;
  return (
    <div
      className="dx-bhero dx-bhero--mesh"
      role="img"
      aria-label={`${title}, shown in a real screen`}
    >
      <div className="dx-bhero__scene" inert>
        <HeroScreen slug={key} />
      </div>
      <StateStrip slug={key} />
    </div>
  );
}
