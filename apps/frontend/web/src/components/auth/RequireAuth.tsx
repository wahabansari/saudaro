'use client';

import { useEffect, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { PageLoader } from '@/components/ui/PageLoader';

/** Where a user lands after signing in without a specific page to return to. */
export const DEFAULT_LANDING = '/';

/** The page to return to after sign-in: only paths of this site are accepted (never another origin). */
export function safeNext(value: string | null): string | null {
  return value && value.startsWith('/') && !value.startsWith('//') && !value.startsWith('/login') ? value : null;
}

/**
 * Guards a page that needs a signed-in user. While the session is being read, and for anonymous visitors, only the
 * loader shows and the page content never renders; anonymous visitors are sent to /login and come back afterwards.
 */
export function RequireAuth({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isLoading, isAuthenticated } = useAuth();

  useEffect(() => {
    if (isLoading || isAuthenticated) return;
    const here = `${pathname}${window.location.search}`;
    router.replace(`/login?next=${encodeURIComponent(here)}`);
  }, [isLoading, isAuthenticated, pathname, router]);

  if (isLoading || !isAuthenticated) return <PageLoader label="Checking your session" />;
  return <>{children}</>;
}
