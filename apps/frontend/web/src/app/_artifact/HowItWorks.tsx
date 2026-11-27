import { Icon } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';
import './pages.css';

// Generated from the design canvas page "HowItWorks" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function HowItWorks() {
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
                <li aria-current="page">
                  How it works
                </li>
              </ol>
            </nav>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              <div style={{ maxWidth: "760px" }}>
                <span className="sa-badge sa-badge--outline" style={{ marginBottom: "12px" }}>
                  For both sides of the trade
                </span>
                <h1 style={{ fontSize: "40px", lineHeight: "46px", margin: "0" }}>
                  How SAUDARO works
                </h1>
                <p style={{ margin: "12px 0 0", font: "400 18px/28px var(--font-sans)" }}>
                  One place to request a quotation, check the paperwork behind it, negotiate terms and follow the shipment — for importers and exporters.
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
                How does SAUDARO work?
              </h2>
              <p>
                Importers post an RFQ, verified exporters reply with priced quotations and sample documents, both sides negotiate in one thread, and the confirmed deal is tracked through shipment and customs. SAUDARO is a marketplace and deal-record platform; the sales contract is between buyer and seller.
              </p>
              <div className="pg-answer__m">
                Reviewed 27 November 2026 · SAUDARO editorial team
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "56px 0 24px", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                For importers
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                From a request to a delivered shipment.
              </p>
            </div>
            <div className="pg-steps pg-mergegrid" style={{ gridTemplateColumns: "repeat(5,minmax(0,1fr))" }}>
              <div className="pg-step">
                <span className="pg-n">
                  1
                </span>
                <h3>
                  Post an RFQ
                </h3>
                <p>
                  Describe the product, quantity, target price, destination port, Incoterms® 2020 rule and payment terms.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  2
                </span>
                <h3>
                  Receive quotations
                </h3>
                <p>
                  Verified exporters reply with price, lead time and sample documents attached.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  3
                </span>
                <h3>
                  Check the documents
                </h3>
                <p>
                  Compare certificates, expiry dates and verification levels side by side.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  4
                </span>
                <h3>
                  Negotiate in one thread
                </h3>
                <p>
                  Counter on price, quantity or terms. Every offer and file is logged.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  5
                </span>
                <h3>
                  Confirm and track
                </h3>
                <p>
                  Accept the final offer, generate the contract and follow production to delivery.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "24px 0 56px", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                For exporters
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                From a verified profile to a paid order.
              </p>
            </div>
            <div className="pg-steps pg-mergegrid" style={{ gridTemplateColumns: "repeat(5,minmax(0,1fr))" }}>
              <div className="pg-step">
                <span className="pg-n">
                  1
                </span>
                <h3>
                  Get verified
                </h3>
                <p>
                  Submit company registration, export authorisation and certificates for review.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  2
                </span>
                <h3>
                  List products
                </h3>
                <p>
                  Add specifications, MOQ, packing, HS code and sample documents to each listing.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  3
                </span>
                <h3>
                  Quote on RFQs
                </h3>
                <p>
                  Respond to open requests that match what you ship.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  4
                </span>
                <h3>
                  Negotiate and agree
                </h3>
                <p>
                  Send revised offers, share a proforma invoice and agree payment terms.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  5
                </span>
                <h3>
                  Ship and upload documents
                </h3>
                <p>
                  Attach the commercial invoice, packing list, bill of lading and certificates to the deal.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "64px 0", background: "#F6F9FC", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                The paper trail of a deal
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Each stage produces a standard trade document, stored against the deal so both sides see the same record.
              </p>
            </div>
            <div className="pg-tablewrap">
              <table className="sa-table pg-table ">
                <thead>
                  <tr>
                    <th>
                      Stage
                    </th>
                    <th>
                      Document
                    </th>
                    <th>
                      Created by
                    </th>
                    <th>
                      Purpose
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      Request
                    </td>
                    <td>
                      Request for quotation (RFQ)
                    </td>
                    <td>
                      Importer
                    </td>
                    <td>
                      Defines product, quantity, Incoterms® rule, destination and payment terms
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Offer
                    </td>
                    <td>
                      Quotation / proforma invoice
                    </td>
                    <td>
                      Exporter
                    </td>
                    <td>
                      Binding price and terms for the buyer to accept or counter
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Agreement
                    </td>
                    <td>
                      Sales contract
                    </td>
                    <td>
                      Both parties
                    </td>
                    <td>
                      Records final terms, inspection and claim period, governing law
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Shipment
                    </td>
                    <td>
                      Commercial invoice and packing list
                    </td>
                    <td>
                      Exporter
                    </td>
                    <td>
                      Customs valuation, payment and cargo description
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Transport
                    </td>
                    <td>
                      Bill of lading (sea) or air waybill (air)
                    </td>
                    <td>
                      Carrier
                    </td>
                    <td>
                      Receipt for cargo and contract of carriage; the original B/L is a document of title
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Clearance
                    </td>
                    <td>
                      Certificate of origin, phytosanitary or quality certificates
                    </td>
                    <td>
                      Issuing authority or lab
                    </td>
                    <td>
                      Duty treatment and import compliance
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section style={{ padding: "56px 0", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Common questions
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }} />
            </div>
            <div className="pg-faq">
              <details>
                <summary>
                  Does SAUDARO buy or sell goods?
                  <span className="pg-chev">
                    <Icon name="plus-circle" size={20} />
                  </span>
                </summary>
                <p>
                  No. SAUDARO is a marketplace and deal-record platform. The sales contract is between the importer and the exporter.
                </p>
              </details>
              <details>
                <summary>
                  Is it free to post an RFQ?
                  <span className="pg-chev">
                    <Icon name="plus-circle" size={20} />
                  </span>
                </summary>
                <p>
                  Yes. Importers can post RFQs, receive quotations and negotiate at no charge. See Pricing & fees for exporter plans.
                </p>
              </details>
              <details>
                <summary>
                  What does a verified badge mean?
                  <span className="pg-chev">
                    <Icon name="plus-circle" size={20} />
                  </span>
                </summary>
                <p>
                  It means the exporter’s company, authorisation and certificates were checked at the level shown. It is not a guarantee of performance — see Trust & verification.
                </p>
              </details>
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
                Start with a free account
              </h2>
              <p style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Post your first RFQ or build your exporter profile in minutes.
              </p>
            </div>
            <div className="btn-row">
              <a className="sa-btn sa-btn--inverse sa-btn--lg" href="/register">
                Create free account
              </a>
              <button className="sa-btn sa-btn--inverse-ghost sa-btn--lg">
                Talk to our team
              </button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
