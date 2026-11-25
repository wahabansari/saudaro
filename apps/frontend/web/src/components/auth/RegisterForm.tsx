'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useAuth } from '@/hooks/useAuth';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Icon } from '@/icons';
import { AuthField } from './AuthField';

const registerSchema = z
  .object({
    accountType: z.enum(['importer', 'exporter'], { error: 'Choose importer or exporter' }),
    email: z.string().trim().email('Enter a valid email address'),
    password: z.string().min(8, 'Use at least 8 characters'),
    confirmPassword: z.string(),
    acceptTerms: z.boolean().refine((value) => value, 'Accept the terms to continue'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type RegisterFormData = z.infer<typeof registerSchema>;

const ACCOUNT_TYPES = [
  { value: 'importer', label: 'Importer', hint: 'I buy products and publish RFQs' },
  { value: 'exporter', label: 'Exporter', hint: 'I sell products and respond to RFQs' },
] as const;

export function RegisterForm() {
  const router = useRouter();
  const { register: registerAccount } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const form = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
    defaultValues: { accountType: 'importer', email: '', password: '', confirmPassword: '', acceptTerms: false },
  });
  const { errors, isSubmitting } = form.formState;

  const onSubmit = async (data: RegisterFormData) => {
    setError(null);
    try {
      await registerAccount(data.email, data.password);
      localStorage.setItem('saudaro_account_type', data.accountType);
      router.push('/login');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed. Please try again.');
    }
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5" noValidate>
      <fieldset className="flex flex-col gap-3" style={{ border: 0, padding: 0, margin: 0 }}>
        <legend className="sa-label" style={{ marginBottom: '8px' }}>I want to join as</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          {ACCOUNT_TYPES.map((type) => (
            <label
              key={type.value}
              className="sa-card cursor-pointer gap-3 p-3.5 has-[:checked]:border-[var(--action)] has-[:checked]:bg-[var(--action-soft)]"
              style={{ display: 'flex', alignItems: 'flex-start' }}
            >
              <input type="radio" value={type.value} className="peer sr-only" {...form.register('accountType')} />
              <span className="mt-0.5 h-5 w-5 shrink-0 rounded-full border border-[var(--control-border)] bg-white peer-checked:border-[6px] peer-checked:border-white peer-checked:bg-[var(--action)] peer-checked:shadow-[0_0_0_1px_var(--action)]" />
              <span style={{ display: 'grid', gap: '2px' }}>
                <strong style={{ font: '600 15px/22px var(--font-sans)' }}>{type.label}</strong>
                <span className="sa-muted" style={{ font: '400 13px/18px var(--font-sans)' }}>{type.hint}</span>
              </span>
            </label>
          ))}
        </div>
        {errors.accountType && (
          <p className="sa-error" role="alert">{errors.accountType.message}</p>
        )}
      </fieldset>
      <AuthField
        label="Work email"
        icon="mail"
        type="email"
        autoComplete="email"
        placeholder="name@company.com"
        error={errors.email?.message}
        {...form.register('email')}
      />
      <AuthField
        label="Password"
        icon="lock"
        revealable
        autoComplete="new-password"
        placeholder="At least 8 characters"
        error={errors.password?.message}
        {...form.register('password')}
      />
      <AuthField
        label="Confirm password"
        icon="lock"
        revealable
        autoComplete="new-password"
        placeholder="Repeat your password"
        error={errors.confirmPassword?.message}
        {...form.register('confirmPassword')}
      />
      <div className="flex flex-col gap-1">
        <label className="sa-check">
          <input type="checkbox" {...form.register('acceptTerms')} />
          <span className="sa-check__box">
            <Icon name="check" size={20} />
          </span>
          I agree to the terms and privacy policy
        </label>
        {errors.acceptTerms && (
          <p className="sa-error" role="alert">{errors.acceptTerms.message}</p>
        )}
      </div>
      {error && (
        <Alert tone="danger" title="Registration failed">
          {error}
        </Alert>
      )}
      <Button type="submit" size="lg" loading={isSubmitting} className="w-full">
        Create account
      </Button>
      <p className="text-center text-sm">
        Already registered? <Link href="/login" className="sa-link">Log in</Link>
      </p>
    </form>
  );
}
