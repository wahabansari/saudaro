'use client';

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';
import { Switch } from '@/components/ui/Switch';
import { Tabs } from '@/components/ui/Tabs';
import { useAuth } from '@/hooks/useAuth';
import { setPreference, useMarketplace } from '@/lib/marketplace/store';

const PREFERENCES = [
  { key: 'rfq-updates', label: 'RFQ updates', description: 'Status changes on RFQs you published or quoted on' },
  { key: 'new-quotations', label: 'New quotations', description: 'When a seller sends a quotation on your RFQ' },
  { key: 'messages', label: 'Messages', description: 'New messages in a negotiation' },
  { key: 'deal-updates', label: 'Deal updates', description: 'When a quotation is accepted and a deal is created' },
  { key: 'marketing', label: 'Product news', description: 'Occasional updates about new features' },
];

function NotificationsPanel() {
  const prefs = useMarketplace((state) => state.prefs);

  return (
    <Card className="flex max-w-2xl flex-col gap-5">
      <ul className="flex flex-col gap-5">
        {PREFERENCES.map((preference) => (
          <li key={preference.key} className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="font-medium">{preference.label}</p>
              <p className="text-sm">{preference.description}</p>
            </div>
            <Switch
              aria-label={preference.label}
              checked={prefs[preference.key] ?? false}
              onChange={(event) => setPreference(preference.key, event.target.checked)}
            />
          </li>
        ))}
      </ul>
    </Card>
  );
}

function SecurityPanel() {
  const router = useRouter();
  const { logout } = useAuth();

  const signOut = async () => {
    await logout();
    router.replace('/login');
  };

  return (
    <Card className="flex max-w-2xl flex-col gap-4">
      <p>Signing out ends your session on this device. Your access token is not reused after sign-out.</p>
      <div>
        <Button variant="secondary" onClick={signOut}>
          Sign out of this device
        </Button>
      </div>
    </Card>
  );
}

export default function SettingsPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Settings" description="Choose what SAUDARO tells you about, and manage your session." />
      <Tabs
        defaultValue="notifications"
        items={[
          { value: 'notifications', label: 'Notifications', panel: <NotificationsPanel /> },
          { value: 'security', label: 'Security', panel: <SecurityPanel /> },
        ]}
      />
    </div>
  );
}
