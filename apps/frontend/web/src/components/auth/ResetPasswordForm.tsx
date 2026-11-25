'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { AuthField } from './AuthField';

const schema = z
  .object({
    password: z.string().min(8, 'Use at least 8 characters'),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type ResetPasswordData = z.infer<typeof schema>;

export function ResetPasswordForm() {
  const [notice, setNotice] = useState(false);
  const form = useForm<ResetPasswordData>({
    resolver: zodResolver(schema),
    defaultValues: { password: '', confirmPassword: '' },
  });
  const { errors, isSubmitting } = form.formState;

  const onSubmit = () => {
    setNotice(true);
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
      <AuthField
        label="New password"
        icon="lock"
        revealable
        autoComplete="new-password"
        placeholder="At least 8 characters"
        error={errors.password?.message}
        {...form.register('password')}
      />
      <AuthField
        label="Confirm new password"
        icon="lock"
        revealable
        autoComplete="new-password"
        placeholder="Repeat your new password"
        error={errors.confirmPassword?.message}
        {...form.register('confirmPassword')}
      />
      {notice && (
        <Alert tone="info" title="Password not changed">
          Setting a new password is not connected to the identity service yet.
        </Alert>
      )}
      <Button type="submit" size="lg" loading={isSubmitting} className="w-full">
        Update password
      </Button>
      <p className="text-center text-sm">
        <Link href="/login" className="sa-link">Back to log in</Link>
      </p>
    </form>
  );
}
