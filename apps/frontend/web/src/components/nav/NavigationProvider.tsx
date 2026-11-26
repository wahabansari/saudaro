'use client';

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { fetchNavigation } from '@/lib/catalog/api';
import type { Navigation } from '@/lib/catalog/types';

const NavigationContext = createContext<Navigation | null>(null);

/**
 * Holds the header navigation (menus and categories from the catalog API). The root layout fetches it on the
 * server so the first paint already has the menus; when that fetch failed (backend down) the provider retries
 * once in the browser.
 */
export function NavigationProvider({ initial, children }: { initial: Navigation | null; children: ReactNode }) {
  const [navigation, setNavigation] = useState<Navigation | null>(initial);

  useEffect(() => {
    if (initial) return;
    const controller = new AbortController();
    fetchNavigation(controller.signal)
      .then(setNavigation)
      .catch(() => undefined); // The header simply stays without menus until the backend is reachable.
    return () => controller.abort();
  }, [initial]);

  return <NavigationContext.Provider value={navigation}>{children}</NavigationContext.Provider>;
}

/** The loaded navigation, or null while it is unavailable. */
export const useNavigation = (): Navigation | null => useContext(NavigationContext);
