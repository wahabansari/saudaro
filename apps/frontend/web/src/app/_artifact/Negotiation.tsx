'use client';

import { useState, type FormEvent } from 'react';
import { Icon } from '@/icons';
import { SiteHeader } from '@/components/nav/SiteHeader';
import { InputWithIcon } from '@/components/auth/InputWithIcon';
import { BrandLogo } from '@/components/ui/BrandLogo';
import './site.css';

// Generated from the design canvas page "Negotiation" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function Negotiation() {
  const [error, setError] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("Sending messages is not connected yet.");
  }

  return (
    <>
      <a className="sa-skip" href="#main">
        Skip to content
      </a>
      <SiteHeader surface="app" />
      <main id="main">
        <div className="mesh-hero page-band" style={{ padding: "96px 0 24px", position: "relative", overflow: "hidden" }}>
          <div className="hero-anim">
            <span />
            <span />
            <span />
          </div>
          <div className="wrap" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "20px", flexWrap: "wrap", position: "relative", zIndex: "1" }}>
            <div style={{ display: "grid", gap: "10px" }}>
              <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-600)" }}>
                QT-2026-0412 &middot; RFQ-2026-00418
              </span>
              <h1 style={{ color: "var(--ink)", fontSize: "28px", margin: "0" }}>
                Basmati Rice 1121 Steam &middot; 300 MT
              </h1>
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
                <span className="sa-badge sa-badge--warning ic-row">
                  <Icon name="clock" size={20} />
                  Under negotiation &middot; round 2
                </span>
                <span className="sa-badge sa-badge--outline sa-mono" style={{ background: "#fff", color: "var(--primary-900)", borderColor: "#B9CBEF" }}>
                  FOB &middot; Karachi
                </span>
                <span style={{ width: "1px", height: "16px", background: "#B9CBEF" }} />
                <span className="ic-row" style={{ gap: "8px", color: "var(--ink)", font: "500 14px/20px var(--font-sans)" }}>
                  <span className="sa-avatar sa-avatar--sq" style={{ width: "24px", height: "24px", fontSize: "10px" }}>
                    GF
                  </span>
                  Gulf Foods Trading
                </span>
                <span className="sa-badge sa-badge--warning ic-row">
                  <Icon name="clock" size={20} />
                  Response due in 18 hrs
                </span>
              </div>
            </div>
            <div style={{ display: "flex", gap: "10px" }}>
              <button className="sa-btn sa-btn--outline">
                <Icon name="download" size={20} />
                Export thread
              </button>
              <button className="sa-btn">
                <Icon name="send" size={20} />
                View deal
              </button>
            </div>
          </div>
        </div>
        <nav aria-label="Breadcrumb" className="wrap" style={{ paddingTop: "24px" }}>
          <ol className="sa-crumb">
            <li>
              <a href="/negotiation">
                Negotiations
              </a>
            </li>
            <li aria-current="page">
              QT-2026-0412
            </li>
          </ol>
        </nav>
        <div className="wrap" style={{ display: "grid", gridTemplateColumns: "minmax(0,1fr) 340px", gap: "5px", padding: "20px 0 80px" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <section className="sa-mp" aria-label="Negotiation for QT-2026-0412" style={{ boxShadow: "none", border: "1px solid var(--grey-200)" }}>
              <div style={{ display: "flex", gap: "10px", flexWrap: "wrap", alignItems: "center", paddingBottom: "16px", borderBottom: "1px solid var(--grey-200)" }}>
                <button className="sa-btn sa-btn--sm" style={{ boxShadow: "0 0 0 4px var(--action-soft)" }}>
                  <Icon name="handshake" size={20} />
                  New offer
                </button>
                <button className="sa-btn sa-btn--outline sa-btn--sm">
                  <Icon name="receipt" size={20} />
                  Generate quote
                </button>
                <button className="sa-btn sa-btn--outline sa-btn--sm">
                  <Icon name="upload" size={20} />
                  Share document
                </button>
                <span className="sa-muted" style={{ marginLeft: "auto", font: "400 13px/18px var(--font-sans)" }}>
                  Everything you send here is encrypted and logged for the deal record.
                </span>
              </div>
              <div className="sa-thread">
                <span className="sa-thread__day">
                  13 Nov 2026
                </span>
                <div className="sa-msg">
                  <span className="sa-msg__meta" style={{ fontWeight: "500", color: "var(--grey-700)" }}>
                    Gulf Foods Trading
                  </span>
                  <div className="sa-msg__bubble">
                    Thanks for the quotation &mdash; can you do USD 1,190 / MT for 300 MT if we take FOB Karachi instead of CIF?
                  </div>
                  <div className="sa-msg__meta">
                    10:42
                  </div>
                </div>
                <div className="sa-msg sa-msg--me">
                  <span className="sa-msg__meta" style={{ fontWeight: "500", color: "var(--grey-700)" }}>
                    You
                  </span>
                  <div className="sa-msg__bubble">
                    FOB works on our side. Let me revise the offer for you.
                  </div>
                  <div className="sa-msg__meta">
                    10:58
                  </div>
                </div>
                <span className="sa-thread__day">
                  14 Nov 2026
                </span>
                <div className="sa-msg sa-msg--me" style={{ maxWidth: "88%" }}>
                  <div className="sa-offer" style={{ border: "1.5px solid var(--primary-500)", boxShadow: "var(--shadow-xs)" }}>
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="sa-badge" style={{ background: "var(--primary-900)", color: "#fff", borderColor: "var(--primary-900)" }}>
                        <Icon name="send" size={20} />
                        Revised offer &middot; Round 2
                      </span>
                      <span className="sa-mono" style={{ font: "400 12px/16px var(--font-mono)", color: "var(--grey-500)" }}>
                        11:05
                      </span>
                    </div>
                    <div className="sa-divider" style={{ margin: "2px 0" }} />
                    <div className="sa-offer__row">
                      <span>
                        Price per MT
                      </span>
                      <b>
                        <s>
                          USD 1,240.00
                        </s>
                        USD 1,205.00
                      </b>
                    </div>
                    <div className="sa-offer__row">
                      <span>
                        Quantity
                      </span>
                      <b>
                        <s>
                          250 MT
                        </s>
                        300 MT
                      </b>
                    </div>
                    <div className="sa-offer__row">
                      <span>
                        Incoterm
                      </span>
                      <b>
                        <s>
                          CIF Jebel Ali
                        </s>
                        FOB Karachi
                      </b>
                    </div>
                    <div className="sa-offer__row">
                      <span>
                        Payment terms
                      </span>
                      <b>
                        30% advance, 70% on BL
                      </b>
                    </div>
                    <div style={{ borderTop: "1px dashed var(--grey-200)", marginTop: "2px", paddingTop: "10px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span className="ic-row sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                        <Icon name="file" size={20} />
                        4 certificates attached
                      </span>
                      <span className="sa-mono" style={{ font: "700 17px/24px var(--font-mono)", color: "var(--primary-900)" }}>
                        Total USD 361,500
                      </span>
                    </div>
                    <div className="btn-row" style={{ marginTop: "2px" }}>
                      <button className="sa-btn sa-btn--sm">
                        <Icon name="ok" size={20} />
                        Accept offer
                      </button>
                      <button className="sa-btn sa-btn--secondary sa-btn--sm">
                        <Icon name="edit" size={20} />
                        Counter
                      </button>
                      <button className="sa-btn sa-btn--text sa-btn--sm">
                        Decline
                      </button>
                    </div>
                  </div>
                  <div className="sa-msg__meta">
                    You &middot; 11:05
                  </div>
                </div>
                <div className="sa-msg sa-msg--me">
                  <span className="sa-msg__meta" style={{ fontWeight: "500", color: "var(--grey-700)" }}>
                    You
                  </span>
                  <div className="sa-msg__bubble">
                    Revised offer attached above &mdash; all four certificates are already on the product listing.
                  </div>
                  <div className="sa-msg__meta">
                    11:06
                  </div>
                </div>
                <span className="sa-event">
                  <Icon name="ok" size={20} />
                  Revision 2 submitted and awaiting response
                </span>
              </div>
              <form className="sa-composer" onSubmit={onSubmit} noValidate>
                {error && <p role="alert" className="sa-error">{error}</p>}
                <label className="sa-label" htmlFor="msg-x" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>
                  Message
                </label>
                <textarea id="msg-x" className="sa-textarea" rows={1} placeholder="Write a message to Gulf Foods Trading&hellip;" />
                <div className="sa-mp__row">
                  <button type="button" className="sa-iconbtn" aria-label="Attach a document">
                    <Icon name="upload" size={20} />
                  </button>
                  <button className="sa-btn">
                    Send
                    <Icon name="send" size={20} />
                  </button>
                </div>
              </form>
            </section>
          </div>
          <div style={{ display: "grid", gap: "5px", alignSelf: "start", position: "sticky", top: "88px" }}>
            <div className="neg-hero">
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span className="neg-k">
                  Deal snapshot
                </span>
                <span className="neg-pill">
                  <Icon name="handshake" size={20} />
                  Round 2
                </span>
              </div>
              <div className="neg-price">
                <span className="sa-mono">
                  USD 1,205
                </span>
                <small>
                  / MT &middot; latest offer
                </small>
              </div>
              <div className="neg-total">
                Total
                {' '}
                <b className="sa-mono">
                  USD 361,500
                </b>
              </div>
              <div className="neg-chips">
                <span>
                  300 MT
                </span>
                <span>
                  FOB Karachi
                </span>
                <span>
                  30 / 70 payment
                </span>
              </div>
            </div>
            <div className="sa-card neg-card">
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <div className="neg-ico">
                  <Icon name="package" size={20} />
                </div>
                <div>
                  <div style={{ font: "600 14px/20px var(--font-sans)" }}>
                    Basmati Rice 1121 Steam
                  </div>
                  <span className="sa-muted" style={{ font: "400 12px/16px var(--font-sans)" }}>
                    RFQ-2026-00418
                  </span>
                </div>
              </div>
              <div className="neg-people">
                <div>
                  <span className="sa-avatar sa-avatar--sq" style={{ width: "32px", height: "32px", fontSize: "12px" }}>
                    AN
                  </span>
                  <div>
                    <b>
                      Al Noor Foods
                    </b>
                    <span>
                      Exporter &middot; Lahore
                    </span>
                  </div>
                </div>
                <div>
                  <span className="sa-avatar sa-avatar--sq" style={{ width: "32px", height: "32px", fontSize: "12px" }}>
                    GF
                  </span>
                  <div>
                    <b>
                      Gulf Foods Trading
                    </b>
                    <span>
                      Importer &middot; Dubai
                    </span>
                  </div>
                </div>
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px" }}>
                <a className="sa-btn sa-btn--outline sa-btn--sm" href="/account">
                  <Icon name="building" size={20} />
                  Profile
                </a>
                <button className="sa-btn sa-btn--outline sa-btn--sm">
                  <Icon name="msg" size={20} />
                  Message
                </button>
              </div>
            </div>
            <div className="sa-card neg-card">
              <div className="neg-h">
                <span className="ic-row">
                  <Icon name="clock" size={20} />
                  Progress
                </span>
                <span className="sa-badge sa-badge--pill">
                  2 of 4
                </span>
              </div>
              <ol className="sa-timeline">
                <li className="sa-tl sa-tl--done">
                  <span className="sa-tl__dot">
                    <Icon name="check" size={20} />
                  </span>
                  <div>
                    <div className="sa-tl__title">
                      RFQ posted
                    </div>
                    <div className="sa-tl__meta">
                      10 Nov 2026
                    </div>
                  </div>
                </li>
                <li className="sa-tl sa-tl--done">
                  <span className="sa-tl__dot">
                    <Icon name="check" size={20} />
                  </span>
                  <div>
                    <div className="sa-tl__title">
                      Initial quotation received
                    </div>
                    <div className="sa-tl__meta">
                      12 Nov 2026
                    </div>
                  </div>
                </li>
                <li className="sa-tl sa-tl--now">
                  <span className="sa-tl__dot">
                    <Icon name="clock" size={20} />
                  </span>
                  <div>
                    <div className="sa-tl__title">
                      Negotiating &middot; round 2
                    </div>
                    <div className="sa-tl__meta">
                      Awaiting Gulf Foods&rsquo; response
                    </div>
                  </div>
                </li>
                <li className="sa-tl">
                  <span className="sa-tl__dot">
                    <Icon name="shield" size={20} />
                  </span>
                  <div>
                    <div className="sa-tl__title">
                      Confirm &amp; generate contract
                    </div>
                    <div className="sa-tl__meta">
                      Pending
                    </div>
                  </div>
                </li>
              </ol>
            </div>
            <div className="sa-card neg-card">
              <div className="neg-h">
                <span className="ic-row">
                  <Icon name="file" size={20} />
                  Documents
                </span>
                <span className="sa-badge sa-badge--pill">
                  3
                </span>
              </div>
              <div style={{ display: "grid", gap: "8px" }}>
                <a className="sa-doc" href="#" style={{ minHeight: "52px", padding: "8px 12px" }}>
                  <span className="sa-doc__icon">
                    <Icon name="file" size={20} />
                  </span>
                  <span className="sa-doc__meta">
                    <span className="sa-doc__name" style={{ display: "block", fontSize: "13px" }}>
                      Phytosanitary-2026.pdf
                    </span>
                    <span className="sa-doc__sub" style={{ display: "block" }}>
                      880 KB
                    </span>
                  </span>
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="ok" size={20} />
                    Valid
                  </span>
                </a>
                <a className="sa-doc" href="#" style={{ minHeight: "52px", padding: "8px 12px" }}>
                  <span className="sa-doc__icon">
                    <Icon name="file" size={20} />
                  </span>
                  <span className="sa-doc__meta">
                    <span className="sa-doc__name" style={{ display: "block", fontSize: "13px" }}>
                      Revised-quotation-r2.pdf
                    </span>
                    <span className="sa-doc__sub" style={{ display: "block" }}>
                      210 KB
                    </span>
                  </span>
                  <Icon name="download" size={20} />
                </a>
                <a className="sa-doc" href="#" style={{ minHeight: "52px", padding: "8px 12px" }}>
                  <span className="sa-doc__icon">
                    <Icon name="file" size={20} />
                  </span>
                  <span className="sa-doc__meta">
                    <span className="sa-doc__name" style={{ display: "block", fontSize: "13px" }}>
                      ISO-22000-certificate.pdf
                    </span>
                    <span className="sa-doc__sub" style={{ display: "block" }}>
                      1.2 MB
                    </span>
                  </span>
                  <span className="sa-badge sa-badge--success ic-row">
                    <Icon name="ok" size={20} />
                    Valid
                  </span>
                </a>
              </div>
              <a href="#" className="neg-more">
                View all documents
                <Icon name="arrow-right" size={20} />
              </a>
            </div>
          </div>
        </div>
        <div id="dlg-offer" className="sa-scrim" style={{ position: "fixed", inset: "0", zIndex: "200", display: "none" }}>
          <div className="sa-dialog">
            <h2>
              Send a new offer
            </h2>
            <p>
              This goes to Gulf Foods Trading in the thread as a formal, trackable offer.
            </p>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
              <div>
                <label className="sa-label">
                  Price per MT (USD)
                </label>
                <InputWithIcon value="1,205.00" icon="user" />
              </div>
              <div>
                <label className="sa-label">
                  Quantity (MT)
                </label>
                <InputWithIcon value="300" icon="user" />
              </div>
            </div>
            <div>
              <label className="sa-label">
                Incoterm
              </label>
              <select className="sa-select">
                <option>
                  FOB Karachi
                </option>
                <option>
                  CIF Jebel Ali
                </option>
                <option>
                  EXW Lahore
                </option>
              </select>
            </div>
            <div>
              <label className="sa-label">
                Payment terms
              </label>
              <textarea className="sa-textarea" rows={2}>
                30% advance, 70% against copy of bill of lading.
              </textarea>
            </div>
            <div className="sa-dialog__actions">
              <button className="sa-btn sa-btn--secondary">
                Cancel
              </button>
              <button className="sa-btn">
                <Icon name="send" size={20} />
                Send offer
              </button>
            </div>
          </div>
        </div>
        <div id="dlg-quote" className="sa-scrim" style={{ position: "fixed", inset: "0", zIndex: "200", display: "none" }}>
          <div className="sa-dialog">
            <h2>
              Generate quote
            </h2>
            <p>
              A formal PDF quotation built from the latest accepted terms, ready to send or download.
            </p>
            <table className="sa-table">
              <tbody>
                <tr>
                  <td>
                    Product
                  </td>
                  <td className="num">
                    Basmati Rice 1121 Steam
                  </td>
                </tr>
                <tr>
                  <td>
                    Price per MT
                  </td>
                  <td className="num sa-mono">
                    USD 1,205.00
                  </td>
                </tr>
                <tr>
                  <td>
                    Quantity
                  </td>
                  <td className="num sa-mono">
                    300 MT
                  </td>
                </tr>
                <tr>
                  <td>
                    Incoterm
                  </td>
                  <td className="num">
                    FOB Karachi
                  </td>
                </tr>
                <tr>
                  <td>
                    Total
                  </td>
                  <td className="num sa-mono" style={{ fontWeight: "700" }}>
                    USD 361,500
                  </td>
                </tr>
              </tbody>
            </table>
            <div className="sa-dialog__actions">
              <button className="sa-btn sa-btn--secondary">
                Cancel
              </button>
              <button className="sa-btn sa-btn--outline">
                <Icon name="download" size={20} />
                Download PDF
              </button>
              <button className="sa-btn">
                <Icon name="send" size={20} />
                Send to buyer
              </button>
            </div>
          </div>
        </div>
        <div id="dlg-accept" className="sa-scrim" style={{ position: "fixed", inset: "0", zIndex: "200", display: "none" }}>
          <div className="sa-dialog" style={{ width: "min(420px,100%)" }}>
            <h2>
              Accept this offer?
            </h2>
            <p>
              USD 1,205.00 / MT &middot; 300 MT &middot; FOB Karachi &middot; Total USD 361,500. This locks the terms and moves the deal to contract generation.
            </p>
            <div className="sa-dialog__actions">
              <button className="sa-btn sa-btn--secondary">
                Cancel
              </button>
              <button className="sa-btn">
                <Icon name="ok" size={20} />
                Confirm acceptance
              </button>
            </div>
          </div>
        </div>
        <div id="dlg-decline" className="sa-scrim" style={{ position: "fixed", inset: "0", zIndex: "200", display: "none" }}>
          <div className="sa-dialog" style={{ width: "min(420px,100%)" }}>
            <h2>
              Decline this offer?
            </h2>
            <p>
              Gulf Foods Trading will be notified. You can still send a new offer afterwards.
            </p>
            <div>
              <label className="sa-label">
                Reason (optional)
              </label>
              <textarea className="sa-textarea" rows={2} placeholder="Let them know why, if you&rsquo;d like&hellip;" />
            </div>
            <div className="sa-dialog__actions">
              <button className="sa-btn sa-btn--secondary">
                Cancel
              </button>
              <button className="sa-btn sa-btn--danger">
                Decline offer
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
