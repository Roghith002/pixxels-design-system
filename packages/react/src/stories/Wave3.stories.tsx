import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';
import { House, ChartBar, Users, Gear, Pencil } from '@pixxels/icons';
import {
  Tabs,
  TabList,
  Tab,
  TabPanel,
  Breadcrumbs,
  Sidebar,
  SidebarToggle,
  SidebarItem,
  SidebarMenuItem,
  SidebarSubMenu,
  SidebarSubItem,
  NumberStepper,
  Tooltip,
  InfoTooltip,
  IconButton,
  Toast,
  ToastProvider,
  useToast,
  Drawer,
  Button,
  TextField,
} from '..';

const col = { display: 'grid', gap: 32 } as const;
const row = { display: 'flex', gap: 24, alignItems: 'center', flexWrap: 'wrap' } as const;

const meta: Meta = {
  title: 'Components/Navigation and overlays',
  parameters: { layout: 'padded' },
};
export default meta;
type S = StoryObj;

export const TabsStory: S = {
  name: 'Tabs',
  render: () => (
    <div style={{ ...col, width: 640 }}>
      {(['underline', 'tonal', 'filled'] as const).map((t) => (
        <Tabs key={t} type={t} defaultValue="a">
          <TabList aria-label={t}>
            <Tab value="a" badge={10}>
              Overview
            </Tab>
            <Tab value="b">Activity</Tab>
            <Tab value="c">Settings</Tab>
            <Tab value="d" disabled>
              Disabled
            </Tab>
          </TabList>
          <TabPanel value="a">
            <p style={{ padding: 16 }}>Overview content ({t})</p>
          </TabPanel>
          <TabPanel value="b">
            <p style={{ padding: 16 }}>Activity content</p>
          </TabPanel>
          <TabPanel value="c">
            <p style={{ padding: 16 }}>Settings content</p>
          </TabPanel>
        </Tabs>
      ))}
      <Tabs size="sm" expand defaultValue="a">
        <TabList aria-label="small and expanded">
          <Tab value="a">One</Tab>
          <Tab value="b">Two</Tab>
          <Tab value="c">Three</Tab>
        </TabList>
      </Tabs>
    </div>
  ),
};

export const BreadcrumbsStory: S = {
  name: 'Breadcrumbs',
  render: () => {
    const items = [
      { label: 'Home', href: '#' },
      { label: 'Library', href: '#' },
      { label: 'Data', href: '#' },
      { label: 'Reports', href: '#' },
      { label: 'Annual report' },
    ];
    return (
      <div style={col}>
        <Breadcrumbs items={items} size="lg" />
        <Breadcrumbs items={items} />
        <Breadcrumbs items={items} maxItems={3} />
      </div>
    );
  },
};

export const SidebarStory: S = {
  name: 'Sidebar',
  parameters: { layout: 'fullscreen' },
  render: () => {
    const [open, setOpen] = useState(true);
    const [page, setPage] = useState('home');
    return (
      <div style={{ height: 520, display: 'flex' }}>
        <Sidebar
          open={open}
          header={<SidebarToggle logo="P" title="Pixxels" onClick={() => setOpen(!open)} />}
        >
          <SidebarItem
            icon={House}
            label="Home"
            selected={page === 'home'}
            onClick={() => setPage('home')}
          />
          <SidebarItem
            icon={ChartBar}
            label="Reports"
            selected={page === 'reports'}
            onClick={() => setPage('reports')}
          />
          <SidebarItem
            icon={Users}
            label="Team"
            selected={page === 'team'}
            onClick={() => setPage('team')}
          />
          <SidebarMenuItem icon={Gear} label="Settings" />
          {open && (
            <SidebarSubMenu label="Settings pages">
              <SidebarSubItem label="Profile" selected />
              <SidebarSubItem label="Billing" />
            </SidebarSubMenu>
          )}
        </Sidebar>
        <div style={{ padding: 24 }}>Page: {page}</div>
      </div>
    );
  },
};

export const Steppers: S = {
  name: 'Number stepper',
  render: () => {
    const [a, setA] = useState(1);
    const [b, setB] = useState(3);
    return (
      <div style={row}>
        <NumberStepper label="Quantity" required value={a} onChange={setA} min={0} max={10} />
        <NumberStepper label="With text" value={b} onChange={setB} supportingText="Sub text" />
        <NumberStepper
          label="Error"
          error
          value={0}
          onChange={() => {}}
          supportingText="Must be at least 1"
        />
        <NumberStepper label="Disabled" disabled value={1} onChange={() => {}} />
      </div>
    );
  },
};

export const Tooltips: S = {
  render: () => (
    <div style={{ ...row, padding: '80px 120px', gap: 48 }}>
      {(['top', 'bottom', 'left', 'right'] as const).map((side) => (
        <Tooltip key={side} content="This is a tooltip" side={side}>
          <Button variant="outline" size="sm">
            {side}
          </Button>
        </Tooltip>
      ))}
      <Tooltip
        content="This is a tooltip"
        description="Tooltips are used to describe or identify an element."
        side="top"
        align="start"
        open
      >
        <Button variant="tonal" size="sm">
          With description (open)
        </Button>
      </Tooltip>
      <Tooltip content="Edit">
        <IconButton icon={Pencil} label="Edit" variant="tonal" size="sm" />
      </Tooltip>
      <span style={row}>
        Label <InfoTooltip content="More about this field" />
      </span>
    </div>
  ),
};

export const Toasts: S = {
  render: () => {
    function Buttons() {
      const { toast } = useToast();
      return (
        <div style={row}>
          {(['success', 'warning', 'error', 'info', 'neutral'] as const).map((s) => (
            <Button
              key={s}
              variant="outline"
              onClick={() =>
                toast({
                  status: s,
                  message: `This is a ${s} toast`,
                  action: (
                    <Button size="sm" variant="outline">
                      Undo
                    </Button>
                  ),
                })
              }
            >
              {s}
            </Button>
          ))}
        </div>
      );
    }
    return (
      <ToastProvider>
        <div style={{ ...col, width: 640 }}>
          <Buttons />
          {(['success', 'warning', 'error', 'info', 'neutral'] as const).map((s) => (
            <Toast
              key={s}
              status={s}
              onClose={() => {}}
              action={
                <Button size="sm" variant="outline">
                  Label
                </Button>
              }
            >
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
            </Toast>
          ))}
        </div>
      </ToastProvider>
    );
  },
};

export const Drawers: S = {
  render: () => {
    const [size, setSize] = useState<'lg' | 'sm' | null>(null);
    return (
      <>
        <div style={row}>
          <Button onClick={() => setSize('lg')}>Open large drawer</Button>
          <Button variant="outline" onClick={() => setSize('sm')}>
            Open small drawer
          </Button>
        </div>
        <Drawer
          open={size !== null}
          onOpenChange={(o) => !o && setSize(null)}
          title="Heading"
          size={size ?? 'lg'}
          footer={
            <>
              <Button variant="outline" onClick={() => setSize(null)}>
                Cancel
              </Button>
              <Button onClick={() => setSize(null)}>Save</Button>
            </>
          }
        >
          <TextField label="Name" placeholder="Placeholder" />
          <TextField label="Email" placeholder="Placeholder" />
        </Drawer>
      </>
    );
  },
};
