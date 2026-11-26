'use client';

import { Icon } from '@/icons';
import { SiteHeader } from '@/components/nav/SiteHeader';
import { BrandLogo } from '@/components/ui/BrandLogo';
import './site.css';

// Generated from the design canvas page "Tracking" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function Tracking() {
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
                Tracking
              </h1>
              <p className="sa-muted" style={{ margin: "8px 0 0", font: "400 16px/24px var(--font-sans)" }}>
                Every confirmed deal, from production to customs clearance, in one place.
              </p>
            </div>
            <div className="grid-auto" style={{ gridTemplateColumns: "repeat(3,auto)", gap: "28px" }}>
              <div className="hero-stat">
                <b style={{ color: "var(--primary-900)" }}>
                  6
                </b>
                <span>
                  Shipments in transit
                </span>
              </div>
              <div className="hero-stat">
                <b style={{ color: "var(--primary-900)" }}>
                  2
                </b>
                <span>
                  Awaiting customs
                </span>
              </div>
              <div className="hero-stat">
                <b style={{ color: "var(--primary-900)" }}>
                  18
                </b>
                <span>
                  Delivered this year
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="wrap" style={{ padding: "32px 0 80px" }}>
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "24px" }}>
            <button className="sa-chip" aria-pressed="true">
              All (26)
            </button>
            <button className="sa-chip" aria-pressed="false">
              <Icon name="factory" size={20} />
              Production (4)
            </button>
            <button className="sa-chip" aria-pressed="false">
              <Icon name="ship" size={20} />
              In transit (6)
            </button>
            <button className="sa-chip" aria-pressed="false">
              <Icon name="archive" size={20} />
              Customs (2)
            </button>
            <button className="sa-chip" aria-pressed="false">
              <Icon name="ok" size={20} />
              Delivered (18)
            </button>
          </div>
          <div className="grid-3">
            <div className="sa-card" style={{ display: "grid", gap: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                    QT-2026-0398
                  </span>
                  <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "4px 0 0" }}>
                    Dehydrated red onion flakes, 25 kg
                  </h3>
                  <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    Harvest Lane Ltd &middot; Lahore &rarr; Felixstowe
                  </span>
                </div>
                <span className="sa-badge sa-badge--info ic-row">
                  <Icon name="ship" size={20} />
                  In transit
                </span>
              </div>
              <div className="ic-row sa-muted" style={{ font: "400 13px/18px var(--font-sans)", justifyContent: "space-between", width: "100%" }}>
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Karachi, PK
                </span>
                <Icon name="arrow-right" size={20} />
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Felixstowe, UK
                </span>
              </div>
              <div className="sa-progress" role="progressbar" aria-valuenow={62} aria-valuemin={0} aria-valuemax={100}>
                <div className="sa-progress__bar" style={{ width: "62%" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                  ETA 04 Dec 2026 &middot; 6 documents
                </span>
                <button className="sa-btn sa-btn--outline sa-btn--sm">
                  View details
                  <Icon name="arrow-right" size={20} />
                </button>
              </div>
            </div>
            <div className="sa-card" style={{ display: "grid", gap: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                    QT-2026-0405
                  </span>
                  <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "4px 0 0" }}>
                    Cotton knit fabric, 180 GSM
                  </h3>
                  <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    Nordic Textile GmbH
                  </span>
                </div>
                <span className="sa-badge sa-badge--warning ic-row">
                  <Icon name="archive" size={20} />
                  Customs clearance
                </span>
              </div>
              <div className="ic-row sa-muted" style={{ font: "400 13px/18px var(--font-sans)", justifyContent: "space-between", width: "100%" }}>
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Faisalabad, PK
                </span>
                <Icon name="arrow-right" size={20} />
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Hamburg, DE
                </span>
              </div>
              <div className="sa-progress" role="progressbar" aria-valuenow={85} aria-valuemin={0} aria-valuemax={100}>
                <div className="sa-progress__bar" style={{ width: "85%" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                  ETA 27 Nov 2026 &middot; 9 documents
                </span>
                <button className="sa-btn sa-btn--outline sa-btn--sm">
                  View details
                  <Icon name="arrow-right" size={20} />
                </button>
              </div>
            </div>
            <div className="sa-card" style={{ display: "grid", gap: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                    QT-2026-0412
                  </span>
                  <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "4px 0 0" }}>
                    Basmati Rice 1121 Steam, 300 MT
                  </h3>
                  <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    Gulf Foods Trading
                  </span>
                </div>
                <span className="sa-badge sa-badge--neutral ic-row">
                  <Icon name="factory" size={20} />
                  In production
                </span>
              </div>
              <div className="ic-row sa-muted" style={{ font: "400 13px/18px var(--font-sans)", justifyContent: "space-between", width: "100%" }}>
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Lahore, PK
                </span>
                <Icon name="arrow-right" size={20} />
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Jebel Ali, UAE
                </span>
              </div>
              <div className="sa-progress" role="progressbar" aria-valuenow={18} aria-valuemin={0} aria-valuemax={100}>
                <div className="sa-progress__bar" style={{ width: "18%" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                  ETA 22 Dec 2026 &middot; 4 documents
                </span>
                <button className="sa-btn sa-btn--outline sa-btn--sm">
                  View details
                  <Icon name="arrow-right" size={20} />
                </button>
              </div>
            </div>
            <div className="sa-card" style={{ display: "grid", gap: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                    QT-2026-0380
                  </span>
                  <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "4px 0 0" }}>
                    Stainless steel cutlery, 24 pcs set
                  </h3>
                  <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    Harbourline Imports
                  </span>
                </div>
                <span className="sa-badge sa-badge--info ic-row">
                  <Icon name="ship" size={20} />
                  In transit
                </span>
              </div>
              <div className="ic-row sa-muted" style={{ font: "400 13px/18px var(--font-sans)", justifyContent: "space-between", width: "100%" }}>
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Karachi, PK
                </span>
                <Icon name="arrow-right" size={20} />
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Sydney, AU
                </span>
              </div>
              <div className="sa-progress" role="progressbar" aria-valuenow={44} aria-valuemin={0} aria-valuemax={100}>
                <div className="sa-progress__bar" style={{ width: "44%" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                  ETA 14 Dec 2026 &middot; 8 documents
                </span>
                <button className="sa-btn sa-btn--outline sa-btn--sm">
                  View details
                  <Icon name="arrow-right" size={20} />
                </button>
              </div>
            </div>
            <div className="sa-card" style={{ display: "grid", gap: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                    QT-2026-0391
                  </span>
                  <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "4px 0 0" }}>
                    Himalayan pink salt, food grade
                  </h3>
                  <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    Lion City Foods Pte
                  </span>
                </div>
                <span className="sa-badge sa-badge--success ic-row">
                  <Icon name="ok" size={20} />
                  Delivered
                </span>
              </div>
              <div className="ic-row sa-muted" style={{ font: "400 13px/18px var(--font-sans)", justifyContent: "space-between", width: "100%" }}>
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Peshawar, PK
                </span>
                <Icon name="arrow-right" size={20} />
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Singapore, SG
                </span>
              </div>
              <div className="sa-progress" role="progressbar" aria-valuenow={100} aria-valuemin={0} aria-valuemax={100}>
                <div className="sa-progress__bar" style={{ width: "100%" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                  ETA Delivered &middot; 7 documents
                </span>
                <button className="sa-btn sa-btn--outline sa-btn--sm">
                  View details
                  <Icon name="arrow-right" size={20} />
                </button>
              </div>
            </div>
            <div className="sa-card" style={{ display: "grid", gap: "14px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                <div>
                  <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                    QT-2026-0376
                  </span>
                  <h3 style={{ font: "600 17px/24px var(--font-sans)", margin: "4px 0 0" }}>
                    Leather work gloves, cowhide size L
                  </h3>
                  <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                    Sialkot Safety Gear
                  </span>
                </div>
                <span className="sa-badge sa-badge--info ic-row">
                  <Icon name="ship" size={20} />
                  In transit
                </span>
              </div>
              <div className="ic-row sa-muted" style={{ font: "400 13px/18px var(--font-sans)", justifyContent: "space-between", width: "100%" }}>
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Karachi, PK
                </span>
                <Icon name="arrow-right" size={20} />
                <span className="ic-row">
                  <Icon name="pin" size={20} />
                  Rotterdam, NL
                </span>
              </div>
              <div className="sa-progress" role="progressbar" aria-valuenow={54} aria-valuemin={0} aria-valuemax={100}>
                <div className="sa-progress__bar" style={{ width: "54%" }} />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                  ETA 09 Dec 2026 &middot; 5 documents
                </span>
                <button className="sa-btn sa-btn--outline sa-btn--sm">
                  View details
                  <Icon name="arrow-right" size={20} />
                </button>
              </div>
            </div>
          </div>
        </div>
        <section style={{ padding: "56px 0", background: "transparent", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                A closer look
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                The shipment currently in customs clearance.
              </p>
            </div>
            <div className="sa-card" style={{ display: "grid", gridTemplateColumns: "1fr 340px", gap: "32px" }}>
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: "18px" }}>
                  <div>
                    <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                      QT-2026-0405
                    </span>
                    <h3 style={{ font: "600 20px/28px var(--font-sans)", margin: "4px 0 0" }}>
                      Cotton knit fabric, 180 GSM &middot; 22 MT
                    </h3>
                  </div>
                  <span className="sa-badge sa-badge--warning ic-row">
                    <Icon name="archive" size={20} />
                    Customs clearance
                  </span>
                </div>
                <ol className="sa-timeline">
                  <li className="sa-tl sa-tl--done">
                    <span className="sa-tl__dot">
                      <Icon name="check" size={20} />
                    </span>
                    <div>
                      <div className="sa-tl__title">
                        Deal confirmed
                      </div>
                      <div className="sa-tl__meta">
                        02 Nov 2026 &middot; Nordic Textile GmbH
                      </div>
                    </div>
                  </li>
                  <li className="sa-tl sa-tl--done">
                    <span className="sa-tl__dot">
                      <Icon name="check" size={20} />
                    </span>
                    <div>
                      <div className="sa-tl__title">
                        Production complete
                      </div>
                      <div className="sa-tl__meta">
                        14 Nov 2026 &middot; quality report attached
                      </div>
                    </div>
                  </li>
                  <li className="sa-tl sa-tl--done">
                    <span className="sa-tl__dot">
                      <Icon name="check" size={20} />
                    </span>
                    <div>
                      <div className="sa-tl__title">
                        Shipment departed Karachi
                      </div>
                      <div className="sa-tl__meta">
                        18 Nov 2026 &middot; Vessel MSC Anya
                      </div>
                    </div>
                  </li>
                  <li className="sa-tl sa-tl--now">
                    <span className="sa-tl__dot">
                      <Icon name="archive" size={20} />
                    </span>
                    <div>
                      <div className="sa-tl__title">
                        Customs clearance &middot; Hamburg
                        {' '}
                        <span className="sa-badge sa-badge--info">
                          In progress
                        </span>
                      </div>
                      <div className="sa-tl__text">
                        Documents submitted, awaiting inspection slot.
                      </div>
                    </div>
                  </li>
                  <li className="sa-tl">
                    <span className="sa-tl__dot">
                      <Icon name="truck" size={20} />
                    </span>
                    <div>
                      <div className="sa-tl__title">
                        Final delivery
                      </div>
                      <div className="sa-tl__meta">
                        Expected 27 Nov 2026
                      </div>
                    </div>
                  </li>
                </ol>
              </div>
              <div style={{ display: "grid", gap: "16px", alignSelf: "start" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
                  <span className="sa-avatar sa-avatar--sq">
                    NT
                  </span>
                  <div>
                    <div style={{ font: "600 14px/20px var(--font-sans)" }}>
                      Nordic Textile GmbH
                    </div>
                    <span className="sa-badge sa-badge--success ic-row">
                      <Icon name="shield" size={20} />
                      Verified · 3 levels
                    </span>
                  </div>
                </div>
                <div className="sa-divider" style={{ margin: "0" }} />
                <strong style={{ font: "600 14px/20px var(--font-sans)" }}>
                  Shipment documents
                </strong>
                <a className="sa-doc" href="#">
                  <span className="sa-doc__icon">
                    <Icon name="file" size={20} />
                  </span>
                  <span className="sa-doc__meta">
                    <span className="sa-doc__name" style={{ display: "block" }}>
                      Bill-of-lading.pdf
                    </span>
                    <span className="sa-doc__sub" style={{ display: "block" }}>
                      BL &middot; 320 KB
                    </span>
                  </span>
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="ok" size={20} />
                    Valid
                  </span>
                </a>
                <a className="sa-doc" href="#">
                  <span className="sa-doc__icon">
                    <Icon name="file" size={20} />
                  </span>
                  <span className="sa-doc__meta">
                    <span className="sa-doc__name" style={{ display: "block" }}>
                      Commercial-invoice.pdf
                    </span>
                    <span className="sa-doc__sub" style={{ display: "block" }}>
                      Invoice &middot; 180 KB
                    </span>
                  </span>
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="ok" size={20} />
                    Valid
                  </span>
                </a>
                <a className="sa-doc" href="#">
                  <span className="sa-doc__icon">
                    <Icon name="file" size={20} />
                  </span>
                  <span className="sa-doc__meta">
                    <span className="sa-doc__name" style={{ display: "block" }}>
                      OEKO-TEX-certificate.pdf
                    </span>
                    <span className="sa-doc__sub" style={{ display: "block" }}>
                      Certificate &middot; 540 KB
                    </span>
                  </span>
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="ok" size={20} />
                    Valid
                  </span>
                </a>
                <button className="sa-btn sa-btn--outline">
                  Message Nordic Textile
                  <Icon name="msg" size={20} />
                </button>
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
