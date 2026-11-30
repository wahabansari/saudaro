'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from '@/icons';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import { useAuth } from '@/hooks/useAuth';
import { apiClient } from '@/providers/SaudaroProvider';
import type { Company } from '@/lib/api-client';
import { initialsOf } from '@/lib/marketplace/format';
import { updateProfile, useMarketplace } from '@/lib/marketplace/store';
import '@/app/_artifact/site.css';

const MIN_NAME_LENGTH = 2;
const ROLE_LABEL: Record<string, string> = { owner: 'Owner', admin: 'Admin', manager: 'Manager', member: 'Member', viewer: 'Viewer' };

/** The signed-in user's profile: personal details, the account and its permissions, companies, and sign out. */
export function ProfileView() {
  const router = useRouter();
  const { user, logout } = useAuth();
  const profile = useMarketplace((state) => state.profile);

  const [name, setName] = useState(profile.name);
  const [jobTitle, setJobTitle] = useState(profile.jobTitle);
  const [companyName, setCompanyName] = useState(profile.companyName);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [companies, setCompanies] = useState<Company[] | null>(null);
  const [companiesError, setCompaniesError] = useState<string | null>(null);

  // The profile is stored per browser and arrives after the page is mounted.
  useEffect(() => {
    setName(profile.name);
    setJobTitle(profile.jobTitle);
    setCompanyName(profile.companyName);
  }, [profile]);

  useEffect(() => {
    let cancelled = false;
    apiClient
      .listMyCompanies()
      .then((list) => {
        if (!cancelled) setCompanies(list);
      })
      .catch((cause: unknown) => {
        if (!cancelled) setCompaniesError(cause instanceof Error ? cause.message : 'Could not load your companies.');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSaved(false);
    if (name.trim().length < MIN_NAME_LENGTH) return setError('Enter your name (at least 2 characters).');
    setError(null);
    updateProfile({ name: name.trim(), jobTitle: jobTitle.trim(), companyName: companyName.trim() });
    setSaved(true);
  };

  const signOut = async () => {
    await logout();
    router.replace('/login');
  };

  return (
    <>
      <SiteHeader surface="app" />
      <main id="main">
        <div className="mesh-hero page-band" style={{ padding: '96px 0 32px' }}>
          <div className="mesh">
            <i />
            <i />
            <i />
          </div>
          <div className="wrap" style={{ position: 'relative', zIndex: 1 }}>
            <nav aria-label="Breadcrumb" style={{ paddingBottom: '14px' }}>
              <ol className="sa-crumb">
                <li><a href="/">Home</a></li>
                <li aria-current="page">My profile</li>
              </ol>
            </nav>
            <div style={{ display: 'flex', gap: '18px', alignItems: 'center', flexWrap: 'wrap' }}>
              <span className="sa-avatar sa-avatar--lg" style={{ width: '72px', height: '72px', fontSize: '24px' }}>{initialsOf(profile.name)}</span>
              <div>
                <h1 style={{ fontSize: '32px', lineHeight: '40px', margin: 0 }}>{profile.name}</h1>
                <p style={{ margin: '4px 0 0', font: '400 16px/24px var(--font-sans)' }}>
                  {[profile.jobTitle, profile.companyName].filter(Boolean).join(' · ')}
                </p>
              </div>
            </div>
          </div>
        </div>
        <section style={{ padding: '32px 0 64px', background: '#fff' }}>
          <div className="wrap" style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1.5fr) minmax(0,1fr)', gap: '16px', alignItems: 'start' }}>
            <form className="sa-card" onSubmit={save} noValidate style={{ display: 'grid', gap: '16px' }}>
              <div>
                <h2 style={{ font: '600 20px/28px var(--font-sans)', margin: 0 }}>Personal details</h2>
                <p className="sa-muted" style={{ margin: '4px 0 0' }}>Shown to the people you trade with.</p>
              </div>
              {error && <Alert tone="danger" title="Could not save">{error}</Alert>}
              {saved && <Alert tone="success" title="Profile saved">Your details were updated.</Alert>}
              <Input label="Full name" value={name} onChange={(event) => { setName(event.target.value); setSaved(false); }} autoComplete="name" required />
              <Input label="Job title" value={jobTitle} onChange={(event) => { setJobTitle(event.target.value); setSaved(false); }} autoComplete="organization-title" />
              <Input label="Company" value={companyName} onChange={(event) => { setCompanyName(event.target.value); setSaved(false); }} autoComplete="organization" />
              <div style={{ display: 'flex', gap: '10px' }}>
                <Button type="submit">Save changes</Button>
              </div>
            </form>
            <div style={{ display: 'grid', gap: '16px' }}>
              <div className="sa-card" style={{ display: 'grid', gap: '12px' }}>
                <h2 style={{ font: '600 20px/28px var(--font-sans)', margin: 0 }}>Account</h2>
                <dl style={{ display: 'grid', gap: '10px', margin: 0, font: '400 14px/20px var(--font-sans)' }}>
                  <div>
                    <dt className="sa-muted">User ID</dt>
                    <dd className="sa-mono" style={{ margin: 0, wordBreak: 'break-all' }}>{user?.userId ?? '–'}</dd>
                  </div>
                  <div>
                    <dt className="sa-muted">Active company</dt>
                    <dd className="sa-mono" style={{ margin: 0, wordBreak: 'break-all' }}>{user?.companyId ?? 'None selected'}</dd>
                  </div>
                  <div>
                    <dt className="sa-muted">Permissions</dt>
                    <dd style={{ margin: '4px 0 0', display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                      {user && user.permissions.length > 0 ? (
                        user.permissions.map((permission) => (
                          <span key={permission} className="sa-badge sa-badge--outline">{permission}</span>
                        ))
                      ) : (
                        <span className="sa-muted">None yet</span>
                      )}
                    </dd>
                  </div>
                </dl>
              </div>
              <div className="sa-card" style={{ display: 'grid', gap: '12px' }}>
                <h2 style={{ font: '600 20px/28px var(--font-sans)', margin: 0 }}>Your companies</h2>
                {companiesError ? (
                  <Alert tone="danger" title="Companies unavailable">{companiesError}</Alert>
                ) : companies === null ? (
                  <p className="sa-muted" style={{ margin: 0 }}>Loading{'…'}</p>
                ) : companies.length === 0 ? (
                  <>
                    <p className="sa-muted" style={{ margin: 0 }}>You have not created a company yet.</p>
                    <a className="sa-btn sa-btn--outline" href="/onboarding">Create a company</a>
                  </>
                ) : (
                  <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '8px' }}>
                    {companies.map((company) => (
                      <li key={company.id} style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', alignItems: 'center' }}>
                        <span>
                          <strong style={{ display: 'block', font: '600 14px/20px var(--font-sans)' }}>{company.legalName}</strong>
                          <span className="sa-muted" style={{ font: '400 13px/18px var(--font-sans)' }}>{company.countryCode}</span>
                        </span>
                        <span className="sa-badge sa-badge--info">{ROLE_LABEL[company.roleKey] ?? company.roleKey}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="sa-card" style={{ display: 'grid', gap: '12px' }}>
                <h2 style={{ font: '600 20px/28px var(--font-sans)', margin: 0 }}>Session</h2>
                <p className="sa-muted" style={{ margin: 0 }}>Signing out ends this session on this device.</p>
                <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
                  <Button type="button" variant="outline" onClick={signOut}>
                    <Icon name="sign-out" size={18} />
                    Sign out
                  </Button>
                  <a className="sa-btn sa-btn--text" href="/settings">Notification and security settings</a>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
