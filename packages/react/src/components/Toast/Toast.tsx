import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type HTMLAttributes,
  type MouseEventHandler,
  type ReactNode,
} from 'react';
import {
  PxIcon,
  CheckCircle,
  Warning,
  WarningCircle,
  Diamond,
  Info,
  X,
  type Icon,
} from '@pixxels/icons';
import { cx } from '../../utils/cx';
import styles from './Toast.module.css';

export type ToastStatus = 'neutral' | 'success' | 'warning' | 'error' | 'info';
const statusIcon: Record<ToastStatus, Icon> = {
  neutral: Diamond,
  success: CheckCircle,
  warning: WarningCircle,
  error: Warning,
  info: Info,
};

export interface ToastProps extends Omit<HTMLAttributes<HTMLDivElement>, 'children'> {
  status?: ToastStatus;
  /** Swap the status icon for any Phosphor icon, for example Bell. */
  icon?: Icon;
  /** Swap the close icon. Default X. */
  closeIcon?: Icon;
  /** The message. */
  children: ReactNode;
  /** A button shown on the right, for example Undo. */
  action?: ReactNode;
  /** Shows a close icon and calls this when it is clicked. */
  onClose?: MouseEventHandler<HTMLButtonElement>;
  closeLabel?: string;
}

/** The toast bar itself. Use `useToast()` to show toasts automatically. */
export function Toast({
  status = 'neutral',
  icon: iconOverride,
  closeIcon = X,
  children,
  action,
  onClose,
  closeLabel = 'Close',
  className,
  ...rest
}: ToastProps) {
  return (
    <div className={cx('px-root', styles.toast, styles[status], className)} {...rest}>
      <div className={styles.main}>
        <span className={styles.icon}>
          <PxIcon icon={iconOverride ?? statusIcon[status]} size={24} weight="fill" />
        </span>
        <p className={styles.message}>{children}</p>
      </div>
      {(action || onClose) && (
        <div className={styles.end}>
          {action}
          {onClose && (
            <button
              type="button"
              className={styles.close}
              aria-label={closeLabel}
              onClick={onClose}
            >
              <PxIcon icon={closeIcon} size={24} />
            </button>
          )}
        </div>
      )}
    </div>
  );
}

export interface ToastOptions {
  status?: ToastStatus;
  message: ReactNode;
  action?: ReactNode;
  /** Milliseconds before it hides. Default 5000. Use 0 to keep it until closed. */
  duration?: number;
}

interface Item extends ToastOptions {
  id: number;
}

interface ToastApi {
  /** Shows a toast and returns its id. */
  toast: (options: ToastOptions) => number;
  dismiss: (id: number) => void;
}

const Ctx = createContext<ToastApi | null>(null);

export function useToast(): ToastApi {
  const api = useContext(Ctx);
  if (!api) throw new Error('useToast must be used inside <ToastProvider>');
  return api;
}

function Timed({ item, onDismiss }: { item: Item; onDismiss: () => void }) {
  const [paused, setPaused] = useState(false);
  const duration = item.duration ?? 5000;
  useEffect(() => {
    if (paused || duration === 0) return;
    const t = setTimeout(onDismiss, duration);
    return () => clearTimeout(t);
  }, [paused, duration, onDismiss]);
  return (
    <li
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <Toast status={item.status} action={item.action} onClose={onDismiss} className={styles.enter}>
        {item.message}
      </Toast>
    </li>
  );
}

export interface ToastProviderProps {
  /** Where toasts appear. Default "top". */
  position?: 'top' | 'bottom';
  children: ReactNode;
}

/** Put once near the top of your app. Then call `useToast().toast({ message: 'Saved' })` anywhere. */
export function ToastProvider({ position = 'top', children }: ToastProviderProps) {
  const [items, setItems] = useState<Item[]>([]);
  const next = useRef(1);
  const dismiss = useCallback((id: number) => setItems((l) => l.filter((i) => i.id !== id)), []);
  const toast = useCallback((o: ToastOptions) => {
    const id = next.current++;
    setItems((l) => [...l, { ...o, id }]);
    return id;
  }, []);
  const api = useMemo(() => ({ toast, dismiss }), [toast, dismiss]);
  return (
    <Ctx.Provider value={api}>
      {children}
      <ul
        className={cx(styles.viewport, styles[position])}
        aria-live="polite"
        aria-label="Notifications"
      >
        {items.map((i) => (
          <Timed key={i.id} item={i} onDismiss={() => dismiss(i.id)} />
        ))}
      </ul>
    </Ctx.Provider>
  );
}
