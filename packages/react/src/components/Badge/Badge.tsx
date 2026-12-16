import type { HTMLAttributes, ReactNode } from 'react';
import { PxIcon, type Icon } from '@pixxels/icons';
import { cx } from '../../utils/cx';
import styles from './Badge.module.css';

export type BadgeType = 'neutral' | 'info' | 'warning' | 'success' | 'error';

export interface BadgeProps extends HTMLAttributes<HTMLSpanElement> {
  /** Status colour. Default "neutral". */
  type?: BadgeType;
  /** Optional icon shown before the text. */
  icon?: Icon;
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
      {icon && (
        <span className={styles.icon}>
          <PxIcon icon={icon} size={20} weight={iconWeight} />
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
