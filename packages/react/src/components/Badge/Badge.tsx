import type { HTMLAttributes, ReactNode } from 'react';
import {
  PxIcon,
  CheckCircle,
  Diamond,
  Info,
  Warning,
  WarningCircle,
  type Icon,
} from '@pixxels/icons';
import { cx } from '../../utils/cx';
import styles from './Badge.module.css';

export type BadgeType = 'neutral' | 'info' | 'warning' | 'success' | 'error';

/** The icon each status shows unless you pick another one (as in the Figma file). */
const statusIcon: Record<BadgeType, Icon> = {
  neutral: Diamond,
  info: Info,
  warning: WarningCircle,
  success: CheckCircle,
  error: Warning,
};

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Status colour. Default "neutral". */
  type?: BadgeType;
  /** Icon shown before the text. Each status has its own default. Pass `false` to hide it. */
  icon?: Icon | false;
  /** Weight of the icon. Default "regular", as in the Figma file. */
  iconWeight?: 'regular' | 'fill';
  children: ReactNode;
}

export function Badge({
  type = 'neutral',
  icon,
  iconWeight = 'regular',
  className,
  children,
  ...rest
}: BadgeProps) {
  return (
    <span className={cx('px-root', styles.badge, styles[type], className)} {...rest}>
      {icon !== false && (
        <span className={styles.icon}>
          <PxIcon icon={icon ?? statusIcon[type]} size={20} weight={iconWeight} />
        </span>
      )}
      {children}
    </span>
  );
}

export type IndicatorBadgeSize = 'lg' | 'md' | 'sm';

export interface IndicatorBadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** lg and md show a number, sm is a plain dot. Default "md". */
  size?: IndicatorBadgeSize;
  /** The number to show (ignored for the "sm" dot). */
  count?: number;
}

export function IndicatorBadge({ size = 'md', count, className, ...rest }: IndicatorBadgeProps) {
  return (
    <span className={cx('px-root', styles.indicator, styles[size], className)} {...rest}>
      {size !== 'sm' ? count : null}
    </span>
  );
}
