import type { ReactElement, ReactNode } from 'react';
import * as RT from '@radix-ui/react-tooltip';
import { PxIcon, Info } from '@pixxels/icons';
import { cx } from '../../utils/cx';
import styles from './Tooltip.module.css';

export interface TooltipProps {
  /** The short text. */
  content: ReactNode;
  /** Smaller second paragraph under the text. */
  description?: ReactNode;
  /** Which side of the trigger the tooltip appears on. Default "top". */
  side?: 'top' | 'bottom' | 'left' | 'right';
  /** Where along that side. Default "center". */
  align?: 'start' | 'center' | 'end';
  /** Hide the little arrow. */
  hideArrow?: boolean;
  /** Milliseconds before it shows when hovering. Default 200. */
  delay?: number;
  /** Controlled open state (optional). */
  open?: boolean;
  /** The element that triggers the tooltip. It must accept a ref, like a button or link. */
  children: ReactElement;
}

/** Shows on hover and on keyboard focus, and hides with Escape. */
export function Tooltip({
  content,
  description,
  side = 'top',
  align = 'center',
  hideArrow,
  delay = 200,
  open,
  children,
}: TooltipProps) {
  return (
    <RT.Provider delayDuration={delay}>
      <RT.Root open={open}>
        <RT.Trigger asChild>{children}</RT.Trigger>
        <RT.Portal>
          <RT.Content
            className={cx('px-root', styles.content)}
            side={side}
            align={align}
            sideOffset={6}
          >
            <span className={styles.title}>{content}</span>
            {description && <span className={styles.desc}>{description}</span>}
            {!hideArrow && <RT.Arrow className={styles.arrow} width={16} height={8} />}
          </RT.Content>
        </RT.Portal>
      </RT.Root>
    </RT.Provider>
  );
}

export interface InfoTooltipProps extends Omit<TooltipProps, 'children'> {
  /** Accessible name of the info icon. Default "More information". */
  label?: string;
}

/** The small info icon that shows a tooltip. */
export function InfoTooltip({ label = 'More information', ...rest }: InfoTooltipProps) {
  return (
    <Tooltip {...rest}>
      <button type="button" className={styles.info} aria-label={label}>
        <PxIcon icon={Info} size={20} />
      </button>
    </Tooltip>
  );
}
