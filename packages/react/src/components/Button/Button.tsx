import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { PxIcon, type Icon, type PxIconSize } from '@pixxels/icons';
import { cx } from '../../utils/cx';
import styles from './Button.module.css';

export type ButtonType = 'filled' | 'tonal' | 'outline' | 'text';
export type ButtonSize = 'lg' | 'md' | 'sm';

const iconSize: Record<ButtonSize, PxIconSize> = { lg: 24, md: 24, sm: 16 };

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. Default "filled". */
  variant?: ButtonType;
  /** lg = 48px, md = 40px, sm = 32px. Default "md". */
  size?: ButtonSize;
  /** Icon shown before the label, for example `Plus`. */
  leftIcon?: Icon;
  /** Icon shown after the label. */
  rightIcon?: Icon;
  /** Small round number shown after the label. */
  count?: number;
  children: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'filled',
    size = 'md',
    leftIcon,
    rightIcon,
    count,
    className,
    type = 'button',
    children,
    ...rest
  },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      className={cx(
        'px-root',
        styles.root,
        styles[variant],
        styles[size],
        styles.hasLabel,
        leftIcon && rightIcon && styles.bothIcons,
        className,
      )}
      {...rest}
    >
      {leftIcon && (
        <span className={styles.icon}>
          <PxIcon icon={leftIcon} size={iconSize[size]} />
        </span>
      )}
      {children}
      {count !== undefined && <span className={styles.count}>{count}</span>}
      {rightIcon && (
        <span className={styles.icon}>
          <PxIcon icon={rightIcon} size={iconSize[size]} />
        </span>
      )}
    </button>
  );
});

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children'> {
  /** The icon, for example `X`. */
  icon: Icon;
  /** Required: the accessible name, because the button has no visible text. */
  label: string;
  variant?: ButtonType;
  size?: ButtonSize;
}

export const IconButton = forwardRef<HTMLButtonElement, IconButtonProps>(function IconButton(
  { icon, label, variant = 'filled', size = 'md', className, type = 'button', ...rest },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      aria-label={label}
      className={cx(
        'px-root',
        styles.root,
        styles[variant],
        styles[size],
        styles.iconOnly,
        className,
      )}
      {...rest}
    >
      <PxIcon icon={icon} size={iconSize[size]} />
    </button>
  );
});
