import type { HTMLAttributes, MouseEventHandler, ReactNode } from 'react';
import { PxIcon, CaretDown, X, type Icon } from '@pixxels/icons';
import { cx } from '../../utils/cx';
import styles from './Chip.module.css';

export interface ChipProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'onClick'> {
  /** lg = 32px, sm = 24px. Default "lg". */
  size?: 'lg' | 'sm';
  /** Icon before the label. */
  leadingIcon?: Icon;
  /** Small round picture before the label (takes the place of the icon). */
  leadingImage?: string;
  /** Shows a down caret after the label (for chips that open a menu). */
  caret?: boolean;
  /** Called when the chip is clicked. Makes the chip a button. */
  onClick?: MouseEventHandler<HTMLButtonElement>;
  /** Shows a close icon and calls this when it is clicked. */
  onRemove?: MouseEventHandler<HTMLButtonElement>;
  /** Accessible name for the close icon. Default "Remove". */
  removeLabel?: string;
  disabled?: boolean;
  children: ReactNode;
}

export function Chip({
  size = 'lg',
  leadingIcon,
  leadingImage,
  caret,
  onClick,
  onRemove,
  removeLabel = 'Remove',
  disabled,
  className,
  children,
  ...rest
}: ChipProps) {
  const inner = (
    <>
      {leadingImage ? (
        <img className={styles.image} src={leadingImage} alt="" />
      ) : (
        leadingIcon && (
          <span className={styles.leading}>
            <PxIcon icon={leadingIcon} size={20} weight="fill" />
          </span>
        )
      )}
      {children}
      {caret && (
        <span className={styles.tail}>
          <PxIcon icon={CaretDown} size={20} />
        </span>
      )}
    </>
  );
  return (
    <span
      className={cx(
        'px-root',
        styles.root,
        styles[size],
        onRemove && styles.removable,
        disabled && styles.disabled,
        className,
      )}
      {...rest}
    >
      {onClick ? (
        <button type="button" className={styles.main} onClick={onClick} disabled={disabled}>
          {inner}
        </button>
      ) : (
        <span className={styles.main}>{inner}</span>
      )}
      {onRemove && (
        <button
          type="button"
          className={styles.close}
          aria-label={removeLabel}
          onClick={onRemove}
          disabled={disabled}
        >
          <PxIcon icon={X} size={20} />
        </button>
      )}
    </span>
  );
}
