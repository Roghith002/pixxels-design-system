'use client';
import { Fragment, useEffect, useRef, useState } from 'react';
import { asset } from '@/lib/base';
import { Badge, Button, Checkbox, Radio, Toggle, TextField, Alert, Tabs, TabList, Tab } from './ui';

const FAMILIES = [
  {
    n: '01',
    t: 'Actions',
    names: 'Button · IconButton · ButtonDropdown',
    href: '/docs/components/#g-Actions',
    cta: 'Browse actions',
  },
  {
    n: '02',
    t: 'Inputs',
    names: 'TextField · TextArea · SearchField · ChipInput',
    href: '/docs/components/#g-Inputs',
    cta: 'Browse inputs',
  },
  {
    n: '03',
    t: 'Selection',
    names: 'Checkbox · Radio · Toggle · NumberStepper',
    href: '/docs/components/#g-Inputs',
    cta: 'Browse selection controls',
  },
  {
    n: '04',
    t: 'Data display',
    names: 'Badge · Chip · Avatar · Table',
    href: '/docs/components/#g-Display',
    cta: 'Browse data display',
  },
  {
    n: '05',
    t: 'Feedback',
    names: 'Alert · Toast · Tooltip · Drawer',
    href: '/docs/components/#g-Feedback%20and%20overlays',
    cta: 'Browse feedback',
  },
  {
    n: '06',
    t: 'Navigation',
    names: 'Tabs · Breadcrumbs · Sidebar · Pagination',
    href: '/docs/components/#g-Navigation',
    cta: 'Browse navigation',
  },
] as const;

function Preview({ i }: { i: number }) {
  const [tab, setTab] = useState('overview');
  if (i === 0)
    return (
      <div className="cp__row">
        <Button variant="filled" size="md" tabIndex={-1}>
          Create
        </Button>
        <Button variant="tonal" size="md" tabIndex={-1}>
          Save
        </Button>
        <Button variant="outline" size="md" tabIndex={-1}>
          Cancel
        </Button>
        <Button variant="text" size="md" tabIndex={-1}>
          Learn more
        </Button>
      </div>
    );
  if (i === 1)
    return (
      <div className="cp__wide">
        <TextField
          label="Email"
          placeholder="name@company.com"
          supportingText="We never share it."
          tabIndex={-1}
          readOnly
        />
      </div>
    );
  if (i === 2)
    return (
      <div className="cp__row cp__row--lg">
        <Checkbox defaultChecked aria-label="Checkbox" tabIndex={-1} />
        <Radio value="a" name="cp-radio" checked readOnly aria-label="Radio" tabIndex={-1} />
        <Toggle defaultChecked aria-label="Toggle" tabIndex={-1} />
      </div>
    );
  if (i === 3)
    return (
      <div className="cp__row">
        <Badge type="success">Active</Badge>
        <Badge type="info">Draft</Badge>
        <Badge type="warning">Pending</Badge>
        <Badge type="error">Failed</Badge>
      </div>
    );
  if (i === 4)
    return (
      <div className="cp__wide">
        <Alert status="success" heading="Changes saved" onClose={() => undefined}>
          Your tokens are published and ready to use.
        </Alert>
      </div>
    );
  return (
    <div className="cp__wide">
      <Tabs value={tab} onValueChange={(v: string) => setTab(v)}>
        <TabList aria-label="Example tabs">
          <Tab value="overview">Overview</Tab>
          <Tab value="usage">Usage</Tab>
          <Tab value="code">Code</Tab>
        </TabList>
      </Tabs>
    </div>
  );
}

export function ComponentsSection() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      !('IntersectionObserver' in window)
    )
      return;
    el.classList.add('is-armed');
    const io = new IntersectionObserver(
      (es) => {
        if (es.some((e) => e.isIntersecting)) {
          el.classList.add('is-in');
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el.querySelector('.st__h') ?? el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className="st cp" id="components" aria-labelledby="cp-h">
      <div className="st__head">
        <div>
          <span className="st__label">Components</span>
          <h2 id="cp-h" className="st__h">
            Everything a screen needs. Already built.
          </h2>
        </div>
        <p className="st__lede">
          Each one is built from the same tokens and works the same in Figma and in React.
        </p>
      </div>
      <ul className="st__paths">
        {FAMILIES.map((f, i) => (
          <Fragment key={f.t}>
            {i % 3 === 0 && (
              <li className="cp__band">
                <span>{i === 0 ? 'Give input' : 'Show and guide'}</span>
                <span aria-hidden="true">
                  [{String(i + 1).padStart(2, '0')}–{String(i + 3).padStart(2, '0')}]
                </span>
              </li>
            )}
            <li
              className={`st__path cp__c${i % 3}`}
              style={{ ['--i' as string]: i % 3 } as React.CSSProperties}
            >
              <div className="st__row">
                <span className="st__rl">{f.t}</span>
                <span className="st__rn" aria-hidden="true">
                  [{f.n}]
                </span>
              </div>
              <div className="st__fig" aria-hidden="true">
                <i className="st__x st__x--tl" />
                <i className="st__x st__x--tr" />
                <i className="st__x st__x--bl" />
                <i className="st__x st__x--br" />
                <i className="st__dot" />
                <div className="st__preview" inert>
                  <Preview i={i} />
                </div>
              </div>
              <div className="st__body">
                <p>{f.names}</p>
                <a className="st__cta" href={asset(f.href)}>
                  {f.cta}
                  <span aria-hidden="true"> →</span>
                </a>
              </div>
            </li>
          </Fragment>
        ))}
      </ul>
    </section>
  );
}
