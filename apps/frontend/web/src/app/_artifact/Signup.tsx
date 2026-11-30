'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { rememberSignupDetails } from '@/lib/marketplace/store';
import { useAuth } from '@/hooks/useAuth';
import { Icon } from '@/icons';
import { InputWithIcon } from '@/components/auth/InputWithIcon';
import { BrandLogo } from '@/components/ui/BrandLogo';
import { Alert } from '@/components/ui/Alert';
import './site.css';
import './signup.css';

// Generated from the design canvas page "Signup" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function Signup() {
  const router = useRouter();
  const { register } = useAuth();
  const [error, setError] = useState<string | null>(null);
  const [role, setRole] = useState<'importer' | 'exporter'>('importer');
  const roleActive = { cursor: 'pointer', display: 'grid', gap: '8px', padding: '18px', position: 'relative', borderColor: 'var(--action)', boxShadow: '0 0 0 1px var(--action) inset' } as const;
  const roleIdle = { cursor: 'pointer', display: 'grid', gap: '8px', padding: '18px', position: 'relative' } as const;
  const roleBadge = { position: 'absolute', top: '14px', right: '14px', width: '22px', height: '22px', padding: '0', borderRadius: '50%', justifyContent: 'center' } as const;

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const data = new FormData(event.currentTarget);
    const email = String(data.get('email') ?? '').trim();
    const password = String(data.get('password') ?? '');
    const termsAccepted = (event.currentTarget.querySelector('input[type=checkbox]') as HTMLInputElement | null)?.checked ?? false;
    if (!email.includes('@')) return setError('Enter a valid work email.');
    if (password.length < 8) return setError('Use at least 8 characters for your password.');
    if (!termsAccepted) return setError('Accept the terms to create your account.');
    try {
      await register(email, password);
      rememberSignupDetails(email, String(data.get('fn') ?? ''), String(data.get('cn') ?? ''));
      localStorage.setItem('saudaro_account_type', role);
      router.push('/login');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed. Please try again.');
    }
  }

  return (
    <>
      <div className="auth-wrap" id="main">
        <div className="auth-panel" style={{ padding: "48px 24px" }}>
          <div style={{ width: "100%", maxWidth: "420px" }}>
            <a href="/" style={{ display: "inline-flex", marginBottom: "28px" }}>
              <BrandLogo />
            </a>
            <h1 style={{ fontSize: "28px", margin: "0 0 6px" }}>
              Create your account
            </h1>
            <p className="sa-muted" style={{ margin: "0 0 22px", font: "400 15px/22px var(--font-sans)" }}>
              Free to join. No card required.
            </p>
            <ol className="sa-steps" style={{ marginBottom: "24px" }}>
              <li className="sa-step" aria-current="step">
                <span className="sa-step__n">
                  1
                </span>
                Role
              </li>
              <li className="sa-step">
                <span className="sa-step__n">
                  2
                </span>
                Company
              </li>
              <li className="sa-step">
                <span className="sa-step__n">
                  3
                </span>
                Verify
              </li>
            </ol>
            <div className="grid-2" style={{ gap: "14px", marginBottom: "22px" }}>
              <label className="sa-card" style={role === 'importer' ? roleActive : roleIdle} onClick={() => setRole('importer')}>
                <span className="sa-badge sa-badge--success" style={{ ...roleBadge, display: role === 'importer' ? 'inline-flex' : 'none' }}>
                  <Icon name="ok" size={20} />
                </span>
                <input type="radio" name="role" style={{ position: "absolute", opacity: "0" }} defaultValue="importer" checked={role === 'importer'} onChange={() => setRole('importer')} />
                <span className="step-ic" style={{ width: "40px", height: "40px", borderRadius: "12px" }}>
                  <Icon name="package" size={20} />
                </span>
                <strong style={{ font: "600 15px/22px var(--font-sans)" }}>
                  I&rsquo;m an Importer
                </strong>
                <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                  Post RFQs and request quotations
                </span>
              </label>
              <label className="sa-card" style={role === 'exporter' ? roleActive : roleIdle} onClick={() => setRole('exporter')}>
                <input type="radio" name="role" style={{ position: "absolute", top: "16px", right: "16px", width: "18px", height: "18px", margin: "0", accentColor: "var(--action)" }} defaultValue="exporter" checked={role === 'exporter'} onChange={() => setRole('exporter')} />
                <span className="step-ic" style={{ width: "40px", height: "40px", borderRadius: "12px", background: "var(--grey-100)", color: "var(--grey-500)" }}>
                  <Icon name="factory" size={20} />
                </span>
                <strong style={{ font: "600 15px/22px var(--font-sans)" }}>
                  I&rsquo;m an Exporter
                </strong>
                <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                  List products and send quotations
                </span>
              </label>
            </div>
            <form style={{ display: "grid", gap: "16px" }} onSubmit={onSubmit} noValidate>
              {error && <Alert tone="danger" title="Could not create account">{error}</Alert>}
              <div className="grid-2" style={{ gap: "14px" }}>
                <div className="sa-field">
                  <label className="sa-label" htmlFor="fn">
                    Full name
                  </label>
                  <InputWithIcon id="fn" placeholder="Your full name" name="fn" icon="user" />
                </div>
                <div className="sa-field">
                  <label className="sa-label" htmlFor="cn">
                    Company name
                  </label>
                  <InputWithIcon id="cn" placeholder="Your company name" name="cn" icon="building" />
                </div>
              </div>
              <div className="sa-field">
                <label className="sa-label" htmlFor="we">
                  Work email
                </label>
                <InputWithIcon id="we" type="email" placeholder="you@company.com" name="email" icon="mail" />
              </div>
              <div className="sa-field">
                <label className="sa-label" htmlFor="pw">
                  Password
                </label>
                <InputWithIcon id="pw" type="password" placeholder="At least 8 characters" name="password" icon="lock" revealable />
              </div>
              <span className="chk-list">
                <label className="sa-check" style={{ fontSize: "13px" }}>
                  <input type="checkbox" defaultChecked />
                  <span className="sa-check__box">
                    <Icon name="check" size={20} />
                  </span>
                  I agree to the Terms and Privacy Policy
                </label>
              </span>
              <button className="sa-btn sa-btn--lg" style={{ width: "100%" }}>
                Continue
                <Icon name="arrow-right" size={20} />
              </button>
            </form>
            <p className="sa-muted" style={{ textAlign: "center", marginTop: "24px", font: "400 14px/20px var(--font-sans)" }}>
              Already have an account?
              {' '}
              <a className="sa-link" href="/login">
                Log in
              </a>
            </p>
          </div>
        </div>
        <div className="auth-side">
          <div className="mesh">
            <i />
            <i />
            <i />
          </div>
          <div className="hero-fx">
            <i />
            <i />
            <i />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
            <span />
          </div>
          <div style={{ position: "relative", zIndex: "1", maxWidth: "420px" }}>
            <span className="sa-badge sa-badge--lg" style={{ background: "rgba(255,255,255,.12)", color: "#fff", borderColor: "rgba(255,255,255,.2)" }}>
              <Icon name="handshake" size={20} />
              Free to join
            </span>
            <h2 style={{ color: "#fff", margin: "20px 0 24px", fontSize: "30px" }}>
              Get verified. Get noticed faster.
            </h2>
            <div style={{ display: "grid", gap: "18px" }}>
              <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                <span className="sa-badge sa-badge--success" style={{ marginTop: "1px", background: "rgba(255,255,255,.14)", color: "#fff", borderColor: "rgba(255,255,255,.24)" }}>
                  <Icon name="ok" size={20} />
                </span>
                <span style={{ color: "#fff", font: "400 15px/22px var(--font-sans)" }}>
                  Post unlimited RFQs or list unlimited products
                </span>
              </div>
              <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                <span className="sa-badge sa-badge--success" style={{ marginTop: "1px", background: "rgba(255,255,255,.14)", color: "#fff", borderColor: "rgba(255,255,255,.24)" }}>
                  <Icon name="ok" size={20} />
                </span>
                <span style={{ color: "#fff", font: "400 15px/22px var(--font-sans)" }}>
                  Attach certificates and sample documents to every quotation
                </span>
              </div>
              <div style={{ display: "flex", gap: "14px", alignItems: "flex-start" }}>
                <span className="sa-badge sa-badge--success" style={{ marginTop: "1px", background: "rgba(255,255,255,.14)", color: "#fff", borderColor: "rgba(255,255,255,.24)" }}>
                  <Icon name="ok" size={20} />
                </span>
                <span style={{ color: "#fff", font: "400 15px/22px var(--font-sans)" }}>
                  Negotiate in one thread with full history
                </span>
              </div>
            </div>
          </div>
          <div style={{ position: "absolute", width: "420px", height: "420px", borderRadius: "50%", background: "rgba(255,255,255,.05)", right: "-140px", bottom: "-160px" }} />
        </div>
      </div>
    </>
  );
}
