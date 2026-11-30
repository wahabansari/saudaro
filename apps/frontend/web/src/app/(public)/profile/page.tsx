import type { Metadata } from 'next';
import { RequireAuth } from '@/components/auth/RequireAuth';
import { ProfileView } from '@/components/profile/ProfileView';

export const metadata: Metadata = { title: 'My profile' };

export default function ProfilePage() {
  return (
    <RequireAuth>
      <ProfileView />
    </RequireAuth>
  );
}
