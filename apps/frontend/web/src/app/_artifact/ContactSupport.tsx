'use client';

import { useState, type FormEvent } from 'react';
import { Icon } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';
import './pages.css';

// Generated from the design canvas page "ContactSupport" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function ContactSupport() {
  const [error, setError] = useState<string | null>(null);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("Sending messages is not connected yet. Email support@saudaro.com in the meantime.");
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
                  <a href="/help">
                    Help
                  </a>
                </li>
                <li aria-current="page">
                  Contact support
                </li>
              </ol>
            </nav>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              <div style={{ maxWidth: "760px" }}>
                <h1 style={{ fontSize: "40px", lineHeight: "46px", margin: "0" }}>
                  Contact support
                </h1>
                <p style={{ margin: "12px 0 0", font: "400 18px/28px var(--font-sans)" }}>
                  Tell us what you need. We reply within one business day, and urgent shipment issues are prioritised.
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
                How do I contact SAUDARO support?
              </h2>
              <p>
                Use the form on this page, email support@saudaro.com, or message us from any deal page. Support is available Monday to Friday, 9:00–18:00 PKT and we reply within one business day.
              </p>
              <div className="pg-answer__m">
                Reviewed 27 November 2026 · SAUDARO editorial team
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "40px 0 72px", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div className="pg-split" style={{ gridTemplateColumns: "minmax(0,1.6fr) minmax(0,1fr)" }}>
              <form className="pg-panel" onSubmit={onSubmit} noValidate>
                {error && <p role="alert" className="sa-error">{error}</p>}
                <h3>
                  Send a message
                </h3>
                <div className="pg-form">
                  <div className="sa-field" style={{ gridColumn: "span 1" }}>
                    <label className="sa-label">
                      Your name
                    </label>
                    <input className="sa-input " placeholder="Full name" defaultValue="" name="your-name" />
                  </div>
                  <div className="sa-field" style={{ gridColumn: "span 1" }}>
                    <label className="sa-label">
                      Work email
                    </label>
                    <input className="sa-input " placeholder="name@company.com" defaultValue="" name="work-email" />
                  </div>
                  <div className="sa-field" style={{ gridColumn: "span 1" }}>
                    <label className="sa-label">
                      I am an
                    </label>
                    <select className="sa-select" name="i-am-an">
                      <option>
                        Importer
                      </option>
                      <option>
                        Exporter
                      </option>
                      <option>
                        Not sure yet
                      </option>
                    </select>
                  </div>
                  <div className="sa-field" style={{ gridColumn: "span 1" }}>
                    <label className="sa-label">
                      Topic
                    </label>
                    <select className="sa-select" name="topic">
                      <option>
                        RFQs and quotations
                      </option>
                      <option>
                        Verification
                      </option>
                      <option>
                        Negotiation
                      </option>
                      <option>
                        Shipping & customs
                      </option>
                      <option>
                        Payments
                      </option>
                      <option>
                        Account & security
                      </option>
                      <option>
                        Something else
                      </option>
                    </select>
                  </div>
                  <div className="sa-field" style={{ gridColumn: "span 2" }}>
                    <label className="sa-label">
                      Deal or RFQ reference (optional)
                    </label>
                    <input className="sa-input " placeholder="e.g. QT-2026-0412" defaultValue="" name="deal-or-rfq-reference-optional" />
                  </div>
                  <div className="sa-field" style={{ gridColumn: "span 2" }}>
                    <label className="sa-label">
                      How can we help?
                    </label>
                    <textarea className="sa-textarea" rows={5} placeholder="Describe your question or the problem you are seeing" name="how-can-we-help" />
                  </div>
                  <div className="sa-field" style={{ gridColumn: "span 2" }}>
                    <label className="sa-label">
                      Attachments
                    </label>
                    <button className="sa-btn sa-btn--outline" type="button">
                      <Icon name="paperclip" size={20} />
                      Attach files
                    </button>
                    <span className="sa-muted" style={{ font: "400 12px/16px var(--font-sans)" }}>
                      PDF, image or spreadsheet
                    </span>
                  </div>
                </div>
                <button className="sa-btn sa-btn--lg" style={{ justifySelf: "start" }} type="submit">
                  Send message
                  <Icon name="send" size={20} />
                </button>
              </form>
              <aside style={{ display: "grid", gap: "10px" }}>
                <div className="pg-panel">
                  <h3>
                    Other ways to reach us
                  </h3>
                  <ul className="pg-list">
                    <li>
                      <Icon name="envelope-simple" size={20} />
                      <span>
                        <b>
                          Email
                        </b>
                        <br />
                        support@saudaro.com
                      </span>
                    </li>
                    <li>
                      <Icon name="clock" size={20} />
                      <span>
                        <b>
                          Hours
                        </b>
                        <br />
                        Monday to Friday, 9:00–18:00 PKT
                      </span>
                    </li>
                    <li>
                      <Icon name="msg" size={20} />
                      <span>
                        <b>
                          In-app
                        </b>
                        <br />
                        Message us from any deal page
                      </span>
                    </li>
                  </ul>
                </div>
                <div className="pg-panel">
                  <h3>
                    Faster answers
                  </h3>
                  <a href="/help" className="sa-btn sa-btn--text" style={{ justifySelf: "start", paddingLeft: "0" }}>
                    Browse the help center
                    <Icon name="arrow-square-out" size={20} />
                  </a>
                  <a href="/incoterms" className="sa-btn sa-btn--text" style={{ justifySelf: "start", paddingLeft: "0" }}>
                    Read the Incoterms® guide
                    <Icon name="arrow-square-out" size={20} />
                  </a>
                  <a href="/safety-disputes" className="sa-btn sa-btn--text" style={{ justifySelf: "start", paddingLeft: "0" }}>
                    Report a suspicious listing
                    <Icon name="arrow-square-out" size={20} />
                  </a>
                </div>
              </aside>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
