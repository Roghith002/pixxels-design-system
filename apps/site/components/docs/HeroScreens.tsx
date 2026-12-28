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
  CheckboxGroup,
  Chip,
  ChipDropdown,
  ChipInput,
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
  CountrySelect,
  PhoneInput,
  COUNTRIES,
  Sidebar,
  SidebarItem,
  SidebarSubItem,
  SidebarSubMenu,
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
  Bell,
  CaretDown,
  CheckCircle,
  Columns,
  Dashboard,
  FunnelSimple,
  GearSix,
  Link,
  MagnifyingGlass,
  Package,
  PencilSimple,
  Plus,
  ShieldCheck,
  Stack,
  UsersThree,
  X,
  XCircle,
} from '../icons';

/* Every hero is the same product screen (1440px wide), shown at one steady zoom and moved so the
   component of the page sits in view. */
const W = 1440;
const H = 940;
const SHORT_H = 640;
const SHORT = new Set([
  'checkbox',
  'chip-input',
  'date-picker',
  'drawer',
  'file-upload',
  'multi-select',
  'number-stepper',
  'radio',
  'select',
  'text-area',
  'text-field',
]);
/** Pages whose component opens a pop-up list. The hero opens it for real. */
const OPEN = new Set([
  'advanced-search',
  'button-dropdown',
  'date-picker',
  'multi-select',
  'select',
]);

/** Extra room around the component: [sideways, up and down]. */
const PAD: Record<string, [number, number]> = {
  button: [40, 70],
  'button-dropdown': [24, 30],
  'advanced-search': [30, 30],
  tooltip: [150, 80],
  badge: [260, 70],
  avatar: [20, 70],
  toggle: [230, 70],
  chip: [20, 60],
  breadcrumbs: [20, 40],
  alert: [24, 28],
  tabs: [24, 40],
  'search-field': [90, 40],
  pagination: [24, 24],
  table: [16, 16],
  sidebar: [0, 0],
  'main-navigation': [0, 0],
  'sub-navigation': [0, 0],
  toast: [30, 24],
  overview: [0, 0],
  'carousel-banner': [0, 0],
};
const SCALE: Record<string, number> = { 'carousel-banner': 0.39, overview: 0.52 };
type Anchor = ['l' | 'c' | 'r', 't' | 'c' | 'b'];
const ANCHOR: Record<string, Anchor> = {
  pagination: ['r', 'b'],
  table: ['l', 't'],
  sidebar: ['l', 't'],
  'main-navigation': ['l', 't'],
  'sub-navigation': ['l', 't'],
  tabs: ['l', 'c'],
  alert: ['l', 't'],
  chip: ['l', 'c'],
  breadcrumbs: ['l', 't'],
  'carousel-banner': ['r', 'c'],
  toast: ['c', 't'],
  overview: ['l', 't'],
  button: ['r', 'c'],
  avatar: ['l', 'c'],
  'button-dropdown': ['r', 't'],
};

function Fit({ slug, children }: { slug: string; children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const [t, setT] = useState<{ s: number; x: number; y: number } | null>(null);
  const stageH = SHORT.has(slug) ? SHORT_H : H;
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
      /* The box around the component and everything it opens (menus, calendars). */
      let l = Infinity;
      let tp = Infinity;
      let r = -Infinity;
      let b = -Infinity;
      [target, ...Array.from(target.querySelectorAll<HTMLElement>('*'))].forEach((el) => {
        const q = el.getBoundingClientRect();
        if (!q.width || !q.height) return;
        l = Math.min(l, q.left);
        tp = Math.min(tp, q.top);
        r = Math.max(r, q.right);
        b = Math.max(b, q.bottom);
      });
      st.style.transform = prev;
      if (!isFinite(l)) return;
      const [px, py] = PAD[slug] ?? [28, 28];
      const bx = l - a.left;
      const by = tp - a.top;
      const bw = r - l;
      const bh = b - tp;
      const s = SCALE[slug] ?? Math.min(1.15, Math.max(0.62, hw / 780));
      const viewW = hw / s;
      const viewH = hh / s;
      const [ax, ay] = ANCHOR[slug] ?? ['c', 'c'];
      const pick = (start: number, size: number, view: number, pad: number, mode: string) => {
        if (size + pad * 2 > view)
          return mode === 'b' || mode === 'r' ? start + size + pad - view : start - pad;
        if (mode === 'l' || mode === 't') return start - pad;
        if (mode === 'r' || mode === 'b') return start + size + pad - view;
        return start + size / 2 - view / 2;
      };
      const left = Math.min(Math.max(pick(bx, bw, viewW, px, ax), 0), Math.max(0, W - viewW));
      const top = Math.min(Math.max(pick(by, bh, viewH, py, ay), 0), Math.max(0, stageH - viewH));
      setT({ s, x: -left * s, y: -top * s });
      void ay;
    };
    calc();
    const ro = new ResizeObserver(calc);
    ro.observe(host);
    window.addEventListener('load', calc);
    document.fonts?.ready.then(calc);

    /* Open the real pop-up list, and keep it open. */
    let timer: ReturnType<typeof setInterval> | undefined;
    if (OPEN.has(slug)) {
      const open = () => {
        const box = st.querySelector('[data-open]');
        if (!box) return;
        if (box.querySelector('[role="listbox"],[role="menu"],[role="dialog"]')) return;
        const trigger =
          box.querySelector<HTMLElement>('[aria-expanded="false"]') ??
          box.querySelector<HTMLElement>('[role="combobox"]') ??
          box.querySelector<HTMLElement>('input');
        if (!trigger) return;
        ['mousedown', 'mouseup', 'click'].forEach((n) =>
          trigger.dispatchEvent(new MouseEvent(n, { bubbles: true, cancelable: true })),
        );
        setTimeout(calc, 140);
      };
      setTimeout(open, 120);
      timer = setInterval(open, 900);
    }
    return () => {
      ro.disconnect();
      window.removeEventListener('load', calc);
      if (timer) clearInterval(timer);
    };
  }, [slug]);
  return (
    <div
      ref={stage}
      className="hx"
      style={{
        width: W,
        height: stageH,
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
  ['Daniel Hayes', 'Admin', 'Active', 'Design'],
  ['Hana Mori', 'Sub Admin', 'Active', 'Engineering'],
  ['Marco Bennett', 'Sub Admin', 'Inactive', 'Marketing'],
  ['Ethan Park', 'User', 'Active', 'Design'],
  ['Maya Johnson', 'User', 'Active', 'Marketing'],
  ['Aiko Tanaka', 'User', 'Inactive', 'Engineering'],
  ['Emily Carter', 'User', 'Active', 'Design'],
  ['Ryan Brooks', 'User', 'Active', 'Marketing'],
].map(([name, role, status, dept], i) => ({
  id: String(i),
  name,
  email: `${name.toLowerCase().replace(' ', '.')}@company.com`,
  role,
  status,
  dept,
  photo: face(name.toLowerCase().replace(' ', '-')),
}));
type Person = (typeof PEOPLE)[number];
const DEPTS = [
  { value: 'design', label: 'Design' },
  { value: 'eng', label: 'Engineering' },
  { value: 'mkt', label: 'Marketing' },
  { value: 'fin', label: 'Finance' },
  { value: 'ops', label: 'Operations' },
];
const CATS = [
  { value: 'all', label: 'All' },
  { value: 'name', label: 'Name' },
  { value: 'email', label: 'Email' },
  { value: 'role', label: 'Role' },
];
const CREATE = [
  { value: 'user', label: 'New user' },
  { value: 'import', label: 'Import from CSV' },
  { value: 'invite', label: 'Invite by email' },
];
const logo = <img src={asset('/brand/logomark.png')} alt="" width={32} height={32} />;

type Extras = {
  crumbs?: ReactNode;
  header?: ReactNode;
  tabs?: ReactNode;
  banner?: ReactNode;
  chips?: ReactNode;
  topSearch?: ReactNode;
  search?: ReactNode;
  tip?: ReactNode;
  buttons?: ReactNode;
  pagination?: ReactNode;
  over?: ReactNode;
  sidebar?: boolean;
  whole?: boolean;
  tableFocus?: boolean;
  avatarFocus?: boolean;
  badgeFocus?: boolean;
  hover?: boolean;
  menu?: boolean;
  short?: boolean;
};

/** The master product screen: sidebar, top bar with search, then the people table, as on the landing page. */
function Workspace(x: Extras) {
  const cls = ['sx', 'hw', x.hover && 'hw--hover', x.menu && 'hw--menu', x.short && 'hw--short']
    .filter(Boolean)
    .join(' ');
  return (
    <div className={cls} data-focus={x.whole ? 'true' : undefined}>
      <div className="hx-sbwrap" data-focus={x.sidebar ? 'true' : undefined}>
        <Sidebar open footer={<SidebarItem icon={GearSix} label="Settings" />}>
          <SidebarToggle logo={logo} title="Pixxels" />
          <SidebarItem icon={Dashboard} label="Dashboard" />
          <SidebarItem icon={UsersThree} label="Team" selected />
          <SidebarItem icon={Package} label="Projects" />
          <SidebarItem icon={Link} label="Integrations" />
          <SidebarItem icon={Stack} label="Reports" />
          <SidebarItem icon={ShieldCheck} label="Security" />
        </Sidebar>
      </div>
      <div className="hw-main">
        <div className="hw-top">
          {x.topSearch ?? (
            <div className="hw-adv">
              <AdvancedSearch
                categories={CATS}
                category="all"
                onCategoryChange={noop}
                value=""
                onChange={noop}
                placeholder="Search"
              />
            </div>
          )}
          <span className="hw-top__r">
            <IconButton variant="outline" size="lg" icon={GearSix} label="Settings" />
            <span className="hw-bell">
              <IconButton variant="outline" size="lg" icon={Bell} label="Notifications" />
              <i />
            </span>
            <Avatar src={face('daniel-hayes')} name="Daniel Hayes" size="lg" />
          </span>
        </div>
        {x.crumbs}
        {x.header}
        {x.tabs}
        {x.banner}
        {x.chips}
        <div className="hw-table" data-focus={x.tableFocus ? 'true' : undefined}>
          <Table
            rows={PEOPLE}
            getRowId={(r: Person) => r.id}
            selectable
            selectedIds={[]}
            onSelectedChange={noop}
            toolbar={
              <TableToolbar resultsText="24 results available">
                <Toggle label="Show hidden" />
                {x.search ?? (
                  <SearchField
                    value=""
                    onChange={noop}
                    placeholder="Search"
                    className="hw-tsearch"
                  />
                )}
                {x.tip ?? <IconButton variant="tonal" size="md" icon={Columns} label="Columns" />}
                {x.buttons ?? (
                  <>
                    <Button variant="tonal" size="md" rightIcon={FunnelSimple}>
                      Filter
                    </Button>
                    <Button variant="outline" size="md">
                      Configuration
                    </Button>
                    <Button variant="filled" size="md" leftIcon={Plus} rightIcon={CaretDown}>
                      Create
                    </Button>
                  </>
                )}
              </TableToolbar>
            }
            columns={[
              {
                key: 'user',
                header: 'User',
                cell: (r: Person) => (
                  <span data-focus={x.avatarFocus && r.id === '0' ? 'true' : undefined}>
                    <LabelledAvatar name={r.name} secondary={r.email} size="sm" src={r.photo} />
                  </span>
                ),
              },
              { key: 'role', header: 'Role', cell: (r: Person) => r.role },
              { key: 'dept', header: 'Department', cell: (r: Person) => r.dept },
              { key: 'loc', header: 'Location', cell: () => 'Bengaluru' },
              {
                key: 'status',
                header: 'Status',
                cell: (r: Person) => (
                  <span data-focus={x.badgeFocus && r.id === '0' ? 'true' : undefined}>
                    {r.status === 'Active' ? (
                      <Badge type="success" icon={CheckCircle}>
                        Active
                      </Badge>
                    ) : (
                      <Badge type="error" icon={XCircle}>
                        Inactive
                      </Badge>
                    )}
                  </span>
                ),
              },
              { key: 'date', header: 'Date', cell: () => '12/03/2025' },
              {
                key: 'act',
                header: '',
                width: 132,
                cell: (r: Person) => (
                  <span className="hw-act">
                    <span data-focus={x.hover && r.id === '0' ? 'true' : undefined}>
                      <Toggle
                        aria-label={`${r.name} active`}
                        defaultChecked={r.status === 'Active'}
                      />
                    </span>
                    <IconButton variant="text" size="md" icon={PencilSimple} label="Edit" />
                  </span>
                ),
              },
            ]}
            pagination={
              x.pagination ?? (
                <Pagination
                  page={1}
                  pageCount={10}
                  onPageChange={noop}
                  pageSize={10}
                  pageSizeOptions={[10, 20, 50]}
                  onPageSizeChange={noop}
                />
              )
            }
          />
        </div>
      </div>
      {x.over}
    </div>
  );
}

const Two = ({ children }: { children: ReactNode }) => (
  <div className="sx-form__two">{children}</div>
);

/** A right-hand drawer, with the same measurements as the library Drawer, over the dimmed screen. */
function Panel({
  title,
  children,
  foot = true,
  footer,
  open,
}: {
  title: string;
  children: ReactNode;
  foot?: boolean;
  footer?: ReactNode;
  open?: boolean;
}) {
  return (
    <Workspace
      short
      over={
        <>
          <div className="hx-dim" />
          <div className="hx-drawer" data-focus="true">
            <div className="hx-drawer__head">
              <h4>{title}</h4>
              <X size={24} />
            </div>
            <div className="hx-drawer__body">
              <div className="hx-grp" data-open={open ? 'true' : undefined}>
                {children}
              </div>
            </div>
            {foot && (
              <div className="hx-drawer__foot">
                {footer ?? (
                  <>
                    <Button variant="outline">Cancel</Button>
                    <Button variant="filled">Save</Button>
                  </>
                )}
              </div>
            )}
          </div>
        </>
      }
    />
  );
}

const PageHead = ({ title, sub }: { title: string; sub: string }) => (
  <div className="hw-ph">
    <div>
      <h1>{title}</h1>
      <p>{sub}</p>
    </div>
    <span className="hw-ph__a">
      <Button variant="outline">Export</Button>
      <Button variant="filled" leftIcon={Plus}>
        Invite member
      </Button>
    </span>
  </div>
);

const hit = (text: string, n: number) => (
  <span>
    <b>{text.slice(0, n)}</b>
    {text.slice(n)}
  </span>
);

function Suggestions() {
  return (
    <span className="hw-sug" data-focus="true">
      <SearchField value="ma" onChange={noop} placeholder="Search" className="hw-tsearch" />
      <div className="hw-sug__list" role="presentation">
        <p className="hw-sug__h">People</p>
        {PEOPLE.filter((p) => /^ma/i.test(p.name) || /^ma/i.test(p.name.split(' ')[1]!))
          .slice(0, 2)
          .map((p, i) => (
            <div key={p.id} className={`hw-sug__i${i === 0 ? ' is-on' : ''}`}>
              <Avatar src={p.photo} name={p.name} size="sm" />
              {hit(p.name, 2)}
              <small>{p.role}</small>
            </div>
          ))}
        <p className="hw-sug__h">Recent searches</p>
        {['marketing team', 'managers in Bengaluru'].map((s) => (
          <div key={s} className="hw-sug__i">
            <MagnifyingGlass size={20} />
            {hit(s, 2)}
          </div>
        ))}
      </div>
    </span>
  );
}

const SLIDES = [1, 2, 3, 4, 5];

function LoginCarousel() {
  return (
    <div className="sx sx-login hw-login">
      <div className="sx-login__form">
        <div className="sx-logo">
          <img src={asset('/brand/logomark.png')} alt="" width={40} height={40} />
          <img src={asset('/brand/wordmark-dark.png')} alt="Pixxels" height={21} />
        </div>
        <div className="sx-login__center">
          <div className="sx-login__head">
            <h3>Log in</h3>
            <p>Welcome back. Enter your details to continue.</p>
          </div>
          <TextField label="Email" placeholder="Enter your email" readOnly />
          <TextField label="Password" type="password" placeholder="Enter your password" readOnly />
          <Button variant="filled" size="lg">
            Log in
          </Button>
          <p className="sx-login__alt">
            New here?{' '}
            <Button variant="text" size="md">
              Create an account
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
      <div className="hw-login__visual" data-focus="true">
        <CarouselBanner
          className="hw-car"
          autoPlay={false}
          label="Highlights"
          slides={SLIDES.map((n) => (
            <div key={n} className="hw-slide">
              <img src={asset(`/carousel/banner-${n}.jpg`)} alt="" />
            </div>
          ))}
        />
      </div>
    </div>
  );
}

const SCREENS: Record<string, ReactNode> = {
  button: (
    <Workspace
      buttons={
        <span className="hw-btns" data-focus="true">
          <Button variant="tonal" size="md" rightIcon={FunnelSimple}>
            Filter
          </Button>
          <Button variant="outline" size="md">
            Configuration
          </Button>
          <Button variant="filled" size="md" leftIcon={Plus} rightIcon={CaretDown}>
            Create
          </Button>
        </span>
      }
    />
  ),
  'button-dropdown': (
    <Workspace
      menu
      buttons={
        <>
          <Button variant="tonal" size="md" rightIcon={FunnelSimple}>
            Filter
          </Button>
          <Button variant="outline" size="md">
            Configuration
          </Button>
          <span data-focus="true" data-open="true">
            <ButtonDropdown variant="filled" items={CREATE} onSelect={noop}>
              Create
            </ButtonDropdown>
          </span>
        </>
      }
    />
  ),
  'advanced-search': (
    <Workspace
      menu
      header={<PageHead title="People" sub="Everyone who has access to this workspace." />}
      topSearch={
        <div className="hw-adv" data-focus="true" data-open="true">
          <AdvancedSearch
            categories={CATS}
            category="all"
            onCategoryChange={noop}
            value=""
            onChange={noop}
            placeholder="Search"
          />
        </div>
      }
    />
  ),
  'search-field': <Workspace menu search={<Suggestions />} />,
  tooltip: (
    <Workspace
      tip={
        <Tooltip
          content="Show or hide columns"
          description="Choose which columns the table shows."
          open
          side="bottom"
        >
          <span data-focus="true">
            <IconButton variant="tonal" size="md" icon={Columns} label="Columns" />
          </span>
        </Tooltip>
      }
    />
  ),
  table: <Workspace tableFocus />,
  /* The Get started overview: the whole product screen, not one component. */
  overview: (
    <Workspace
      whole
      header={<PageHead title="Team" sub="Invite people and choose what they can open." />}
    />
  ),
  pagination: (
    <Workspace
      pagination={
        <div className="hx-wrap" data-focus="true">
          <Pagination
            page={1}
            pageCount={10}
            onPageChange={noop}
            pageSize={10}
            pageSizeOptions={[10, 20, 50]}
            onPageSizeChange={noop}
          />
        </div>
      }
    />
  ),
  badge: <Workspace badgeFocus />,
  toggle: <Workspace hover />,
  avatar: <Workspace avatarFocus />,
  sidebar: <Workspace sidebar />,
  breadcrumbs: (
    <Workspace
      crumbs={
        <div className="hw-crumbs" data-focus="true">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '#' },
              { label: 'Workspace', href: '#' },
              { label: 'Team', href: '#' },
              { label: 'People' },
            ]}
          />
        </div>
      }
      header={<PageHead title="People" sub="Everyone who has access to this workspace." />}
    />
  ),
  tabs: (
    <Workspace
      header={<PageHead title="Team" sub="Manage members, roles and invitations." />}
      tabs={
        <div className="hw-tabs" data-focus="true">
          <Tabs value="members" onValueChange={noop}>
            <TabList aria-label="Team sections">
              <Tab value="members">Members</Tab>
              <Tab value="roles">Roles</Tab>
              <Tab value="invites" badge={3}>
                Invitations
              </Tab>
              <Tab value="activity">Activity</Tab>
              <Tab value="settings">Settings</Tab>
            </TabList>
          </Tabs>
        </div>
      }
    />
  ),
  chip: (
    <Workspace
      chips={
        <div className="hw-chiprow" data-focus="true">
          <span className="hw-chiprow__l">Filters</span>
          <ChipDropdown
            leadingIcon={FunnelSimple}
            items={[
              { value: 'active', label: 'Status: Active' },
              { value: 'inactive', label: 'Status: Inactive' },
            ]}
            value="active"
            onChange={noop}
          >
            Status
          </ChipDropdown>
          <Chip leadingImage={face('daniel-hayes')} onRemove={noop}>
            Daniel Hayes
          </Chip>
          <Chip onRemove={noop}>Design</Chip>
          <Chip onRemove={noop}>Bengaluru</Chip>
          <Button variant="text" size="md">
            Clear all
          </Button>
        </div>
      }
    />
  ),
  alert: (
    <Workspace
      banner={
        <div className="hw-alerts" data-focus="true">
          <Alert
            status="warning"
            iconPosition="top"
            heading="Three invitations expire this week"
            onClose={noop}
            actions={
              <>
                <Button size="sm">Resend invites</Button>
                <Button size="sm" variant="outline">
                  View invitations
                </Button>
              </>
            }
          >
            People who have not accepted by Friday will need a new invitation to join the workspace.
          </Alert>
        </div>
      }
    />
  ),
  toast: (
    <Workspace
      over={
        <div className="hx-toast" data-focus="true">
          <Toast
            status="success"
            action={
              <Button size="sm" variant="text">
                Undo
              </Button>
            }
            onClose={noop}
          >
            Invitations sent to 12 people.
          </Toast>
        </div>
      }
    />
  ),
  'carousel-banner': <LoginCarousel />,
  drawer: (
    <Panel title="User details">
      <LabelledAvatar
        name="Daniel Hayes"
        secondary="daniel.hayes@company.com"
        size="lg"
        src={face('daniel-hayes')}
      />
      <Two>
        <Select label="Role" options={DEPTS} value="design" onChange={noop} />
        <Select label="Department" options={DEPTS} value="eng" onChange={noop} />
      </Two>
      <Two>
        <TextField label="Phone number" defaultValue="+91 98765 43210" readOnly />
        <TextField label="Location" defaultValue="Bengaluru" readOnly />
      </Two>
      <TextArea label="Notes" placeholder="Add a note for your team." rows={3} readOnly />
    </Panel>
  ),
  'text-field': (
    <Panel title="Add member" foot={false}>
      <TextField label="Full name" defaultValue="Priya Sharma" readOnly />
      <TextField
        label="Work email"
        placeholder="name@company.com"
        supportingText="We will send the invitation to this address."
        readOnly
      />
      <TextField label="Phone number" placeholder="+91 00000 00000" readOnly />
    </Panel>
  ),
  'text-area': (
    <Panel title="Add a note" foot={false}>
      <TextField label="Title" defaultValue="Onboarding follow-up" readOnly />
      <TextArea
        label="Note"
        placeholder="Write what the team should know."
        supportingText="Only people in this workspace can see notes."
        rows={6}
        readOnly
      />
    </Panel>
  ),
  select: (
    <Panel title="Change department" open>
      <Select label="Department" options={DEPTS} value="design" onChange={noop} />
    </Panel>
  ),
  'multi-select': (
    <Panel title="Add to teams" open>
      <MultiSelect label="Teams" options={DEPTS} value={['design', 'mkt']} onChange={noop} />
    </Panel>
  ),
  'chip-input': (
    <Panel title="Campaign tags">
      <TextField label="Campaign name" defaultValue="Spring launch" readOnly />
      <ChipInput label="Tags" value={['Email', 'Social', 'Launch']} onChange={noop} />
      <TextArea label="Summary" placeholder="Write one or two sentences." rows={3} readOnly />
    </Panel>
  ),
  'date-picker': (
    <Panel title="Schedule review" open foot={false}>
      <div data-open="true" className="hx-grp">
        <DatePickerField label="Start date" value={new Date(2025, 0, 10)} onChange={noop} />
      </div>
      <DatePickerField label="End date" value={new Date(2025, 0, 12)} onChange={noop} />
    </Panel>
  ),
  'file-upload': (
    <Panel title="Upload documents">
      <div className="sx-form__up">
        <div>
          <h4>Upload document</h4>
          <p>Drag and drop a document to attach it to this person.</p>
        </div>
        <FileUpload
          onFilesSelected={noop}
          title="Choose a file or drag and drop it here."
          helpText="txt, docx, pdf, jpeg, xlsx. Up to 50 MB."
          buttonLabel="Browse files"
          files={[
            {
              id: '1',
              name: 'Offer-letter.pdf',
              sizeLabel: '2.4 MB',
              status: 'uploaded',
            },
            {
              id: '2',
              name: 'ID-proof.jpeg',
              sizeLabel: '1.1 MB',
              status: 'uploading',
              progress: 60,
            },
          ]}
        />
      </div>
    </Panel>
  ),
  'number-stepper': (
    <Panel title="Add seats">
      <Two>
        <NumberStepper
          label="Team seats"
          value={12}
          min={1}
          max={50}
          onChange={noop}
          supportingText="$12 per seat each month."
        />
        <NumberStepper label="Guest seats" value={3} min={0} max={20} onChange={noop} />
      </Two>
      <Select label="Billing cycle" options={DEPTS} value="design" onChange={noop} />
    </Panel>
  ),
  checkbox: <Filters focus="checkbox" />,
  radio: <Filters focus="radio" />,
  'nested-select': (
    <Panel title="Assign to a team" open>
      <Select
        label="Area"
        options={[
          {
            value: 'design',
            label: 'Design',
            options: [
              { value: 'ux', label: 'UX' },
              { value: 'brand', label: 'Brand' },
            ],
          },
          { value: 'build', label: 'Build' },
        ]}
        value="ux"
        onChange={noop}
      />
    </Panel>
  ),
  'country-select': (
    <Panel title="Shipping address" open>
      <CountrySelect
        countries={COUNTRIES.filter((c) => ['IN', 'NZ', 'LK', 'SE', 'LR'].includes(c.code))}
        value="IN"
        onChange={noop}
      />
    </Panel>
  ),
  'phone-input': (
    <Panel title="Contact details" foot={false}>
      <TextField label="Full name" defaultValue="Priya Sharma" readOnly />
      <PhoneInput
        countries={COUNTRIES.filter((c) => ['IN', 'NZ', 'LK', 'SE', 'LR'].includes(c.code))}
        value="9876543210"
        onChange={noop}
        country="IN"
        onCountryChange={noop}
        required
      />
    </Panel>
  ),
};
SCREENS['main-navigation'] = SCREENS.sidebar!;
SCREENS['sub-navigation'] = (
  <Workspace
    sidebar
    over={
      <div className="hx-subnav">
        <SidebarSubMenu label="Team">
          <SidebarSubItem label="Members" selected />
          <SidebarSubItem label="Roles" />
          <SidebarSubItem label="Invites" />
          <SidebarSubItem label="Billing" />
        </SidebarSubMenu>
      </div>
    }
  />
);
SCREENS['chip-dropdown'] = SCREENS.chip!;
SCREENS['checkbox-dropdown'] = SCREENS.table!;
SCREENS['table-toolbar'] = SCREENS.table!;
SCREENS['column-visibility'] = SCREENS.table!;

/** One filter drawer, used by the Checkbox and the Radio pages. */
function Filters({ focus }: { focus: 'checkbox' | 'radio' }) {
  return (
    <Workspace
      short
      over={
        <>
          <div className="hx-dim" />
          <div className="hx-drawer">
            <div className="hx-drawer__head">
              <h4>Filters</h4>
              <X size={24} />
            </div>
            <div className="hx-drawer__body">
              <div className="hx-grp">
                <div data-focus={focus === 'checkbox' ? 'true' : undefined}>
                  <CheckboxGroup label="Status" vertical>
                    <Checkbox label="Active" defaultChecked />
                    <Checkbox label="Inactive" />
                    <Checkbox label="Pending invitation" defaultChecked />
                  </CheckboxGroup>
                </div>
                <div data-focus={focus === 'radio' ? 'true' : undefined}>
                  <RadioGroup label="Role" value="user" onChange={noop}>
                    <Radio value="all" label="All roles" />
                    <Radio value="admin" label="Admin" />
                    <Radio value="user" label="User" />
                  </RadioGroup>
                </div>
                <CheckboxGroup label="Department" vertical>
                  <Checkbox label="Design" defaultChecked />
                  <Checkbox label="Engineering" />
                  <Checkbox label="Marketing" />
                </CheckboxGroup>
              </div>
            </div>
            <div className="hx-drawer__foot">
              <Button variant="outline">Clear all</Button>
              <Button variant="filled">Apply filters</Button>
            </div>
          </div>
        </>
      }
    />
  );
}

export function hasScreen(slug: string) {
  return slug in SCREENS;
}

export default function HeroScreen({ slug }: { slug: string }) {
  return <Fit slug={slug}>{SCREENS[slug]}</Fit>;
}
