'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { Combobox } from '@/components/ui/Combobox';
import { useRef, useState, type FormEvent } from 'react';
import { Alert } from '@/components/ui/Alert';
import { DatePicker } from '@/components/ui/DatePicker';
import { toast } from '@/components/ui/Toast';
import { RfqAttachments, RfqFileList } from '@/components/rfq/RfqAttachments';
import { saveAttachment } from '@/lib/marketplace/attachments';
import { addRfq, discardRfqDraft, saveRfqDraft, useMarketplace } from '@/lib/marketplace/store';
import { INCOTERMS, UNITS, type Incoterm, type RfqAttachment, type Unit } from '@/lib/marketplace/types';
import { generateId } from '@/lib/utils';
import { Icon } from '@/icons';
import { SiteFooter } from '@/components/nav/SiteFooter';
import { SiteHeader } from '@/components/nav/SiteHeader';
import './site.css';
import './pages.css';

const DOCUMENT_OPTIONS: [label: string, checkedByDefault: boolean][] = [
  ['Commercial invoice', true],
  ['Packing list', true],
  ['Bill of lading', true],
  ['Certificate of origin', true],
  ['Phytosanitary certificate', true],
  ['Certificate of analysis', false],
  ['Halal certificate', false],
  ['Fumigation certificate', false],
  ['Insurance certificate', false],
  ['Pre-shipment inspection report', false],
];

/** One-click starting points for the form: the fields a buyer of that kind of product usually fills first. */
const TEMPLATES: { label: string; values: Record<string, string> }[] = [
  { label: 'Rice and grains', values: { 'product-name': 'Basmati rice 1121 Steam', category: 'Rice & Grains', 'hs-code-optional': '1006.30', unit: 'MT (metric tonnes)', specification: 'Grade, grain length, moisture, broken %, purity and certifications required.', 'packing-requirement': '25 kg PP bags' } },
  { label: 'Spices', values: { 'product-name': 'Whole spices', category: 'Spices & Herbs', 'hs-code-optional': '0910.99', unit: 'MT (metric tonnes)', specification: 'Variety, moisture, volatile oil %, ASTA colour, microbiological limits.', 'packing-requirement': '25 kg jute bags' } },
  { label: 'Textiles', values: { 'product-name': 'Cotton fabric', category: 'Textiles & Apparel', 'hs-code-optional': '5208.12', unit: 'sq metres', specification: 'GSM, width, weave, colour, shrinkage and colour-fastness standards.', 'packing-requirement': 'Rolls, export-packed' } },
  { label: 'Medical consumables', values: { 'product-name': 'Disposable medical consumables', category: 'Pharma & Medical Supplies', 'hs-code-optional': '3926.90', unit: 'pieces', specification: 'Standards (CE, ISO 13485), sterility, shelf life and lot traceability.', 'packing-requirement': 'Carton, sterile packs' } },
  { label: 'Leather', values: { 'product-name': 'Finished leather', category: 'Leather & Footwear', 'hs-code-optional': '4107.12', unit: 'sq metres', specification: 'Type, thickness, finish, colour and tanning standard.', 'packing-requirement': 'Rolled, wrapped in polythene' } },
  { label: 'Minerals', values: { 'product-name': 'Rock salt', category: 'Minerals & Salt', 'hs-code-optional': '2501.00', unit: 'MT (metric tonnes)', specification: 'Purity, moisture, grain size and impurity limits.', 'packing-requirement': 'Bulk or 50 kg bags' } },
];

/** Form fields kept on the RFQ as labelled details (the rest have their own columns). */
const DETAIL_FIELDS: [name: string, label: string][] = [
  ['category', 'Category'],
  ['unit', 'Unit'],
  ['order-frequency', 'Order frequency'],
  ['packing-requirement', 'Packing'],
  ['latest-shipment-date', 'Latest shipment date'],
  ['preferred-payment-method', 'Payment method'],
  ['notes-on-payment', 'Payment notes'],
  ['sample-needed-before-order', 'Sample needed'],
];

const UNIT_LABELS: Record<string, string> = { mt: 'MT (metric tonnes)', kg: 'kg', pcs: 'pieces', pieces: 'pieces' };

/** Reads the form's starting values from the link that opened it, for example "Request quotation" on a product. */
function valuesFromLink(params: URLSearchParams): Record<string, string> {
  const values: Record<string, string> = {};
  const product = params.get('product');
  const category = params.get('category');
  const hs = params.get('hs');
  const unit = params.get('unit');
  const spec = params.get('spec');
  if (product) values['product-name'] = product.slice(0, 120);
  if (category) values.category = category.slice(0, 80);
  if (hs) values['hs-code-optional'] = hs.slice(0, 20);
  if (unit) values.unit = UNIT_LABELS[unit.toLowerCase()] ?? 'pieces';
  if (spec) values.specification = spec.slice(0, 500);
  return values;
}

/** Checked fields, in the order they appear on the page (the first one with an error is scrolled to). */
const CHECKED_FIELDS = ['product-name', 'quantity', 'incoterms-2020-rule', 'named-place-or-port', 'latest-shipment-date', 'rfq-closes-on'] as const;
type Errors = Partial<Record<(typeof CHECKED_FIELDS)[number], string>>;

const pad = (value: number) => String(value).padStart(2, '0');
const todayIso = () => {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}-${pad(now.getDate())}`;
};

function validate(data: FormData): Errors {
  const field = (name: string) => String(data.get(name) ?? '').trim();
  const today = todayIso();
  const errors: Errors = {};
  if (field('product-name').length < 3) errors['product-name'] = 'Enter the product name (at least 3 characters).';
  const quantity = field('quantity').replace(/,/g, '');
  if (!quantity) errors.quantity = 'Enter the quantity you need.';
  else if (!(Number(quantity) > 0)) errors.quantity = 'Quantity must be a number greater than zero.';
  const rule = field('incoterms-2020-rule');
  if (!rule || rule.startsWith('Select')) errors['incoterms-2020-rule'] = 'Choose an Incoterms rule.';
  if (field('named-place-or-port').length < 2) errors['named-place-or-port'] = 'Enter the named place or port.';
  const shipment = field('latest-shipment-date');
  if (shipment && shipment < today) errors['latest-shipment-date'] = 'The latest shipment date cannot be in the past.';
  const closes = field('rfq-closes-on');
  if (!closes) errors['rfq-closes-on'] = 'Choose the date the RFQ closes.';
  else if (closes < today) errors['rfq-closes-on'] = 'The closing date cannot be in the past.';
  else if (shipment && closes > shipment) errors['rfq-closes-on'] = 'The RFQ must close on or before the latest shipment date.';
  return errors;
}

/** Scrolls the first field with an error into view, shakes it once and puts the cursor in it. */
function revealFirstError(form: HTMLFormElement, errors: Errors) {
  const first = CHECKED_FIELDS.find((name) => errors[name]);
  const box = first ? form.querySelector<HTMLElement>(`[data-field="${first}"]`) : null;
  if (!box) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  box.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
  box.classList.remove('sa-field-flash');
  void box.offsetWidth; // restarts the animation when the same field is flagged twice
  box.classList.add('sa-field-flash');
  box.querySelector<HTMLElement>('input:not([type="hidden"]), textarea, button')?.focus({ preventScroll: true });
}

function FieldError({ message }: { message: string | undefined }) {
  if (!message) return null;
  return (
    <span className="sa-error" role="alert">
      <Icon name="alert" size={14} />
      {message}
    </span>
  );
}

// Generated from the design canvas page "PostRFQ" by convert-artifact-v2, then wired to the marketplace store.
export default function PostRFQ() {
  const router = useRouter();
  const params = useSearchParams();
  const draft = useMarketplace((state) => state.rfqDraft);
  const formRef = useRef<HTMLFormElement>(null);
  const linkValues = valuesFromLink(params);
  const productSlug = params.get('slug') ?? '';
  const [seed, setSeed] = useState<Record<string, string>>(() => (Object.keys(linkValues).length > 0 ? linkValues : (draft ?? {})));
  const [formKey, setFormKey] = useState(0);
  const [files, setFiles] = useState<File[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [errors, setErrors] = useState<Errors>({});
  const [checked, setChecked] = useState(false);
  const [draftRestored, setDraftRestored] = useState(Object.keys(linkValues).length === 0 && Boolean(draft));
  const [posting, setPosting] = useState(false);
  const today = todayIso();

  /** After the first submit, every change re-checks the form so a fixed field loses its error at once. */
  const recheck = () => {
    if (!checked || !formRef.current) return;
    const form = formRef.current;
    // Dropdowns and date pickers update their hidden input on the next render.
    window.setTimeout(() => setErrors(validate(new FormData(form))), 0);
  };
  const v = (name: string, fallback = '') => seed[name] ?? fallback;
  const docChecked = (label: string, byDefault: boolean) => (seed.docs === undefined ? byDefault : seed.docs.split('|').includes(label));

  const collect = (form: HTMLFormElement): Record<string, string> => {
    const data = new FormData(form);
    const values: Record<string, string> = {};
    data.forEach((value, key) => {
      if (typeof value === 'string' && key !== 'doc') values[key] = value;
    });
    values.docs = data.getAll('doc').map(String).join('|');
    return values;
  };

  const applyTemplate = (values: Record<string, string>) => {
    setSeed({ ...(formRef.current ? collect(formRef.current) : {}), ...values });
    setFormKey((key) => key + 1);
    setErrors({});
    setChecked(false);
    toast({ tone: 'success', title: 'Template applied', text: 'Edit anything you like before you post.' });
  };

  const saveDraft = () => {
    if (!formRef.current) return;
    saveRfqDraft(collect(formRef.current));
    setError(null);
    toast({ tone: 'success', title: 'Draft saved', text: 'Come back to this page any time to continue. Attached files are not kept in a draft.' });
  };

  const discardDraft = () => {
    discardRfqDraft();
    setSeed({});
    setFormKey((key) => key + 1);
    setErrors({});
    setChecked(false);
    setDraftRestored(false);
    toast({ tone: 'info', title: 'Draft discarded', text: 'The form is empty again.' });
  };

  // The design offers more units and Incoterms rules than the marketplace store knows; the closest known value is used.
  const toUnit = (label: string): Unit => (/^kg/i.test(label) ? 'KG' : /^MT/i.test(label) ? 'MT' : (UNITS.find((unit) => unit === label) ?? 'pcs'));
  const toIncoterm = (label: string): Incoterm => (INCOTERMS.find((term) => label.startsWith(term)) ?? 'FOB');

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    const form = event.currentTarget;
    const data = new FormData(form);
    const field = (name: string) => String(data.get(name) ?? '').trim();
    const found = validate(data);
    setChecked(true);
    setErrors(found);
    const count = Object.keys(found).length;
    if (count > 0) {
      revealFirstError(form, found);
      toast({ tone: 'danger', title: 'The RFQ was not posted', text: count === 1 ? 'Fix the highlighted field.' : `Fix the ${count} highlighted fields.` });
      return;
    }
    const product = field('product-name');
    const quantity = Number(field('quantity').replace(/,/g, ''));
    const port = field('named-place-or-port');
    const deadline = field('rfq-closes-on');
    const details = DETAIL_FIELDS.flatMap(([name, label]) => (field(name) && !/^Select/.test(field(name)) ? [{ label, value: field(name) }] : []));
    const target = field('target-price-optional');
    if (target) details.push({ label: 'Target price', value: `${target} ${field('currency-and-unit')}`.trim() });
    setPosting(true);
    const attachments: RfqAttachment[] = [];
    try {
      for (const file of files) {
        const id = generateId('att');
        await saveAttachment(id, file);
        attachments.push({ id, name: file.name, size: file.size });
      }
    } catch (cause) {
      setPosting(false);
      return setError(cause instanceof Error ? cause.message : 'The attached files could not be saved. Remove them or try again.');
    }
    const rfq = addRfq({
      product,
      hsCode: field('hs-code-optional') || '0000.00',
      quantity,
      unit: toUnit(field('unit')),
      incoterm: toIncoterm(field('incoterms-2020-rule')),
      port,
      deadline,
      notes: field('specification').slice(0, 500),
      details,
      requiredDocuments: data.getAll('doc').map(String),
      attachments,
      ...(productSlug ? { productSlug } : {}),
    });
    discardRfqDraft();
    toast({ tone: 'success', title: 'RFQ posted', text: `${rfq.ref} is live. Verified exporters can now send quotations.` });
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
            {(error || draftRestored) && (
              <div style={{ display: "grid", gap: "8px", marginBottom: "16px" }}>
                {error && <Alert tone="danger" title="The RFQ was not posted">{error}</Alert>}
                {draftRestored && (
                  <Alert tone="info" title="Draft restored">
                    We filled the form with the RFQ you saved earlier.{" "}
                    <button type="button" className="sa-link" style={{ background: "none", border: 0, padding: 0, cursor: "pointer", font: "inherit" }} onClick={discardDraft}>Discard draft</button>
                  </Alert>
                )}
              </div>
            )}
            <form key={formKey} ref={formRef} className="pg-split" style={{ gridTemplateColumns: "minmax(0,1.8fr) minmax(0,1fr)", alignItems: "start" }} onSubmit={onSubmit} onInput={recheck} noValidate>
              <div style={{ display: "grid", gap: "10px", minWidth: 0 }}>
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
                    <div className="sa-field" style={{ gridColumn: "span 2" }} data-field="product-name">
                      <label className="sa-label" htmlFor="rfq-product-name">
                        Product name
                      </label>
                      <input id="rfq-product-name" className="sa-input" placeholder="e.g. Basmati rice 1121 Steam" defaultValue={v('product-name')} name="product-name" aria-invalid={errors['product-name'] ? true : undefined} />
                      <FieldError message={errors['product-name']} />
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <Combobox label="Category" name="category" options={[{"value":"Select category","label":"Select category"},{"value":"Rice & Grains","label":"Rice & Grains"},{"value":"Spices & Herbs","label":"Spices & Herbs"},{"value":"Textiles & Apparel","label":"Textiles & Apparel"},{"value":"Leather & Footwear","label":"Leather & Footwear"},{"value":"Pharma & Medical Supplies","label":"Pharma & Medical Supplies"},{"value":"Minerals & Salt","label":"Minerals & Salt"}]} defaultValue={v('category', 'Select category')} />
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <label className="sa-label">
                        HS code (optional)
                      </label>
                      <input className="sa-input " placeholder="e.g. 1006.30" defaultValue={v('hs-code-optional')} name="hs-code-optional" />
                      <span className="sa-muted" style={{ font: "400 12px/16px var(--font-sans)" }}>
                        6-digit international code or your country’s tariff code
                      </span>
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 2" }}>
                      <label className="sa-label">
                        Specification
                      </label>
                      <textarea className="sa-textarea" rows={4} placeholder="Grade, size, moisture, broken %, GSM, certifications required…" name="specification" defaultValue={v('specification')} />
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
                    <div className="sa-field" style={{ gridColumn: "span 1" }} data-field="quantity">
                      <label className="sa-label" htmlFor="rfq-quantity">
                        Quantity
                      </label>
                      <input id="rfq-quantity" className="sa-input" inputMode="decimal" placeholder="500" defaultValue={v('quantity')} name="quantity" aria-invalid={errors.quantity ? true : undefined} />
                      <FieldError message={errors.quantity} />
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <Combobox label="Unit" name="unit" options={[{"value":"MT (metric tonnes)","label":"MT (metric tonnes)"},{"value":"kg","label":"kg"},{"value":"pieces","label":"pieces"},{"value":"sq metres","label":"sq metres"},{"value":"20ft containers","label":"20ft containers"},{"value":"40ft containers","label":"40ft containers"}]} defaultValue={v('unit', 'MT (metric tonnes)')} />
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <label className="sa-label">
                        Target price (optional)
                      </label>
                      <input className="sa-input " placeholder="1,180" defaultValue={v('target-price-optional')} name="target-price-optional" />
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <Combobox label="Currency and unit" name="currency-and-unit" options={[{"value":"USD per MT","label":"USD per MT"},{"value":"USD per kg","label":"USD per kg"},{"value":"USD per piece","label":"USD per piece"},{"value":"EUR per MT","label":"EUR per MT"}]} defaultValue={v('currency-and-unit', 'USD per MT')} />
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <Combobox label="Order frequency" name="order-frequency" options={[{"value":"One-time order","label":"One-time order"},{"value":"Monthly","label":"Monthly"},{"value":"Quarterly","label":"Quarterly"},{"value":"Contract supply","label":"Contract supply"}]} defaultValue={v('order-frequency', 'One-time order')} />
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <label className="sa-label">
                        Packing requirement
                      </label>
                      <input className="sa-input " placeholder="e.g. 25 kg PP bags, private label" defaultValue={v('packing-requirement')} name="packing-requirement" />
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
                    <div className="sa-field" style={{ gridColumn: "span 1" }} data-field="incoterms-2020-rule" data-invalid={errors['incoterms-2020-rule'] ? true : undefined}>
                      <Combobox onChange={recheck} label="Incoterms® 2020 rule" name="incoterms-2020-rule" options={[{"value":"Select a rule","label":"Select a rule"},{"value":"EXW — Ex Works","label":"EXW — Ex Works"},{"value":"FCA — Free Carrier","label":"FCA — Free Carrier"},{"value":"CPT — Carriage Paid To","label":"CPT — Carriage Paid To"},{"value":"CIP — Carriage and Insurance Paid To","label":"CIP — Carriage and Insurance Paid To"},{"value":"DAP — Delivered at Place","label":"DAP — Delivered at Place"},{"value":"DPU — Delivered at Place Unloaded","label":"DPU — Delivered at Place Unloaded"},{"value":"DDP — Delivered Duty Paid","label":"DDP — Delivered Duty Paid"},{"value":"FAS — Free Alongside Ship","label":"FAS — Free Alongside Ship"},{"value":"FOB — Free on Board","label":"FOB — Free on Board"},{"value":"CFR — Cost and Freight","label":"CFR — Cost and Freight"},{"value":"CIF — Cost, Insurance and Freight","label":"CIF — Cost, Insurance and Freight"}]} defaultValue={v('incoterms-2020-rule', 'Select a rule')} />
                      <FieldError message={errors['incoterms-2020-rule']} />
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }} data-field="named-place-or-port">
                      <label className="sa-label" htmlFor="rfq-port">
                        Named place or port
                      </label>
                      <input id="rfq-port" className="sa-input" placeholder="e.g. Jebel Ali, UAE" defaultValue={v('named-place-or-port')} name="named-place-or-port" aria-invalid={errors['named-place-or-port'] ? true : undefined} />
                      <FieldError message={errors['named-place-or-port']} />
                    </div>
                    <div style={{ gridColumn: "span 1", minWidth: 0 }}>
                      <DatePicker label="Latest shipment date" name="latest-shipment-date" min={today} defaultValue={v('latest-shipment-date')} error={errors['latest-shipment-date']} onChange={recheck} />
                    </div>
                    <div style={{ gridColumn: "span 1", minWidth: 0 }}>
                      <DatePicker label="RFQ closes on" name="rfq-closes-on" min={today} defaultValue={v('rfq-closes-on')} error={errors['rfq-closes-on']} onChange={recheck} />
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
                      <Combobox label="Preferred payment method" name="preferred-payment-method" options={[{"value":"Letter of credit at sight (UCP 600)","label":"Letter of credit at sight (UCP 600)"},{"value":"Documents against payment (URC 522)","label":"Documents against payment (URC 522)"},{"value":"T/T 30% advance, 70% against copy of B/L","label":"T/T 30% advance, 70% against copy of B/L"},{"value":"T/T 100% advance","label":"T/T 100% advance"},{"value":"Open account","label":"Open account"}]} defaultValue={v('preferred-payment-method', 'Letter of credit at sight (UCP 600)')} />
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 2" }}>
                      <label className="sa-label">
                        Notes on payment
                      </label>
                      <textarea className="sa-textarea" rows={2} placeholder="e.g. LC to be confirmed by a Pakistani bank" name="notes-on-payment" defaultValue={v('notes-on-payment')} />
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
                      {DOCUMENT_OPTIONS.map(([label, byDefault]) => (
                        <label key={label} className="sa-check">
                          <input type="checkbox" name="doc" value={label} defaultChecked={docChecked(label, byDefault)} />
                          <span className="sa-check__box">
                            <Icon name="checks" size={20} />
                          </span>
                          {label}
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="pg-panel">
                  <div>
                    <h3>
                      Samples and attachments
                    </h3>
                    <p className="sa-muted" style={{ margin: "4px 0 0", font: "400 14px/20px var(--font-sans)" }}>
                      Specification sheets help exporters quote the exact product.
                    </p>
                  </div>
                  <div className="pg-form">
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <Combobox label="Sample needed before order?" name="sample-needed-before-order" options={[{"value":"Yes, before ordering","label":"Yes, before ordering"},{"value":"No","label":"No"}]} defaultValue={v('sample-needed-before-order', 'Yes, before ordering')} />
                    </div>
                    <div className="sa-field" style={{ gridColumn: "span 1" }}>
                      <span className="sa-label">
                        Specification sheets (PDF)
                      </span>
                      <RfqAttachments files={files} onChange={setFiles} />
                    </div>
                    {files.length > 0 && (
                      <div style={{ gridColumn: "1 / -1", minWidth: 0 }}>
                        <RfqFileList files={files} onRemove={(file) => setFiles(files.filter((item) => item !== file))} />
                      </div>
                    )}
                  </div>
                </div>
                <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: "10px", marginTop: "11px", flexWrap: "wrap" }}>
                  <button className="sa-btn sa-btn--outline sa-btn--lg" type="button" onClick={saveDraft} disabled={posting}>
                    Save as draft
                  </button>
                  <button className="sa-btn sa-btn--lg" type="submit" disabled={posting}>
                    {posting ? "Posting…" : "Post RFQ to verified exporters"}
                    <Icon name="send" size={20} />
                  </button>
                </div>
              </div>
              <aside style={{ display: "grid", gap: "10px", position: "sticky", top: "88px", minWidth: 0 }}>
                <div className="pg-panel">
                  <h3>
                    Start from a template
                  </h3>
                  <div className="pg-pill-row">
                    {TEMPLATES.map((template) => (
                      <button key={template.label} className="sa-tag" type="button" onClick={() => applyTemplate(template.values)}>
                        {template.label}
                      </button>
                    ))}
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
