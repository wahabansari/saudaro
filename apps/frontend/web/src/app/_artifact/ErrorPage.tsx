'use client';

import { Icon } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';

// Generated from the design canvas page "ErrorPage" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function ErrorPage() {
  return (
    <>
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
      <SiteFooter />
    </>
  );
}
