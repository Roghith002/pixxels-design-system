'use client';
import { Alert, Button } from '../ui';
import { Plus, CaretDown, X, PxIcon } from '../icons';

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

/**
 * The drawer as it sits on a screen: a dimmed page on the left and the panel against the right
 * edge, full height, with its header, body and footer drawn with the library's own values.
 */
export function DrawerFigure() {
  return (
    <div className="dx-fd__scene">
      <div className="dx-fd__scrim" aria-hidden="true" />
      <div className="dx-fd__panel">
        <div className="dx-fd__header">
          <p className="dx-fd__title">Edit profile</p>
          <span className="dx-fd__close">
            <PxIcon icon={X} size={24} />
          </span>
        </div>
        <div className="dx-fd__body">
          <p className="dx-fd__text">Change your name, photo and the team you belong to.</p>
          <p className="dx-fd__text">Your changes are saved when you press Save.</p>
        </div>
        <div className="dx-fd__footer">
          <Button variant="outline">Cancel</Button>
          <Button>Save</Button>
        </div>
      </div>
    </div>
  );
}

/** The tooltip bubble with a title and a description. */
export function TooltipFigure() {
  return (
    <div className="dx-ft__bubble">
      <span className="dx-ft__title">Share link</span>
      <span className="dx-ft__desc">Anyone with the link can view this page.</span>
    </div>
  );
}
