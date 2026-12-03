'use client';

import * as DropdownMenu from '@radix-ui/react-dropdown-menu';
import { useRouter } from 'next/navigation';
import { Icon } from '@/icons';
import { useAuth } from '@/hooks/useAuth';
import { initialsOf } from '@/lib/marketplace/format';
import { useMarketplace } from '@/lib/marketplace/store';

const PROFILE_LINKS = [
  { href: '/profile', label: 'My profile', icon: 'user' },
  { href: '/products', label: 'My listings', icon: 'package' },
  { href: '/wishlist', label: 'My wishlist', icon: 'star' },
  { href: '/store', label: 'My store', icon: 'building' },
  { href: '/company', label: 'Company profile', icon: 'building' },
  { href: '/documents', label: 'Documents', icon: 'folder' },
  { href: '/verification', label: 'Verification', icon: 'shield' },
  { href: '/settings', label: 'Settings', icon: 'gear' },
] as const;

const titleCase = (value: string) => value.replace(/\b\p{L}/gu, (letter) => letter.toUpperCase());

export function ProfileMenu() {
  const router = useRouter();
  const profile = useMarketplace((state) => state.profile);
  const { logout, user } = useAuth();
  const fromEmail = titleCase((user?.email ?? '').split('@')[0]?.replace(/[._-]+/g, ' ') ?? '');
  const fullName = profile.name.trim().replace(/\s+/g, ' ') || fromEmail;
  const [firstName = '', ...rest] = fullName.split(' ');
  const lastName = rest.join(' ');
  const displayName = fullName || 'Your account';

  const signOut = async () => {
    await logout();
    router.replace('/login');
  };

  return (
    <DropdownMenu.Root modal={false}>
      <DropdownMenu.Trigger asChild>
        <button type="button" className="sa-avatar sa-iconbtn data-[state=closed]:![animation:none]" aria-label="Open profile menu">
          {initialsOf(profile.name.trim() || fromEmail)}
        </button>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content align="end" sideOffset={10} className="sa-menu z-dropdown min-w-60 p-1">
          <div className="px-3 py-2">
            <strong className="block truncate" title={displayName}>{displayName}</strong>
            {lastName && <span className="sr-only">{`First name ${firstName}, last name ${lastName}`}</span>}
            {profile.companyName && <span className="block truncate text-sm text-grey-600">{profile.companyName}</span>}
            <span className="block truncate text-sm text-grey-600">{user?.email}</span>
          </div>
          <DropdownMenu.Separator className="my-1 h-px bg-grey-200" />
          {PROFILE_LINKS.map((link) => (
            <DropdownMenu.Item key={link.href} asChild>
              <a href={link.href} className="sa-menu__item outline-none data-[highlighted]:bg-grey-100">
                <Icon name={link.icon} size={18} />
                {link.label}
              </a>
            </DropdownMenu.Item>
          ))}
          <DropdownMenu.Separator className="my-1 h-px bg-grey-200" />
          <DropdownMenu.Item className="sa-menu__item outline-none data-[highlighted]:bg-grey-100" onSelect={signOut}>
            <Icon name="sign-out" size={18} />
            Sign out
          </DropdownMenu.Item>
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
}
