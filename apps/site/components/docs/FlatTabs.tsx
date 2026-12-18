'use client';
import { createContext, type ReactNode } from 'react';

/** When true, docs tabs print every panel one after another. Only the build-time AI export uses it. */
export const FlatTabsContext = createContext(false);

export function FlatTabs({ children }: { children: ReactNode }) {
  return <FlatTabsContext.Provider value={true}>{children}</FlatTabsContext.Provider>;
}
