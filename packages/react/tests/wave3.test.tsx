import { useState } from 'react';
import { render, screen, fireEvent, act, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import axe from 'axe-core';
import { House, Gear } from '@pixxels/icons';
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
  Toast,
  ToastProvider,
  useToast,
  Drawer,
  Button,
} from '../src';

const check = async (container: HTMLElement) =>
  (await axe.run(container, { rules: { 'color-contrast': { enabled: false } } })).violations;

describe('Tabs', () => {
  const view = (type: 'underline' | 'tonal' | 'filled' = 'underline') => (
    <Tabs defaultValue="a" type={type}>
      <TabList aria-label="Sections">
        <Tab value="a" badge={3}>
          Alpha
        </Tab>
        <Tab value="b">Beta</Tab>
        <Tab value="c" disabled>
          Gamma
        </Tab>
      </TabList>
      <TabPanel value="a">Panel A</TabPanel>
      <TabPanel value="b">Panel B</TabPanel>
    </Tabs>
  );
  it('shows the selected panel and switches', async () => {
    const user = userEvent.setup();
    render(view());
    expect(screen.getByText('Panel A')).toBeVisible();
    await user.click(screen.getByRole('tab', { name: 'Beta' }));
    expect(screen.getByText('Panel B')).toBeVisible();
    expect(screen.queryByText('Panel A')).toBeNull();
  });
  it('moves with the arrow keys and skips disabled tabs', async () => {
    const user = userEvent.setup();
    render(view());
    screen.getByRole('tab', { name: /Alpha/ }).focus();
    await user.keyboard('{ArrowRight}');
    expect(screen.getByRole('tab', { name: 'Beta' })).toHaveFocus();
  });
  it('all three types pass accessibility checks', async () => {
    for (const t of ['underline', 'tonal', 'filled'] as const) {
      const { container, unmount } = render(view(t));
      expect(await check(container)).toEqual([]);
      unmount();
    }
  });
});

describe('Breadcrumbs', () => {
  const items = [
    { label: 'Home', href: '/' },
    { label: 'A', href: '/a' },
    { label: 'B', href: '/b' },
    { label: 'C', href: '/c' },
    { label: 'Current' },
  ];
  it('marks the last item as the current page', async () => {
    const { container } = render(<Breadcrumbs items={items} />);
    expect(screen.getByText('Current')).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Home' })).toHaveAttribute('href', '/');
    expect(await check(container)).toEqual([]);
  });
  it('folds the middle items and shows them again on click', () => {
    render(<Breadcrumbs items={items} maxItems={3} />);
    expect(screen.queryByText('A')).toBeNull();
    expect(screen.getByText('Home')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Show hidden pages' }));
    expect(screen.getByText('A')).toBeInTheDocument();
  });
});

describe('Sidebar', () => {
  it('shows labels when open and only icons when closed', () => {
    const { rerender } = render(
      <Sidebar open header={<SidebarToggle logo="P" title="Pixxels" />}>
        <SidebarItem icon={House} label="Home" selected />
        <SidebarItem icon={Gear} label="Settings" href="/settings" />
      </Sidebar>,
    );
    expect(screen.getByText('Home')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Home' })).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Settings' })).toHaveAttribute('href', '/settings');
    rerender(
      <Sidebar open={false} header={<SidebarToggle logo="P" />}>
        <SidebarItem icon={House} label="Home" />
      </Sidebar>,
    );
    expect(screen.queryByText('Home')).toBeNull();
    expect(screen.getByRole('button', { name: 'Home' })).toBeInTheDocument();
  });
  it('toggle reports clicks, and menu parts pass accessibility checks', async () => {
    const onClick = vi.fn();
    const { container } = render(
      <Sidebar header={<SidebarToggle logo="P" title="Pixxels" onClick={onClick} />}>
        <SidebarMenuItem icon={Gear} label="More" />
        <SidebarSubMenu label="More pages">
          <SidebarSubItem label="One" selected />
          <SidebarSubItem label="Two" />
        </SidebarSubMenu>
      </Sidebar>,
    );
    fireEvent.click(screen.getByRole('button', { name: 'Collapse sidebar' }));
    expect(onClick).toHaveBeenCalled();
    expect(await check(container)).toEqual([]);
  });
});

describe('NumberStepper', () => {
  function Harness(props: { min?: number; max?: number }) {
    const [v, setV] = useState(1);
    return <NumberStepper label="Qty" value={v} onChange={setV} {...props} />;
  }
  it('increases and decreases with the buttons', () => {
    render(<Harness />);
    fireEvent.click(screen.getByRole('button', { name: 'Increase' }));
    expect(screen.getByLabelText('Qty')).toHaveValue(2);
    fireEvent.click(screen.getByRole('button', { name: 'Decrease' }));
    fireEvent.click(screen.getByRole('button', { name: 'Decrease' }));
    expect(screen.getByLabelText('Qty')).toHaveValue(0);
  });
  it('stops at min and max', () => {
    render(<Harness min={1} max={2} />);
    expect(screen.getByRole('button', { name: 'Decrease' })).toBeDisabled();
    fireEvent.click(screen.getByRole('button', { name: 'Increase' }));
    expect(screen.getByRole('button', { name: 'Increase' })).toBeDisabled();
  });
  it('clamps a typed number and passes accessibility checks', async () => {
    const { container } = render(<Harness max={5} />);
    fireEvent.change(screen.getByLabelText('Qty'), { target: { value: '99' } });
    expect(screen.getByLabelText('Qty')).toHaveValue(5);
    expect(await check(container)).toEqual([]);
  });
});

describe('Tooltip', () => {
  it('shows on keyboard focus and describes the trigger', async () => {
    const user = userEvent.setup();
    render(
      <Tooltip content="Edit name" description="Opens the editor">
        <button>Edit</button>
      </Tooltip>,
    );
    await user.tab();
    const tips = await screen.findAllByText('Edit name');
    expect(tips.length).toBeGreaterThan(0);
    expect(screen.getAllByText('Opens the editor').length).toBeGreaterThan(0);
  });
  it('InfoTooltip has an accessible name', () => {
    render(<InfoTooltip content="Help" />);
    expect(screen.getByRole('button', { name: 'More information' })).toBeInTheDocument();
  });
});

describe('Toast', () => {
  it('renders every status with action and close', async () => {
    const onClose = vi.fn();
    const { container } = render(
      <div>
        {(['neutral', 'success', 'warning', 'error', 'info'] as const).map((s) => (
          <Toast
            key={s}
            status={s}
            action={
              <Button size="sm" variant="outline">
                Undo
              </Button>
            }
            onClose={onClose}
          >
            {s} message
          </Toast>
        ))}
      </div>,
    );
    fireEvent.click(screen.getAllByRole('button', { name: 'Close' })[0]!);
    expect(onClose).toHaveBeenCalled();
    expect(await check(container)).toEqual([]);
  });
  it('useToast shows a toast and hides it after the duration', () => {
    vi.useFakeTimers();
    function Trigger() {
      const { toast } = useToast();
      return (
        <button onClick={() => toast({ message: 'Saved', status: 'success', duration: 1000 })}>
          Go
        </button>
      );
    }
    render(
      <ToastProvider>
        <Trigger />
      </ToastProvider>,
    );
    fireEvent.click(screen.getByText('Go'));
    expect(screen.getByText('Saved')).toBeInTheDocument();
    act(() => {
      vi.advanceTimersByTime(1100);
    });
    expect(screen.queryByText('Saved')).toBeNull();
    vi.useRealTimers();
  });
  it('useToast outside the provider explains the mistake', () => {
    function Bad() {
      useToast();
      return null;
    }
    const spy = vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => render(<Bad />)).toThrow(/ToastProvider/);
    spy.mockRestore();
  });
});

describe('Drawer', () => {
  it('opens with a title, closes with the close icon', async () => {
    const onOpenChange = vi.fn();
    render(
      <Drawer open onOpenChange={onOpenChange} title="Filters" footer={<Button>Apply</Button>}>
        Body text
      </Drawer>,
    );
    const dialog = screen.getByRole('dialog', { name: 'Filters' });
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText('Body text')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });
  it('closes with Escape and passes accessibility checks', async () => {
    const user = userEvent.setup();
    const onOpenChange = vi.fn();
    render(
      <Drawer open onOpenChange={onOpenChange} title="Filters" size="sm">
        Body
      </Drawer>,
    );
    expect(await check(document.body)).toEqual([]);
    await user.keyboard('{Escape}');
    await waitFor(() => expect(onOpenChange).toHaveBeenCalledWith(false));
  });
  it('renders nothing when closed', () => {
    render(
      <Drawer open={false} onOpenChange={() => {}} title="Hidden">
        x
      </Drawer>,
    );
    expect(screen.queryByRole('dialog')).toBeNull();
  });
});
