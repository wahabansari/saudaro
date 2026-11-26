'use client';

import { useState, type FormEvent } from 'react';
import { Icon } from '@/icons';
import { InputWithIcon } from '@/components/auth/InputWithIcon';
import { BrandLogo } from '@/components/ui/BrandLogo';
import './site.css';
import './forgotpassword.css';

// Generated from the design canvas page "ForgotPassword" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function ForgotPassword() {
  const [error, setError] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("Reset emails are not connected yet.");
  }

  return (
    <>
      <a className="sa-skip" href="#main">
        Skip to content
      </a>
      <div className="auth-wrap" id="main">
        <div className="auth-panel">
          <div style={{ width: "100%", maxWidth: "400px" }}>
            <a href="/" style={{ display: "flex", marginBottom: "28px" }}>
              <BrandLogo />
            </a>
            <a href="/login" className="ic-row sa-muted" style={{ textDecoration: "none", font: "500 14px/20px var(--font-sans)" }}>
              <span style={{ display: "inline-flex", transform: "scaleX(-1)" }}>
                <Icon name="arrow-right" size={20} />
              </span>
              Back to log in
            </a>
            <h1 style={{ fontSize: "28px", margin: "18px 0 6px" }}>
              Forgot your password?
            </h1>
            <p className="sa-muted" style={{ margin: "0 0 28px", font: "400 15px/22px var(--font-sans)" }}>
              Enter your work email and we&rsquo;ll send you a reset link.
            </p>
            <form style={{ display: "grid", gap: "18px" }} onSubmit={onSubmit} noValidate>
              {error && <p role="alert" className="sa-error">{error}</p>}
              <div className="sa-field">
                <label className="sa-label" htmlFor="fe">
                  Work email
                </label>
                <InputWithIcon id="fe" placeholder="you@company.com" type="email" name="email" icon="mail" />
              </div>
              <button className="sa-btn sa-btn--lg" style={{ width: "100%" }}>
                <Icon name="send" size={20} />
                Send reset link
              </button>
            </form>
            <p className="sa-muted" style={{ textAlign: "center", marginTop: "28px", font: "400 14px/20px var(--font-sans)" }}>
              Remembered it?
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
              <Icon name="lock" size={20} />
              Account recovery
            </span>
            <h2 style={{ color: "#fff", margin: "20px 0 16px", fontSize: "30px" }}>
              We&rsquo;ll get you back in.
            </h2>
            <p style={{ color: "rgba(255,255,255,.75)", font: "400 16px/26px var(--font-sans)", margin: "0" }}>
              Reset links expire after 30 minutes for your account&rsquo;s security. If you don&rsquo;t see the email, check your spam folder.
            </p>
          </div>
          <div style={{ position: "absolute", width: "420px", height: "420px", borderRadius: "50%", background: "rgba(255,255,255,.05)", right: "-140px", bottom: "-160px" }} />
        </div>
      </div>
    </>
  );
}
