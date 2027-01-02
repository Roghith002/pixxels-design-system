'use client';
import { useState, type ReactNode } from 'react';
import Playground, { KINDS, Seg, Shell, Sw, tag } from './Playground';
import ScaledFrame from './ScaledFrame';
import {
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  ButtonDropdown,
  CarouselBanner,
  Chip,
  ChipInput,
  DatePicker,
  DatePickerField,
  DateRangePicker,
  Drawer,
  FileUpload,
  MultiSelect,
  NumberStepper,
  Pagination,
  Radio,
  RadioGroup,
  SearchField,
  Select,
  Sidebar,
  SidebarItem,
  SidebarMenuItem,
  SidebarSubItem,
  SidebarSubMenu,
  SidebarToggle,
  Tab,
  TabList,
  TabPanel,
  Table,
  Tabs,
  TextArea,
  Toast,
  Tooltip,
  AdvancedSearch,
  CheckboxDropdown,
  ChipDropdown,
  ColumnVisibility,
  COUNTRIES,
  CountrySelect,
  PhoneInput,
  TableToolbar,
  Toggle,
  type DateRange,
  type UploadFile,
} from '../ui';
import { BANNER_W, bannerSlides, face } from './media';
import { Cube, Dashboard, GearSix, House, Plus, Trash, UsersThree } from '../icons';

const ids = (a: string[]) => a.map((id) => ({ id }));
const noop = () => {};
const OPTS = [
  { value: 'design', label: 'Design' },
  { value: 'build', label: 'Build' },
  { value: 'ship', label: 'Ship' },
];

function ChipPg() {
  const [size, setSize] = useState('lg');
  const [icon, setIcon] = useState(false);
  const [rm, setRm] = useState(false);
  const [caret, setCaret] = useState(false);
  const [dis, setDis] = useState(false);
  const a: string[] = [];
  if (size !== 'lg') a.push(`size="${size}"`);
  if (icon) a.push('leadingIcon={Plus}');
  if (caret) a.push('caret');
  if (rm) a.push('onRemove={() => {}}');
  if (dis) a.push('disabled');
  return (
    <Shell
      code={tag('Chip', a, 'Design')}
      controls={
        <>
          <Seg label="Size" opts={ids(['lg', 'sm'])} value={size} onChange={setSize} />
          <Sw label="Icon" on={icon} onChange={setIcon} />
          <Sw label="Removable" on={rm} onChange={setRm} />
          <Sw label="Caret" on={caret} onChange={setCaret} />
          <Sw label="Disabled" on={dis} onChange={setDis} />
        </>
      }
    >
      <Chip
        size={size as 'lg'}
        leadingIcon={icon ? Plus : undefined}
        caret={caret}
        onRemove={rm ? noop : undefined}
        onClick={caret ? noop : undefined}
        disabled={dis}
      >
        Design
      </Chip>
    </Shell>
  );
}

function BadgePg() {
  const [type, setType] = useState('success');
  const a: string[] = [];
  if (type !== 'neutral') a.push(`type="${type}"`);
  return (
    <Shell
      code={tag('Badge', a, 'Active')}
      controls={
        <Seg
          label="Type"
          opts={ids(['neutral', 'info', 'success', 'warning', 'error'])}
          value={type}
          onChange={setType}
        />
      }
    >
      <Badge type={type as 'info'}>Active</Badge>
    </Shell>
  );
}

function AvatarPg() {
  const [size, setSize] = useState('md');
  const [kind, setKind] = useState('photo');
  const a: string[] = [];
  if (kind === 'photo') a.push('src="/people/hana-mori.jpg"', 'name="Hana Mori"');
  if (kind === 'name') a.push('name="Ada Lovelace"');
  if (kind === 'initials') a.push('initials="AL"');
  if (size !== 'md') a.push(`size="${size}"`);
  return (
    <Shell
      code={tag('Avatar', a)}
      controls={
        <>
          <Seg label="Size" opts={ids(['lg', 'md', 'sm'])} value={size} onChange={setSize} />
          <Seg
            label="Shows"
            opts={[
              { id: 'photo' },
              { id: 'name', label: 'name' },
              { id: 'initials' },
              { id: 'icon' },
            ]}
            value={kind}
            onChange={setKind}
          />
        </>
      }
    >
      <Avatar
        size={size as 'md'}
        src={kind === 'photo' ? face('Hana Mori') : undefined}
        name={kind === 'photo' ? 'Hana Mori' : kind === 'name' ? 'Ada Lovelace' : undefined}
        initials={kind === 'initials' ? 'AL' : undefined}
      />
    </Shell>
  );
}

function TextAreaPg() {
  const [label, setLabel] = useState(true);
  const [help, setHelp] = useState(true);
  const [req, setReq] = useState(false);
  const [err, setErr] = useState(false);
  const [dis, setDis] = useState(false);
  const a: string[] = [];
  a.push(label ? 'label="Notes"' : 'aria-label="Notes"');
  if (help) a.push('supportingText="Visible to your team."');
  if (req) a.push('required');
  if (err) a.push('error');
  if (dis) a.push('disabled');
  return (
    <Shell
      start
      code={tag('TextArea', a)}
      controls={
        <>
          <Sw label="Label" on={label} onChange={setLabel} />
          <Sw label="Supporting text" on={help} onChange={setHelp} />
          <Sw label="Required" on={req} onChange={setReq} />
          <Sw label="Error" on={err} onChange={setErr} />
          <Sw label="Disabled" on={dis} onChange={setDis} />
        </>
      }
    >
      <TextArea
        label={label ? 'Notes' : undefined}
        aria-label="Notes"
        supportingText={help ? 'Visible to your team.' : undefined}
        required={req}
        error={err}
        disabled={dis}
        rows={3}
      />
    </Shell>
  );
}

function ChipInputPg() {
  const [v, setV] = useState<string[]>(['Design', 'Code']);
  const [multi, setMulti] = useState(false);
  const [help, setHelp] = useState(true);
  const [err, setErr] = useState(false);
  const [dis, setDis] = useState(false);
  const a: string[] = ['label="Tags"', 'value={tags}', 'onChange={setTags}'];
  if (help) a.push('supportingText="Press Enter or comma to add."');
  if (multi) a.push('multiline');
  if (err) a.push('error');
  if (dis) a.push('disabled');
  return (
    <Shell
      start
      code={`const [tags, setTags] = useState(['Design', 'Code']);\n\n${tag('ChipInput', a)}`}
      controls={
        <>
          <Sw label="Multiline" on={multi} onChange={setMulti} />
          <Sw label="Supporting text" on={help} onChange={setHelp} />
          <Sw label="Error" on={err} onChange={setErr} />
          <Sw label="Disabled" on={dis} onChange={setDis} />
        </>
      }
    >
      <ChipInput
        label="Tags"
        value={v}
        onChange={setV}
        supportingText={help ? 'Press Enter or comma to add.' : undefined}
        multiline={multi}
        error={err}
        disabled={dis}
      />
    </Shell>
  );
}

function SearchPg() {
  const [v, setV] = useState('');
  const [size, setSize] = useState('lg');
  const [btn, setBtn] = useState(false);
  const [none, setNone] = useState(false);
  const [dis, setDis] = useState(false);
  const a: string[] = ['value={query}', 'onChange={setQuery}'];
  if (size !== 'lg') a.push(`size="${size}"`);
  if (btn) a.push('withButton', 'onSearch={(q) => run(q)}');
  if (none) a.push('noResultsMessage="Nothing matched."');
  if (dis) a.push('disabled');
  return (
    <Shell
      start
      code={`const [query, setQuery] = useState('');\n\n${tag('SearchField', a)}`}
      controls={
        <>
          <Seg label="Size" opts={ids(['lg', 'sm'])} value={size} onChange={setSize} />
          <Sw label="Search button" on={btn} onChange={setBtn} />
          <Sw label="No results message" on={none} onChange={setNone} />
          <Sw label="Disabled" on={dis} onChange={setDis} />
        </>
      }
    >
      <SearchField
        value={v}
        onChange={setV}
        size={size as 'lg'}
        withButton={btn}
        onSearch={btn ? noop : undefined}
        noResultsMessage={none ? 'Nothing matched.' : undefined}
        disabled={dis}
        placeholder="Search"
      />
    </Shell>
  );
}

function StepperPg() {
  const [v, setV] = useState(3);
  const [step, setStep] = useState('1');
  const [help, setHelp] = useState(false);
  const [err, setErr] = useState(false);
  const [dis, setDis] = useState(false);
  const a: string[] = [
    'label="Seats"',
    'value={seats}',
    'onChange={setSeats}',
    'min={0}',
    'max={20}',
  ];
  if (step !== '1') a.push(`step={${step}}`);
  if (help) a.push('supportingText="Billed per seat."');
  if (err) a.push('error');
  if (dis) a.push('disabled');
  return (
    <Shell
      code={`const [seats, setSeats] = useState(3);\n\n${tag('NumberStepper', a)}`}
      controls={
        <>
          <Seg label="Step" opts={ids(['1', '5'])} value={step} onChange={setStep} />
          <Sw label="Supporting text" on={help} onChange={setHelp} />
          <Sw label="Error" on={err} onChange={setErr} />
          <Sw label="Disabled" on={dis} onChange={setDis} />
        </>
      }
    >
      <NumberStepper
        label="Seats"
        value={v}
        onChange={setV}
        min={0}
        max={20}
        step={Number(step)}
        supportingText={help ? 'Billed per seat.' : undefined}
        error={err}
        disabled={dis}
      />
    </Shell>
  );
}

function SelectPg() {
  const [v, setV] = useState<string | null>(null);
  const [help, setHelp] = useState(false);
  const [req, setReq] = useState(false);
  const [err, setErr] = useState(false);
  const [dis, setDis] = useState(false);
  const a: string[] = ['label="Team"', 'options={options}', 'value={team}', 'onChange={setTeam}'];
  if (req) a.push('required');
  if (help) a.push('supportingText="Pick where you work."');
  if (err) a.push('error');
  if (dis) a.push('disabled');
  return (
    <Shell
      start
      code={`const options = [\n  { value: 'design', label: 'Design' },\n  { value: 'build', label: 'Build' },\n];\nconst [team, setTeam] = useState<string | null>(null);\n\n${tag('Select', a)}`}
      controls={
        <>
          <Sw label="Required" on={req} onChange={setReq} />
          <Sw label="Supporting text" on={help} onChange={setHelp} />
          <Sw label="Error" on={err} onChange={setErr} />
          <Sw label="Disabled" on={dis} onChange={setDis} />
        </>
      }
    >
      <Select
        label="Team"
        options={OPTS}
        value={v}
        onChange={setV}
        required={req}
        supportingText={help ? 'Pick where you work.' : undefined}
        error={err}
        disabled={dis}
      />
    </Shell>
  );
}

function MultiSelectPg() {
  const [v, setV] = useState<string[]>(['design']);
  const [help, setHelp] = useState(false);
  const [err, setErr] = useState(false);
  const [dis, setDis] = useState(false);
  const a: string[] = [
    'label="Teams"',
    'options={options}',
    'value={teams}',
    'onChange={setTeams}',
  ];
  if (help) a.push('supportingText="Pick all that apply."');
  if (err) a.push('error');
  if (dis) a.push('disabled');
  return (
    <Shell
      start
      code={`const [teams, setTeams] = useState<string[]>(['design']);\n\n${tag('MultiSelect', a)}`}
      controls={
        <>
          <Sw label="Supporting text" on={help} onChange={setHelp} />
          <Sw label="Error" on={err} onChange={setErr} />
          <Sw label="Disabled" on={dis} onChange={setDis} />
        </>
      }
    >
      <MultiSelect
        label="Teams"
        options={OPTS}
        value={v}
        onChange={setV}
        supportingText={help ? 'Pick all that apply.' : undefined}
        error={err}
        disabled={dis}
      />
    </Shell>
  );
}

function RadioPg() {
  const [v, setV] = useState('team');
  const [vert, setVert] = useState(true);
  const [help, setHelp] = useState(false);
  const [err, setErr] = useState(false);
  const [dis, setDis] = useState(false);
  const a: string[] = ['label="Plan"', 'value={plan}', 'onChange={setPlan}'];
  if (vert) a.push('vertical');
  if (help) a.push('supportingText="You can change it later."');
  if (err) a.push('error');
  if (dis) a.push('disabled');
  const body = tag('RadioGroup', a, '').replace(
    '></RadioGroup>',
    '>\n  <Radio value="free" label="Free" />\n  <Radio value="team" label="Team" />\n  <Radio value="org" label="Organisation" />\n</RadioGroup>',
  );
  return (
    <Shell
      code={`const [plan, setPlan] = useState('team');\n\n${body}`}
      controls={
        <>
          <Sw label="Vertical" on={vert} onChange={setVert} />
          <Sw label="Supporting text" on={help} onChange={setHelp} />
          <Sw label="Error" on={err} onChange={setErr} />
          <Sw label="Disabled" on={dis} onChange={setDis} />
        </>
      }
    >
      <RadioGroup
        label="Plan"
        value={v}
        onChange={setV}
        vertical={vert}
        supportingText={help ? 'You can change it later.' : undefined}
        error={err}
        disabled={dis}
      >
        <Radio value="free" label="Free" />
        <Radio value="team" label="Team" />
        <Radio value="org" label="Organisation" />
      </RadioGroup>
    </Shell>
  );
}

function DatePg() {
  const [mode, setMode] = useState('single');
  const [foot, setFoot] = useState(false);
  const [d, setD] = useState<Date | null>(null);
  const [r, setR] = useState<DateRange>({ start: null, end: null });
  const code =
    mode === 'field'
      ? `<DatePickerField label="Start date" value={date} onChange={setDate} />`
      : mode === 'range'
        ? `<DateRangePicker value={range} onChange={setRange}${foot ? ' onClose={() => {}}' : ''} />`
        : `<DatePicker value={date} onChange={setDate}${foot ? ' onClose={() => {}}' : ''} />`;
  return (
    <Shell
      start
      code={code}
      controls={
        <>
          <Seg
            label="Kind"
            opts={[
              { id: 'single', label: 'one date' },
              { id: 'range', label: 'range' },
              { id: 'field', label: 'field' },
            ]}
            value={mode}
            onChange={setMode}
          />
          {mode !== 'field' && <Sw label="Footer" on={foot} onChange={setFoot} />}
        </>
      }
    >
      {mode === 'single' && (
        <DatePicker value={d} onChange={setD} onClose={foot ? noop : undefined} />
      )}
      {mode === 'range' && (
        <DateRangePicker value={r} onChange={setR} onClose={foot ? noop : undefined} />
      )}
      {mode === 'field' && <DatePickerField label="Start date" value={d} onChange={setD} />}
    </Shell>
  );
}

function UploadPg() {
  const [list, setList] = useState('none');
  const [multi, setMulti] = useState(true);
  const [err, setErr] = useState(false);
  const [help, setHelp] = useState(true);
  const [dis, setDis] = useState(false);
  const files: UploadFile[] =
    list === 'none'
      ? []
      : list === 'uploading'
        ? [{ id: '1', name: 'Codes.csv', sizeLabel: '20 kb', status: 'uploading', progress: 55 }]
        : list === 'uploaded'
          ? [{ id: '1', name: 'Codes.csv', sizeLabel: '20 kb', status: 'uploaded' }]
          : [
              {
                id: '1',
                name: 'Codes.csv',
                status: 'error',
                errorMessage: 'Upload failed. Try again.',
              },
            ];
  const a: string[] = ['onFilesSelected={(files) => upload(files)}'];
  if (help) a.push('helpText="Maximum file size is 5MB"');
  if (multi) a.push('multiple');
  if (err) a.push('error="Supporting Text"');
  if (dis) a.push('disabled');
  if (list !== 'none') a.push('files={files}', 'onRemove={(f) => remove(f.id)}');
  return (
    <Shell
      start
      code={tag('FileUpload', a)}
      controls={
        <>
          <Seg
            label="Listed file"
            opts={ids(['none', 'uploading', 'uploaded', 'error'])}
            value={list}
            onChange={setList}
          />
          <Sw label="Multiple" on={multi} onChange={setMulti} />
          <Sw label="Help text" on={help} onChange={setHelp} />
          <Sw label="Error" on={err} onChange={setErr} />
          <Sw label="Disabled" on={dis} onChange={setDis} />
        </>
      }
    >
      <FileUpload
        onFilesSelected={noop}
        files={files}
        onRemove={noop}
        helpText={help ? 'Maximum file size is 5MB' : undefined}
        multiple={multi}
        error={err ? 'Supporting Text' : undefined}
        disabled={dis}
      />
    </Shell>
  );
}

function TabsPg() {
  const [type, setType] = useState('underline');
  const [size, setSize] = useState('lg');
  const [expand, setExpand] = useState(false);
  const [badge, setBadge] = useState(false);
  const a: string[] = ['defaultValue="overview"'];
  if (type !== 'underline') a.push(`type="${type}"`);
  if (size !== 'lg') a.push(`size="${size}"`);
  if (expand) a.push('expand');
  const code = `${tag('Tabs', a, '').replace(
    '></Tabs>',
    `>\n  <TabList aria-label="Project">\n    <Tab value="overview">Overview</Tab>\n    <Tab value="activity"${badge ? ' badge={3}' : ''}>Activity</Tab>\n    <Tab value="files" disabled>Files</Tab>\n  </TabList>\n  <TabPanel value="overview">…</TabPanel>\n  <TabPanel value="activity">…</TabPanel>\n</Tabs>`,
  )}`;
  return (
    <Shell
      start
      code={code}
      controls={
        <>
          <Seg
            label="Type"
            opts={ids(['underline', 'tonal', 'filled'])}
            value={type}
            onChange={setType}
          />
          <Seg label="Size" opts={ids(['lg', 'sm'])} value={size} onChange={setSize} />
          <Sw label="Expand" on={expand} onChange={setExpand} />
          <Sw label="Badge" on={badge} onChange={setBadge} />
        </>
      }
    >
      <Tabs defaultValue="overview" type={type as 'underline'} size={size as 'lg'} expand={expand}>
        <TabList aria-label="Project">
          <Tab value="overview">Overview</Tab>
          <Tab value="activity" badge={badge ? 3 : undefined}>
            Activity
          </Tab>
          <Tab value="files" disabled>
            Files
          </Tab>
        </TabList>
        <TabPanel value="overview">
          <p style={{ margin: '16px 0 0' }}>The overview of the project.</p>
        </TabPanel>
        <TabPanel value="activity">
          <p style={{ margin: '16px 0 0' }}>What changed this week.</p>
        </TabPanel>
      </Tabs>
    </Shell>
  );
}

function BreadcrumbsPg() {
  const [size, setSize] = useState('sm');
  const [n, setN] = useState('4');
  const [fold, setFold] = useState(false);
  const all = ['Home', 'Teams', 'Design', 'Components', 'Button', 'Usage'];
  const items = all.slice(0, Number(n)).map((label, i, a) => ({
    label,
    href: i < a.length - 1 ? '#' : undefined,
  }));
  const code = `<Breadcrumbs\n  items={[\n${items
    .map((i) => `    { label: '${i.label}'${i.href ? ", href: '#'" : ''} },`)
    .join('\n')}\n  ]}${size !== 'sm' ? '\n  size="lg"' : ''}${fold ? '\n  maxItems={3}' : ''}\n/>`;
  return (
    <Shell
      code={code}
      controls={
        <>
          <Seg label="Size" opts={ids(['sm', 'lg'])} value={size} onChange={setSize} />
          <Seg label="Items" opts={ids(['2', '4', '6'])} value={n} onChange={setN} />
          <Sw label="Fold the middle" on={fold} onChange={setFold} />
        </>
      }
    >
      <Breadcrumbs items={items} size={size as 'sm'} maxItems={fold ? 3 : undefined} />
    </Shell>
  );
}

function SidebarPg() {
  const [open, setOpen] = useState(true);
  const [sel, setSel] = useState('home');
  const [foot, setFoot] = useState(false);
  const [menus, setMenus] = useState(false);
  const item = (id: string, label: string, icon: typeof House) => {
    const Item = menus ? SidebarMenuItem : SidebarItem;
    return (
      <Item key={id} icon={icon} label={label} selected={sel === id} onClick={() => setSel(id)} />
    );
  };
  const code = `<Sidebar\n  open={open}\n  header={<SidebarToggle logo={<Logo />} title="Pixxels" onClick={() => setOpen(!open)} />}${foot ? '\n  footer={<SidebarItem icon={GearSix} label="Settings" />}' : ''}\n>\n  <${menus ? 'SidebarMenuItem' : 'SidebarItem'} icon={House} label="Home" selected />\n  <SidebarItem icon={Dashboard} label="Dashboard" />\n  <SidebarItem icon={UsersThree} label="Team" />\n</Sidebar>`;
  return (
    <Shell
      code={code}
      controls={
        <>
          <Sw label="Open (wide)" on={open} onChange={setOpen} />
          <Sw label="Menu dots" on={menus} onChange={setMenus} />
          <Sw label="Footer item" on={foot} onChange={setFoot} />
        </>
      }
    >
      <ScaledFrame width={open ? 240 : 80} height={900} scale={0.5}>
        <Sidebar
          open={open}
          header={
            <SidebarToggle
              logo={<Cube size={20} weight="fill" aria-hidden="true" />}
              title="Pixxels"
              onClick={() => setOpen(!open)}
            />
          }
          footer={foot ? <SidebarItem icon={GearSix} label="Settings" /> : undefined}
        >
          {item('home', 'Home', House)}
          {item('dash', 'Dashboard', Dashboard)}
          {item('team', 'Team', UsersThree)}
        </Sidebar>
      </ScaledFrame>
    </Shell>
  );
}

function SubNavPg() {
  const [sel, setSel] = useState(0);
  const names = ['Members', 'Roles', 'Invites', 'Billing'];
  return (
    <Shell
      code={`<SidebarSubMenu label="Team">\n${names.map((n, i) => `  <SidebarSubItem label="${n}"${sel === i ? ' selected' : ''} />`).join('\n')}\n</SidebarSubMenu>`}
      controls={
        <Seg
          label="Selected"
          opts={names.map((id) => ({ id }))}
          value={names[sel]!}
          onChange={(v) => setSel(names.indexOf(v))}
        />
      }
    >
      <div style={{ width: 240 }}>
        <SidebarSubMenu label="Team">
          {names.map((n, i) => (
            <SidebarSubItem key={n} label={n} selected={sel === i} onClick={() => setSel(i)} />
          ))}
        </SidebarSubMenu>
      </div>
    </Shell>
  );
}

function PaginationPg() {
  const [page, setPage] = useState(3);
  const [count, setCount] = useState('12');
  const [size, setSize] = useState(10);
  const [picker, setPicker] = useState(false);
  const a: string[] = ['page={page}', `pageCount={${count}}`, 'onPageChange={setPage}'];
  if (picker)
    a.push('pageSize={size}', 'pageSizeOptions={[10, 25, 50]}', 'onPageSizeChange={setSize}');
  return (
    <Shell
      start
      code={`const [page, setPage] = useState(3);\n\n${tag('Pagination', a)}`}
      controls={
        <>
          <Seg label="Pages" opts={ids(['5', '12', '40'])} value={count} onChange={setCount} />
          <Sw label="Rows per page" on={picker} onChange={setPicker} />
        </>
      }
    >
      <div
        className="dx-scroll"
        style={{ width: '100%', maxWidth: 'none', display: 'flex', justifyContent: 'center' }}
      >
        <div style={{ width: picker ? '100%' : undefined }}>
          <Pagination
            page={Math.min(page, Number(count))}
            pageCount={Number(count)}
            onPageChange={setPage}
            pageSize={picker ? size : undefined}
            pageSizeOptions={picker ? [10, 25, 50] : undefined}
            onPageSizeChange={picker ? setSize : undefined}
          />
        </div>
      </div>
    </Shell>
  );
}

function AdvSearchPg() {
  const [cat, setCat] = useState('name');
  const [v, setV] = useState('');
  const [dis, setDis] = useState(false);
  const a: string[] = [
    'categories={categories}',
    'category={category}',
    'onCategoryChange={setCategory}',
    'value={query}',
    'onChange={setQuery}',
    'onSearch={(q, c) => run(q, c)}',
  ];
  if (dis) a.push('disabled');
  return (
    <Shell
      start
      code={`const categories = [\n  { value: 'name', label: 'Name' },\n  { value: 'email', label: 'Email' },\n];\n\n${tag('AdvancedSearch', a)}`}
      controls={<Sw label="Disabled" on={dis} onChange={setDis} />}
    >
      <AdvancedSearch
        categories={[
          { value: 'name', label: 'Name' },
          { value: 'email', label: 'Email' },
          { value: 'team', label: 'Team' },
        ]}
        category={cat}
        onCategoryChange={setCat}
        value={v}
        onChange={setV}
        onSearch={noop}
        placeholder="Search people"
        disabled={dis}
      />
    </Shell>
  );
}

type Row = { id: string; name: string; role: string; status: 'Active' | 'Pending' };
const ROWS: Row[] = [
  { id: '1', name: 'Ada Lovelace', role: 'Engineer', status: 'Active' },
  { id: '2', name: 'Grace Hopper', role: 'Designer', status: 'Pending' },
  { id: '3', name: 'Alan Turing', role: 'Researcher', status: 'Active' },
  { id: '4', name: 'Katherine Johnson', role: 'Analyst', status: 'Active' },
];
function TablePg() {
  const [sel, setSel] = useState<string[]>([]);
  const [selectable, setSelectable] = useState(true);
  const [sortable, setSortable] = useState(true);
  const [empty, setEmpty] = useState(false);
  const [sort, setSort] = useState<{ key: string; direction: 'asc' | 'desc' } | null>(null);
  const rows = empty
    ? []
    : [...ROWS].sort((x, y) => {
        if (!sort) return 0;
        const k = sort.key as 'name' | 'role';
        return (sort.direction === 'asc' ? 1 : -1) * x[k].localeCompare(y[k]);
      });
  const a: string[] = [
    'heading="People"',
    'columns={columns}',
    'rows={rows}',
    'getRowId={(r) => r.id}',
  ];
  if (selectable) a.push('selectable', 'selectedIds={selected}', 'onSelectedChange={setSelected}');
  if (sortable) a.push('sort={sort}', 'onSortChange={setSort}');
  if (empty) a.push('emptyMessage="No people yet"');
  return (
    <Shell
      start
      code={`const columns = [\n  { key: 'name', header: 'Name', sortable: true, cell: (r) => r.name },\n  { key: 'role', header: 'Role', sortable: true, cell: (r) => r.role },\n  { key: 'status', header: 'Status', cell: (r) => <Badge>{r.status}</Badge> },\n];\n\n${tag('Table', a)}`}
      controls={
        <>
          <Sw label="Selectable" on={selectable} onChange={setSelectable} />
          <Sw label="Sortable" on={sortable} onChange={setSortable} />
          <Sw label="No rows" on={empty} onChange={setEmpty} />
        </>
      }
    >
      <div style={{ width: '100%', maxWidth: 720 }}>
        <Table<Row>
          heading="People"
          columns={[
            { key: 'name', header: 'Name', sortable: sortable, cell: (r) => r.name },
            { key: 'role', header: 'Role', sortable: sortable, cell: (r) => r.role },
            {
              key: 'status',
              header: 'Status',
              cell: (r) => (
                <Badge type={r.status === 'Active' ? 'success' : 'warning'}>{r.status}</Badge>
              ),
            },
          ]}
          rows={rows}
          getRowId={(r) => r.id}
          selectable={selectable}
          selectedIds={sel}
          onSelectedChange={setSel}
          getRowLabel={(r) => `Select ${r.name}`}
          sort={sortable ? sort : null}
          onSortChange={sortable ? setSort : undefined}
          emptyMessage="No people yet"
        />
      </div>
    </Shell>
  );
}

const SLIDES = bannerSlides();
function CarouselPg() {
  const [auto, setAuto] = useState(false);
  const [hide, setHide] = useState(false);
  const a: string[] = ['slides={slides}'];
  if (!auto) a.push('autoPlay={false}');
  else a.push('interval={5000}');
  if (hide) a.push('hidePauseButton');
  return (
    <Shell
      start
      code={tag('CarouselBanner', a)}
      controls={
        <>
          <Sw label="Auto play" on={auto} onChange={setAuto} />
          <Sw label="Hide pause button" on={hide} onChange={setHide} />
        </>
      }
    >
      <div style={{ width: BANNER_W }}>
        <CarouselBanner
          key={`${auto}`}
          slides={SLIDES}
          autoPlay={auto}
          hidePauseButton={hide}
          label="Product news"
        />
      </div>
    </Shell>
  );
}

function ToastPg() {
  const [status, setStatus] = useState('success');
  const [act, setAct] = useState(false);
  const [close, setClose] = useState(true);
  const a: string[] = [];
  if (status !== 'neutral') a.push(`status="${status}"`);
  if (act) a.push('action={<Button size="sm" variant="text">Undo</Button>}');
  if (close) a.push('onClose={() => {}}');
  return (
    <Shell
      code={tag('Toast', a, 'Changes saved')}
      controls={
        <>
          <Seg
            label="Status"
            opts={ids(['neutral', 'info', 'success', 'warning', 'error'])}
            value={status}
            onChange={setStatus}
          />
          <Sw label="Action" on={act} onChange={setAct} />
          <Sw label="Close" on={close} onChange={setClose} />
        </>
      }
    >
      <Toast
        status={status as 'info'}
        action={
          act ? (
            <Button size="sm" variant="text">
              Undo
            </Button>
          ) : undefined
        }
        onClose={close ? noop : undefined}
      >
        Changes saved
      </Toast>
    </Shell>
  );
}

function TooltipPg() {
  const [side, setSide] = useState('top');
  const [align, setAlign] = useState('center');
  const [desc, setDesc] = useState(false);
  const [arrow, setArrow] = useState(true);
  const [pin, setPin] = useState(true);
  const a: string[] = ['content="Copy the link"'];
  if (desc) a.push('description="Anyone with the link can view."');
  if (side !== 'top') a.push(`side="${side}"`);
  if (align !== 'center') a.push(`align="${align}"`);
  if (!arrow) a.push('hideArrow');
  return (
    <Shell
      code={tag('Tooltip', a, '<Button variant="outline">Share</Button>')}
      controls={
        <>
          <Seg
            label="Side"
            opts={ids(['top', 'bottom', 'left', 'right'])}
            value={side}
            onChange={setSide}
          />
          <Seg
            label="Align"
            opts={ids(['start', 'center', 'end'])}
            value={align}
            onChange={setAlign}
          />
          <Sw label="Description" on={desc} onChange={setDesc} />
          <Sw label="Arrow" on={arrow} onChange={setArrow} />
          <Sw label="Keep open here" on={pin} onChange={setPin} />
        </>
      }
    >
      <div style={{ padding: '56px 120px' }}>
        <Tooltip
          key={`${side}${align}${desc}${arrow}${pin}`}
          content="Copy the link"
          description={desc ? 'Anyone with the link can view.' : undefined}
          side={side as 'top'}
          align={align as 'center'}
          hideArrow={!arrow}
          open={pin ? true : undefined}
        >
          <Button variant="outline">Share</Button>
        </Tooltip>
      </div>
    </Shell>
  );
}

function DrawerPg() {
  const [open, setOpen] = useState(false);
  const [size, setSize] = useState('sm');
  const [foot, setFoot] = useState(true);
  const a: string[] = ['open={open}', 'onOpenChange={setOpen}', 'title="Edit profile"'];
  if (size !== 'lg') a.push(`size="${size}"`);
  if (foot) a.push('footer={<Button onClick={() => setOpen(false)}>Save</Button>}');
  return (
    <Shell
      code={`const [open, setOpen] = useState(false);\n\n<Button onClick={() => setOpen(true)}>Open</Button>\n${tag('Drawer', a, '…')}`}
      controls={
        <>
          <Seg label="Size" opts={ids(['sm', 'lg'])} value={size} onChange={setSize} />
          <Sw label="Footer" on={foot} onChange={setFoot} />
        </>
      }
    >
      <Button onClick={() => setOpen(true)}>Open the drawer</Button>
      <Drawer
        open={open}
        onOpenChange={setOpen}
        title="Edit profile"
        size={size as 'sm'}
        footer={
          foot ? (
            <>
              <Button variant="outline" onClick={() => setOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setOpen(false)}>Save</Button>
            </>
          ) : undefined
        }
      >
        <p>Drawer content goes here.</p>
      </Drawer>
    </Shell>
  );
}

function ButtonDropdownPg() {
  const [variant, setVariant] = useState('outline');
  const [size, setSize] = useState('md');
  const [dis, setDis] = useState(false);
  const a: string[] = ['items={items}', 'onSelect={(value) => run(value)}'];
  if (variant !== 'filled') a.push(`variant="${variant}"`);
  if (size !== 'md') a.push(`size="${size}"`);
  if (dis) a.push('disabled');
  return (
    <Shell
      code={`const items = [\n  { value: 'edit', label: 'Edit' },\n  { value: 'duplicate', label: 'Duplicate' },\n  { value: 'archive', label: 'Archive' },\n];\n\n${tag('ButtonDropdown', a, 'Actions')}`}
      controls={
        <>
          <Seg
            label="Variant"
            opts={ids(['filled', 'tonal', 'outline', 'text'])}
            value={variant}
            onChange={setVariant}
          />
          <Seg label="Size" opts={ids(['lg', 'md', 'sm'])} value={size} onChange={setSize} />
          <Sw label="Disabled" on={dis} onChange={setDis} />
        </>
      }
    >
      <div style={{ minHeight: 160 }}>
        <ButtonDropdown
          variant={variant as 'filled'}
          size={size as 'md'}
          disabled={dis}
          onSelect={noop}
          items={[
            { value: 'edit', label: 'Edit' },
            { value: 'duplicate', label: 'Duplicate' },
            { value: 'archive', label: 'Archive' },
          ]}
        >
          Actions
        </ButtonDropdown>
      </div>
    </Shell>
  );
}

const NEST = [
  {
    value: 'design',
    label: 'Design',
    options: [
      { value: 'ux', label: 'UX' },
      { value: 'brand', label: 'Brand' },
    ],
  },
  {
    value: 'build',
    label: 'Build',
    options: [
      { value: 'web', label: 'Web' },
      { value: 'mobile', label: 'Mobile' },
    ],
  },
  { value: 'ship', label: 'Ship' },
];
const SIX = COUNTRIES.filter((c) => ['IN', 'NZ', 'LK', 'SE', 'LR', 'US'].includes(c.code));

function NestedPg() {
  const [v, setV] = useState<string | null>(null);
  const [help, setHelp] = useState(false);
  const [req, setReq] = useState(false);
  const [err, setErr] = useState(false);
  const [dis, setDis] = useState(false);
  const a: string[] = ['label="Area"', 'options={options}', 'value={area}', 'onChange={setArea}'];
  if (req) a.push('required');
  if (help) a.push('supportingText="Pick one area."');
  if (err) a.push('error');
  if (dis) a.push('disabled');
  return (
    <Shell
      start
      code={`const options = [\n  { value: 'design', label: 'Design', options: [\n    { value: 'ux', label: 'UX' },\n  ] },\n  { value: 'ship', label: 'Ship' },\n];\n\n${tag('Select', a)}`}
      controls={
        <>
          <Sw label="Required" on={req} onChange={setReq} />
          <Sw label="Supporting text" on={help} onChange={setHelp} />
          <Sw label="Error" on={err} onChange={setErr} />
          <Sw label="Disabled" on={dis} onChange={setDis} />
        </>
      }
    >
      <Select
        label="Area"
        options={NEST}
        value={v}
        onChange={setV}
        required={req}
        supportingText={help ? 'Pick one area.' : undefined}
        error={err}
        disabled={dis}
      />
    </Shell>
  );
}

function CountryPg() {
  const [v, setV] = useState<string | null>('IN');
  const [up, setUp] = useState(false);
  const [help, setHelp] = useState(false);
  const [req, setReq] = useState(true);
  const [err, setErr] = useState(false);
  const [dis, setDis] = useState(false);
  const a: string[] = ['value={country}', 'onChange={setCountry}'];
  if (req) a.push('required');
  if (up) a.push('placement="up"');
  if (help) a.push('supportingText="Where you live."');
  if (err) a.push('error');
  if (dis) a.push('disabled');
  return (
    <Shell
      start
      code={`const [country, setCountry] = useState<string | null>('IN');\n\n${tag('CountrySelect', a)}`}
      controls={
        <>
          <Sw label="Required" on={req} onChange={setReq} />
          <Sw label="Open up" on={up} onChange={setUp} />
          <Sw label="Supporting text" on={help} onChange={setHelp} />
          <Sw label="Error" on={err} onChange={setErr} />
          <Sw label="Disabled" on={dis} onChange={setDis} />
        </>
      }
    >
      <CountrySelect
        countries={SIX}
        value={v}
        onChange={setV}
        required={req}
        placement={up ? 'up' : 'down'}
        supportingText={help ? 'Where you live.' : undefined}
        error={err}
        disabled={dis}
      />
    </Shell>
  );
}

function PhonePg() {
  const [n, setN] = useState('');
  const [cc, setCc] = useState('IN');
  const [up, setUp] = useState(false);
  const [help, setHelp] = useState(false);
  const [req, setReq] = useState(true);
  const [err, setErr] = useState(false);
  const [dis, setDis] = useState(false);
  const a: string[] = [
    'value={number}',
    'onChange={setNumber}',
    'country={country}',
    'onCountryChange={setCountry}',
  ];
  if (req) a.push('required');
  if (up) a.push('placement="up"');
  if (help) a.push('supportingText="We only call about orders."');
  if (err) a.push('error');
  if (dis) a.push('disabled');
  return (
    <Shell
      start
      code={`const [number, setNumber] = useState('');\nconst [country, setCountry] = useState('IN');\n\n${tag('PhoneInput', a)}`}
      controls={
        <>
          <Sw label="Required" on={req} onChange={setReq} />
          <Sw label="Open up" on={up} onChange={setUp} />
          <Sw label="Supporting text" on={help} onChange={setHelp} />
          <Sw label="Error" on={err} onChange={setErr} />
          <Sw label="Disabled" on={dis} onChange={setDis} />
        </>
      }
    >
      <PhoneInput
        countries={SIX}
        value={n}
        onChange={setN}
        country={cc}
        onCountryChange={setCc}
        required={req}
        placement={up ? 'up' : 'down'}
        supportingText={help ? 'We only call about orders.' : undefined}
        error={err}
        disabled={dis}
      />
    </Shell>
  );
}

const STATUS = [
  { value: 'all', label: 'All' },
  { value: 'open', label: 'Open' },
  { value: 'closed', label: 'Closed' },
];

function ChipDropPg() {
  const [v, setV] = useState<string | undefined>(undefined);
  const [size, setSize] = useState('lg');
  const [dis, setDis] = useState(false);
  const a: string[] = ['items={items}', 'value={status}', 'onChange={setStatus}'];
  if (size !== 'lg') a.push(`size="${size}"`);
  if (dis) a.push('disabled');
  return (
    <Shell
      code={`const [status, setStatus] = useState<string>();\n\n${tag('ChipDropdown', a, 'Status')}`}
      controls={
        <>
          <Seg label="Size" opts={ids(['lg', 'sm'])} value={size} onChange={setSize} />
          <Sw label="Disabled" on={dis} onChange={setDis} />
        </>
      }
    >
      <div style={{ minHeight: 170 }}>
        <ChipDropdown items={STATUS} value={v} onChange={setV} size={size as 'lg'} disabled={dis}>
          Status
        </ChipDropdown>
      </div>
    </Shell>
  );
}

function CheckboxDropPg() {
  const [on, setOn] = useState(false);
  const [some, setSome] = useState(false);
  const [dis, setDis] = useState(false);
  const a: string[] = [
    'checked={all}',
    'onCheckedChange={setAll}',
    'items={items}',
    'onSelect={onSelect}',
  ];
  if (some) a.push('indeterminate');
  if (dis) a.push('disabled');
  return (
    <Shell
      code={`const [all, setAll] = useState(false);\n\n${tag('CheckboxDropdown', a)}`}
      controls={
        <>
          <Sw label="Some selected" on={some} onChange={setSome} />
          <Sw label="Disabled" on={dis} onChange={setDis} />
        </>
      }
    >
      <div style={{ minHeight: 140 }}>
        <CheckboxDropdown
          checked={on && !some}
          indeterminate={some}
          onCheckedChange={(c) => {
            setSome(false);
            setOn(c);
          }}
          items={[
            { value: 'all', label: 'Select all' },
            { value: 'none', label: 'Clear selection' },
          ]}
          onSelect={(x) => {
            setSome(false);
            setOn(x === 'all');
          }}
          disabled={dis}
        />
      </div>
    </Shell>
  );
}

function ToolbarPg() {
  const [sel, setSel] = useState(false);
  const [q, setQ] = useState('');
  const [hid, setHid] = useState(false);
  return (
    <Shell
      code={
        sel
          ? '<TableToolbar\n  selectedCount={5}\n  selectedActions={<Button variant="outline" size="sm">Delete</Button>}\n/>'
          : '<TableToolbar resultsText="24 results available">\n  <Toggle size="sm" label="Show hidden" />\n  <SearchField label="Search" size="sm" value={q} onChange={setQ} />\n  <Button size="sm" leftIcon={Plus}>Create</Button>\n</TableToolbar>'
      }
      controls={<Sw label="Rows selected" on={sel} onChange={setSel} />}
    >
      <div style={{ width: '100%' }}>
        {sel ? (
          <TableToolbar
            selectedCount={5}
            selectedActions={
              <Button variant="outline" size="sm" leftIcon={Trash}>
                Delete
              </Button>
            }
          />
        ) : (
          <TableToolbar resultsText="24 results available">
            <Toggle
              size="sm"
              label="Show hidden"
              checked={hid}
              onChange={(e) => setHid(e.target.checked)}
            />
            <SearchField label="Search" size="sm" value={q} onChange={setQ} />
            <Button size="sm" leftIcon={Plus}>
              Create
            </Button>
          </TableToolbar>
        )}
      </div>
    </Shell>
  );
}

const COLS = [
  { id: 'name', label: 'Name' },
  { id: 'role', label: 'Role' },
  { id: 'team', label: 'Team' },
  { id: 'city', label: 'City' },
  { id: 'status', label: 'Status' },
];

function ColumnsPg() {
  const [vis, setVis] = useState(COLS.map((c) => c.id));
  const [order, setOrder] = useState(COLS);
  const [drag, setDrag] = useState(false);
  const a: string[] = ['columns={columns}', 'visible={visible}', 'onChange={setVisible}'];
  if (drag) a.push('onReorder={setOrder}');
  return (
    <Shell
      code={tag('ColumnVisibility', a)}
      controls={<Sw label="Reorder handle" on={drag} onChange={setDrag} />}
    >
      <div
        style={{
          minHeight: 340,
          display: 'flex',
          justifyContent: 'flex-start',
          alignItems: 'flex-start',
          width: '100%',
          paddingInlineStart: 24,
        }}
      >
        <ColumnVisibility
          align="start"
          columns={order}
          visible={vis}
          onChange={setVis}
          onReorder={
            drag ? (ids) => setOrder(ids.map((id) => COLS.find((c) => c.id === id)!)) : undefined
          }
        />
      </div>
    </Shell>
  );
}

const MORE: Record<string, () => ReactNode> = {
  nested: NestedPg,
  country: CountryPg,
  phone: PhonePg,
  chipdropdown: ChipDropPg,
  checkboxdropdown: CheckboxDropPg,
  tabletoolbar: ToolbarPg,
  columnvisibility: ColumnsPg,
  chip: ChipPg,
  badge: BadgePg,
  avatar: AvatarPg,
  textarea: TextAreaPg,
  chipinput: ChipInputPg,
  search: SearchPg,
  stepper: StepperPg,
  select: SelectPg,
  multiselect: MultiSelectPg,
  radio: RadioPg,
  datepicker: DatePg,
  fileupload: UploadPg,
  tabs: TabsPg,
  breadcrumbs: BreadcrumbsPg,
  sidebar: SidebarPg,
  subnav: SubNavPg,
  pagination: PaginationPg,
  advsearch: AdvSearchPg,
  table: TablePg,
  carousel: CarouselPg,
  toast: ToastPg,
  tooltip: TooltipPg,
  drawer: DrawerPg,
  buttondropdown: ButtonDropdownPg,
};

/** A live component with switches. Change a switch and the preview and the code change together. */
export default function PlaygroundMore({ kind }: { kind: string }) {
  if (kind in KINDS) return <Playground kind={kind as keyof typeof KINDS} />;
  const Pg = MORE[kind];
  return Pg ? <Pg /> : null;
}
