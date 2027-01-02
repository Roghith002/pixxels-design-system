import { Children, isValidElement, type ReactNode } from 'react';
import { H2, PageHead } from './parts';
import Tabs from './Tabs';
import PageScene from './PageScenes';
import HeroScreen from './HeroScreens';

export type FrameTab = { id: string; label: string; h2: string[] };

const textOf = (n: ReactNode): string =>
  typeof n === 'string' ? n : Array.isArray(n) ? n.map(textOf).join('') : '';

/** The same page frame as a component page: grey title card, a hero scene, then the content. Tabs are added only when a page needs them. */
export default function PageFrame({
  group,
  title,
  desc,
  status,
  scene,
  screen,
  noHero,
  over,
  after,
  tabs,
  children,
}: {
  group: string;
  title: string;
  desc: string;
  status?: string;
  /** The drawn picture for the hero. */
  scene?: string;
  /** Or a real product screen, built from the components (see HeroScreens). */
  screen?: string;
  /** No picture: just the title band. */
  noHero?: boolean;
  /** Sits on top of the hero picture, in its corner, at normal size (for example a toast). */
  over?: ReactNode;
  after?: ReactNode;
  tabs?: FrameTab[];
  children: ReactNode;
}) {
  let panels: { id: string; label: string; panel: ReactNode }[];
  if (tabs && tabs.length > 1) {
    const buckets: ReactNode[][] = tabs.map(() => []);
    let cur = 0;
    Children.toArray(children).forEach((node) => {
      if (isValidElement(node) && node.type === H2) {
        const t = textOf((node.props as { children?: ReactNode }).children);
        const i = tabs.findIndex((x) => x.h2.includes(t));
        if (i >= 0) cur = i;
      }
      buckets[cur].push(node);
    });
    panels = tabs.map((t, i) => ({ id: t.id, label: t.label, panel: <>{buckets[i]}</> }));
  } else {
    panels = [{ id: 'overview', label: 'Overview', panel: children }];
  }
  return (
    <>
      <div
        className={`dx-top2 dx-top2--band ${noHero ? 'dx-top2--solo' : 'dx-top2--hero'}`}
        data-group={group}
      >
        <PageHead card group={group} title={title} desc={desc} status={status} after={after} />
        {noHero ? null : screen ? (
          <div
            className="dx-bhero dx-bhero--mesh"
            role="img"
            aria-label={`${title}, shown in a real screen`}
          >
            <div className="dx-bhero__scene" inert>
              <HeroScreen slug={screen} />
            </div>
            {over && <div className="dx-bhero__over">{over}</div>}
          </div>
        ) : (
          <div className="dx-bhero dx-bhero--mesh" aria-hidden="true">
            <div className="dx-bhero__scene dx-pscene" inert>
              {scene && <PageScene id={scene} />}
            </div>
          </div>
        )}
      </div>
      <Tabs toc tabs={panels} />
    </>
  );
}
