'use client';

import { AuthProvider } from '@/hooks/useAuth';
import { ApiClient } from '@/lib/api-client';
import { type ReactNode } from 'react';

const apiClient = new ApiClient(
  process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000',
  () => typeof window !== 'undefined' ? localStorage.getItem('saudaro_access_token') : null
);

export function SaudaroProvider({ children }: { children: ReactNode }) {
  return (
    <AuthProvider apiClient={apiClient}>
      {children}
    </AuthProvider>
  );
}

export { apiClient };