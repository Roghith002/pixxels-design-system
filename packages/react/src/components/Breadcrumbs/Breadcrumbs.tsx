import { useState, type MouseEventHandler } from 'react';
import { PxIcon, CaretRight, DotsThree } from '@pixxels/icons';
import { cx } from '../../utils/cx';
import styles from './Breadcrumbs.module.css';

export interface BreadcrumbItem {
  label: string;
  /** Link address. The last item is the current page and is not a link. */
  href?: string;
  onClick?: MouseEventHandler<HTMLElement>;
}

export interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  /** lg = 20px text, sm = 14px text. Default "sm". */
  size?: 'lg' | 'sm';
  /** If there are more items than this, the middle ones are folded into a "..." button. */
  maxItems?: number;
  className?: string;
}

export function Breadcrumbs({ items, size = 'sm', maxItems, className }: BreadcrumbsProps) {
  const [expanded, setExpanded] = useState(false);
  const iconSize = size === 'lg' ? 24 : 20;
  const fold = !expanded && maxItems !== undefined && items.length > maxItems && maxItems >= 2;
  const keepEnd = fold ? maxItems! - 1 : 0;
  const visible: (BreadcrumbItem | 'more')[] = fold
    ? [items[0]!, 'more', ...items.slice(items.length - keepEnd)]
    : items;
  const lastIndex = visible.length - 1;

  return (
    <nav aria-label="Breadcrumb" className={cx('px-root', styles.nav, styles[size], className)}>
      <ol className={styles.list}>
        {visible.map((item, i) => (
          <li key={item === 'more' ? 'more' : `${item.label}-${i}`} className={styles.item}>
            {i > 0 && (
              <span className={styles.sep} aria-hidden="true">
                <PxIcon icon={CaretRight} size={iconSize} />
              </span>
            )}
            {item === 'more' ? (
              <button
                type="button"
                className={styles.more}
                aria-label="Show hidden pages"
                onClick={() => setExpanded(true)}
              >
                <PxIcon icon={DotsThree} size={iconSize} />
              </button>
            ) : i === lastIndex ? (
              <span className={cx(styles.link, styles.current)} aria-current="page">
                {item.label}
              </span>
            ) : item.href ? (
              <a className={styles.link} href={item.href} onClick={item.onClick}>
                {item.label}
              </a>
            ) : (
              <button type="button" className={styles.link} onClick={item.onClick}>
                {item.label}
              </button>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
