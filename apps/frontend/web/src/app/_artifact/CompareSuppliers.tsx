import { Icon } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';
import './pages.css';

// Generated from the design canvas page "CompareSuppliers" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function CompareSuppliers() {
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
                  <a href="/catalog">
                    Catalog
                  </a>
                </li>
                <li aria-current="page">
                  Compare suppliers
                </li>
              </ol>
            </nav>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              <div style={{ maxWidth: "760px" }}>
                <h1 style={{ fontSize: "40px", lineHeight: "46px", margin: "0" }}>
                  Compare suppliers
                </h1>
                <p style={{ margin: "12px 0 0", font: "400 18px/28px var(--font-sans)" }}>
                  Line up quotations for the same product on price, terms, lead time and document readiness before you negotiate.
                </p>
              </div>
              <div style={{ display: "flex", gap: "10px" }}>
                <button className="sa-btn sa-btn--outline">
                  <Icon name="pdf-document" size={20} />
                  Export as PDF
                </button>
                <a className="sa-btn" href="/negotiation">
                  <Icon name="handshake" size={20} />
                  Start negotiation
                </a>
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
                How do I compare supplier quotations fairly?
              </h2>
              <p>
                Compare prices only when the Incoterms® 2020 rule and named place match, because FOB, FCA and CIF put different costs and risks on each side. Then compare payment terms, lead time, certificates and document readiness.
              </p>
              <div className="pg-answer__m">
                Reviewed 27 November 2026 · SAUDARO editorial team
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "32px 0 72px", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div className="pg-note" style={{ marginBottom: "10px" }}>
              <Icon name="info" size={20} />
              <span>
                Prices are not directly comparable unless the Incoterms® rule and named place match. FOB, FCA and CIF put different costs and risks on each side — use the landed-cost estimate before choosing.
              </span>
            </div>
            <div className="pg-tablewrap">
              <table className="sa-table pg-table">
                <thead>
                  <tr>
                    <th style={{ width: "220px" }} />
                    <th style={{ padding: "20px 16px", textTransform: "none", letterSpacing: "0", background: "#fff" }}>
                      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                        <span className="sa-avatar sa-avatar--sq" style={{ width: "40px", height: "40px", fontSize: "13px" }}>
                          AN
                        </span>
                        <div>
                          <div style={{ font: "600 16px/22px var(--font-sans)", color: "var(--ink)" }}>
                            Al Noor Foods
                          </div>
                          <div style={{ font: "400 13px/18px var(--font-sans)", color: "var(--grey-500)" }}>
                            Lahore, Punjab
                          </div>
                        </div>
                      </div>
                      <div style={{ marginTop: "10px" }}>
                        <span className="sa-badge sa-badge--success ic-row">
                          <Icon name="verified" size={20} />
                          Best document readiness
                        </span>
                      </div>
                    </th>
                    <th style={{ padding: "20px 16px", textTransform: "none", letterSpacing: "0", background: "#fff" }}>
                      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                        <span className="sa-avatar sa-avatar--sq" style={{ width: "40px", height: "40px", fontSize: "13px" }}>
                          SG
                        </span>
                        <div>
                          <div style={{ font: "600 16px/22px var(--font-sans)", color: "var(--ink)" }}>
                            Sindh Grain Co
                          </div>
                          <div style={{ font: "400 13px/18px var(--font-sans)", color: "var(--grey-500)" }}>
                            Karachi, Sindh
                          </div>
                        </div>
                      </div>
                    </th>
                    <th style={{ padding: "20px 16px", textTransform: "none", letterSpacing: "0", background: "#fff" }}>
                      <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                        <span className="sa-avatar sa-avatar--sq" style={{ width: "40px", height: "40px", fontSize: "13px" }}>
                          PA
                        </span>
                        <div>
                          <div style={{ font: "600 16px/22px var(--font-sans)", color: "var(--ink)" }}>
                            Punjab Agro Exports
                          </div>
                          <div style={{ font: "400 13px/18px var(--font-sans)", color: "var(--grey-500)" }}>
                            Gujranwala, Punjab
                          </div>
                        </div>
                      </div>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      Verification level
                    </td>
                    <td>
                      <span className="sa-badge sa-badge--success ic-row">
                        <Icon name="verified-badge" size={20} />
                        Verified · 4 levels
                      </span>
                    </td>
                    <td>
                      <span className="sa-badge sa-badge--success ic-row">
                        <Icon name="verified-badge" size={20} />
                        Verified · 3 levels
                      </span>
                    </td>
                    <td>
                      <span className="sa-badge sa-badge--success ic-row">
                        <Icon name="verified-badge" size={20} />
                        Verified · 4 levels
                      </span>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Price (USD / MT)
                    </td>
                    <td>
                      <b className="sa-mono">
                        1,180
                      </b>
                    </td>
                    <td>
                      <b className="sa-mono">
                        1,205
                      </b>
                    </td>
                    <td>
                      <b className="sa-mono">
                        1,150
                      </b>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Quantity offered
                    </td>
                    <td>
                      300 MT
                    </td>
                    <td>
                      300 MT
                    </td>
                    <td>
                      250 MT
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Minimum order quantity
                    </td>
                    <td>
                      25 MT
                    </td>
                    <td>
                      50 MT
                    </td>
                    <td>
                      100 MT
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Incoterms® 2020 rule
                    </td>
                    <td>
                      FOB Karachi
                    </td>
                    <td>
                      FOB Karachi
                    </td>
                    <td>
                      FCA Gujranwala dry port
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Payment terms
                    </td>
                    <td>
                      30% T/T advance, 70% against copy of B/L
                    </td>
                    <td>
                      LC at sight
                    </td>
                    <td>
                      LC at sight, confirmed
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Lead time after order
                    </td>
                    <td>
                      12–18 days
                    </td>
                    <td>
                      15–20 days
                    </td>
                    <td>
                      20–25 days
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Packing
                    </td>
                    <td>
                      25 kg PP bags, 24 MT / 20ft
                    </td>
                    <td>
                      25 kg PP bags, 24 MT / 20ft
                    </td>
                    <td>
                      50 kg jute bags
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Certificates on file
                    </td>
                    <td>
                      ISO 22000 · HACCP · Halal · Phytosanitary
                    </td>
                    <td>
                      ISO 22000 · Phytosanitary
                    </td>
                    <td>
                      HACCP · Phytosanitary
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Document readiness
                    </td>
                    <td>
                      <b className="sa-mono">
                        96%
                      </b>
                    </td>
                    <td>
                      <b className="sa-mono">
                        84%
                      </b>
                    </td>
                    <td>
                      <b className="sa-mono">
                        78%
                      </b>
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Sample available
                    </td>
                    <td>
                      Yes — sample courier at buyer cost
                    </td>
                    <td>
                      Yes
                    </td>
                    <td>
                      Paid sample
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Average reply time
                    </td>
                    <td>
                      ≤ 4 hr
                    </td>
                    <td>
                      ≤ 9 hr
                    </td>
                    <td>
                      ≤ 12 hr
                    </td>
                  </tr>
                </tbody>
              </table>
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
                <a href="https://www.dhl.com/gb-en/home/freight/help-center-for-european-road-and-rail/incoterms-2020-rules.html" rel="noopener">
                  Incoterms® 2020 rules explained
                </a>
                <span>
                  DHL Global Forwarding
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
