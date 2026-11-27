import { Icon } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';
import './pages.css';

// Generated from the design canvas page "IncotermsGuide" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function IncotermsGuide() {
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
                  Incoterms® guide
                </li>
              </ol>
            </nav>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              <div style={{ maxWidth: "760px" }}>
                <span className="sa-badge sa-badge--outline" style={{ marginBottom: "12px" }}>
                  Reference
                </span>
                <h1 style={{ fontSize: "40px", lineHeight: "46px", margin: "0" }}>
                  Incoterms® 2020 guide
                </h1>
                <p style={{ margin: "12px 0 0", font: "400 18px/28px var(--font-sans)" }}>
                  The eleven rules published by the International Chamber of Commerce, grouped by how much the seller does — and where cost and risk move from seller to buyer.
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
                What are Incoterms® 2020?
              </h2>
              <p>
                Incoterms® 2020 are eleven ICC rules that say where delivery happens, who pays carriage, insurance and clearance, and where risk passes from seller to buyer. Seven work for any transport mode (EXW, FCA, CPT, CIP, DAP, DPU, DDP) and four are for sea and inland waterway only (FAS, FOB, CFR, CIF). CIP requires Institute Cargo Clauses (A) cover; CIF requires (C).
              </p>
              <div className="pg-answer__m">
                Reviewed 27 November 2026 · SAUDARO editorial team
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "32px 0 8px", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div className="pg-note">
              <Icon name="info" size={20} />
              <span>
                Incoterms® rules are contractual terms, not law. They cover delivery, costs and risk — not the transfer of title, payment terms or the courts that decide a dispute. Always state the rule with a named place or port and the edition, for example “FOB Karachi Incoterms® 2020”.
              </span>
            </div>
          </div>
        </section>
        <section style={{ padding: "24px 0 24px", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Rules for any mode of transport
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Seven rules that work for road, rail, air, sea or multimodal shipments.
              </p>
            </div>
            <div className="pg-tablewrap">
              <table className="sa-table pg-table ">
                <thead>
                  <tr>
                    <th>
                      Rule
                    </th>
                    <th>
                      Name
                    </th>
                    <th>
                      Delivery / risk passes
                    </th>
                    <th>
                      Export clearance
                    </th>
                    <th>
                      Main carriage paid by
                    </th>
                    <th>
                      Insurance
                    </th>
                    <th>
                      Note
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <span className="sa-mono">
                        EXW
                      </span>
                    </td>
                    <td>
                      Ex Works
                    </td>
                    <td>
                      Seller places goods at the buyer’s disposal at the named place (often its premises), not loaded on a vehicle
                    </td>
                    <td>
                      Buyer
                    </td>
                    <td>
                      Buyer
                    </td>
                    <td>
                      No obligation
                    </td>
                    <td>
                      Minimum obligation for the seller; buyer handles export clearance
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="sa-mono">
                        FCA
                      </span>
                    </td>
                    <td>
                      Free Carrier
                    </td>
                    <td>
                      Goods handed to the buyer’s carrier at the named place (loaded if at seller’s premises)
                    </td>
                    <td>
                      Seller
                    </td>
                    <td>
                      Buyer
                    </td>
                    <td>
                      No obligation
                    </td>
                    <td>
                      Preferred for containers; may carry an on-board bill of lading if agreed
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="sa-mono">
                        CPT
                      </span>
                    </td>
                    <td>
                      Carriage Paid To
                    </td>
                    <td>
                      Goods handed to the first carrier
                    </td>
                    <td>
                      Seller
                    </td>
                    <td>
                      Seller (to destination)
                    </td>
                    <td>
                      No obligation
                    </td>
                    <td>
                      Seller pays freight, but risk passes at origin
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="sa-mono">
                        CIP
                      </span>
                    </td>
                    <td>
                      Carriage and Insurance Paid To
                    </td>
                    <td>
                      Goods handed to the first carrier
                    </td>
                    <td>
                      Seller
                    </td>
                    <td>
                      Seller (to destination)
                    </td>
                    <td>
                      Seller — Institute Cargo Clauses (A)
                    </td>
                    <td>
                      CPT plus seller insurance at the higher level of cover
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="sa-mono">
                        DAP
                      </span>
                    </td>
                    <td>
                      Delivered at Place
                    </td>
                    <td>
                      Goods placed at buyer’s disposal on the arriving vehicle, ready for unloading
                    </td>
                    <td>
                      Seller
                    </td>
                    <td>
                      Seller
                    </td>
                    <td>
                      No obligation (seller bears risk to destination)
                    </td>
                    <td>
                      Buyer clears import and pays duties and taxes
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="sa-mono">
                        DPU
                      </span>
                    </td>
                    <td>
                      Delivered at Place Unloaded
                    </td>
                    <td>
                      Goods unloaded at the named place of destination
                    </td>
                    <td>
                      Seller
                    </td>
                    <td>
                      Seller
                    </td>
                    <td>
                      No obligation (seller bears risk to destination)
                    </td>
                    <td>
                      Only rule where the seller unloads; replaced DAT in 2020
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="sa-mono">
                        DDP
                      </span>
                    </td>
                    <td>
                      Delivered Duty Paid
                    </td>
                    <td>
                      Goods placed at buyer’s disposal at destination, import-cleared
                    </td>
                    <td>
                      Seller
                    </td>
                    <td>
                      Seller
                    </td>
                    <td>
                      No obligation (seller bears risk to destination)
                    </td>
                    <td>
                      Maximum seller obligation; seller pays import duties and taxes
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section style={{ padding: "24px 0 56px", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Rules for sea and inland waterway only
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Four rules for non-containerised sea cargo. For containers, FCA, CPT or CIP are usually more accurate.
              </p>
            </div>
            <div className="pg-tablewrap">
              <table className="sa-table pg-table ">
                <thead>
                  <tr>
                    <th>
                      Rule
                    </th>
                    <th>
                      Name
                    </th>
                    <th>
                      Delivery / risk passes
                    </th>
                    <th>
                      Export clearance
                    </th>
                    <th>
                      Main carriage paid by
                    </th>
                    <th>
                      Insurance
                    </th>
                    <th>
                      Note
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      <span className="sa-mono">
                        FAS
                      </span>
                    </td>
                    <td>
                      Free Alongside Ship
                    </td>
                    <td>
                      Goods placed alongside the vessel at the named port of shipment
                    </td>
                    <td>
                      Seller
                    </td>
                    <td>
                      Buyer
                    </td>
                    <td>
                      No obligation
                    </td>
                    <td>
                      For bulk and break-bulk, not usually containers
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="sa-mono">
                        FOB
                      </span>
                    </td>
                    <td>
                      Free on Board
                    </td>
                    <td>
                      Goods loaded on board the vessel at the named port of shipment
                    </td>
                    <td>
                      Seller
                    </td>
                    <td>
                      Buyer
                    </td>
                    <td>
                      No obligation
                    </td>
                    <td>
                      Risk passes on board; use FCA for containerised cargo
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="sa-mono">
                        CFR
                      </span>
                    </td>
                    <td>
                      Cost and Freight
                    </td>
                    <td>
                      Goods loaded on board the vessel at the port of shipment
                    </td>
                    <td>
                      Seller
                    </td>
                    <td>
                      Seller (to destination port)
                    </td>
                    <td>
                      No obligation
                    </td>
                    <td>
                      Seller pays freight but risk passes on board
                    </td>
                  </tr>
                  <tr>
                    <td>
                      <span className="sa-mono">
                        CIF
                      </span>
                    </td>
                    <td>
                      Cost, Insurance and Freight
                    </td>
                    <td>
                      Goods loaded on board the vessel at the port of shipment
                    </td>
                    <td>
                      Seller
                    </td>
                    <td>
                      Seller (to destination port)
                    </td>
                    <td>
                      Seller — Institute Cargo Clauses (C)
                    </td>
                    <td>
                      CFR plus minimum seller insurance
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
        <section style={{ padding: "56px 0", background: "#F6F9FC", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Choosing a rule
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }} />
            </div>
            <div className="pg-mergegrid" style={{ gridTemplateColumns: "repeat(3,minmax(0,1fr))" }}>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="truck" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  I want the least responsibility
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Sell EXW or FCA. The buyer arranges carriage and insurance. Choose FCA when you must load or clear export yourself.
                </p>
              </div>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="ship" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  I want to quote a delivered price
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Use CPT or CIP (any mode), CFR or CIF (sea) when you control freight, or DAP/DPU/DDP when the buyer wants a delivered price.
                </p>
              </div>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="verified-badge" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  I want to limit my risk
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Hand over as early as is practical, insure under CIF or CIP if you are obliged to, and state the named place precisely.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "32px 0 56px", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Where to find it
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }} />
            </div>
            <div className="pg-note">
              <Icon name="info" size={20} />
              <span>
                The full text is in the ICC publication “Incoterms® 2020”. This page is a summary for orientation and does not replace the official rules.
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
                <a href="https://iccwbo.org/resources/rules-of-trade/incoterms-2020" rel="noopener">
                  Incoterms® 2020 — official rules
                </a>
                <span>
                  International Chamber of Commerce
                </span>
              </li>
              <li>
                <a href="https://iccwbo.org/rules-for-trade/incoterms-2020/" rel="noopener">
                  Incoterms® 2020: key changes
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
