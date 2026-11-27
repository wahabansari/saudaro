'use client';

import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { addRfq } from '@/lib/marketplace/store';
import { INCOTERMS, UNITS, type Incoterm, type Unit } from '@/lib/marketplace/types';
import { Icon } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';
import './pages.css';

// Generated from the design canvas page "PostRFQ" by convert-artifact-v2. Do not hand-edit; re-run the generator.
export default function PostRFQ() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);

  // The design offers more units and Incoterms rules than the marketplace store knows; the closest known value is used.
  const toUnit = (label: string): Unit => (/^kg/i.test(label) ? 'KG' : /^MT/i.test(label) ? 'MT' : (UNITS.find((unit) => unit === label) ?? 'pcs'));
  const toIncoterm = (label: string): Incoterm => (INCOTERMS.find((term) => label.startsWith(term)) ?? 'FOB');
  const toIsoDate = (text: string): string | null => {
    const value = text.trim();
    const match = /^(\d{1,2})\s*[/.-]\s*(\d{1,2})\s*[/.-]\s*(\d{4})$/.exec(value);
    const iso = match ? `${match[3]}-${match[2]!.padStart(2, '0')}-${match[1]!.padStart(2, '0')}` : value;
    return /^\d{4}-\d{2}-\d{2}$/.test(iso) && !Number.isNaN(Date.parse(iso)) ? iso : null;
  };

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const data = new FormData(event.currentTarget);
    const field = (name: string) => String(data.get(name) ?? '').trim();
    const product = field('product-name');
    const quantity = Number(field('quantity').replace(/,/g, ''));
    const port = field('named-place-or-port');
    const deadline = toIsoDate(field('rfq-closes-on'));
    if (product.length < 3) return setError('Enter the product name (at least 3 characters).');
    if (!(quantity > 0)) return setError('Quantity must be greater than zero.');
    if (field('incoterms-2020-rule').startsWith('Select')) return setError('Choose an Incoterms rule.');
    if (port.length < 2) return setError('Enter the named place or port.');
    if (!deadline) return setError('Enter the closing date as DD / MM / YYYY.');
    if (deadline < new Date().toISOString().slice(0, 10)) return setError('The closing date cannot be in the past.');
    const rfq = addRfq({
      product,
      hsCode: field('hs-code-optional') || '0000.00',
      quantity,
      unit: toUnit(field('unit')),
      incoterm: toIncoterm(field('incoterms-2020-rule')),
      port,
      deadline,
      notes: field('specification').slice(0, 500),
    });
    router.push(`/rfqs/${rfq.id}`);
  }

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
                  <a href="/rfqs">
                    RFQs
                  </a>
                </li>
                <li aria-current="page">
                  Post a new RFQ
                </li>
              </ol>
            </nav>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", gap: "24px", flexWrap: "wrap" }}>
              <div style={{ maxWidth: "760px" }}>
                <h1 style={{ fontSize: "40px", lineHeight: "46px", margin: "0" }}>
                  Post a new RFQ
                </h1>
                <p style={{ margin: "12px 0 0", font: "400 18px/28px var(--font-sans)" }}>
                  Tell verified exporters what you need. You will receive document-backed quotations you can compare and negotiate.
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
                How do I write an RFQ exporters can quote accurately?
              </h2>
              <p>
                State the product specification, quantity and unit, target price, Incoterms® 2020 rule with a named place, payment method, required documents and closing date. Vague RFQs produce quotes you cannot compare.
              </p>
              <div className="pg-answer__m">
                Reviewed 27 November 2026 · SAUDARO editorial team
              </div>
            </div>
          </div>
        </section>
        <section style={{ padding: "32px 0 72px", background: "#fff", borderTop: "1px solid var(--grey-100)" }}>
          <div className="wrap">
            <form className="pg-split" style={{ gridTemplateColumns: "minmax(0,1.8fr) minmax(0,1fr)" }} onSubmit={onSubmit} noValidate>
              {error && <p role="alert" className="sa-error">{error}</p>}
              <div style={{ display: "grid", gap: "10px" }}>
                <div className="pg-panel">
                  <div>
                    <h3>
                      Product
                    </h3>
                    <p className="sa-muted" style={{ margin: "4px 0 0", font: "400 14px/20px var(--font-sans)" }}>
                      Describe exactly what you want to buy.
                    </p>
                  </div>
                  <div className="pg-form">
                    <div className="sa-field" style={{ gridColumn: "span 2" }}>
                      <label className="sa-label">
                        Product name
                      </label>
                      <input className="sa-input " placeholder="e.g. Basmati rice 1121 Steam" defaultValue="" name="product-name" />
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <label className="sa-label">
                        Category
                      </label>
                      <select className="sa-select" name="category">
                        <option>
                          Select category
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
                          Leather & Footwear
                        </option>
                        <option>
                          Pharma & Medical Supplies
                        </option>
                        <option>
                          Minerals & Salt
                        </option>
                      </select>
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <label className="sa-label">
                        HS code (optional)
                      </label>
                      <input className="sa-input " placeholder="e.g. 1006.30" defaultValue="" name="hs-code-optional" />
                      <span className="sa-muted" style={{ font: "400 12px/16px var(--font-sans)" }}>
                        6-digit international code or your country’s tariff code
                      </span>
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 2" }}>
                      <label className="sa-label">
                        Specification
                      </label>
                      <textarea className="sa-textarea" rows={4} placeholder="Grade, size, moisture, broken %, GSM, certifications required…" name="specification" />
                    </div>
                  </div>
                </div>
                <div className="pg-panel">
                  <div>
                    <h3>
                      Quantity and price
                    </h3>
                    <p className="sa-muted" style={{ margin: "4px 0 0", font: "400 14px/20px var(--font-sans)" }}>
                      Exporters use this to quote accurately.
                    </p>
                  </div>
                  <div className="pg-form">
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <label className="sa-label">
                        Quantity
                      </label>
                      <input className="sa-input " placeholder="500" defaultValue="" name="quantity" />
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <label className="sa-label">
                        Unit
                      </label>
                      <select className="sa-select" name="unit">
                        <option>
                          MT (metric tonnes)
                        </option>
                        <option>
                          kg
                        </option>
                        <option>
                          pieces
                        </option>
                        <option>
                          sq metres
                        </option>
                        <option>
                          20ft containers
                        </option>
                        <option>
                          40ft containers
                        </option>
                      </select>
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <label className="sa-label">
                        Target price (optional)
                      </label>
                      <input className="sa-input " placeholder="1,180" defaultValue="" name="target-price-optional" />
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <label className="sa-label">
                        Currency and unit
                      </label>
                      <select className="sa-select" name="currency-and-unit">
                        <option>
                          USD per MT
                        </option>
                        <option>
                          USD per kg
                        </option>
                        <option>
                          USD per piece
                        </option>
                        <option>
                          EUR per MT
                        </option>
                      </select>
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <label className="sa-label">
                        Order frequency
                      </label>
                      <select className="sa-select" name="order-frequency">
                        <option>
                          One-time order
                        </option>
                        <option>
                          Monthly
                        </option>
                        <option>
                          Quarterly
                        </option>
                        <option>
                          Contract supply
                        </option>
                      </select>
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <label className="sa-label">
                        Packing requirement
                      </label>
                      <input className="sa-input " placeholder="e.g. 25 kg PP bags, private label" defaultValue="" name="packing-requirement" />
                    </div>
                  </div>
                </div>
                <div className="pg-panel">
                  <div>
                    <h3>
                      Delivery terms
                    </h3>
                    <p className="sa-muted" style={{ margin: "4px 0 0", font: "400 14px/20px var(--font-sans)" }}>
                      Name the rule and place. The same rule can be priced very differently at different places.
                    </p>
                  </div>
                  <div className="pg-form">
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <label className="sa-label">
                        Incoterms® 2020 rule
                      </label>
                      <select className="sa-select" name="incoterms-2020-rule">
                        <option>
                          Select a rule
                        </option>
                        <option>
                          EXW — Ex Works
                        </option>
                        <option>
                          FCA — Free Carrier
                        </option>
                        <option>
                          CPT — Carriage Paid To
                        </option>
                        <option>
                          CIP — Carriage and Insurance Paid To
                        </option>
                        <option>
                          DAP — Delivered at Place
                        </option>
                        <option>
                          DPU — Delivered at Place Unloaded
                        </option>
                        <option>
                          DDP — Delivered Duty Paid
                        </option>
                        <option>
                          FAS — Free Alongside Ship
                        </option>
                        <option>
                          FOB — Free on Board
                        </option>
                        <option>
                          CFR — Cost and Freight
                        </option>
                        <option>
                          CIF — Cost, Insurance and Freight
                        </option>
                      </select>
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <label className="sa-label">
                        Named place or port
                      </label>
                      <input className="sa-input " placeholder="e.g. Jebel Ali, UAE" defaultValue="" name="named-place-or-port" />
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <label className="sa-label">
                        Latest shipment date
                      </label>
                      <input className="sa-input " placeholder="DD / MM / YYYY" defaultValue="" name="latest-shipment-date" />
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <label className="sa-label">
                        RFQ closes on
                      </label>
                      <input className="sa-input " placeholder="DD / MM / YYYY" defaultValue="" name="rfq-closes-on" />
                    </div>
                  </div>
                </div>
                <div className="pg-panel">
                  <div>
                    <h3>
                      Payment terms
                    </h3>
                    <p className="sa-muted" style={{ margin: "4px 0 0", font: "400 14px/20px var(--font-sans)" }}>
                      Choose the method you can arrange.
                    </p>
                  </div>
                  <div className="pg-form">
                    <div className="sa-field" style={{ gridColumn: "span 2" }}>
                      <label className="sa-label">
                        Preferred payment method
                      </label>
                      <select className="sa-select" name="preferred-payment-method">
                        <option>
                          Letter of credit at sight (UCP 600)
                        </option>
                        <option>
                          Documents against payment (URC 522)
                        </option>
                        <option>
                          T/T 30% advance, 70% against copy of B/L
                        </option>
                        <option>
                          T/T 100% advance
                        </option>
                        <option>
                          Open account
                        </option>
                      </select>
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 2" }}>
                      <label className="sa-label">
                        Notes on payment
                      </label>
                      <textarea className="sa-textarea" rows={2} placeholder="e.g. LC to be confirmed by a Pakistani bank" name="notes-on-payment" />
                    </div>
                  </div>
                </div>
                <div className="pg-panel">
                  <div>
                    <h3>
                      Documents required
                    </h3>
                    <p className="sa-muted" style={{ margin: "4px 0 0", font: "400 14px/20px var(--font-sans)" }}>
                      Exporters will confirm they can supply these.
                    </p>
                  </div>
                  <div className="pg-form">
                    <div className="pg-pill-row" style={{ gridColumn: "span 2" }}>
                      <label className="sa-check">
                        <input type="checkbox" defaultChecked />
                        <span className="sa-check__box">
                          <Icon name="checks" size={20} />
                        </span>
                        Commercial invoice
                      </label>
                      <label className="sa-check">
                        <input type="checkbox" defaultChecked />
                        <span className="sa-check__box">
                          <Icon name="checks" size={20} />
                        </span>
                        Packing list
                      </label>
                      <label className="sa-check">
                        <input type="checkbox" defaultChecked />
                        <span className="sa-check__box">
                          <Icon name="checks" size={20} />
                        </span>
                        Bill of lading
                      </label>
                      <label className="sa-check">
                        <input type="checkbox" defaultChecked />
                        <span className="sa-check__box">
                          <Icon name="checks" size={20} />
                        </span>
                        Certificate of origin
                      </label>
                      <label className="sa-check">
                        <input type="checkbox" defaultChecked />
                        <span className="sa-check__box">
                          <Icon name="checks" size={20} />
                        </span>
                        Phytosanitary certificate
                      </label>
                      <label className="sa-check">
                        <input type="checkbox" />
                        <span className="sa-check__box">
                          <Icon name="checks" size={20} />
                        </span>
                        Certificate of analysis
                      </label>
                      <label className="sa-check">
                        <input type="checkbox" />
                        <span className="sa-check__box">
                          <Icon name="checks" size={20} />
                        </span>
                        Halal certificate
                      </label>
                      <label className="sa-check">
                        <input type="checkbox" />
                        <span className="sa-check__box">
                          <Icon name="checks" size={20} />
                        </span>
                        Fumigation certificate
                      </label>
                      <label className="sa-check">
                        <input type="checkbox" />
                        <span className="sa-check__box">
                          <Icon name="checks" size={20} />
                        </span>
                        Insurance certificate
                      </label>
                      <label className="sa-check">
                        <input type="checkbox" />
                        <span className="sa-check__box">
                          <Icon name="checks" size={20} />
                        </span>
                        Pre-shipment inspection report
                      </label>
                    </div>
                  </div>
                </div>
                <div className="pg-panel">
                  <div>
                    <h3>
                      Samples and attachments
                    </h3>
                    <p className="sa-muted" style={{ margin: "4px 0 0", font: "400 14px/20px var(--font-sans)" }} />
                  </div>
                  <div className="pg-form">
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <label className="sa-label">
                        Sample needed before order?
                      </label>
                      <select className="sa-select" name="sample-needed-before-order">
                        <option>
                          Yes, before ordering
                        </option>
                        <option>
                          No
                        </option>
                      </select>
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <label className="sa-label">
                        Attach specification sheets
                      </label>
                      <button className="sa-btn sa-btn--outline" type="button">
                        <Icon name="paperclip" size={20} />
                        Attach files
                      </button>
                    </div>
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px", marginTop: "11px" }}>
                  <button className="sa-btn sa-btn--outline sa-btn--lg" type="button">
                    Save as draft
                  </button>
                  <button className="sa-btn sa-btn--lg" type="submit">
                    Post RFQ to verified exporters
                    <Icon name="send" size={20} />
                  </button>
                </div>
              </div>
              <aside style={{ display: "grid", gap: "10px", position: "sticky", top: "88px" }}>
                <div className="pg-panel">
                  <h3>
                    Start from a template
                  </h3>
                  <div className="pg-pill-row">
                    <button className="sa-tag" type="button">
                      Rice and grains
                    </button>
                    <button className="sa-tag" type="button">
                      Spices
                    </button>
                    <button className="sa-tag" type="button">
                      Textiles
                    </button>
                    <button className="sa-tag" type="button">
                      Medical consumables
                    </button>
                    <button className="sa-tag" type="button">
                      Leather
                    </button>
                    <button className="sa-tag" type="button">
                      Minerals
                    </button>
                  </div>
                </div>
                <div className="pg-panel">
                  <h3>
                    Tips for better quotes
                  </h3>
                  <ul className="pg-list">
                    <li>
                      <Icon name="checks" size={20} />
                      State the Incoterms® rule and named place
                    </li>
                    <li>
                      <Icon name="checks" size={20} />
                      Give a specification, not just a product name
                    </li>
                    <li>
                      <Icon name="checks" size={20} />
                      Say which documents you need at the port
                    </li>
                    <li>
                      <Icon name="checks" size={20} />
                      Set a realistic closing date
                    </li>
                    <li>
                      <Icon name="checks" size={20} />
                      Attach a sample specification if you have one
                    </li>
                  </ul>
                </div>
                <div className="pg-note">
                  <Icon name="lock" size={20} />
                  <span>
                    Your company name and contact details stay private until you accept a quotation for negotiation.
                  </span>
                </div>
              </aside>
            </form>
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
