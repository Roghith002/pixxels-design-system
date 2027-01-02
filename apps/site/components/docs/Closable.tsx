'use client';
import { Alert, Toast, type AlertProps, type ToastProps } from '@pixxels/react';

/**
 * Alert and Toast for the server-rendered docs pages. A page that is not a client component
 * cannot hand a function to Alert, so this wrapper adds the close icon every Alert and Toast
 * on this site must show. The close does nothing here, because the examples are static.
 */
const noop = () => undefined;
export function DocAlert(props: AlertProps) {
  return <Alert onClose={noop} {...props} />;
}
export function DocToast(props: ToastProps) {
  return <Toast onClose={noop} {...props} />;
}
