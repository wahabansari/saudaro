import { Icon } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';
import './pages.css';

// Generated from the design canvas page "Pricing" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function Pricing() {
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
                  <a href="/how-it-works">
                    How it works
                  </a>
                </li>
                <li aria-current="page">
                  Pricing & fees
                </li>
              </ol>
            </nav>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              <div style={{ maxWidth: "760px" }}>
                <h1 style={{ fontSize: "40px", lineHeight: "46px", margin: "0" }}>
                  Pricing & fees
                </h1>
                <p style={{ margin: "12px 0 0", font: "400 18px/28px var(--font-sans)" }}>
                  Importers use SAUDARO free. Exporters choose how they want to list and pay.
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
                How much does SAUDARO cost?
              </h2>
              <p>
                Importers pay nothing to post RFQs, receive quotations, negotiate and track shipments. Exporters can list for free and pay a success fee only on deals confirmed through SAUDARO, or choose a monthly plan. Freight, insurance, duties and bank charges are set between the parties.
              </p>
              <div className="pg-answer__m">
                Reviewed 27 November 2026 · SAUDARO editorial team
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "40px 0 56px", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", gap: "10px" }}>
              <div className="pg-panel" style={{ gap: "18px" }}>
                <div>
                  <span className="sa-badge sa-badge--outline">
                    For buyers
                  </span>
                  <h3 style={{ marginTop: "12px" }}>
                    Importer
                  </h3>
                  <div style={{ font: "700 30px/38px var(--font-sans)", color: "#0F2A63", marginTop: "6px" }}>
                    Free
                  </div>
                  <span className="sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                    For buyers
                  </span>
                </div>
                <ul className="pg-list">
                  <li>
                    <Icon name="checks" size={20} />
                    Post unlimited RFQs
                  </li>
                  <li>
                    <Icon name="checks" size={20} />
                    Receive and compare quotations
                  </li>
                  <li>
                    <Icon name="checks" size={20} />
                    Negotiate and share documents in-thread
                  </li>
                  <li>
                    <Icon name="checks" size={20} />
                    Track shipments and customs documents
                  </li>
                </ul>
                <a className="sa-btn sa-btn--outline" style={{ marginTop: "auto" }} href="/register">
                  Create free account
                </a>
              </div>
              <div className="pg-panel" style={{ border: "1.5px solid #1F4C9E", boxShadow: "0 8px 24px rgba(31,76,158,.12)", gap: "18px" }}>
                <div>
                  <span className="sa-badge sa-badge--success">
                    Most exporters
                  </span>
                  <h3 style={{ marginTop: "12px" }}>
                    Exporter Standard
                  </h3>
                  <div style={{ font: "700 30px/38px var(--font-sans)", color: "#0F2A63", marginTop: "6px" }}>
                    Free to list
                  </div>
                  <span className="sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                    Pay only when you win
                  </span>
                </div>
                <ul className="pg-list">
                  <li>
                    <Icon name="checks" size={20} />
                    Company profile and verification
                  </li>
                  <li>
                    <Icon name="checks" size={20} />
                    Up to 20 product listings
                  </li>
                  <li>
                    <Icon name="checks" size={20} />
                    Quote on RFQs matching your products
                  </li>
                  <li>
                    <Icon name="checks" size={20} />
                    A success fee applies on closed deals — shown before you accept
                  </li>
                </ul>
                <button className="sa-btn " style={{ marginTop: "auto" }}>
                  Start verification
                </button>
              </div>
              <div className="pg-panel" style={{ gap: "18px" }}>
                <div>
                  <span className="sa-badge sa-badge--outline">
                    For high-volume sellers
                  </span>
                  <h3 style={{ marginTop: "12px" }}>
                    Exporter Pro
                  </h3>
                  <div style={{ font: "700 30px/38px var(--font-sans)", color: "#0F2A63", marginTop: "6px" }}>
                    Monthly plan
                  </div>
                  <span className="sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                    For high-volume sellers
                  </span>
                </div>
                <ul className="pg-list">
                  <li>
                    <Icon name="checks" size={20} />
                    Everything in Standard
                  </li>
                  <li>
                    <Icon name="checks" size={20} />
                    Unlimited listings and team seats
                  </li>
                  <li>
                    <Icon name="checks" size={20} />
                    Priority review of documents
                  </li>
                  <li>
                    <Icon name="checks" size={20} />
                    Featured placement and buyer analytics
                  </li>
                </ul>
                <button className="sa-btn sa-btn--outline" style={{ marginTop: "auto" }}>
                  Talk to sales
                </button>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "56px 0", background: "#F6F9FC", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                What is never part of our fees
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Costs that belong to the trade itself are agreed between you and your counterparty.
              </p>
            </div>
            <div className="pg-tablewrap">
              <table className="sa-table pg-table ">
                <thead>
                  <tr>
                    <th>
                      Cost
                    </th>
                    <th>
                      Who normally pays
                    </th>
                    <th>
                      Set by
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      Product price and payment terms
                    </td>
                    <td>
                      Importer
                    </td>
                    <td>
                      The sales contract
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Freight and insurance
                    </td>
                    <td>
                      Depends on the Incoterms® 2020 rule agreed
                    </td>
                    <td>
                      Incoterms® rule and contract
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Export duties, taxes and clearance
                    </td>
                    <td>
                      Exporter (buyer under EXW)
                    </td>
                    <td>
                      Customs authority and Incoterms® rule
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Import duty, VAT/GST and clearance
                    </td>
                    <td>
                      Importer (except DDP)
                    </td>
                    <td>
                      Destination customs authority
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Bank charges, LC fees
                    </td>
                    <td>
                      As agreed — often the applicant for issuing charges, beneficiary for advising charges
                    </td>
                    <td>
                      LC terms
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Independent inspection
                    </td>
                    <td>
                      As agreed
                    </td>
                    <td>
                      The sales contract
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
                Fees questions
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }} />
            </div>
            <div className="pg-faq">
              <details>
                <summary>
                  When is a success fee charged?
                  <span className="pg-chev">
                    <Icon name="plus-circle" size={20} />
                  </span>
                </summary>
                <p>
                  Only when a deal is confirmed through SAUDARO. The rate is shown on the offer before you accept it.
                </p>
              </details>
              <details>
                <summary>
                  Are there fees to verify?
                  <span className="pg-chev">
                    <Icon name="plus-circle" size={20} />
                  </span>
                </summary>
                <p>
                  No. Verification is part of every exporter account.
                </p>
              </details>
              <details>
                <summary>
                  Do importers pay anything?
                  <span className="pg-chev">
                    <Icon name="plus-circle" size={20} />
                  </span>
                </summary>
                <p>
                  No. Posting RFQs, negotiating and tracking are free for importers.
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
            </ul>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
