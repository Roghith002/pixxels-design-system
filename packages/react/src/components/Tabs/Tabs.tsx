import { createContext, useContext, type ReactNode } from 'react';
import * as RT from '@radix-ui/react-tabs';
import { cx } from '../../utils/cx';
import styles from './Tabs.module.css';

type TabsType = 'underline' | 'tonal' | 'filled';
type TabsSize = 'lg' | 'sm';
const Ctx = createContext<{ type: TabsType; size: TabsSize; expand: boolean }>({
  type: 'underline',
  size: 'lg',
  expand: false,
});

export interface TabsProps {
  /** Selected tab (controlled). */
  value?: string;
  /** Selected tab at the start (uncontrolled). */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Look of the tabs. Default "underline". */
  type?: TabsType;
  /** lg = 54px, sm = 40px. Default "lg". */
  size?: TabsSize;
  /** Tabs share the full width instead of fitting their labels. */
  expand?: boolean;
  className?: string;
  children: ReactNode;
}

/** Use with TabList, Tab and TabPanel. Arrow keys move between tabs. */
export function Tabs({
  type = 'underline',
  size = 'lg',
  expand = false,
  className,
  children,
  ...rest
}: TabsProps) {
  return (
    <Ctx.Provider value={{ type, size, expand }}>
      <RT.Root className={cx('px-root', className)} {...rest}>
        {children}
      </RT.Root>
    </Ctx.Provider>
  );
}

export function TabList({
  className,
  children,
  'aria-label': label,
}: {
  className?: string;
  children: ReactNode;
  'aria-label'?: string;
}) {
  const { type, expand } = useContext(Ctx);
  return (
    <RT.List
      aria-label={label}
      className={cx(styles.list, styles[type], expand && styles.expand, className)}
    >
      {children}
    </RT.List>
  );
}

export interface TabProps {
  value: string;
  disabled?: boolean;
  /** A small number shown after the label. */
  badge?: number | string;
  className?: string;
  children: ReactNode;
}

export function Tab({ value, disabled, badge, className, children }: TabProps) {
  const { size } = useContext(Ctx);
  return (
    <RT.Trigger
      value={value}
      disabled={disabled}
      className={cx(styles.tab, styles[size], className)}
      // Radix focuses the tab with a script when it is clicked, and browsers then treat that as
      // keyboard focus. Mark pointer use so the focus ring is only drawn for the keyboard.
      onPointerDown={(e) => {
        e.currentTarget.dataset.pointer = 'true';
      }}
      onKeyDown={(e) => {
        delete e.currentTarget.dataset.pointer;
      }}
      onBlur={(e) => {
        delete e.currentTarget.dataset.pointer;
      }}
    >
      {children}
      {badge !== undefined && <span className={styles.badge}>{badge}</span>}
    </RT.Trigger>
  );
}

export function TabPanel({
  value,
  className,
  children,
}: {
  value: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <RT.Content value={value} className={cx(styles.panel, className)}>
      {children}
    </RT.Content>
  );
}
