'use client';
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { asset } from '@/lib/base';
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
  DatePickerField,
  FileUpload,
  IconButton,
  LabelledAvatar,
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
  TableToolbar,
  Tabs,
  TextArea,
  TextField,
  Toast,
  Toggle,
  Tooltip,
} from '../ui';
import {
  CaretDown,
  CheckCircle,
  Columns,
  Dashboard,
  Faders,
  FunnelSimple,
  GearSix,
  House,
  Link,
  Paper,
  Plus,
  UsersThree,
  X,
  XCircle,
} from '../icons';

/* Each screen is laid out at a real desktop size (1440px wide), then zoomed in on the component it shows. */
const W = 1440;
const H = 1040;

/** How much of the screen to show around the component: [sideways, up and down]. */
const PAD: Record<string, [number, number]> = {
  'button-dropdown': [300, 160],
  'advanced-search': [300, 160],
  tooltip: [300, 200],
  pagination: [300, 220],
  chip: [220, 160],
  tabs: [120, 160],
  breadcrumbs: [240, 160],
  avatar: [240, 140],
  'search-field': [120, 170],
  badge: [64, 64],
};

function Fit({ slug, children }: { slug: string; children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const [t, setT] = useState<{ s: number; x: number; y: number } | null>(null);
  useLayoutEffect(() => {
    const st = stage.current;
    const host = st?.closest('.dx-bhero__scene') as HTMLElement | null;
    if (!st || !host) return;
    const calc = () => {
      const target = st.querySelector('[data-focus]') as HTMLElement | null;
      const hw = host.clientWidth;
      const hh = host.clientHeight;
      if (!target || !hw || !hh) return;
      const prev = st.style.transform;
      st.style.transform = 'none';
      const a = st.getBoundingClientRect();
      const r = target.getBoundingClientRect();
      st.style.transform = prev;
      const [px, py] = PAD[slug] ?? [56, 56];
      const bx = r.left - a.left;
      const by = r.top - a.top;
      const fitW = hw / (r.width + px * 2);
      const fitH = hh / (r.height + py * 2);
      const s = Math.min(1.05, Math.max(0.45, Math.min(fitW, fitH)));
      const viewW = hw / s;
      const viewH = hh / s;
      const cx = bx + r.width / 2;
      const cy = by + r.height / 2;
      const wantL = r.width + px * 2 > viewW ? bx - px : cx - viewW / 2;
      const wantT = r.height + py * 2 > viewH ? by - py : cy - viewH / 2;
      const left = Math.min(Math.max(wantL, 0), Math.max(0, W - viewW));
      const top = Math.min(Math.max(wantT, 0), Math.max(0, H - viewH));
      setT({ s, x: -left * s, y: -top * s });
    };
    calc();
    const ro = new ResizeObserver(calc);
    ro.observe(host);
    window.addEventListener('load', calc);
    document.fonts?.ready.then(calc);
    return () => {
      ro.disconnect();
      window.removeEventListener('load', calc);
    };
  }, [slug]);
  return (
    <div
      ref={stage}
      className="hx"
      style={{
        width: W,
        height: H,
        transform: t ? `translate(${t.x}px, ${t.y}px) scale(${t.s})` : undefined,
        visibility: t ? 'visible' : 'hidden',
      }}
    >
      {children}
    </div>
  );
}

const noop = () => {};
const face = (slug: string) => asset(`/people/${slug}.jpg`);
const GROUP = ['emily-carter', 'ryan-brooks', 'aiko-tanaka', 'ethan-park', 'maya-johnson'];
const PEOPLE = [
  ['Daniel Hayes', 'Admin', 'Active'],
  ['Hana Mori', 'Sub Admin', 'Active'],
  ['Marco Bennett', 'Sub Admin', 'Inactive'],
  ['Ethan Park', 'User', 'Active'],
  ['Maya Johnson', 'User', 'Active'],
  ['Aiko Tanaka', 'User', 'Inactive'],
].map(([name, role, status], i) => ({
  id: String(i),
  name,
  email: `${name.toLowerCase().replace(' ', '.')}@company.com`,
  role,
  status,
  photo: face(name.toLowerCase().replace(' ', '-')),
}));
type Person = (typeof PEOPLE)[number];
const ORDERS = [
  ['#1042', 'Ethan Park', '$120.00', 'Paid'],
  ['#1041', 'Maya Johnson', '$86.50', 'Pending'],
  ['#1040', 'Aiko Tanaka', '$240.00', 'Paid'],
  ['#1039', 'Ryan Brooks', '$58.00', 'Failed'],
  ['#1038', 'Emily Carter', '$312.40', 'Paid'],
  ['#1037', 'Kevin Liu', '$74.90', 'Pending'],
].map(([id, who, amount, status]) => ({
  id,
  who,
  amount,
  status,
  photo: face(who.toLowerCase().replace(' ', '-')),
}));
type Order = (typeof ORDERS)[number];
const TEAMS = [
  { value: 'design', label: 'Design' },
  { value: 'build', label: 'Engineering' },
  { value: 'ship', label: 'Marketing' },
];
const CATS = [
  { value: 'name', label: 'Name' },
  { value: 'email', label: 'Email' },
  { value: 'team', label: 'Team' },
];
const MENU = [
  { value: 'csv', label: 'Export as CSV' },
  { value: 'pdf', label: 'Export as PDF' },
  { value: 'xlsx', label: 'Export as Excel' },
];
const logo = <img src={asset('/brand/logomark.png')} alt="" width={32} height={32} />;

/** The app frame: a collapsed sidebar, a page title with its own toolbar, then the page. */
function Shell({
  title,
  sub,
  crumbs,
  actions,
  children,
  over,
  open = false,
}: {
  title: string;
  sub?: string;
  crumbs?: ReactNode;
  actions?: ReactNode;
  children?: ReactNode;
  over?: ReactNode;
  open?: boolean;
}) {
  return (
    <div className="sx sx-settings hx-shell">
      <div className="hx-sbwrap" data-focus={open ? 'true' : undefined}>
        <Sidebar open={open} footer={<SidebarItem icon={GearSix} label="Settings" />}>
          <SidebarToggle logo={logo} title="Pixxels" />
          <SidebarItem icon={House} label="Home" />
          <SidebarItem icon={Dashboard} label="Dashboard" selected={open} />
          <SidebarItem icon={UsersThree} label="Team" selected={!open} />
          <SidebarItem icon={Link} label="Links" />
          <SidebarItem icon={Faders} label="Preferences" />
        </Sidebar>
      </div>
      <div className="sx-settings__main">
        {crumbs}
        <div className="sx-settings__top">
          <div className="hx-title">
            <h3>{title}</h3>
            {sub && <p>{sub}</p>}
          </div>
          <span className="hx-acts">
            {actions ?? (
              <SearchField
                value=""
                onChange={noop}
                placeholder="Search"
                className="sx-settings__search"
              />
            )}
          </span>
        </div>
        {children}
      </div>
      {over}
    </div>
  );
}

/** A centred form card, like the task form on the landing page. */
function FormCard({
  title,
  desc,
  children,
  foot,
}: {
  title: string;
  desc: string;
  children: ReactNode;
  foot?: ReactNode;
}) {
  return (
    <div className="hx-card">
      <div className="sx-form__head">
        <span className="sx-form__tile">
          <Paper size={24} />
        </span>
        <div>
          <h3>{title}</h3>
          <p>{desc}</p>
        </div>
      </div>
      <div className="sx-form__body">
        <div className="hx-grp" data-focus>
          {children}
        </div>
        {foot ?? (
          <div className="sx-form__actions">
            <Button variant="outline" size="lg">
              Cancel
            </Button>
            <Button variant="filled" size="lg">
              Save
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
const Two = ({ children }: { children: ReactNode }) => (
  <div className="sx-form__two">{children}</div>
);

/** The people table from the landing page, with room to change the toolbar, banner and header. */
function PeopleTable({
  title = 'People',
  sub = 'Everyone with access to this workspace.',
  crumbs,
  actions,
  banner,
  chips,
  search,
  create,
  tip,
  pagination = true,
  over,
  rows = PEOPLE,
  focus = true,
  pagFocus,
}: {
  title?: string;
  sub?: string;
  crumbs?: ReactNode;
  actions?: ReactNode;
  banner?: ReactNode;
  chips?: ReactNode;
  search?: ReactNode;
  create?: ReactNode;
  tip?: ReactNode;
  pagination?: boolean;
  over?: ReactNode;
  rows?: Person[];
  focus?: boolean;
  pagFocus?: boolean;
}) {
  return (
    <Shell title={title} sub={sub} crumbs={crumbs} actions={actions} over={over}>
      {banner}
      {chips}
      <div data-focus={focus ? 'true' : undefined} className="hx-wrap">
        <Table
          rows={rows}
          getRowId={(r: Person) => r.id}
          selectable
          selectedIds={[]}
          onSelectedChange={noop}
          toolbar={
            <TableToolbar resultsText="24 results available">
              <Toggle label="Show hidden" />
              {search ?? <SearchField value="" onChange={noop} placeholder="Search" />}
              {tip ?? <IconButton variant="tonal" size="md" icon={Columns} label="Columns" />}
              <Button variant="tonal" size="md" rightIcon={FunnelSimple}>
                Filter
              </Button>
              {create ?? (
                <Button variant="filled" size="md" leftIcon={Plus} rightIcon={CaretDown}>
                  Create
                </Button>
              )}
            </TableToolbar>
          }
          columns={[
            {
              key: 'user',
              header: 'User',
              cell: (r: Person) => (
                <LabelledAvatar name={r.name} secondary={r.email} size="sm" src={r.photo} />
              ),
            },
            { key: 'role', header: 'Role', cell: (r: Person) => r.role },
            { key: 'dept', header: 'Department', cell: () => 'Marketing' },
            { key: 'loc', header: 'Location', cell: () => 'Bengaluru' },
            {
              key: 'status',
              header: 'Status',
              cell: (r: Person) =>
                r.status === 'Active' ? (
                  <Badge type="success" icon={CheckCircle}>
                    Active
                  </Badge>
                ) : (
                  <Badge type="error" icon={XCircle}>
                    Inactive
                  </Badge>
                ),
            },
            { key: 'date', header: 'Date', cell: () => '12/03/2025' },
          ]}
          pagination={
            pagination ? (
              <div data-focus={pagFocus ? 'true' : undefined} className="hx-wrap">
                <Pagination
                  page={1}
                  pageCount={10}
                  onPageChange={noop}
                  pageSize={10}
                  pageSizeOptions={[10, 20, 50]}
                  onPageSizeChange={noop}
                />
              </div>
            ) : undefined
          }
        />
      </div>
    </Shell>
  );
}

function Login() {
  return (
    <div className="sx sx-login hx-login">
      <div className="sx-login__form">
        <div className="sx-logo">
          <img src={asset('/brand/logomark.png')} alt="" width={40} height={40} />
          <img src={asset('/brand/wordmark-dark.png')} alt="Pixxels" height={21} />
        </div>
        <div className="sx-login__center" data-focus>
          <div className="sx-login__head">
            <h3>Sign up</h3>
            <p>Create an account to get started.</p>
          </div>
          <TextField label="Name" placeholder="Enter your name" readOnly />
          <TextField label="Email" placeholder="Enter your email" readOnly />
          <TextField
            label="Password"
            type="password"
            placeholder="Create a password"
            supportingText="Must be at least 8 characters."
            readOnly
          />
          <Button variant="filled" size="lg">
            Get started
          </Button>
          <p className="sx-login__alt">
            Already have an account{' '}
            <Button variant="text" size="md">
              Log in
            </Button>
          </p>
        </div>
        <div className="sx-login__foot">
          <span>Pixxels Design System</span>
          <Button variant="text" size="md">
            Need help?
          </Button>
        </div>
      </div>
      <div className="sx-login__visual">
        <img className="sx-login__img" src={face('login-visual')} alt="" />
        <div className="sx-login__panel" />
        <div className="sx-login__copy">
          <h3>Start with a system, not a blank page.</h3>
          <p>Create a free account and get the tokens, components and docs in one place.</p>
          <AvatarGroup>
            {GROUP.map((g) => (
              <Avatar key={g} src={face(g)} name={g.replace('-', ' ')} size="md" />
            ))}
          </AvatarGroup>
        </div>
      </div>
    </div>
  );
}

const APPS: [string, string, boolean][] = [
  ['Issue tracker', 'Turn feedback on a component into a tracked task.', true],
  ['Code hosting', 'Keep component releases in step with your repository.', true],
  ['Design files', 'Sync styles and variables from your design files.', false],
  ['Automation', 'Run actions when a component or a token changes.', true],
  ['Notes', 'Attach guidelines and decisions to each component.', true],
  ['Messaging', 'Send release notes and updates to your team channels.', false],
];
function Integrations({ tabs }: { tabs?: boolean }) {
  return (
    <Shell title="Settings">
      <Tabs value={tabs ? 'integrations' : 'notifications'} onValueChange={noop}>
        <TabList aria-label="Settings sections">
          {['My details', 'Profile', 'Password', 'Team', 'Plan', 'Billing'].map((t) => (
            <Tab key={t} value={t}>
              {t}
            </Tab>
          ))}
          <Tab value="notifications" badge={10}>
            Notifications
          </Tab>
          <Tab value="integrations">Integrations</Tab>
        </TabList>
      </Tabs>
      <div className="sx-settings__sec">
        <div>
          <h4>Integrations and connected apps</h4>
          <p>Connect the tools your team already uses.</p>
        </div>
        <span>
          <Button variant="outline" size="md" leftIcon={Plus}>
            Request integration
          </Button>
        </span>
      </div>
      <div className="sx-settings__grid" data-focus>
        {APPS.map(([n, d, on]) => (
          <div className="sx-app" key={n}>
            <div className="sx-app__top">
              <span className="sx-app__name">
                <span className="sx-app__tile">
                  <Faders size={24} />
                </span>
                {n}
              </span>
              <Toggle defaultChecked={on} aria-label={n} />
            </div>
            <p>{d}</p>
            <div className="sx-app__foot">
              <Button variant="text" size="sm">
                View integration
              </Button>
            </div>
          </div>
        ))}
      </div>
    </Shell>
  );
}

const StatCards = () => (
  <div className="hx-stats">
    {[
      ['Open tasks', '24', '+3 this week'],
      ['Completed', '112', '+18 this week'],
      ['Overdue', '3', '-2 since Monday'],
    ].map(([l, v, d]) => (
      <div className="hx-stat" key={l}>
        <small>{l}</small>
        <b>{v}</b>
        <span>{d}</span>
      </div>
    ))}
  </div>
);

const slide = (n: number, c: string, t: string, d: string) => (
  <div
    key={n}
    className="hx-slide"
    style={{
      background: `linear-gradient(120deg, var(--px-color-${c}), var(--px-color-primary-900))`,
    }}
  >
    <h3>{t}</h3>
    <p>{d}</p>
    <Button variant="filled" size="lg">
      Learn more
    </Button>
  </div>
);

const SCREENS: Record<string, ReactNode> = {
  button: <Login />,
  'text-field': (
    <Shell title="Create workspace" sub="Set up a space for your team.">
      <FormCard title="Workspace details" desc="You can change these later in Settings.">
        <Two>
          <TextField label="Workspace name" defaultValue="Pixxels Studio" readOnly />
          <TextField
            label="Workspace URL"
            defaultValue="pixxels-studio"
            supportingText="Lowercase letters and dashes only."
            readOnly
          />
        </Two>
        <Two>
          <TextField label="Admin email" placeholder="name@company.com" readOnly />
          <TextField label="Company size" placeholder="For example, 25" readOnly />
        </Two>
      </FormCard>
    </Shell>
  ),
  'text-area': (
    <Shell title="Send feedback" sub="Tell us what you think of the new editor.">
      <FormCard title="Your feedback" desc="We read every message.">
        <TextField label="Subject" defaultValue="Keyboard shortcuts" readOnly />
        <TextArea
          label="Message"
          placeholder="Describe what happened and what you expected."
          supportingText="You can add screenshots after you send it."
          rows={6}
          readOnly
        />
      </FormCard>
    </Shell>
  ),
  select: (
    <Shell title="Assign task" sub="Assign a task to someone on your team.">
      <FormCard title="Task details" desc="Choose who owns it and which project it belongs to.">
        <Two>
          <Select label="Assign to" options={TEAMS} value="design" onChange={noop} />
          <Select label="Lead project" options={TEAMS} value="build" onChange={noop} />
        </Two>
        <Two>
          <TextField label="Task title" defaultValue="Research the payment flow" readOnly />
          <Select label="Priority" options={TEAMS} value="ship" onChange={noop} />
        </Two>
      </FormCard>
    </Shell>
  ),
  'multi-select': (
    <Shell title="Invite people" sub="Give your teammates access to this project.">
      <FormCard title="Invite to project" desc="They get an email with a link to join.">
        <MultiSelect label="Teams" options={TEAMS} value={['design', 'ship']} onChange={noop} />
        <TextField label="Email addresses" placeholder="name@company.com" readOnly />
        <TextArea label="Message" placeholder="Add a short note." rows={3} readOnly />
      </FormCard>
    </Shell>
  ),
  'chip-input': (
    <Shell title="New article" sub="Write and tag a post for the blog.">
      <FormCard title="Article details" desc="Tags help people find your article.">
        <TextField label="Title" defaultValue="What is a design system?" readOnly />
        <ChipInput label="Tags" value={['Web design', 'User research', 'Tokens']} onChange={noop} />
        <TextArea label="Summary" placeholder="Write one or two sentences." rows={3} readOnly />
      </FormCard>
    </Shell>
  ),
  'date-picker': (
    <Shell title="Schedule release" sub="Pick when this release goes out.">
      <div className="hx-cols">
        <FormCard title="Release window" desc="Choose a start and an end date.">
          <Two>
            <DatePickerField label="Start date" value={new Date(2025, 0, 10)} onChange={noop} />
            <DatePickerField label="End date" value={new Date(2025, 0, 12)} onChange={noop} />
          </Two>
          <TextArea label="Notes" placeholder="Anything the team should know." rows={3} readOnly />
        </FormCard>
        <div className="hx-cal">
          <DatePicker value={new Date(2025, 0, 10)} onChange={noop} />
        </div>
      </div>
    </Shell>
  ),
  'file-upload': (
    <Shell title="Documents" sub="Upload files for your team to review.">
      <FormCard title="Upload document" desc="Drag and drop a document to attach it.">
        <FileUpload
          onFilesSelected={noop}
          title="Choose a file or drag and drop it here."
          helpText="txt, docx, pdf, jpeg, xlsx. Up to 50 MB."
          buttonLabel="Browse files"
        />
        <TextField label="File name" placeholder="Give it a name" readOnly />
      </FormCard>
    </Shell>
  ),
  'number-stepper': (
    <Shell title="Plan and billing" sub="Choose how many seats your team needs.">
      <FormCard title="Team plan" desc="Billed monthly. Change it any time.">
        <Two>
          <NumberStepper label="Seats" value={12} onChange={noop} />
          <Select label="Billing cycle" options={TEAMS} value="design" onChange={noop} />
        </Two>
        <div className="hx-sum">
          <span>12 seats x $12</span>
          <b>$144.00 per month</b>
        </div>
      </FormCard>
    </Shell>
  ),
  radio: (
    <Shell title="Choose a plan" sub="Pick the plan that fits your team.">
      <FormCard title="Plans" desc="You can upgrade or downgrade at any time.">
        <RadioGroup label="Plan" value="team" onChange={noop}>
          <Radio value="free" label="Free: up to 5 people" />
          <Radio value="team" label="Team: $12 per seat each month" />
          <Radio value="business" label="Business: $24 per seat each month" />
          <Radio value="ent" label="Enterprise: custom pricing" />
        </RadioGroup>
      </FormCard>
    </Shell>
  ),
  checkbox: (
    <Shell title="Permissions" sub="Choose what this role can do.">
      <FormCard title="Editor role" desc="People with this role can change content.">
        <div className="hx-checks">
          {[
            'Edit pages',
            'Publish pages',
            'Delete pages',
            'Invite people',
            'Manage billing',
            'View reports',
          ].map((l, i) => (
            <Checkbox key={l} label={l} defaultChecked={i < 3} />
          ))}
        </div>
      </FormCard>
    </Shell>
  ),
  toggle: <Integrations />,
  tabs: (
    <Shell
      title="Website redesign"
      sub="Updated 2 hours ago"
      actions={
        <>
          <AvatarGroup>
            {GROUP.slice(0, 4).map((g) => (
              <Avatar key={g} src={face(g)} name={g.replace('-', ' ')} size="md" />
            ))}
          </AvatarGroup>
          <Button variant="filled" size="md">
            Share
          </Button>
        </>
      }
    >
      <div data-focus className="hx-wrap">
        <Tabs value="overview" onValueChange={noop}>
          <TabList aria-label="Project">
            <Tab value="overview">Overview</Tab>
            <Tab value="activity" badge={3}>
              Activity
            </Tab>
            <Tab value="files">Files</Tab>
            <Tab value="members">Members</Tab>
          </TabList>
        </Tabs>
      </div>
      <StatCards />
      <div className="hx-list">
        {PEOPLE.slice(0, 4).map((p, i) => (
          <div key={p.id} className="hx-li">
            <Avatar src={p.photo} name={p.name} size="md" />
            <span className="hx-txt">
              <b>{p.name}</b> {['commented on', 'completed', 'uploaded a file to', 'joined'][i]}{' '}
              Homepage
            </span>
            <small>{i + 1}h ago</small>
          </div>
        ))}
      </div>
    </Shell>
  ),
  sidebar: (
    <Shell
      title="Dashboard"
      sub="Here is what happened today."
      open
      actions={<Button size="md">New report</Button>}
    >
      <StatCards />
      <div className="hx-list">
        {PEOPLE.slice(0, 3).map((p, i) => (
          <div key={p.id} className="hx-li">
            <Avatar src={p.photo} name={p.name} size="md" />
            <span className="hx-txt">
              <b>{p.name}</b> {['commented on', 'completed', 'uploaded a file to'][i]} Homepage
            </span>
            <small>{i + 1}h ago</small>
          </div>
        ))}
      </div>
    </Shell>
  ),
  'carousel-banner': (
    <Shell title="Home" sub="Welcome back, Daniel.">
      <div data-focus className="hx-wrap">
        <CarouselBanner
          slides={[
            slide(
              1,
              'primary-500',
              'Ship faster with shared components',
              'Everything your team needs, in one system.',
            ),
            slide(
              2,
              'info-500',
              'Tokens that follow your brand',
              'Change a colour once and see it everywhere.',
            ),
            slide(
              3,
              'success-500',
              'Accessible by default',
              'Tested with keyboards and screen readers.',
            ),
          ]}
          autoPlay={false}
          label="Announcements"
        />
      </div>
      <StatCards />
    </Shell>
  ),
  'search-field': (
    <Shell
      title="Search"
      sub="24 results for design system"
      actions={
        <span data-focus>
          <SearchField
            value="design system"
            onChange={noop}
            placeholder="Search"
            className="hx-bigsearch"
          />
        </span>
      }
    >
      <div className="hx-list">
        {PEOPLE.slice(0, 5).map((p, i) => (
          <div key={p.id} className="hx-li hx-li--tall">
            <Avatar src={p.photo} name={p.name} size="lg" />
            <span className="hx-txt">
              <b>
                {
                  [
                    'Design system handbook',
                    'Getting started',
                    'Token naming',
                    'Colour guidelines',
                    'Release notes',
                  ][i]
                }
              </b>
              <small>
                {p.name} edited this page {i + 1} days ago
              </small>
            </span>
          </div>
        ))}
      </div>
    </Shell>
  ),
  table: <PeopleTable />,
  pagination: (
    <PeopleTable title="Customers" sub="Everyone who bought this year." focus={false} pagFocus />
  ),
  avatar: (
    <PeopleTable
      focus={false}
      title="Team"
      sub="Members of the design team."
      actions={
        <>
          <span data-focus>
            <AvatarGroup>
              {GROUP.map((g) => (
                <Avatar key={g} src={face(g)} name={g.replace('-', ' ')} size="md" />
              ))}
            </AvatarGroup>
          </span>
          <Button variant="filled" size="md" leftIcon={Plus}>
            Invite
          </Button>
        </>
      }
    />
  ),
  badge: (
    <Shell title="Orders" sub="Payments from the last 30 days.">
      <div data-focus className="hx-wrap">
        <Table
          rows={ORDERS}
          getRowId={(r: Order) => r.id}
          selectable
          selectedIds={[]}
          onSelectedChange={noop}
          toolbar={
            <TableToolbar resultsText="62 orders">
              <SearchField value="" onChange={noop} placeholder="Search" />
              <Button variant="tonal" size="md" rightIcon={FunnelSimple}>
                Filter
              </Button>
              <Button variant="outline" size="md">
                Export
              </Button>
            </TableToolbar>
          }
          columns={[
            { key: 'id', header: 'Order', cell: (r: Order) => r.id },
            {
              key: 'who',
              header: 'Customer',
              cell: (r: Order) => <LabelledAvatar name={r.who} size="sm" src={r.photo} />,
            },
            { key: 'amount', header: 'Amount', cell: (r: Order) => r.amount },
            {
              key: 'status',
              header: 'Status',
              cell: (r: Order) => (
                <Badge
                  type={
                    r.status === 'Paid' ? 'success' : r.status === 'Pending' ? 'warning' : 'error'
                  }
                >
                  {r.status}
                </Badge>
              ),
            },
            { key: 'date', header: 'Date', cell: () => '14 March 2025' },
          ]}
        />
      </div>
    </Shell>
  ),
  chip: (
    <PeopleTable
      focus={false}
      title="Projects"
      sub="Filter by topic or status."
      chips={
        <div className="hx-chips" data-focus>
          <Chip leadingIcon={Plus} onRemove={noop}>
            Web design
          </Chip>
          <Chip onRemove={noop}>User research</Chip>
          <Chip onRemove={noop}>Branding</Chip>
          <Chip>Marketing</Chip>
          <Chip>Engineering</Chip>
        </div>
      }
    />
  ),
  alert: (
    <PeopleTable
      focus={false}
      banner={
        <div data-focus>
          <Alert
            status="warning"
            heading="Two people have not accepted their invite"
            actions={
              <>
                <Button size="sm">Send reminder</Button>
                <Button size="sm" variant="outline">
                  Dismiss
                </Button>
              </>
            }
          >
            They will not be able to see this workspace until they join.
          </Alert>
        </div>
      }
    />
  ),
  toast: (
    <PeopleTable
      focus={false}
      over={
        <div className="hx-toast" data-focus>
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
    />
  ),
  breadcrumbs: (
    <PeopleTable
      focus={false}
      crumbs={
        <div data-focus>
          <Breadcrumbs
            items={[
              { label: 'Home', href: '#' },
              { label: 'Team', href: '#' },
              { label: 'Design', href: '#' },
              { label: 'People' },
            ]}
          />
        </div>
      }
    />
  ),
  'button-dropdown': (
    <PeopleTable
      focus={false}
      create={
        <span data-focus>
          <ButtonDropdown variant="filled" items={MENU} onSelect={noop}>
            Export
          </ButtonDropdown>
        </span>
      }
    />
  ),
  'advanced-search': (
    <PeopleTable
      focus={false}
      search={
        <span data-focus>
          <AdvancedSearch
            categories={CATS}
            category="name"
            onCategoryChange={noop}
            value="Ethan"
            onChange={noop}
          />
        </span>
      }
    />
  ),
  tooltip: (
    <PeopleTable
      focus={false}
      tip={
        <Tooltip
          content="Show or hide columns"
          description="Choose what you see in the table."
          open
          side="bottom"
        >
          <span data-focus>
            <IconButton variant="tonal" size="md" icon={Columns} label="Columns" />
          </span>
        </Tooltip>
      }
    />
  ),
  drawer: (
    <PeopleTable
      focus={false}
      over={
        <>
          <div className="hx-dim" />
          <div className="hx-drawer" data-focus>
            <div className="hx-drawer__head">
              <h4>Edit profile</h4>
              <X size={28} />
            </div>
            <div className="hx-drawer__body">
              <LabelledAvatar
                name="Ethan Park"
                secondary="ethan.park@company.com"
                size="lg"
                src={face('ethan-park')}
              />
              <TextField label="Full name" defaultValue="Ethan Park" readOnly />
              <TextField label="Role" defaultValue="Product designer" readOnly />
              <Select label="Team" options={TEAMS} value="design" onChange={noop} />
            </div>
            <div className="hx-drawer__foot">
              <Button variant="outline" size="lg">
                Cancel
              </Button>
              <Button variant="filled" size="lg">
                Save
              </Button>
            </div>
          </div>
        </>
      }
    />
  ),
};

export function hasScreen(slug: string) {
  return slug in SCREENS;
}

export default function HeroScreen({ slug }: { slug: string }) {
  return <Fit slug={slug}>{SCREENS[slug]}</Fit>;
}
