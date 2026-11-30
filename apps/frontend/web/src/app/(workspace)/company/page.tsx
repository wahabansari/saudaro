'use client';

import { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/hooks/useAuth';
import { apiClient } from '@/providers/SaudaroProvider';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { PageHeader } from '@/components/ui/PageHeader';
import { updateProfile, useMarketplace } from '@/lib/marketplace/store';

type CompanyOption = { id: string; legalName: string; countryCode: string; roleKey: string };

const profileSchema = z.object({
  name: z.string().trim().min(2, 'Enter your name'),
  jobTitle: z.string().trim().max(80, 'Keep the job title under 80 characters'),
  companyName: z.string().trim().min(2, 'Enter the company name'),
});

type ProfileFormData = z.infer<typeof profileSchema>;

export default function AccountPage() {
  const profile = useMarketplace((state) => state.profile);
  const { user, refresh } = useAuth();
  const [companies, setCompanies] = useState<CompanyOption[]>([]);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [switchError, setSwitchError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  const form = useForm<ProfileFormData>({ resolver: zodResolver(profileSchema), values: profile });
  const { errors, isSubmitting } = form.formState;

  useEffect(() => {
    let active = true;
    apiClient
      .listMyCompanies()
      .then((list) => {
        if (active) setCompanies(list);
      })
      .catch((err: unknown) => {
        if (active) setLoadError(err instanceof Error ? err.message : 'Could not load your companies.');
      });
    return () => {
      active = false;
    };
  }, []);

  const onSave = (data: ProfileFormData) => {
    updateProfile(data);
    setSaved(true);
  };

  const switchCompany = async (companyId: string) => {
    setSwitchError(null);
    try {
      await refresh(companyId);
    } catch (err) {
      setSwitchError(err instanceof Error ? err.message : 'Could not switch company. Please try again.');
    }
  };

  return (
    <div className="flex max-w-5xl flex-col gap-8">
      <PageHeader title="Company profile" description="Keep your personal details and company identity up to date." />
      <Card className="flex flex-col gap-5">
        <div>
          <h2 className="text-h4">Your profile</h2>
          <p className="text-sm text-grey-600">This information appears across your authenticated workspace.</p>
        </div>
        <form onSubmit={form.handleSubmit(onSave)} noValidate className="flex flex-col gap-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input label="Full name" required error={errors.name?.message} {...form.register('name')} />
            <Input label="Job title" error={errors.jobTitle?.message} {...form.register('jobTitle')} />
          </div>
          <Input label="Company name" required error={errors.companyName?.message} {...form.register('companyName')} />
          {saved && (
            <Alert tone="success" title="Profile saved">
              Your details are updated.
            </Alert>
          )}
          <div>
            <Button type="submit" loading={isSubmitting}>
              Save profile
            </Button>
          </div>
        </form>
      </Card>
      <section aria-labelledby="companies-heading" className="flex flex-col gap-4">
        <h2 id="companies-heading" className="text-h4">
          Your companies
        </h2>
        {loadError && (
          <Alert tone="danger" title="Companies not loaded">
            {loadError}
          </Alert>
        )}
        {switchError && (
          <Alert tone="danger" title="Switch failed">
            {switchError}
          </Alert>
        )}
        {!loadError && companies.length === 0 && <p>No companies yet. Add one to start trading.</p>}
        <ul className="flex flex-col gap-3">
          {companies.map((company) => {
            const active = company.id === user?.companyId;
            return (
          <li key={company.id}>
                <Card className="flex flex-wrap items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="font-medium">{company.legalName}</p>
                    <p className="text-sm">{`${company.countryCode} · ${company.roleKey}`}</p>
                  </div>
                  {active ? (
                    <Button variant="secondary" disabled>
                      Active company
                    </Button>
                  ) : (
                    <Button variant="secondary" onClick={() => switchCompany(company.id)}>
                      Switch to this company
                    </Button>
                  )}
                </Card>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
