'use client';

import { createContext, useContext, useCallback, useState, useEffect } from 'react';
import type { ApiClient, TokenPair, Viewer } from '@/lib/api-client';

export interface AuthUser {
  userId: string;
  companyId?: string;
  accessToken: string;
  refreshToken: string;
  permissions: string[];
}

interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, locale?: string) => Promise<void>;
  refresh: (companyId?: string) => Promise<void>;
  logout: () => Promise<void>;
  setToken: (token: string) => void;
  hasPermission: (permission: string) => boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

function saveSession(tokens: TokenPair, viewer: Viewer) {
  localStorage.setItem('saudaro_access_token', tokens.accessToken);
  localStorage.setItem('saudaro_refresh_token', tokens.refreshToken);
  localStorage.setItem('saudaro_user_id', viewer.userId);
  if (viewer.companyId) localStorage.setItem('saudaro_company_id', viewer.companyId);
  else localStorage.removeItem('saudaro_company_id');
  localStorage.setItem('saudaro_permissions', JSON.stringify(viewer.permissions));
}

function toAuthUser(tokens: TokenPair, viewer: Viewer): AuthUser {
  return {
    userId: viewer.userId,
    companyId: viewer.companyId ?? undefined,
    accessToken: tokens.accessToken,
    refreshToken: tokens.refreshToken,
    permissions: viewer.permissions,
  };
}

export function AuthProvider({ children, apiClient }: { children: React.ReactNode; apiClient: ApiClient }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('saudaro_access_token');
    const refreshToken = localStorage.getItem('saudaro_refresh_token');
    if (token) {
      setUser({
        userId: localStorage.getItem('saudaro_user_id') || '',
        companyId: localStorage.getItem('saudaro_company_id') || undefined,
        accessToken: token,
        refreshToken: refreshToken || '',
        permissions: JSON.parse(localStorage.getItem('saudaro_permissions') || '[]'),
      });
    }
    setIsLoading(false);
  }, []);

  const setToken = useCallback((newToken: string) => {
    localStorage.setItem('saudaro_access_token', newToken);
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    const tokens = await apiClient.login(email, password);
    const viewer = await apiClient.viewer(tokens.accessToken);
    saveSession(tokens, viewer);
    setUser(toAuthUser(tokens, viewer));
  }, [apiClient]);

  const register = useCallback(async (email: string, password: string, locale = 'en') => {
    await apiClient.register(email, password, locale);
  }, [apiClient]);

  const refresh = useCallback(async (companyId?: string) => {
    const refreshToken = localStorage.getItem('saudaro_refresh_token');
    if (!refreshToken) throw new Error('Your session has expired. Sign in again.');

    const tokens = await apiClient.refresh(refreshToken, companyId);
    const viewer = await apiClient.viewer(tokens.accessToken);
    saveSession(tokens, viewer);
    setUser(toAuthUser(tokens, viewer));
  }, [apiClient]);

  const logout = useCallback(async () => {
    const refreshToken = localStorage.getItem('saudaro_refresh_token');
    if (refreshToken) {
      try {
        await apiClient.logout(refreshToken);
      } catch {
        // Best-effort server logout: the local session is cleared below either way.
      }
    }

    localStorage.removeItem('saudaro_access_token');
    localStorage.removeItem('saudaro_refresh_token');
    localStorage.removeItem('saudaro_user_id');
    localStorage.removeItem('saudaro_company_id');
    localStorage.removeItem('saudaro_permissions');

    setUser(null);
  }, [apiClient]);

  const hasPermission = useCallback((permission: string) => {
    if (!user) return false;
    return user.permissions.includes(permission);
  }, [user]);

  const value = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    register,
    refresh,
    logout,
    setToken,
    hasPermission,
  };

  return (
    <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}
