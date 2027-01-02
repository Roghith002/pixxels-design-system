'use client';
import { ArtColour, ArtRadius, ArtSpacing, ArtType } from './CardArt';
import { Badge, Button, Checkbox, Chip, TextField, Toggle } from '../ui';

const noop = () => {};

/**
 * The hero for Why Pixxels: six cards, one for each reason on the page, each holding real
 * components or the real foundations. For show only.
 */
export default function WhyBoard() {
  return (
    <div className="wb" data-focus="true" aria-hidden="true">
      <section className="wb__card">
        <h4>Complete foundations</h4>
        <div className="wb__art">
          <ArtColour />
          <ArtType />
          <ArtSpacing />
          <ArtRadius />
        </div>
      </section>
      <section className="wb__card">
        <h4>Clear guidelines</h4>
        <div className="wb__list">
          <Checkbox label="Design principles" defaultChecked readOnly />
          <Checkbox label="Accessibility" defaultChecked readOnly />
          <Checkbox label="Writing for the interface" defaultChecked readOnly />
          <Checkbox label="States and feedback" defaultChecked readOnly />
        </div>
      </section>
      <section className="wb__card">
        <h4>Ready-made components</h4>
        <div className="wb__row">
          <Button>Save</Button>
          <Button variant="outline">Cancel</Button>
        </div>
        <div className="wb__row">
          <Badge type="success">Active</Badge>
          <Chip onRemove={noop}>Design</Chip>
        </div>
        <Toggle label="Notifications" defaultChecked />
      </section>
      <section className="wb__card">
        <h4>Accessible by intent</h4>
        <TextField label="Email" placeholder="name@company.com" readOnly />
        <div className="wb__row">
          <kbd>Tab</kbd>
          <kbd>Enter</kbd>
          <kbd>Esc</kbd>
          <kbd>Arrows</kbd>
        </div>
      </section>
      <section className="wb__card">
        <h4>Yours to re-colour</h4>
        <div className="wb__dots">
          <i style={{ background: 'var(--px-color-primary-500)' }} />
          <i style={{ background: 'var(--px-color-success-500)' }} />
          <i style={{ background: 'var(--px-color-warning-500)' }} />
          <i style={{ background: 'var(--px-color-error-500)' }} />
          <i style={{ background: 'var(--px-color-info-500)' }} />
        </div>
        <div className="wb__row">
          <Button>Primary</Button>
          <Button variant="tonal">Tonal</Button>
        </div>
      </section>
      <section className="wb__card">
        <h4>Fits your stack and tools</h4>
        <div className="wb__row wb__row--wrap">
          <Chip>React</Chip>
          <Chip>Vue</Chip>
          <Chip>Angular</Chip>
          <Chip>HTML</Chip>
          <Chip>llms.txt</Chip>
          <Chip>JSON</Chip>
        </div>
      </section>
    </div>
  );
}
