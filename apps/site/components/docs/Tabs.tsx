'use client';
import { useContext, useEffect, useState, type ReactNode } from 'react';
import { Tab, TabList, TabPanel, Tabs as PxTabs } from '../ui';
import { FlatTabsContext } from './FlatTabs';
import { usePathname } from 'next/navigation';
import OnThisPage from './OnThisPage';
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
            {tabs.map((t) => (
              <Tab key={t.id} value={t.id}>
                {t.label}
              </Tab>
            ))}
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

/** The "On this page" list for a tab. */
function InPageToc({ active }: { active: string }) {
  const path = usePathname();
  return (
    <OnThisPage
      selector=".dx-tabs__main h2[id], .dx-tabs__main h3[id]"
      rescan={`${path}:${active}`}
      className="dx-toc--in"
      empty={<div className="dx-toc-none" />}
    />
  );
}
