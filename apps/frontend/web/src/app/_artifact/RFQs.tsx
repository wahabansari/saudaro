'use client';

import { Icon } from '@/icons';
import { SiteHeader } from '@/components/nav/SiteHeader';
import { BrandLogo } from '@/components/ui/BrandLogo';
import './site.css';

// Generated from the design canvas page "RFQs" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function RFQs() {
  return (
    <>
      <a className="sa-skip" href="#main">
        Skip to content
      </a>
      <SiteHeader surface="app" />
      <main id="main">
        <div className="mesh-hero page-band" style={{ padding: "40px 0 24px" }}>
          <div className="mesh">
            <i />
            <i />
            <i />
          </div>
          <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: "16px" }}>
            <div>
              <h1 style={{ fontSize: "34px" }}>
                Your RFQs
              </h1>
              <p className="sa-muted" style={{ margin: "8px 0 0", font: "400 16px/24px var(--font-sans)" }}>
                Track every request you&rsquo;ve posted and the quotations coming in.
              </p>
            </div>
            <a className="sa-btn sa-btn--lg" href="/rfqs/new">
              <Icon name="send" size={20} />
              Post a new RFQ
            </a>
          </div>
        </div>
        <div className="wrap" style={{ padding: "32px 0 80px" }}>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "24px" }}>
            <button className="sa-chip" aria-pressed="true">
              All (12)
            </button>
            <button className="sa-chip" aria-pressed="false">
              <Icon name="clock" size={20} />
              Open (5)
            </button>
            <button className="sa-chip" aria-pressed="false">
              <Icon name="handshake" size={20} />
              Negotiating (3)
            </button>
            <button className="sa-chip" aria-pressed="false">
              <Icon name="shield" size={20} />
              Awarded (3)
            </button>
            <button className="sa-chip" aria-pressed="false">
              <Icon name="warn" size={20} />
              Expired (1)
            </button>
          </div>
          <div style={{ display: "grid", gap: "16px" }}>
            <div className="sa-card" style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "16px", alignItems: "center" }}>
              <div>
                <div className="ic-row" style={{ marginBottom: "4px" }}>
                  <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                    RFQ-2026-00418
                  </span>
                  <span className="sa-badge sa-badge--warning ic-row">
                    <Icon name="handshake" size={20} />
                    Negotiating
                  </span>
                </div>
                <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "0 0 4px" }}>
                  Basmati rice, 500 MT, bi-monthly supply
                </h3>
                <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                  <span className="sa-muted sa-mono" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    500 MT
                  </span>
                  <span className="sa-muted sa-mono" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    CIF Jebel Ali
                  </span>
                  <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    Deadline 25 Nov 2026
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ textAlign: "right" }}>
                  <div className="sa-mono" style={{ font: "700 18px/24px var(--font-mono)", color: "var(--primary-900)" }}>
                    7
                  </div>
                  <span className="sa-muted" style={{ font: "400 12px/16px var(--font-sans)" }}>
                    quotations
                  </span>
                </div>
                <a className="sa-btn sa-btn--outline" href="/negotiation">
                  View
                  <Icon name="arrow-right" size={20} />
                </a>
              </div>
            </div>
            <div className="sa-card" style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "16px", alignItems: "center" }}>
              <div>
                <div className="ic-row" style={{ marginBottom: "4px" }}>
                  <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                    RFQ-2026-00412
                  </span>
                  <span className="sa-badge sa-badge--info ic-row">
                    <Icon name="clock" size={20} />
                    Open
                  </span>
                </div>
                <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "0 0 4px" }}>
                  Cotton knit fabric, 180 GSM
                </h3>
                <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                  <span className="sa-muted sa-mono" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    22,000 m
                  </span>
                  <span className="sa-muted sa-mono" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    FOB Karachi
                  </span>
                  <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    Deadline 02 Dec 2026
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ textAlign: "right" }}>
                  <div className="sa-mono" style={{ font: "700 18px/24px var(--font-mono)", color: "var(--primary-900)" }}>
                    3
                  </div>
                  <span className="sa-muted" style={{ font: "400 12px/16px var(--font-sans)" }}>
                    quotations
                  </span>
                </div>
                <a className="sa-btn sa-btn--outline" href="/negotiation">
                  View
                  <Icon name="arrow-right" size={20} />
                </a>
              </div>
            </div>
            <div className="sa-card" style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "16px", alignItems: "center" }}>
              <div>
                <div className="ic-row" style={{ marginBottom: "4px" }}>
                  <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                    RFQ-2026-00405
                  </span>
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="shield" size={20} />
                    Awarded
                  </span>
                </div>
                <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "0 0 4px" }}>
                  Surgical nitrile gloves, size M/L
                </h3>
                <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                  <span className="sa-muted sa-mono" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    5,000 boxes
                  </span>
                  <span className="sa-muted sa-mono" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    CIF Dubai
                  </span>
                  <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    Deadline Closed
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ textAlign: "right" }}>
                  <div className="sa-mono" style={{ font: "700 18px/24px var(--font-mono)", color: "var(--primary-900)" }}>
                    9
                  </div>
                  <span className="sa-muted" style={{ font: "400 12px/16px var(--font-sans)" }}>
                    quotations
                  </span>
                </div>
                <a className="sa-btn sa-btn--outline" href="/negotiation">
                  View
                  <Icon name="arrow-right" size={20} />
                </a>
              </div>
            </div>
            <div className="sa-card" style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "16px", alignItems: "center" }}>
              <div>
                <div className="ic-row" style={{ marginBottom: "4px" }}>
                  <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                    RFQ-2026-00398
                  </span>
                  <span className="sa-badge sa-badge--info ic-row">
                    <Icon name="clock" size={20} />
                    Open
                  </span>
                </div>
                <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "0 0 4px" }}>
                  Dehydrated red onion flakes, 25 kg
                </h3>
                <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                  <span className="sa-muted sa-mono" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    20 MT
                  </span>
                  <span className="sa-muted sa-mono" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    FOB Karachi
                  </span>
                  <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    Deadline 10 Dec 2026
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ textAlign: "right" }}>
                  <div className="sa-mono" style={{ font: "700 18px/24px var(--font-mono)", color: "var(--primary-900)" }}>
                    2
                  </div>
                  <span className="sa-muted" style={{ font: "400 12px/16px var(--font-sans)" }}>
                    quotations
                  </span>
                </div>
                <a className="sa-btn sa-btn--outline" href="/negotiation">
                  View
                  <Icon name="arrow-right" size={20} />
                </a>
              </div>
            </div>
            <div className="sa-card" style={{ display: "grid", gridTemplateColumns: "1fr auto", gap: "16px", alignItems: "center" }}>
              <div>
                <div className="ic-row" style={{ marginBottom: "4px" }}>
                  <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                    RFQ-2026-00376
                  </span>
                  <span className="sa-badge sa-badge--danger ic-row">
                    <Icon name="warn" size={20} />
                    Expired
                  </span>
                </div>
                <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "0 0 4px" }}>
                  Leather work gloves, cowhide, size L
                </h3>
                <div style={{ display: "flex", gap: "16px", flexWrap: "wrap" }}>
                  <span className="sa-muted sa-mono" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    9,000 pcs
                  </span>
                  <span className="sa-muted sa-mono" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    EXW Karachi
                  </span>
                  <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    Deadline Closed
                  </span>
                </div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
                <div style={{ textAlign: "right" }}>
                  <div className="sa-mono" style={{ font: "700 18px/24px var(--font-mono)", color: "var(--primary-900)" }}>
                    4
                  </div>
                  <span className="sa-muted" style={{ font: "400 12px/16px var(--font-sans)" }}>
                    quotations
                  </span>
                </div>
                <a className="sa-btn sa-btn--outline" href="/negotiation">
                  View
                  <Icon name="arrow-right" size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>
        <section style={{ padding: "56px 0", background: "transparent", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Post a new RFQ
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                One request reaches every verified exporter who can fulfil it.
              </p>
            </div>
            <div className="sa-card" style={{ display: "grid", gap: "18px" }}>
              <strong style={{ font: "600 16px/22px var(--font-sans)" }}>
                Post a new RFQ
              </strong>
              <div className="grid-2">
                <div className="sa-field">
                  <label className="sa-label" htmlFor="pn">
                    Product
                  </label>
                  <input id="pn" className="sa-input" placeholder="e.g. Basmati rice 1121 Steam" />
                </div>
                <div className="sa-field">
                  <label className="sa-label" htmlFor="hs">
                    HS code (optional)
                  </label>
                  <input id="hs" className="sa-input" placeholder="1006.30" />
                </div>
              </div>
              <div className="grid-2">
                <div className="sa-field">
                  <label className="sa-label" htmlFor="cat">
                    Category
                  </label>
                  <select className="sa-select" aria-label="Select category" defaultValue="Select category">
                    <option value="Select category">Select category</option>
                    <option value="Rice & Grains">Rice & Grains</option>
                    <option value="Spices & Herbs">Spices & Herbs</option>
                    <option value="Textiles & Apparel">Textiles & Apparel</option>
                    <option value="Pharma & Medical Supplies">Pharma & Medical Supplies</option>
                    <option value="Construction Materials">Construction Materials</option>
                    <option value="Industrial Machinery">Industrial Machinery</option>
                    <option value="Chemicals">Chemicals</option>
                  </select>
                </div>
                <div className="sa-field">
                  <label className="sa-label" htmlFor="qty">
                    Quantity
                  </label>
                  <input id="qty" className="sa-input" placeholder="500 MT" />
                </div>
              </div>
              <div className="grid-2">
                <div className="sa-field">
                  <label className="sa-label" htmlFor="inc">
                    Incoterm
                  </label>
                  <select className="sa-select" aria-label="Any incoterm" defaultValue="Any incoterm">
                    <option value="Any incoterm">Any incoterm</option>
                    <option value="FOB">FOB</option>
                    <option value="CIF">CIF</option>
                    <option value="CFR">CFR</option>
                    <option value="EXW">EXW</option>
                    <option value="DAP">DAP</option>
                  </select>
                </div>
                <div className="sa-field">
                  <label className="sa-label" htmlFor="port">
                    Destination port
                  </label>
                  <input id="port" className="sa-input" placeholder="Jebel Ali, UAE" />
                </div>
              </div>
              <div className="grid-2">
                <div className="sa-field">
                  <label className="sa-label">
                    Target price per unit (USD)
                  </label>
                  <div className="range-row">
                    <input className="sa-input" placeholder="Min" />
                    <span className="sa-muted">
                      &ndash;
                    </span>
                    <input className="sa-input" placeholder="Max" />
                  </div>
                </div>
                <div className="sa-field">
                  <label className="sa-label" htmlFor="dl">
                    Deadline to quote
                  </label>
                  <input id="dl" className="sa-input" type="date" />
                </div>
              </div>
              <div className="grid-2">
                <div className="sa-field">
                  <label className="sa-label" htmlFor="styp">
                    Preferred supplier type
                  </label>
                  <select className="sa-select" aria-label="No preference" defaultValue="No preference">
                    <option value="No preference">No preference</option>
                    <option value="Verified exporters only">Verified exporters only</option>
                    <option value="Any country">Any country</option>
                  </select>
                </div>
                <div className="sa-field">
                  <label className="sa-label" htmlFor="yrs">
                    Minimum years in business
                  </label>
                  <select className="sa-select" aria-label="No minimum" defaultValue="No minimum">
                    <option value="No minimum">No minimum</option>
                    <option value="1 MT">1 MT</option>
                    <option value="5 MT">5 MT</option>
                    <option value="10 MT">10 MT</option>
                    <option value="25 MT">25 MT</option>
                  </select>
                </div>
              </div>
              <div className="sa-field">
                <label className="sa-label" htmlFor="spec">
                  Specifications &amp; requirements
                </label>
                <textarea id="spec" className="sa-textarea" rows={4} placeholder="Grade, packaging, certifications required, etc." />
              </div>
              <div style={{ display: "grid", gap: "10px" }}>
                <label className="sa-switch">
                  <input type="checkbox" role="switch" defaultChecked />
                  <span className="sa-switch__track" />
                  Only notify verified exporters
                </label>
                <label className="sa-switch">
                  <input type="checkbox" role="switch" />
                  <span className="sa-switch__track" />
                  Require a sample before quoting
                </label>
                <label className="sa-switch">
                  <input type="checkbox" role="switch" />
                  <span className="sa-switch__track" />
                  Require trade documents on file
                </label>
              </div>
              <div className="sa-field">
                <label className="sa-label">
                  Attach a reference document (optional)
                </label>
                <div className="sa-drop">
                  <div className="sa-empty__icon" style={{ margin: "0 auto 10px" }}>
                    <Icon name="upload" size={20} />
                  </div>
                  <strong>
                    Drag a file here
                  </strong>
                  {' '}
                  or
                  {' '}
                  <a className="sa-link" href="/catalog">
                    browse
                  </a>
                  <div className="sa-hint" style={{ marginTop: "6px" }}>
                    PDF, DOCX, or images up to 10MB
                  </div>
                </div>
              </div>
              <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px" }}>
                <button className="sa-btn sa-btn--outline sa-btn--lg">
                  Save as draft
                </button>
                <a className="sa-btn sa-btn--lg" href="/rfqs/new">
                  Post RFQ to verified exporters
                  <Icon name="send" size={20} />
                </a>
              </div>
            </div>
          </div>
        </section>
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
