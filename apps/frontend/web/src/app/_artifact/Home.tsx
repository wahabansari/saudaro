'use client';

import { Icon } from '@/icons';
import { SiteHeader } from '@/components/nav/SiteHeader';
import { HomeCategoryBand, HomeFeaturedProducts } from '@/components/home/HomeSections';
import type { CSSProperties } from 'react';
import { BrandLogo } from '@/components/ui/BrandLogo';
import './site.css';

// Generated from the design canvas page "Home" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function Home() {
  return (
    <>
      <a className="sa-skip" href="#main">
        Skip to content
      </a>
      <SiteHeader variant="ondark" />
      <main id="main">
        <section className="mesh-hero hero-dark" style={{ padding: "0" }}>
          <div className="ribbon" />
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
          <div className="wrap" style={{ maxWidth: "900px", padding: "96px 24px 96px", position: "relative" }}>
            <div style={{ textAlign: "center" }}>
              <span className="eyebrow rv">
                <b>
                  <Icon name="verified" size={20} />
                  New
                </b>
                Document-verified B2B trade
              </span>
            </div>
            <h1 className="rv d1">
              Source overseas with
              {' '}
              <span className="grad-text">
                proof
              </span>
              , not promises.
            </h1>
            <p className="hero-copy rv d2">
              Importers post one RFQ and get priced, document-backed quotations from exporters verified down to the certificate. Exporters get matched to buyers ready to close.
            </p>
            <div className="hero-btns rv d3">
              <a className="sa-btn sa-btn--inverse sa-btn--lg" href="/rfqs/new">
                <Icon name="send" size={20} />
                Post an RFQ, free
              </a>
              <a className="sa-btn sa-btn--inverse-ghost sa-btn--lg" href="/catalog">
                Browse the catalog
              </a>
            </div>
            <div className="hero-trust rv d4">
              <span className="ic-row" style={{ font: "500 14px/20px var(--font-sans)" }}>
                <Icon name="shield" size={20} />
                Document-verified exporters
              </span>
              <span className="ic-row" style={{ font: "500 14px/20px var(--font-sans)" }}>
                <Icon name="globe" size={20} />
                All 11 Incoterms® supported
              </span>
              <span className="ic-row" style={{ font: "500 14px/20px var(--font-sans)" }}>
                <Icon name="lock" size={20} />
                Encrypted negotiation thread
              </span>
            </div>
          </div>
        </section>
        <HomeCategoryBand />
        <section style={{ padding: "56px 0", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                How SAUDARO works
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Three steps from request to confirmed deal.
              </p>
            </div>
            <div className="gap5" style={{ "--n": "3" } as CSSProperties}>
              <div className="sx-card flat how-c">
                <span className="how-n">
                  01
                </span>
                <div className="step-ic">
                  <Icon name="send" size={20} />
                </div>
                <h3 className="bc-title">
                  Post an RFQ
                </h3>
                <p className="bc-sub">
                  Product, quantity, incoterm and deadline. Attach the specs you need met. Takes under 3 minutes.
                </p>
              </div>
              <div className="sx-card flat how-c">
                <span className="how-n">
                  02
                </span>
                <div className="step-ic">
                  <Icon name="handshake" size={20} />
                </div>
                <h3 className="bc-title">
                  Compare quotations
                </h3>
                <p className="bc-sub">
                  Verified exporters reply with price, terms and sample documents already attached.
                </p>
              </div>
              <div className="sx-card flat how-c">
                <span className="how-n">
                  03
                </span>
                <div className="step-ic">
                  <Icon name="shield" size={20} />
                </div>
                <h3 className="bc-title">
                  Negotiate and confirm
                </h3>
                <p className="bc-sub">
                  Counter-offer in one thread, with the full document trail attached, until both sides accept.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "56px 0", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Built for both sides of the trade
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Whichever side you source from, SAUDARO gets you to a confirmed, document-backed deal faster.
              </p>
            </div>
            <div className="bento bento-merged sides-b">
              <div className="bc w4">
                <div className="sx-card sides-imp">
                  <div className="sides-txt">
                    <span className="sa-badge sa-badge--outline ic-row" style={{ width: "fit-content" }}>
                      <Icon name="package" size={20} />
                      For importers
                    </span>
                    <h3 style={{ font: "600 26px/34px var(--font-sans)", letterSpacing: "-0.02em", margin: "4px 0 0" }}>
                      Stop chasing documents before you compare prices.
                    </h3>
                    <ul style={{ margin: "6px 0 0", padding: "0", listStyle: "none", display: "grid", gap: "12px" }}>
                      <li className="ic-row" style={{ alignItems: "flex-start", gap: "10px", font: "400 15px/23px var(--font-sans)" }}>
                        <Icon name="ok" size={20} />
                        <span>
                          One RFQ reaches every exporter who can actually fulfil it
                        </span>
                      </li>
                      <li className="ic-row" style={{ alignItems: "flex-start", gap: "10px", font: "400 15px/23px var(--font-sans)" }}>
                        <Icon name="ok" size={20} />
                        <span>
                          Every quotation arrives with certificates and sample documents attached
                        </span>
                      </li>
                      <li className="ic-row" style={{ alignItems: "flex-start", gap: "10px", font: "400 15px/23px var(--font-sans)" }}>
                        <Icon name="ok" size={20} />
                        <span>
                          Negotiate and track the shipment in the same thread, start to finish
                        </span>
                      </li>
                    </ul>
                    <a className="sa-btn" style={{ width: "fit-content", marginTop: "12px" }} href="/rfqs/new">
                      Post your first RFQ
                      <Icon name="arrow-right" size={20} />
                    </a>
                  </div>
                  <div className="sides-prev">
                    <div className="pv-row">
                      <span className="sa-mono" style={{ font: "400 11px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                        RFQ-2026-00418
                      </span>
                      <span className="sa-badge sa-badge--info">
                        7 quotations
                      </span>
                    </div>
                    <strong style={{ font: "600 16px/22px var(--font-sans)" }}>
                      Basmati rice, 500 MT
                    </strong>
                    <div className="pv-q">
                      <span>
                        Al Noor Foods
                      </span>
                      <b>
                        USD 1,180
                      </b>
                    </div>
                    <div className="pv-q">
                      <span>
                        Khyber Foods
                      </span>
                      <b>
                        USD 1,205
                      </b>
                    </div>
                    <div className="pv-q">
                      <span>
                        Sindh Agro
                      </span>
                      <b>
                        USD 1,230
                      </b>
                    </div>
                  </div>
                </div>
              </div>
              <div className="bc w2">
                <div className="sx-card" style={{ height: "100%", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <span className="sx-kicker" style={{ margin: "0" }}>
                    Exporter profile
                  </span>
                  <strong style={{ font: "600 44px/48px var(--font-mono)", letterSpacing: "-0.02em", color: "var(--primary-900)" }}>
                    8 / 8
                  </strong>
                  <span className="bc-sub">
                    Document readiness is shown on every profile, so buyers see it before they quote.
                  </span>
                  <div className="sa-progress" style={{ marginTop: "auto" }}>
                    <div className="sa-progress__bar" style={{ width: "100%" }} />
                  </div>
                </div>
              </div>
              <div className="bc w2">
                <div className="sx-card" style={{ height: "100%", display: "flex", flexDirection: "column", gap: "12px" }}>
                  <span className="sx-kicker" style={{ margin: "0" }}>
                    Incoterms® 2020
                  </span>
                  <h3 className="bc-title" style={{ margin: "0" }}>
                    Quote and negotiate under all 11 rules.
                  </h3>
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginTop: "auto" }}>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      EXW
                    </span>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      FOB
                    </span>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      CIF
                    </span>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      DAP
                    </span>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      DDP
                    </span>
                    <span className="sa-badge sa-badge--outline sa-mono">
                      +6
                    </span>
                  </div>
                </div>
              </div>
              <div className="bc w4">
                <div className="sx-card sx-card--dark dark-anim sides-exp">
                  <div className="mesh">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="sides-prev sides-prev--g">
                    <div className="pv-row">
                      <strong style={{ font: "600 15px/20px var(--font-sans)", color: "#fff" }}>
                        Al Noor Foods
                      </strong>
                      <span className="sa-badge" style={{ background: "rgba(255,255,255,.16)", color: "#fff", borderColor: "rgba(255,255,255,.25)" }}>
                        Verified · 4 levels
                      </span>
                    </div>
                    <div className="pv-q pv-q--g">
                      <span>
                        Registration
                      </span>
                      <b>
                        Verified
                      </b>
                    </div>
                    <div className="pv-q pv-q--g">
                      <span>
                        Export licence
                      </span>
                      <b>
                        Verified
                      </b>
                    </div>
                    <div className="pv-q pv-q--g">
                      <span>
                        ISO 22000
                      </span>
                      <b>
                        Verified
                      </b>
                    </div>
                  </div>
                  <div className="sides-txt">
                    <span className="sa-badge ic-row" style={{ width: "fit-content", background: "rgba(255,255,255,.14)", color: "#fff", borderColor: "rgba(255,255,255,.24)" }}>
                      <Icon name="store" size={20} />
                      For exporters
                    </span>
                    <h3 style={{ font: "600 26px/34px var(--font-sans)", margin: "4px 0 0", color: "#fff" }}>
                      Get matched to buyers ready to place the order.
                    </h3>
                    <ul style={{ margin: "6px 0 0", padding: "0", listStyle: "none", display: "grid", gap: "10px" }}>
                      <li className="ic-row" style={{ alignItems: "flex-start", gap: "10px", font: "400 15px/23px var(--font-sans)", color: "#fff" }}>
                        <Icon name="ok" size={20} />
                        <span>
                          List once, get discovered by importers sourcing your category
                        </span>
                      </li>
                      <li className="ic-row" style={{ alignItems: "flex-start", gap: "10px", font: "400 15px/23px var(--font-sans)", color: "#fff" }}>
                        <Icon name="ok" size={20} />
                        <span>
                          Quote with your certificates pre-attached
                        </span>
                      </li>
                    </ul>
                    <a className="sa-btn sa-btn--inverse" style={{ width: "fit-content", marginTop: "12px" }} href="/products">
                      List your products
                      <Icon name="arrow-right" size={20} />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "56px 0", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Featured products
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Fresh listings from verified exporters this week.
              </p>
            </div>
            <HomeFeaturedProducts />
          </div>
        </section>
        <section style={{ padding: "56px 0", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Top-rated exporters
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Companies with the strongest document readiness and reply times.
              </p>
            </div>
            <div className="gap5" style={{ "--n": "3" } as CSSProperties}>
              <div className="sx-card flat exp-c">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span className="sa-avatar sa-avatar--sq" style={{ width: "52px", height: "52px", fontSize: "16px" }}>
                    AN
                  </span>
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="shield" size={20} />
                    Verified · 4 levels
                  </span>
                </div>
                <div>
                  <h3 className="bc-title" style={{ margin: "14px 0 2px" }}>
                    Al Noor Foods
                  </h3>
                  <span className="sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                    Lahore, Pakistan
                  </span>
                </div>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  <span className="sa-badge sa-badge--outline">
                    Rice
                  </span>
                  <span className="sa-badge sa-badge--outline">
                    Spices
                  </span>
                  <span className="sa-badge sa-badge--outline">
                    Halal
                  </span>
                </div>
                <div style={{ marginTop: "auto", display: "grid", gap: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", font: "500 13px/18px var(--font-sans)" }}>
                    <span className="sa-muted">
                      Document readiness
                    </span>
                    <span className="sa-mono" style={{ fontWeight: "600" }}>
                      8 / 8
                    </span>
                  </div>
                  <div className="sa-progress">
                    <div className="sa-progress__bar" style={{ width: "100%" }} />
                  </div>
                </div>
              </div>
              <div className="sx-card flat exp-c">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span className="sa-avatar sa-avatar--sq" style={{ width: "52px", height: "52px", fontSize: "16px" }}>
                    KM
                  </span>
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="shield" size={20} />
                    Verified · 3 levels
                  </span>
                </div>
                <div>
                  <h3 className="bc-title" style={{ margin: "14px 0 2px" }}>
                    Khyber Minerals
                  </h3>
                  <span className="sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                    Peshawar, Pakistan
                  </span>
                </div>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  <span className="sa-badge sa-badge--outline">
                    Salt
                  </span>
                  <span className="sa-badge sa-badge--outline">
                    Minerals
                  </span>
                </div>
                <div style={{ marginTop: "auto", display: "grid", gap: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", font: "500 13px/18px var(--font-sans)" }}>
                    <span className="sa-muted">
                      Document readiness
                    </span>
                    <span className="sa-mono" style={{ fontWeight: "600" }}>
                      6 / 8
                    </span>
                  </div>
                  <div className="sa-progress">
                    <div className="sa-progress__bar" style={{ width: "75%" }} />
                  </div>
                </div>
              </div>
              <div className="sx-card flat exp-c">
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start" }}>
                  <span className="sa-avatar sa-avatar--sq" style={{ width: "52px", height: "52px", fontSize: "16px" }}>
                    FT
                  </span>
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="shield" size={20} />
                    Verified · 3 levels
                  </span>
                </div>
                <div>
                  <h3 className="bc-title" style={{ margin: "14px 0 2px" }}>
                    Faisal Textiles
                  </h3>
                  <span className="sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                    Faisalabad, Pakistan
                  </span>
                </div>
                <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  <span className="sa-badge sa-badge--outline">
                    Cotton
                  </span>
                  <span className="sa-badge sa-badge--outline">
                    Denim
                  </span>
                  <span className="sa-badge sa-badge--outline">
                    Yarn
                  </span>
                </div>
                <div style={{ marginTop: "auto", display: "grid", gap: "8px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", font: "500 13px/18px var(--font-sans)" }}>
                    <span className="sa-muted">
                      Document readiness
                    </span>
                    <span className="sa-mono" style={{ fontWeight: "600" }}>
                      7 / 9
                    </span>
                  </div>
                  <div className="sa-progress">
                    <div className="sa-progress__bar" style={{ width: "77%" }} />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "56px 0", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Why teams choose SAUDARO
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Everything a deal needs, in one thread, not scattered across email and chat.
              </p>
            </div>
            <div className="bento bento-merged">
              <div className="bc w4">
                <div className="sx-card sx-card--dark dark-anim" style={{ height: "100%", display: "flex", flexDirection: "column", gap: "12px", padding: "22px", minHeight: "190px" }}>
                  <div className="mesh">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="step-ic">
                    <Icon name="shield" size={20} />
                  </div>
                  <h3 className="bc-title" style={{ margin: "14px 0 0" }}>
                    Verification, not promises
                  </h3>
                  <p className="bc-sub">
                    Every badge is backed by checked registration, export licence and certification documents, not a self-reported score.
                  </p>
                </div>
              </div>
              <div className="bc w2">
                <div className="sx-card" style={{ height: "100%", display: "flex", flexDirection: "column", gap: "12px", padding: "22px", minHeight: "190px" }}>
                  <div className="step-ic">
                    <Icon name="file" size={20} />
                  </div>
                  <h3 className="bc-title" style={{ margin: "14px 0 0" }}>
                    Documents travel with the deal
                  </h3>
                  <p className="bc-sub">
                    Certificates and sample documents attach to the quotation itself.
                  </p>
                </div>
              </div>
              <div className="bc w2">
                <div className="sx-card" style={{ height: "100%", display: "flex", flexDirection: "column", gap: "12px", padding: "22px", minHeight: "190px" }}>
                  <div className="step-ic">
                    <Icon name="handshake" size={20} />
                  </div>
                  <h3 className="bc-title" style={{ margin: "14px 0 0" }}>
                    Negotiate in one thread
                  </h3>
                  <p className="bc-sub">
                    Counter-offers and revisions keep full history, visible to both sides.
                  </p>
                </div>
              </div>
              <div className="bc w2">
                <div className="sx-card" style={{ height: "100%", display: "flex", flexDirection: "column", gap: "12px", padding: "22px", minHeight: "190px" }}>
                  <div className="step-ic">
                    <Icon name="globe" size={20} />
                  </div>
                  <h3 className="bc-title" style={{ margin: "14px 0 0" }}>
                    Every Incoterm® rule
                  </h3>
                  <p className="bc-sub">
                    EXW to DDP, under all 11 Incoterms® 2020 rules.
                  </p>
                </div>
              </div>
              <div className="bc w2">
                <div className="sx-card" style={{ height: "100%", display: "flex", flexDirection: "column", gap: "12px", padding: "22px", minHeight: "190px" }}>
                  <div className="step-ic">
                    <Icon name="truck" size={20} />
                  </div>
                  <h3 className="bc-title" style={{ margin: "14px 0 0" }}>
                    Tracking built in
                  </h3>
                  <p className="bc-sub">
                    Follow a confirmed deal from production through customs to delivery.
                  </p>
                </div>
              </div>
              <div className="bc w3">
                <div className="sx-card" style={{ height: "100%", display: "flex", flexDirection: "column", gap: "12px", padding: "22px", minHeight: "190px" }}>
                  <div className="step-ic">
                    <Icon name="lock" size={20} />
                  </div>
                  <h3 className="bc-title" style={{ margin: "14px 0 0" }}>
                    Private by default
                  </h3>
                  <p className="bc-sub">
                    Threads and documents are visible only to the two companies in the deal.
                  </p>
                </div>
              </div>
              <div className="bc w3">
                <div className="sx-card sx-card--dark dark-anim" style={{ height: "100%", display: "flex", flexDirection: "column", gap: "12px", padding: "22px", minHeight: "190px" }}>
                  <div className="mesh">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="step-ic">
                    <Icon name="star" size={20} />
                  </div>
                  <h3 className="bc-title" style={{ margin: "14px 0 0" }}>
                    Ranked by readiness
                  </h3>
                  <p className="bc-sub">
                    Verification level and document readiness decide placement, not ad spend.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="dark-sec" style={{ padding: "56px 0" }}>
          <div className="mesh" style={{ opacity: ".35" }}>
            <i />
            <i />
          </div>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                How an exporter earns a verified badge
              </h2>
              <p style={{ margin: "0", font: "400 17px/26px var(--font-sans)", color: "rgba(255,255,255,.72)" }}>
                Four document checks sit behind every badge, so buyers can see what was actually verified.
              </p>
            </div>
            <div className="sx-card merge" style={{ "--n": "4" } as CSSProperties}>
              <div>
                <div className="step-ic">
                  <Icon name="building" size={20} />
                </div>
                <h3 className="bc-title" style={{ color: "#fff" }}>
                  1. Company registration
                </h3>
                <p className="bc-sub">
                  Legal entity and trade registration documents checked before any badge is issued.
                </p>
              </div>
              <div>
                <div className="step-ic">
                  <Icon name="certificate" size={20} />
                </div>
                <h3 className="bc-title" style={{ color: "#fff" }}>
                  2. Export licence
                </h3>
                <p className="bc-sub">
                  Valid export licence on file and matched to the company name.
                </p>
              </div>
              <div>
                <div className="step-ic">
                  <Icon name="shield" size={20} />
                </div>
                <h3 className="bc-title" style={{ color: "#fff" }}>
                  3. Certifications
                </h3>
                <p className="bc-sub">
                  Product certificates such as ISO, Halal, HACCP and Phytosanitary reviewed.
                </p>
              </div>
              <div>
                <div className="step-ic">
                  <Icon name="file" size={20} />
                </div>
                <h3 className="bc-title" style={{ color: "#fff" }}>
                  4. Sample documents
                </h3>
                <p className="bc-sub">
                  Sample invoices, packing lists and quality reports attached to every listing.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section className="cta-anim" style={{ padding: "64px 0" }}>
          <div className="ribbon" />
          <div className="mesh">
            <i />
            <i />
            <i />
          </div>
          <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "24px", position: "relative" }}>
            <div>
              <h2 style={{ color: "#fff", margin: "0 0 10px" }}>
                Ready to trade with proof instead of promises?
              </h2>
              <p style={{ color: "rgba(255,255,255,.75)", margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Create a free account and post your first RFQ in minutes. No card required.
              </p>
            </div>
            <div className="btn-row">
              <a className="sa-btn sa-btn--inverse sa-btn--lg" style={{ minWidth: "200px", justifyContent: "center" }} href="/register">
                Create free account
              </a>
              <button className="sa-btn sa-btn--inverse-ghost sa-btn--lg" style={{ minWidth: "200px", justifyContent: "center" }}>
                Talk to our team
              </button>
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
