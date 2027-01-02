'use client';
import { useState, type ReactNode } from 'react';
import { asset } from '@/lib/base';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Checkbox,
  Chip,
  LabelledAvatar,
  NumberStepper,
  Radio,
  RadioGroup,
  Tab,
  TabList,
  Table,
  Tabs,
  Toggle,
} from '../ui';
import CodeBlock from './CodeBlock';
import CopyButton from './CopyButton';

const noop = () => {};
const face = (slug: string) => asset(`/people/${slug}.jpg`);

/** A purple selection frame with a bold label, the way the film marks a part. */
function Sel({
  label,
  small,
  className = '',
  children,
}: {
  label: string;
  small?: boolean;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div className={`ox-sel${small ? ' ox-sel--sm' : ''} ${className}`}>
      <b className="ox-sel__l">{label}</b>
      {children}
      <i className="ox-sel__h ox-sel__h--tl" />
      <i className="ox-sel__h ox-sel__h--tr" />
      <i className="ox-sel__h ox-sel__h--bl" />
      <i className="ox-sel__h ox-sel__h--br" />
    </div>
  );
}

const Cursor = ({ className }: { className?: string }) => (
  <svg className={className} width="44" height="44" viewBox="0 0 36 36" aria-hidden="true">
    <path
      d="M5 3 L31 13 Q33 15 31 17 L21 20 L17 31 Q15 34 13 31 L3 6 Q3 3 5 3Z"
      fill="#1d1a2b"
      stroke="#fff"
      strokeWidth="2"
      strokeLinejoin="round"
    />
  </svg>
);

const PEOPLE = [
  { id: '1', name: 'Hana Mori', email: 'hana.mori@company.com', role: 'Admin', on: true },
  {
    id: '2',
    name: 'Marco Bennett',
    email: 'marco.bennett@company.com',
    role: 'Designer',
    on: true,
  },
  { id: '3', name: 'Ethan Park', email: 'ethan.park@company.com', role: 'User', on: false },
  { id: '4', name: 'Maya Johnson', email: 'maya.johnson@company.com', role: 'User', on: true },
];

/** The install line, with npm, pnpm and yarn. */
export function InstallTabs() {
  const [pm, setPm] = useState('npm');
  const cmd: Record<string, string> = {
    npm: 'npm install @pixxels/react @pixxels/tokens',
    pnpm: 'pnpm add @pixxels/react @pixxels/tokens',
    yarn: 'yarn add @pixxels/react @pixxels/tokens',
  };
  return (
    <div className="ox-install">
      <Tabs value={pm} onValueChange={setPm}>
        <TabList aria-label="Package manager">
          <Tab value="npm">npm</Tab>
          <Tab value="pnpm">pnpm</Tab>
          <Tab value="yarn">yarn</Tab>
        </TabList>
      </Tabs>
      <div className="dx-install">
        <code>{cmd[pm]}</code>
        <CopyButton text={cmd[pm]!} />
      </div>
    </div>
  );
}

/** Components: a few real parts, two of them selected, in the open. */
export function ComponentsShowcase() {
  return (
    <div className="ox-show" aria-hidden="true">
      <div className="ox-show__l">
        <div className="ox-row">
          <Button>Save</Button>
          <Button variant="tonal">Cancel</Button>
        </div>
        <Chip onRemove={noop}>Design</Chip>
        <RadioGroup label="Plan" value="team" onChange={noop}>
          <Radio value="team" label="Team" />
          <Radio value="solo" label="Solo" />
        </RadioGroup>
        <Checkbox label="Email me" defaultChecked />
        <div className="ox-avs">
          {['hana-mori', 'marco-bennett', 'ethan-park', 'maya-johnson'].map((s) => (
            <Avatar key={s} src={face(s)} name={s} size="md" />
          ))}
        </div>
      </div>
      <div className="ox-show__r">
        <Sel label="Table">
          <Table
            rows={PEOPLE}
            getRowId={(r) => r.id}
            columns={[
              {
                key: 'user',
                header: 'User',
                cell: (r) => (
                  <LabelledAvatar
                    name={r.name}
                    secondary={r.email}
                    size="sm"
                    src={face(r.name.toLowerCase().replace(' ', '-'))}
                  />
                ),
              },
              { key: 'role', header: 'Role', cell: (r) => r.role },
              {
                key: 'status',
                header: 'Status',
                cell: (r) =>
                  r.on ? (
                    <Badge type="success">Active</Badge>
                  ) : (
                    <Badge type="error">Inactive</Badge>
                  ),
              },
            ]}
          />
        </Sel>
        <div className="ox-show__b">
          <NumberStepper label="Seats" value={3} min={0} max={20} onChange={noop} />
          <Toggle label="Notifications" defaultChecked />
          <Sel label="Alert" small>
            <Alert status="success" heading="Success" onClose={() => undefined}>
              A short message.
            </Alert>
          </Sel>
        </div>
        <Cursor className="ox-cursor" />
      </div>
    </div>
  );
}

/** What the three-step code draws. */
export function UseResult() {
  return (
    <div className="oy-result" aria-hidden="true">
      <span className="oy-result__k">What you get</span>
      <Button variant="filled">Save</Button>
    </div>
  );
}

/** Pictures for the four path cards, made of real library parts. */
export function PicDesign() {
  return (
    <div className="oy-pic">
      <div className="oy-pic__row">
        <Button variant="filled">Save</Button>
        <Button variant="tonal">Cancel</Button>
        <Button variant="outline">Details</Button>
      </div>
      <div className="oy-pic__row">
        <Chip>Design</Chip>
        <Badge type="success">Active</Badge>
      </div>
    </div>
  );
}

export function PicDevelop() {
  return (
    <div className="oy-pic oy-pic--code">
      <CodeBlock file="App.tsx" lang="tsx" code={'<Button variant="filled">Save</Button>'} />
    </div>
  );
}

export function PicAi() {
  return (
    <div className="oy-pic oy-pic--code">
      <CodeBlock file="llms.txt" lang="bash" code={'- Use the --px-* CSS variables'} />
    </div>
  );
}

export function PicAbout() {
  return (
    <div className="oy-pic">
      <img src={asset('/brand/logomark.png')} alt="" width={64} height={64} />
      <Badge type="success">Version 0.4.0</Badge>
    </div>
  );
}
