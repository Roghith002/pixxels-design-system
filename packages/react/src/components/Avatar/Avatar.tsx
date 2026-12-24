import type { HTMLAttributes, ReactNode } from 'react';
import { PxIcon, User, type Icon } from '@pixxels/icons';
import { cx } from '../../utils/cx';
import styles from './Avatar.module.css';

export type AvatarSize = 'lg' | 'md' | 'sm';
const iconSize = { lg: 32, md: 24, sm: 20 } as const;

export interface AvatarProps extends Omit<HTMLAttributes<HTMLSpanElement>, 'children'> {
  /** Photo address. If set, the photo is shown. */
  src?: string;
  /** Alt text for the photo, or the person's name (used to make initials when there is no photo). */
  name?: string;
  /** Initials to show when there is no photo, for example "AB". Made from `name` if left out. */
  initials?: string;
  /** Icon to show when there is no photo and no initials. Default is a person. */
  icon?: Icon;
  /** lg = 48px, md = 40px, sm = 32px. Default "md". */
  size?: AvatarSize;
}

export function initialsOf(name?: string) {
  if (!name) return '';
  const parts = name.trim().split(/\s+/);
  return (
    (parts[0]?.[0] ?? '') + (parts.length > 1 ? (parts.at(-1)?.[0] ?? '') : '')
  ).toUpperCase();
}

/** Shows a photo, else initials, else an icon (a person by default). */
export function Avatar({
  src,
  name,
  initials,
  icon = User,
  size = 'md',
  className,
  ...rest
}: AvatarProps) {
  const text = initials ?? initialsOf(name);
  const cls = cx('px-root', styles.avatar, styles[size], src && styles.image, className);
  if (src) {
    return (
      <span className={cls} {...rest}>
        <img src={src} alt={name ?? ''} />
      </span>
    );
  }
  return (
    <span className={cls} role={name ? 'img' : undefined} aria-label={name} {...rest}>
      {text ? (
        <span aria-hidden={name ? true : undefined}>{text}</span>
      ) : (
        <PxIcon icon={icon} size={iconSize[size]} />
      )}
    </span>
  );
}

export interface LabelledAvatarProps extends AvatarProps {
  /** Second line, usually an email. */
  secondary?: ReactNode;
}

/** An avatar with the person's name and a second line next to it. */
export function LabelledAvatar({
  name,
  secondary,
  size,
  src,
  initials,
  className,
  ...rest
}: LabelledAvatarProps) {
  return (
    <span
      className={cx(
        'px-root',
        styles.labelled,
        size === 'lg' ? undefined : size === 'sm' ? styles.labelledSm : styles.labelledMd,
        className,
      )}
      {...rest}
    >
      {/* The name is written next to the avatar, so the avatar itself is hidden from screen readers. */}
      <Avatar src={src} initials={initials ?? initialsOf(name)} size={size} aria-hidden="true" />
      <span className={styles.text}>
        <span className={styles.name}>{name}</span>
        {secondary && <span className={styles.secondary}>{secondary}</span>}
      </span>
    </span>
  );
}

export interface AvatarGroupProps extends HTMLAttributes<HTMLSpanElement> {
  children: ReactNode;
}

/** Avatars that overlap each other. */
export function AvatarGroup({ className, children, ...rest }: AvatarGroupProps) {
  return (
    <span role="group" className={cx('px-root', styles.group, className)} {...rest}>
      {children}
    </span>
  );
}
