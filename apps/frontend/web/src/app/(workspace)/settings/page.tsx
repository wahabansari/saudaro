'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent, type ReactNode } from 'react';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { toast } from '@/components/ui/Toast';
import { listingsApi } from '@/lib/listings/api';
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

/** One settings group: what it is about on the left, its controls on the right. */
function Section({ title, description, children }: { title: string; description: string; children: ReactNode }) {
  return (
    <section className="settings-section">
      <div className="settings-section__intro">
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <div className="min-w-0">{children}</div>
    </section>
  );
}

function NotificationsPanel() {
  const prefs = useMarketplace((state) => state.prefs);

  return (
    <Section title="Notifications" description="Choose what SAUDARO tells you about. Each switch is saved as soon as you change it.">
    <Card className="flex flex-col gap-5">
      <ul className="flex flex-col divide-y divide-grey-100">
        {PREFERENCES.map((preference) => (
          <li key={preference.key} className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0">
            <div className="min-w-0">
              <p className="font-medium">{preference.label}</p>
              <p className="text-sm">{preference.description}</p>
            </div>
            <Switch
              aria-label={preference.label}
              checked={prefs[preference.key] ?? false}
              onChange={(event) => {
                setPreference(preference.key, event.target.checked);
                toast({ tone: 'success', title: `${preference.label} ${event.target.checked ? 'on' : 'off'}` });
              }}
            />
          </li>
        ))}
      </ul>
    </Card>
    </Section>
  );
}

const MIN_PASSWORD = 12;
const MAX_PASSWORD = 128;
type PasswordErrors = Partial<Record<'current' | 'next' | 'confirm', string>>;

function checkPassword(current: string, next: string, confirm: string): PasswordErrors {
  const errors: PasswordErrors = {};
  if (!current) errors.current = 'Enter your current password.';
  if (next.length < MIN_PASSWORD) errors.next = `Use at least ${MIN_PASSWORD} characters.`;
  else if (next.length > MAX_PASSWORD) errors.next = `Use at most ${MAX_PASSWORD} characters.`;
  else if (next === current) errors.next = 'Choose a password different from the current one.';
  if (confirm !== next) errors.confirm = 'The two new passwords do not match.';
  return errors;
}

/** Changes the password. The server ends every session, so the user signs in again with the new password. */
function ChangePasswordForm() {
  const router = useRouter();
  const { logout, refresh } = useAuth();
  const [errors, setErrors] = useState<PasswordErrors>({});
  const [checked, setChecked] = useState(false);
  const [saving, setSaving] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);

  const read = (form: HTMLFormElement) => {
    const data = new FormData(form);
    return [String(data.get('current') ?? ''), String(data.get('next') ?? ''), String(data.get('confirm') ?? '')] as const;
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFailure(null);
    const [current, next, confirm] = read(event.currentTarget);
    const found = checkPassword(current, next, confirm);
    setChecked(true);
    setErrors(found);
    if (Object.keys(found).length > 0) return;
    setSaving(true);
    try {
      await listingsApi(() => refresh()).changePassword({ currentPassword: current, newPassword: next });
    } catch (cause) {
      setSaving(false);
      setFailure(cause instanceof Error ? cause.message : 'The password was not changed. Try again.');
      return;
    }
    toast({ tone: 'success', title: 'Password changed', text: 'Sign in again with your new password.' });
    await logout();
    router.replace('/login');
  }

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={onSubmit}
      onInput={(event) => {
        if (checked) setErrors(checkPassword(...read(event.currentTarget)));
      }}
      noValidate
    >
      {failure && <Alert tone="danger" title="Password not changed">{failure}</Alert>}
      <Input label="Current password" name="current" type="password" autoComplete="current-password" error={errors.current} />
      <div className="grid gap-4 sm:grid-cols-2">
        <Input label="New password" name="next" type="password" autoComplete="new-password" maxLength={MAX_PASSWORD} error={errors.next} />
        <Input label="Repeat new password" name="confirm" type="password" autoComplete="new-password" maxLength={MAX_PASSWORD} error={errors.confirm} />
      </div>
      <div>
        <Button type="submit" loading={saving}>Change password</Button>
      </div>
    </form>
  );
}

function SecurityPanel() {
  const router = useRouter();
  const { logout } = useAuth();

  const signOut = async () => {
    await logout();
    toast({ tone: 'info', title: 'Signed out' });
    router.replace('/login');
  };

  return (
    <div>
      <Section title="Change password" description={`At least ${MIN_PASSWORD} characters. Changing it signs you out on every device, so you sign in again with the new one.`}>
        <Card>
          <ChangePasswordForm />
        </Card>
      </Section>
      <Section title="Session" description="Signing out ends your session on this device. Your access token is not reused after sign-out.">
        <Card className="flex flex-wrap items-center justify-between gap-4">
          <p className="m-0 text-sm text-grey-600">You are signed in on this device.</p>
          <Button variant="secondary" onClick={signOut}>
            Sign out of this device
          </Button>
        </Card>
      </Section>
    </div>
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
