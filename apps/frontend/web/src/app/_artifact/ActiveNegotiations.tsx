import { Icon } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';
import './pages.css';

// Generated from the design canvas page "ActiveNegotiations" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function ActiveNegotiations() {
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
                  <a href="/negotiation">
                    Negotiations
                  </a>
                </li>
                <li aria-current="page">
                  Active negotiations
                </li>
              </ol>
            </nav>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              <div style={{ maxWidth: "760px" }}>
                <h1 style={{ fontSize: "40px", lineHeight: "46px", margin: "0" }}>
                  Negotiations
                </h1>
                <p style={{ margin: "12px 0 0", font: "400 18px/28px var(--font-sans)" }}>
                  Every offer, counter-offer and document in one thread per deal.
                </p>
              </div>
              <div style={{ display: "flex", gap: "28px" }}>
                <div className="pg-stat">
                  <b>
                    5
                  </b>
                  <span>
                    Active deals
                  </span>
                </div>
                <div className="pg-stat">
                  <b>
                    2
                  </b>
                  <span>
                    Need your reply
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
        <section style={{ padding: "32px 0 72px", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div className="pg-split" style={{ gridTemplateColumns: "minmax(0,2fr) minmax(0,1fr)" }}>
              <div>
                <div className="sa-tabs" role="tablist" style={{ marginBottom: "16px" }}>
                  <button className="sa-tab" role="tab" aria-selected="true">
                    Active
                    {' '}
                    <span className="sa-badge sa-badge--pill">
                      5
                    </span>
                  </button>
                  <button className="sa-tab" role="tab" aria-selected="false">
                    Awaiting my response
                    {' '}
                    <span className="sa-badge sa-badge--pill">
                      2
                    </span>
                  </button>
                  <button className="sa-tab" role="tab" aria-selected="false">
                    Completed
                    {' '}
                    <span className="sa-badge sa-badge--pill">
                      3
                    </span>
                  </button>
                </div>
                <div style={{ display: "grid", gap: "10px" }}>
                  <a href="/negotiation" className="pg-row" style={{ textDecoration: "none" }}>
                    <div style={{ display: "grid", gap: "6px", flex: "1", minWidth: "300px" }}>
                      <div className="ic-row sa-muted" style={{ gap: "10px", font: "400 12px/16px var(--font-mono)" }}>
                        <span className="sa-mono">
                          QT-2026-0412
                        </span>
                        <span className="sa-badge ic-row">
                          <Icon name="handshake" size={20} />
                          Round 2
                        </span>
                      </div>
                      <h3 style={{ fontSize: "17px" }}>
                        Basmati Rice 1121 Steam · 300 MT
                      </h3>
                      <span className="ic-row sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                        <Icon name="location" size={20} />
                        Gulf Foods Trading · Dubai
                      </span>
                    </div>
                    <div style={{ display: "grid", gap: "4px", justifyItems: "end" }}>
                      <b className="sa-mono" style={{ font: "700 16px/22px var(--font-sans)", color: "#0F2A63" }}>
                        USD 1,205 / MT
                      </b>
                      <span className="sa-badge sa-badge--outline sa-mono">
                        FOB Karachi
                      </span>
                    </div>
                    <div style={{ minWidth: "220px", display: "flex", justifyContent: "flex-end" }}>
                      <span className="sa-badge sa-badge--warning ic-row">
                        <Icon name="clock" size={20} />
                        Awaiting Gulf Foods’ response
                      </span>
                    </div>
                  </a>
                  <a href="/negotiation" className="pg-row" style={{ textDecoration: "none" }}>
                    <div style={{ display: "grid", gap: "6px", flex: "1", minWidth: "300px" }}>
                      <div className="ic-row sa-muted" style={{ gap: "10px", font: "400 12px/16px var(--font-mono)" }}>
                        <span className="sa-mono">
                          QT-2026-0409
                        </span>
                        <span className="sa-badge ic-row">
                          <Icon name="handshake" size={20} />
                          Round 3
                        </span>
                      </div>
                      <h3 style={{ fontSize: "17px" }}>
                        Cotton knit fabric, 180 GSM · 12 t
                      </h3>
                      <span className="ic-row sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                        <Icon name="location" size={20} />
                        Nordic Textile GmbH · Hamburg
                      </span>
                    </div>
                    <div style={{ display: "grid", gap: "4px", justifyItems: "end" }}>
                      <b className="sa-mono" style={{ font: "700 16px/22px var(--font-sans)", color: "#0F2A63" }}>
                        USD 6,420 / t
                      </b>
                      <span className="sa-badge sa-badge--outline sa-mono">
                        CIF Hamburg
                      </span>
                    </div>
                    <div style={{ minWidth: "220px", display: "flex", justifyContent: "flex-end" }}>
                      <span className="sa-badge sa-badge--danger ic-row">
                        <Icon name="clock" size={20} />
                        Your reply needed
                      </span>
                    </div>
                  </a>
                  <a href="/negotiation" className="pg-row" style={{ textDecoration: "none" }}>
                    <div style={{ display: "grid", gap: "6px", flex: "1", minWidth: "300px" }}>
                      <div className="ic-row sa-muted" style={{ gap: "10px", font: "400 12px/16px var(--font-mono)" }}>
                        <span className="sa-mono">
                          QT-2026-0405
                        </span>
                        <span className="sa-badge ic-row">
                          <Icon name="handshake" size={20} />
                          Round 1
                        </span>
                      </div>
                      <h3 style={{ fontSize: "17px" }}>
                        Himalayan pink salt, fine · 2 × 40ft
                      </h3>
                      <span className="ic-row sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                        <Icon name="location" size={20} />
                        Atlas Gourmet Ltd · Felixstowe
                      </span>
                    </div>
                    <div style={{ display: "grid", gap: "4px", justifyItems: "end" }}>
                      <b className="sa-mono" style={{ font: "700 16px/22px var(--font-sans)", color: "#0F2A63" }}>
                        USD 310 / MT
                      </b>
                      <span className="sa-badge sa-badge--outline sa-mono">
                        FOB Karachi
                      </span>
                    </div>
                    <div style={{ minWidth: "220px", display: "flex", justifyContent: "flex-end" }}>
                      <span className="sa-badge sa-badge--danger ic-row">
                        <Icon name="clock" size={20} />
                        Your reply needed
                      </span>
                    </div>
                  </a>
                  <a href="/negotiation" className="pg-row" style={{ textDecoration: "none" }}>
                    <div style={{ display: "grid", gap: "6px", flex: "1", minWidth: "300px" }}>
                      <div className="ic-row sa-muted" style={{ gap: "10px", font: "400 12px/16px var(--font-mono)" }}>
                        <span className="sa-mono">
                          QT-2026-0398
                        </span>
                        <span className="sa-badge ic-row">
                          <Icon name="handshake" size={20} />
                          Round 2
                        </span>
                      </div>
                      <h3 style={{ fontSize: "17px" }}>
                        Dehydrated red onion flakes · 20 MT
                      </h3>
                      <span className="ic-row sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                        <Icon name="location" size={20} />
                        Harbor Foods BV · Rotterdam
                      </span>
                    </div>
                    <div style={{ display: "grid", gap: "4px", justifyItems: "end" }}>
                      <b className="sa-mono" style={{ font: "700 16px/22px var(--font-sans)", color: "#0F2A63" }}>
                        USD 2,880 / MT
                      </b>
                      <span className="sa-badge sa-badge--outline sa-mono">
                        CIF Rotterdam
                      </span>
                    </div>
                    <div style={{ minWidth: "220px", display: "flex", justifyContent: "flex-end" }}>
                      <span className="sa-badge sa-badge--warning ic-row">
                        <Icon name="clock" size={20} />
                        Awaiting Harbor Foods’ response
                      </span>
                    </div>
                  </a>
                  <a href="/negotiation" className="pg-row" style={{ textDecoration: "none" }}>
                    <div style={{ display: "grid", gap: "6px", flex: "1", minWidth: "300px" }}>
                      <div className="ic-row sa-muted" style={{ gap: "10px", font: "400 12px/16px var(--font-mono)" }}>
                        <span className="sa-mono">
                          QT-2026-0392
                        </span>
                        <span className="sa-badge ic-row">
                          <Icon name="handshake" size={20} />
                          Final
                        </span>
                      </div>
                      <h3 style={{ fontSize: "17px" }}>
                        Surgical nitrile gloves · 800,000 pcs
                      </h3>
                      <span className="ic-row sa-muted" style={{ font: "400 14px/20px var(--font-sans)" }}>
                        <Icon name="location" size={20} />
                        Savanna Health · Mombasa
                      </span>
                    </div>
                    <div style={{ display: "grid", gap: "4px", justifyItems: "end" }}>
                      <b className="sa-mono" style={{ font: "700 16px/22px var(--font-sans)", color: "#0F2A63" }}>
                        USD 18 / box
                      </b>
                      <span className="sa-badge sa-badge--outline sa-mono">
                        CFR Mombasa
                      </span>
                    </div>
                    <div style={{ minWidth: "220px", display: "flex", justifyContent: "flex-end" }}>
                      <span className="sa-badge sa-badge--success ic-row">
                        <Icon name="clock" size={20} />
                        Terms agreed — contract ready
                      </span>
                    </div>
                  </a>
                </div>
              </div>
              <aside style={{ display: "grid", gap: "10px", position: "sticky", top: "88px" }}>
                <div className="pg-panel">
                  <h3>
                    Negotiation guidelines
                  </h3>
                  <ul className="pg-list">
                    <li>
                      <Icon name="checks" size={20} />
                      Use formal offers for price, quantity, Incoterms® rule and payment terms
                    </li>
                    <li>
                      <Icon name="checks" size={20} />
                      Reply within the response time shown on the offer
                    </li>
                    <li>
                      <Icon name="checks" size={20} />
                      Attach certificates and samples in the thread
                    </li>
                    <li>
                      <Icon name="checks" size={20} />
                      Confirm final terms before the contract is generated
                    </li>
                    <li>
                      <Icon name="checks" size={20} />
                      Do not agree changes outside the thread
                    </li>
                  </ul>
                </div>
                <div className="pg-panel">
                  <h3>
                    Dispute resolution
                  </h3>
                  <p className="sa-muted" style={{ margin: "0", font: "400 14px/22px var(--font-sans)" }}>
                    If talks stall or a shipment does not match the agreed terms, open a dispute from the deal page and our team will review the record.
                  </p>
                  <a href="/safety-disputes" className="sa-btn sa-btn--outline">
                    Safety & disputes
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
