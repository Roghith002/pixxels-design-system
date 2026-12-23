import { PxIcon, ImageSquare } from '@pixxels/icons';
import { cx } from '../../utils/cx';
import styles from './TableImage.module.css';

export interface TableImageProps {
  /** One or more picture addresses. Leave empty to show a placeholder. */
  images?: string[];
  /** Describes the picture. Leave empty if the row already says the same in text. */
  alt?: string;
  className?: string;
}

/** A small picture for a table cell. Shows a placeholder with no image, one thumbnail, or a stack with a "+n" count. */
export function TableImage({ images = [], alt = '', className }: TableImageProps) {
  if (images.length === 0) {
    return (
      <span
        className={cx('px-root', styles.thumb, styles.placeholder, className)}
        role="img"
        aria-label={alt || 'No image'}
      >
        <PxIcon icon={ImageSquare} size={20} />
      </span>
    );
  }
  const extra = images.length - 1;
  return (
    <span className={cx('px-root', styles.stack, extra > 0 && styles.multi, className)}>
      <img className={styles.thumb} src={images[0]} alt={alt} />
      {extra > 0 && (
        <span
          className={styles.count}
          aria-label={`${extra} more ${extra === 1 ? 'image' : 'images'}`}
        >
          +{extra}
        </span>
      )}
    </span>
  );
}
