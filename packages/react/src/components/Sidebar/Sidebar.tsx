import {
  createContext,
  useContext,
  type AnchorHTMLAttributes,
  type ButtonHTMLAttributes,
  type ReactNode,
} from 'react';
import { PxIcon, DotsThreeVertical, type Icon } from '@pixxels/icons';
import { cx } from '../../utils/cx';
import styles from './Sidebar.module.css';

const Ctx = createContext({ open: true });

export interface SidebarProps {
  /** Wide (icons and labels) or narrow (icons only). Default true. */
  open?: boolean;
  /** Top area, usually a SidebarToggle. */
  header?: ReactNode;
  /** Bottom area. */
  footer?: ReactNode;
  /** Accessible name of the navigation. Default "Main navigation". */
  label?: string;
  className?: string;
  children: ReactNode;
}

/** The main app menu on the left. Fills the height of its parent. */
export function Sidebar({
  open = true,
  header,
  footer,
  label = 'Main navigation',
  className,
  children,
}: SidebarProps) {
  return (
    <Ctx.Provider value={{ open }}>
      <aside
        className={cx('px-root', styles.sidebar, open ? styles.open : styles.closed, className)}
      >
        {header && <div className={styles.header}>{header}</div>}
        <nav aria-label={label} className={styles.nav}>
          {children}
        </nav>
        {footer && <div className={styles.footer}>{footer}</div>}
      </aside>
    </Ctx.Provider>
  );
}

export interface SidebarToggleProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'title'> {
  /** The logo shown in the small square. */
  logo: ReactNode;
  /** Text next to the logo when the sidebar is open, for example the product name. */
  title?: ReactNode;
}

/** The logo button that opens and closes the sidebar. */
export function SidebarToggle({ logo, title, className, ...rest }: SidebarToggleProps) {
  const { open } = useContext(Ctx);
  return (
    <button
      type="button"
      aria-label={open ? 'Collapse sidebar' : 'Expand sidebar'}
      aria-expanded={open}
      className={cx(styles.toggle, className)}
      {...rest}
    >
      <span className={styles.logo}>{logo}</span>
      {open && title}
    </button>
  );
}

type ItemBase = { icon?: Icon; label: string; selected?: boolean; className?: string };
export type SidebarItemProps = ItemBase &
  (
    | ({ href: string } & AnchorHTMLAttributes<HTMLAnchorElement>)
    | ({ href?: undefined } & ButtonHTMLAttributes<HTMLButtonElement>)
  );

/** One menu entry. Pass `href` to make it a link, otherwise it is a button. When the sidebar is narrow only the icon shows. */
export function SidebarItem({ icon, label, selected, className, ...rest }: SidebarItemProps) {
  const { open } = useContext(Ctx);
  const content = (
    <>
      {icon && (
        <span className={styles.icon}>
          <PxIcon icon={icon} size={24} weight={selected ? 'fill' : 'regular'} />
        </span>
      )}
      {(open || !icon) && <span className={styles.label}>{label}</span>}
    </>
  );
  const common = {
    className: cx(styles.item, className),
    'aria-current': selected ? ('page' as const) : undefined,
    title: open ? undefined : label,
  };
  if ('href' in rest && rest.href !== undefined) {
    const { href, ...anchor } = rest as AnchorHTMLAttributes<HTMLAnchorElement>;
    return (
      <a href={href} {...common} {...anchor}>
        {content}
      </a>
    );
  }
  const { type = 'button', ...button } = rest as ButtonHTMLAttributes<HTMLButtonElement>;
  return (
    <button type={type} aria-label={open ? undefined : label} {...common} {...button}>
      {content}
    </button>
  );
}

/** An item that opens a sub menu. Shows three dots at the end. */
export function SidebarMenuItem({
  onClick,
  ...rest
}: Omit<SidebarItemProps, 'href'> & {
  onClick?: ButtonHTMLAttributes<HTMLButtonElement>['onClick'];
}) {
  const { open } = useContext(Ctx);
  return (
    <button
      type="button"
      aria-haspopup="menu"
      aria-current={rest.selected ? 'page' : undefined}
      aria-label={open ? undefined : rest.label}
      title={open ? undefined : rest.label}
      className={cx(styles.item, rest.className)}
      onClick={onClick}
    >
      {rest.icon && (
        <span className={styles.icon}>
          <PxIcon icon={rest.icon} size={24} weight={rest.selected ? 'fill' : 'regular'} />
        </span>
      )}
      {open && <span className={styles.label}>{rest.label}</span>}
      {open && (
        <span className={styles.menu}>
          <PxIcon icon={DotsThreeVertical} size={24} />
        </span>
      )}
    </button>
  );
}

/** The rounded box that holds the SidebarSubItem entries. */
export function SidebarSubMenu({
  className,
  children,
  label,
}: {
  className?: string;
  children: ReactNode;
  label?: string;
}) {
  return (
    <div role="group" aria-label={label} className={cx(styles.sub, className)}>
      {children}
    </div>
  );
}

export function SidebarSubItem({
  label,
  selected,
  className,
  ...rest
}: { label: string; selected?: boolean } & ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-current={selected ? 'page' : undefined}
      className={cx(styles.item, styles.subItem, className)}
      {...rest}
    >
      <span className={styles.label}>{label}</span>
    </button>
  );
}
