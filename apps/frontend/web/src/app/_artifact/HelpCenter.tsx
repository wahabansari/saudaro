import { Icon } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';
import './pages.css';

// Generated from the design canvas page "HelpCenter" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function HelpCenter() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <div className="mesh-hero page-band" style={{ padding: "96px 0 36px", position: "relative", overflow: "hidden" }}>
          <div className="mesh">
            <i />
            <i />
            <i />
          </div>
          <div className="wrap" style={{ position: "relative", zIndex: "1" }}>
            <nav aria-label="Breadcrumb" style={{ padding: "0 0 14px" }}>
              <ol className="sa-crumb">
                <li>
                  <a href="/">
                    Home
                  </a>
                </li>
                <li>
                  <a href="/help">
                    Help
                  </a>
                </li>
                <li aria-current="page">
                  Help center
                </li>
              </ol>
            </nav>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              <div style={{ maxWidth: "760px" }}>
                <h1 style={{ fontSize: "40px", lineHeight: "46px", margin: "0" }}>
                  How can we help?
                </h1>
                <p style={{ margin: "12px 0 0", font: "400 18px/28px var(--font-sans)" }}>
                  Guides for importers and exporters, from your first RFQ to customs clearance.
                </p>
              </div>
              <div className="sa-inputwrap" style={{ minWidth: "380px" }}>
                <Icon name="search" size={20} />
                <input className="sa-input sa-input--icon" placeholder="Search help articles" />
              </div>
            </div>
          </div>
        </div>
        <section style={{ padding: "28px 0 0" }}>
          <div className="wrap">
            <div className="pg-answer">
              <div className="pg-answer__k">
                Quick answer
              </div>
              <h2>
                Where do I start?
              </h2>
              <p>
                Browse help by topic — getting started, RFQs, verification, negotiation, shipping and customs, payments, account security and Incoterms® 2020 — or contact support. We reply within one business day.
              </p>
              <div className="pg-answer__m">
                Reviewed 27 November 2026 · SAUDARO editorial team
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "48px 0", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Browse by topic
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }} />
            </div>
            <div className="pg-mergegrid" style={{ gridTemplateColumns: "repeat(4,minmax(0,1fr))" }}>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="rocket" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Getting started
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Create an account, set up your company and post your first request.
                </p>
                <a href="/help" className="sa-btn sa-btn--text sa-btn--sm" style={{ justifySelf: "start", paddingLeft: "0" }}>
                  View articles
                  <Icon name="arrow-square-out" size={20} />
                </a>
              </div>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="receipt" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  RFQs and quotations
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Write a clear RFQ, compare quotes and award a supplier.
                </p>
                <a href="/help" className="sa-btn sa-btn--text sa-btn--sm" style={{ justifySelf: "start", paddingLeft: "0" }}>
                  View articles
                  <Icon name="arrow-square-out" size={20} />
                </a>
              </div>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="verified-badge" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Verification
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Levels, documents, expiry and appeals.
                </p>
                <a href="/help" className="sa-btn sa-btn--text sa-btn--sm" style={{ justifySelf: "start", paddingLeft: "0" }}>
                  View articles
                  <Icon name="arrow-square-out" size={20} />
                </a>
              </div>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="handshake" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Negotiation
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Offers, counters, quotes and accepting terms.
                </p>
                <a href="/help" className="sa-btn sa-btn--text sa-btn--sm" style={{ justifySelf: "start", paddingLeft: "0" }}>
                  View articles
                  <Icon name="arrow-square-out" size={20} />
                </a>
              </div>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="ship" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Shipping & customs
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Documents, container loading, bills of lading and clearance.
                </p>
                <a href="/help" className="sa-btn sa-btn--text sa-btn--sm" style={{ justifySelf: "start", paddingLeft: "0" }}>
                  View articles
                  <Icon name="arrow-square-out" size={20} />
                </a>
              </div>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="dollar" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Payments
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Letters of credit, collections, T/T and open account.
                </p>
                <a href="/help" className="sa-btn sa-btn--text sa-btn--sm" style={{ justifySelf: "start", paddingLeft: "0" }}>
                  View articles
                  <Icon name="arrow-square-out" size={20} />
                </a>
              </div>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="user" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Account & security
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Team members, notifications, two-factor sign-in.
                </p>
                <a href="/help" className="sa-btn sa-btn--text sa-btn--sm" style={{ justifySelf: "start", paddingLeft: "0" }}>
                  View articles
                  <Icon name="arrow-square-out" size={20} />
                </a>
              </div>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="globe" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Incoterms® 2020
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Who pays, who bears risk, and where delivery happens.
                </p>
                <a href="/help" className="sa-btn sa-btn--text sa-btn--sm" style={{ justifySelf: "start", paddingLeft: "0" }}>
                  View articles
                  <Icon name="arrow-square-out" size={20} />
                </a>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "48px 0", background: "#F6F9FC", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Popular articles
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }} />
            </div>
            <div className="pg-mergelist">
              <a href="/rfqs/new" className="pg-row" style={{ textDecoration: "none" }}>
                <div>
                  <h3>
                    How do I write an RFQ exporters can quote accurately?
                  </h3>
                  <p>
                    RFQs
                  </p>
                </div>
                <Icon name="arrow-square-out" size={20} />
              </a>
              <a href="/incoterms" className="pg-row" style={{ textDecoration: "none" }}>
                <div>
                  <h3>
                    What is the difference between FOB and CIF?
                  </h3>
                  <p>
                    Incoterms® 2020
                  </p>
                </div>
                <Icon name="arrow-square-out" size={20} />
              </a>
              <a href="/shipping-customs" className="pg-row" style={{ textDecoration: "none" }}>
                <div>
                  <h3>
                    Which certificate do I need for exporting rice?
                  </h3>
                  <p>
                    Shipping & customs
                  </p>
                </div>
                <Icon name="arrow-square-out" size={20} />
              </a>
              <a href="/shipping-customs" className="pg-row" style={{ textDecoration: "none" }}>
                <div>
                  <h3>
                    How do letters of credit work step by step?
                  </h3>
                  <p>
                    Payments
                  </p>
                </div>
                <Icon name="arrow-square-out" size={20} />
              </a>
              <a href="/trust-verification" className="pg-row" style={{ textDecoration: "none" }}>
                <div>
                  <h3>
                    Why was my document rejected?
                  </h3>
                  <p>
                    Verification
                  </p>
                </div>
                <Icon name="arrow-square-out" size={20} />
              </a>
              <a href="/shipping-customs" className="pg-row" style={{ textDecoration: "none" }}>
                <div>
                  <h3>
                    How do I read a bill of lading?
                  </h3>
                  <p>
                    Shipping & customs
                  </p>
                </div>
                <Icon name="arrow-square-out" size={20} />
              </a>
            </div>
          </div>
        </section>
        <section style={{ padding: "48px 0 56px", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <h2 style={{ fontSize: "22px", margin: "0 0 6px" }}>
              Sources and further reading
            </h2>
            <p className="sa-muted" style={{ margin: "0 0 16px", font: "400 14px/22px var(--font-sans)" }}>
              Facts on this page were checked against these primary and industry sources. Rules and requirements change; confirm with the authority or your bank before you ship.
            </p>
            <ul className="pg-sources">
              <li>
                <a href="https://iccwbo.org/resources/rules-of-trade/incoterms-2020" rel="noopener">
                  Incoterms® 2020 — official rules
                </a>
                <span>
                  International Chamber of Commerce
                </span>
              </li>
              <li>
                <a href="https://tdap.gov.pk/step-by-step-guide-for-new-exporters-export-procedures/" rel="noopener">
                  Step-by-step guide for new exporters
                </a>
                <span>
                  Trade Development Authority of Pakistan
                </span>
              </li>
            </ul>
          </div>
        </section>
        <section className="cta-anim" style={{ padding: "56px 0" }}>
          <div className="mesh">
            <i />
            <i />
          </div>
          <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "24px", position: "relative" }}>
            <div>
              <h2 style={{ margin: "0 0 8px" }}>
                Still need help?
              </h2>
              <p style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Our support team replies within one business day.
              </p>
            </div>
            <div className="btn-row">
              <a className="sa-btn sa-btn--inverse sa-btn--lg" href="/contact">
                Contact support
              </a>
              <button className="sa-btn sa-btn--inverse-ghost sa-btn--lg">
                Browse FAQs
              </button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
