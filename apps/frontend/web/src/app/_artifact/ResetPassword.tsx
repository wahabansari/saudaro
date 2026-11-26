'use client';

import { useState, type FormEvent } from 'react';
import { Icon } from '@/icons';
import { InputWithIcon } from '@/components/auth/InputWithIcon';
import { BrandLogo } from '@/components/ui/BrandLogo';
import './site.css';
import './resetpassword.css';

// Generated from the design canvas page "ResetPassword" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function ResetPassword() {
  const [error, setError] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("Saving a new password is not connected yet.");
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
              Set a new password
            </h1>
            <p className="sa-muted" style={{ margin: "0 0 28px", font: "400 15px/22px var(--font-sans)" }}>
              Choose a strong password you haven&rsquo;t used before.
            </p>
            <form style={{ display: "grid", gap: "18px" }} onSubmit={onSubmit} noValidate>
              {error && <p role="alert" className="sa-error">{error}</p>}
              <div className="sa-field">
                <label className="sa-label" htmlFor="np">
                  New password
                </label>
                <InputWithIcon id="np" type="password" placeholder="At least 8 characters" name="password" icon="lock" revealable />
              </div>
              <div className="sa-field">
                <label className="sa-label" htmlFor="cp">
                  Confirm new password
                </label>
                <InputWithIcon id="cp" type="password" placeholder="Re-enter password" name="password" icon="lock" revealable />
              </div>
              <div style={{ display: "grid", gap: "6px" }}>
                <div className="sa-progress" role="progressbar" aria-valuenow={75} aria-valuemin={0} aria-valuemax={100}>
                  <div className="sa-progress__bar" style={{ width: "75%" }} />
                </div>
                <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                  Strong &mdash; includes upper, lower case and a number
                </span>
              </div>
              <button className="sa-btn sa-btn--lg" style={{ width: "100%" }}>
                Reset password
              </button>
            </form>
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
