'use client';
import { useEffect, useState, type ReactNode } from 'react';
import { ArrowsClockwise, BookOpen, Code, Cube, Info, Ruler, ShieldCheck } from '../icons';

const TAB_ICONS: Record<string, typeof Info> = {
  overview: Info,
  examples: Cube,
  usage: BookOpen,
  guidelines: BookOpen,
  specs: Ruler,
  accessibility: ShieldCheck,
  code: Code,
  changelog: ArrowsClockwise,
};

/** Examples / Usage / Code tabs. All three panels are in the page; the others are hidden until chosen. */
export default function Tabs({
  tabs,
  toc = false,
}: {
  tabs: { id: string; label: string; panel: ReactNode }[];
  toc?: boolean;
}) {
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
