'use client';
import { useLayoutEffect, useRef, useState, type ReactNode } from 'react';
import { asset } from '@/lib/base';
import { AboutShowcase, Wall } from './AboutHero';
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
  CheckboxDropdown,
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
  BellSimple,
  CaretDown,
  CheckCircle,
  Columns,
  Dashboard,
  Files,
  FunnelSimple,
  GearSix,
  GitBranch,
  Link,
  MagnifyingGlass,
  Kanban,
  PaperPlaneRight,
  Sparkle,
  Terminal,
  Package,
  PencilSimple,
  Plus,
  ShieldCheck,
  SidebarSimple,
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
const CW_W = 3000;
const CW_H = 2100;
const SHORT = new Set([
  'button-dropdown',
  'checkbox',
  'checkbox-dropdown',
  'chip-dropdown',
  'country-select',
  'nested-select',
  'phone-input',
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
  'country-select',
  'date-picker',
  'multi-select',
  'nested-select',
  'phone-input',
  'select',
]);

/** Extra room around the component: [sideways, up and down]. */
const PAD: Record<string, [number, number]> = {
  'gs-components': [0, 0],
  button: [16, 92],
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
  checkbox: [16, 16],
  sidebar: [0, 0],
  'main-navigation': [0, 0],
  'sub-navigation': [0, 0],
  toast: [30, 24],
  overview: [0, 0],
  'gs-design': [0, 0],
  'gs-develop': [0, 0],
  'gs-ai': [0, 0],
  'gs-about': [0, 0],
  'carousel-banner': [0, 0],
};
const SCALE: Record<string, number> = {
  checkbox: 1,
  button: 1,
  'carousel-banner': 0.39,
  overview: 0.52,
  'gs-design': 0.52,
  'gs-develop': 0.52,
  'gs-ai': 0.52,
  'gs-about': 0.52,
};
type Anchor = ['l' | 'c' | 'r', 't' | 'c' | 'b'];
const ANCHOR: Record<string, Anchor> = {
  pagination: ['r', 'b'],
  table: ['l', 't'],
  checkbox: ['l', 't'],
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
  'gs-design': ['l', 't'],
  'gs-develop': ['l', 't'],
  'gs-ai': ['l', 't'],
  'gs-about': ['c', 'c'],
  button: ['r', 't'],
  avatar: ['l', 'c'],
};

function Fit({ slug, children }: { slug: string; children: ReactNode }) {
  const stage = useRef<HTMLDivElement>(null);
  const [t, setT] = useState<{ s: number; x: number; y: number } | null>(null);
  const stageW = slug === 'gs-components' ? CW_W : W;
  const stageH = slug === 'gs-components' ? CW_H : SHORT.has(slug) ? SHORT_H : H;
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
      const s =
        SCALE[slug] ??
        (slug === 'gs-components'
          ? Math.max(hw / CW_W, hh / CW_H, Math.min(hw / 1540, hh / 1100) * 0.8)
          : Math.min(1.15, Math.max(0.62, hw / 780)));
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
      const left = Math.min(Math.max(pick(bx, bw, viewW, px, ax), 0), Math.max(0, stageW - viewW));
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
        if (box.querySelector('[role="listbox"],[role="menu"],[role="dialog"]')) {
          /* It is open. Stop here, so the hero never clicks again while someone uses a playground. */
          if (timer) clearInterval(timer);
          return;
        }
        const trigger =
          box.querySelector<HTMLElement>('[aria-expanded="false"]') ??
          box.querySelector<HTMLElement>('[role="combobox"]') ??
          box.querySelector<HTMLElement>('input');
        if (!trigger) return;
        ['mousedown', 'mouseup', 'click'].forEach((n) =>
          trigger.dispatchEvent(new MouseEvent(n, { bubbles: true, cancelable: true })),
        );
        /* Show the field as clicked: focused, with its ring, without moving the page. */
        if (document.activeElement === document.body || document.activeElement === null) {
          (box.querySelector<HTMLElement>('input') ?? trigger).focus({ preventScroll: true });
        }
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
        width: stageW,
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
  /** Ids of the rows that start out ticked. */
  selected?: string[];
  avatarFocus?: boolean;
  badgeFocus?: boolean;
  hover?: boolean;
  menu?: boolean;
  short?: boolean;
};

/** The master product screen: sidebar, top bar with search, then the people table, as on the landing page. */
export function WsSidebar(x: Extras) {
  return (
    <div className="hx-sbwrap" data-focus={x.sidebar ? 'true' : undefined}>
      <Sidebar open footer={<SidebarItem icon={GearSix} label="Settings" />}>
        {x.whole ? (
          <div className="hw-sbtop">
            <SidebarToggle logo={logo} title="Pixxels" />
            <span className="hw-sbtog" aria-hidden="true">
              <SidebarSimple size={24} />
            </span>
          </div>
        ) : (
          <SidebarToggle logo={logo} title="Pixxels" />
        )}
        <SidebarItem icon={Dashboard} label="Dashboard" />
        <SidebarItem icon={UsersThree} label="Team" selected />
        <SidebarItem icon={Kanban} label="Projects" />
        <SidebarItem icon={Link} label="Integrations" />
        <SidebarItem icon={Stack} label="Reports" />
        <SidebarItem icon={ShieldCheck} label="Security" />
      </Sidebar>
    </div>
  );
}

function WsTop(x: Extras) {
  return (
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
        <IconButton variant="text" size="lg" icon={GearSix} label="Settings" />
        <IconButton variant="text" size="lg" icon={BellSimple} label="Notifications" />
        <Avatar src={face('daniel-hayes')} name="Daniel Hayes" size="lg" />
      </span>
    </div>
  );
}

export function WsTable(x: Extras) {
  return (
    <div className="hw-table" data-focus={x.tableFocus ? 'true' : undefined}>
      <Table
        rows={PEOPLE}
        getRowId={(r: Person) => r.id}
        selectable
        selectedIds={x.selected ?? []}
        onSelectedChange={noop}
        toolbar={
          <TableToolbar resultsText="24 results available">
            <Toggle label="Show hidden" />
            {x.search ?? (
              <SearchField value="" onChange={noop} placeholder="Search" className="hw-tsearch" />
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
                  <Toggle aria-label={`${r.name} active`} defaultChecked={r.status === 'Active'} />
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
  );
}

function Workspace(x: Extras) {
  const cls = ['sx', 'hw', x.hover && 'hw--hover', x.menu && 'hw--menu', x.short && 'hw--short']
    .filter(Boolean)
    .join(' ');
  return (
    <div className={cls} data-focus={x.whole ? 'true' : undefined}>
      <WsSidebar {...x} />
      <div className="hw-main">
        <WsTop {...x} />
        {x.crumbs}
        {x.header}
        {x.tabs}
        {x.banner}
        {x.chips}
        <WsTable {...x} />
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

/* ===== Get started heroes: the same product screen, with a window on top that says what the page is about ===== */

/** Design: rulers, a 12-column layout grid and guides switched on over the screen. */
/** A real piece of the screen, with an outline and its name. Sizes are the real ones. */
function Pick({
  name,
  x,
  y,
  w,
  h,
  children,
}: {
  name: string;
  x: number;
  y: number;
  w: number;
  h?: number;
  children: ReactNode;
}) {
  return (
    <div className="cw-pick" style={{ left: x, top: y, width: w, height: h }}>
      <div className="cw-pick__in">{children}</div>
      <i className="cw-h cw-h--tl" />
      <i className="cw-h cw-h--tr" />
      <i className="cw-h cw-h--bl" />
      <i className="cw-h cw-h--br" />
      <b className="cw-lbl">{name}</b>
    </div>
  );
}

/** A wall of real components, with the sidebar, the top bar and the table of the product screen picked out. */
function ComponentsWall() {
  return (
    <div className="ab ab--2 ab--free cw" aria-hidden="true">
      <Wall big />
      <div className="cw-veil" />
      <div style={{ position: 'absolute', left: 670, top: 450 }}>
        <Pick name="Navigation" x={90} y={220} w={240} h={940}>
          <WsSidebar whole />
        </Pick>
        <Pick name="Header" x={420} y={220} w={1152}>
          <div className="cw-bar">
            <WsTop />
          </div>
        </Pick>
        <Pick name="Table" x={420} y={430} w={1152}>
          <div className="cw-tab">
            <WsTable />
          </div>
        </Pick>
        <div
          data-focus="true"
          style={{ position: 'absolute', left: 60, top: 100, width: 1540, height: 1100 }}
        />
      </div>
    </div>
  );
}

function DesignGuides() {
  const colW = (1136 - 11 * 24) / 12;
  const ticksX = Array.from({ length: 144 }, (_, i) => i * 10);
  const ticksY = Array.from({ length: 104 }, (_, i) => i * 10);
  return (
    <svg className="gs-guides" viewBox="0 0 1440 1040" aria-hidden="true">
      {Array.from({ length: 12 }, (_, i) => (
        <rect
          key={i}
          x={272 + i * (colW + 24)}
          y={22}
          width={colW}
          height={1018}
          className="gs-col"
        />
      ))}
      <rect x="0" y="0" width="1440" height="22" className="gs-ruler" />
      <rect x="0" y="0" width="22" height="1040" className="gs-ruler" />
      {ticksX.map((x) => (
        <line
          key={`x${x}`}
          x1={x}
          x2={x}
          y1={x % 100 === 0 ? 4 : x % 50 === 0 ? 10 : 15}
          y2="22"
          className="gs-tick"
        />
      ))}
      {ticksY.map((y) => (
        <line
          key={`y${y}`}
          y1={y}
          y2={y}
          x1={y % 100 === 0 ? 4 : y % 50 === 0 ? 10 : 15}
          x2="22"
          className="gs-tick"
        />
      ))}
      {Array.from({ length: 14 }, (_, i) => (
        <text key={`tx${i}`} x={(i + 1) * 100 + 4} y="12" className="gs-rt">
          {(i + 1) * 100}
        </text>
      ))}
      {Array.from({ length: 10 }, (_, i) => (
        <text
          key={`ty${i}`}
          transform={`translate(12 ${(i + 1) * 100 + 4}) rotate(-90)`}
          className="gs-rt"
          textAnchor="start"
        >
          {(i + 1) * 100}
        </text>
      ))}
      <line x1="272" x2="272" y1="22" y2="1040" className="gs-guide" />
      <line x1="1408" x2="1408" y1="22" y2="1040" className="gs-guide" />
      <line x1="22" x2="1440" y1="88" y2="88" className="gs-guide" />
      <g transform="translate(300 98)">
        <rect width="250" height="28" rx="14" className="gs-chip" />
        <text x="14" y="18.5" className="gs-chip__t">
          Layout grid · 12 columns · 24 gutter
        </text>
      </g>
    </svg>
  );
}

/* Colours for the code shown in the Develop and AI-ready heroes. */
const TOKEN =
  /('[^']*'|"[^"]*"|\b(?:import|from|export|function|return|const)\b|<\/?[A-Z][A-Za-z]*|\b[a-zA-Z]+(?==[{"]))/g;
function hl(line: string): ReactNode {
  return line.split(TOKEN).map((t, i) => {
    if (!t) return null;
    let c = '';
    if (/^['"]/.test(t)) c = 's';
    else if (/^(import|from|export|function|return|const)$/.test(t)) c = 'k';
    else if (/^<\/?[A-Z]/.test(t)) c = 't';
    else if (i % 2 === 1) c = 'a';
    return c ? (
      <b key={i} className={c}>
        {t}
      </b>
    ) : (
      t
    );
  });
}
const TEAM_CODE = [
  "import { Table, TableToolbar } from '@pixxels/react';",
  "import '@pixxels/react/styles.css';",
  '',
  'export function Team() {',
  '  return (',
  '    <Table',
  '      rows={people}',
  '      columns={columns}',
  '      selectable',
  '      toolbar={<TableToolbar resultsText="24 results" />}',
  '    />',
  '  );',
  '}',
];
const Code = ({ lines, add }: { lines: string[]; add?: number[] }) => (
  <div className="vs-code">
    {lines.map((l, i) => (
      <div key={i} className={`vs-ln${add?.includes(i) ? ' is-add' : ''}`}>
        <em>{i + 1}</em>
        <span>{hl(l)}</span>
      </div>
    ))}
  </div>
);
const Tree = ({
  depth,
  label,
  on,
  dir,
}: {
  depth: number;
  label: string;
  on?: boolean;
  dir?: boolean;
}) => (
  <div className={`vs-tr${on ? ' is-on' : ''}`} style={{ paddingLeft: 14 + depth * 16 }}>
    <i className={dir ? 'd' : 'f'} />
    {label}
  </div>
);

/** Develop: a full code editor with a console, filling the picture. */
function Vscode() {
  return (
    <div className="vs vs--dev" data-focus="true" aria-hidden="true">
      <div className="vs-title">
        <i />
        <i />
        <i />
        <span>Team.tsx — pixxels-app</span>
      </div>
      <div className="vs-body">
        <div className="vs-act">
          <Files size={26} weight="fill" />
          <MagnifyingGlass size={26} />
          <GitBranch size={26} />
          <Package size={26} />
        </div>
        <div className="vs-side">
          <small>Explorer</small>
          <Tree depth={0} dir label="pixxels-app" />
          <Tree depth={1} dir label="src" />
          <Tree depth={2} label="Team.tsx" on />
          <Tree depth={2} label="App.tsx" />
          <Tree depth={2} label="main.tsx" />
          <Tree depth={1} dir label="public" />
          <Tree depth={1} label="package.json" />
          <Tree depth={1} label="README.md" />
        </div>
        <div className="vs-ed">
          <div className="vs-tabs">
            <span className="is-on">Team.tsx</span>
            <span>App.tsx</span>
            <span>package.json</span>
          </div>
          <Code lines={TEAM_CODE} />
        </div>
      </div>
      <div className="vs-term">
        <div className="vs-term__t">
          <Terminal size={16} /> <span>Terminal</span>
        </div>
        <pre>
          <b className="c">$</b> npm install @pixxels/react{'\n'}
          <b className="ok">✓</b> added 1 package{'\n'}
          <b className="c">$</b> npm run dev{'\n'}
          <b className="ok">✓</b> Ready in 312 ms{'\n'}
          {'  '}Local: <b className="u">http://localhost:3000</b>
        </pre>
      </div>
      <div className="vs-status">
        <span>
          <GitBranch size={14} /> main
        </span>
        <span>TypeScript React</span>
        <span>Ln 12, Col 1</span>
      </div>
    </div>
  );
}

/** Lines of plain text, with a few kinds of colour picked out by simple rules. */
const mdLine = (l: string): ReactNode => {
  if (l.startsWith('# ')) return <b className="h">{l}</b>;
  if (l.startsWith('>')) return <b className="q">{l}</b>;
  return l.split(/("[^"]*"|--px-\*|--px-[a-z-]+|`[^`]*`)/g).map((t, i) =>
    /^"/.test(t) ? (
      <b key={i} className="s">
        {t}
      </b>
    ) : /^--px/.test(t) || /^`/.test(t) ? (
      <b key={i} className="a">
        {t}
      </b>
    ) : (
      t
    ),
  );
};
const jsonLine = (l: string): ReactNode => {
  const m = l.match(/^(\s*)("[^"]+")(: )?(.*)$/);
  if (!m) return l;
  const [, sp, key, colon, rest] = m;
  const val = rest ? (
    /^"/.test(rest) ? (
      <b className="s">{rest}</b>
    ) : (
      <b className="t">{rest}</b>
    )
  ) : null;
  return (
    <>
      {sp}
      <b className="a">{key}</b>
      {colon}
      {val}
    </>
  );
};
const LLMS = [
  '# Pixxels Design System',
  '',
  '> A design system with React components, design tokens',
  '> and icons. Use them to build screens, instead of',
  '> writing custom styles.',
  '',
  'Rules for building with Pixxels:',
  '',
  '- Import components from "@pixxels/react".',
  '  Do not rebuild a component that exists.',
  '- Use the --px-* CSS variables for colour, spacing,',
  '  radius, type and shadow.',
  '- Do not hard-code hex values or pixel sizes.',
  '- Icons come from "@pixxels/icons".',
  '',
  'Machine-readable files:',
  '',
  '- components.json: every component, with its props',
  '- llms-full.txt: all documentation in one file',
  '- DESIGN.md: principles, tokens, states and accessibility',
];
const COMP = [
  '{',
  '  "name": "Button",',
  '  "import": "import { Button } from \'@pixxels/react\';",',
  '  "summary": "Starts an action.",',
  '  "props": [',
  '    {',
  '      "name": "variant",',
  "      \"type\": \"'filled' | 'tonal' | 'outline' | 'text'\",",
  '      "required": false,',
  '      "default": "filled"',
  '    },',
  '    {',
  '      "name": "size",',
  "      \"type\": \"'lg' | 'md' | 'sm'\",",
  '      "required": false,',
  '      "default": "md"',
  '    }',
  '  ],',
  '  "tokensUsed": ["--px-color-primary", "--px-radius-md"]',
  '}',
];

/** AI-ready: the plain files themselves, open side by side in an editor. */
function AiFiles() {
  return (
    <div className="vs vs--ai" data-focus="true" aria-hidden="true">
      <div className="vs-title">
        <i />
        <i />
        <i />
        <span>llms.txt — pixxels-design-system</span>
      </div>
      <div className="vs-body">
        <div className="vs-act">
          <Files size={26} weight="fill" />
          <MagnifyingGlass size={26} />
          <GitBranch size={26} />
          <Package size={26} />
        </div>
        <div className="vs-side">
          <small>Explorer</small>
          <Tree depth={0} dir label="pixxels-design-system" />
          <Tree depth={1} label="llms.txt" on />
          <Tree depth={1} label="llms-full.txt" />
          <Tree depth={1} label="components.json" />
          <Tree depth={1} label="DESIGN.md" />
          <Tree depth={1} dir label="docs" />
          <Tree depth={1} label="robots.txt" />
        </div>
        <div className="vs-split">
          <div className="vs-ed">
            <div className="vs-tabs">
              <span className="is-on">llms.txt</span>
            </div>
            <div className="vs-code vs-code--md">
              {LLMS.map((l, i) => (
                <div key={i} className="vs-ln">
                  <em>{i + 1}</em>
                  <span>{mdLine(l)}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="vs-ed">
            <div className="vs-tabs">
              <span className="is-on">components.json</span>
            </div>
            <div className="vs-code vs-code--md">
              {COMP.map((l, i) => (
                <div key={i} className="vs-ln">
                  <em>{i + 1}</em>
                  <span>{jsonLine(l)}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <div className="vs-status">
        <span>Plain text</span>
        <span>UTF-8</span>
        <span>Readable by any tool</span>
      </div>
    </div>
  );
}

/** About: the Pixxels logo, zoomed in until the whole screen is the mark: guides, selection box and cursor. */
function Mark() {
  return (
    <svg
      className="mk"
      data-focus="true"
      width="1440"
      height="940"
      viewBox="0 0 1440 940"
      aria-hidden="true"
    >
      <rect width="1440" height="940" fill="#fff" />
      <g transform="translate(113.0 -57.0) scale(1.07)">
        <g className="mk-guides">
          <path d="M128 -1200V2400M520 -1200V2400M-1200 128H2400M-1200 520H2400" />
        </g>
        <rect className="mk-box" x="128" y="128" width="392" height="392" />
        <g className="mk-cursor">
          <path d="M238 210 L443 290 Q455 298 443 312 L360 342 L330 428 Q318 442 305 428 L228 228 Q225 210 238 210 Z" />
        </g>
        <g className="mk-handles">
          <circle cx="128" cy="128" r="27" />
          <circle cx="520" cy="128" r="27" />
          <circle cx="128" cy="520" r="27" />
          <circle cx="520" cy="520" r="27" />
        </g>
        <g className="mk-chip" transform="translate(190 566)">
          <rect width="268" height="54" rx="8" />
          <text x="134" y="36" textAnchor="middle">
            Pixxels Design System
          </text>
        </g>
      </g>
    </svg>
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
          <Button
            variant="filled"
            size="md"
            leftIcon={Plus}
            rightIcon={CaretDown}
            style={{ boxShadow: '0 0 0 4px var(--px-color-focus-ring)' }}
          >
            Create
          </Button>
        </span>
      }
    />
  ),
  'button-dropdown': (
    <Panel title="Team members" open>
      <TextField label="Team name" defaultValue="Design team" readOnly />
      <ButtonDropdown variant="outline" items={CREATE} onSelect={noop}>
        Add people
      </ButtonDropdown>
    </Panel>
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
  overview: <Workspace whole />,
  'gs-design': <Workspace whole over={<DesignGuides />} />,
  'gs-develop': <Vscode />,
  'gs-ai': <AiFiles />,
  'gs-about': <AboutShowcase />,
  'gs-components': <ComponentsWall />,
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
      <Select label="Department" options={DEPTS.slice(0, 4)} value="design" onChange={noop} />
    </Panel>
  ),
  'multi-select': (
    <Panel title="Add to teams" open>
      <MultiSelect
        label="Teams"
        options={DEPTS.slice(0, 4)}
        value={['design', 'mkt']}
        onChange={noop}
      />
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
  checkbox: <Workspace tableFocus selected={['0', '2', '3']} />,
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
        countries={COUNTRIES.filter((c) => ['IN', 'NZ', 'LK', 'LR'].includes(c.code))}
        value="IN"
        onChange={noop}
      />
    </Panel>
  ),
  'phone-input': (
    <Panel title="Contact details" open foot={false}>
      <PhoneInput
        countries={COUNTRIES.filter((c) => ['IN', 'NZ', 'LK', 'LR'].includes(c.code))}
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
SCREENS['chip-dropdown'] = (
  <Panel title="Filter people">
    <ChipDropdown
      leadingIcon={FunnelSimple}
      defaultOpen
      items={[
        { value: 'active', label: 'Status: Active' },
        { value: 'inactive', label: 'Status: Inactive' },
        { value: 'invited', label: 'Status: Invited' },
      ]}
      value="active"
      onChange={noop}
    >
      Status
    </ChipDropdown>
  </Panel>
);
SCREENS['checkbox-dropdown'] = (
  <Panel title="Add people">
    <CheckboxDropdown
      defaultOpen
      checked={false}
      indeterminate
      onCheckedChange={noop}
      onSelect={noop}
      items={[
        { value: 'all', label: 'Select all' },
        { value: 'clear', label: 'Clear selection' },
        { value: 'invert', label: 'Invert selection' },
      ]}
    />
  </Panel>
);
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
