'use client';

import { Icon } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';

// Generated from the design canvas page "NotFound" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function NotFound() {
  return (
    <>
      <SiteHeader variant="light" />
      <main id="main">
        <div style={{ minHeight: "640px", display: "flex", alignItems: "center", justifyContent: "center", padding: "80px 24px" }}>
          <div style={{ maxWidth: "480px", textAlign: "center" }}>
            <div style={{ width: "96px", height: "96px", borderRadius: "28px", background: "var(--action-soft)", color: "var(--action)", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 28px" }}>
              <Icon name="search" size={20} style={{ width: "44px", height: "44px" }} />
            </div>
            <div className="sa-mono" style={{ font: "700 15px/20px var(--font-mono)", color: "var(--grey-400)", letterSpacing: ".08em", marginBottom: "10px" }}>
              ERROR 404
            </div>
            <h1 style={{ fontSize: "32px", margin: "0 0 12px" }}>
              This page went missing in transit.
            </h1>
            <p className="sa-muted" style={{ font: "400 16px/25px var(--font-sans)", margin: "0 0 32px" }}>
              The RFQ, product or company you&rsquo;re looking for may have been removed, or the link is incorrect.
            </p>
            <div style={{ display: "flex", gap: "12px", justifyContent: "center", flexWrap: "wrap" }}>
              <button className="sa-btn sa-btn--lg">
                <Icon name="home" size={20} />
                Back to home
              </button>
              <a className="sa-btn sa-btn--outline sa-btn--lg" href="/catalog">
                Browse the catalog
              </a>
            </div>
          </div>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
