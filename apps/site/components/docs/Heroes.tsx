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
import { Cube, Dashboard, GearSix, House, Plus, UsersThree } from '../icons';
import { DrawerFigure } from './Figures';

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

/** A white card with a short title, for components that sit inside a form or dialog. */
function Card({ title, sub, children }: { title: string; sub?: string; children: ReactNode }) {
  return (
    <div className="dx-bhero__card dx-bhero__card--form">
      <b>{title}</b>
      {sub && <p>{sub}</p>}
      <div className="dx-bhero__stack">{children}</div>
    </div>
  );
}

/** The scene for each component page. Each shows the real component, as it would appear in an app. */
const SCENES: Record<string, ReactNode> = {
  alert: (
    <div className="dx-bhero__bare">
      <Alert status="info" heading="Your trial ends in 3 days">
        Add a payment method to keep your projects.
      </Alert>
    </div>
  ),
  avatar: (
    <Card title="Project members" sub="People who can edit this project.">
      <div className="dx-bhero__line">
        <AvatarGroup>
          <Avatar name="Ada Lovelace" />
          <Avatar name="Grace Hopper" />
          <Avatar name="Alan Turing" />
        </AvatarGroup>
        <Avatar name="Katherine Johnson" size="lg" />
      </div>
    </Card>
  ),
  badge: (
    <Card title="Order #1042" sub="Placed on 14 March.">
      <div className="dx-bhero__line">
        <Badge type="success" icon={Plus}>
          Active
        </Badge>
        <Badge type="warning">Pending</Badge>
        <IndicatorBadge size="lg" count={12} />
      </div>
    </Card>
  ),
  breadcrumbs: (
    <Card title="Where you are" sub="Jump back to any earlier page.">
      <Breadcrumbs items={TRAIL} />
    </Card>
  ),
  'button-dropdown': (
    <Card title="Weekly report" sub="Last edited yesterday.">
      <div className="dx-bhero__line">
        <ButtonDropdown variant="outline" items={ITEMS} onSelect={noop}>
          Actions
        </ButtonDropdown>
        <Button>Share</Button>
      </div>
    </Card>
  ),
  'carousel-banner': (
    <div className="dx-bhero__bare dx-bhero__bare--wide">
      <CarouselBanner
        slides={[slide(1, 'primary-500'), slide(2, 'info-500'), slide(3, 'success-500')]}
        autoPlay={false}
        label="Promotions"
      />
    </div>
  ),
  checkbox: (
    <Card title="Almost there" sub="Review and confirm to continue.">
      <Checkbox label="I agree to the terms" defaultChecked />
      <Checkbox label="Send me product updates" />
    </Card>
  ),
  chip: (
    <Card title="Filter by topic" sub="Pick one or more.">
      <div className="dx-bhero__line">
        <Chip leadingIcon={Plus} onRemove={noop}>
          Design
        </Chip>
        <Chip onRemove={noop}>Code</Chip>
        <Chip>Research</Chip>
      </div>
    </Card>
  ),
  'chip-input': (
    <Card title="Tag your post" sub="Press enter after each tag.">
      <ChipInput label="Tags" value={['Design', 'Code']} onChange={noop} />
    </Card>
  ),
  'date-picker': (
    <div className="dx-bhero__bare dx-bhero__bare--fit">
      <DatePicker value={null} onChange={noop} />
    </div>
  ),
  drawer: (
    <div className="dx-bhero__bare dx-bhero__bare--fit">
      <DrawerFigure />
    </div>
  ),
  'file-upload': (
    <Card title="Add your files" sub="Drop them here or browse.">
      <FileUpload onFilesSelected={noop} helpText="PNG or PDF, up to 5 MB" />
    </Card>
  ),
  'multi-select': (
    <Card title="Invite your teams" sub="They will get access to this project.">
      <MultiSelect label="Teams" options={OPTS} value={['design', 'ship']} onChange={noop} />
    </Card>
  ),
  'number-stepper': (
    <Card title="Your plan" sub="Seats are billed monthly.">
      <NumberStepper label="Seats" value={3} onChange={noop} />
    </Card>
  ),
  pagination: (
    <Card title="Search results" sub="Showing 11 to 20 of 58.">
      <Pagination page={2} pageCount={4} onPageChange={noop} />
    </Card>
  ),
  radio: (
    <Card title="Choose a plan" sub="You can change it later.">
      <RadioGroup label="Plan" value="b" onChange={noop}>
        <Radio value="a" label="Free" />
        <Radio value="b" label="Team" />
        <Radio value="c" label="Business" />
      </RadioGroup>
    </Card>
  ),
  'search-field': (
    <Card title="Find anything" sub="Search across all your projects.">
      <SearchField value="" onChange={noop} withButton placeholder="Search" />
    </Card>
  ),
  select: (
    <Card title="Move to a team" sub="Pick where this project lives.">
      <Select label="Team" options={OPTS} value="build" onChange={noop} />
    </Card>
  ),
  sidebar: (
    <div className="dx-bhero__bare dx-bhero__bare--side">
      <Sidebar
        header={<SidebarToggle logo={<Cube size={20} weight="fill" />} title="Pixxels" />}
        footer={<SidebarItem icon={GearSix} label="Settings" />}
      >
        <SidebarItem icon={House} label="Home" selected />
        <SidebarItem icon={Dashboard} label="Dashboard" />
        <SidebarItem icon={UsersThree} label="Team" />
      </Sidebar>
    </div>
  ),
  table: (
    <div className="dx-bhero__bare dx-bhero__bare--wide">
      <Table<Row> heading="People" columns={COLS} rows={ROWS} getRowId={(r) => r.id} selectable />
    </div>
  ),
  tabs: (
    <Card title="Project" sub="Everything about this project in one place.">
      <Tabs defaultValue="a">
        <TabList aria-label="Project">
          <Tab value="a">Overview</Tab>
          <Tab value="b" badge={3}>
            Activity
          </Tab>
          <Tab value="c">Files</Tab>
        </TabList>
      </Tabs>
    </Card>
  ),
  'text-area': (
    <Card title="Leave a note" sub="Your team will see it.">
      <TextArea label="Notes" supportingText="Visible to your team." rows={3} />
    </Card>
  ),
  'text-field': (
    <Card title="Create a project" sub="You can rename it later.">
      <TextField
        label="Project name"
        placeholder="Enter a name"
        supportingText="Shown on your dashboard."
      />
    </Card>
  ),
  toast: (
    <div className="dx-bhero__bare">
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
  ),
  toggle: (
    <Card title="Notifications" sub="Choose how we reach you.">
      <Toggle label="Email alerts" defaultChecked />
      <Toggle label="Push notifications" />
    </Card>
  ),
  tooltip: (
    <Card title="Share this page" sub="Give someone view access.">
      <div className="dx-bhero__tip">
        <Tooltip content="Copy the link" description="Anyone with the link can view." open>
          <Button variant="outline">Share</Button>
        </Tooltip>
      </div>
    </Card>
  ),
  'advanced-search': (
    <Card title="People" sub="Search by name, email or team.">
      <AdvancedSearch
        categories={CATS}
        category="name"
        onCategoryChange={noop}
        value=""
        onChange={noop}
      />
    </Card>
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
    <div className="dx-bhero" aria-label={`${title}, shown in use`}>
      <i className="dx-bhero__a" aria-hidden="true" />
      <i className="dx-bhero__b" aria-hidden="true" />
      <div className="dx-bhero__scene" inert>
        {scene}
      </div>
    </div>
  );
}
