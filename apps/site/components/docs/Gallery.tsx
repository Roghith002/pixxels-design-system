'use client';
import Link from 'next/link';
import { useMemo, useState } from 'react';
import { COMPONENT_CATS, COMPONENT_LIST, type ComponentCard } from '@/lib/docs';
import {
  Alert,
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  Checkbox,
  Chip,
  ChipInput,
  IconButton,
  MultiSelect,
  NumberStepper,
  Pagination,
  Radio,
  RadioGroup,
  SearchField,
  Select,
  Tab,
  TabList,
  Tabs,
  TextArea,
  TextField,
  Toggle,
} from '../ui';
import { asset } from '@/lib/base';
import { CaretDown, Plus, DotsThreeVertical, MagnifyingGlass } from '../icons';

const noop = () => {};
const OPTS = [
  { value: 'a', label: 'Design' },
  { value: 'b', label: 'Build' },
];

/** A small, still picture of each component. The real component is drawn, but cannot be clicked. */
function Preview({ pv }: { pv: string }) {
  switch (pv) {
    case 'button':
      return (
        <>
          <Button size="sm">Create</Button>
          <Button size="sm" variant="outline">
            Cancel
          </Button>
        </>
      );
    case 'iconbutton':
      return (
        <>
          <IconButton icon={Plus} label="Add" />
          <IconButton icon={DotsThreeVertical} label="More" variant="tonal" />
        </>
      );
    case 'buttondropdown':
      return (
        <Button variant="outline" rightIcon={CaretDown}>
          Actions
        </Button>
      );
    case 'textfield':
      return <TextField label="Name" placeholder="Ada Lovelace" readOnly />;
    case 'textarea':
      return <TextArea label="Notes" placeholder="Write here" rows={2} readOnly />;
    case 'chipinput':
      return <ChipInput label="Tags" value={['Design', 'Code']} onChange={noop} />;
    case 'search':
      return <SearchField value="" onChange={noop} label="Search" placeholder="Search" size="sm" />;
    case 'stepper':
      return <NumberStepper label="Seats" value={3} onChange={noop} />;
    case 'select':
      return <Select label="Team" options={OPTS} value="a" onChange={noop} />;
    case 'multiselect':
      return <MultiSelect label="Teams" options={OPTS} value={['a']} onChange={noop} />;
    case 'checkbox':
      return (
        <div className="dx-g__col">
          <Checkbox label="Email me" defaultChecked />
          <Checkbox label="Text me" />
        </div>
      );
    case 'radio':
      return (
        <RadioGroup label="Plan" value="b" onChange={noop} vertical>
          <Radio value="a" label="Free" />
          <Radio value="b" label="Team" />
        </RadioGroup>
      );
    case 'toggle':
      return <Toggle label="Notifications" defaultChecked />;
    case 'tabs':
      return (
        <Tabs defaultValue="a">
          <TabList aria-label="Example">
            <Tab value="a">Overview</Tab>
            <Tab value="b">Activity</Tab>
          </TabList>
        </Tabs>
      );
    case 'breadcrumbs':
      return <Breadcrumbs items={[{ label: 'Home' }, { label: 'Team' }, { label: 'Ada' }]} />;
    case 'pagination':
      return <Pagination page={2} pageCount={5} onPageChange={noop} />;
    case 'badge':
      return (
        <>
          <Badge type="success">Active</Badge>
          <Badge type="warning">Pending</Badge>
        </>
      );
    case 'avatar':
      return (
        <>
          <Avatar name="Ada Lovelace" />
          <Avatar name="Grace Hopper" size="lg" />
        </>
      );
    case 'chip':
      return (
        <>
          <Chip>Design</Chip>
          <Chip onRemove={noop}>Code</Chip>
        </>
      );
    case 'alert':
      return (
        <Alert status="info" heading="Heads up">
          A short message.
        </Alert>
      );
    /* Larger components: a simple drawing in the same colours. */
    case 'datepicker':
      return (
        <div className="wf wf-cal" aria-hidden="true">
          {Array.from({ length: 21 }, (_, i) => (
            <i key={i} className={i === 9 ? 'is-on' : ''} />
          ))}
        </div>
      );
    case 'fileupload':
      return (
        <div className="wf wf-drop" aria-hidden="true">
          <i />
          <b />
        </div>
      );
    case 'sidebar':
      return (
        <div className="wf wf-side" aria-hidden="true">
          <i className="is-on" />
          <i />
          <i />
          <i />
        </div>
      );
    case 'advsearch':
      return (
        <div className="wf wf-adv" aria-hidden="true">
          <span>
            All <CaretDown size={12} />
          </span>
          <i />
          <b>
            <MagnifyingGlass size={14} />
          </b>
        </div>
      );
    case 'table':
      return (
        <div className="wf wf-table" aria-hidden="true">
          {[0, 1, 2, 3].map((r) => (
            <div key={r} className={r === 0 ? 'is-head' : ''}>
              <i />
              <i />
              <i />
            </div>
          ))}
        </div>
      );
    case 'slot':
      return (
        <div className="wf wf-slot" aria-hidden="true">
          <span>Swap with another component</span>
        </div>
      );
    case 'overlay':
      return (
        <div className="wf wf-over" aria-hidden="true">
          <i />
          <b />
        </div>
      );
    case 'carousel':
      return (
        <div className="wf wf-car" aria-hidden="true">
          <b style={{ backgroundImage: `url(${asset('/carousel/banner-2.jpg')})` }} />
          <span>
            <i className="is-on" />
            <i />
            <i />
          </span>
        </div>
      );
    case 'toast':
      return (
        <div className="wf wf-toast" aria-hidden="true">
          <i />
          <span />
          <b />
        </div>
      );
    case 'tooltip':
      return (
        <div className="wf wf-tip" aria-hidden="true">
          <span>Save changes</span>
          <i />
        </div>
      );
    case 'drawer':
      return (
        <div className="wf wf-drawer" aria-hidden="true">
          <i />
          <b />
        </div>
      );
    default:
      return null;
  }
}

function Card({ c }: { c: ComponentCard }) {
  const inner = (
    <>
      <div className="dx-g__pv" aria-hidden="true">
        <div
          className={`dx-g__pvi${c.pv === 'pagination' ? ' dx-g__pvi--zoom' : ''}`}
          {...({ inert: true } as object)}
        >
          <Preview pv={c.pv} />
        </div>
      </div>
      <div className="dx-g__t">
        <b>{c.name}</b>
        <em className={c.slug ? 'is-doc' : ''}>{c.slug ? 'Docs' : 'Docs soon'}</em>
      </div>
      <p>{c.desc}</p>
    </>
  );
  return c.slug ? (
    <Link className="dx-g__card" href={`/docs/${c.slug}/`}>
      {inner}
    </Link>
  ) : (
    <div className="dx-g__card is-soon">{inner}</div>
  );
}

export default function Gallery() {
  const [q, setQ] = useState('');
  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return COMPONENT_LIST.filter(
      (c) => !s || `${c.name} ${c.desc} ${c.cat}`.toLowerCase().includes(s),
    );
  }, [q]);
  return (
    <div className="dx-g">
      <div className="dx-g__bar">
        <input
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Filter components"
          aria-label="Filter components"
        />
        <span>{shown.length} components</span>
      </div>
      {COMPONENT_CATS.map((cat) => {
        const items = shown.filter((c) => c.cat === cat);
        if (!items.length) return null;
        return (
          <section key={cat} aria-labelledby={`g-${cat}`}>
            <h2 id={`g-${cat}`}>{cat}</h2>
            <div className="dx-g__grid">
              {items.map((c) => (
                <Card key={c.name} c={c} />
              ))}
            </div>
          </section>
        );
      })}
      {shown.length === 0 && (
        <p className="dx-mute">No component matches that. Try another word.</p>
      )}
    </div>
  );
}
