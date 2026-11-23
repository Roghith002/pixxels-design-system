import type { ReactNode } from 'react';
import * as RD from '@radix-ui/react-dialog';
import { PxIcon, X } from '@pixxels/icons';
import { cx } from '../../utils/cx';
import styles from './Drawer.module.css';

export interface DrawerProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Heading at the top. Also the accessible name of the drawer. */
  title: string;
  /** lg = 600px wide, sm = 400px wide. Default "lg". */
  size?: 'lg' | 'sm';
  /** Buttons at the bottom, for example Cancel and Save. */
  footer?: ReactNode;
  /** Accessible name of the close icon. Default "Close". */
  closeLabel?: string;
  className?: string;
  children: ReactNode;
}

/** A panel that slides in from the right. Traps keyboard focus, closes with Escape or a click on the dark area. */
export function Drawer({
  open,
  onOpenChange,
  title,
  size = 'lg',
  footer,
  closeLabel = 'Close',
  className,
  children,
}: DrawerProps) {
  return (
    <RD.Root open={open} onOpenChange={onOpenChange}>
      <RD.Portal>
        <RD.Overlay className={styles.overlay} />
        <RD.Content
          className={cx('px-root', styles.panel, styles[size], className)}
          aria-describedby={undefined}
        >
          <div className={styles.header}>
            <RD.Title className={styles.title}>{title}</RD.Title>
            <RD.Close className={styles.close} aria-label={closeLabel}>
              <PxIcon icon={X} size={24} />
            </RD.Close>
          </div>
          <div className={styles.body}>{children}</div>
          {footer && <div className={styles.footer}>{footer}</div>}
        </RD.Content>
      </RD.Portal>
    </RD.Root>
  );
}
