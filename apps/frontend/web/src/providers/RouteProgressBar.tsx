'use client';

import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { RouteProgress } from '@/components/ui/RouteProgress';

/** Delay before the top bar appears, so navigations under 120ms show nothing. */
const SHOW_DELAY_MS = 120;

/**
 * A 3px bar across the top while the next route loads. ViewTransitions dispatches "sa:navigating" when a
 * navigation starts; the bar hides when the pathname changes.
 */
export function RouteProgressBar() {
  const pathname = usePathname();
  const [active, setActive] = useState(false);
  const shownFor = useRef(pathname);

  useEffect(() => {
    if (shownFor.current === pathname) return;
    shownFor.current = pathname;
    setActive(false);
  }, [pathname]);

  useEffect(() => {
    let timer: number | undefined;
    const start = () => {
      timer = window.setTimeout(() => setActive(true), SHOW_DELAY_MS);
    };
    window.addEventListener('sa:navigating', start);
    return () => {
      window.removeEventListener('sa:navigating', start);
      window.clearTimeout(timer);
    };
  }, []);

  if (!active) return null;
  return (
    <div className="fixed inset-x-0 top-0 z-[70]">
      <RouteProgress label="Loading page" />
    </div>
  );
}
