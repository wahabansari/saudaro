import { ExportersDirectory, VerifiedExporterStat } from '@/components/exporters/ExportersDirectory';
import { Icon } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';
import './pages.css';

// Generated from the design canvas page "Exporters" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function Exporters() {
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
                  Exporters
                </li>
              </ol>
            </nav>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              <div style={{ maxWidth: "760px" }}>
                <h1 style={{ fontSize: "40px", lineHeight: "46px", margin: "0" }}>
                  Exporters
                </h1>
                <p style={{ margin: "12px 0 0", font: "400 18px/28px var(--font-sans)" }}>
                  Browse manufacturers and trading companies whose documents have been checked by SAUDARO — filter by region, product, certification and verification level.
                </p>
              </div>
              <div style={{ display: "flex", gap: "28px" }}>
                <VerifiedExporterStat />
                <div className="pg-stat">
                  <b>
                    4
                  </b>
                  <span>
                    Verification levels
                  </span>
                </div>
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
                How do I find a verified exporter?
              </h2>
              <p>
                Use the exporters directory to filter by region, product, certification and verification level. A badge shows that the company’s registration, export authorisation, certificates and sample documents were reviewed at the level displayed. Always check certificate scope and expiry before ordering.
              </p>
              <div className="pg-answer__m">
                Reviewed 27 November 2026 · SAUDARO editorial team
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "32px 0 64px", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <ExportersDirectory />
        </section>
        <section style={{ padding: "64px 0", background: "#F6F9FC", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Browse by region
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Exporters are listed by the city and province where they are registered and ship from.
              </p>
            </div>
            <div className="pg-mergegrid" style={{ gridTemplateColumns: "repeat(3,minmax(0,1fr))" }}>
              <a className="sx-card flat pg-card" href="/exporters?region=Punjab#directory">
                <div className="step-ic">
                  <Icon name="pin" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Punjab
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Lahore, Faisalabad, Sialkot, Multan, Gujranwala — textiles, rice, surgical goods, sports goods, leather.
                </p>
              </a>
              <a className="sx-card flat pg-card" href="/exporters?region=Sindh#directory">
                <div className="step-ic">
                  <Icon name="pin" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Sindh
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Karachi and Hyderabad — ports, packaging, seafood, chemicals, general trading.
                </p>
              </a>
              <a className="sx-card flat pg-card" href="/exporters?region=Khyber%20Pakhtunkhwa#directory">
                <div className="step-ic">
                  <Icon name="pin" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Khyber Pakhtunkhwa
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Peshawar and Swat — rock salt, minerals, marble, handicrafts.
                </p>
              </a>
              <a className="sx-card flat pg-card" href="/exporters?region=Balochistan#directory">
                <div className="step-ic">
                  <Icon name="pin" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Balochistan
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Quetta and Gwadar region — minerals, dates, dry fruit.
                </p>
              </a>
              <a className="sx-card flat pg-card" href="/exporters?region=Islamabad%20Capital%20Territory#directory">
                <div className="step-ic">
                  <Icon name="pin" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Islamabad Capital Territory
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Corporate offices and trading houses, with plants elsewhere.
                </p>
              </a>
              <a className="sx-card flat pg-card" href="/contact">
                <div className="step-ic">
                  <Icon name="pin" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Request a regional match
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Tell us the product and destination and we will suggest exporters that ship that route.
                </p>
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
                Sell on SAUDARO
              </h2>
              <p style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Create a company profile, upload your documents and get a verified badge buyers can see.
              </p>
            </div>
            <div className="btn-row">
              <a className="sa-btn sa-btn--inverse sa-btn--lg" href="/for-exporters">
                Become a verified exporter
              </a>
              <button className="sa-btn sa-btn--inverse-ghost sa-btn--lg">
                See how verification works
              </button>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
