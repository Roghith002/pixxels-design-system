'use client';
import { useState, type ReactNode } from 'react';
import { Anatomy, Example } from '../parts';
import ScaledFrame from '../ScaledFrame';
import {
  AdvancedSearch,
  Breadcrumbs,
  Button,
  DatePicker,
  DatePickerField,
  DateRangePicker,
  Badge,
  FileUpload,
  LabelledAvatar,
  Pagination,
  SearchField,
  TableToolbar,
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
  type DateRange,
} from '../../ui';
import { CheckCircle, Cube, Dashboard, GearSix, House, Plus, UsersThree } from '../../icons';
import { face } from '../media';
import RealTable from '../RealTable';
import { TableImageBlock } from './cm-more';
import { ComponentPage } from './components';
import { Api, DocUsage } from './cm-shared';

const noop = () => {};

/* -------------------------------------------------------------- DatePicker */
export function DatePickerPage() {
  const [d, setD] = useState<Date | null>(null);
  const [f, setF] = useState<Date | null>(null);
  const [r, setR] = useState<DateRange>({ start: null, end: null });
  return (
    <ComponentPage
      slug="components/date-picker"
      meta={{
        names: 'DatePicker, DateRangePicker, DatePickerField',
        source: 'DatePicker',
        kind: 'datepicker',
        added: 'DatePicker, DateRangePicker and DatePickerField.',
      }}
      anatomy={
        <Anatomy
          wide
          parts={[
            {
              label: 'Month header.',
              desc: 'Shows the month and moves between months.',
              x: 50,
              y: 0,
            },
            {
              label: 'Weekdays.',
              desc: 'Column headings for the days.',
              x: 20,
              y: 18,
              dir: 'down',
            },
            {
              label: 'Days.',
              desc: 'The chosen day is filled. Days you disable are greyed out.',
              x: 70,
              y: 60,
              dir: 'down',
            },
          ]}
        >
          <DatePicker value={null} onChange={noop} />
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="One date"
            code={`const [date, setDate] = useState<Date | null>(null);

<DatePicker value={date} onChange={setDate} />`}
          >
            <DatePicker value={d} onChange={setD} />
          </Example>
          <Example
            title="A date range"
            desc="Pick a start and an end. Add presets for quick ranges."
            code={`const [range, setRange] = useState({ start: null, end: null });

<DateRangePicker value={range} onChange={setRange} />`}
          >
            <DateRangePicker value={r} onChange={setR} />
          </Example>
          <Example
            title="A field"
            desc="People can type DD/MM/YYYY or open the calendar."
            center={false}
            code={`<DatePickerField label="Start date" value={date} onChange={setDate} />`}
          >
            <div className="dx-stack">
              <DatePickerField label="Start date" value={f} onChange={setF} />
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a date picker when people choose a date. Use the field when people may know the date and can type it, and the calendar when they need to see the days around it."
          tips={[
            'Use the field in forms, because typing is fastest when someone knows the date.',
            'Use minDate, maxDate or isDateDisabled to stop dates that cannot be chosen.',
            'Say the format in the placeholder, for example DD/MM/YYYY.',
          ]}
          doIt={{
            title: 'let people type a known date.',
            node: <DatePickerField label="Birthday" value={null} onChange={noop} />,
          }}
          dont={{
            title: 'make people click back through years.',
            node: <p style={{ margin: 0 }}>Click, click, click…</p>,
          }}
          related="Text field for any other short answer."
        />
      }
      api={
        <Api
          names="DatePicker, DateRangePicker, DatePickerField"
          tables={[
            {
              title: 'DatePicker props',
              props: [
                {
                  name: 'value',
                  type: 'Date | null',
                  desc: 'The chosen date.',
                },
                {
                  name: 'onChange',
                  type: '(value: Date | null) => void',
                  desc: 'Called when a date is chosen.',
                },
                {
                  name: 'minDate',
                  type: 'Date',
                  desc: 'The earliest date that can be chosen.',
                },
                {
                  name: 'maxDate',
                  type: 'Date',
                  desc: 'The latest date that can be chosen.',
                },
                {
                  name: 'isDateDisabled',
                  type: '(date: Date) => boolean',
                  desc: 'Return true for dates that cannot be chosen.',
                },
                {
                  name: 'onClose',
                  type: '() => void',
                  desc: 'Shows a footer with Close, Clear and OK.',
                },
              ],
            },
            {
              title: 'DateRangePicker props',
              props: [
                {
                  name: 'value',
                  type: '{ start, end }',
                  desc: 'The chosen range. Each end is a Date or null.',
                },
                {
                  name: 'onChange',
                  type: '(value) => void',
                  desc: 'Called when the range changes.',
                },
                {
                  name: 'presets',
                  type: 'DateRangePreset[]',
                  desc: 'Quick choices such as “Last 7 days”.',
                },
                {
                  name: 'presetsPlacement',
                  type: "'start' | 'top'",
                  def: "'start'",
                  desc: 'Where the quick choices sit.',
                },
              ],
            },
            {
              title: 'DatePickerField props',
              props: [
                {
                  name: 'value',
                  type: 'Date | null',
                  desc: 'The chosen date.',
                },
                {
                  name: 'onChange',
                  type: '(value: Date | null) => void',
                  desc: 'Called when the date changes.',
                },
                {
                  name: 'label',
                  type: 'ReactNode',
                  desc: 'The text above the field.',
                },
                {
                  name: 'placeholder',
                  type: 'string',
                  def: "'DD/MM/YYYY'",
                  desc: 'Hint text.',
                },
                {
                  name: 'supportingText',
                  type: 'ReactNode',
                  desc: 'Help text under the field.',
                },
                {
                  name: 'error',
                  type: 'boolean',
                  def: 'false',
                  desc: 'Shows the error look.',
                },
                {
                  name: 'disabled',
                  type: 'boolean',
                  def: 'false',
                  desc: 'Stops the field being used.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* -------------------------------------------------------------- FileUpload */
export function FileUploadPage() {
  return (
    <ComponentPage
      slug="components/file-upload"
      meta={{
        names: 'FileUpload',
        source: 'FileUpload',
        kind: 'fileupload',
        added: 'File upload, with a drop area and a list of files.',
      }}
      anatomy={
        <Anatomy
          wide
          parts={[
            {
              label: 'Drop area.',
              desc: 'Files can be dropped here.',
              x: 50,
              y: 0,
              at: "[class*='FileUpload-module__zone']",
            },
            {
              label: 'Browse button.',
              desc: 'Opens the file picker, for keyboard and touch.',
              x: 100,
              y: 75,
              dir: 'right',
              at: "[class*='FileUpload-module__browse']",
              base: "[class*='FileUpload-module__zone']",
            },
            {
              label: 'Help text.',
              desc: 'Says what files are allowed.',
              x: 100,
              y: 45,
              dir: 'right',
              at: "[class*='FileUpload-module__help']",
              base: "[class*='FileUpload-module__zone']",
            },
          ]}
        >
          <FileUpload onFilesSelected={noop} helpText="Maximum file size is 5MB" />
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Default"
            desc="A dashed drop area with a picture, a title, the size limit and a Browse files button."
            center={false}
            code={`<FileUpload
  onFilesSelected={(files) => upload(files)}
  helpText="Maximum file size is 5MB"
  multiple
/>`}
          >
            <div className="dx-stack">
              <FileUpload onFilesSelected={noop} helpText="Maximum file size is 5MB" multiple />
            </div>
          </Example>
          <Example
            title="Drag and drop"
            desc="While a file is dragged over the area, it turns lilac with a purple dashed border. The component does this on its own. Here it is forced on so you can see it."
            center={false}
            code={`<FileUpload onFilesSelected={upload} helpText="Maximum file size is 5MB" dragging />`}
          >
            <div className="dx-stack">
              <FileUpload onFilesSelected={noop} helpText="Maximum file size is 5MB" dragging />
            </div>
          </Example>
          <Example
            title="Uploading"
            desc="Each file gets a row with its name, size and a progress bar. The close icon cancels it."
            center={false}
            code={`<FileUpload
  onFilesSelected={upload}
  helpText="Maximum file size is 5MB"
  files={[
    { id: '1', name: 'Codes.csv', sizeLabel: '20 kb', status: 'uploading', progress: 55 },
  ]}
  onRemove={(f) => remove(f.id)}
/>`}
          >
            <div className="dx-stack">
              <FileUpload
                onFilesSelected={noop}
                onRemove={noop}
                helpText="Maximum file size is 5MB"
                files={[
                  {
                    id: '1',
                    name: 'Codes.csv',
                    sizeLabel: '20 kb',
                    status: 'uploading',
                    progress: 55,
                  },
                  {
                    id: '2',
                    name: 'Codes.csv',
                    sizeLabel: '20 kb',
                    status: 'uploading',
                    progress: 55,
                  },
                ]}
              />
            </div>
          </Example>
          <Example
            title="Uploaded"
            desc="When a file is done the bar goes away and only the close icon stays."
            center={false}
            code={`<FileUpload
  onFilesSelected={upload}
  helpText="Maximum file size is 5MB"
  files={[
    { id: '1', name: 'Codes.csv', sizeLabel: '20 kb', status: 'uploaded' },
  ]}
  onRemove={(f) => remove(f.id)}
/>`}
          >
            <div className="dx-stack">
              <FileUpload
                onFilesSelected={noop}
                onRemove={noop}
                helpText="Maximum file size is 5MB"
                files={[
                  { id: '1', name: 'Codes.csv', sizeLabel: '20 kb', status: 'uploaded' },
                  { id: '2', name: 'Codes.csv', sizeLabel: '20 kb', status: 'uploaded' },
                ]}
              />
            </div>
          </Example>
          <Example
            title="Error"
            desc="Pass error to turn the area red and show a message under it."
            center={false}
            code={`<FileUpload
  onFilesSelected={upload}
  helpText="Maximum file size is 5MB"
  error="Supporting Text"
/>`}
          >
            <div className="dx-stack">
              <FileUpload
                onFilesSelected={noop}
                helpText="Maximum file size is 5MB"
                error="Supporting Text"
              />
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a file upload when people add files to a form or a page. The component only reports the files people choose. Your app does the real upload."
          tips={[
            'Say which file types and sizes are allowed before people choose.',
            'Show progress while a file uploads, and say why it failed if it does.',
            'Let people remove a file they added by mistake.',
          ]}
          doIt={{
            title: 'say what is allowed up front.',
            node: <p style={{ margin: 0 }}>PNG or PDF, up to 5 MB</p>,
          }}
          dont={{
            title: 'wait until after upload to say a file is too large.',
            node: <p style={{ margin: 0 }}>File too large.</p>,
          }}
          related="Alert for a message about a failed upload."
        />
      }
      api={
        <Api
          names="FileUpload"
          tables={[
            {
              title: 'FileUpload props',
              props: [
                {
                  name: 'onFilesSelected',
                  type: '(files: File[]) => void',
                  desc: 'Called with the files people choose or drop. Required.',
                },
                {
                  name: 'files',
                  type: 'UploadFile[]',
                  desc: 'Files to list under the drop area.',
                },
                {
                  name: 'onRemove',
                  type: '(file: UploadFile) => void',
                  desc: 'Called when a listed file’s close icon is clicked.',
                },
                {
                  name: 'title',
                  type: 'string',
                  desc: 'The title in the drop area.',
                },
                {
                  name: 'helpText',
                  type: 'ReactNode',
                  desc: 'Grey text under the title.',
                },
                {
                  name: 'error',
                  type: 'string',
                  desc: 'A red message under the area. Puts the area in the error look.',
                },
                {
                  name: 'accept',
                  type: 'string',
                  desc: 'Allowed file types, like the HTML accept attribute, for example ".pdf,.png".',
                },
                {
                  name: 'multiple',
                  type: 'boolean',
                  desc: 'Allows more than one file at a time.',
                },
                {
                  name: 'disabled',
                  type: 'boolean',
                  def: 'false',
                  desc: 'Stops the area being used.',
                },
                {
                  name: 'dragging',
                  type: 'boolean',
                  desc: 'Forces the drag-over look. The component sets it on its own during a drag.',
                },
                {
                  name: 'buttonLabel',
                  type: 'string',
                  def: "'Browse files'",
                  desc: 'The text of the Browse button.',
                },
              ],
            },
            {
              title: 'UploadFile',
              props: [
                {
                  name: 'id',
                  type: 'string',
                  desc: 'Your own id for the file.',
                },
                { name: 'name', type: 'string', desc: 'The file name.' },
                {
                  name: 'sizeLabel',
                  type: 'string',
                  desc: 'Text under the name, for example “2.4 MB”.',
                },
                {
                  name: 'status',
                  type: "'uploading' | 'uploaded' | 'error'",
                  desc: 'The state of the file.',
                },
                {
                  name: 'progress',
                  type: 'number',
                  desc: '0 to 100, shown as a bar while uploading.',
                },
                {
                  name: 'errorMessage',
                  type: 'string',
                  desc: 'Shown instead of the size when the status is error.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* -------------------------------------------------------------------- Tabs */
export function TabsPage() {
  return (
    <ComponentPage
      slug="components/tabs"
      meta={{
        names: 'Tabs, TabList, Tab, TabPanel',
        source: 'Tabs',
        kind: 'tabs',
        added: 'Tabs in three types and two sizes.',
      }}
      anatomy={
        <Anatomy
          wide
          parts={[
            {
              label: 'Tab list.',
              desc: 'The row that holds the tabs. Underline has a thin line under it, Filled has a grey bar behind it.',
              x: 100,
              y: 50,
              dir: 'right',
              at: '[role="tablist"]',
            },
            {
              label: 'Selected tab.',
              desc: 'The tab whose view is showing. Marked with a primary line under it, or a fill in Tonal and Filled.',
              x: 12,
              y: 100,
              dir: 'down',
              at: '[role="tab"][data-state="active"]',
            },
            {
              label: 'Unselected tab.',
              desc: 'The other tabs. Grey text, turning semibold on hover.',
              x: 80,
              y: 100,
              dir: 'down',
              at: '[role="tab"]:last-child',
            },
            {
              label: 'Label.',
              desc: 'The name of the view. Keep it short.',
              x: 12,
              y: 0,
              dir: 'up',
              at: '[role="tab"][data-state="active"]',
            },
            {
              label: 'Badge.',
              desc: 'Optional count after the label.',
              x: 50,
              y: 0,
              dir: 'up',
              at: '[class*="Tabs-module__badge__"]',
            },
          ]}
        >
          <Tabs defaultValue="a">
            <TabList aria-label="Anatomy">
              <Tab value="a">Overview</Tab>
              <Tab value="b" badge={3}>
                Activity
              </Tab>
              <Tab value="c">Files</Tab>
            </TabList>
          </Tabs>
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Types"
            center={false}
            code={`<Tabs defaultValue="a" type="tonal">
  <TabList aria-label="Project">
    <Tab value="a">Overview</Tab>
    <Tab value="b">Activity</Tab>
  </TabList>
  <TabPanel value="a">Overview content</TabPanel>
  <TabPanel value="b">Activity content</TabPanel>
</Tabs>`}
          >
            <div className="dx-stack">
              {(['underline', 'tonal', 'filled'] as const).map((t) => (
                <Tabs key={t} defaultValue="a" type={t} size="sm">
                  <TabList aria-label={t}>
                    <Tab value="a">Overview</Tab>
                    <Tab value="b" badge={3}>
                      Activity
                    </Tab>
                    <Tab value="c">Files</Tab>
                    <Tab value="d" disabled>
                      Reports
                    </Tab>
                  </TabList>
                </Tabs>
              ))}
            </div>
          </Example>
          <Example
            title="Sizes, expand and badge"
            center={false}
            code={`<Tabs defaultValue="a" size="lg">…</Tabs>
<Tabs defaultValue="a" size="sm" expand>…</Tabs>

<Tab value="b" badge={3}>Activity</Tab>
<Tab value="c" disabled>Files</Tab>`}
          >
            <div className="dx-stack">
              <Tabs defaultValue="a" size="lg">
                <TabList aria-label="Large">
                  <Tab value="a">Overview</Tab>
                  <Tab value="b" badge={3}>
                    Activity
                  </Tab>
                  <Tab value="c" disabled>
                    Files
                  </Tab>
                </TabList>
              </Tabs>
              <Tabs defaultValue="a" size="sm" expand>
                <TabList aria-label="Small, expanded">
                  <Tab value="a">Overview</Tab>
                  <Tab value="b" badge={3}>
                    Activity
                  </Tab>
                  <Tab value="c">Files</Tab>
                </TabList>
              </Tabs>
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use tabs to switch between views of the same content, such as Overview, Activity and Files of one project. Only one view shows at a time."
          tips={[
            'Use two to six tabs with short names.',
            'Keep the order the same across your product.',
            'Tabs change the view on the same page. If a tab leads to another page, use links.',
          ]}
          doIt={{
            title: 'use short, clear names.',
            node: (
              <Tabs defaultValue="a" size="sm">
                <TabList aria-label="Do">
                  <Tab value="a">Overview</Tab>
                  <Tab value="b">Files</Tab>
                </TabList>
              </Tabs>
            ),
          }}
          dont={{
            title: 'use long names that wrap.',
            node: (
              <Tabs defaultValue="a" size="sm">
                <TabList aria-label="Dont">
                  <Tab value="a">All of the project overview</Tab>
                  <Tab value="b">Everything that changed</Tab>
                </TabList>
              </Tabs>
            ),
          }}
          related="Breadcrumbs for where a page sits, Sidebar for the whole app."
        />
      }
      api={
        <Api
          names="Tabs, TabList, Tab, TabPanel"
          tables={[
            {
              title: 'Tabs props',
              props: [
                {
                  name: 'defaultValue',
                  type: 'string',
                  desc: 'The tab selected at the start.',
                },
                {
                  name: 'value',
                  type: 'string',
                  desc: 'The selected tab, when you control it yourself.',
                },
                {
                  name: 'onValueChange',
                  type: '(value: string) => void',
                  desc: 'Called when another tab is chosen.',
                },
                {
                  name: 'type',
                  type: "'underline' | 'tonal' | 'filled'",
                  def: "'underline'",
                  desc: 'The look of the tabs.',
                },
                {
                  name: 'size',
                  type: "'lg' | 'sm'",
                  def: "'lg'",
                  desc: 'lg is 56px tall, sm is 40px.',
                },
                {
                  name: 'expand',
                  type: 'boolean',
                  desc: 'Tabs share the full width.',
                },
              ],
            },
            {
              title: 'Tab props',
              props: [
                {
                  name: 'value',
                  type: 'string',
                  desc: 'The tab’s name. Matches a TabPanel.',
                },
                {
                  name: 'disabled',
                  type: 'boolean',
                  desc: 'Stops the tab being chosen.',
                },
                {
                  name: 'badge',
                  type: 'number | string',
                  desc: 'A small number after the label.',
                },
              ],
            },
            {
              title: 'TabPanel props',
              props: [
                {
                  name: 'value',
                  type: 'string',
                  desc: 'Shows this panel when the tab with the same value is selected.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------- Breadcrumbs */
export function BreadcrumbsPage() {
  const trail = [
    { label: 'Home', href: '#' },
    { label: 'Teams', href: '#' },
    { label: 'Design', href: '#' },
    { label: 'Components', href: '#' },
    { label: 'Button' },
  ];
  return (
    <ComponentPage
      slug="components/breadcrumbs"
      meta={{
        names: 'Breadcrumbs',
        source: 'Breadcrumbs',
        kind: 'breadcrumbs',
        added: 'Breadcrumbs, with folding for long trails.',
      }}
      anatomy={
        <Anatomy
          parts={[
            {
              label: 'Parent links.',
              desc: 'Each one goes up a level.',
              x: 10,
              y: 0,
            },
            {
              label: 'Separator.',
              desc: 'Shows the order.',
              x: 29,
              y: 100,
              dir: 'down',
            },
            {
              label: 'Current page.',
              desc: 'The last item. It is not a link.',
              x: 88,
              y: 0,
            },
          ]}
        >
          <Breadcrumbs
            items={trail.slice(0, 3).map((t, i) => ({ ...t, href: i < 2 ? '#' : undefined }))}
          />
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Default"
            code={`<Breadcrumbs
  items={[
    { label: 'Home', href: '/' },
    { label: 'Teams', href: '/teams' },
    { label: 'Design' },
  ]}
/>`}
          >
            <Breadcrumbs
              items={trail.slice(0, 3).map((t, i) => ({ ...t, href: i < 2 ? '#' : undefined }))}
            />
          </Example>
          <Example
            title="Folded"
            desc="When there are more items than maxItems, the middle ones fold into a “…” button."
            code={`<Breadcrumbs items={items} maxItems={3} />`}
          >
            <Breadcrumbs items={trail} maxItems={3} />
          </Example>
          <Example
            title="Sizes"
            desc="Small for dense pages and large where the trail leads the page."
            center={false}
            code={`<Breadcrumbs items={items} size="sm" />
<Breadcrumbs items={items} size="lg" />`}
          >
            <div className="dx-stack">
              <Breadcrumbs items={trail} size="sm" />
              <Breadcrumbs items={trail} size="lg" />
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use breadcrumbs to show where a page sits in a site, and to let people jump up to a parent page. They suit sites and apps that are several levels deep."
          tips={[
            'Show the path from the top, ending in the current page.',
            'Make the last item plain text, not a link.',
            'Fold long trails with maxItems so they stay on one line.',
          ]}
          doIt={{
            title: 'end with the current page as plain text.',
            node: <Breadcrumbs items={[{ label: 'Home', href: '#' }, { label: 'Team' }]} />,
          }}
          dont={{
            title: 'use breadcrumbs for a flat site.',
            node: <Breadcrumbs items={[{ label: 'Home' }]} />,
          }}
          related="Tabs for views of one page."
        />
      }
      api={
        <Api
          names="Breadcrumbs"
          tables={[
            {
              title: 'Breadcrumbs props',
              props: [
                {
                  name: 'items',
                  type: 'BreadcrumbItem[]',
                  desc: 'The trail, from the top to the current page.',
                },
                {
                  name: 'size',
                  type: "'lg' | 'sm'",
                  def: "'sm'",
                  desc: 'lg uses 20px text, sm uses 14px.',
                },
                {
                  name: 'maxItems',
                  type: 'number',
                  desc: 'If there are more items, the middle ones fold into a “…” button.',
                },
              ],
            },
            {
              title: 'BreadcrumbItem',
              props: [
                { name: 'label', type: 'string', desc: 'The text.' },
                {
                  name: 'href',
                  type: 'string',
                  desc: 'The link address. The last item has none.',
                },
                {
                  name: 'onClick',
                  type: 'function',
                  desc: 'Called when the item is clicked, for apps with their own router.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/** One row of the item states in Figma: leading icon, menu icon and icon only. */
function ItemRow({ state }: { state: 'default' | 'hover' | 'selected' }) {
  const sel = state === 'selected';
  const hv = state === 'hover' ? { 'data-state': 'hover' } : {};
  return (
    <div className="dx-row" style={{ alignItems: 'flex-start', gap: 24 }}>
      <div style={{ width: 240 }}>
        <Sidebar label="Leading icon">
          <SidebarItem icon={House} label="Label 1" selected={sel} {...hv} />
        </Sidebar>
      </div>
      <div style={{ width: 240 }}>
        <Sidebar label="Menu icon">
          <SidebarMenuItem icon={House} label="Label 1" selected={sel} {...hv} />
        </Sidebar>
      </div>
      <div style={{ width: 80 }}>
        <Sidebar open={false} label="Only icon">
          <SidebarItem icon={House} label="Label 1" selected={sel} {...hv} />
        </Sidebar>
      </div>
    </div>
  );
}

export function MainNavigationPage() {
  return (
    <ComponentPage
      slug="components/main-navigation"
      meta={{
        names: 'Sidebar, SidebarToggle, SidebarItem, SidebarMenuItem',
        source: 'Sidebar',
        kind: 'sidebar',
        added: 'Main navigation: a side menu with a wide and a narrow mode.',
      }}
      anatomy={
        <Anatomy
          parts={[
            {
              label: 'Logo.',
              desc: 'Shows the product. When the menu is narrow it is the only thing in this row.',
              x: 0,
              y: 4,
              dir: 'left',
              at: "[class*='Sidebar-module__logo']",
              base: "[class*='Sidebar-module__sidebar']",
            },
            {
              label: 'Menu button.',
              desc: 'Opens and closes the menu. In the narrow menu the logo turns into this button when the pointer is over it.',
              x: 100,
              y: 4,
              dir: 'right',
              at: "[class*='Sidebar-module__menuButton']",
              base: "[class*='Sidebar-module__sidebar']",
            },
            {
              label: 'Selected item.',
              desc: 'Marks the current page.',
              x: 100,
              y: 14,
              dir: 'right',
              at: "nav [class*='Sidebar-module__item']:nth-of-type(1)",
              base: "[class*='Sidebar-module__sidebar']",
            },
            {
              label: 'Items.',
              desc: 'Icon and label. Icon only when narrow.',
              x: 100,
              y: 20,
              dir: 'right',
              at: "nav [class*='Sidebar-module__item']:nth-of-type(2)",
              base: "[class*='Sidebar-module__sidebar']",
            },
            {
              label: 'Footer.',
              desc: 'For settings or help.',
              x: 100,
              y: 95,
              dir: 'right',
              at: "[class*='Sidebar-module__footer'] [class*='Sidebar-module__item']",
              base: "[class*='Sidebar-module__sidebar']",
            },
          ]}
        >
          <ScaledFrame width={240} height={900} scale={0.5}>
            <Sidebar
              header={
                <SidebarToggle
                  logo={<Cube size={20} weight="fill" aria-hidden="true" />}
                  title="Pixxels"
                />
              }
              footer={<SidebarItem icon={GearSix} label="Settings" />}
            >
              <SidebarItem icon={House} label="Home" selected />
              <SidebarItem icon={Dashboard} label="Dashboard" />
              <SidebarItem icon={UsersThree} label="Team" />
            </Sidebar>
          </ScaledFrame>
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Item: Default"
            desc="Three kinds of item: an icon with a label, the same with a menu, and an icon on its own in the closed menu."
            center={false}
            code={`<SidebarItem icon={House} label="Label 1" />
<SidebarMenuItem icon={House} label="Label 1" />`}
          >
            <ItemRow state="default" />
          </Example>
          <Example
            title="Item: Hover"
            desc="A pointer over an item lightens it and makes the label heavier. Shown here without a pointer."
            center={false}
            code={`<SidebarItem icon={House} label="Label 1" />`}
          >
            <ItemRow state="hover" />
          </Example>
          <Example
            title="Item: Selected"
            desc="The current page has a white background and a filled icon."
            center={false}
            code={`<SidebarItem icon={House} label="Label 1" selected />
<SidebarMenuItem icon={House} label="Label 1" selected />`}
          >
            <ItemRow state="selected" />
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use main navigation for the areas of an app, such as Home, Dashboard and Team."
          tips={[
            'Keep to five to eight top-level items, and group the rest in a sub menu.',
            'Always mark the current page as selected.',
            'Use a clear icon for each item, because only the icon shows when the menu is closed.',
          ]}
          doIt={{
            title: 'use a clear icon and a short label.',
            node: (
              <Button variant="text" leftIcon={House}>
                Home
              </Button>
            ),
          }}
          dont={{
            title: 'put every page of the app in one list.',
            node: <p style={{ margin: 0 }}>40 items…</p>,
          }}
          related="Sub navigation for the sections inside one item, Tabs for views inside one page."
        />
      }
      api={
        <Api
          names="Sidebar, SidebarToggle, SidebarItem, SidebarMenuItem"
          tables={[
            {
              title: 'Sidebar props',
              props: [
                {
                  name: 'open',
                  type: 'boolean',
                  def: 'true',
                  desc: 'Open (icons and labels) or closed (icons only).',
                },
                {
                  name: 'header',
                  type: 'ReactNode',
                  desc: 'The top area, usually a SidebarToggle.',
                },
                { name: 'footer', type: 'ReactNode', desc: 'The bottom area.' },
                {
                  name: 'label',
                  type: 'string',
                  def: "'Main navigation'",
                  desc: 'The accessible name of the navigation.',
                },
              ],
            },
            {
              title: 'SidebarItem and SidebarMenuItem props',
              props: [
                { name: 'label', type: 'string', desc: 'The text. Required.' },
                { name: 'icon', type: 'Icon', desc: 'The icon before the label.' },
                { name: 'selected', type: 'boolean', desc: 'Marks the current page.' },
                {
                  name: 'href',
                  type: 'string',
                  desc: 'SidebarItem only. Makes the item a link. Without it, the item is a button.',
                },
              ],
            },
            {
              title: 'SidebarToggle props',
              props: [
                {
                  name: 'logo',
                  type: 'ReactNode',
                  desc: 'The logo in the small square. Required.',
                },
                {
                  name: 'title',
                  type: 'ReactNode',
                  desc: 'The product name, shown when the menu is open.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

export function SubNavigationPage() {
  const [on, setOn] = useState(0);
  return (
    <ComponentPage
      slug="components/sub-navigation"
      meta={{
        names: 'SidebarSubMenu, SidebarSubItem',
        source: 'Sidebar',
        kind: 'subnav',
        added: 'Sub navigation: a small menu for the sections inside one main item.',
      }}
      anatomy={
        <Anatomy
          parts={[
            {
              label: 'Menu.',
              desc: 'A rounded box that floats beside the main menu.',
              x: 50,
              y: 0,
              at: "[class*='Sidebar-module__sub']",
            },
            {
              label: 'Selected item.',
              desc: 'Marks the current section.',
              x: 100,
              y: 30,
              dir: 'right',
              at: "[class*='Sidebar-module__subItem']:nth-of-type(1)",
              base: "[class*='Sidebar-module__sub']",
            },
            {
              label: 'Item.',
              desc: 'One section. Text only.',
              x: 100,
              y: 60,
              dir: 'right',
              at: "[class*='Sidebar-module__subItem']:nth-of-type(2)",
              base: "[class*='Sidebar-module__sub']",
            },
          ]}
        >
          <div style={{ width: 240 }}>
            <SidebarSubMenu label="Team">
              <SidebarSubItem label="Label 1" selected />
              <SidebarSubItem label="Label 1" />
              <SidebarSubItem label="Label 1" />
            </SidebarSubMenu>
          </div>
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Default"
            desc="A rounded box with text items. Open it from a main navigation item that ends with three dots."
            center={false}
            code={`<SidebarSubMenu label="Team">
  <SidebarSubItem label="Label 1" />
  <SidebarSubItem label="Label 1" />
  <SidebarSubItem label="Label 1" />
  <SidebarSubItem label="Label 1" />
</SidebarSubMenu>`}
          >
            <div style={{ width: 240 }}>
              <SidebarSubMenu label="Team">
                {[0, 1, 2, 3].map((i) => (
                  <SidebarSubItem
                    key={i}
                    label="Label 1"
                    selected={on === i}
                    onClick={() => setOn(i)}
                  />
                ))}
              </SidebarSubMenu>
            </div>
          </Example>
          <Example
            title="With main navigation"
            desc="The menu floats beside the item that opened it."
            center={false}
            code={`<SidebarMenuItem icon={UsersThree} label="Team" selected />

<SidebarSubMenu label="Team">
  <SidebarSubItem label="Members" selected />
  <SidebarSubItem label="Roles" />
</SidebarSubMenu>`}
          >
            <div className="dx-row" style={{ alignItems: 'flex-start', gap: 12 }}>
              <div style={{ width: 240 }}>
                <Sidebar label="Main navigation">
                  <SidebarItem icon={House} label="Home" />
                  <SidebarMenuItem icon={UsersThree} label="Team" selected />
                  <SidebarItem icon={Dashboard} label="Dashboard" />
                </Sidebar>
              </div>
              <div style={{ width: 200, marginTop: 64 }}>
                <SidebarSubMenu label="Team">
                  <SidebarSubItem label="Members" selected />
                  <SidebarSubItem label="Roles" />
                  <SidebarSubItem label="Invites" />
                </SidebarSubMenu>
              </div>
            </div>
          </Example>
          <Example
            title="Item: Default"
            desc="Plain text on the dark menu."
            center={false}
            code={`<SidebarSubItem label="Label 1" />`}
          >
            <div style={{ width: 240 }}>
              <SidebarSubMenu>
                <SidebarSubItem label="Label 1" />
              </SidebarSubMenu>
            </div>
          </Example>
          <Example
            title="Item: Hover"
            desc="A pointer over an item lightens it. Shown here without a pointer."
            center={false}
            code={`<SidebarSubItem label="Label 1" />`}
          >
            <div style={{ width: 240 }}>
              <SidebarSubMenu>
                <SidebarSubItem label="Label 1" data-state="hover" />
              </SidebarSubMenu>
            </div>
          </Example>
          <Example
            title="Item: Selected"
            desc="The current section has a white background."
            center={false}
            code={`<SidebarSubItem label="Label 1" selected />`}
          >
            <div style={{ width: 240 }}>
              <SidebarSubMenu>
                <SidebarSubItem label="Label 1" selected />
              </SidebarSubMenu>
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use sub navigation for the sections inside one main item, such as Members, Roles and Invites under Team."
          tips={[
            'Keep to three to six sections. Use Tabs when there are more.',
            'Open it from a main item that ends with three dots.',
            'Mark the current section as selected.',
          ]}
          doIt={{
            title: 'use short, distinct names.',
            node: <p style={{ margin: 0 }}>Members, Roles, Invites</p>,
          }}
          dont={{
            title: 'nest a second sub menu inside it.',
            node: <p style={{ margin: 0 }}>Team › Members › Admins</p>,
          }}
          related="Main navigation for the areas of the app, Tabs for views inside one page."
        />
      }
      api={
        <Api
          names="SidebarSubMenu, SidebarSubItem"
          tables={[
            {
              title: 'SidebarSubMenu props',
              props: [
                { name: 'label', type: 'string', desc: 'The accessible name of the group.' },
                { name: 'children', type: 'ReactNode', desc: 'The SidebarSubItem entries.' },
              ],
            },
            {
              title: 'SidebarSubItem props',
              props: [
                { name: 'label', type: 'string', desc: 'The text. Required.' },
                { name: 'selected', type: 'boolean', desc: 'Marks the current section.' },
                { name: 'onClick', type: '() => void', desc: 'Called when the item is pressed.' },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* -------------------------------------------------------------- Pagination */
const PG_SIZE = '[class*="Table-module__pageSize__"] > span:first-child';
const PG_PREV = '[class*="Table-module__pages__"] > button:first-child';
const PG_NEXT = '[class*="Table-module__pages__"] > button:last-child';
const PG_CURRENT = '[aria-current="page"]';
const PG_GAP = '[class*="Table-module__gap__"]';
/** Pagination with only the page buttons sits in the middle. With the picker it fills the width. */
const PgCentre = ({ children }: { children: ReactNode }) => (
  <div style={{ display: 'flex', justifyContent: 'center', width: '100%' }}>{children}</div>
);
export function PaginationPage() {
  const [p, setP] = useState(3);
  const [p2, setP2] = useState(1);
  const [size, setSize] = useState(10);
  return (
    <ComponentPage
      slug="components/pagination"
      meta={{
        names: 'Pagination',
        source: 'Table',
        kind: 'pagination',
        added: 'Pagination, with an optional rows-per-page picker.',
      }}
      anatomy={
        <Anatomy
          parts={[
            {
              label: 'Rows per page.',
              desc: 'Optional. Show, the picker and entries, on the left.',
              x: 12,
              y: 100,
              at: PG_SIZE,
              dir: 'down',
            },
            {
              label: 'Previous.',
              desc: 'Goes back one page. Off on the first page.',
              x: 40,
              y: 0,
              at: PG_PREV,
              dir: 'up',
            },
            {
              label: 'Page numbers.',
              desc: 'The current page is filled.',
              x: 60,
              y: 100,
              at: PG_CURRENT,
              dir: 'down',
            },
            {
              label: 'More pages.',
              desc: 'Three dots stand in for the pages left out.',
              x: 80,
              y: 0,
              at: PG_GAP,
              dir: 'up',
            },
            {
              label: 'Next.',
              desc: 'Goes forward one page. Off on the last page.',
              x: 95,
              y: 100,
              at: PG_NEXT,
              dir: 'down',
            },
          ]}
        >
          <Pagination
            page={3}
            pageCount={12}
            onPageChange={noop}
            pageSize={10}
            pageSizeOptions={[10, 25]}
            onPageSizeChange={noop}
          />
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Default"
            center={false}
            code={`const [page, setPage] = useState(3);

<Pagination page={page} pageCount={12} onPageChange={setPage} />`}
          >
            <PgCentre>
              <Pagination page={p} pageCount={12} onPageChange={setP} />
            </PgCentre>
          </Example>
          <Example
            title="Single page"
            desc="With one page, the numbers stay and Previous and Next are off."
            center={false}
            code={`<Pagination page={1} pageCount={1} onPageChange={setPage} />`}
          >
            <PgCentre>
              <Pagination page={1} pageCount={1} onPageChange={noop} />
            </PgCentre>
          </Example>
          <Example
            title="With rows per page"
            center={false}
            code={`<Pagination
  page={page}
  pageCount={8}
  onPageChange={setPage}
  pageSize={size}
  pageSizeOptions={[10, 25, 50]}
  onPageSizeChange={setSize}
/>`}
          >
            <div style={{ width: '100%' }}>
              <Pagination
                page={p2}
                pageCount={8}
                onPageChange={setP2}
                pageSize={size}
                pageSizeOptions={[10, 25, 50]}
                onPageSizeChange={setSize}
              />
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use pagination to split a long list or table into pages. Your app decides which rows belong to the page."
          tips={[
            'Show the current page and the total, so people know where they are.',
            'Offer a rows-per-page picker for tables people scan a lot.',
            'For short lists, show everything instead.',
          ]}
          doIt={{
            title: 'show the page and the total.',
            node: <Pagination page={2} pageCount={5} onPageChange={noop} />,
          }}
          dont={{
            title: 'paginate five items.',
            node: <Pagination page={1} pageCount={1} onPageChange={noop} />,
          }}
          related="Table, which has a place for pagination."
        />
      }
      api={
        <Api
          names="Pagination"
          tables={[
            {
              title: 'Pagination props',
              props: [
                {
                  name: 'page',
                  type: 'number',
                  desc: 'The current page, starting at 1.',
                },
                {
                  name: 'pageCount',
                  type: 'number',
                  desc: 'How many pages there are.',
                },
                {
                  name: 'onPageChange',
                  type: '(page: number) => void',
                  desc: 'Called when a page is chosen.',
                },
                {
                  name: 'pageSize',
                  type: 'number',
                  desc: 'The current rows per page.',
                },
                {
                  name: 'pageSizeOptions',
                  type: 'number[]',
                  desc: 'Choices for rows per page. With pageSize, shows the “Show entries” picker.',
                },
                {
                  name: 'onPageSizeChange',
                  type: '(size: number) => void',
                  desc: 'Called when rows per page changes.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ---------------------------------------------------------- AdvancedSearch */
export function AdvancedSearchPage() {
  const [c, setC] = useState('name');
  const [v, setV] = useState('');
  const cats = [
    { value: 'name', label: 'Name' },
    { value: 'email', label: 'Email' },
    { value: 'team', label: 'Team' },
  ];
  return (
    <ComponentPage
      slug="components/advanced-search"
      meta={{
        names: 'AdvancedSearch',
        source: 'AdvancedSearch',
        kind: 'advsearch',
        added: 'Advanced search, a search with a category picker.',
      }}
      anatomy={
        <Anatomy
          wide
          parts={[
            {
              label: 'Category picker.',
              desc: 'Chooses what to search in.',
              x: 12,
              y: 100,
              dir: 'down',
            },
            { label: 'Text box.', desc: 'Where people type.', x: 55, y: 0 },
            {
              label: 'Search button.',
              desc: 'Runs the search.',
              x: 93,
              y: 100,
              dir: 'down',
            },
          ]}
        >
          <AdvancedSearch
            categories={cats}
            category="name"
            onCategoryChange={noop}
            value=""
            onChange={noop}
          />
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Default"
            center={false}
            code={`<AdvancedSearch
  categories={categories}
  category={category}
  onCategoryChange={setCategory}
  value={query}
  onChange={setQuery}
  onSearch={(q, c) => run(q, c)}
/>`}
          >
            <div className="dx-stack">
              <AdvancedSearch
                categories={cats}
                category={c}
                onCategoryChange={setC}
                value={v}
                onChange={setV}
                onSearch={noop}
                placeholder="Search people"
              />
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use advanced search when people search a large set where the same word can mean different things, such as a name, an email or a team."
          tips={[
            'Start with the most common category selected.',
            'Keep category names short, one word each.',
            'For a simple search over one thing, use a Search field.',
          ]}
          doIt={{
            title: 'name each category with one word.',
            node: <p style={{ margin: 0 }}>Name · Email · Team</p>,
          }}
          dont={{
            title: 'add more than six categories.',
            node: <p style={{ margin: 0 }}>12 categories…</p>,
          }}
          related="Search field for a single, simple search."
        />
      }
      api={
        <Api
          names="AdvancedSearch"
          tables={[
            {
              title: 'AdvancedSearch props',
              props: [
                {
                  name: 'categories',
                  type: 'MenuItem[]',
                  desc: 'What people can search in. Each has a value and a label.',
                },
                {
                  name: 'category',
                  type: 'string',
                  desc: 'The chosen category’s value.',
                },
                {
                  name: 'onCategoryChange',
                  type: '(value: string) => void',
                  desc: 'Called when a category is chosen.',
                },
                { name: 'value', type: 'string', desc: 'The text in the box.' },
                {
                  name: 'onChange',
                  type: '(value: string) => void',
                  desc: 'Called as the text changes.',
                },
                {
                  name: 'onSearch',
                  type: '(value, category) => void',
                  desc: 'Called on Enter or when the button is clicked.',
                },
                { name: 'placeholder', type: 'string', desc: 'Hint text.' },
                {
                  name: 'label',
                  type: 'string',
                  def: "'Search'",
                  desc: 'The accessible name of the text box.',
                },
                {
                  name: 'disabled',
                  type: 'boolean',
                  def: 'false',
                  desc: 'Stops the search being used.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------- Table */
type Row = { id: string; name: string; role: string };
type Person = {
  id: string;
  name: string;
  email: string;
  role: string;
  phone: string;
  team: string;
  city: string;
  joined: string;
};
const TEAM: Person[] = [
  ['Daniel Hayes', 'Admin', 'Marketing'],
  ['Emily Carter', 'Editor', 'Design'],
  ['Ethan Park', 'Viewer', 'Sales'],
  ['Hana Mori', 'Admin', 'Product'],
].map(([name, role, team], i) => ({
  id: String(i + 1),
  name: name!,
  email: `${name!.split(' ')[0]!.toLowerCase()}.${name!.split(' ')[1]!.toLowerCase()}@example.com`,
  role: role!,
  phone: '+91 9876543210',
  team: team!,
  city: 'Bengaluru',
  joined: `1${i + 2}/03/2025`,
}));
const ROWS: Row[] = [
  { id: '1', name: 'Ada Lovelace', role: 'Engineer' },
  { id: '2', name: 'Grace Hopper', role: 'Designer' },
  { id: '3', name: 'Alan Turing', role: 'Researcher' },
];
const TB_CARD = '[class*="Table-module__card__"]';
const TB_TOOLBAR = '[class*="Table-module__toolbar__"]';
const TB_HEAD = 'thead tr';
const TB_ROW = 'tbody tr:nth-child(2)';
const TB_CELL = 'tbody tr:nth-child(3) td:nth-child(6)';
const TB_PAGING = '[class*="Table-module__pagination__"]';
export function TablePage() {
  const [sel, setSel] = useState<string[]>([]);
  const [selTeam, setSelTeam] = useState<string[]>(['1']);
  const [pg, setPg] = useState(1);
  const [q, setQ] = useState('');
  const [sort, setSort] = useState<{
    key: string;
    direction: 'asc' | 'desc';
  } | null>(null);
  const rows = [...ROWS].sort((a, b) => {
    if (!sort) return 0;
    const k = sort.key as 'name' | 'role';
    return (sort.direction === 'asc' ? 1 : -1) * a[k].localeCompare(b[k]);
  });
  const cols = [
    { key: 'name', header: 'Name', sortable: true, cell: (r: Row) => r.name },
    { key: 'role', header: 'Role', sortable: true, cell: (r: Row) => r.role },
  ];
  return (
    <ComponentPage
      slug="components/table"
      meta={{
        names: 'Table, TableToolbar, Pagination',
        source: 'Table',
        kind: 'table',
        added: 'Table, with sorting, selecting, a toolbar and pagination.',
      }}
      anatomy={
        <Anatomy
          parts={[
            {
              label: 'Toolbar.',
              desc: 'The result count on the left, and search, filters and actions on the right.',
              x: 50,
              y: 0,
              at: TB_TOOLBAR,
              dir: 'up',
            },
            {
              label: 'Header row.',
              desc: 'Column names. A checkbox selects every row, and sortable columns show arrows.',
              x: 0,
              y: 25,
              at: TB_HEAD,
              base: TB_CARD,
              dir: 'left',
            },
            {
              label: 'Row.',
              desc: 'One per item. Its actions show when you hover it.',
              x: 0,
              y: 50,
              at: TB_ROW,
              base: TB_CARD,
              dir: 'left',
            },
            {
              label: 'Cell.',
              desc: 'Holds text, a photo with text, a status badge or a date. The last cell holds the row actions.',
              x: 30,
              y: 50,
              at: TB_CELL,
              base: TB_CARD,
              dir: 'right',
            },
            {
              label: 'Pagination.',
              desc: 'Page buttons, and an optional rows-per-page picker.',
              x: 50,
              y: 100,
              at: TB_PAGING,
              dir: 'down',
            },
          ]}
        >
          <RealTable width={860} rows={4} hover={2} />
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Sort and select"
            desc="The table shows what you give it. Sorting stays in your app."
            center={false}
            code={`<Table
  columns={columns}
  rows={rows}
  getRowId={(r) => r.id}
  selectable
  selectedIds={selected}
  onSelectedChange={setSelected}
  sort={sort}
  onSortChange={setSort}
/>`}
          >
            <div className="dx-stack" style={{ width: '100%' }}>
              <RealTable
                toolbar={false}
                pagination={false}
                sortable
                rows={4}
                selectedIds={sel}
                onSelectedChange={setSel}
              />
            </div>
          </Example>
          <Example
            title="A full table"
            desc="Toolbar on top, table in the middle, pagination underneath. Each row can hold a photo, text, a status and a date."
            center={false}
            code={`<Table
  toolbar={<TableToolbar resultsText="24 results available">…</TableToolbar>}
  pagination={<Pagination page={1} pageCount={6} onPageChange={setPage} />}
  columns={columns}
  rows={rows}
  getRowId={(r) => r.id}
  selectable
/>`}
          >
            <div className="dx-stack" style={{ width: '100%' }}>
              <RealTable />
            </div>
          </Example>
          <Example
            title="Pictures in a cell"
            desc="A placeholder when there is no picture, one thumbnail, or a stack with a count."
            center={false}
            code={`<TableImage />
<TableImage images={['/one.jpg']} alt="Daniel Hayes" />
<TableImage images={['/one.jpg', '/two.jpg', '/three.jpg']} alt="Team" />`}
          >
            <TableImageBlock />
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a table to compare many items across the same fields, such as people, orders or files."
          tips={[
            'Put the most important column first and keep headers short.',
            'Right-align numbers so digits line up.',
            'Add sorting only to columns where order helps.',
          ]}
          doIt={{
            title: 'show the same kind of data in each column.',
            node: <p style={{ margin: 0 }}>Name · Role · Status</p>,
          }}
          dont={{
            title: 'use a table just for layout.',
            node: <p style={{ margin: 0 }}>A table of page sections</p>,
          }}
          related="Pagination for long lists, Checkbox for selecting."
        />
      }
      api={
        <Api
          names="Table, TableToolbar, Pagination"
          tables={[
            {
              title: 'Table props',
              props: [
                {
                  name: 'columns',
                  type: 'TableColumn<T>[]',
                  desc: 'Each has a key, a header and a cell function. Add sortable and width if needed.',
                },
                { name: 'rows', type: 'T[]', desc: 'The data to show.' },
                {
                  name: 'getRowId',
                  type: '(row: T) => string',
                  desc: 'A unique, stable id for each row.',
                },
                {
                  name: 'heading',
                  type: 'string',
                  desc: 'The title at the top of the card.',
                },
                {
                  name: 'toolbar',
                  type: 'ReactNode',
                  desc: 'Put a TableToolbar here.',
                },
                {
                  name: 'pagination',
                  type: 'ReactNode',
                  desc: 'Put a Pagination here.',
                },
                {
                  name: 'selectable',
                  type: 'boolean',
                  desc: 'Adds a checkbox column.',
                },
                {
                  name: 'selectedIds',
                  type: 'string[]',
                  desc: 'The ids of the selected rows.',
                },
                {
                  name: 'onSelectedChange',
                  type: '(ids: string[]) => void',
                  desc: 'Called when the selection changes.',
                },
                {
                  name: 'sort',
                  type: 'TableSort | null',
                  desc: 'The current sort, with a key and a direction.',
                },
                {
                  name: 'onSortChange',
                  type: '(sort) => void',
                  desc: 'Called when a sortable header is clicked: ascending, descending, then none.',
                },
                {
                  name: 'highlightedIds',
                  type: 'string[]',
                  desc: 'Rows to tint, for example new ones.',
                },
                {
                  name: 'maxHeight',
                  type: 'number',
                  desc: 'Makes the rows scroll inside the card past this height.',
                },
                {
                  name: 'emptyMessage',
                  type: 'ReactNode',
                  def: "'No results'",
                  desc: 'Shown when there are no rows.',
                },
              ],
            },
            {
              title: 'TableToolbar props',
              props: [
                {
                  name: 'resultsText',
                  type: 'ReactNode',
                  desc: 'Text on the left when nothing is selected, for example “24 results”.',
                },
                {
                  name: 'selectedCount',
                  type: 'number',
                  desc: 'How many rows are selected. Above 0, the bar shows this count.',
                },
                {
                  name: 'selectedActions',
                  type: 'ReactNode',
                  desc: 'Buttons for the selected rows.',
                },
                {
                  name: 'children',
                  type: 'ReactNode',
                  desc: 'Tools on the right, such as a search field.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}
