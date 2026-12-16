'use client';
import type { ReactNode } from 'react';
import {
  Alert,
  Badge,
  Button,
  Checkbox,
  Chip,
  IconButton,
  Radio,
  RadioGroup,
  Tab,
  TabList,
  Tabs,
  Toast,
} from '../ui';
import { Bell, CaretDown, Plus } from '../icons';
import Blueprint from './Blueprint';

type Extra = { name: string; selector: string };
type Variant = {
  label: string;
  node: ReactNode;
  target?: string;
  width?: number;
  depth?: number;
  extras?: Extra[];
};

const noop = () => undefined;
const BODY = 'Lorem ipsum dolor sit amet consectetur. Urna semper dolor.';

const alertActions = (
  <>
    <Button size="sm">Label</Button>
    <Button size="sm" variant="outline">
      Label
    </Button>
  </>
);

const alertTarget = '[class*="Alert-module__body__"]';
const alertVariant = (
  label: string,
  iconPosition: 'left' | 'top',
  heading: boolean,
  actions: boolean,
): Variant => ({
  label,
  target: alertTarget,
  width: 204,
  node: (
    <Alert
      status="info"
      iconPosition={iconPosition}
      heading={heading ? 'Heading' : undefined}
      onClose={noop}
      actions={actions ? alertActions : undefined}
    >
      {BODY}
    </Alert>
  ),
});

const tab = (
  type: 'underline' | 'tonal' | 'filled',
  size: 'lg' | 'sm',
  label: string,
): Variant => ({
  label,
  target: '[class*="Tabs-module__tab__"]',
  node: (
    <Tabs defaultValue="a" type={type} size={size}>
      <TabList aria-label={label}>
        <Tab value="a">Overview</Tab>
        <Tab value="b">Activity</Tab>
      </TabList>
    </Tabs>
  ),
});

const checkTarget = '[class*="Checkbox-module__box__"]';
const radioTarget = '[class*="Radio-module__group__"]';

const SCALE: Record<string, number> = {
  'components/alert': 1,
  'components/toast': 0.75,
  'components/button': 1.5,
  'components/chip': 1.5,
  'components/badge': 2,
  'components/tabs': 1,
  'components/tooltip': 1,
  'components/checkbox': 1.5,
  'components/radio': 1.5,
};

/** Every layout that changes the spacing, for the components that have more than one. */
const VARIANTS: Record<string, Variant[]> = {
  'components/alert': [
    alertVariant('Icon on the left, text only', 'left', false, false),
    alertVariant('Icon on the left, heading and buttons', 'left', true, true),
    alertVariant('Icon on top, heading only', 'top', true, false),
    alertVariant('Icon on top, heading and buttons', 'top', true, true),
  ],
  'components/toast': [
    {
      label: 'Message and close',
      node: (
        <Toast status="success" onClose={noop}>
          Changes saved
        </Toast>
      ),
    },
    {
      label: 'Message, action and close',
      node: (
        <Toast
          status="success"
          onClose={noop}
          action={
            <Button size="sm" variant="text">
              Undo
            </Button>
          }
        >
          Changes saved
        </Toast>
      ),
    },
  ],
  'components/button': [
    { label: 'Label only', node: <Button>Label</Button> },
    { label: 'Icon on the left', node: <Button leftIcon={Plus}>Label</Button> },
    { label: 'Icon on the right', node: <Button rightIcon={CaretDown}>Label</Button> },
    {
      label: 'Icons on both sides',
      node: (
        <Button leftIcon={Plus} rightIcon={CaretDown}>
          Label
        </Button>
      ),
    },
    { label: 'Small, label only', node: <Button size="sm">Label</Button> },
    { label: 'Icon only', node: <IconButton icon={Plus} label="Add" /> },
  ],
  'components/chip': [
    { label: 'Label only', node: <Chip>Label</Chip> },
    { label: 'Leading icon', node: <Chip leadingIcon={Bell}>Label</Chip> },
    {
      label: 'With caret',
      node: (
        <Chip caret onClick={noop}>
          Label
        </Chip>
      ),
    },
    {
      label: 'Removable',
      node: <Chip onRemove={noop}>Label</Chip>,
    },
  ],
  'components/badge': [
    { label: 'Label only', node: <Badge type="info">Label</Badge> },
    {
      label: 'With icon',
      node: (
        <Badge type="info" icon={Bell}>
          Label
        </Badge>
      ),
    },
  ],
  'components/tabs': [
    tab('underline', 'lg', 'Underline, large'),
    tab('underline', 'sm', 'Underline, small'),
    tab('tonal', 'lg', 'Tonal, large'),
    tab('tonal', 'sm', 'Tonal, small'),
    tab('filled', 'lg', 'Filled, large'),
    tab('filled', 'sm', 'Filled, small'),
  ],
  'components/tooltip': [
    {
      label: 'Title only',
      target: '.dx-ft__bubble',
      node: (
        <div className="dx-ft__bubble">
          <span className="dx-ft__title">Share link</span>
        </div>
      ),
    },
    {
      label: 'Title and description',
      target: '.dx-ft__bubble',
      node: (
        <div className="dx-ft__bubble">
          <span className="dx-ft__title">Share link</span>
          <span className="dx-ft__desc">Anyone with the link can view this page.</span>
        </div>
      ),
    },
  ],
  'components/checkbox': [
    { label: 'Label only', target: checkTarget, node: <Checkbox label="Label" /> },
    {
      label: 'With supporting text',
      target: checkTarget,
      node: <Checkbox label="Label" supportingText="Supporting text" />,
    },
    {
      label: 'With a label icon',
      target: checkTarget,
      node: <Checkbox label="Label" labelIcon={Bell} />,
    },
    {
      label: 'Icon and supporting text',
      target: checkTarget,
      node: <Checkbox label="Label" labelIcon={Bell} supportingText="Supporting text" />,
    },
  ],
  'components/radio': [
    {
      label: 'Label only',
      target: radioTarget,
      node: (
        <RadioGroup label="Group" name="v1" value="a" onChange={noop}>
          <Radio value="a" label="Label" />
        </RadioGroup>
      ),
    },
    {
      label: 'With supporting text',
      target: radioTarget,
      node: (
        <RadioGroup label="Group" name="v2" value="a" onChange={noop}>
          <Radio value="a" label="Label" supportingText="Supporting text" />
        </RadioGroup>
      ),
    },
    {
      label: 'With a label icon',
      target: radioTarget,
      node: (
        <RadioGroup label="Group" name="v3" value="a" onChange={noop}>
          <Radio value="a" label="Label" labelIcon={Bell} />
        </RadioGroup>
      ),
    },
    {
      label: 'Icon and supporting text',
      target: radioTarget,
      node: (
        <RadioGroup label="Group" name="v4" value="a" onChange={noop}>
          <Radio value="a" label="Label" labelIcon={Bell} supportingText="Supporting text" />
        </RadioGroup>
      ),
    },
  ],
};

/** All the layouts of one component at once, two to a row, each with its own numbers. */
export default function VariantGrid({ slug }: { slug: string }) {
  const list = VARIANTS[slug] ?? [];
  return (
    <div className="dx-vg">
      {list.map((v) => (
        <section className="dx-vg__cell" key={v.label}>
          <p className="dx-vg__label">{v.label}</p>
          <Blueprint
            compact
            scale={SCALE[slug]}
            target={v.target}
            width={v.width}
            depth={v.depth}
            extras={v.extras}
          >
            {v.node}
          </Blueprint>
        </section>
      ))}
      <p className="dx-vg__note">
        Text styles and colours are the same in every layout, so they are listed once in the token
        tables further down.
      </p>
    </div>
  );
}
