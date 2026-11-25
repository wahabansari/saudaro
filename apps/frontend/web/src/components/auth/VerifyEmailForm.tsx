'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { AuthField } from './AuthField';

const schema = z.object({ code: z.string().regex(/^\d{6}$/, 'Enter the 6-digit code') });
type VerifyEmailData = z.infer<typeof schema>;

export function VerifyEmailForm() {
  const [notice, setNotice] = useState<string | null>(null);
  const form = useForm<VerifyEmailData>({ resolver: zodResolver(schema), defaultValues: { code: '' } });
  const { errors, isSubmitting } = form.formState;

  const onSubmit = () => {
    setNotice('Code checking is not connected yet. Accounts are active right after sign-up.');
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
      <AuthField
        label="Verification code"
        icon="shield"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={6}
        placeholder="6-digit code"
        error={errors.code?.message}
        {...form.register('code')}
      />
      {notice && (
        <Alert tone="info" title="Not verified">
          {notice}
        </Alert>
      )}
      <Button type="submit" size="lg" loading={isSubmitting} className="w-full">
        Verify email
      </Button>
      <p className="text-center text-sm">
        <Link href="/login" className="sa-link">Back to log in</Link>
      </p>
    </form>
  );
}
