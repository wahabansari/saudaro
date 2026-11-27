import { Icon } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';
import './pages.css';

// Generated from the design canvas page "TrendingRFQs" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function TrendingRFQs() {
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
                  Trending RFQs
                </li>
              </ol>
            </nav>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              <div style={{ maxWidth: "760px" }}>
                <h1 style={{ fontSize: "40px", lineHeight: "46px", margin: "0" }}>
                  Trending RFQs
                </h1>
                <p style={{ margin: "12px 0 0", font: "400 18px/28px var(--font-sans)" }}>
                  Open requests from verified importers. Exporters can submit a document-backed quotation before the deadline.
                </p>
              </div>
              <a className="sa-btn sa-btn--lg" href="/rfqs/new">
                <Icon name="note-pencil" size={20} />
                Post an RFQ
              </a>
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
                What is an RFQ and who can quote?
              </h2>
              <p>
                A request for quotation (RFQ) is a buyer’s request that states the product, quantity, Incoterms® 2020 rule, destination and payment terms so suppliers can send priced offers. On SAUDARO, exporters at verification level 2 or higher can quote on open RFQs.
              </p>
              <div className="pg-answer__m">
                Reviewed 27 November 2026 · SAUDARO editorial team
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "32px 0 72px", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div className="pg-split" style={{ gridTemplateColumns: "minmax(0,2.2fr) minmax(0,1fr)" }}>
              <div style={{ display: "grid", gap: "10px" }}>
                <div className="pg-row" style={{ alignItems: "flex-start" }}>
                  <div style={{ display: "grid", gap: "8px", flex: "1", minWidth: "320px" }}>
                    <div className="ic-row sa-muted" style={{ gap: "10px", font: "400 12px/16px var(--font-mono)" }}>
                      <span className="sa-mono">
                        RFQ-2026-00481
                      </span>
                      <span className="sa-badge sa-badge--success ic-row">
                        Open
                      </span>
                      <span>
                        Rice & Grains
                      </span>
                    </div>
                    <h3 style={{ fontSize: "18px" }}>
                      Basmati rice 1121 Steam, 500 MT
                    </h3>
                    <span className="ic-row sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                      <Icon name="location" size={20} />
                      Gulf Foods Trading · Dubai, UAE
                    </span>
                    <div className="pg-pill-row">
                      <span className="sa-badge sa-badge--outline sa-mono">
                        CIF Jebel Ali
                      </span>
                      <span className="sa-badge sa-badge--outline">
                        LC at sight
                      </span>
                      <span className="sa-badge sa-badge--outline sa-mono">
                        500 MT
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "grid", gap: "10px", justifyItems: "end" }}>
                    <span className="ic-row sa-muted" style={{ font: "500 13px/18px var(--font-sans)" }}>
                      <Icon name="clock" size={20} />
                      Closes in 3 days
                    </span>
                    <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                      14 quotes so far
                    </span>
                    <button className="sa-btn sa-btn--sm">
                      Submit quotation
                      <Icon name="arrow-square-out" size={20} />
                    </button>
                  </div>
                </div>
                <div className="pg-row" style={{ alignItems: "flex-start" }}>
                  <div style={{ display: "grid", gap: "8px", flex: "1", minWidth: "320px" }}>
                    <div className="ic-row sa-muted" style={{ gap: "10px", font: "400 12px/16px var(--font-mono)" }}>
                      <span className="sa-mono">
                        RFQ-2026-00479
                      </span>
                      <span className="sa-badge sa-badge--success ic-row">
                        Open
                      </span>
                      <span>
                        Textiles & Apparel
                      </span>
                    </div>
                    <h3 style={{ fontSize: "18px" }}>
                      Cotton knit fabric 180 GSM, 12 t
                    </h3>
                    <span className="ic-row sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                      <Icon name="location" size={20} />
                      Nordic Textile GmbH · Hamburg, Germany
                    </span>
                    <div className="pg-pill-row">
                      <span className="sa-badge sa-badge--outline sa-mono">
                        CIF Hamburg
                      </span>
                      <span className="sa-badge sa-badge--outline">
                        D/P at sight
                      </span>
                      <span className="sa-badge sa-badge--outline sa-mono">
                        12 t
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "grid", gap: "10px", justifyItems: "end" }}>
                    <span className="ic-row sa-muted" style={{ font: "500 13px/18px var(--font-sans)" }}>
                      <Icon name="clock" size={20} />
                      Closes in 5 days
                    </span>
                    <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                      9 quotes so far
                    </span>
                    <button className="sa-btn sa-btn--sm">
                      Submit quotation
                      <Icon name="arrow-square-out" size={20} />
                    </button>
                  </div>
                </div>
                <div className="pg-row" style={{ alignItems: "flex-start" }}>
                  <div style={{ display: "grid", gap: "8px", flex: "1", minWidth: "320px" }}>
                    <div className="ic-row sa-muted" style={{ gap: "10px", font: "400 12px/16px var(--font-mono)" }}>
                      <span className="sa-mono">
                        RFQ-2026-00476
                      </span>
                      <span className="sa-badge sa-badge--success ic-row">
                        Open
                      </span>
                      <span>
                        Minerals & Salt
                      </span>
                    </div>
                    <h3 style={{ fontSize: "18px" }}>
                      Himalayan pink salt, fine, 2×40ft
                    </h3>
                    <span className="ic-row sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                      <Icon name="location" size={20} />
                      Atlas Gourmet Ltd · Felixstowe, UK
                    </span>
                    <div className="pg-pill-row">
                      <span className="sa-badge sa-badge--outline sa-mono">
                        FOB Karachi
                      </span>
                      <span className="sa-badge sa-badge--outline">
                        T/T 30% advance, 70% against B/L copy
                      </span>
                      <span className="sa-badge sa-badge--outline sa-mono">
                        2 × 40ft
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "grid", gap: "10px", justifyItems: "end" }}>
                    <span className="ic-row sa-muted" style={{ font: "500 13px/18px var(--font-sans)" }}>
                      <Icon name="clock" size={20} />
                      Closes in 6 days
                    </span>
                    <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                      6 quotes so far
                    </span>
                    <button className="sa-btn sa-btn--sm">
                      Submit quotation
                      <Icon name="arrow-square-out" size={20} />
                    </button>
                  </div>
                </div>
                <div className="pg-row" style={{ alignItems: "flex-start" }}>
                  <div style={{ display: "grid", gap: "8px", flex: "1", minWidth: "320px" }}>
                    <div className="ic-row sa-muted" style={{ gap: "10px", font: "400 12px/16px var(--font-mono)" }}>
                      <span className="sa-mono">
                        RFQ-2026-00472
                      </span>
                      <span className="sa-badge sa-badge--success ic-row">
                        Open
                      </span>
                      <span>
                        Pharma & Medical Supplies
                      </span>
                    </div>
                    <h3 style={{ fontSize: "18px" }}>
                      Surgical nitrile gloves, 800,000 pcs
                    </h3>
                    <span className="ic-row sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                      <Icon name="location" size={20} />
                      Savanna Health · Mombasa, Kenya
                    </span>
                    <div className="pg-pill-row">
                      <span className="sa-badge sa-badge--outline sa-mono">
                        CFR Mombasa
                      </span>
                      <span className="sa-badge sa-badge--outline">
                        LC at sight
                      </span>
                      <span className="sa-badge sa-badge--outline sa-mono">
                        800,000 pcs
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "grid", gap: "10px", justifyItems: "end" }}>
                    <span className="ic-row sa-muted" style={{ font: "500 13px/18px var(--font-sans)" }}>
                      <Icon name="clock" size={20} />
                      Closes in 8 days
                    </span>
                    <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                      11 quotes so far
                    </span>
                    <button className="sa-btn sa-btn--sm">
                      Submit quotation
                      <Icon name="arrow-square-out" size={20} />
                    </button>
                  </div>
                </div>
                <div className="pg-row" style={{ alignItems: "flex-start" }}>
                  <div style={{ display: "grid", gap: "8px", flex: "1", minWidth: "320px" }}>
                    <div className="ic-row sa-muted" style={{ gap: "10px", font: "400 12px/16px var(--font-mono)" }}>
                      <span className="sa-mono">
                        RFQ-2026-00470
                      </span>
                      <span className="sa-badge sa-badge--success ic-row">
                        Open
                      </span>
                      <span>
                        Spices & Herbs
                      </span>
                    </div>
                    <h3 style={{ fontSize: "18px" }}>
                      Dehydrated red onion flakes, 20 MT
                    </h3>
                    <span className="ic-row sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                      <Icon name="location" size={20} />
                      Harbor Foods BV · Rotterdam, Netherlands
                    </span>
                    <div className="pg-pill-row">
                      <span className="sa-badge sa-badge--outline sa-mono">
                        CIF Rotterdam
                      </span>
                      <span className="sa-badge sa-badge--outline">
                        T/T 30/70
                      </span>
                      <span className="sa-badge sa-badge--outline sa-mono">
                        20 MT
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "grid", gap: "10px", justifyItems: "end" }}>
                    <span className="ic-row sa-muted" style={{ font: "500 13px/18px var(--font-sans)" }}>
                      <Icon name="clock" size={20} />
                      Closes in 9 days
                    </span>
                    <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                      5 quotes so far
                    </span>
                    <button className="sa-btn sa-btn--sm">
                      Submit quotation
                      <Icon name="arrow-square-out" size={20} />
                    </button>
                  </div>
                </div>
                <div className="pg-row" style={{ alignItems: "flex-start" }}>
                  <div style={{ display: "grid", gap: "8px", flex: "1", minWidth: "320px" }}>
                    <div className="ic-row sa-muted" style={{ gap: "10px", font: "400 12px/16px var(--font-mono)" }}>
                      <span className="sa-mono">
                        RFQ-2026-00466
                      </span>
                      <span className="sa-badge sa-badge--success ic-row">
                        Open
                      </span>
                      <span>
                        Leather & Footwear
                      </span>
                    </div>
                    <h3 style={{ fontSize: "18px" }}>
                      Finished cow leather, 20,000 sq ft
                    </h3>
                    <span className="ic-row sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                      <Icon name="location" size={20} />
                      Milano Pelli Srl · Genoa, Italy
                    </span>
                    <div className="pg-pill-row">
                      <span className="sa-badge sa-badge--outline sa-mono">
                        FCA Karachi
                      </span>
                      <span className="sa-badge sa-badge--outline">
                        LC at sight
                      </span>
                      <span className="sa-badge sa-badge--outline sa-mono">
                        20,000 sq ft
                      </span>
                    </div>
                  </div>
                  <div style={{ display: "grid", gap: "10px", justifyItems: "end" }}>
                    <span className="ic-row sa-muted" style={{ font: "500 13px/18px var(--font-sans)" }}>
                      <Icon name="clock" size={20} />
                      Closes in 12 days
                    </span>
                    <span className="sa-muted" style={{ font: "400 13px/18px var(--font-sans)" }}>
                      4 quotes so far
                    </span>
                    <button className="sa-btn sa-btn--sm">
                      Submit quotation
                      <Icon name="arrow-square-out" size={20} />
                    </button>
                  </div>
                </div>
              </div>
              <aside style={{ display: "grid", gap: "10px", position: "sticky", top: "88px" }}>
                <div className="pg-panel">
                  <h3>
                    Filter RFQs
                  </h3>
                  <div className="sa-field" style={{ gridColumn: "span 1" }}>
                    <label className="sa-label">
                      Category
                    </label>
                    <select className="sa-select">
                      <option>
                        All categories
                      </option>
                      <option>
                        Rice & Grains
                      </option>
                      <option>
                        Spices & Herbs
                      </option>
                      <option>
                        Textiles & Apparel
                      </option>
                      <option>
                        Pharma & Medical Supplies
                      </option>
                    </select>
                  </div>
                  <div className="sa-field" style={{ gridColumn: "span 1" }}>
                    <label className="sa-label">
                      Incoterms® 2020 rule
                    </label>
                    <select className="sa-select">
                      <option>
                        Any
                      </option>
                      <option>
                        EXW
                      </option>
                      <option>
                        FCA
                      </option>
                      <option>
                        CPT
                      </option>
                      <option>
                        CIP
                      </option>
                      <option>
                        DAP
                      </option>
                      <option>
                        DPU
                      </option>
                      <option>
                        DDP
                      </option>
                      <option>
                        FAS
                      </option>
                      <option>
                        FOB
                      </option>
                      <option>
                        CFR
                      </option>
                      <option>
                        CIF
                      </option>
                    </select>
                  </div>
                  <div className="sa-field" style={{ gridColumn: "span 1" }}>
                    <label className="sa-label">
                      Destination
                    </label>
                    <select className="sa-select">
                      <option>
                        Any country
                      </option>
                      <option>
                        United Arab Emirates
                      </option>
                      <option>
                        United Kingdom
                      </option>
                      <option>
                        Germany
                      </option>
                      <option>
                        Kenya
                      </option>
                      <option>
                        Netherlands
                      </option>
                    </select>
                  </div>
                  <div className="sa-field" style={{ gridColumn: "span 1" }}>
                    <label className="sa-label">
                      Payment terms
                    </label>
                    <select className="sa-select">
                      <option>
                        Any
                      </option>
                      <option>
                        Letter of credit at sight
                      </option>
                      <option>
                        Documents against payment
                      </option>
                      <option>
                        T/T advance
                      </option>
                      <option>
                        Open account
                      </option>
                    </select>
                  </div>
                  <button className="sa-btn">
                    Apply filters
                  </button>
                </div>
                <div className="pg-note">
                  <Icon name="info" size={20} />
                  <span>
                    Only exporters at verification level 2 or higher can quote. Importer contact details stay private until a quotation is accepted for negotiation.
                  </span>
                </div>
              </aside>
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
