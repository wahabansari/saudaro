'use client';

import { useEffect, type ReactNode } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { hydrateMarketplace, useMarketplace } from '@/lib/marketplace/store';
import { initialsOf } from '@/lib/marketplace/format';
import type { IconName } from '@/icons';
import { Button } from '@/components/ui/Button';
import { PageLoader } from '@/components/ui/PageLoader';
import { Sidebar } from '@/components/ui/Sidebar';

type NavSection = { label: string; items: { href: string; label: string; icon: IconName }[] };

// These pages render their own design-canvas chrome, so the sidebar is not shown on them.
const OWN_CHROME_ROUTES = ['/rfqs', '/account'];

const NAV_SECTIONS: NavSection[] = [
  {
    label: 'Trade',
    items: [
      { href: '/rfqs', label: 'RFQs', icon: 'clipboard' },
      { href: '/quotations', label: 'Quotations', icon: 'receipt' },
      { href: '/products', label: 'Products', icon: 'package' },
      { href: '/documents', label: 'Documents', icon: 'folder' },
    ],
  },
  {
    label: 'Company',
    items: [
      { href: '/company', label: 'Company profile', icon: 'user' },
      { href: '/verification', label: 'Verification', icon: 'shield' },
      { href: '/settings', label: 'Settings', icon: 'gear' },
    ],
  },
  {
    label: 'Explore',
    items: [{ href: '/catalog', label: 'Catalog', icon: 'store' }],
  },
];

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const { isLoading, isAuthenticated, logout } = useAuth();
  const profile = useMarketplace((state) => state.profile);

  useEffect(() => {
    hydrateMarketplace();
  }, []);

  const ownChrome = OWN_CHROME_ROUTES.includes(pathname);

  useEffect(() => {
    if (!isLoading && !isAuthenticated && !ownChrome) router.replace('/login');
  }, [isLoading, isAuthenticated, ownChrome, router]);

  if (ownChrome) return <>{children}</>;
  if (isLoading || !isAuthenticated) return <PageLoader label="Loading workspace" />;

  const sections = NAV_SECTIONS.map((section) => ({
    label: section.label,
    items: section.items.map((item) => ({ ...item, current: pathname.startsWith(item.href) })),
  }));

  const signOut = async () => {
    await logout();
    router.replace('/login');
  };

  return (
    <div className="flex min-h-screen bg-grey-50">
      <Sidebar
        sections={sections}
        user={{ initials: initialsOf(profile.name), name: profile.name, role: profile.jobTitle || 'Member' }}
        className="sticky top-0 h-screen shrink-0"
      />
      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex justify-end px-[clamp(1rem,3vw,2.5rem)] pt-4">
          <Button variant="ghost" onClick={signOut}>
            Sign out
          </Button>
        </div>
        <main id="main" className="min-w-0 flex-1 px-[clamp(1rem,3vw,2.5rem)] py-6">
          {children}
        </main>
      </div>
    </div>
  );
}
