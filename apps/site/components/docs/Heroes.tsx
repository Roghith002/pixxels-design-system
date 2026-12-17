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
import { Cube, Dashboard, GearSix, House, Plus, PxIcon, UsersThree, X } from '../icons';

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

/** A dialog built the way the design system builds its panels: header, body, footer, same tokens. */
function Modal({
  title,
  children,
  primary = 'Save',
  secondary = 'Cancel',
  width = 440,
  footer,
}: {
  title: string;
  children: ReactNode;
  primary?: string;
  secondary?: string | null;
  width?: number;
  footer?: ReactNode;
}) {
  return (
    <div className="dx-md" style={{ width: `min(100%, ${width}px)` }}>
      <div className="dx-md__header">
        <p className="dx-md__title">{title}</p>
        <span className="dx-md__close">
          <PxIcon icon={X} size={24} />
        </span>
      </div>
      <div className="dx-md__body">{children}</div>
      <div className="dx-md__footer">
        {footer ?? (
          <>
            {secondary && <Button variant="outline">{secondary}</Button>}
            <Button>{primary}</Button>
          </>
        )}
      </div>
    </div>
  );
}
const P = ({ children }: { children: ReactNode }) => <p className="dx-md__text">{children}</p>;

const PEOPLE = ['Ada Lovelace', 'Grace Hopper', 'Alan Turing'];

/** The scene for each component page: the component, inside a dialog, as it would appear in an app. */
const SCENES: Record<string, ReactNode> = {
  button: (
    <Modal
      title="Invite a teammate"
      footer={
        <>
          <Button variant="text">Learn more</Button>
          <Button variant="outline">Cancel</Button>
          <Button leftIcon={Plus}>Send invite</Button>
        </>
      }
    >
      <P>They will get an email with a link to join your project.</P>
    </Modal>
  ),
  alert: (
    <Modal title="Delete project" primary="Delete">
      <Alert status="warning" heading="This can't be undone">
        All files and comments in this project will be removed.
      </Alert>
      <P>Type the project name to confirm that you want to delete it.</P>
    </Modal>
  ),
  avatar: (
    <Modal title="Share project" primary="Done" secondary={null}>
      <P>People with access to this project.</P>
      {PEOPLE.map((n, i) => (
        <div className="dx-md__person" key={n}>
          <Avatar name={n} />
          <span>
            <b>{n}</b>
            <small>{i === 0 ? 'Owner' : 'Can edit'}</small>
          </span>
        </div>
      ))}
    </Modal>
  ),
  badge: (
    <Modal title="Order #1042" primary="Close" secondary={null}>
      <div className="dx-md__row">
        <span>Payment</span>
        <Badge type="success" icon={Plus}>
          Paid
        </Badge>
      </div>
      <div className="dx-md__row">
        <span>Shipping</span>
        <Badge type="warning">Pending</Badge>
      </div>
      <div className="dx-md__row">
        <span>Unread messages</span>
        <IndicatorBadge size="lg" count={12} />
      </div>
    </Modal>
  ),
  breadcrumbs: (
    <Modal title="Move to folder" primary="Move here">
      <P>Choose where to put this file.</P>
      <Breadcrumbs items={TRAIL} />
    </Modal>
  ),
  'button-dropdown': (
    <Modal
      title="Export report"
      footer={
        <>
          <Button variant="outline">Cancel</Button>
          <ButtonDropdown items={ITEMS} onSelect={noop}>
            Export as
          </ButtonDropdown>
        </>
      }
    >
      <P>Your weekly report will include all charts and tables.</P>
    </Modal>
  ),
  'carousel-banner': (
    <Modal title="What's new" primary="Got it" secondary={null} width={480}>
      <CarouselBanner
        slides={[slide(1, 'primary-500'), slide(2, 'info-500'), slide(3, 'success-500')]}
        autoPlay={false}
        label="Announcements"
      />
    </Modal>
  ),
  checkbox: (
    <Modal title="Before you continue" primary="Continue">
      <Checkbox label="I agree to the terms of service" defaultChecked />
      <Checkbox label="Send me product updates" />
    </Modal>
  ),
  chip: (
    <Modal title="Filter results" primary="Apply">
      <P>Show projects tagged with:</P>
      <div className="dx-bhero__line">
        <Chip leadingIcon={Plus} onRemove={noop}>
          Design
        </Chip>
        <Chip onRemove={noop}>Code</Chip>
        <Chip>Research</Chip>
      </div>
    </Modal>
  ),
  'chip-input': (
    <Modal title="Add tags" primary="Save">
      <ChipInput label="Tags" value={['Design', 'Code']} onChange={noop} />
    </Modal>
  ),
  'date-picker': (
    <Modal title="Schedule post" primary="Schedule" width={400}>
      <DatePicker value={null} onChange={noop} />
    </Modal>
  ),
  drawer: (
    <div className="dx-md dx-md--drawer">
      <div className="dx-md__header">
        <p className="dx-md__title">Edit profile</p>
        <span className="dx-md__close">
          <PxIcon icon={X} size={24} />
        </span>
      </div>
      <div className="dx-md__body">
        <TextField label="Full name" placeholder="Ada Lovelace" />
        <P>Your changes are saved when you press Save.</P>
      </div>
      <div className="dx-md__footer dx-md__footer--end">
        <Button variant="outline">Cancel</Button>
        <Button>Save</Button>
      </div>
    </div>
  ),
  'file-upload': (
    <Modal title="Upload files" primary="Upload">
      <FileUpload onFilesSelected={noop} helpText="PNG or PDF, up to 5 MB" />
    </Modal>
  ),
  'multi-select': (
    <Modal title="Invite teams" primary="Send invites">
      <MultiSelect label="Teams" options={OPTS} value={['design', 'ship']} onChange={noop} />
    </Modal>
  ),
  'number-stepper': (
    <Modal title="Add seats" primary="Update plan">
      <NumberStepper label="Seats" value={3} onChange={noop} />
      <P>Each seat is billed monthly.</P>
    </Modal>
  ),
  pagination: (
    <Modal title="Activity log" primary="Close" secondary={null} width={480}>
      {['Ada edited Home', 'Grace added a comment', 'Alan renamed a file'].map((t) => (
        <div className="dx-md__row" key={t}>
          <span>{t}</span>
        </div>
      ))}
      <Pagination page={2} pageCount={4} onPageChange={noop} />
    </Modal>
  ),
  radio: (
    <Modal title="Choose a plan" primary="Continue">
      <RadioGroup label="Plan" value="b" onChange={noop}>
        <Radio value="a" label="Free" />
        <Radio value="b" label="Team" />
        <Radio value="c" label="Business" />
      </RadioGroup>
    </Modal>
  ),
  'search-field': (
    <Modal title="Search projects" primary="Open" secondary="Close">
      <SearchField value="" onChange={noop} withButton placeholder="Search" />
    </Modal>
  ),
  select: (
    <Modal title="Move project" primary="Move">
      <Select label="Team" options={OPTS} value="build" onChange={noop} />
    </Modal>
  ),
  sidebar: (
    <Modal title="Navigation" primary="Done" secondary={null} width={360}>
      <div className="dx-bhero__bare--side">
        <Sidebar
          header={<SidebarToggle logo={<Cube size={20} weight="fill" />} title="Pixxels" />}
          footer={<SidebarItem icon={GearSix} label="Settings" />}
        >
          <SidebarItem icon={House} label="Home" selected />
          <SidebarItem icon={Dashboard} label="Dashboard" />
          <SidebarItem icon={UsersThree} label="Team" />
        </Sidebar>
      </div>
    </Modal>
  ),
  table: (
    <Modal title="Team members" primary="Invite" secondary="Close" width={520}>
      <Table<Row> columns={COLS} rows={ROWS} getRowId={(r) => r.id} selectable />
    </Modal>
  ),
  tabs: (
    <Modal title="Project settings" primary="Save">
      <Tabs defaultValue="a">
        <TabList aria-label="Settings">
          <Tab value="a">General</Tab>
          <Tab value="b" badge={3}>
            Members
          </Tab>
          <Tab value="c">Billing</Tab>
        </TabList>
      </Tabs>
      <P>Change the name and description of this project.</P>
    </Modal>
  ),
  'text-area': (
    <Modal title="Send feedback" primary="Send">
      <TextArea label="Your feedback" supportingText="We read every message." rows={3} />
    </Modal>
  ),
  'text-field': (
    <Modal title="Create project" primary="Create">
      <TextField
        label="Project name"
        placeholder="Enter a name"
        supportingText="You can rename it later."
      />
    </Modal>
  ),
  toast: (
    <Modal title="After you save" primary="Got it" secondary={null}>
      <P>A short message confirms the action and offers an undo.</P>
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
    </Modal>
  ),
  toggle: (
    <Modal title="Notifications" primary="Save">
      <Toggle label="Email alerts" defaultChecked />
      <Toggle label="Push notifications" />
    </Modal>
  ),
  tooltip: (
    <Modal title="Share page" primary="Copy link">
      <P>Give someone view access to this page.</P>
      <div className="dx-bhero__tip">
        <Tooltip content="Copy the link" description="Anyone with the link can view." open>
          <Button variant="outline">Share</Button>
        </Tooltip>
      </div>
    </Modal>
  ),
  'advanced-search': (
    <Modal title="Find people" primary="Search" secondary="Clear">
      <AdvancedSearch
        categories={CATS}
        category="name"
        onCategoryChange={noop}
        value=""
        onChange={noop}
      />
    </Modal>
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
