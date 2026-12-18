'use client';
import { useContext, useEffect, useState, type ReactNode } from 'react';
import { Tab, TabList, TabPanel, Tabs as PxTabs } from '../ui';
import { FlatTabsContext } from './FlatTabs';
import { usePathname } from 'next/navigation';
import {
  ArrowsClockwise,
  BookOpen,
  CheckCircle,
  Code,
  Cube,
  Faders,
  FigmaLogo,
  Info,
  Lightning,
  Ruler,
  ShieldCheck,
  Stack,
} from '../icons';

const TAB_ICONS: Record<string, typeof Info> = {
  overview: Info,
  examples: Cube,
  usage: BookOpen,
  guidelines: BookOpen,
  specs: Ruler,
  accessibility: ShieldCheck,
  code: Code,
  changelog: ArrowsClockwise,
  ramps: Stack,
  contrast: ShieldCheck,
  interaction: Lightning,
  checklist: CheckCircle,
  try: Lightning,
  customise: Faders,
  figma: FigmaLogo,
};

/** Examples / Usage / Code tabs. All three panels are in the page; the others are hidden until chosen. */
export default function Tabs({
  tabs,
  toc = false,
}: {
  tabs: { id: string; label: string; panel: ReactNode }[];
  toc?: boolean;
}) {
  const flat = useContext(FlatTabsContext);
  const [active, setActive] = useState(tabs[0].id);
  useEffect(() => {
    const h = location.hash.slice(1);
    if (tabs.some((t) => t.id === h)) setActive(h);
  }, [tabs]);
  const pick = (id: string) => {
    setActive(id);
    history.replaceState(null, '', `#${id}`);
    requestAnimationFrame(() => window.dispatchEvent(new Event('dx-tab')));
  };
  const onKey = (e: React.KeyboardEvent, i: number) => {
    if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
    const n = (i + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length;
    pick(tabs[n].id);
    (document.getElementById(`tab-${tabs[n].id}`) as HTMLElement | null)?.focus();
  };
  useEffect(() => {
    window.dispatchEvent(new Event('dx-tab'));
  }, [active]);
  if (flat) {
    return (
      <>
        {tabs
          .filter((t) => t.id !== 'specs')
          .map((t) => (
            <section key={t.id}>
              {tabs.length > 1 && <h2 data-ai-tab="">{t.label}</h2>}
              {t.panel}
            </section>
          ))}
      </>
    );
  }
  if (toc && tabs.length === 1) {
    return (
      <div className="dx-tabs dx-tabs--toc dx-tabs--bare">
        <div className="dx-tabs__body">
          <div className="dx-tabs__main dx-tabs__panel">{tabs[0].panel}</div>
          <InPageToc active={active} />
        </div>
      </div>
    );
  }
  if (toc) {
    return (
      <PxTabs value={active} onValueChange={pick} expand className="dx-tabs dx-tabs--toc">
        <div className="dx-tabs__bar">
          <TabList aria-label="Page sections">
            {tabs.map((t) => {
              const I = TAB_ICONS[t.id];
              return (
                <Tab key={t.id} value={t.id}>
                  {I && <I size={20} aria-hidden="true" />}
                  {t.label}
                </Tab>
              );
            })}
          </TabList>
        </div>
        {tabs.map((t) => (
          <TabPanel key={t.id} value={t.id}>
            <div className="dx-tabs__body">
              <div className="dx-tabs__main dx-tabs__panel">{t.panel}</div>
              <InPageToc active={active} />
            </div>
          </TabPanel>
        ))}
      </PxTabs>
    );
  }
  return (
    <div className={`dx-tabs${toc ? ' dx-tabs--toc' : ''}`}>
      <div role="tablist" aria-label="Page sections" className="dx-tabs__list">
        {tabs.map((t, i) => (
          <button
            key={t.id}
            id={`tab-${t.id}`}
            role="tab"
            type="button"
            aria-selected={active === t.id}
            aria-controls={`panel-${t.id}`}
            tabIndex={active === t.id ? 0 : -1}
            className={active === t.id ? 'is-on' : ''}
            onClick={() => pick(t.id)}
            onKeyDown={(e) => onKey(e, i)}
          >
            {toc && TAB_ICONS[t.id] && (
              <span className="dx-tabs__ic" aria-hidden="true">
                {(() => {
                  const I = TAB_ICONS[t.id];
                  return <I size={20} />;
                })()}
              </span>
            )}
            {t.label}
          </button>
        ))}
      </div>
      {tabs.map((t) => (
        <div
          key={t.id}
          id={`panel-${t.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${t.id}`}
          hidden={active !== t.id}
          className="dx-tabs__panel"
        >
          {t.panel}
        </div>
      ))}
    </div>
  );
}

/** The "On this page" list for a tab: small label, the page title, then the section links. */
function InPageToc({ active }: { active: string }) {
  const path = usePathname();
  const [items, setItems] = useState<{ id: string; text: string; lvl: number }[]>([]);
  const [title, setTitle] = useState('');
  const [cur, setCur] = useState('');
  useEffect(() => {
    let io: IntersectionObserver | undefined;
    const id = requestAnimationFrame(() => {
      const hs = [
        ...document.querySelectorAll<HTMLElement>('.dx-tabs__main h2[id], .dx-tabs__main h3[id]'),
      ];
      setItems(
        hs.map((h) => ({ id: h.id, text: h.textContent ?? '', lvl: h.tagName === 'H2' ? 2 : 3 })),
      );
      setTitle(document.querySelector('.dx-head h1')?.firstChild?.textContent ?? '');
      io = new IntersectionObserver(
        (es) => {
          const vis = es
            .filter((e) => e.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
          if (vis) setCur(vis.target.id);
        },
        { rootMargin: '-120px 0px -70% 0px' },
      );
      hs.forEach((h) => io?.observe(h));
      setCur('');
    });
    return () => {
      cancelAnimationFrame(id);
      io?.disconnect();
    };
  }, [active, path]);
  if (items.length < 2) return <div />;
  return (
    <nav className="dx-toc dx-toc--in" aria-label="On this page">
      <b>On this page</b>
      {title && <strong className="dx-toc__title">{title}</strong>}
      <ul>
        {items.map((i) => (
          <li key={i.id} className={i.lvl === 3 ? 'is-sub' : ''}>
            <a href={`#${i.id}`} aria-current={cur === i.id ? 'true' : undefined}>
              {i.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
