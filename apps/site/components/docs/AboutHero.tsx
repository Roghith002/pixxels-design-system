'use client';
import { asset } from '@/lib/base';
import {
  Alert,
  Avatar,
  Badge,
  Button,
  Checkbox,
  Chip,
  NumberStepper,
  Radio,
  RadioGroup,
  SearchField,
  Select,
  TextField,
  Toggle,
} from '../ui';

const noop = () => {};
const face = (slug: string) => asset(`/people/${slug}.jpg`);
const OPTIONS = [
  { value: 'design', label: 'Design' },
  { value: 'eng', label: 'Engineering' },
];

/** The logo, drawn large. The mark and the wordmark are the published brand images. */
function Lockup({ className }: { className?: string }) {
  return (
    <div className={className} data-focus="true">
      <img src={asset('/brand/logomark.png')} alt="" width={104} height={104} />
      <img src={asset('/brand/wordmark-dark.png')} alt="Pixxels" height={104} />
    </div>
  );
}

/* The logo on top of the whole library. Behind the logo the parts are blurred; further out they are sharp. */

const WALL = [
  <Button key="a">Save</Button>,
  <Toggle key="b" label="Notifications" defaultChecked />,
  <Chip key="c" onRemove={noop}>
    Design
  </Chip>,
  <Button key="d" variant="tonal">
    Cancel
  </Button>,
  <Badge key="e" type="success">
    Active
  </Badge>,
  <NumberStepper key="f" label="Seats" value={3} min={0} max={20} onChange={noop} />,
  <Checkbox key="g" label="Email me" defaultChecked />,
  <Button key="h" variant="outline">
    Details
  </Button>,
  <Select key="i" label="Department" options={OPTIONS} value="eng" onChange={noop} />,
  <TextField key="j" label="Email" placeholder="Enter your email" readOnly />,
  <Alert key="k" status="info" heading="Heads up">
    A short message.
  </Alert>,
  <SearchField key="l" value="" onChange={noop} placeholder="Search" />,
  <div key="m" className="ab-card">
    <Avatar src={face('daniel-hayes')} name="Daniel Hayes" size="lg" />
    <div>
      <b>Daniel Hayes</b>
      <span>Product designer</span>
    </div>
  </div>,
  <RadioGroup key="n" label="Plan" value="team" onChange={noop}>
    <Radio value="solo" label="Solo" />
    <Radio value="team" label="Team" />
  </RadioGroup>,
  <Badge key="o" type="error">
    Inactive
  </Badge>,
];

const cells: { x: number; y: number; i: number }[] = [];
for (let r = 0; r < 8; r++) {
  for (let c = 0; c < 7; c++) {
    const x = c * 214 + (r % 2) * 96 - 60;
    const y = r * 96 + 4;
    cells.push({ x, y, i: (r * 5 + c * 3) % WALL.length });
  }
}

function Wall() {
  return (
    <div className="ab-wall">
      {cells.map((c, k) => (
        <div key={k} className="ab-w" style={{ left: c.x, top: c.y }}>
          {WALL[c.i]}
        </div>
      ))}
    </div>
  );
}

export function AboutShowcase() {
  return (
    <div className="ab ab--2" aria-hidden="true">
      <div className="ab-sharp">
        <Wall />
      </div>
      <div className="ab-soft">
        <Wall />
      </div>
      <div className="ab-glow" />
      <Lockup className="ab-logo" />
    </div>
  );
}
