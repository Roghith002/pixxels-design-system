import { useId, useRef, useState, type DragEvent, type ReactNode } from 'react';
import { PxIcon, File, WarningCircle, X } from '@pixxels/icons';
import { cx } from '../../utils/cx';
import styles from './FileUpload.module.css';

export interface UploadFile {
  /** Your own id for the file (used when it is removed). */
  id: string;
  name: string;
  /** Text under the name, for example "2.4 MB". */
  sizeLabel?: string;
  status: 'uploading' | 'uploaded' | 'error';
  /** 0 to 100, shown as a bar while uploading. */
  progress?: number;
  /** Shown instead of the size when status is "error". */
  errorMessage?: string;
}

export interface FileUploadProps {
  /** Called with the files the user chose or dropped. Your app does the real upload. */
  onFilesSelected: (files: File[]) => void;
  /** Files to list below the drop area. */
  files?: UploadFile[];
  /** Called when the close icon of a listed file is clicked. */
  onRemove?: (file: UploadFile) => void;
  title?: string;
  /** Grey text under the title, for example "Maximum file size is 5MB". */
  helpText?: ReactNode;
  /** Red message under the drop area (puts the whole area in the error look). */
  error?: string;
  /** File types, same format as the HTML accept attribute, for example ".pdf,.png". */
  accept?: string;
  multiple?: boolean;
  disabled?: boolean;
  /** Shows the drag-over look without a drag. Handy for documenting that state. */
  dragging?: boolean;
  buttonLabel?: string;
  className?: string;
}

/** A drop area with a Browse button and a list of files. It only reports files; your app uploads them. */
export function FileUpload({
  onFilesSelected,
  files = [],
  onRemove,
  title = 'Drag and drop file here',
  helpText,
  error,
  accept,
  multiple,
  disabled,
  dragging: forceDrag,
  buttonLabel = 'Browse files',
  className,
}: FileUploadProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [over, setOver] = useState(false);
  const dragging = forceDrag || over;

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setOver(false);
    if (disabled) return;
    const dropped = Array.from(e.dataTransfer.files);
    if (dropped.length) onFilesSelected(multiple ? dropped : dropped.slice(0, 1));
  };

  return (
    <div className={cx('px-root', styles.root, className)}>
      <div
        className={cx(
          styles.zone,
          dragging && styles.dragging,
          error && styles.invalid,
          disabled && styles.disabled,
        )}
        onDragOver={(e) => {
          e.preventDefault();
          if (!disabled) setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={onDrop}
      >
        <span className={styles.badge}>
          <UploadArt />
        </span>
        <div className={styles.text}>
          <p className={styles.title}>{title}</p>
          {helpText && <p className={styles.help}>{helpText}</p>}
        </div>
        <input
          ref={input}
          id={id}
          type="file"
          className={styles.native}
          accept={accept}
          multiple={multiple}
          disabled={disabled}
          tabIndex={-1}
          aria-hidden="true"
          onChange={(e) => {
            const chosen = Array.from(e.target.files ?? []);
            if (chosen.length) onFilesSelected(chosen);
            e.target.value = '';
          }}
        />
        <button
          type="button"
          className={styles.browse}
          disabled={disabled}
          onClick={() => input.current?.click()}
        >
          {buttonLabel}
        </button>
      </div>
      {error && (
        <p className={styles.error} role="alert">
          {error}
        </p>
      )}
      {files.length > 0 && (
        <ul className={styles.list}>
          {files.map((f) => (
            <li key={f.id} className={cx(styles.file, f.status === 'error' && styles.fileError)}>
              <span className={cx(styles.fileIcon, f.status === 'error' && styles.fileIconError)}>
                <PxIcon
                  icon={f.status === 'error' ? WarningCircle : File}
                  size={24}
                  weight={f.status === 'error' ? 'regular' : 'fill'}
                />
              </span>
              <span className={styles.fileBody}>
                <span className={styles.fileName}>{f.name}</span>
                <span className={cx(styles.fileMeta, f.status === 'error' && styles.fileMetaError)}>
                  {f.status === 'error' ? (f.errorMessage ?? 'Upload failed') : f.sizeLabel}
                </span>
              </span>
              {f.status === 'uploading' && (
                <span
                  className={styles.progress}
                  role="progressbar"
                  aria-label={`Uploading ${f.name}`}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={f.progress ?? 0}
                >
                  <span className={styles.bar} style={{ width: `${f.progress ?? 0}%` }} />
                </span>
              )}
              {f.status === 'uploaded' && <span className={styles.sr}>Uploaded</span>}
              {onRemove && (
                <button
                  type="button"
                  className={styles.remove}
                  aria-label={`Remove ${f.name}`}
                  onClick={() => onRemove(f)}
                >
                  <PxIcon icon={X} size={24} />
                </button>
              )}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** The picture in the drop area: three sheets of paper and an upload badge. */
function UploadArt() {
  return (
    <svg width="64" height="64" viewBox="0 0 64 64" aria-hidden="true" focusable="false">
      <g transform="rotate(-24 23.7 32.2)">
        <rect x="11.2" y="16.7" width="25" height="31" rx="3" fill="#B99DEC" />
        <rect x="14.2" y="19.7" width="13" height="1.5" rx="0.75" fill="#fff" />
        <rect x="14.2" y="22.7" width="7" height="1.5" rx="0.75" fill="#fff" />
      </g>
      <g transform="rotate(24 40.2 32.2)">
        <rect x="27.7" y="16.7" width="25" height="31" rx="3" fill="#C6AAF6" />
        <path d="M46 16.7 L52.7 23.4 H49 a3 3 0 0 1 -3 -3 Z" fill="#D6C3F9" />
      </g>
      <path
        d="M20.5 14.5 H38.5 L46.5 22.5 V47.5 a3 3 0 0 1 -3 3 H20.5 a3 3 0 0 1 -3 -3 V17.5 a3 3 0 0 1 3 -3 Z"
        fill="#7A3EED"
      />
      <path d="M38.5 14.5 L46.5 22.5 H41.5 a3 3 0 0 1 -3 -3 Z" fill="#D6C3F9" />
      <rect x="20.5" y="17.5" width="13" height="1.5" rx="0.75" fill="#fff" />
      <rect x="20.5" y="20.5" width="7" height="1.5" rx="0.75" fill="#fff" />
      <circle cx="32" cy="38" r="7" fill="#fff" />
      <g
        fill="none"
        stroke="#7A3EED"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M32 39.8 V34.2 M29.8 36.2 L32 34 L34.2 36.2" />
        <path d="M29 38.6 V40.6 H35 V38.6" />
      </g>
    </svg>
  );
}
