import { Icon } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';
import './pages.css';

// Generated from the design canvas page "ForExporters" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function ForExporters() {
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
                  <a href="/exporters">
                    Exporters
                  </a>
                </li>
                <li aria-current="page">
                  Become a verified exporter
                </li>
              </ol>
            </nav>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              <div style={{ maxWidth: "760px" }}>
                <span className="sa-badge sa-badge--outline" style={{ marginBottom: "12px" }}>
                  For exporters
                </span>
                <h1 style={{ fontSize: "40px", lineHeight: "46px", margin: "0" }}>
                  Become a verified exporter
                </h1>
                <p style={{ margin: "12px 0 0", font: "400 18px/28px var(--font-sans)" }}>
                  Show buyers the documents behind your products. Verification is reviewed by people, level by level, and stays visible on every listing.
                </p>
              </div>
              <button className="sa-btn sa-btn--lg">
                Start verification
                <Icon name="arrow-square-out" size={20} />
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
                How do I become a verified exporter?
              </h2>
              <p>
                Create an account, add your company details and upload documents for four levels: business identity, export authorisation, certifications and sample documents. A reviewer checks authenticity, name match and validity, and re-checks each document when it expires.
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
                Four levels of verification
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Complete as many as you can; each one unlocks more buyers and better placement.
              </p>
            </div>
            <div className="pg-mergegrid" style={{ gridTemplateColumns: "repeat(4,minmax(0,1fr))" }}>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="location" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Level 1 · Business identity
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Company registration certificate and tax registration (for example an NTN in Pakistan). Name and address are matched to your profile.
                </p>
              </div>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="certificate" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Level 2 · Export authorisation
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Exporter or customs registration and any commodity-specific export permit your product requires. Required to quote on RFQs.
                </p>
              </div>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="verified-badge" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Level 3 · Certifications
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Valid product and facility certificates such as ISO 22000, HACCP, Halal, ISO 13485, GOTS or phytosanitary, with issuer and expiry.
                </p>
              </div>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="file-check" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Level 4 · Sample documents
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  A sample commercial invoice, packing list and quality report attached to each listing so buyers can see how you document a shipment.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "64px 0", background: "#F6F9FC", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                How onboarding works
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }} />
            </div>
            <div className="pg-steps pg-mergegrid" style={{ gridTemplateColumns: "repeat(5,minmax(0,1fr))" }}>
              <div className="pg-step">
                <span className="pg-n">
                  1
                </span>
                <h3>
                  Create your account
                </h3>
                <p>
                  Use a business email. One account per company, with team members added later.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  2
                </span>
                <h3>
                  Add company details
                </h3>
                <p>
                  Legal name, registered address, product scope and ship-from locations.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  3
                </span>
                <h3>
                  Upload documents
                </h3>
                <p>
                  PDF or image files. Expiry dates are read and tracked for you.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  4
                </span>
                <h3>
                  Review
                </h3>
                <p>
                  We check authenticity, name match and validity, and may ask for a clearer copy.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  5
                </span>
                <h3>
                  Get your badge
                </h3>
                <p>
                  Your level appears on your profile and every listing. We re-check at each expiry.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "56px 0", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Before you apply
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Have these ready to avoid a second review round.
              </p>
            </div>
            <div className="pg-split" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div className="pg-panel">
                <h3>
                  Documents to prepare
                </h3>
                <ul className="pg-list">
                  <li>
                    <Icon name="checks" size={20} />
                    Company registration certificate (scanned, all pages)
                  </li>
                  <li>
                    <Icon name="checks" size={20} />
                    Tax registration certificate
                  </li>
                  <li>
                    <Icon name="checks" size={20} />
                    Exporter or customs registration and any commodity permit
                  </li>
                  <li>
                    <Icon name="checks" size={20} />
                    Product and facility certificates that are still valid
                  </li>
                  <li>
                    <Icon name="checks" size={20} />
                    Sample commercial invoice, packing list and a recent quality or inspection report
                  </li>
                  <li>
                    <Icon name="checks" size={20} />
                    Bank details letter in the company name (for payment terms discussions)
                  </li>
                </ul>
              </div>
              <div className="pg-panel">
                <h3>
                  Good to know
                </h3>
                <ul className="pg-list">
                  <li>
                    <Icon name="info" size={20} />
                    Documents must be in the company’s legal name. Personal-name documents are not accepted for company levels.
                  </li>
                  <li>
                    <Icon name="info" size={20} />
                    Expired certificates are shown as Expired and do not count toward your level.
                  </li>
                  <li>
                    <Icon name="info" size={20} />
                    Reviews are done in order received; most reviews finish within a few business days.
                  </li>
                  <li>
                    <Icon name="info" size={20} />
                    You can appeal any decision with additional evidence.
                  </li>
                </ul>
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
                <a href="https://tdap.gov.pk/step-by-step-guide-for-new-exporters-export-procedures/" rel="noopener">
                  Step-by-step guide for new exporters
                </a>
                <span>
                  Trade Development Authority of Pakistan
                </span>
              </li>
              <li>
                <a href="https://ippc.int/en/countries/pakistan/reportingobligation/2016/09/phytosanitary-requirements-according-to-law-of-the-islamic-republic-of-pakistan-in-the-field-of-plant-quarantine-for-importing-countries/" rel="noopener">
                  Pakistan: phytosanitary requirements and the NPPO
                </a>
                <span>
                  International Plant Protection Convention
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
                Ready to be found by verified importers?
              </h2>
              <p style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Start with level 1 today and add documents as you go.
              </p>
            </div>
            <div className="btn-row">
              <button className="sa-btn sa-btn--inverse sa-btn--lg">
                Start verification
              </button>
              <button className="sa-btn sa-btn--inverse-ghost sa-btn--lg">
                View verification levels
              </button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
