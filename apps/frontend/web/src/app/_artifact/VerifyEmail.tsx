'use client';

import { useState, type FormEvent } from 'react';
import { Icon } from '@/icons';
import { InputWithIcon } from '@/components/auth/InputWithIcon';
import { BrandLogo } from '@/components/ui/BrandLogo';
import './site.css';
import './verifyemail.css';

// Generated from the design canvas page "VerifyEmail" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function VerifyEmail() {
  const [error, setError] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("Code verification is not connected yet.");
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
            <span className="step-ic" style={{ marginBottom: "18px" }}>
              <Icon name="mail" size={20} />
            </span>
            <h1 style={{ fontSize: "28px", margin: "0 0 6px" }}>
              Verify your email
            </h1>
            <p className="sa-muted" style={{ margin: "0 0 28px", font: "400 15px/22px var(--font-sans)" }}>
              We sent a 6-digit code to
              {' '}
              <strong style={{ color: "var(--ink)" }}>
                wahab@alnoorfoods.pk
              </strong>
              .
            </p>
            <form style={{ display: "grid", gap: "18px" }} onSubmit={onSubmit} noValidate>
              {error && <p role="alert" className="sa-error">{error}</p>}
              <div style={{ display: "flex", gap: "10px" }}>
                <InputWithIcon maxLength={1} value="4" icon="user" />
                <InputWithIcon maxLength={1} value="2" icon="user" />
                <InputWithIcon maxLength={1} value="0" icon="user" />
                <InputWithIcon maxLength={1} value="" icon="user" />
                <InputWithIcon maxLength={1} value="" icon="user" />
                <InputWithIcon maxLength={1} value="" icon="user" />
              </div>
              <button className="sa-btn sa-btn--lg" style={{ width: "100%" }}>
                Verify email
                <Icon name="arrow-right" size={20} />
              </button>
            </form>
            <p className="sa-muted" style={{ textAlign: "center", marginTop: "24px", font: "400 14px/20px var(--font-sans)" }}>
              Didn&rsquo;t get a code?
              {' '}
              <a className="sa-link" href="#">
                Resend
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
              One step from verified
            </span>
            <h2 style={{ color: "#fff", margin: "20px 0 16px", fontSize: "30px" }}>
              Confirm it&rsquo;s really you.
            </h2>
            <p style={{ color: "rgba(255,255,255,.75)", font: "400 16px/26px var(--font-sans)", margin: "0" }}>
              Email verification is the first of four checks in your verification level &mdash; business registration, address and documents come next.
            </p>
          </div>
          <div style={{ position: "absolute", width: "420px", height: "420px", borderRadius: "50%", background: "rgba(255,255,255,.05)", right: "-140px", bottom: "-160px" }} />
        </div>
      </div>
    </>
  );
}
