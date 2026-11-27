import { Icon } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';
import './pages.css';

// Generated from the design canvas page "Verification" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function Verification() {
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
                  Trust & verification
                </li>
              </ol>
            </nav>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              <div style={{ maxWidth: "760px" }}>
                <span className="sa-badge sa-badge--outline" style={{ marginBottom: "12px" }}>
                  Document-verified trade
                </span>
                <h1 style={{ fontSize: "40px", lineHeight: "46px", margin: "0" }}>
                  Trust & verification
                </h1>
                <p style={{ margin: "12px 0 0", font: "400 18px/28px var(--font-sans)" }}>
                  Every badge on SAUDARO points to documents a reviewer has actually opened. Here is what we check, how often, and what a badge does and does not mean.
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
                What does a verified badge mean?
              </h2>
              <p>
                A verified badge means the exporter’s company, authorisation and certificates were reviewed at the level shown and were valid on the review date. It is not a guarantee of performance, quality or payment; use contract terms and inspection for that.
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
                The four verification levels
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Levels build on each other. A listing shows the highest level reached.
              </p>
            </div>
            <div className="pg-mergegrid" style={{ gridTemplateColumns: "repeat(4,minmax(0,1fr))" }}>
              <div className="sx-card flat pg-card">
                <span className="sa-badge sa-badge--success" style={{ justifySelf: "start" }}>
                  Level 1
                </span>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Business identity
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Company registration and tax registration; legal name and address match the profile.
                </p>
              </div>
              <div className="sx-card flat pg-card">
                <span className="sa-badge sa-badge--success" style={{ justifySelf: "start" }}>
                  Level 2
                </span>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Export authorisation
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Exporter or customs registration and any commodity permit required for the product.
                </p>
              </div>
              <div className="sx-card flat pg-card">
                <span className="sa-badge sa-badge--success" style={{ justifySelf: "start" }}>
                  Level 3
                </span>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Certifications
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Product and facility certificates are genuine, in the company’s name, in scope and in date.
                </p>
              </div>
              <div className="sx-card flat pg-card">
                <span className="sa-badge sa-badge--success" style={{ justifySelf: "start" }}>
                  Level 4
                </span>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Sample documents
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Sample commercial invoice, packing list and quality report are complete and consistent.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "64px 0", background: "#F6F9FC", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                What happens to a document
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Every file goes through the same five checks.
              </p>
            </div>
            <div className="pg-steps pg-mergegrid" style={{ gridTemplateColumns: "repeat(5,minmax(0,1fr))" }}>
              <div className="pg-step">
                <span className="pg-n">
                  1
                </span>
                <h3>
                  Upload
                </h3>
                <p>
                  PDF or image. We keep the original file untouched.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  2
                </span>
                <h3>
                  Automated checks
                </h3>
                <p>
                  File integrity, readable text, issue and expiry dates.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  3
                </span>
                <h3>
                  Human review
                </h3>
                <p>
                  A reviewer confirms issuer, scope and that the name matches the company.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  4
                </span>
                <h3>
                  Decision
                </h3>
                <p>
                  Approved, more information needed, or rejected with a reason.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  5
                </span>
                <h3>
                  Monitoring
                </h3>
                <p>
                  Expiry is tracked; the badge changes to Expired when a document lapses.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "56px 0", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Document status labels
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                These labels appear on exporter profiles and product listings.
              </p>
            </div>
            <div className="pg-tablewrap">
              <table className="sa-table pg-table ">
                <thead>
                  <tr>
                    <th>
                      Label
                    </th>
                    <th>
                      Meaning
                    </th>
                    <th>
                      What buyers see
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <span className="sa-badge sa-badge--success ic-row">
                        <Icon name="ok" size={20} />
                        Valid
                      </span>
                    </td>
                    <td>
                      Reviewed, in date and in the company’s name
                    </td>
                    <td>
                      Document can be opened and downloaded
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="sa-badge sa-badge--warning ic-row">
                        <Icon name="clock" size={20} />
                        Expires soon
                      </span>
                    </td>
                    <td>
                      Expiry date within the next 30 days
                    </td>
                    <td>
                      Valid, with a reminder to ask about renewal
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="sa-badge sa-badge--warning ic-row">
                        <Icon name="warn" size={20} />
                        Expired
                      </span>
                    </td>
                    <td>
                      Expiry date has passed
                    </td>
                    <td>
                      Does not count toward the verification level
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="sa-badge ic-row">
                        <Icon name="clock" size={20} />
                        Pending review
                      </span>
                    </td>
                    <td>
                      Uploaded, not yet reviewed
                    </td>
                    <td>
                      Shown as not yet verified
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="sa-badge sa-badge--danger ic-row">
                        <Icon name="x-circle" size={20} />
                        Rejected
                      </span>
                    </td>
                    <td>
                      Could not be confirmed
                    </td>
                    <td>
                      Not shown; the exporter is told why
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section style={{ padding: "64px 0", background: "#F6F9FC", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                What a badge does — and does not — mean
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }} />
            </div>
            <div className="pg-split" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div className="pg-panel">
                <h3>
                  A badge means
                </h3>
                <ul className="pg-list">
                  <li>
                    <Icon name="checks" size={20} />
                    The company exists and is registered under the name shown
                  </li>
                  <li>
                    <Icon name="checks" size={20} />
                    The listed certificates were reviewed and were valid on the review date
                  </li>
                  <li>
                    <Icon name="checks" size={20} />
                    Sample documents match how the exporter documents shipments
                  </li>
                </ul>
              </div>
              <div className="pg-panel">
                <h3>
                  A badge does not mean
                </h3>
                <ul className="pg-list">
                  <li>
                    <Icon name="info" size={20} />
                    That any particular shipment will meet its specification — use inspection and a contract
                  </li>
                  <li>
                    <Icon name="info" size={20} />
                    That SAUDARO is a party to the sale or guarantees payment
                  </li>
                  <li>
                    <Icon name="info" size={20} />
                    That a certificate covers products or sites outside its stated scope
                  </li>
                </ul>
              </div>
            </div>
            <div className="pg-note" style={{ marginTop: "10px" }}>
              <Icon name="info" size={20} />
              <span>
                Always check the certificate scope, issuing body and expiry date, and agree an independent pre-shipment inspection for high-value orders.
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
                <a href="https://ippc.int/en/countries/pakistan/reportingobligation/2016/09/phytosanitary-requirements-according-to-law-of-the-islamic-republic-of-pakistan-in-the-field-of-plant-quarantine-for-importing-countries/" rel="noopener">
                  Pakistan: phytosanitary requirements and the NPPO
                </a>
                <span>
                  International Plant Protection Convention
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
                Questions about a badge?
              </h2>
              <p style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Appeal a decision or report an issue with a listing — our team reviews every case.
              </p>
            </div>
            <div className="btn-row">
              <a className="sa-btn sa-btn--inverse sa-btn--lg" href="/safety-disputes">
                Report an issue
              </a>
              <a className="sa-btn sa-btn--inverse-ghost sa-btn--lg" href="/safety-disputes">
                Appeal a decision
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
