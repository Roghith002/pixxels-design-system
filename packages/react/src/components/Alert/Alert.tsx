import type { HTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import {
  PxIcon,
  CheckCircle,
  Warning,
  WarningOctagon,
  Info,
  Square,
  X,
  type Icon,
} from '@pixxels/icons';
import { cx } from '../../utils/cx';
import styles from './Alert.module.css';

export type AlertStatus = 'neutral' | 'success' | 'warning' | 'error' | 'info';

// Which icon each status uses. The Figma file has hand-named versions of these (see docs/decisions).
const statusIcon: Record<AlertStatus, Icon> = {
  neutral: Square,
  success: CheckCircle,
  warning: Warning,
  error: WarningOctagon,
  info: Info,
};

export interface AlertProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  status?: AlertStatus;
  /** "tonal" (light, with a coloured stripe) or "filled" (solid colour). Default "tonal". */
  type?: 'tonal' | 'filled';
  /** Icon "left" of the text, or "top" above it. Default "left". */
  iconPosition?: 'left' | 'top';
  /** Bold first line. */
  heading?: ReactNode;
  /** Buttons or links shown under the message. */
  actions?: ReactNode;
  /** Shows a close icon and calls this when it is clicked. */
  onClose?: MouseEventHandler<HTMLButtonElement>;
  /** Accessible name of the close icon. Default "Close". */
  closeLabel?: string;
  children?: ReactNode;
}

export function Alert({
  status = 'neutral',
  type = 'tonal',
  iconPosition = 'left',
  heading,
  actions,
  onClose,
  closeLabel = 'Close',
  className,
  children,
  ...rest
}: AlertProps) {
  const urgent = status === 'error' || status === 'warning';
  const icon = (
    <span className={styles.icon}>
      <PxIcon icon={statusIcon[status]} size={24} weight="fill" />
    </span>
  );
  const text = (
    <span className={styles.content}>
      {heading && <p className={styles.heading}>{heading}</p>}
      {children && <p className={styles.message}>{children}</p>}
      {actions && <span className={styles.actions}>{actions}</span>}
    </span>
  );
  const close = onClose && (
    <button type="button" className={styles.close} aria-label={closeLabel} onClick={onClose}>
      <PxIcon icon={X} size={24} />
    </button>
  );
  return (
    <div
      role={urgent ? 'alert' : 'status'}
      className={cx(
        'px-root',
        styles.root,
        styles[type],
        styles[status],
        iconPosition === 'top' && styles.top,
        className,
      )}
      {...rest}
    >
      <span className={styles.stripe} />
      {iconPosition === 'top' ? (
        <div className={styles.body}>
          <span className={styles.head}>
            {icon}
            {close}
          </span>
          {text}
        </div>
      ) : (
        <div className={styles.body}>
          {icon}
          {text}
          {close}
        </div>
      )}
    </div>
  );
}
