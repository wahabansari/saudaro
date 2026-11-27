'use client';

import { useState, type FormEvent } from 'react';
import { Icon } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';
import './pages.css';

// Generated from the design canvas page "SafetyDisputes" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function SafetyDisputes() {
  const [error, setError] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("Reports are not connected yet. Email support@saudaro.com in the meantime.");
  }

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
                  <a href="/trust-verification">
                    Trust & verification
                  </a>
                </li>
                <li aria-current="page">
                  Safety & disputes
                </li>
              </ol>
            </nav>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              <div style={{ maxWidth: "760px" }}>
                <h1 style={{ fontSize: "40px", lineHeight: "46px", margin: "0" }}>
                  Safety & disputes
                </h1>
                <p style={{ margin: "12px 0 0", font: "400 18px/28px var(--font-sans)" }}>
                  How we keep trade safe, and what to do when a shipment, document or counterparty does not match what was agreed.
                </p>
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
                What should I do if a shipment does not match the contract?
              </h2>
              <p>
                Raise it in the deal thread with evidence, check the specification and claim period in your contract, open a dispute from the deal page, and use SAUDARO mediation. If that fails, the dispute follows the governing law and arbitration clause in your contract.
              </p>
              <div className="pg-answer__m">
                Reviewed 27 November 2026 · SAUDARO editorial team
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "56px 0", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                If something goes wrong
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Follow these steps in order. Keeping everything in the thread makes each step faster.
              </p>
            </div>
            <div className="pg-steps pg-mergegrid" style={{ gridTemplateColumns: "repeat(5,minmax(0,1fr))" }}>
              <div className="pg-step">
                <span className="pg-n">
                  1
                </span>
                <h3>
                  Raise it in the thread
                </h3>
                <p>
                  Describe the issue and attach evidence: photos, inspection report, bill of lading, certificate of analysis.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  2
                </span>
                <h3>
                  Check the contract
                </h3>
                <p>
                  Look at the specification, inspection method and claim period you agreed.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  3
                </span>
                <h3>
                  Open a dispute
                </h3>
                <p>
                  Submit the dispute from the deal page. The other side is notified and can respond.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  4
                </span>
                <h3>
                  Mediation
                </h3>
                <p>
                  Our team reviews the deal record and proposes a resolution both sides can accept.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  5
                </span>
                <h3>
                  Escalate if needed
                </h3>
                <p>
                  If mediation fails, the dispute follows the governing law and arbitration clause in your contract.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "64px 0", background: "#F6F9FC", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Safety checklist
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }} />
            </div>
            <div className="pg-mergegrid" style={{ gridTemplateColumns: "repeat(3,minmax(0,1fr))" }}>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="verified-badge" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Verify before paying
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Check the exporter’s level, certificate scope and expiry. Confirm bank details in the thread, never by email attachment alone.
                </p>
              </div>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="lock" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Keep it on-platform
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Agree changes in the thread so every offer is logged. Be careful with requests to move to other channels.
                </p>
              </div>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="certificate" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Inspect cargo
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Use an independent pre-shipment inspection for high-value or specification-sensitive goods.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "56px 0", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Report an issue or appeal a decision
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                We acknowledge every report and tell you the outcome in writing.
              </p>
            </div>
            <div className="pg-split" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <form className="pg-panel" id="report" onSubmit={onSubmit} noValidate>
                {error && <p role="alert" className="sa-error">{error}</p>}
                <h3>
                  Report an issue
                </h3>
                <div className="pg-form">
                  <div className="sa-field" style={{ gridColumn: "span 2" }}>
                    <label className="sa-label">
                      What are you reporting?
                    </label>
                    <select className="sa-select" name="what-are-you-reporting">
                      <option>
                        Listing or product
                      </option>
                      <option>
                        Exporter profile
                      </option>
                      <option>
                        Document that looks altered
                      </option>
                      <option>
                        Message or behaviour
                      </option>
                      <option>
                        Shipment or delivery
                      </option>
                    </select>
                  </div>
                  <div className="sa-field" style={{ gridColumn: "span 2" }}>
                    <label className="sa-label">
                      Reference (optional)
                    </label>
                    <input className="sa-input " placeholder="e.g. QT-2026-0412 or a listing URL" defaultValue="" name="reference-optional" />
                  </div>
                  <div className="sa-field" style={{ gridColumn: "span 2" }}>
                    <label className="sa-label">
                      Describe the issue
                    </label>
                    <textarea className="sa-textarea" rows={4} placeholder="What happened, and when?" name="describe-the-issue" />
                  </div>
                  <div className="sa-field" style={{ gridColumn: "span 2" }}>
                    <label className="sa-label">
                      Evidence
                    </label>
                    <button className="sa-btn sa-btn--outline" type="button">
                      <Icon name="paperclip" size={20} />
                      Attach files
                    </button>
                  </div>
                </div>
                <button className="sa-btn" type="submit">
                  Submit report
                </button>
              </form>
              <div className="pg-panel" id="appeal">
                <h3>
                  Appeal a decision
                </h3>
                <p className="sa-muted" style={{ margin: "0", font: "400 14px/22px var(--font-sans)" }}>
                  If a document was rejected, a badge was lowered or a listing was removed, tell us why you disagree and add anything new we should review.
                </p>
                <div className="pg-form">
                  <div className="sa-field" style={{ gridColumn: "span 2" }}>
                    <label className="sa-label">
                      Decision reference
                    </label>
                    <input className="sa-input " placeholder="e.g. VER-2026-1187" defaultValue="" />
                  </div>
                  <div className="sa-field" style={{ gridColumn: "span 2" }}>
                    <label className="sa-label">
                      Why should we look again?
                    </label>
                    <textarea className="sa-textarea" rows={4} placeholder="Add context or corrected documents" />
                  </div>
                  <div className="sa-field" style={{ gridColumn: "span 2" }}>
                    <label className="sa-label">
                      New documents
                    </label>
                    <button className="sa-btn sa-btn--outline" type="button">
                      <Icon name="paperclip" size={20} />
                      Attach files
                    </button>
                  </div>
                </div>
                <button className="sa-btn">
                  Submit appeal
                </button>
              </div>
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
                <a href="https://academy.iccwbo.org/documentary-credits-rules-guidelines-terminology" rel="noopener">
                  Documentary credits: rules, guidelines and terminology (UCP 600)
                </a>
                <span>
                  ICC Academy
                </span>
              </li>
              <li>
                <a href="https://maersk.com/logistics-explained/shipping-documentation/2023/10/03/difference-bill-of-lading-sea-waybill" rel="noopener">
                  Bill of lading vs sea waybill
                </a>
                <span>
                  Maersk
                </span>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
