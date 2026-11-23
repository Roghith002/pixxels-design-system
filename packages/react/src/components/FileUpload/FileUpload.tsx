import { useId, useRef, useState, type DragEvent, type ReactNode } from 'react';
import { PxIcon, CloudArrowUp, FileText, CheckCircle, WarningCircle, X } from '@pixxels/icons';
import { Button } from '../Button';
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
  buttonLabel = 'Browse',
  className,
}: FileUploadProps) {
  const id = useId();
  const input = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const onDrop = (e: DragEvent) => {
    e.preventDefault();
    setDragging(false);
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
          if (!disabled) setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
      >
        <span className={styles.badge}>
          <PxIcon icon={CloudArrowUp} size={32} />
        </span>
        <div>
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
        <Button
          variant="outline"
          size="sm"
          disabled={disabled}
          onClick={() => input.current?.click()}
        >
          {buttonLabel}
        </Button>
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
              <span className={styles.fileIcon}>
                <PxIcon icon={f.status === 'error' ? WarningCircle : FileText} size={24} />
              </span>
              <span className={styles.fileBody}>
                <span className={styles.fileName}>{f.name}</span>
                <span className={cx(styles.fileMeta, f.status === 'error' && styles.fileMetaError)}>
                  {f.status === 'error' ? (f.errorMessage ?? 'Upload failed') : f.sizeLabel}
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
              </span>
              {f.status === 'uploaded' && (
                <span className={styles.done}>
                  <PxIcon icon={CheckCircle} size={24} weight="fill" label="Uploaded" />
                </span>
              )}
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
