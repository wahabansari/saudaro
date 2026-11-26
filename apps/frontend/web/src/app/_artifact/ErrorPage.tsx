'use client';

import { Icon } from '@/icons';
import { SiteHeader } from '@/components/nav/SiteHeader';
import { BrandLogo } from '@/components/ui/BrandLogo';
import './site.css';

// Generated from the design canvas page "ErrorPage" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function ErrorPage() {
  return (
    <>
      <a className="sa-skip" href="#main">
        Skip to content
      </a>
      <SiteHeader variant="light" />
      <main id="main">
        <div style={{ minHeight: "640px", display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 24px" }}>
          <div style={{ maxWidth: "480px", textAlign: "center" }}>
            <div style={{ width: "96px", height: "96px", borderRadius: "28px", background: "var(--action-soft)", color: "var(--action)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 28px" }}>
              <Icon name="alert" size={20} style={{ width: "44px", height: "44px" }} />
            </div>
            <div className="sa-mono" style={{ font: "700 15px/20px var(--font-mono)", color: "var(--grey-400)", letterSpacing: ".08em", marginBottom: "10px" }}>
              ERROR 500
            </div>
            <h1 style={{ fontSize: "32px", margin: "0 0 12px" }}>
              Something went wrong on our side.
            </h1>
            <p className="sa-muted" style={{ font: "400 16px/25px var(--font-sans)", margin: "0 0 32px" }}>
              We hit an unexpected error loading this page. Try again, and contact us if it keeps happening.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <button className="sa-btn sa-btn--lg">
                <Icon name="refresh" size={20} />
                Try again
              </button>
              <button className="sa-btn sa-btn--outline sa-btn--lg">
                Contact support
              </button>
            </div>
          </div>
        </div>
      </main>
      <footer className="sa-footer">
        <div className="wrap" style={{ display: "flex", gap: "56px", flexWrap: "wrap", alignItems: "flex-start", justifyContent: "space-between" }}>
          <div style={{ maxWidth: "300px", display: "grid", gap: "12px" }}>
            <BrandLogo variant="white" />
            <span>
              Find verified exporters, request quotations and negotiate with every document in one place.
            </span>
            <div style={{ display: "flex", gap: "10px" }}>
              <span className="sa-iconbtn sa-iconbtn--sm" style={{ pointerEvents: "none" }}>
                <Icon name="globe" size={20} />
              </span>
              <span className="sa-iconbtn sa-iconbtn--sm" style={{ pointerEvents: "none" }}>
                <Icon name="mail" size={20} />
              </span>
            </div>
          </div>
          <div style={{ display: "flex", gap: "56px", flexWrap: "wrap" }}>
            <span style={{ display: "grid", gap: "10px" }}>
              <strong style={{ color: "var(--chrome-text)" }}>
                Marketplace
              </strong>
              <a href="/catalog">
                Catalog
              </a>
              <a href="/exporters/indus-rice-mills">
                Exporters
              </a>
              <a href="/rfqs/new">
                Post an RFQ
              </a>
              <a href="#">
                How it works
              </a>
            </span>
            <span style={{ display: "grid", gap: "10px" }}>
              <strong style={{ color: "var(--chrome-text)" }}>
                Company
              </strong>
              <a href="#">
                About
              </a>
              <a href="#">
                Trust and verification
              </a>
              <a href="#">
                Contact
              </a>
            </span>
            <span style={{ display: "grid", gap: "10px" }}>
              <strong style={{ color: "var(--chrome-text)" }}>
                Legal
              </strong>
              <a href="#">
                Privacy
              </a>
              <a href="#">
                Terms
              </a>
              <a href="/settings">
                Security
              </a>
            </span>
          </div>
        </div>
        <div className="wrap" style={{ marginTop: "32px", paddingTop: "24px", borderTop: "1px solid var(--grey-200)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "12px" }}>
          <span>
            &copy; 2026 SAUDARO. All rights reserved.
          </span>
          <span>
            Made for importers and exporters trading with proof.
          </span>
        </div>
      </footer>
    </>
  );
}
