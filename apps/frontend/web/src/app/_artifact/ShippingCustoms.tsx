import { Icon } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';
import './pages.css';

// Generated from the design canvas page "ShippingCustoms" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function ShippingCustoms() {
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
                  Shipping & customs help
                </li>
              </ol>
            </nav>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              <div style={{ maxWidth: "760px" }}>
                <h1 style={{ fontSize: "40px", lineHeight: "46px", margin: "0" }}>
                  Shipping & customs help
                </h1>
                <p style={{ margin: "12px 0 0", font: "400 18px/28px var(--font-sans)" }}>
                  The documents, steps and checks that move a shipment from the exporter’s warehouse to the importer’s door.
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
                Which documents do I need to export goods?
              </h2>
              <p>
                Most shipments need a commercial invoice, packing list, transport document (bill of lading or air waybill) and a customs goods declaration. Depending on the product and destination you may also need a certificate of origin, a phytosanitary or quality certificate and an insurance certificate.
              </p>
              <div className="pg-answer__m">
                Reviewed 27 November 2026 · SAUDARO editorial team
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "48px 0", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                From booking to delivery
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }} />
            </div>
            <div className="pg-steps pg-mergegrid" style={{ gridTemplateColumns: "repeat(6,minmax(0,1fr))" }}>
              <div className="pg-step">
                <span className="pg-n">
                  1
                </span>
                <h3>
                  Agree terms
                </h3>
                <p>
                  Confirm Incoterms® rule, named place, payment terms and documents required.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  2
                </span>
                <h3>
                  Book transport
                </h3>
                <p>
                  Book a container or LCL space with a carrier or forwarder; choose FCL or LCL.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  3
                </span>
                <h3>
                  Stuff and seal
                </h3>
                <p>
                  Load, weigh and seal the container; record the seal number.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  4
                </span>
                <h3>
                  Export clearance
                </h3>
                <p>
                  File the goods declaration with customs and pay any export levies.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  5
                </span>
                <h3>
                  Bill of lading
                </h3>
                <p>
                  The carrier issues the B/L after loading; check it against the LC or contract.
                </p>
              </div>
              <div className="pg-step">
                <span className="pg-n">
                  6
                </span>
                <h3>
                  Import clearance
                </h3>
                <p>
                  The importer or broker files the import declaration and pays duty and tax.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "56px 0", background: "#F6F9FC", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Common shipping documents
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Which you need depends on the product, the destination and the contract or letter of credit.
              </p>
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
                      What it does
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>
                      Commercial invoice
                    </td>
                    <td>
                      Exporter
                    </td>
                    <td>
                      Price, quantity and description of goods; used for customs valuation and payment.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Packing list
                    </td>
                    <td>
                      Exporter
                    </td>
                    <td>
                      Packages, weights, dimensions and marks for each lot.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Bill of lading / air waybill
                    </td>
                    <td>
                      Carrier
                    </td>
                    <td>
                      Receipt for cargo and evidence of the contract of carriage. A negotiable (“to order”) B/L is also a document of title and the original must be presented to collect cargo; sea waybills and air waybills are not documents of title.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Certificate of origin
                    </td>
                    <td>
                      Chamber of commerce or authority
                    </td>
                    <td>
                      States where goods were produced; needed for preferential tariffs under trade agreements.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Phytosanitary certificate
                    </td>
                    <td>
                      National plant protection organisation (NPPO)
                    </td>
                    <td>
                      Issued for plants and plant products when the importing country requires it, based on its import permit conditions. In Pakistan the NPPO is the Department of Plant Protection, whose functions are being merged into the National Agri-Trade and Food Safety Authority; certificates are requested through the Pakistan Single Window.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Certificate of analysis / inspection
                    </td>
                    <td>
                      Laboratory or inspection company
                    </td>
                    <td>
                      Confirms quality specification, such as moisture, broken percentage or contaminant limits.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Wood packaging treatment (ISPM 15)
                    </td>
                    <td>
                      Approved treatment provider
                    </td>
                    <td>
                      Wooden pallets and crates must be heat-treated (HT) or fumigated (MB) and carry the IPPC mark with country and producer codes. A separate treatment certificate does not replace the mark.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Insurance certificate
                    </td>
                    <td>
                      Insurer
                    </td>
                    <td>
                      Evidence of cargo cover; the seller provides it under CIF and CIP.
                    </td>
                  </tr>
                  <tr>
                    <td>
                      Goods declaration
                    </td>
                    <td>
                      Exporter, importer or customs broker
                    </td>
                    <td>
                      The customs filing for export or import. In Pakistan it is filed electronically through WeBOC, which requires a WeBOC ID.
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
                Loading and cost basics
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }} />
            </div>
            <div className="pg-mergegrid" style={{ gridTemplateColumns: "repeat(3,minmax(0,1fr))" }}>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="package" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  20-foot container
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  About 33 m³ of space; maximum cargo weight is roughly 21.7–28.2 t depending on the container and carrier.
                </p>
              </div>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="package" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  40-foot container
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  About 66–67.7 m³ of space; maximum cargo weight is roughly 26.3–27.6 t depending on the container and carrier.
                </p>
              </div>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="truck" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  FCL vs LCL
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  FCL gives you a whole container. LCL shares one and is billed by cubic metre or weight, whichever is higher.
                </p>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "56px 0", background: "#F6F9FC", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Customs basics
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }} />
            </div>
            <div className="pg-split" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div className="pg-panel">
                <h3>
                  HS code and duty
                </h3>
                <p className="sa-muted" style={{ margin: "0", font: "400 14px/22px var(--font-sans)" }}>
                  Every product is classified under the Harmonized System. The first 6 digits are the same worldwide; countries add more. Pakistan’s Customs Tariff (PCT) has 8 digits, and some shipping lines (for example Maersk, for cargo discharging in Pakistan) require an HS6 code on shipping instructions. The code decides duty, taxes and licence requirements, so use the same code on the invoice, packing list and declaration.
                </p>
              </div>
              <div className="pg-panel">
                <h3>
                  Common reasons for delay
                </h3>
                <ul className="pg-list">
                  <li>
                    <Icon name="warn" size={20} />
                    Description or HS code differs between documents
                  </li>
                  <li>
                    <Icon name="warn" size={20} />
                    Certificate expired or issued in a different company name
                  </li>
                  <li>
                    <Icon name="warn" size={20} />
                    Letter of credit terms not matched exactly by the documents
                  </li>
                  <li>
                    <Icon name="warn" size={20} />
                    Missing phytosanitary or health certificate
                  </li>
                  <li>
                    <Icon name="warn" size={20} />
                    Wooden packaging without ISPM 15 marking
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "56px 0", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ maxWidth: "640px", margin: "0 0 24px" }}>
              <h2 style={{ margin: "0 0 8px" }}>
                Exporting from Pakistan: the basics
              </h2>
              <p className="sa-muted" style={{ margin: "0", font: "400 17px/26px var(--font-sans)" }}>
                Pakistan-specific steps for exporters on SAUDARO. Rules change — confirm with Pakistan Customs, TDAP and your bank.
              </p>
            </div>
            <div className="pg-mergegrid" style={{ gridTemplateColumns: "repeat(3,minmax(0,1fr))" }}>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="location" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Register for WeBOC
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  Pakistan Customs clears exports electronically through WeBOC. TDAP’s guide for new exporters states a WeBOC ID is required for end-to-end clearance; a clearing agent can process it for you.
                </p>
              </div>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="certificate" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Plant-product certificates
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  For plants and plant products, request the phytosanitary certificate from the Department of Plant Protection (now being merged into NAFSA) through the Pakistan Single Window.
                </p>
              </div>
              <div className="sx-card flat pg-card">
                <div className="step-ic">
                  <Icon name="dollar" size={20} />
                </div>
                <h3 className="bc-title" style={{ margin: "0" }}>
                  Export proceeds
                </h3>
                <p className="bc-sub" style={{ margin: "0" }}>
                  The State Bank of Pakistan’s foreign exchange manual provides for an electronic Form-E issued through WeBOC. Keep the bank’s endorsement of your shipping documents.
                </p>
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
                <a href="https://psw.gov.pk/media//Manuals/DPP-User-Manual.pdf" rel="noopener">
                  Export certificate (phytosanitary) user manual
                </a>
                <span>
                  Pakistan Single Window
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
              <li>
                <a href="https://www.sbp.org.pk/assets/document/Chapter-12-foreign-exchange-manual.pdf" rel="noopener">
                  Foreign Exchange Manual, Chapter 12 — Exports
                </a>
                <span>
                  State Bank of Pakistan
                </span>
              </li>
              <li>
                <a href="https://www.fbr.gov.pk/categ/customs/51147/30853/131189" rel="noopener">
                  Customs Tariff (PCT codes)
                </a>
                <span>
                  Federal Board of Revenue, Pakistan
                </span>
              </li>
              <li>
                <a href="https://maersk.com/news/articles/2020/09/11/hs6-code-requirement-pakistan" rel="noopener">
                  HS6 code requirement for shipments to Pakistan
                </a>
                <span>
                  Maersk
                </span>
              </li>
              <li>
                <a href="https://maersk.com/logistics-explained/shipping-documentation/2023/10/03/difference-bill-of-lading-sea-waybill" rel="noopener">
                  Bill of lading vs sea waybill
                </a>
                <span>
                  Maersk
                </span>
              </li>
              <li>
                <a href="https://dcsa.org/newsroom/sea-waybill-vs-bill-of-lading" rel="noopener">
                  Bill of lading vs sea waybill
                </a>
                <span>
                  Digital Container Shipping Association
                </span>
              </li>
              <li>
                <a href="https://dsv.com/en-nl/our-solutions/modes-of-transport/sea-freight/shipping-container-types/standard-container" rel="noopener">
                  Standard container dimensions and loading capacity
                </a>
                <span>
                  DSV
                </span>
              </li>
              <li>
                <a href="https://www.mainfreight.com/nz/en/basics/freight-basics-shipping-container-specifications.aspx" rel="noopener">
                  Shipping container specifications
                </a>
                <span>
                  Mainfreight
                </span>
              </li>
              <li>
                <a href="https://www.fao.org/3/cc5059en/cc5059en.pdf" rel="noopener">
                  Guide to regulation of wood packaging material (ISPM 15)
                </a>
                <span>
                  IPPC Secretariat / FAO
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
