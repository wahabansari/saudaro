'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/hooks/useAuth';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { AuthField } from './AuthField';

const loginSchema = z.object({
  email: z.string().trim().email('Enter a valid email address'),
  password: z.string().min(1, 'Enter your password'),
});

type LoginFormData = z.infer<typeof loginSchema>;

/** Where a signed-in user lands: onboarding without a company, otherwise by account type. */
function landingPath(companyId: string | undefined) {
  if (!companyId) return '/onboarding';
  return localStorage.getItem('saudaro_account_type') === 'importer' ? '/catalog' : '/rfqs';
}

export function LoginForm() {
  const router = useRouter();
  const { user, login, isAuthenticated } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const form = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });
  const { errors, isSubmitting } = form.formState;

  useEffect(() => {
    if (isAuthenticated) router.replace(landingPath(user?.companyId));
  }, [isAuthenticated, user?.companyId, router]);

  const onSubmit = async (data: LoginFormData) => {
    setError(null);
    try {
      await login(data.email, data.password);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed. Please try again.');
    }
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
      <div className="flex flex-col gap-2">
        <AuthField
          label="Password"
          icon="lock"
          revealable
          autoComplete="current-password"
          placeholder="Enter your password"
          error={errors.password?.message}
          {...form.register('password')}
        />
        <div className="flex justify-end">
          <Link href="/forgot-password" className="sa-link" style={{ font: '400 14px/20px var(--font-sans)' }}>
            Forgot password?
          </Link>
        </div>
      </div>
      {error && (
        <Alert tone="danger" title="Sign-in failed">
          {error}
        </Alert>
      )}
      <Button type="submit" size="lg" loading={isSubmitting} className="w-full">
        Log in
      </Button>
      <p className="text-center text-sm">
        New to SAUDARO? <Link href="/register" className="sa-link">Create an account</Link>
      </p>
    </form>
  );
}
