import { Icon } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';
import './pages.css';

// Generated from the design canvas page "CustomsDocuments" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function CustomsDocuments() {
  return (
    <>
      <SiteHeader surface="app" />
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
                  <a href="/tracking">
                    Tracking
                  </a>
                </li>
                <li aria-current="page">
                  Customs documents
                </li>
              </ol>
            </nav>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              <div style={{ maxWidth: "760px" }}>
                <h1 style={{ fontSize: "40px", lineHeight: "46px", margin: "0" }}>
                  Customs documents
                </h1>
                <p style={{ margin: "12px 0 0", font: "400 18px/28px var(--font-sans)" }}>
                  The paperwork for each shipment, checked against the contract before it reaches the port.
                </p>
              </div>
              <button className="sa-btn sa-btn--lg">
                <Icon name="paperclip" size={20} />
                Upload document
              </button>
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
                Why do customs documents need to match?
              </h2>
              <p>
                Description, quantity, HS code and consignee must be consistent across the commercial invoice, packing list, bill of lading and any letter of credit. Mismatches are a common cause of customs delay and letter-of-credit refusal.
              </p>
              <div className="pg-answer__m">
                Reviewed 27 November 2026 · SAUDARO editorial team
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "32px 0 72px", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div className="pg-row" style={{ marginBottom: "10px" }}>
              <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                <div className="neg-ico">
                  <Icon name="package" size={20} />
                </div>
                <div>
                  <h3>
                    QT-2026-0412 · Basmati Rice 1121 Steam · 300 MT
                  </h3>
                  <p>
                    FOB Karachi → Jebel Ali · Gulf Foods Trading
                  </p>
                </div>
              </div>
              <div style={{ display: "flex", gap: "8px" }}>
                <span className="sa-badge ic-row">
                  <Icon name="clock" size={20} />
                  In production
                </span>
                <span className="sa-badge sa-badge--success ic-row">
                  <Icon name="ok" size={20} />
                  4 of 7 ready
                </span>
              </div>
            </div>
            <div className="pg-tablewrap">
              <table className="sa-table pg-table ">
                <thead>
                  <tr>
                    <th>
                      Document
                    </th>
                    <th>
                      Issued by
                    </th>
                    <th>
                      File
                    </th>
                    <th>
                      Status
                    </th>
                    <th>
                      Date
                    </th>
                    <th>
                      Notes
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      Commercial invoice
                    </td>
                    <td>
                      Al Noor Foods
                    </td>
                    <td>
                      CI-2026-0412.pdf
                    </td>
                    <td>
                      <span className="sa-badge sa-badge--success ic-row">
                        <Icon name="ok" size={20} />
                        Uploaded
                      </span>
                    </td>
                    <td>
                      14 Nov 2026
                    </td>
                    <td>
                      Price and description match the accepted offer
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Packing list
                    </td>
                    <td>
                      Al Noor Foods
                    </td>
                    <td>
                      PL-2026-0412.pdf
                    </td>
                    <td>
                      <span className="sa-badge sa-badge--success ic-row">
                        <Icon name="ok" size={20} />
                        Uploaded
                      </span>
                    </td>
                    <td>
                      14 Nov 2026
                    </td>
                    <td>
                      300 MT in 25 kg bags, loaded in 13 × 20ft containers
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Phytosanitary certificate
                    </td>
                    <td>
                      Dept. of Plant Protection
                    </td>
                    <td>
                      PHY-2026-0412.pdf
                    </td>
                    <td>
                      <span className="sa-badge sa-badge--success ic-row">
                        <Icon name="ok" size={20} />
                        Valid
                      </span>
                    </td>
                    <td>
                      15 Nov 2026
                    </td>
                    <td>
                      Issued for the consignment; check name and HS code
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Certificate of origin
                    </td>
                    <td>
                      Chamber of Commerce
                    </td>
                    <td>
                      —
                    </td>
                    <td>
                      <span className="sa-badge sa-badge--warning ic-row">
                        <Icon name="clock" size={20} />
                        Pending
                      </span>
                    </td>
                    <td>
                      —
                    </td>
                    <td>
                      Needed for destination customs
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Bill of lading
                    </td>
                    <td>
                      Shipping line
                    </td>
                    <td>
                      Draft B/L
                    </td>
                    <td>
                      <span className="sa-badge sa-badge--warning ic-row">
                        <Icon name="warn" size={20} />
                        Draft — check
                      </span>
                    </td>
                    <td>
                      Draft
                    </td>
                    <td>
                      Check consignee, notify party and description before the final B/L is issued
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Export goods declaration
                    </td>
                    <td>
                      Customs broker
                    </td>
                    <td>
                      GD — filed
                    </td>
                    <td>
                      <span className="sa-badge sa-badge--success ic-row">
                        <Icon name="ok" size={20} />
                        Cleared
                      </span>
                    </td>
                    <td>
                      16 Nov 2026
                    </td>
                    <td>
                      Filed through the customs single window
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Insurance certificate
                    </td>
                    <td>
                      Buyer’s insurer
                    </td>
                    <td>
                      Not required from seller
                    </td>
                    <td>
                      <span className="sa-badge ic-row">
                        <Icon name="info" size={20} />
                        Buyer arranges
                      </span>
                    </td>
                    <td>
                      —
                    </td>
                    <td>
                      FOB: the buyer arranges cargo insurance
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="pg-note" style={{ marginTop: "10px" }}>
              <Icon name="info" size={20} />
              <span>
                The description, quantity, HS code and consignee must match across the commercial invoice, packing list, bill of lading and any letter of credit. A mismatch is the most common reason for customs delay or LC refusal.
              </span>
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
      </main>
      <SiteFooter />
    </>
  );
}
