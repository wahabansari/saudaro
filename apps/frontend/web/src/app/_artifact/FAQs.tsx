import { Icon } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';
import './pages.css';

// Generated from the design canvas page "FAQs" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function FAQs() {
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
                  FAQs
                </li>
              </ol>
            </nav>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              <div style={{ maxWidth: "760px" }}>
                <h1 style={{ fontSize: "40px", lineHeight: "46px", margin: "0" }}>
                  Frequently asked questions
                </h1>
                <p style={{ margin: "12px 0 0", font: "400 18px/28px var(--font-sans)" }}>
                  Short answers to the questions importers and exporters ask most.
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
                What are the most common questions?
              </h2>
              <p>
                An RFQ is a buyer’s request for priced offers; MOQ is the smallest order a seller accepts; an HS code classifies products worldwide to six digits; and Incoterms® rules decide who pays for carriage and insurance and where risk passes.
              </p>
              <div className="pg-answer__m">
                Reviewed 27 November 2026 · SAUDARO editorial team
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "48px 0 64px", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <div style={{ display: "grid", gap: "32px" }}>
              <div>
                <h2 style={{ fontSize: "22px", margin: "0 0 12px" }}>
                  Using SAUDARO
                </h2>
                <div className="pg-faq">
                  <details>
                    <summary>
                      What is an RFQ?
                      <span className="pg-chev">
                        <Icon name="plus-circle" size={20} />
                      </span>
                    </summary>
                    <p>
                      A request for quotation is a buyer’s request that describes what they want to buy — product, quantity, destination, Incoterms® rule and payment terms — so suppliers can send priced offers.
                    </p>
                  </details>
                  <details>
                    <summary>
                      Who can post an RFQ?
                      <span className="pg-chev">
                        <Icon name="plus-circle" size={20} />
                      </span>
                    </summary>
                    <p>
                      Any importer with a business account. Exporters need verification level 2 or higher to quote.
                    </p>
                  </details>
                  <details>
                    <summary>
                      Is SAUDARO a party to my contract?
                      <span className="pg-chev">
                        <Icon name="plus-circle" size={20} />
                      </span>
                    </summary>
                    <p>
                      No. The contract is between importer and exporter. SAUDARO keeps the record and offers mediation.
                    </p>
                  </details>
                </div>
              </div>
              <div>
                <h2 style={{ fontSize: "22px", margin: "0 0 12px" }}>
                  Trade terms
                </h2>
                <div className="pg-faq">
                  <details>
                    <summary>
                      What does MOQ mean?
                      <span className="pg-chev">
                        <Icon name="plus-circle" size={20} />
                      </span>
                    </summary>
                    <p>
                      Minimum order quantity: the smallest quantity the seller will accept for a price.
                    </p>
                  </details>
                  <details>
                    <summary>
                      What is an HS code?
                      <span className="pg-chev">
                        <Icon name="plus-circle" size={20} />
                      </span>
                    </summary>
                    <p>
                      The Harmonized System (HS) is an international product classification maintained by the World Customs Organization. Its first six digits are the same worldwide; countries add further digits for their own tariffs — Pakistan’s Customs Tariff (PCT) uses 8 digits. The code decides duty rates and import rules.
                    </p>
                  </details>
                  <details>
                    <summary>
                      What is a proforma invoice?
                      <span className="pg-chev">
                        <Icon name="plus-circle" size={20} />
                      </span>
                    </summary>
                    <p>
                      A preliminary invoice the seller issues before shipment, stating price and terms. It is an offer, not a demand for payment, and is often used to apply for an LC or import permit.
                    </p>
                  </details>
                </div>
              </div>
              <div>
                <h2 style={{ fontSize: "22px", margin: "0 0 12px" }}>
                  Payments & shipping
                </h2>
                <div className="pg-faq">
                  <details>
                    <summary>
                      Letter of credit or T/T?
                      <span className="pg-chev">
                        <Icon name="plus-circle" size={20} />
                      </span>
                    </summary>
                    <p>
                      An LC at sight gives the seller a bank’s payment undertaking against compliant documents, which suits new relationships. T/T is cheaper and faster but relies on trust; many deals use part advance and balance against a copy of the bill of lading.
                    </p>
                  </details>
                  <details>
                    <summary>
                      Who pays for insurance?
                      <span className="pg-chev">
                        <Icon name="plus-circle" size={20} />
                      </span>
                    </summary>
                    <p>
                      It depends on the Incoterms® rule. Only CIF and CIP oblige the seller to insure (minimum Institute Cargo Clauses C for CIF and A for CIP). Otherwise the buyer should arrange cover.
                    </p>
                  </details>
                  <details>
                    <summary>
                      How many tonnes fit in a container?
                      <span className="pg-chev">
                        <Icon name="plus-circle" size={20} />
                      </span>
                    </summary>
                    <p>
                      A 20-foot dry container offers about 33 m³ of space and, depending on the container and carrier limits, roughly 21.7–28.2 tonnes of cargo weight. A 40-foot offers about 66–67.7 m³ and roughly 26.3–27.6 tonnes. Light cargo fills the volume before it reaches the weight limit; always check the limit on the container and with your carrier.
                    </p>
                  </details>
                </div>
              </div>
              <div>
                <h2 style={{ fontSize: "22px", margin: "0 0 12px" }}>
                  Verification
                </h2>
                <div className="pg-faq">
                  <details>
                    <summary>
                      How long does verification take?
                      <span className="pg-chev">
                        <Icon name="plus-circle" size={20} />
                      </span>
                    </summary>
                    <p>
                      Reviews are handled in the order received and usually complete within a few business days. Missing or unclear documents extend the time.
                    </p>
                  </details>
                  <details>
                    <summary>
                      Can a badge be removed?
                      <span className="pg-chev">
                        <Icon name="plus-circle" size={20} />
                      </span>
                    </summary>
                    <p>
                      Yes. A badge level drops when a document expires or when a review finds a problem. Exporters can appeal.
                    </p>
                  </details>
                </div>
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
                <a href="https://iccwbo.org/resources/rules-of-trade/incoterms-2020" rel="noopener">
                  Incoterms® 2020 — official rules
                </a>
                <span>
                  International Chamber of Commerce
                </span>
              </li>
              <li>
                <a href="https://academy.iccwbo.org/documentary-credits-rules-guidelines-terminology" rel="noopener">
                  Documentary credits: rules, guidelines and terminology (UCP 600)
                </a>
                <span>
                  ICC Academy
                </span>
              </li>
              <li>
                <a href="https://2go.iccwbo.org/a-practical-guide-to-documentary-collections-understanding-documentary-collections-in-international-trade.html" rel="noopener">
                  A practical guide to documentary collections (URC 522)
                </a>
                <span>
                  ICC Knowledge 2 Go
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
                <a href="https://dsv.com/en-nl/our-solutions/modes-of-transport/sea-freight/shipping-container-types/standard-container" rel="noopener">
                  Standard container dimensions and loading capacity
                </a>
                <span>
                  DSV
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
