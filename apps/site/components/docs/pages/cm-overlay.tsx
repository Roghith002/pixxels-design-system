'use client';
import { useState } from 'react';
import { Anatomy, Example } from '../parts';
import { Button, CarouselBanner, Drawer, InfoTooltip, Toast, Tooltip } from '../../ui';
import { ComponentPage } from './components';
import { Api, DocUsage } from './cm-shared';

const noop = () => {};
const slide = (n: number, c: string) => (
  <div
    key={n}
    style={{
      display: 'grid',
      placeItems: 'center',
      height: 160,
      background: `var(--px-color-${c})`,
      color: 'var(--px-color-white)',
      fontSize: 22,
      fontWeight: 700,
    }}
  >
    Banner {n}
  </div>
);
const SLIDES = [slide(1, 'primary-500'), slide(2, 'info-500'), slide(3, 'success-500')];

/* ---------------------------------------------------------- CarouselBanner */
export function CarouselPage() {
  return (
    <ComponentPage
      slug="components/carousel-banner"
      meta={{
        names: 'CarouselBanner',
        source: 'CarouselBanner',
        kind: 'carousel',
        added: 'Carousel banner, with position bars and a pause button.',
      }}
      anatomy={
        <Anatomy
          wide
          parts={[
            {
              label: 'Banner.',
              desc: 'One item at a time. Usually an image.',
              x: 50,
              y: 0,
            },
            {
              label: 'Position bars.',
              desc: 'Show where you are. Each one jumps to a banner.',
              x: 45,
              y: 100,
              dir: 'down',
            },
            {
              label: 'Pause button.',
              desc: 'Stops the banners changing by themselves.',
              x: 93,
              y: 100,
              dir: 'down',
            },
          ]}
        >
          <CarouselBanner slides={SLIDES} autoPlay={false} label="Anatomy" />
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Default"
            desc="Auto play is off here so the page stays still. Turn it on with autoPlay."
            center={false}
            code={`<CarouselBanner
  label="Product news"
  slides={[
    <img key="1" src="/one.png" alt="New dashboard" />,
    <img key="2" src="/two.png" alt="Faster search" />,
  ]}
/>`}
          >
            <div className="dx-stack">
              <CarouselBanner slides={SLIDES} autoPlay={false} label="Product news" />
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a carousel banner for a small set of promotional or news items, where space is tight and every item is optional."
          tips={[
            'Keep to three to five banners.',
            'Never put something people must see in a carousel. Not everyone will look at every banner.',
            'Keep the pause button if banners change by themselves.',
          ]}
          doIt={{
            title: 'keep important content on the page itself.',
            node: <p style={{ margin: 0 }}>News, in a carousel</p>,
          }}
          dont={{
            title: 'hide required steps in a carousel.',
            node: <p style={{ margin: 0 }}>“Accept terms” on banner 4</p>,
          }}
          a11y={[
            'Auto play stops while the pointer or keyboard focus is on the carousel.',
            'The pause button lets people stop automatic changes. Only hide it when banners do not change by themselves.',
            <>
              Name the carousel with <code>label</code>, and give every image a clear alt text.
            </>,
          ]}
        />
      }
      api={
        <Api
          names="CarouselBanner"
          tables={[
            {
              title: 'CarouselBanner props',
              props: [
                {
                  name: 'slides',
                  type: 'ReactNode[]',
                  desc: 'One item per banner. Usually an image.',
                },
                {
                  name: 'index',
                  type: 'number',
                  desc: 'The banner shown, when you control it yourself.',
                },
                {
                  name: 'defaultIndex',
                  type: 'number',
                  def: '0',
                  desc: 'The first banner, when the component controls itself.',
                },
                {
                  name: 'onIndexChange',
                  type: '(index: number) => void',
                  desc: 'Called when the banner changes.',
                },
                {
                  name: 'autoPlay',
                  type: 'boolean',
                  def: 'true',
                  desc: 'Changes banners by itself. Stops while the pointer or focus is on it.',
                },
                {
                  name: 'interval',
                  type: 'number',
                  def: '5000',
                  desc: 'Milliseconds between banners.',
                },
                {
                  name: 'hidePauseButton',
                  type: 'boolean',
                  def: 'false',
                  desc: 'Hides the pause button. Only if banners do not change by themselves.',
                },
                {
                  name: 'label',
                  type: 'string',
                  def: "'Banners'",
                  desc: 'The accessible name of the carousel.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------- Toast */
export function ToastPage() {
  return (
    <ComponentPage
      slug="components/toast"
      meta={{
        names: 'Toast, ToastProvider, useToast',
        source: 'Toast',
        kind: 'toast',
        added: 'Toast, ToastProvider and useToast.',
      }}
      anatomy={
        <Anatomy
          wide
          parts={[
            { label: 'Icon.', desc: 'Repeats the status.', x: 6, y: 0 },
            {
              label: 'Message.',
              desc: 'One short sentence.',
              x: 30,
              y: 100,
              dir: 'down',
            },
            { label: 'Action.', desc: 'Optional, such as Undo.', x: 75, y: 0 },
            {
              label: 'Close.',
              desc: 'Optional. Hides the toast.',
              x: 94,
              y: 100,
              dir: 'down',
            },
          ]}
        >
          <Toast
            status="success"
            action={
              <Button size="sm" variant="text">
                Undo
              </Button>
            }
            onClose={noop}
          >
            Changes saved
          </Toast>
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Status"
            center={false}
            code={`<Toast status="success">Changes saved</Toast>
<Toast status="error">Could not save</Toast>`}
          >
            <div className="dx-stack">
              <Toast status="success">Changes saved</Toast>
              <Toast status="error">Could not save</Toast>
              <Toast status="info" onClose={noop}>
                New version available
              </Toast>
            </div>
          </Example>
          <Example
            title="Show a toast from your code"
            desc="Put ToastProvider once near the top of your app. Then call toast() anywhere inside it."
            code={`// once, near the top of your app
<ToastProvider position="top">
  <App />
</ToastProvider>

// anywhere inside
const { toast } = useToast();
toast({ status: 'success', message: 'Changes saved' });`}
          >
            <p style={{ margin: 0 }}>
              The toast appears at the top of the screen and hides after 5 seconds.
            </p>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a toast to tell people that something small has happened, such as “Changes saved”, without stopping what they are doing."
          tips={[
            'Keep the message to one short sentence.',
            'Use an action such as Undo for things people may want to reverse.',
            'For a problem people must fix, use an Alert that stays on the page.',
          ]}
          doIt={{
            title: 'confirm quick, low-risk actions.',
            node: <Toast status="success">Changes saved</Toast>,
          }}
          dont={{
            title: 'use a toast for an error people must act on.',
            node: <Toast status="error">Payment failed. Update your card.</Toast>,
          }}
          a11y={[
            'Toasts are announced politely by screen readers, so they do not interrupt.',
            'A toast that hides by itself can be missed. Do not put the only copy of important information in one.',
            'Set duration to 0 to keep a toast until it is closed.',
          ]}
          related="Alert for messages that stay on the page."
        />
      }
      api={
        <Api
          names="Toast, ToastProvider, useToast"
          tables={[
            {
              title: 'Toast props',
              props: [
                {
                  name: 'status',
                  type: "'neutral' | 'success' | 'warning' | 'error' | 'info'",
                  desc: 'The colour and icon.',
                },
                { name: 'children', type: 'ReactNode', desc: 'The message.' },
                {
                  name: 'action',
                  type: 'ReactNode',
                  desc: 'A button on the right, for example Undo.',
                },
                {
                  name: 'onClose',
                  type: 'function',
                  desc: 'Shows a close icon and calls this when it is clicked.',
                },
                {
                  name: 'closeLabel',
                  type: 'string',
                  desc: 'The accessible name of the close icon.',
                },
              ],
            },
            {
              title: 'ToastProvider props',
              props: [
                {
                  name: 'position',
                  type: "'top' | 'bottom'",
                  def: "'top'",
                  desc: 'Where toasts appear.',
                },
              ],
            },
            {
              title: 'toast() options',
              props: [
                {
                  name: 'message',
                  type: 'ReactNode',
                  desc: 'The text. Required.',
                },
                {
                  name: 'status',
                  type: 'ToastStatus',
                  desc: 'The colour and icon.',
                },
                {
                  name: 'action',
                  type: 'ReactNode',
                  desc: 'A button on the right.',
                },
                {
                  name: 'duration',
                  type: 'number',
                  def: '5000',
                  desc: 'Milliseconds before it hides. Use 0 to keep it until closed.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ----------------------------------------------------------------- Tooltip */
export function TooltipPage() {
  return (
    <ComponentPage
      slug="components/tooltip"
      meta={{
        names: 'Tooltip, InfoTooltip',
        source: 'Tooltip',
        kind: 'tooltip',
        added: 'Tooltip and InfoTooltip, on any side, with an optional description.',
      }}
      anatomy={
        <Anatomy
          parts={[
            { label: 'Text.', desc: 'A few words.', x: 30, y: 20 },
            {
              label: 'Description.',
              desc: 'Optional smaller second paragraph.',
              x: 72,
              y: 50,
              dir: 'down',
            },
          ]}
        >
          <div style={{ padding: '70px 120px 10px' }}>
            <Tooltip content="Copy the link" description="Anyone with the link can view." open>
              <Button variant="outline">Share</Button>
            </Tooltip>
          </div>
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="On hover and focus"
            desc="Hover or tab to the button."
            code={`<Tooltip content="Copy the link">
  <Button variant="outline">Share</Button>
</Tooltip>`}
          >
            <Tooltip content="Copy the link">
              <Button variant="outline">Share</Button>
            </Tooltip>
          </Example>
          <Example title="Info icon" code={`<InfoTooltip content="Used to sign you in." />`}>
            <div className="dx-row">
              <span>Email</span>
              <InfoTooltip content="Used to sign you in." />
            </div>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a tooltip to add a short hint to an element, such as naming an icon button or explaining a term."
          tips={[
            'Keep the text to a few words.',
            'Never put something people must know in a tooltip. Touch users cannot hover.',
            'Use the description for one extra sentence, no more.',
          ]}
          doIt={{
            title: 'name an icon-only control.',
            node: (
              <Button variant="outline" size="sm">
                Share
              </Button>
            ),
          }}
          dont={{
            title: 'hide required instructions in a tooltip.',
            node: <p style={{ margin: 0 }}>Hover to see the rules</p>,
          }}
          a11y={[
            'The tooltip shows on keyboard focus as well as hover, and Escape hides it.',
            'The trigger must accept a ref and be reachable by keyboard, like a button or a link.',
            'The text is connected to the trigger as its description.',
          ]}
        />
      }
      api={
        <Api
          names="Tooltip, InfoTooltip"
          tables={[
            {
              title: 'Tooltip props',
              props: [
                { name: 'content', type: 'ReactNode', desc: 'The short text.' },
                {
                  name: 'description',
                  type: 'ReactNode',
                  desc: 'A smaller second paragraph.',
                },
                {
                  name: 'side',
                  type: "'top' | 'bottom' | 'left' | 'right'",
                  def: "'top'",
                  desc: 'Which side of the trigger it appears on.',
                },
                {
                  name: 'align',
                  type: "'start' | 'center' | 'end'",
                  def: "'center'",
                  desc: 'Where along that side.',
                },
                {
                  name: 'hideArrow',
                  type: 'boolean',
                  desc: 'Hides the little arrow.',
                },
                {
                  name: 'delay',
                  type: 'number',
                  def: '200',
                  desc: 'Milliseconds before it shows on hover.',
                },
                {
                  name: 'open',
                  type: 'boolean',
                  desc: 'Controls the open state yourself.',
                },
                {
                  name: 'children',
                  type: 'ReactElement',
                  desc: 'The trigger. It must accept a ref.',
                },
              ],
            },
            {
              title: 'InfoTooltip props',
              props: [
                {
                  name: 'label',
                  type: 'string',
                  def: "'More information'",
                  desc: 'The accessible name of the info icon. All Tooltip props except children also work.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}

/* ------------------------------------------------------------------ Drawer */
export function DrawerPage() {
  const [open, setOpen] = useState(false);
  return (
    <ComponentPage
      slug="components/drawer"
      meta={{
        names: 'Drawer',
        source: 'Drawer',
        kind: 'drawer',
        added: 'Drawer, in two widths, with a footer for actions.',
      }}
      anatomy={
        <Anatomy
          wide
          parts={[
            {
              label: 'Dark area.',
              desc: 'Covers the page. Clicking it closes the drawer.',
              x: 12,
              y: 50,
              dir: 'down',
            },
            {
              label: 'Heading and close.',
              desc: 'The title, and an icon to close.',
              x: 70,
              y: 8,
              dir: 'down',
            },
            {
              label: 'Content.',
              desc: 'Scrolls if it is long.',
              x: 70,
              y: 45,
              dir: 'down',
            },
            {
              label: 'Footer.',
              desc: 'Buttons such as Cancel and Save.',
              x: 70,
              y: 90,
              dir: 'up',
            },
          ]}
        >
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 2fr',
              height: 200,
              border: '1px solid var(--px-color-neutral-400)',
            }}
          >
            <div style={{ background: 'var(--px-color-scrim)' }} />
            <div
              style={{
                background: 'var(--px-color-white)',
                padding: 12,
                display: 'grid',
                gridTemplateRows: 'auto 1fr auto',
              }}
            >
              <b>Edit profile</b>
              <span style={{ color: 'var(--px-color-neutral-700)' }}>Content</span>
              <span style={{ justifySelf: 'end' }}>Cancel · Save</span>
            </div>
          </div>
        </Anatomy>
      }
      examples={
        <>
          <Example
            title="Default"
            desc="It slides in from the right. Press Escape or click the dark area to close."
            code={`const [open, setOpen] = useState(false);

<Button onClick={() => setOpen(true)}>Edit profile</Button>
<Drawer
  open={open}
  onOpenChange={setOpen}
  title="Edit profile"
  size="sm"
  footer={<Button onClick={() => setOpen(false)}>Save</Button>}
>
  …
</Drawer>`}
          >
            <Button onClick={() => setOpen(true)}>Edit profile</Button>
            <Drawer
              open={open}
              onOpenChange={setOpen}
              title="Edit profile"
              size="sm"
              footer={
                <>
                  <Button variant="outline" onClick={() => setOpen(false)}>
                    Cancel
                  </Button>
                  <Button onClick={() => setOpen(false)}>Save</Button>
                </>
              }
            >
              <p>Drawer content goes here.</p>
            </Drawer>
          </Example>
        </>
      }
      usage={
        <DocUsage
          when="Use a drawer for a task or details that belong to the page behind it, such as editing an item, without leaving the page."
          tips={[
            'Use the narrow size for short forms and the wide size for tables or long content.',
            'Put the main action in the footer, so it is always in view.',
            'For a short question that needs an answer, a dialog is better.',
          ]}
          doIt={{
            title: 'keep the main action in the footer.',
            node: <Button>Save</Button>,
          }}
          dont={{
            title: 'open a drawer from inside another drawer.',
            node: <p style={{ margin: 0 }}>Drawer in a drawer</p>,
          }}
          a11y={[
            'Keyboard focus is kept inside the drawer while it is open, and returns to the button that opened it.',
            'Escape and a click on the dark area close it.',
            'The title is the drawer’s accessible name.',
          ]}
        />
      }
      api={
        <Api
          names="Drawer"
          tables={[
            {
              title: 'Drawer props',
              props: [
                {
                  name: 'open',
                  type: 'boolean',
                  desc: 'Whether the drawer is shown.',
                },
                {
                  name: 'onOpenChange',
                  type: '(open: boolean) => void',
                  desc: 'Called when it should open or close.',
                },
                {
                  name: 'title',
                  type: 'string',
                  desc: 'The heading. Also the accessible name.',
                },
                {
                  name: 'size',
                  type: "'lg' | 'sm'",
                  def: "'lg'",
                  desc: 'lg is 600px wide, sm is 400px.',
                },
                {
                  name: 'footer',
                  type: 'ReactNode',
                  desc: 'Buttons at the bottom.',
                },
                {
                  name: 'closeLabel',
                  type: 'string',
                  def: "'Close'",
                  desc: 'The accessible name of the close icon.',
                },
              ],
            },
          ]}
        />
      }
    />
  );
}
