'use client';
import type { ReactNode } from 'react';
import {
  AdvancedSearch,
  Alert,
  Avatar,
  AvatarGroup,
  Badge,
  Breadcrumbs,
  Button,
  ButtonDropdown,
  CarouselBanner,
  Checkbox,
  Chip,
  ChipInput,
  DatePicker,
  FileUpload,
  IndicatorBadge,
  MultiSelect,
  NumberStepper,
  Pagination,
  Radio,
  RadioGroup,
  SearchField,
  Select,
  Sidebar,
  SidebarItem,
  SidebarToggle,
  Tab,
  TabList,
  Table,
  Tabs,
  TextArea,
  TextField,
  Toast,
  Toggle,
  Tooltip,
} from '../ui';
import {
  Cube,
  Dashboard,
  GearSix,
  House,
  MagnifyingGlass,
  Plus,
  PxIcon,
  UsersThree,
  X,
} from '../icons';

const noop = () => {};
const OPTS = [
  { value: 'design', label: 'Design' },
  { value: 'build', label: 'Build' },
  { value: 'ship', label: 'Ship' },
];
const ITEMS = [
  { value: 'edit', label: 'Edit' },
  { value: 'duplicate', label: 'Duplicate' },
  { value: 'archive', label: 'Archive' },
];
const CATS = [
  { value: 'name', label: 'Name' },
  { value: 'email', label: 'Email' },
  { value: 'team', label: 'Team' },
];
const TRAIL = [
  { label: 'Home', href: '#' },
  { label: 'Teams', href: '#' },
  { label: 'Design', href: '#' },
  { label: 'Button' },
];
type Row = { id: string; name: string; role: string };
const ROWS: Row[] = [
  { id: '1', name: 'Ada Lovelace', role: 'Engineer' },
  { id: '2', name: 'Grace Hopper', role: 'Designer' },
  { id: '3', name: 'Alan Turing', role: 'Researcher' },
];
const COLS = [
  { key: 'name', header: 'Name', cell: (r: Row) => r.name },
  { key: 'role', header: 'Role', cell: (r: Row) => r.role },
];
const slide = (n: number, c: string) => (
  <div
    key={n}
    style={{
      display: 'grid',
      placeItems: 'center',
      height: 150,
      background: `var(--px-color-${c})`,
      color: 'var(--px-color-white)',
      fontSize: 22,
      fontWeight: 700,
    }}
  >
    Summer sale {n}
  </div>
);

const NAV = [
  [House, 'Home'],
  [Dashboard, 'Projects'],
  [UsersThree, 'Team'],
  [GearSix, 'Settings'],
] as const;

/** A web dashboard: left navigation, top bar, page header with actions, then the page. */
function Dash({
  title,
  active = 'Projects',
  actions,
  crumbs,
  children,
  over,
  cols,
  side,
}: {
  title: string;
  active?: string;
  actions?: ReactNode;
  crumbs?: ReactNode;
  children?: ReactNode;
  over?: ReactNode;
  cols?: boolean;
  side?: ReactNode;
}) {
  return (
    <div className="dx-sd">
      {side ?? (
        <div className="dx-sd__nav" aria-hidden="true">
          <span className="dx-sd__logo">
            <Cube size={18} weight="fill" /> Pixxels
          </span>
          {NAV.map(([Ic, l]) => (
            <span key={l} className={`dx-sd__link${l === active ? ' is-on' : ''}`}>
              <PxIcon icon={Ic} size={18} /> {l}
            </span>
          ))}
        </div>
      )}
      <div className="dx-sd__main">
        <div className="dx-sd__top">
          <span className="dx-sd__crumb">{crumbs ?? `Workspace / ${title}`}</span>
          <Avatar name="Ada Lovelace" size="sm" />
        </div>
        <div className="dx-sd__pagehead">
          <h3>{title}</h3>
          <div className="dx-sd__acts">{actions}</div>
        </div>
        <div className={`dx-sd__body${cols ? ' dx-sd__body--cols' : ''}`}>{children}</div>
      </div>
      {over}
    </div>
  );
}

/** A website: top navigation, then a centred section. */
function Site({ heading, sub, children }: { heading: string; sub?: string; children?: ReactNode }) {
  return (
    <div className="dx-sd dx-sd--site">
      <div className="dx-sd__sitebar">
        <span className="dx-sd__logo" style={{ padding: 0 }}>
          <Cube size={18} weight="fill" /> Pixxels
        </span>
        <nav aria-hidden="true">
          <span>Product</span>
          <span>Pricing</span>
          <span>Docs</span>
        </nav>
        <Button variant="text" size="sm">
          Sign in
        </Button>
        <Button size="sm">Get started</Button>
      </div>
      <div className="dx-sd__sec">
        <h3>{heading}</h3>
        {sub && <p>{sub}</p>}
        {children}
      </div>
    </div>
  );
}

function Row({
  lead,
  title,
  sub,
  trail,
}: {
  lead?: ReactNode;
  title: string;
  sub?: string;
  trail?: ReactNode;
}) {
  return (
    <div className="dx-sd__row">
      {lead}
      <span className="dx-sd__txt">
        <b>{title}</b>
        {sub && <small>{sub}</small>}
      </span>
      {trail}
    </div>
  );
}
const Lbl = ({ children }: { children: ReactNode }) => <p className="dx-sd__label">{children}</p>;
const PEOPLE = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing', 'Katherine Johnson'];
const PROJECTS = ['Website redesign', 'Mobile app', 'Brand guidelines'];
const Stats = () => (
  <div className="dx-sd__stats">
    {[
      ['Open', '24'],
      ['Done', '112'],
      ['Overdue', '3'],
    ].map(([l, v]) => (
      <span className="dx-sd__stat" key={l}>
        <small>{l}</small>
        <b>{v}</b>
      </span>
    ))}
  </div>
);
const NewBtn = () => (
  <Button size="sm" leftIcon={Plus}>
    New
  </Button>
);

/** The scene for each component page: a web screen from a product or site, with the real component on it. */
const SCENES: Record<string, ReactNode> = {
  button: (
    <Site
      heading="Build faster with Pixxels"
      sub="A design system of ready-made components that follow your brand."
    >
      <div className="dx-bhero__line" style={{ justifyContent: 'center' }}>
        <Button size="lg" leftIcon={Plus}>
          Get started
        </Button>
        <Button size="lg" variant="outline">
          View docs
        </Button>
        <Button size="lg" variant="text">
          Learn more
        </Button>
      </div>
    </Site>
  ),
  alert: (
    <Dash title="Projects" actions={<NewBtn />}>
      <Alert status="info" heading="Your trial ends in 3 days">
        Add a payment method to keep your projects.
      </Alert>
      <Stats />
      {PROJECTS.slice(0, 2).map((n) => (
        <Row key={n} title={n} sub="Edited yesterday" />
      ))}
    </Dash>
  ),
  avatar: (
    <Dash
      title="Team"
      active="Team"
      actions={
        <AvatarGroup>
          {PEOPLE.slice(0, 3).map((n) => (
            <Avatar key={n} name={n} />
          ))}
        </AvatarGroup>
      }
    >
      <Lbl>Members</Lbl>
      {PEOPLE.map((n, i) => (
        <Row key={n} lead={<Avatar name={n} />} title={n} sub={i === 0 ? 'Owner' : 'Can edit'} />
      ))}
    </Dash>
  ),
  badge: (
    <Dash title="Orders" active="Home" actions={<NewBtn />}>
      <Stats />
      {[
        ['Order #1042', 'Paid', 'success'],
        ['Order #1041', 'Pending', 'warning'],
        ['Order #1040', 'Failed', 'error'],
      ].map(([t, b, ty]) => (
        <Row
          key={t}
          title={t}
          sub="14 March"
          trail={<Badge type={ty as 'success' | 'warning' | 'error'}>{b}</Badge>}
        />
      ))}
    </Dash>
  ),
  'button-dropdown': (
    <Dash
      title="Weekly report"
      actions={
        <>
          <ButtonDropdown size="sm" variant="outline" items={ITEMS} onSelect={noop}>
            Export as
          </ButtonDropdown>
          <Button size="sm">Share</Button>
        </>
      }
    >
      <Stats />
      <Row title="Visitors" sub="12,480 this week" />
      <Row title="Sign-ups" sub="842 this week" />
    </Dash>
  ),
  'carousel-banner': (
    <Site heading="Everything you need to ship">
      <div style={{ width: '100%' }}>
        <CarouselBanner
          slides={[slide(1, 'primary-500'), slide(2, 'info-500'), slide(3, 'success-500')]}
          autoPlay={false}
          label="Promotions"
        />
      </div>
    </Site>
  ),
  checkbox: (
    <Site heading="Create your account" sub="Free for teams of up to five.">
      <div className="dx-sd__form">
        <TextField label="Work email" placeholder="name@company.com" />
        <Checkbox label="I agree to the terms of service" defaultChecked />
        <Checkbox label="Send me product updates" />
        <Button>Create account</Button>
      </div>
    </Site>
  ),
  chip: (
    <Dash title="Projects" actions={<NewBtn />}>
      <div className="dx-bhero__line">
        <Chip leadingIcon={Plus} onRemove={noop}>
          Design
        </Chip>
        <Chip onRemove={noop}>Code</Chip>
        <Chip>Research</Chip>
        <Chip>Writing</Chip>
      </div>
      {PROJECTS.map((n) => (
        <Row key={n} title={n} sub="Edited yesterday" />
      ))}
    </Dash>
  ),
  'chip-input': (
    <Dash title="New post" actions={<Button size="sm">Publish</Button>}>
      <TextField label="Title" placeholder="Give it a name" />
      <ChipInput label="Tags" value={['Design', 'Code']} onChange={noop} />
      <TextArea label="Summary" rows={2} />
    </Dash>
  ),
  'date-picker': (
    <Dash title="Schedule post" actions={<Button size="sm">Schedule</Button>}>
      <Lbl>Publish on</Lbl>
      <DatePicker value={null} onChange={noop} />
    </Dash>
  ),
  drawer: (
    <Dash
      title="Team"
      active="Team"
      actions={<NewBtn />}
      over={
        <>
          <div className="dx-sd__dim" />
          <div className="dx-sd__drawer">
            <div className="dx-sd__dh">
              Edit profile <PxIcon icon={X} size={24} />
            </div>
            <div className="dx-sd__body">
              <TextField label="Full name" placeholder="Ada Lovelace" />
              <TextField label="Role" placeholder="Engineer" />
            </div>
          </div>
        </>
      }
    >
      {PEOPLE.map((n) => (
        <Row key={n} lead={<Avatar name={n} />} title={n} sub="Engineering" />
      ))}
    </Dash>
  ),
  'file-upload': (
    <Dash title="Documents" actions={<NewBtn />}>
      <FileUpload onFilesSelected={noop} helpText="PNG or PDF, up to 5 MB" />
    </Dash>
  ),
  'multi-select': (
    <Dash title="Invite people" actions={<Button size="sm">Send invites</Button>}>
      <MultiSelect label="Teams" options={OPTS} value={['design', 'ship']} onChange={noop} />
      <TextField label="Message" placeholder="Add a note" />
    </Dash>
  ),
  'number-stepper': (
    <Site heading="Pick the number of seats" sub="Each seat is billed monthly.">
      <div className="dx-sd__form">
        <NumberStepper label="Seats" value={3} onChange={noop} />
        <Row title="Team plan" sub="3 seats x $12" trail={<b>$36</b>} />
        <Button>Continue</Button>
      </div>
    </Site>
  ),
  pagination: (
    <Dash title="Customers" actions={<NewBtn />}>
      {['Ada Lovelace', 'Grace Hopper'].map((n) => (
        <Row key={n} lead={<Avatar name={n} />} title={n} sub="Joined in March" />
      ))}
      <Pagination page={2} pageCount={4} onPageChange={noop} />
    </Dash>
  ),
  radio: (
    <Site heading="Choose a plan" sub="You can change it later.">
      <div className="dx-sd__form">
        <RadioGroup label="Plan" value="b" onChange={noop}>
          <Radio value="a" label="Free" />
          <Radio value="b" label="Team" />
          <Radio value="c" label="Business" />
        </RadioGroup>
        <Button>Continue</Button>
      </div>
    </Site>
  ),
  'search-field': (
    <Dash title="Search" active="Home">
      <SearchField value="Ada" onChange={noop} placeholder="Search" />
      {PEOPLE.slice(0, 3).map((n) => (
        <Row key={n} lead={<Avatar name={n} />} title={n} sub="Engineering" />
      ))}
    </Dash>
  ),
  select: (
    <Dash title="Settings" active="Settings" actions={<Button size="sm">Save</Button>}>
      <Select label="Team" options={OPTS} value="build" onChange={noop} />
      <Select label="Default folder" options={OPTS} value="ship" onChange={noop} />
      <TextField label="Display name" placeholder="Ada Lovelace" />
    </Dash>
  ),
  sidebar: (
    <Dash
      title="Dashboard"
      active="Home"
      actions={<NewBtn />}
      side={
        <div className="dx-sd__side">
          <Sidebar
            header={<SidebarToggle logo={<Cube size={20} weight="fill" />} title="Pixxels" />}
            footer={<SidebarItem icon={GearSix} label="Settings" />}
          >
            <SidebarItem icon={House} label="Home" selected />
            <SidebarItem icon={Dashboard} label="Dashboard" />
            <SidebarItem icon={UsersThree} label="Team" />
          </Sidebar>
        </div>
      }
    >
      <Stats />
      <Row title="Welcome back" sub="Here is what happened today." />
    </Dash>
  ),
  table: (
    <Dash title="Customers" actions={<NewBtn />}>
      <Table<Row> columns={COLS} rows={ROWS} getRowId={(r) => r.id} selectable />
    </Dash>
  ),
  tabs: (
    <Dash title="Website redesign" actions={<Button size="sm">Share</Button>}>
      <Tabs defaultValue="a">
        <TabList aria-label="Project">
          <Tab value="a">Overview</Tab>
          <Tab value="b" badge={3}>
            Activity
          </Tab>
          <Tab value="c">Files</Tab>
        </TabList>
      </Tabs>
      <Stats />
      <Row title="Next milestone" sub="Launch on 30 March" />
    </Dash>
  ),
  'text-area': (
    <Site heading="Talk to our team" sub="We reply within one working day.">
      <div className="dx-sd__form dx-sd__form--wide">
        <TextField label="Your name" placeholder="Ada Lovelace" />
        <TextArea label="How can we help?" rows={3} supportingText="We read every message." />
        <Button>Send message</Button>
      </div>
    </Site>
  ),
  'text-field': (
    <Site heading="Sign in to Pixxels" sub="Welcome back.">
      <div className="dx-sd__form">
        <TextField label="Email" placeholder="name@company.com" />
        <TextField label="Password" placeholder="Enter your password" />
        <Button>Sign in</Button>
      </div>
    </Site>
  ),
  toast: (
    <Dash
      title="Documents"
      actions={<NewBtn />}
      over={
        <div className="dx-sd__toast">
          <Toast
            status="success"
            action={
              <Button size="sm" variant="text">
                Undo
              </Button>
            }
            onClose={noop}
          >
            Changes saved
          </Toast>
        </div>
      }
    >
      <Stats />
      {['Roadmap', 'Meeting notes'].map((n) => (
        <Row key={n} title={n} sub="Edited today" />
      ))}
    </Dash>
  ),
  toggle: (
    <Dash title="Notifications" active="Settings" actions={<Button size="sm">Save</Button>}>
      <Row title="Email alerts" sub="Daily summary" trail={<Toggle label="" defaultChecked />} />
      <Row title="Push notifications" sub="Mentions and replies" trail={<Toggle label="" />} />
      <Row title="Weekly digest" sub="Sent on Mondays" trail={<Toggle label="" defaultChecked />} />
    </Dash>
  ),
  tooltip: (
    <Dash title="Release notes" actions={<Button size="sm">Edit</Button>}>
      <div style={{ paddingTop: 56 }}>
        <Tooltip content="Copy the link" description="Anyone with the link can view." open>
          <Button variant="outline">Share</Button>
        </Tooltip>
      </div>
      <Row title="Version 0.1.0" sub="First public release." />
    </Dash>
  ),
  'advanced-search': (
    <Dash title="People" active="Team" actions={<NewBtn />}>
      <AdvancedSearch
        categories={CATS}
        category="name"
        onCategoryChange={noop}
        value=""
        onChange={noop}
      />
      {PEOPLE.slice(0, 3).map((n) => (
        <Row key={n} lead={<Avatar name={n} />} title={n} sub="Engineering" />
      ))}
    </Dash>
  ),
  breadcrumbs: (
    <Dash
      title="Button"
      active="Home"
      crumbs={<Breadcrumbs items={TRAIL} />}
      actions={<Button size="sm">Edit</Button>}
    >
      <Row title="Overview" sub="How and when to use a button." />
      <Row title="Examples" sub="Eleven common looks." />
    </Dash>
  ),
};

export function hasHero(slug: string) {
  return slug.replace('components/', '') in SCENES;
}

/** The purple scene at the top of a component page. It is for show, so nothing in it can be used. */
export default function ComponentHero({ slug, title }: { slug: string; title: string }) {
  const scene = SCENES[slug.replace('components/', '')];
  if (!scene) return null;
  return (
    <div className="dx-bhero dx-bhero--mesh" aria-label={`${title}, shown in use`}>
      <div className="dx-bhero__scene" inert>
        {scene}
      </div>
    </div>
  );
}
