'use client';
import { ToastProvider } from './ui';
import type { ReactNode } from 'react';

export function Providers({ children }: { children: ReactNode }) {
  return <ToastProvider position="bottom">{children}</ToastProvider>;
}
