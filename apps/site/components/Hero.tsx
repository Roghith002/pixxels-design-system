'use client';
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  Cube,
  ShieldCheck,
  Lightning,
  ArrowsClockwise,
  ArrowUpRight,
  PencilSimple,
  Trash,
} from './icons';
import {
  Tooltip,
  Badge,
  Button,
  IconButton,
  LabelledAvatar,
  Pagination,
  SearchField,
  Table,
  TableToolbar,
  Toggle,
  useToast,
} from './ui';
import {
  CaretDown,
  CheckCircle,
  Columns,
  DotsThreeVertical,
  FunnelSimple,
  Plus,
  XCircle,
} from './icons';
import { asset, FIGMA_COMMUNITY_URL, GITHUB, PORTFOLIO } from '@/lib/base';
import { GithubMark } from './GithubMark';
import type { Icon } from '@pixxels/icons';

/* ---------- Data ---------- */
type Role = 'Admin' | 'Sub Admin' | 'User';
type User = {
  id: string;
  photo: string;
  name: string;
  email: string;
  role: Role;
  active: boolean;
  hidden?: boolean;
  phone: string;
  dept: string;
  city: string;
  date: string;
};
const DEPTS = ['Marketing', 'Design', 'Engineering', 'Sales', 'Support', 'Finance', 'People'];
const CITIES = ['Bengaluru', 'Mumbai', 'Pune', 'Delhi', 'Hyderabad', 'Chennai'];
const RAW: [string, Role, boolean, boolean?][] = [
  ['Daniel Hayes', 'Admin', true],
  ['Hana Mori', 'Sub Admin', true],
  ['Marco Bennett', 'Sub Admin', false],
  ['Ethan Park', 'User', true],
  ['Maya Johnson', 'User', true],
  ['Leah Torres', 'User', true],
  ['Noah Fischer', 'Sub Admin', true],
  ['Ivy Chen', 'User', false],
  ['Omar Khalid', 'User', true],
  ['Zoe Martin', 'User', true],
  ['Luca Rossi', 'Admin', true],
  ['Nina Petrova', 'User', true],
  ['Kai Nakamura', 'User', false],
  ['Sara Lindqvist', 'Sub Admin', true],
  ['Tomas Silva', 'User', true],
  ['Aria Patel', 'User', true],
  ['Felix Wagner', 'User', true],
  ['Ruby Adams', 'User', false],
  ['Jonas Berg', 'User', true],
  ['Mila Novak', 'Sub Admin', true],
  ['Owen Clarke', 'User', true],
  ['Priya Nair', 'User', true],
  ['Hugo Moreau', 'User', true],
  ['Elena Costa', 'User', true],
  ['Theo Walker', 'User', false, true],
  ['Lina Haddad', 'User', true, true],
  ['Sven Olsen', 'User', true, true],
  ['Yara Diaz', 'Sub Admin', false, true],
  ['Ben Foster', 'User', true, true],
  ['Cleo Grant', 'User', true, true],
];
const FACES = [
  'daniel-hayes',
  'hana-mori',
  'marco-bennett',
  'ethan-park',
  'maya-johnson',
  'aiko-tanaka',
  'emily-carter',
  'ryan-brooks',
  'kevin-liu',
  'sofia-martinez',
];
const USERS: User[] = RAW.map(([name, role, active, hidden], i) => ({
  id: `u${i}`,
  name,
  role,
  active,
  hidden,
  photo: asset(`/people/${FACES[i % FACES.length]}.jpg`),
  email: `${name.toLowerCase().replace(/\s+/g, '')}@gmail.com`,
  phone: `+91 9${String(876543210 + i * 1117).slice(-9)}`,
  dept: DEPTS[(i * 3) % DEPTS.length],
  city: CITIES[(i * 5) % CITIES.length],
  date: `${String(1 + ((i * 7) % 28)).padStart(2, '0')}/${String(1 + ((i * 5) % 12)).padStart(2, '0')}/2025`,
}));

/* ---------- What each part is, shown in the popup ---------- */
const PARTS: Record<string, { name: string; family: string; text: string }> = {
  badge: {
    name: 'Badge',
    family: 'Data display',
    text: 'A small label that shows a status, such as Active or Inactive.',
  },
  avatar: {
    name: 'Avatar',
    family: 'Data display',
    text: 'A round photo that stands for a person. It shows initials when there is no photo.',
  },
  checkbox: {
    name: 'Checkbox',
    family: 'Inputs',
    text: 'A box that picks one row. The one in the header picks every row on the page.',
  },
  toggle: {
    name: 'Toggle',
    family: 'Inputs',
    text: 'A switch for one setting. Here it shows or hides archived users.',
  },
  search: {
    name: 'Search field',
    family: 'Inputs',
    text: 'A text box that finds rows as you type. Escape clears it.',
  },
  columns: {
    name: 'Icon button',
    family: 'Actions',
    text: 'A button with only an icon. Here it shows or hides the extra columns.',
  },
  config: {
    name: 'Button',
    family: 'Actions',
    text: 'An outline button for a secondary action that sits next to the main one.',
  },
  filter: {
    name: 'Button',
    family: 'Actions',
    text: 'A tonal button for a secondary action. Here it keeps only active users.',
  },
  create: {
    name: 'Button',
    family: 'Actions',
    text: 'The filled button is the main action on a screen. It can carry an icon.',
  },
  header: {
    name: 'Table',
    family: 'Data',
    text: 'Column headings. A heading with arrows sorts the rows when you press it.',
  },
  rowtoggle: {
    name: 'Toggle',
    family: 'Inputs',
    text: 'A switch for one setting. Here it turns a user on or off and the status changes with it.',
  },
  rowedit: {
    name: 'Icon button',
    family: 'Actions',
    text: 'A button with only an icon. Hover or focus it to see its tooltip.',
  },
  rowdelete: {
    name: 'Icon button',
    family: 'Actions',
    text: 'The same icon button in the error colour for a risky action. Here it removes the row and offers Undo.',
  },
  pagination: {
    name: 'Pagination',
    family: 'Navigation',
    text: 'Moves between pages and sets how many rows show at once.',
  },
};
type Pin = { key: string; el: HTMLElement } | null;
type Box = { x: number; y: number; w: number; h: number };
type Geo = Box & { cols: number[]; rows: number[]; sw: number; sh: number };

/** Finds which Pixxels component sits under an element. Parts we render carry data-part. */
function partOf(target: EventTarget | null, stop: HTMLElement | null): Pin {
  let el = target instanceof HTMLElement ? target : null;
  while (el && el !== stop) {
    const k = el.dataset?.part;
    if (k && PARTS[k]) return { key: k, el };
    if (el.tagName === 'TH') return { key: 'header', el };
    if (el.tagName === 'LABEL' && el.querySelector('input[type="checkbox"]') && el.closest('table'))
      return { key: 'checkbox', el };
    el = el.parentElement;
  }
  return null;
}

/** Axis cursor: guides and an X/Y readout follow the mouse inside the stage. Built for this site. Only transform and opacity change. */
function useAxisCursor(stage: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = stage.current;
    if (!el) return;
    if (
      !matchMedia('(hover: hover) and (pointer: fine)').matches ||
      matchMedia('(prefers-reduced-motion: reduce)').matches
    )
      return;
    const v = el.querySelector<HTMLElement>('[data-ax="v"]');
    const h = el.querySelector<HTMLElement>('[data-ax="h"]');
    const tag = el.querySelector<HTMLElement>('[data-ax="tag"]');
    const dot = el.querySelector<HTMLElement>('[data-ax="dot"]');
    if (!v || !h || !tag || !dot) return;
    let raf = 0,
      x = 0,
      y = 0;
    const paint = () => {
      raf = 0;
      v.style.transform = `translate3d(${x}px,0,0)`;
      h.style.transform = `translate3d(0,${y}px,0)`;
      dot.style.transform = `translate3d(${x - 4}px,${y - 4}px,0)`;
      const tx = x + 12 + 96 > el.clientWidth ? x - 12 - 96 : x + 12;
      const ty = y + 12 + 28 > el.clientHeight ? y - 12 - 28 : y + 12;
      tag.style.transform = `translate3d(${tx}px,${ty}px,0)`;
      tag.textContent = `X:${Math.round(x)}  Y:${Math.round(y)}`;
    };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = el.getBoundingClientRect();
      x = e.clientX - r.left;
      y = e.clientY - r.top;
      el.classList.add('is-aiming');
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const leave = () => el.classList.remove('is-aiming');
    el.addEventListener('pointermove', move);
    el.addEventListener('pointerleave', leave);
    return () => {
      el.removeEventListener('pointermove', move);
      el.removeEventListener('pointerleave', leave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [stage]);
}

// The official Figma mark (your SVG), drawn at icon size.
const FigmaMark = ({ size = 16 }: { size?: number | string }) => {
  const h = typeof size === 'number' ? size : parseInt(String(size), 10) || 16;
  return (
    <img
      src={asset('/brand/figma-logo.svg')}
      alt=""
      height={h}
      width={Math.round(h * 0.67)}
      style={{ display: 'block', flex: 'none' }}
    />
  );
};

const TICKER = [
  { Icon: Cube, text: 'One source of truth' },
  { Icon: ShieldCheck, text: 'Fewer inconsistencies' },
  { Icon: Lightning, text: 'Faster handoff' },
  { Icon: ArrowsClockwise, text: 'Less rework' },
];

export function Hero() {
  const { toast, dismiss } = useToast();
  const [users, setUsers] = useState<User[]>(USERS);
  const openFigma = () => {
    if (FIGMA_COMMUNITY_URL) window.open(FIGMA_COMMUNITY_URL, '_blank', 'noopener,noreferrer');
    else toast({ status: 'info', message: 'The Figma Community link will be added soon.' });
  };
  const section = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const pop = useRef<HTMLDivElement>(null);
  const tableBox = useRef<HTMLDivElement>(null);
  const [geo, setGeo] = useState<Geo | null>(null);
  const [selected, setSelected] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [size, setSize] = useState(10);
  const [query, setQuery] = useState('');
  const [showHidden, setShowHidden] = useState(false);
  const [onlyActive, setOnlyActive] = useState(false);
  const [showExtra, setShowExtra] = useState(true);
  const [sort, setSort] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);
  const [level] = useState(0); // every column stays; small screens scroll sideways
  const [guides, setGuides] = useState(false);
  const [tz, setTz] = useState(1);
  const [pin, setPin] = useState<Pin>(null);
  const [hover, setHover] = useState<Pin>(null);
  const [pinBox, setPinBox] = useState<Box | null>(null);
  const [hoverBox, setHoverBox] = useState<Box | null>(null);
  const [popPos, setPopPos] = useState<{ x: number; y: number } | null>(null);
  useAxisCursor(stage);

  // Hide the side chapter dots while the hero is on screen (they would sit on the ruler).
  useEffect(() => {
    const s = section.current;
    if (!s) return;
    const io = new IntersectionObserver(
      ([e]) => {
        document.documentElement.dataset.hero = e.isIntersecting ? '1' : '0';
      },
      { threshold: 0.2 },
    );
    io.observe(s);
    return () => {
      io.disconnect();
      delete document.documentElement.dataset.hero;
    };
  }, []);

  /* ---------- Table data ---------- */
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    let list = users.filter(
      (u) =>
        (showHidden || !u.hidden) &&
        (!onlyActive || u.active) &&
        (!q || `${u.name} ${u.email} ${u.role}`.toLowerCase().includes(q)),
    );
    if (sort)
      list = [...list].sort(
        (a, b) => (sort.direction === 'asc' ? 1 : -1) * a.role.localeCompare(b.role),
      );
    return list;
  }, [users, query, showHidden, onlyActive, sort]);
  const pageCount = Math.max(1, Math.ceil(filtered.length / size));
  const rows = filtered.slice((page - 1) * size, page * size);
  useEffect(() => {
    setPage(1);
  }, [query, showHidden, onlyActive, size]);
  useEffect(() => {
    if (page > pageCount) setPage(pageCount);
  }, [page, pageCount]);

  const columns = [
    {
      key: 'user',
      header: 'User',
      ...(level === 0 ? { width: 233.03 } : {}),
      cell: (u: User) => (
        <span data-part="avatar" className="part">
          <LabelledAvatar name={u.name} secondary={u.email} src={u.photo} size="sm" />
        </span>
      ),
    },
    ...(level < 3
      ? [{ key: 'role', header: 'Role', sortable: true, width: 141.36, cell: (u: User) => u.role }]
      : []),
    ...(showExtra && level < 1
      ? [{ key: 'phone', header: 'Phone Number', width: 141.36, cell: (u: User) => u.phone }]
      : []),
    ...(showExtra && level < 2
      ? [{ key: 'dept', header: 'Department', width: 141.36, cell: (u: User) => u.dept }]
      : []),
    ...(showExtra && level < 1
      ? [{ key: 'city', header: 'Location', width: 141.36, cell: (u: User) => u.city }]
      : []),
    {
      key: 'status',
      header: 'Status',
      width: 141.36,
      cell: (u: User) => (
        <span data-part="badge" className="part">
          {u.active ? (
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
    ...(showExtra && level < 2
      ? [{ key: 'date', header: 'Date', width: 149.6, cell: (u: User) => u.date }]
      : []),
  ];

  const flip = (u: User) =>
    setUsers((cur) => cur.map((x) => (x.id === u.id ? { ...x, active: !x.active } : x)));
  const remove = (u: User) => {
    const idx = users.findIndex((x) => x.id === u.id);
    setUsers((cur) => cur.filter((x) => x.id !== u.id));
    let tid = 0;
    tid = toast({
      status: 'neutral',
      message: `${u.name} deleted`,
      action: (
        <Button
          variant="text"
          size="sm"
          onClick={() => {
            setUsers((cur) => {
              const c = [...cur];
              c.splice(Math.min(idx, c.length), 0, u);
              return c;
            });
            dismiss(tid);
          }}
        >
          Undo
        </Button>
      ),
    });
  };
  const actions = (u: User) => (
    <span className="row-actions">
      <span data-part="rowtoggle" className="part">
        <Tooltip content={u.active ? 'Deactivate' : 'Activate'} side="bottom">
          <Toggle
            size="md"
            aria-label={`${u.active ? 'Deactivate' : 'Activate'} ${u.name}`}
            checked={u.active}
            onChange={() => flip(u)}
          />
        </Tooltip>
      </span>
      <span data-part="rowedit" className="part">
        <Tooltip content="Edit" side="bottom">
          <IconButton
            icon={PencilSimple}
            label={`Edit ${u.name}`}
            variant="text"
            size="sm"
            onClick={() => toast({ status: 'info', message: 'The edit form would open here.' })}
          />
        </Tooltip>
      </span>
      <span data-part="rowdelete" className="part row-actions__delete">
        <Tooltip content="Delete" side="bottom">
          <IconButton
            icon={Trash}
            label={`Delete ${u.name}`}
            variant="text"
            size="sm"
            onClick={() => remove(u)}
          />
        </Tooltip>
      </span>
    </span>
  );
  const withActions = <C extends { cell: (u: User) => React.ReactNode }>(cols: C[]) =>
    cols.map((c, i) =>
      i === cols.length - 1
        ? {
            ...c,
            cell: (u: User) => (
              <>
                {c.cell(u)}
                {actions(u)}
              </>
            ),
          }
        : c,
    );

  /* ---------- Inspector: hover shows an outline, click or keyboard focus pins it ---------- */
  const boxOf = (el: HTMLElement): Box | null => {
    const s = stage.current;
    if (!s || !el.isConnected) return null;
    const a = s.getBoundingClientRect(),
      r = el.getBoundingClientRect();
    return { x: r.left - a.left, y: r.top - a.top, w: r.width, h: r.height };
  };
  const same = (a: Box | null, b: Box | null) =>
    a === b || (!!a && !!b && a.x === b.x && a.y === b.y && a.w === b.w && a.h === b.h);
  const remeasure = () => {
    if (pin && !pin.el.isConnected) {
      setPin(null);
      setPinBox(null);
      return;
    }
    const pb = pin ? boxOf(pin.el) : null,
      hb = hover ? boxOf(hover.el) : null;
    const t = tableBox.current;
    if (t) {
      const tb = boxOf(t);
      if (tb) {
        const cols = Array.from(t.querySelectorAll<HTMLElement>('thead th'))
          .slice(1)
          .map((th) => Math.round(boxOf(th)?.x ?? 0));
        const trs = Array.from(t.querySelectorAll<HTMLElement>('tbody tr')).map((tr) => boxOf(tr));
        // Only rows that sit above the pagination bar are on show; the rest are clipped by the card.
        const foot = t.querySelector<HTMLElement>('[data-part="pagination"]');
        const footTop = (foot && boxOf(foot)?.y) || tb.y + tb.h;
        const shown = trs.filter((b) => b && b.y + b.h <= footTop + 1);
        const rows = shown.length
          ? [
              ...shown.map((b) => Math.round(b?.y ?? 0)),
              Math.round((shown[shown.length - 1]?.y ?? 0) + (shown[shown.length - 1]?.h ?? 0)),
            ]
          : [];
        const g: Geo = {
          x: Math.round(tb.x * 10) / 10,
          y: Math.round(tb.y),
          w: Math.round(tb.w * 10) / 10,
          h: Math.round(tb.h),
          cols,
          rows,
          sw: stage.current?.clientWidth ?? 0,
          sh: stage.current?.clientHeight ?? 0,
        };
        setGeo((o) => (o && JSON.stringify(o) === JSON.stringify(g) ? o : g));
      }
    }
    setPinBox((o) => (same(o, pb) ? o : pb));
    setHoverBox((o) => (same(o, hb) ? o : hb));
  };
  // The table is drawn at about 60% of the stage width (never below 75% of its real size), like the Figma design.
  useLayoutEffect(() => {
    const s = stage.current;
    if (!s) return;
    const fit = () => {
      const W = s.clientWidth;
      // width: the table takes about 60% of the stage. height: it must leave room for the nav (80px), the band and the stage padding, so the hero always fits the window.
      const band = document.querySelector<HTMLElement>('.hero2__band')?.offsetHeight ?? 201;
      const byWidth = (W * 0.7) / 1147;
      const byHeight = (window.innerHeight - 80 - band - 120) / 451;
      const z =
        window.innerWidth <= 1180
          ? 1
          : Math.min(1, Math.max(0.7, Math.round(Math.min(byWidth, byHeight) * 100) / 100));
      setTz((o) => (o === z ? o : z));
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(s);
    return () => ro.disconnect();
  }, []);
  useLayoutEffect(remeasure); // after every render, so the outline follows the part
  // The table sits on a 16-column grid: about 15px at each side and 13px between columns, at the table's own scale.
  const wide = typeof window !== 'undefined' && window.innerWidth > 1180;
  const gridG = 13.03 * tz;
  const gridW = geo ? 57.64 * tz : 0;
  const gridCols = geo
    ? wide
      ? Array.from({ length: 16 }, (_, i) => geo.x + 15.86 * tz + i * (gridW + gridG))
      : [...geo.cols, geo.x + geo.w].slice(0, -1)
    : [];
  const guideX = geo
    ? wide
      ? gridCols.flatMap((cx) => [cx, cx + gridW])
      : [geo.x, ...geo.cols, geo.x + geo.w]
    : [];
  useEffect(() => {
    const s = stage.current;
    if (!s) return;
    const ro = new ResizeObserver(remeasure);
    ro.observe(s);
    window.addEventListener('resize', remeasure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', remeasure);
    };
  });
  useLayoutEffect(() => {
    const s = stage.current,
      p = pop.current;
    if (!s || !p || !pinBox) {
      setPopPos(null);
      return;
    }
    const W = s.clientWidth,
      H = s.clientHeight,
      pw = p.offsetWidth,
      ph = p.offsetHeight;
    let x = pinBox.x + pinBox.w / 2,
      y = pinBox.y + pinBox.h + 12;
    if (x + pw > W - 8) x = Math.max(8, pinBox.x + pinBox.w / 2 - pw);
    if (y + ph > H - 8) y = Math.max(8, pinBox.y - 12 - ph);
    x = Math.min(Math.max(8, x), Math.max(8, W - pw - 8));
    setPopPos((o) => (o && o.x === x && o.y === y ? o : { x, y }));
  }, [pinBox, pin]);
  useEffect(() => {
    try {
      if (sessionStorage.getItem('px-guides') === '1') setGuides(true);
    } catch {}
  }, []);
  useEffect(() => {
    try {
      sessionStorage.setItem('px-guides', guides ? '1' : '0');
    } catch {}
  }, [guides]);
  useEffect(() => {
    const k = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPin(null);
      const t = e.target as HTMLElement | null;
      const typing = !!t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
      if ((e.key === 'g' || e.key === 'G') && !typing && !e.metaKey && !e.ctrlKey && !e.altKey)
        setGuides((v) => !v);
    };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, []);

  const onClick = (e: React.MouseEvent) => {
    if (pop.current?.contains(e.target as Node)) return;
    const p = partOf(e.target, stage.current);
    setPin(p);
  };
  const onFocus = (e: React.FocusEvent) => {
    if (!(e.target as HTMLElement).matches(':focus-visible')) return;
    const p = partOf(e.target, stage.current);
    if (p) setPin(p);
  };
  const onMove = (e: React.PointerEvent) => {
    if (e.pointerType !== 'mouse') return;
    const p = partOf(e.target, stage.current);
    setHover((o) => (o?.el === p?.el ? o : p));
  };

  const info = pin ? PARTS[pin.key] : null;
  const cx = pinBox ? Math.round(pinBox.x + pinBox.w / 2) : 0;
  const cy = pinBox ? Math.round(pinBox.y + pinBox.h / 2) : 0;

  return (
    <section className="hero2" id="hero" aria-labelledby="hero-h" ref={section}>
      <div
        className={`hero2__stage${pin ? ' is-pinned' : ''}${guides ? ' show-grid' : ''}`}
        ref={stage}
        onClick={onClick}
        onFocus={onFocus}
        onPointerMove={onMove}
        onPointerLeave={() => setHover(null)}
      >
        <i className="ruler ruler--t" aria-hidden="true" />
        <i className="ruler ruler--b" aria-hidden="true" />
        <i className="ruler ruler--l" aria-hidden="true" />
        <i className="ruler ruler--r" aria-hidden="true" />
        <i className="plus plus--tl" aria-hidden="true" />
        <i className="plus plus--tr" aria-hidden="true" />
        <i className="plus plus--bl" aria-hidden="true" />
        <i className="plus plus--br" aria-hidden="true" />
        <span className="hero2__eyebrow hero2__eyebrow--l">
          DESIGN SYSTEM · V1.0 · BY{' '}
          {PORTFOLIO ? (
            <a href={PORTFOLIO} target="_blank" rel="noreferrer">
              ROGHITH JM
            </a>
          ) : (
            'ROGHITH JM'
          )}
        </span>
        <span className="hero2__eyebrow hero2__eyebrow--r">FIGMA / REACT</span>

        <div className="hero2__guides">
          <Toggle
            size="sm"
            label="Grid (G)"
            checked={guides}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setGuides(e.target.checked)}
          />
        </div>

        <div className="hero2__table" ref={tableBox} style={{ zoom: tz }}>
          <Table
            columns={withActions(columns)}
            rows={rows}
            getRowId={(u: User) => u.id}
            toolbar={
              <TableToolbar
                resultsText={`${filtered.length} results available`}
                selectedCount={selected.length}
              >
                <span data-part="toggle" className="part">
                  <Toggle
                    size="sm"
                    label="Show hidden"
                    checked={showHidden}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setShowHidden(e.target.checked)
                    }
                  />
                </span>
                <span data-part="search" className="part">
                  <SearchField
                    size="sm"
                    value={query}
                    onChange={setQuery}
                    label="Search users"
                    placeholder="Search"
                  />
                </span>
                <span data-part="columns" className="part">
                  <IconButton
                    size="sm"
                    icon={Columns}
                    label={showExtra ? 'Hide the extra columns' : 'Show the extra columns'}
                    variant="tonal"
                    onClick={() => setShowExtra((v) => !v)}
                  />
                </span>
                <span data-part="filter" className="part">
                  <Button
                    size="sm"
                    variant="tonal"
                    leftIcon={FunnelSimple}
                    aria-pressed={onlyActive}
                    onClick={() => setOnlyActive((v) => !v)}
                  >
                    Filter
                  </Button>
                </span>
                <span data-part="config" className="part">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      toast({ status: 'info', message: 'Configuration would open here.' })
                    }
                  >
                    Configuration
                  </Button>
                </span>
                {/* Only shown on very narrow screens, where Filter and Configuration no longer fit on the line. Looks like a menu, does nothing. */}
                <span data-part="more" className="part" aria-hidden="true">
                  <IconButton
                    size="sm"
                    icon={DotsThreeVertical}
                    label="More actions"
                    variant="tonal"
                    tabIndex={-1}
                  />
                </span>
                <span data-part="create" className="part">
                  <Button
                    size="sm"
                    rightIcon={CaretDown}
                    leftIcon={Plus}
                    onClick={() =>
                      toast({ status: 'info', message: 'The Create form would open here.' })
                    }
                  >
                    Create
                  </Button>
                </span>
              </TableToolbar>
            }
            selectable
            selectedIds={selected}
            onSelectedChange={setSelected}
            getRowLabel={(u: User) => `Select ${u.name}`}
            sort={sort}
            onSortChange={setSort}
            pagination={
              <div data-part="pagination" className="part part--block">
                <Pagination
                  page={page}
                  pageCount={pageCount}
                  onPageChange={setPage}
                  pageSize={size}
                  pageSizeOptions={[5, 10, 20]}
                  onPageSizeChange={setSize}
                />
              </div>
            }
          />
        </div>

        {geo && (
          <div className="tg" aria-hidden="true">
            {gridCols.map((cx, i) => (
              <span key={`c${i}`}>
                <i
                  className="tg__col"
                  style={{
                    transform: `translate3d(${cx}px,${geo.y}px,0)`,
                    width: gridW,
                    height: geo.h,
                  }}
                />
                <b
                  className="tg__no"
                  style={{ transform: `translate3d(${cx}px,${geo.y - 18}px,0)` }}
                >
                  {i + 1}
                </b>
              </span>
            ))}
          </div>
        )}
        {geo && (
          <div className="gd" aria-hidden="true">
            <i
              className="gd__acc gd__acc--h"
              style={{ transform: `translate3d(${geo.x}px,${geo.y - 20}px,0)`, width: geo.w }}
            />
            <i
              className="gd__acc gd__acc--h"
              style={{
                transform: `translate3d(${geo.x}px,${geo.y + geo.h + 20}px,0)`,
                width: geo.w,
              }}
            />
            <i
              className="gd__acc gd__acc--v"
              style={{ transform: `translate3d(${geo.x - 20}px,${geo.y}px,0)`, height: geo.h }}
            />
            <i
              className="gd__acc gd__acc--v"
              style={{
                transform: `translate3d(${geo.x + geo.w + 20}px,${geo.y}px,0)`,
                height: geo.h,
              }}
            />
            {guideX.map((cx) => (
              <span key={`v${cx}`}>
                <i
                  className="gd__dv"
                  style={{
                    transform: `translate3d(${cx}px,24px,0)`,
                    height: Math.max(0, geo.y - 44),
                  }}
                />
                <i
                  className="gd__dv"
                  style={{
                    transform: `translate3d(${cx}px,${geo.y + geo.h + 20}px,0)`,
                    height: Math.max(0, geo.sh - 24 - (geo.y + geo.h + 20)),
                  }}
                />
              </span>
            ))}
            {geo.rows.map((ry) => (
              <span key={`h${ry}`}>
                <i
                  className="gd__dh"
                  style={{
                    transform: `translate3d(24px,${ry}px,0)`,
                    width: Math.max(0, geo.x - 44),
                  }}
                />
                <i
                  className="gd__dh"
                  style={{
                    transform: `translate3d(${geo.x + geo.w + 20}px,${ry}px,0)`,
                    width: Math.max(0, geo.sw - 24 - (geo.x + geo.w + 20)),
                  }}
                />
              </span>
            ))}
          </div>
        )}

        <div className="axis" aria-hidden="true">
          <i data-ax="v" className="axis__v" />
          <i data-ax="h" className="axis__h" />
          <i data-ax="dot" className="axis__dot" />
          <span data-ax="tag" className="axis__tag">
            X:0 Y:0
          </span>
        </div>

        <div className="pins" aria-hidden="true">
          {hoverBox && (!pinBox || hover?.el !== pin?.el) && (
            <i
              className="pins__hover"
              style={{
                transform: `translate3d(${hoverBox.x}px,${hoverBox.y}px,0)`,
                width: hoverBox.w,
                height: hoverBox.h,
              }}
            />
          )}
          {pinBox && (
            <>
              <i className="pins__v" style={{ transform: `translate3d(${cx}px,0,0)` }} />
              <i className="pins__h" style={{ transform: `translate3d(0,${cy}px,0)` }} />
              <i
                className="pins__box"
                style={{
                  transform: `translate3d(${pinBox.x}px,${pinBox.y}px,0)`,
                  width: pinBox.w,
                  height: pinBox.h,
                }}
              />
              <span
                className="pins__lbl pins__lbl--x"
                style={{ transform: `translate3d(${cx + 6}px,30px,0)` }}
              >
                X:{cx}
              </span>
              <span
                className="pins__lbl pins__lbl--y"
                style={{ transform: `translate3d(30px,${cy - 12}px,0)` }}
              >
                Y:{cy}
              </span>
            </>
          )}
        </div>

        {pin && info && (
          <div
            className="pop"
            ref={pop}
            role="status"
            key={pin.key}
            style={{
              transform: popPos ? `translate3d(${popPos.x}px,${popPos.y}px,0)` : undefined,
              visibility: popPos ? 'visible' : 'hidden',
            }}
          >
            <div className="pop__top">
              <span>
                {info.name} · {info.family}
              </span>
              <button
                type="button"
                className="pop__close"
                aria-label="Close"
                onClick={() => setPin(null)}
              >
                ×
              </button>
            </div>
            <p>{info.text}</p>
          </div>
        )}
      </div>

      <div className="hero2__band">
        <div className="hero2__cell">
          <h1 id="hero-h">
            A shared language for design and <em>code.</em>
          </h1>
        </div>
        <div className="hero2__side">
          <div className="hero2__top">
            <div className="hero2__cell">
              <p>
                Pixxels gives your team ready-made components and the tokens behind them. Every
                screen looks and behaves the same, in Figma and in React.
              </p>
            </div>
            <div className="hero2__cell hero2__cell--cta">
              <Button
                variant="text"
                size="sm"
                leftIcon={FigmaMark as unknown as Icon}
                rightIcon={ArrowUpRight}
                onClick={openFigma}
              >
                Open in Figma
              </Button>
              <Button
                variant="text"
                size="sm"
                leftIcon={GithubMark as unknown as Icon}
                rightIcon={ArrowUpRight}
                onClick={() => window.open(GITHUB, '_blank', 'noopener,noreferrer')}
              >
                View on GitHub
              </Button>
            </div>
          </div>
          <div className="hero2__ticker" aria-hidden="true">
            <div className="hero2__track">
              {[0, 1].map((n) =>
                TICKER.map(({ Icon, text }) => (
                  <span className="hero2__tk" key={`${n}${text}`}>
                    <Icon size={16} />
                    {text}
                  </span>
                )),
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
