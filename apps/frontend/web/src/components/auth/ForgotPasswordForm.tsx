'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { AuthField } from './AuthField';

const schema = z.object({ email: z.string().trim().email('Enter a valid email address') });
type ForgotPasswordData = z.infer<typeof schema>;

export function ForgotPasswordForm() {
  const [submitted, setSubmitted] = useState<string | null>(null);
  const form = useForm<ForgotPasswordData>({ resolver: zodResolver(schema), defaultValues: { email: '' } });
  const { errors, isSubmitting } = form.formState;

  const onSubmit = (data: ForgotPasswordData) => {
    setSubmitted(data.email);
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
      <AuthField
        label="Work email"
        icon="mail"
        type="email"
        autoComplete="email"
        placeholder="name@company.com"
        error={errors.email?.message}
        {...form.register('email')}
      />
      {submitted && (
        <Alert tone="info" title="No email sent">
          The password reset service is not connected yet, so no link was sent to {submitted}.
        </Alert>
      )}
      <Button type="submit" size="lg" loading={isSubmitting} className="w-full">
        Send reset link
      </Button>
      <p className="text-center text-sm">
        Remembered it? <Link href="/login" className="sa-link">Log in</Link>
      </p>
    </form>
  );
}
