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
  Bell,
  CaretDown,
  CheckCircle,
  Columns,
  Dashboard,
  FunnelSimple,
  GearSix,
  Lightning,
  Link,
  Package,
  PencilSimple,
  Plus,
  ShieldCheck,
  Stack,
  UsersThree,
  X,
  XCircle,
} from '../icons';

/* Each screen is laid out at a real desktop size (1440px wide), then zoomed in on the component it shows. */
const W = 1440;
const H = 1040;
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

/** How much of the screen to show around the component: [sideways, up and down]. */
const PAD: Record<string, [number, number]> = {
  button: [160, 120],
  'button-dropdown': [260, 140],
  'advanced-search': [260, 150],
  tooltip: [260, 150],
  pagination: [260, 120],
  chip: [180, 110],
  tabs: [200, 130],
  breadcrumbs: [220, 130],
  avatar: [220, 130],
  'search-field': [200, 120],
  badge: [120, 150],
  toggle: [200, 150],
  alert: [60, 90],
  table: [24, 24],
  sidebar: [40, 24],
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
      const [px, py] = PAD[slug] ?? (SHORT.has(slug) ? [10, 10] : [36, 36]);
      const bx = r.left - a.left;
      const by = r.top - a.top;
      const fitW = hw / (r.width + px * 2);
      const fitH = hh / (r.height + py * 2);
      const s = Math.min(1.5, Math.max(slug === 'sidebar' ? 0.5 : 0.62, Math.min(fitW, fitH)));
      const viewW = hw / s;
      const viewH = hh / s;
      const cx = bx + r.width / 2;
      const cy = by + r.height / 2;
      const wantL =
        r.width + px * 2 > viewW
          ? slug === 'pagination'
            ? bx + r.width + px - viewW
            : bx - px
          : cx - viewW / 2;
      const wantT = r.height + py * 2 > viewH ? by - py : cy - viewH / 2;
      const left = Math.min(Math.max(wantL, 0), Math.max(0, W - viewW));
      const top = Math.min(Math.max(wantT, 0), Math.max(0, (SHORT.has(slug) ? 460 : H) - viewH));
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
        height: SHORT.has(slug) ? 460 : H,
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
const OWNERS = [
  'Daniel Hayes',
  'Hana Mori',
  'Marco Bennett',
  'Ethan Park',
  'Maya Johnson',
  'Aiko Tanaka',
  'Ryan Brooks',
  'Emily Carter',
];
const ROWS = [
  ['Spring launch', 'Product', 'Email, Social', 'Active'],
  ['Welcome series', 'Journey', 'Email', 'Active'],
  ['Loyalty rewards', 'Retention', 'Push, Email', 'Active'],
  ['Referral drive', 'Growth', 'Social', 'Active'],
  ['Winter sale', 'Product', 'Email, Web', 'Active'],
  ['Brand awareness', 'Awareness', 'Social, Video', 'Inactive'],
  ['Customer survey', 'Research', 'Email', 'Inactive'],
  ['Partner webinar', 'Event', 'Web', 'Inactive'],
  ['Holiday offers', 'Product', 'Email, Social', 'Inactive'],
  ['Re-engagement', 'Retention', 'Push', 'Inactive'],
].map(([name, type, channel, status], i) => ({
  id: String(i),
  name,
  type,
  channel,
  status,
  owner: OWNERS[i % OWNERS.length],
  photo: face(OWNERS[i % OWNERS.length].toLowerCase().replace(' ', '-')),
}));
type Row = (typeof ROWS)[number];
const TEAMS = [
  { value: 'design', label: 'Design' },
  { value: 'build', label: 'Engineering' },
  { value: 'ship', label: 'Marketing' },
];
const CATS = [
  { value: 'name', label: 'All' },
  { value: 'owner', label: 'Owner' },
  { value: 'channel', label: 'Channel' },
];
const MENU = [
  { value: 'csv', label: 'Export as CSV' },
  { value: 'pdf', label: 'Export as PDF' },
  { value: 'xlsx', label: 'Export as Excel' },
];
const logo = <img src={asset('/brand/logomark.png')} alt="" width={32} height={32} />;

type Extras = {
  crumbs?: ReactNode;
  tabs?: ReactNode;
  banner?: ReactNode;
  chips?: ReactNode;
  hero?: ReactNode;
  headExtra?: ReactNode;
  search?: ReactNode;
  topSearch?: ReactNode;
  tip?: ReactNode;
  buttons?: ReactNode;
  pagination?: ReactNode;
  sidebar?: boolean;
  over?: ReactNode;
  tableFocus?: boolean;
  badgeFocus?: boolean;
  toggleFocus?: boolean;
  short?: boolean;
};

/** The master product screen: sidebar, top bar with search, then a table card. Every hero zooms into a part of this. */
function Workspace(x: Extras) {
  return (
    <div className={`sx hw${x.short ? ' hw--short' : ''}`}>
      <div className="hx-sbwrap" data-focus={x.sidebar ? 'true' : undefined}>
        <Sidebar open footer={<SidebarItem icon={GearSix} label="Settings" />}>
          <SidebarToggle logo={logo} title="Pixxels" />
          <SidebarItem icon={Dashboard} label="Dashboard" />
          <SidebarItem icon={UsersThree} label="Customers" />
          <SidebarItem icon={Lightning} label="Campaigns" selected />
          <SidebarItem icon={Package} label="Products" />
          <SidebarItem icon={Link} label="Integrations" />
          <SidebarItem icon={Stack} label="Reports" />
          <SidebarItem icon={ShieldCheck} label="Security" />
        </Sidebar>
      </div>
      <div className="hw-main">
        <div className="hw-top">
          {x.topSearch ?? (
            <AdvancedSearch
              categories={CATS}
              category="name"
              onCategoryChange={noop}
              value=""
              onChange={noop}
              placeholder="Search"
            />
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
        {x.hero}
        {x.tabs}
        {x.banner}
        {x.chips}
        <div className="hw-table" data-focus={x.tableFocus ? 'true' : undefined}>
          <Table
            heading="Campaigns"
            rows={ROWS.slice(0, 8)}
            getRowId={(r: Row) => r.id}
            selectable
            selectedIds={[]}
            onSelectedChange={noop}
            toolbar={
              <TableToolbar resultsText="24 results available">
                {x.search ?? <SearchField value="" onChange={noop} placeholder="Search" />}
                {x.tip ?? <IconButton variant="tonal" size="md" icon={Columns} label="Columns" />}
                {x.buttons ?? (
                  <>
                    <Button variant="tonal" size="md" rightIcon={FunnelSimple}>
                      Filter
                    </Button>
                    <ButtonDropdown variant="outline" items={MENU} onSelect={noop}>
                      Export
                    </ButtonDropdown>
                    <Button variant="filled" size="md" rightIcon={Plus}>
                      Create
                    </Button>
                  </>
                )}
              </TableToolbar>
            }
            columns={[
              { key: 'name', header: 'Campaign', cell: (r: Row) => r.name },
              { key: 'type', header: 'Type', cell: (r: Row) => r.type },
              { key: 'channel', header: 'Channel', cell: (r: Row) => r.channel },
              { key: 'start', header: 'Start date', cell: () => '12/02/2025' },
              { key: 'end', header: 'End date', cell: () => '24/03/2025' },
              {
                key: 'status',
                header: 'Status',
                cell: (r: Row) =>
                  r.status === 'Active' ? (
                    <span data-focus={x.badgeFocus && r.id === '0' ? 'true' : undefined}>
                      <Badge type="success" icon={CheckCircle}>
                        Active
                      </Badge>
                    </span>
                  ) : (
                    <Badge type="error" icon={XCircle}>
                      Inactive
                    </Badge>
                  ),
              },
              {
                key: 'owner',
                header: 'Owner',
                cell: (r: Row) => <LabelledAvatar name={r.owner} size="sm" src={r.photo} />,
              },
              {
                key: 'act',
                header: '',
                cell: (r: Row) => (
                  <span className="hw-act">
                    <span data-focus={x.toggleFocus && r.id === '0' ? 'true' : undefined}>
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

/** A side panel over the dimmed screen, used by the form components. */
function Panel({
  title,
  children,
  all,
  extra,
}: {
  title: string;
  children: ReactNode;
  all?: boolean;
  extra?: ReactNode;
}) {
  return (
    <Workspace
      short
      over={
        <>
          <div className="hx-dim" />
          {extra}
          <div className="hx-drawer" data-focus={all ? 'true' : undefined}>
            <div className="hx-drawer__head">
              <h4>{title}</h4>
              <X size={24} />
            </div>
            <div className="hx-drawer__body">
              <div className="hx-grp" data-focus={all ? undefined : 'true'}>
                {children}
              </div>
            </div>
            <div className="hx-drawer__foot">
              <Button variant="outline">Cancel</Button>
              <Button variant="filled">Save</Button>
            </div>
          </div>
        </>
      }
    />
  );
}

const slide = (n: number, c: string, t: string, d: string) => (
  <div key={n} className="hx-slide" style={{ background: `var(--px-color-${c})` }}>
    <h3>{t}</h3>
    <p>{d}</p>
    <Button variant="outline" size="md">
      Learn more
    </Button>
  </div>
);

const SCREENS: Record<string, ReactNode> = {
  button: (
    <Workspace
      buttons={
        <span className="hw-btns" data-focus>
          <Button variant="tonal" size="md" rightIcon={FunnelSimple}>
            Filter
          </Button>
          <Button variant="outline" size="md">
            Export
          </Button>
          <Button variant="filled" size="md" rightIcon={Plus}>
            Create
          </Button>
        </span>
      }
    />
  ),
  'button-dropdown': (
    <Workspace
      buttons={
        <span className="hw-btns" data-focus>
          <Button variant="tonal" size="md" rightIcon={FunnelSimple}>
            Filter
          </Button>
          <ButtonDropdown variant="outline" items={MENU} onSelect={noop}>
            Export
          </ButtonDropdown>
          <Button variant="filled" size="md" rightIcon={Plus}>
            Create
          </Button>
        </span>
      }
    />
  ),
  'advanced-search': (
    <Workspace
      topSearch={
        <span className="hw-adv" data-focus>
          <AdvancedSearch
            categories={CATS}
            category="name"
            onCategoryChange={noop}
            value="Spring"
            onChange={noop}
            placeholder="Search"
          />
        </span>
      }
    />
  ),
  'search-field': (
    <Workspace
      search={
        <span data-focus>
          <SearchField value="Spring launch" onChange={noop} placeholder="Search" />
        </span>
      }
    />
  ),
  tooltip: (
    <Workspace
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
  table: <Workspace tableFocus />,
  pagination: (
    <Workspace
      pagination={
        <div className="hx-wrap" data-focus>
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
  toggle: <Workspace toggleFocus />,
  avatar: (
    <Workspace
      crumbs={
        <div className="hw-bar">
          <span className="hw-bar__t">Campaigns shared with</span>
          <span data-focus>
            <AvatarGroup>
              {GROUP.map((g) => (
                <Avatar key={g} src={face(g)} name={g.replace('-', ' ')} size="md" />
              ))}
            </AvatarGroup>
          </span>
        </div>
      }
    />
  ),
  breadcrumbs: (
    <Workspace
      crumbs={
        <div data-focus className="hw-crumbs">
          <Breadcrumbs
            items={[
              { label: 'Home', href: '#' },
              { label: 'Marketing', href: '#' },
              { label: 'Campaigns' },
            ]}
          />
        </div>
      }
    />
  ),
  tabs: (
    <Workspace
      tabs={
        <div data-focus className="hw-tabs">
          <Tabs value="all" onValueChange={noop}>
            <TabList aria-label="Campaign status">
              <Tab value="all">All campaigns</Tab>
              <Tab value="active" badge={12}>
                Active
              </Tab>
              <Tab value="scheduled">Scheduled</Tab>
              <Tab value="drafts">Drafts</Tab>
              <Tab value="archived">Archived</Tab>
            </TabList>
          </Tabs>
        </div>
      }
    />
  ),
  chip: (
    <Workspace
      chips={
        <div className="hx-chips" data-focus>
          <Chip leadingIcon={Plus} onRemove={noop}>
            Email
          </Chip>
          <Chip onRemove={noop}>Social</Chip>
          <Chip onRemove={noop}>Push</Chip>
          <Chip>Web</Chip>
          <Chip>Video</Chip>
        </div>
      }
    />
  ),
  alert: (
    <Workspace
      banner={
        <div data-focus>
          <Alert
            status="warning"
            heading="Three campaigns end this week"
            actions={
              <>
                <Button size="sm">Review</Button>
                <Button size="sm" variant="outline">
                  Dismiss
                </Button>
              </>
            }
          >
            Extend or archive them to keep your reports accurate.
          </Alert>
        </div>
      }
    />
  ),
  'carousel-banner': (
    <Workspace
      hero={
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
      }
    />
  ),
  sidebar: <Workspace sidebar />,
  toast: (
    <Workspace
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
            Campaign saved
          </Toast>
        </div>
      }
    />
  ),
  drawer: (
    <Panel all title="Edit campaign">
      <LabelledAvatar
        name="Ethan Park"
        secondary="Campaign owner"
        size="lg"
        src={face('ethan-park')}
      />
      <TextField label="Campaign name" defaultValue="Spring launch" readOnly />
      <Select label="Team" options={TEAMS} value="design" onChange={noop} />
      <TextArea label="Notes" placeholder="Anything the team should know." rows={3} readOnly />
    </Panel>
  ),
  'text-field': (
    <Panel all title="New campaign">
      <TextField label="Campaign name" defaultValue="Spring launch" readOnly />
      <TextField
        label="Campaign URL"
        defaultValue="spring-launch"
        supportingText="Lowercase letters and dashes only."
        readOnly
      />
      <Two>
        <TextField label="Budget" placeholder="For example, 5000" readOnly />
        <TextField label="Contact email" placeholder="name@company.com" readOnly />
      </Two>
    </Panel>
  ),
  'text-area': (
    <Panel all title="Campaign brief">
      <TextField label="Subject" defaultValue="Spring launch" readOnly />
      <TextArea
        label="Message"
        placeholder="Describe the goal and the audience."
        supportingText="You can add files after you save."
        rows={6}
        readOnly
      />
    </Panel>
  ),
  select: (
    <Panel all title="Assign campaign">
      <Select label="Owner team" options={TEAMS} value="design" onChange={noop} />
      <Select label="Lead team" options={TEAMS} value="build" onChange={noop} />
      <Select label="Priority" options={TEAMS} value="ship" onChange={noop} />
    </Panel>
  ),
  'multi-select': (
    <Panel all title="Choose audience">
      <MultiSelect label="Teams" options={TEAMS} value={['design', 'ship']} onChange={noop} />
      <TextField label="Email addresses" placeholder="name@company.com" readOnly />
      <TextArea label="Message" placeholder="Add a short note." rows={3} readOnly />
    </Panel>
  ),
  'chip-input': (
    <Panel all title="Campaign tags">
      <TextField label="Campaign name" defaultValue="Spring launch" readOnly />
      <ChipInput label="Tags" value={['Email', 'Social', 'Launch']} onChange={noop} />
      <TextArea label="Summary" placeholder="Write one or two sentences." rows={3} readOnly />
    </Panel>
  ),
  'date-picker': (
    <Workspace
      short
      over={
        <>
          <div className="hx-dim" />
          <div className="hx-drawer">
            <div className="hx-drawer__head">
              <h4>Schedule campaign</h4>
              <X size={24} />
            </div>
            <div className="hx-drawer__body">
              <div className="hx-grp">
                <Two>
                  <DatePickerField
                    label="Start date"
                    value={new Date(2025, 0, 10)}
                    onChange={noop}
                  />
                  <DatePickerField label="End date" value={new Date(2025, 0, 12)} onChange={noop} />
                </Two>
                <TextArea
                  label="Notes"
                  placeholder="Anything the team should know."
                  rows={3}
                  readOnly
                />
              </div>
            </div>
          </div>
          <div className="hx-cal hx-pop">
            <DatePicker value={new Date(2025, 0, 10)} onChange={noop} />
          </div>
          <div className="hx-fb" data-focus />
        </>
      }
    />
  ),
  'file-upload': (
    <Panel all title="Upload assets">
      <FileUpload
        onFilesSelected={noop}
        title="Choose a file or drag and drop it here."
        helpText="png, jpg, pdf, mp4. Up to 50 MB."
        buttonLabel="Browse files"
      />
      <TextField label="File name" placeholder="Give it a name" readOnly />
    </Panel>
  ),
  'number-stepper': (
    <Panel all title="Team plan">
      <Two>
        <NumberStepper label="Seats" value={12} onChange={noop} />
        <Select label="Billing cycle" options={TEAMS} value="design" onChange={noop} />
      </Two>
      <div className="hx-sum">
        <span>12 seats x $12</span>
        <b>$144.00 per month</b>
      </div>
    </Panel>
  ),
  radio: (
    <Panel all title="Choose audience">
      <RadioGroup label="Audience" value="team" onChange={noop}>
        <Radio value="all" label="Everyone" />
        <Radio value="team" label="Existing customers" />
        <Radio value="new" label="New sign-ups" />
        <Radio value="vip" label="VIP members" />
      </RadioGroup>
    </Panel>
  ),
  checkbox: (
    <Panel all title="Channels">
      <div className="hx-checks">
        {['Email', 'Push', 'Social', 'Web banner', 'SMS', 'Video'].map((l, i) => (
          <Checkbox key={l} label={l} defaultChecked={i < 3} />
        ))}
      </div>
    </Panel>
  ),
};

export function hasScreen(slug: string) {
  return slug in SCREENS;
}

export default function HeroScreen({ slug }: { slug: string }) {
  return <Fit slug={slug}>{SCREENS[slug]}</Fit>;
}
