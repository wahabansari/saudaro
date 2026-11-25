'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/hooks/useAuth';
import { apiClient } from '@/providers/SaudaroProvider';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';

const COUNTRY_CODES = ['SA', 'AE', 'US', 'GB', 'SG', 'IN', 'PK', 'EG'] as const;

const companySchema = z.object({
  legalName: z.string().trim().min(2, 'Company name must be at least 2 characters'),
  countryCode: z.enum(COUNTRY_CODES, { error: 'Select a country' }),
});

type CompanyFormData = z.infer<typeof companySchema>;

/** Creates the company, then refreshes the session so the new company becomes the active one. */
export function CreateCompanyForm() {
  const router = useRouter();
  const { user, refresh } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const form = useForm<CompanyFormData>({
    resolver: zodResolver(companySchema),
    defaultValues: { legalName: '', countryCode: 'SA' },
  });

  const onSubmit = async (data: CompanyFormData) => {
    setError(null);
    if (!user?.userId) {
      setError('Your session has expired. Sign in again.');
      return;
    }
    try {
      const company = await apiClient.createCompany(data.legalName, data.countryCode, crypto.randomUUID());
      await refresh(company.id);
      router.push('/rfqs');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Could not create the company. Please try again.');
    }
  };

  return (
    <Card className="mx-auto w-full max-w-lg">
      <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4" noValidate>
        <Input
          label="Legal company name"
          placeholder="Acme Trading LLC"
          error={form.formState.errors.legalName?.message}
          {...form.register('legalName')}
        />
        <Select
          label="Country of registration"
          options={[...COUNTRY_CODES]}
          value={form.watch('countryCode')}
          onValueChange={(value) => form.setValue('countryCode', value as CompanyFormData['countryCode'])}
          error={form.formState.errors.countryCode?.message}
        />
        {error && (
          <Alert tone="danger" title="Company not created">
            {error}
          </Alert>
        )}
        <Button type="submit" loading={form.formState.isSubmitting}>
          Create company
        </Button>
      </form>
    </Card>
  );
}
