'use client';
import { face } from './media';
import { DocCard } from './DocCard';
import { WsSidebar, WsTable } from './HeroScreens';
import { COMPONENT_CATS, COMPONENT_LIST, type ComponentCard } from '@/lib/docs';
import {
  AdvancedSearch,
  Alert,
  Avatar,
  Badge,
  Breadcrumbs,
  Button,
  CarouselBanner,
  Checkbox,
  CheckboxDropdown,
  Chip,
  ChipDropdown,
  ChipInput,
  ColumnVisibility,
  COUNTRIES,
  CountrySelect,
  PhoneInput,
  TableToolbar,
  DatePickerField,
  FileUpload,
  IconButton,
  MultiSelect,
  NumberStepper,
  Pagination,
  Radio,
  RadioGroup,
  SearchField,
  Select,
  SidebarSubItem,
  SidebarSubMenu,
  Tab,
  TabList,
  Tabs,
  TextArea,
  TextField,
  Toast,
  Toggle,
  Tooltip,
} from '../ui';
import { asset } from '@/lib/base';
import { CaretDown, FunnelSimple, Plus, DotsThreeVertical, MagnifyingGlass } from '../icons';

/** Parts that live inside a table are found on the Table page, not listed here. */
const PARTS_OF_TABLE = new Set(['toolbar', 'colvis', 'checkboxdropdown']);

const noop = () => {};
const COLS = [
  { id: 'name', label: 'Name' },
  { id: 'role', label: 'Role' },
  { id: 'team', label: 'Team' },
  { id: 'city', label: 'City' },
];
const OPTS = [
  { value: 'a', label: 'Design' },
  { value: 'b', label: 'Build' },
];

/** A small, still picture of each component. The real component is drawn, but cannot be clicked. */
/** A real component drawn at its real size, then scaled to fit the card. */
const Fit = ({ z, children }: { z: number; children: React.ReactNode }) => (
  <div style={{ zoom: z }}>{children}</div>
);

function Preview({ pv }: { pv: string }) {
  switch (pv) {
    case 'button':
      return (
        <>
          <Button size="sm">Create</Button>
          <Button size="sm" variant="outline">
            Cancel
          </Button>
        </>
      );
    case 'iconbutton':
      return (
        <>
          <IconButton icon={Plus} label="Add" />
          <IconButton icon={DotsThreeVertical} label="More" variant="tonal" />
        </>
      );
    case 'buttondropdown':
      return (
        <Button variant="outline" rightIcon={CaretDown}>
          Actions
        </Button>
      );
    case 'textfield':
      return <TextField label="Name" placeholder="Ada Lovelace" readOnly />;
    case 'textarea':
      return <TextArea label="Notes" placeholder="Write here" rows={2} readOnly />;
    case 'chipinput':
      return <ChipInput label="Tags" value={['Design', 'Code']} onChange={noop} />;
    case 'search':
      return <SearchField value="" onChange={noop} label="Search" placeholder="Search" size="sm" />;
    case 'stepper':
      return <NumberStepper label="Seats" value={3} onChange={noop} />;
    case 'select':
      return <Select label="Team" options={OPTS} value="a" onChange={noop} />;
    case 'multiselect':
      return <MultiSelect label="Teams" options={OPTS} value={['a']} onChange={noop} />;
    case 'checkbox':
      return (
        <div className="dx-g__col">
          <Checkbox label="Email me" defaultChecked />
          <Checkbox label="Text me" />
        </div>
      );
    case 'radio':
      return (
        <RadioGroup label="Plan" value="b" onChange={noop} vertical>
          <Radio value="a" label="Free" />
          <Radio value="b" label="Team" />
        </RadioGroup>
      );
    case 'toggle':
      return <Toggle label="Notifications" defaultChecked />;
    case 'tabs':
      return (
        <Tabs defaultValue="a">
          <TabList aria-label="Example">
            <Tab value="a">Overview</Tab>
            <Tab value="b">Activity</Tab>
          </TabList>
        </Tabs>
      );
    case 'breadcrumbs':
      return <Breadcrumbs items={[{ label: 'Home' }, { label: 'Team' }, { label: 'Ada' }]} />;
    case 'pagination':
      return (
        <Fit z={0.8}>
          <Pagination page={2} pageCount={5} onPageChange={noop} />
        </Fit>
      );
    case 'badge':
      return (
        <>
          <Badge type="success">Active</Badge>
          <Badge type="warning">Pending</Badge>
        </>
      );
    case 'avatar':
      return (
        <>
          <Avatar src={face('Aiko Tanaka')} name="Aiko Tanaka" />
          <Avatar src={face('Emily Carter')} name="Emily Carter" size="lg" />
        </>
      );
    case 'chip':
      return (
        <>
          <Chip>Design</Chip>
          <Chip onRemove={noop}>Code</Chip>
        </>
      );
    case 'alert':
      return (
        <Alert status="info" heading="Heads up" onClose={() => undefined}>
          A short message.
        </Alert>
      );
    case 'nested':
      return (
        <Select
          label="Area"
          options={[
            {
              value: 'design',
              label: 'Design',
              options: [
                { value: 'ux', label: 'UX' },
                { value: 'ui', label: 'UI' },
              ],
            },
          ]}
          value="ux"
          onChange={noop}
        />
      );
    case 'country':
      return (
        <CountrySelect
          countries={COUNTRIES.filter((c) => ['IN', 'NZ', 'LK', 'SE', 'LR'].includes(c.code))}
          value="IN"
          onChange={noop}
        />
      );
    case 'phone':
      return (
        <PhoneInput
          countries={COUNTRIES.filter((c) => ['IN', 'NZ', 'LK', 'SE', 'LR'].includes(c.code))}
          value="9876543210"
          onChange={noop}
          country="IN"
          onCountryChange={noop}
        />
      );
    case 'chipdropdown':
      return (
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
      );
    case 'checkboxdropdown':
      return (
        <CheckboxDropdown
          checked={false}
          onCheckedChange={noop}
          items={[
            { value: 'all', label: 'Select all' },
            { value: 'none', label: 'Clear selection' },
          ]}
          onSelect={noop}
        />
      );
    case 'toolbar':
      return (
        <Fit z={0.3}>
          <div style={{ width: 900 }}>
            <TableToolbar resultsText="24 results available">
              <Toggle label="Show hidden" />
              <SearchField value="" onChange={noop} placeholder="Search" />
              <Button variant="outline" size="md">
                Configuration
              </Button>
              <Button variant="filled" size="md" leftIcon={Plus}>
                Create
              </Button>
            </TableToolbar>
          </div>
        </Fit>
      );
    case 'colvis':
      return <ColumnVisibility columns={COLS} visible={['name', 'role', 'team']} onChange={noop} />;
    /* The drawer opens over the page, so it is drawn flat. */
    case 'datepicker':
      return <DatePickerField label="Start date" value={new Date(2025, 0, 10)} onChange={noop} />;
    case 'fileupload':
      return (
        <Fit z={0.5}>
          <div style={{ width: 540 }}>
            <FileUpload
              onFilesSelected={noop}
              title="Choose a file or drag and drop it here."
              helpText="txt, docx, pdf, jpeg, xlsx. Up to 50 MB."
              buttonLabel="Browse files"
            />
          </div>
        </Fit>
      );
    case 'sidebar':
      return (
        <div className="dc-top">
          <Fit z={0.7}>
            <WsSidebar whole />
          </Fit>
        </div>
      );
    case 'advsearch':
      return (
        <Fit z={0.48}>
          <div style={{ width: 560 }}>
            <AdvancedSearch
              categories={[
                { value: 'all', label: 'All' },
                { value: 'name', label: 'Name' },
              ]}
              category="all"
              onCategoryChange={noop}
              value=""
              onChange={noop}
              placeholder="Search"
            />
          </div>
        </Fit>
      );
    case 'table':
      return (
        <Fit z={0.22}>
          <div style={{ width: 1152 }}>
            <WsTable />
          </div>
        </Fit>
      );
    case 'subnav':
      return (
        <div style={{ width: 200, zoom: 0.75 }}>
          <SidebarSubMenu label="Team">
            <SidebarSubItem label="Members" selected />
            <SidebarSubItem label="Roles" />
            <SidebarSubItem label="Invites" />
          </SidebarSubMenu>
        </div>
      );
    case 'carousel':
      return (
        <Fit z={0.3}>
          <div style={{ width: 880, height: 320 }}>
            <CarouselBanner
              className="hw-car"
              autoPlay={false}
              label="Highlights"
              slides={[2, 3].map((n) => (
                <div key={n} className="hw-slide">
                  <img
                    src={asset(`/carousel/banner-${n}.jpg`)}
                    alt=""
                    style={{ display: 'block', width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              ))}
            />
          </div>
        </Fit>
      );
    case 'toast':
      return (
        <Fit z={0.75}>
          <Toast status="success" onClose={() => undefined}>
            Priya Nair was added to Design.
          </Toast>
        </Fit>
      );
    case 'tooltip':
      return (
        <Tooltip content="Save changes" open side="bottom">
          <Button size="sm" variant="tonal">
            Save
          </Button>
        </Tooltip>
      );
    case 'drawer':
      return (
        <div className="wf wf-drawer" aria-hidden="true">
          <i />
          <b />
        </div>
      );
    default:
      return null;
  }
}

function Card({ c }: { c: ComponentCard }) {
  return (
    <DocCard href={`/docs/${c.slug}/`} title={c.name} desc={c.desc}>
      <div
        className={`dx-g__pvi dc-pvi${c.pv === 'pagination' ? ' dx-g__pvi--zoom' : ''}`}
        {...({ inert: true } as object)}
      >
        <Preview pv={c.pv} />
      </div>
    </DocCard>
  );
}

export default function Gallery() {
  return (
    <div className="dc-sections">
      {COMPONENT_CATS.map((cat) => {
        const items = COMPONENT_LIST.filter((c) => c.cat === cat && !PARTS_OF_TABLE.has(c.pv));
        return (
          <section key={cat} aria-labelledby={`g-${cat}`} className="dc-sec">
            <h2 id={`g-${cat}`}>{cat}</h2>
            <div className="dc-grid">
              {items.map((c) => (
                <Card key={c.name} c={c} />
              ))}
            </div>
          </section>
        );
      })}
    </div>
  );
}
