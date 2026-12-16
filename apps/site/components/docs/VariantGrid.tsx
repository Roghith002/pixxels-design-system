'use client';
import { useState, type ReactNode } from 'react';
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
import Blueprint, { type SpecRow } from './Blueprint';

type Extra = { name: string; selector: string };
export type Variant = {
  label: string;
  node: ReactNode;
  target?: string;
  width?: number;
  depth?: number;
  extras?: Extra[];
};

const noop = () => undefined;
const BODY =
  'Lorem ipsum dolor sit amet consectetur. Urna semper dolor congue lobortis justo adipiscing.';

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
  width: 520,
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

export const SCALE: Record<string, number> = {
  'components/alert': 1,
  'components/toast': 1,
  'components/button': 2.5,
  'components/chip': 2.5,
  'components/badge': 3,
  'components/tabs': 1.5,
  'components/tooltip': 1.5,
  'components/checkbox': 3,
  'components/radio': 3,
};

/** Every layout that changes the spacing, for the components that have more than one. */
export const VARIANTS: Record<string, Variant[]> = {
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
    { label: 'With a count', node: <Button count={3}>Label</Button> },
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

/** The colour key for the redline figures. */
export function Legend() {
  return (
    <ul className="dx-bp__key" aria-label="Key">
      <li>
        <i className="dx-bp__sw dx-bp__sw--v" /> Padding, top and bottom
      </li>
      <li>
        <i className="dx-bp__sw dx-bp__sw--h" /> Padding, left and right
      </li>
      <li>
        <i className="dx-bp__sw dx-bp__sw--g" /> Space between parts
      </li>
    </ul>
  );
}

const isShareable = (n: string) => n.startsWith('Padding') || n === 'Corner radius';
const same = (a: SpecRow, b: SpecRow) =>
  a.name === b.name && a.value === b.value && a.token === b.token;

/** All the layouts of one component, one under the other at full width, each with its own numbers. */
export default function VariantGrid({ slug }: { slug: string }) {
  const list = VARIANTS[slug] ?? [];
  const [seen, setSeen] = useState<Record<string, SpecRow[]>>({});
  const ready = list.length > 0 && list.every((v) => seen[v.label]);
  // Padding and radius rows that are identical in every layout are shown once, up here.
  const shared: SpecRow[] = ready
    ? seen[list[0].label].filter(
        (r) => isShareable(r.name) && list.every((v) => seen[v.label].some((x) => same(x, r))),
      )
    : [];
  const hide = shared.map((r) => r.name);
  return (
    <div className="dx-vg">
      <Legend />
      {shared.length > 0 && (
        <section className="dx-vg__shared">
          <p className="dx-vg__label">Same in every layout</p>
          <div
            className="dx-table"
            role="region"
            aria-label="Values shared by every layout"
            tabIndex={0}
          >
            <table>
              <thead>
                <tr>
                  <th scope="col">Measure</th>
                  <th scope="col">Value</th>
                  <th scope="col">Token</th>
                </tr>
              </thead>
              <tbody>
                {shared.map((r) => (
                  <tr key={r.name}>
                    <th scope="row">{r.name}</th>
                    <td>{r.value}</td>
                    <td>
                      {r.token ? (
                        <code>{r.token}</code>
                      ) : (
                        <span className="dx-mute">No exact token</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
      {list.map((v) => (
        <section className="dx-vg__cell" key={v.label}>
          <h3 className="dx-vg__label">{v.label}</h3>
          <Blueprint
            scale={SCALE[slug]}
            target={v.target}
            width={v.width}
            depth={v.depth}
            extras={v.extras}
            legend={false}
            textRows={false}
            hideRows={hide}
            onRows={(rows) => setSeen((o) => ({ ...o, [v.label]: rows }))}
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
