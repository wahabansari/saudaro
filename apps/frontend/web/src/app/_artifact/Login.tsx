'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Icon } from '@/icons';
import { InputWithIcon } from '@/components/auth/InputWithIcon';
import { BrandLogo } from '@/components/ui/BrandLogo';
import './site.css';
import './login.css';

// Generated from the design canvas page "Login" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function Login() {
  const router = useRouter();
  const { login } = useAuth();
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const data = new FormData(event.currentTarget);
    try {
      await login(String(data.get('email')), String(data.get('password')));
      const hasCompany = Boolean(localStorage.getItem('saudaro_company_id'));
      const accountType = localStorage.getItem('saudaro_account_type');
      router.replace(!hasCompany ? '/onboarding' : accountType === 'importer' ? '/catalog' : '/rfqs');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Sign-in failed. Please try again.');
    }
  }

  return (
    <>
      <a className="sa-skip" href="#main">
        Skip to content
      </a>
      <div className="auth-wrap" id="main">
        <div className="auth-panel">
          <div style={{ width: "100%", maxWidth: "400px" }}>
            <a href="/" style={{ display: "inline-flex", marginBottom: "32px" }}>
              <BrandLogo />
            </a>
            <h1 style={{ fontSize: "28px", margin: "0 0 6px" }}>
              Welcome back
            </h1>
            <p className="sa-muted" style={{ margin: "0 0 28px", font: "400 15px/22px var(--font-sans)" }}>
              Log in to manage your RFQs and quotations.
            </p>
            <form style={{ display: "grid", gap: "18px" }} onSubmit={onSubmit} noValidate>
              {error && <p role="alert" className="sa-error">{error}</p>}
              <div className="sa-field">
                <label className="sa-label" htmlFor="e">
                  Work email
                </label>
                <InputWithIcon id="e" placeholder="you@company.com" type="email" name="email" icon="mail" />
              </div>
              <div className="sa-field">
                <label className="sa-label" htmlFor="p">
                  Password
                </label>
                <div className="sa-inputwrap">
                  <InputWithIcon id="p" type="password" name="password" icon="lock" revealable />
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="chk-list">
                  <label className="sa-check" style={{ fontSize: "14px" }}>
                    <input type="checkbox" />
                    <span className="sa-check__box" />
                    Remember me
                  </label>
                </span>
                <a className="sa-link" href="/forgot-password" style={{ fontSize: "14px" }}>
                  Forgot password?
                </a>
              </div>
              <button className="sa-btn sa-btn--lg" style={{ width: "100%" }}>
                Log in
              </button>
            </form>
            <div className="sa-divider sa-divider--text" style={{ margin: "24px 0" }}>
              or continue with
            </div>
            <button className="sa-btn sa-btn--outline sa-btn--lg" style={{ width: "100%" }}>
              <Icon name="globe" size={20} />
              Continue with Google
            </button>
            <p className="sa-muted" style={{ textAlign: "center", marginTop: "28px", font: "400 14px/20px var(--font-sans)" }}>
              Don&rsquo;t have an account?
              {' '}
              <a className="sa-link" href="/register">
                Sign up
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
              <Icon name="shield" size={20} />
              Verified trade network
            </span>
            <h2 style={{ color: "#fff", margin: "20px 0 16px", fontSize: "30px" }}>
              Every deal backed by real documents.
            </h2>
            <p style={{ color: "rgba(255,255,255,.75)", font: "400 16px/26px var(--font-sans)", margin: "0 0 32px" }}>
              3,400+ verified exporters and importers already trade on SAUDARO with certificates attached to every quotation.
            </p>
            <div className="sa-card" style={{ background: "rgba(255,255,255,.08)", borderColor: "rgba(255,255,255,.18)", backdropFilter: "blur(2px)" }}>
              <div style={{ display: "flex", gap: "10px", alignItems: "center", marginBottom: "10px" }}>
                <span className="sa-avatar sa-avatar--sq">
                  AN
                </span>
                <div>
                  <strong style={{ color: "#fff", font: "600 14px/20px var(--font-sans)" }}>
                    Al Noor Foods
                  </strong>
                  <div style={{ color: "rgba(255,255,255,.7)", font: "400 12px/18px var(--font-sans)" }}>
                    Lahore, Pakistan
                  </div>
                </div>
              </div>
              <p style={{ color: "#fff", margin: "0", font: "400 14px/22px var(--font-sans)" }}>
                &ldquo;Buyers trust us faster because every certificate is already attached when we quote.&rdquo;
              </p>
            </div>
          </div>
          <div style={{ position: "absolute", width: "420px", height: "420px", borderRadius: "50%", background: "rgba(255,255,255,.05)", right: "-140px", bottom: "-160px" }} />
          <div style={{ position: "absolute", width: "260px", height: "260px", borderRadius: "50%", background: "rgba(255,255,255,.06)", left: "-100px", top: "-80px" }} />
        </div>
      </div>
    </>
  );
}
