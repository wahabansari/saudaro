'use client';

import type { ReactNode } from 'react';
import { usePathname } from 'next/navigation';
import '@/app/_artifact/site.css';
import { RequireAuth } from '@/components/auth/RequireAuth';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';

// These pages are design pages with their own header and footer.
const OWN_CHROME_ROUTES = ['/rfqs', '/account'];

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const ownChrome = OWN_CHROME_ROUTES.includes(pathname);

  return (
    <RequireAuth>
      {ownChrome ? (
        children
      ) : (
        <div className="flex min-h-screen flex-col bg-white">
          <SiteHeader surface="app" />
          {/* Same centred container as the public pages; each page's PageHeader band spans the full width. */}
          <main id="main" className="ws-main min-w-0 flex-1">
            <div className="wrap">{children}</div>
          </main>
          <SiteFooter />
        </div>
      )}
    </RequireAuth>
  );
}
