'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import { asset } from '@/lib/base';
import {
  Avatar,
  AvatarGroup,
  Badge,
  Button,
  ChipInput,
  IconButton,
  DatePickerField,
  FileUpload,
  LabelledAvatar,
  Pagination,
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
  Toggle,
} from './ui';
import {
  CaretDown,
  CheckCircle,
  Columns,
  Copy,
  Dashboard,
  DotsThreeVertical,
  Faders,
  FunnelSimple,
  GearSix,
  House,
  Link,
  Paper,
  Plus,
  UsersThree,
  XCircle,
} from './icons';

export type ScreenId = 'login' | 'form' | 'table' | 'settings';

export const SCREENS: { id: ScreenId; t: string; names: string }[] = [
  { id: 'login', t: 'Login', names: 'TextField · Button · AvatarGroup' },
  { id: 'form', t: 'Form', names: 'Select · ChipInput · DatePickerField · FileUpload · TextArea' },
  {
    id: 'table',
    t: 'Data table',
    names: 'Table · TableToolbar · Toggle · SearchField · Badge · Pagination',
  },
  { id: 'settings', t: 'Settings', names: 'Sidebar · Tabs · SearchField · Toggle · Button' },
];

/* Every screen is laid out at its real desktop size, then scaled down to fit its card. */
const SIZE: Record<ScreenId, [number, number]> = {
  login: [1440, 900],
  form: [720, 1040],
  table: [1440, 735],
  settings: [1440, 1024],
};

function Fit({ w, h, children }: { w: number; h: number; children: ReactNode }) {
  const box = useRef<HTMLDivElement>(null);
  const [s, setS] = useState(0.3);
  useEffect(() => {
    const host = box.current?.closest('.st__fig, [data-fit-host]') as HTMLElement | null;
    if (!host) return;
    const calc = () => {
      const cs = getComputedStyle(host);
      const pw = host.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
      const ph = host.clientHeight - parseFloat(cs.paddingTop) - parseFloat(cs.paddingBottom);
      const narrow = matchMedia('(max-width: 900px)').matches;
      setS(Math.max(0.1, Math.min(pw / w, narrow ? Infinity : ph / h)));
    };
    calc();
    const ro = new ResizeObserver(calc);
    ro.observe(host);
    return () => ro.disconnect();
  }, [w, h]);
  return (
    <div ref={box} className="sx__fit" style={{ width: w * s, height: h * s }}>
      <div className="sx__stage" style={{ width: w, height: h, transform: `scale(${s})` }}>
        {children}
      </div>
    </div>
  );
}

const noop = () => {};
const face = (slug: string) => asset(`/people/${slug}.jpg`);
const SIGNUP_PHOTO = face('login-visual');
const GROUP = ['emily-carter', 'ryan-brooks', 'aiko-tanaka', 'ethan-park', 'maya-johnson'];

const PEOPLE = [
  ['Daniel Hayes', 'Admin', 'Active'],
  ['Hana Mori', 'Sub Admin', 'Active'],
  ['Marco Bennett', 'Sub Admin', 'Inactive'],
  ['Ethan Park', 'User', 'Active'],
  ['Maya Johnson', 'User', 'Active'],
  ['Aiko Tanaka', 'User', 'Inactive'],
  ['Emily Carter', 'User', 'Active'],
  ['Ryan Brooks', 'User', 'Active'],
  ['Kevin Liu', 'User', 'Inactive'],
].map(([name, role, status], i) => ({
  id: String(i),
  name,
  email: `${name.toLowerCase().replace(' ', '.')}@company.com`,
  role,
  status,
  photo: face(name.toLowerCase().replace(' ', '-')),
}));
type Person = (typeof PEOPLE)[number];

const APPS: [string, string, typeof Paper, boolean][] = [
  ['Issue tracker', 'Turn feedback on a component into a tracked task.', UsersThree, true],
  ['Code hosting', 'Keep component releases in step with your repository.', Link, true],
  ['Design files', 'Sync styles and variables from your design files.', Faders, false],
  ['Automation', 'Run actions when a component or a token changes.', GearSix, true],
  ['Notes', 'Attach guidelines and decisions to each component.', Copy, true],
  ['Messaging', 'Send release notes and updates to your team channels.', House, false],
  ['Support desk', 'Route questions about components to the right owner.', UsersThree, false],
  ['Project planning', 'Plan design system work alongside product releases.', Dashboard, true],
  ['File storage', 'Store assets and exports in one shared place.', Copy, false],
];

function Login() {
  return (
    <div className="sx sx-login">
      <div className="sx-login__form">
        <div className="sx-logo">
          <img src={asset('/brand/logomark.png')} alt="" width={40} height={40} />
          <img src={asset('/brand/wordmark-dark.png')} alt="Pixxels" height={21} />
        </div>
        <div className="sx-login__center">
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
            Already have an account?{' '}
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
        <img className="sx-login__img" src={SIGNUP_PHOTO} alt="" />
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

function TaskForm() {
  return (
    <div className="sx sx-form">
      <div className="sx-form__head">
        <span className="sx-form__tile">
          <Paper size={24} />
        </span>
        <div>
          <h3>Assign task</h3>
          <p>Assign a task to someone on your team.</p>
        </div>
      </div>
      <div className="sx-form__body">
        <div className="sx-form__two">
          <Select
            label="Assign to"
            options={[
              { value: 'asha', label: 'Asha Kumar' },
              { value: 'dev', label: 'Dev Patel' },
            ]}
            value="asha"
            onChange={noop}
          />
          <Select
            label="Lead project"
            options={[
              { value: 'site', label: 'Pixxels website' },
              { value: 'docs', label: 'Pixxels docs' },
            ]}
            value="site"
            onChange={noop}
          />
        </div>
        <div className="sx-form__two">
          <TextField label="Task title" defaultValue="Research the payment flow" readOnly />
          <ChipInput label="Tags" value={['Web design', 'User research']} onChange={noop} />
        </div>
        <div className="sx-form__two">
          <DatePickerField label="Start date" value={new Date(2025, 0, 10)} onChange={noop} />
          <DatePickerField label="End date" value={new Date(2025, 0, 12)} onChange={noop} />
        </div>
        <div className="sx-form__up">
          <div>
            <h4>Upload document</h4>
            <p>Drag and drop a document to attach it to this task.</p>
          </div>
          <FileUpload
            onFilesSelected={noop}
            title="Choose a file or drag and drop it here."
            helpText="txt, docx, pdf, jpeg, xlsx. Up to 50 MB."
            buttonLabel="Browse files"
          />
        </div>
        <TextArea
          label="Description"
          placeholder="Describe what needs to be done."
          rows={4}
          readOnly
        />
        <div className="sx-form__actions">
          <Button variant="outline" size="lg">
            Save as draft
          </Button>
          <span>
            <Button variant="outline" size="lg">
              Reset
            </Button>
            <Button variant="filled" size="lg">
              Save task
            </Button>
          </span>
        </div>
      </div>
    </div>
  );
}

function DataTable() {
  return (
    <div className="sx sx-table">
      <Table
        rows={PEOPLE}
        getRowId={(r: Person) => r.id}
        selectable
        selectedIds={[]}
        onSelectedChange={noop}
        toolbar={
          <TableToolbar resultsText="24 results available">
            <Toggle label="Show hidden" />
            <SearchField value="" onChange={noop} placeholder="Search" />
            <IconButton variant="tonal" size="md" icon={Columns} label="Columns" />
            <Button variant="tonal" size="md" rightIcon={FunnelSimple}>
              Filter
            </Button>
            <Button variant="outline" size="md">
              Configuration
            </Button>
            <Button variant="filled" size="md" leftIcon={Plus} rightIcon={CaretDown}>
              Create
            </Button>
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
          { key: 'phone', header: 'Phone number', cell: () => '+91 98765 43210' },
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
          <Pagination
            page={1}
            pageCount={10}
            onPageChange={noop}
            pageSize={10}
            pageSizeOptions={[10, 20, 50]}
            onPageSizeChange={noop}
          />
        }
      />
    </div>
  );
}

function SettingsScreen() {
  return (
    <div className="sx sx-settings">
      <Sidebar open={false} footer={<SidebarItem icon={GearSix} label="Settings" selected />}>
        <SidebarToggle
          logo={<img src={asset('/brand/logomark.png')} alt="" width={32} height={32} />}
          title="Pixxels"
        />
        <SidebarItem icon={House} label="Home" />
        <SidebarItem icon={Dashboard} label="Dashboard" />
        <SidebarItem icon={UsersThree} label="Team" />
        <SidebarItem icon={Link} label="Links" />
        <SidebarItem icon={Faders} label="Preferences" />
      </Sidebar>
      <div className="sx-settings__main">
        <div className="sx-settings__top">
          <h3>Settings</h3>
          <SearchField
            value=""
            onChange={noop}
            placeholder="Search"
            className="sx-settings__search"
          />
        </div>
        <Tabs value="integrations" onValueChange={noop}>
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
            <IconButton variant="outline" size="md" icon={DotsThreeVertical} label="More" />
          </span>
        </div>
        <Tabs value="all" onValueChange={noop} size="sm">
          <TabList aria-label="Integration groups">
            {[
              'View all',
              'Developer tools',
              'Communication',
              'Productivity',
              'Design tools',
              'Marketplace',
            ].map((t) => (
              <Tab key={t} value={t === 'View all' ? 'all' : t}>
                {t}
              </Tab>
            ))}
          </TabList>
        </Tabs>
        <div className="sx-settings__grid">
          {APPS.map(([n, d, Icon, on]) => (
            <div className="sx-app" key={n}>
              <div className="sx-app__top">
                <span className="sx-app__name">
                  <span className="sx-app__tile">
                    <Icon size={24} />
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
      </div>
    </div>
  );
}

export function Screen({ id }: { id: ScreenId }) {
  const [w, h] = SIZE[id];
  return (
    <Fit w={w} h={h}>
      {id === 'login' ? (
        <Login />
      ) : id === 'form' ? (
        <TaskForm />
      ) : id === 'table' ? (
        <DataTable />
      ) : (
        <SettingsScreen />
      )}
    </Fit>
  );
}
