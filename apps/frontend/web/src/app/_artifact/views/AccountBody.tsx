'use client';

import { useState, type FormEvent } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { setPreference, updateProfile, useMarketplace } from '@/lib/marketplace/store';
import { Icon } from '@/icons';

const TABS = ['Profile', 'Verification', 'Team', 'Notifications', 'Security'] as const;
type Tab = (typeof TABS)[number];

const CATEGORY_OPTIONS = ['Rice & Grains', 'Spices & Herbs', 'Textiles & Apparel', 'Pharma & Medical Supplies', 'Chemicals'];
const ROLE_OPTIONS = ['Owner', 'Admin', 'Manager', 'Member', 'Viewer'];

const NOTIFICATIONS = [
  { key: 'rfq-updates', label: 'RFQ updates', hint: 'Status changes on RFQs you published or quoted on' },
  { key: 'new-quotations', label: 'New quotations', hint: 'When a seller sends a quotation on your RFQ' },
  { key: 'messages', label: 'Messages', hint: 'New messages in a negotiation' },
  { key: 'deal-updates', label: 'Deal updates', hint: 'When a quotation is accepted and a deal is created' },
  { key: 'marketing', label: 'Product news', hint: 'Occasional updates about new features' },
];

const INITIAL_TEAM = [
  { id: 'm1', name: 'Ahmed Raza', email: 'ahmed@alnoorfoods.example', role: 'Owner' },
  { id: 'm2', name: 'Sana Khan', email: 'sana@alnoorfoods.example', role: 'Manager' },
  { id: 'm3', name: 'Bilal Iqbal', email: 'bilal@alnoorfoods.example', role: 'Member' },
];

export function AccountBody() {
  const [tab, setTab] = useState<Tab>('Profile');

  return (
    <>
      <div className="mesh-hero page-band" style={{ padding: '32px 0 0' }}>
        <div className="mesh">
          <i />
          <i />
          <i />
        </div>
        <div className="wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', gap: '16px', flexWrap: 'wrap', marginBottom: '20px' }}>
            <CompanyHeader />
          </div>
          <div className="sa-tabs" role="tablist" aria-label="Account sections">
            {TABS.map((name) => (
              <button
                key={name}
                type="button"
                role="tab"
                id={`account-tab-${name}`}
                aria-selected={tab === name}
                aria-controls={`account-panel-${name}`}
                className="sa-tab"
                onClick={() => setTab(name)}
              >
                {name}
              </button>
            ))}
          </div>
        </div>
      </div>
      <div className="wrap grid gap-7 lg:grid-cols-[minmax(0,1fr)_320px]" style={{ padding: '24px 0 64px' }}>
        <div role="tabpanel" id={`account-panel-${tab}`} aria-labelledby={`account-tab-${tab}`} style={{ minWidth: 0 }}>
          {tab === 'Profile' && <ProfilePanel />}
          {tab === 'Verification' && <VerificationPanel />}
          {tab === 'Team' && <TeamPanel />}
          {tab === 'Notifications' && <NotificationsPanel />}
          {tab === 'Security' && <SecurityPanel />}
        </div>
        <aside className="sa-card" style={{ alignSelf: 'start', display: 'grid', gap: '12px' }}>
          <strong>Account summary</strong>
          <div style={{ display: 'grid', gap: '8px', font: '400 14px/20px var(--font-sans)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span className="sa-muted">Plan</span><span>Exporter Pro</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span className="sa-muted">Open quotations</span><span>12</span></div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}><span className="sa-muted">Active deals</span><span>4</span></div>
          </div>
        </aside>
      </div>
    </>
  );
}

function CompanyHeader() {
  const name = useMarketplace((state) => state.profile.companyName);
  const initials = name.split(/\s+/).filter(Boolean).slice(0, 2).map((part) => part[0]?.toUpperCase() ?? '').join('');
  return (
    <>
      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <span className="sa-avatar sa-avatar--sq sa-avatar--lg">{initials || '?'}</span>
        <div>
          <h1 style={{ fontSize: '28px', margin: 0 }}>{name}</h1>
          <span className="sa-muted ic-row" style={{ font: '400 14px/20px var(--font-sans)' }}>
            <Icon name="pin" size={20} />
            Exporter account
          </span>
        </div>
      </div>
      <span className="sa-badge sa-badge--success ic-row">
        <Icon name="shield" size={20} />
        Verified · 4 levels
      </span>
    </>
  );
}

function ProfilePanel() {
  const profile = useMarketplace((state) => state.profile);
  const [companyName, setCompanyName] = useState(profile.companyName);
  const [registration, setRegistration] = useState('0071-2014-LHR');
  const [about, setAbout] = useState('Exporter of basmati rice and specialty grains since 2014, shipping to 18 countries with full phytosanitary and halal certification on every lot.');
  const [category, setCategory] = useState(CATEGORY_OPTIONS[0]);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const save = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    if (companyName.trim().length < 2) {
      setError('Enter the company name.');
      return;
    }
    updateProfile({ ...profile, companyName: companyName.trim() });
    setSaved(true);
  };

  return (
    <form onSubmit={save} noValidate className="sa-card" style={{ display: 'grid', gap: '18px' }}>
      <strong style={{ font: '600 16px/22px var(--font-sans)' }}>Company profile</strong>
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="sa-field">
          <label className="sa-label" htmlFor="cn">Company name</label>
          <input id="cn" name="companyName" className="sa-input" value={companyName} onChange={(event) => { setCompanyName(event.target.value); setSaved(false); }} />
        </div>
        <div className="sa-field">
          <label className="sa-label" htmlFor="reg">Registration number</label>
          <input id="reg" name="registration" className="sa-input" value={registration} onChange={(event) => { setRegistration(event.target.value); setSaved(false); }} />
        </div>
      </div>
      <div className="sa-field">
        <label className="sa-label" htmlFor="ab">About</label>
        <textarea id="ab" name="about" className="sa-textarea" rows={3} value={about} onChange={(event) => { setAbout(event.target.value); setSaved(false); }} />
      </div>
      <div className="sa-field">
        <label className="sa-label" htmlFor="ct">Primary category</label>
        <select id="ct" className="sa-select" value={category} onChange={(event) => { setCategory(event.target.value); setSaved(false); }}>
          {CATEGORY_OPTIONS.map((option) => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      </div>
      {error && <p role="alert" style={{ color: 'var(--danger-text)', margin: 0 }}>{error}</p>}
      {saved && <p role="status" style={{ color: 'var(--success-text)', margin: 0 }}>Profile saved.</p>}
      <div style={{ display: 'flex', gap: '10px' }}>
        <button type="submit" className="sa-btn">Save changes</button>
        <button type="button" className="sa-btn sa-btn--outline" onClick={() => setCompanyName(profile.companyName)}>Reset</button>
      </div>
    </form>
  );
}

function VerificationPanel() {
  const documents = useMarketplace((state) => state.documents);
  const submitted = useMarketplace((state) => state.verificationSubmitted);
  const verified = (prefix: string) => documents.some((doc) => doc.status === 'verified' && doc.name.startsWith(prefix));
  const steps = [
    { title: 'Company profile', detail: 'Legal name, country and contact details', done: true },
    { title: 'Trade licence', detail: 'Valid licence from your commercial registry', done: verified('Trade licence') },
    { title: 'Tax registration', detail: 'Tax number or registration certificate', done: verified('Tax registration') },
    { title: 'SAUDARO review', detail: submitted ? 'Submitted for review' : 'Submit once documents are verified', done: submitted },
  ];
  return (
    <div className="sa-card" style={{ display: 'grid', gap: '14px' }}>
      <strong style={{ font: '600 16px/22px var(--font-sans)' }}>Verification status</strong>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '10px' }}>
        {steps.map((step) => (
          <li key={step.title} style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
            <span className={`sa-badge ${step.done ? 'sa-badge--success' : 'sa-badge--neutral'}`}>{step.done ? 'Done' : 'Open'}</span>
            <div>
              <strong style={{ font: '600 14px/20px var(--font-sans)' }}>{step.title}</strong>
              <div className="sa-muted" style={{ font: '400 13px/18px var(--font-sans)' }}>{step.detail}</div>
            </div>
          </li>
        ))}
      </ul>
      <div>
        <a className="sa-btn sa-btn--outline" href="/verification">Open verification</a>
      </div>
    </div>
  );
}

function TeamPanel() {
  const [team, setTeam] = useState(INITIAL_TEAM);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState<string | null>(null);

  const invite = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!name.trim() || !/^\S+@\S+\.\S+$/.test(email)) {
      setError('Enter a name and a valid email address.');
      return;
    }
    setError(null);
    setTeam((current) => [...current, { id: `m${Date.now()}`, name: name.trim(), email: email.trim(), role: 'Member' }]);
    setName('');
    setEmail('');
  };

  return (
    <div className="sa-card" style={{ display: 'grid', gap: '16px' }}>
      <strong style={{ font: '600 16px/22px var(--font-sans)' }}>Team members</strong>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '10px' }}>
        {team.map((member) => (
          <li key={member.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px', flexWrap: 'wrap' }}>
            <div>
              <strong style={{ font: '600 14px/20px var(--font-sans)' }}>{member.name}</strong>
              <div className="sa-muted" style={{ font: '400 13px/18px var(--font-sans)' }}>{member.email}</div>
            </div>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              <select
                className="sa-select"
                aria-label={`Role for ${member.name}`}
                value={member.role}
                style={{ width: '140px' }}
                onChange={(event) => setTeam((current) => current.map((item) => (item.id === member.id ? { ...item, role: event.target.value } : item)))}
              >
                {ROLE_OPTIONS.map((role) => (
                  <option key={role} value={role}>{role}</option>
                ))}
              </select>
              <button
                type="button"
                className="sa-btn sa-btn--text sa-btn--sm"
                onClick={() => setTeam((current) => current.filter((item) => item.id !== member.id))}
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>
      <form onSubmit={invite} noValidate className="grid gap-3 sm:grid-cols-[1fr_1fr_auto]" style={{ alignItems: 'end' }}>
        <div className="sa-field">
          <label className="sa-label" htmlFor="invite-name">Name</label>
          <input id="invite-name" className="sa-input" value={name} onChange={(event) => setName(event.target.value)} />
        </div>
        <div className="sa-field">
          <label className="sa-label" htmlFor="invite-email">Email</label>
          <input id="invite-email" className="sa-input" type="email" value={email} onChange={(event) => setEmail(event.target.value)} />
        </div>
        <button type="submit" className="sa-btn">Invite</button>
      </form>
      {error && <p role="alert" style={{ color: 'var(--danger-text)', margin: 0 }}>{error}</p>}
    </div>
  );
}

function NotificationsPanel() {
  const prefs = useMarketplace((state) => state.prefs);
  return (
    <div className="sa-card" style={{ display: 'grid', gap: '16px' }}>
      <strong style={{ font: '600 16px/22px var(--font-sans)' }}>Email notifications</strong>
      <ul style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: '14px' }}>
        {NOTIFICATIONS.map((item) => (
          <li key={item.key} style={{ display: 'flex', justifyContent: 'space-between', gap: '16px', alignItems: 'center' }}>
            <div>
              <strong style={{ font: '600 14px/20px var(--font-sans)' }}>{item.label}</strong>
              <div className="sa-muted" style={{ font: '400 13px/18px var(--font-sans)' }}>{item.hint}</div>
            </div>
            <label className="sa-switch">
              <input
                type="checkbox"
                role="switch"
                aria-label={item.label}
                checked={prefs[item.key] ?? false}
                onChange={(event) => setPreference(item.key, event.target.checked)}
              />
              <span className="sa-switch__track" />
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SecurityPanel() {
  const { logout } = useAuth();
  const [current, setCurrent] = useState('');
  const [next, setNext] = useState('');
  const [message, setMessage] = useState<{ tone: 'error' | 'info'; text: string } | null>(null);

  const changePassword = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (next.length < 8) {
      setMessage({ tone: 'error', text: 'The new password must be at least 8 characters.' });
      return;
    }
    setMessage({ tone: 'info', text: 'Password change is not connected to the identity service yet.' });
    setCurrent('');
    setNext('');
  };

  const signOut = async () => {
    await logout();
    window.location.assign('/login');
  };

  return (
    <div style={{ display: 'grid', gap: '16px' }}>
      <form onSubmit={changePassword} noValidate className="sa-card" style={{ display: 'grid', gap: '14px', maxWidth: '520px' }}>
        <strong style={{ font: '600 16px/22px var(--font-sans)' }}>Change password</strong>
        <div className="sa-field">
          <label className="sa-label" htmlFor="pw-current">Current password</label>
          <input id="pw-current" className="sa-input" type="password" autoComplete="current-password" value={current} onChange={(event) => setCurrent(event.target.value)} />
        </div>
        <div className="sa-field">
          <label className="sa-label" htmlFor="pw-new">New password</label>
          <input id="pw-new" className="sa-input" type="password" autoComplete="new-password" value={next} onChange={(event) => setNext(event.target.value)} />
        </div>
        {message && <p role={message.tone === 'error' ? 'alert' : 'status'} style={{ margin: 0, color: message.tone === 'error' ? 'var(--danger-text)' : 'var(--info-text)' }}>{message.text}</p>}
        <div>
          <button type="submit" className="sa-btn">Update password</button>
        </div>
      </form>
      <div className="sa-card" style={{ display: 'grid', gap: '12px', maxWidth: '520px' }}>
        <strong style={{ font: '600 16px/22px var(--font-sans)' }}>Sign out</strong>
        <p className="sa-muted" style={{ margin: 0 }}>End your session on this device.</p>
        <div>
          <button type="button" className="sa-btn sa-btn--outline" onClick={signOut}>Sign out of this device</button>
        </div>
      </div>
    </div>
  );
}
