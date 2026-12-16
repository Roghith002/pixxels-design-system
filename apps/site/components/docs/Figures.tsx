'use client';
import { Alert, Button } from '../ui';
import { Plus, CaretDown } from '../icons';

/** The full-featured Alert, as it looks in the design system. Client side because of the close handler. */
export function AlertFigure() {
  return (
    <Alert
      status="info"
      iconPosition="top"
      heading="Heading"
      onClose={() => undefined}
      actions={
        <>
          <Button size="sm">Label</Button>
          <Button size="sm" variant="outline">
            Label
          </Button>
        </>
      }
    >
      Lorem ipsum dolor sit amet consectetur. Urna semper dolor congue lobortis justo adipiscing
      feugiat condimentum. Eu odio ornare feugiat.
    </Alert>
  );
}

/** Button with an icon on each side, the fullest form shown in the design system. */
export function ButtonFigure() {
  return (
    <Button leftIcon={Plus} rightIcon={CaretDown}>
      Label
    </Button>
  );
}
