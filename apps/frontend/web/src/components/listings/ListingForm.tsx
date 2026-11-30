'use client';

import { useMemo, useState, type FormEvent } from 'react';
import {
  LISTING_CURRENCIES,
  LISTING_INCOTERMS,
  LISTING_UNITS,
  SUPPLIER_KINDS,
  productInput,
  productTypeForCategory,
  type FieldDef,
  type ProductInput,
} from '@saudaro/api-contracts';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { Switch } from '@/components/ui/Switch';
import { Textarea } from '@/components/ui/Textarea';
import { useNavigation } from '@/components/nav/NavigationProvider';
import { ListingsError, type OwnerProduct, type Seller } from '@/lib/listings/api';
import { RichTextEditor } from './RichTextEditor';

const COUNTRIES = [
  ['Pakistan', 'PK'], ['India', 'IN'], ['Bangladesh', 'BD'], ['Sri Lanka', 'LK'], ['Turkey', 'TR'], ['United Arab Emirates', 'AE'],
  ['Saudi Arabia', 'SA'], ['Egypt', 'EG'], ['China', 'CN'], ['Vietnam', 'VN'], ['Thailand', 'TH'], ['Indonesia', 'ID'],
  ['Iran', 'IR'], ['Morocco', 'MA'], ['Kenya', 'KE'], ['Brazil', 'BR'], ['United Kingdom', 'GB'], ['Germany', 'DE'],
  ['Italy', 'IT'], ['Spain', 'ES'], ['United States', 'US'],
] as const;

interface TierRow { minQty: string; maxQty: string; unitPrice: string }
type Errors = Record<string, string>;

export type Submission = { input: ProductInput; publish: boolean };

type Props = {
  mode: 'create' | 'edit';
  initial?: OwnerProduct;
  seller: Seller | null;
  onSubmit: (submission: Submission) => Promise<void>;
};

const numberOrUndefined = (value: string) => (value.trim() === '' ? undefined : Number(value));

function initialAttributes(initial?: OwnerProduct): Record<string, string | boolean> {
  const out: Record<string, string | boolean> = {};
  for (const [key, value] of Object.entries(initial?.attributes ?? {})) out[key] = typeof value === 'boolean' ? value : String(value);
  return out;
}

export function ListingForm({ mode, initial, seller, onSubmit }: Props) {
  const navigation = useNavigation();
  const categories = navigation?.categories ?? [];

  const [categorySlug, setCategorySlug] = useState(initial?.categorySlug ?? '');
  const [subcategorySlug, setSubcategorySlug] = useState(initial?.subcategorySlug ?? '');
  const [title, setTitle] = useState(initial?.title ?? '');
  const [descriptionHtml, setDescriptionHtml] = useState(initial?.descriptionHtml ?? '');
  const [hsCode, setHsCode] = useState(initial?.hsCode ?? '');
  const [originCountry, setOriginCountry] = useState(initial?.originCountry ?? '');
  const [attrs, setAttrs] = useState<Record<string, string | boolean>>(() => initialAttributes(initial));
  const [currency, setCurrency] = useState<string>(initial?.currency ?? 'USD');
  const [unit, setUnit] = useState<string>(initial?.unit ?? 'MT');
  const [moq, setMoq] = useState(initial ? String(initial.moq) : '');
  const [moqUnit, setMoqUnit] = useState<string>(initial?.moqUnit ?? 'MT');
  const [tiers, setTiers] = useState<TierRow[]>(
    initial?.priceTiers.length
      ? initial.priceTiers.map((t) => ({ minQty: String(t.minQty), maxQty: t.maxQty === null ? '' : String(t.maxQty), unitPrice: String(t.unitPrice) }))
      : [{ minQty: '', maxQty: '', unitPrice: '' }],
  );
  const [incoterm, setIncoterm] = useState<string>(initial?.incoterm ?? 'FOB');
  const [incotermPlace, setIncotermPlace] = useState(initial?.incotermPlace ?? '');
  const [leadMin, setLeadMin] = useState(initial ? String(initial.leadTimeMinDays) : '');
  const [leadMax, setLeadMax] = useState(initial ? String(initial.leadTimeMaxDays) : '');
  const [packing, setPacking] = useState(initial?.packing ?? '');
  const [paymentTerms, setPaymentTerms] = useState(initial?.paymentTerms ?? '');
  const [sampleAvailable, setSampleAvailable] = useState(initial?.sampleAvailable ?? false);
  const [certifications, setCertifications] = useState(initial?.certifications.join(', ') ?? '');
  const [store, setStore] = useState({ name: '', city: '', country: '', supplierType: SUPPLIER_KINDS[0] as string, region: '', about: '' });

  const [errors, setErrors] = useState<Errors>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [busy, setBusy] = useState<'draft' | 'publish' | null>(null);

  const category = categories.find((c) => c.slug === categorySlug);
  const productType = categorySlug ? productTypeForCategory(categorySlug) : null;
  const needsStore = seller === null;
  const wasPublished = initial?.status === 'active';

  const changeCategory = (slug: string) => {
    setCategorySlug(slug);
    setSubcategorySlug('');
    setAttrs({}); // each product type asks for different details
  };

  const setAttr = (key: string, value: string | boolean) => setAttrs((current) => ({ ...current, [key]: value }));

  const attributesFor = (fields: readonly FieldDef[]): Record<string, unknown> => {
    const out: Record<string, unknown> = {};
    for (const field of fields) {
      const raw = attrs[field.key];
      if (field.kind === 'boolean') out[field.key] = raw === true;
      else if (typeof raw === 'string' && raw.trim() !== '') out[field.key] = field.kind === 'number' ? Number(raw) : raw.trim();
    }
    return out;
  };

  const build = (publish: boolean): ProductInput => {
    const country = COUNTRIES.find(([name]) => name === store.country);
    return {
      title,
      categorySlug,
      subcategorySlug: subcategorySlug || null,
      descriptionHtml,
      hsCode,
      originCountry,
      unit: unit as ProductInput['unit'],
      currency: currency as ProductInput['currency'],
      moq: numberOrUndefined(moq) as number,
      moqUnit: moqUnit as ProductInput['moqUnit'],
      incoterm: incoterm as ProductInput['incoterm'],
      incotermPlace,
      leadTimeMinDays: numberOrUndefined(leadMin) as number,
      leadTimeMaxDays: numberOrUndefined(leadMax) as number,
      packing,
      paymentTerms,
      sampleAvailable,
      certifications: certifications.split(',').map((c) => c.trim()).filter(Boolean),
      priceTiers: tiers.map((t) => ({ minQty: numberOrUndefined(t.minQty) as number, maxQty: numberOrUndefined(t.maxQty) ?? null, unitPrice: numberOrUndefined(t.unitPrice) as number })),
      attributes: productType ? attributesFor(productType.fields) : {},
      status: publish ? 'active' : 'draft',
      ...(needsStore
        ? { seller: { name: store.name, city: store.city, countryName: store.country, countryCode: country?.[1] ?? '', region: store.region, supplierType: store.supplierType as (typeof SUPPLIER_KINDS)[number], about: store.about } }
        : {}),
    };
  };

  const validate = (input: ProductInput): Errors => {
    const found: Errors = {};
    if (!categorySlug) found.categorySlug = 'Choose what you sell.';
    const parsed = productInput.safeParse(input);
    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = issue.path.join('.');
        if (!found[key]) found[key] = issue.message;
      }
    }
    if (productType) {
      for (const field of productType.fields) {
        if (field.required && field.kind !== 'boolean' && !String(attrs[field.key] ?? '').trim()) found[`attributes.${field.key}`] = `${field.label} is required.`;
      }
    }
    return found;
  };

  const submit = async (event: FormEvent | null, publish: boolean) => {
    event?.preventDefault();
    setFormError(null);
    const input = build(publish);
    const found = validate(input);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      setFormError('Check the highlighted fields and try again.');
      requestAnimationFrame(() => document.querySelector('[aria-invalid="true"], .sa-rte--error')?.scrollIntoView({ block: 'center', behavior: 'smooth' }));
      return;
    }
    setBusy(publish ? 'publish' : 'draft');
    try {
      await onSubmit({ input, publish });
    } catch (error) {
      if (error instanceof ListingsError && error.problems.length > 0) {
        const mapped: Errors = {};
        for (const problem of error.problems) mapped[problem.field.replace(/^seller\./, 'seller.')] = problem.message;
        setErrors(mapped);
      }
      setFormError(error instanceof Error ? error.message : 'We could not save the listing.');
    } finally {
      setBusy(null);
    }
  };

  const err = (key: string) => errors[key];
  const options = useMemo(() => ({
    units: [...LISTING_UNITS], currencies: [...LISTING_CURRENCIES], incoterms: [...LISTING_INCOTERMS],
  }), []);

  const updateTier = (index: number, patch: Partial<TierRow>) => setTiers((rows) => rows.map((row, i) => (i === index ? { ...row, ...patch } : row)));

  return (
    <form onSubmit={(e) => submit(e, true)} noValidate className="flex flex-col gap-6">
      {formError && <Alert tone="danger" title="This listing was not saved">{formError}</Alert>}

      <Card className="flex flex-col gap-4">
        <h2 className="text-h4">1. What do you sell?</h2>
        <div className="grid gap-4 md:grid-cols-2">
          <Select
            required
            label="Category"
            placeholder={categories.length ? 'Choose a category' : 'Loading categories…'}
            options={categories.map((c) => ({ value: c.slug, label: c.name }))}
            value={categorySlug || undefined}
            onValueChange={changeCategory}
            error={err('categorySlug')}
            hint="The details below change to match what you choose."
          />
          <Select
            label="Sub-category"
            placeholder={category ? 'Choose a sub-category' : 'Choose a category first'}
            options={(category?.subcategories ?? []).map((s) => ({ value: s.slug, label: s.name }))}
            value={subcategorySlug || undefined}
            onValueChange={setSubcategorySlug}
            disabled={!category}
          />
        </div>
      </Card>

      {productType && (
        <>
          <Card className="flex flex-col gap-4">
            <h2 className="text-h4">2. Product details</h2>
            <div className="grid gap-4 md:grid-cols-2">
              <Input required label="Listing title" value={title} onChange={(e) => setTitle(e.target.value)} error={err('title')} placeholder="e.g. Himalayan pink salt, fine grade" maxLength={120} />
              <Select required label="Country of origin" options={COUNTRIES.map(([name]) => name)} value={originCountry || undefined} onValueChange={setOriginCountry} error={err('originCountry')} placeholder="Choose a country" />
              <Input label="HS code" value={hsCode} onChange={(e) => setHsCode(e.target.value)} error={err('hsCode')} hint="Customs tariff code, e.g. 2501.00" inputMode="decimal" />
            </div>
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3" key={productType.key}>
              {productType.fields.map((field) => {
                const key = `attributes.${field.key}`;
                if (field.kind === 'boolean') {
                  return <div key={field.key} className="flex items-end pb-2"><Switch label={field.label} checked={attrs[field.key] === true} onChange={(e) => setAttr(field.key, e.target.checked)} /></div>;
                }
                if (field.kind === 'select') {
                  return <Select key={field.key} required={field.required} label={field.label} options={[...(field.options ?? [])]} value={typeof attrs[field.key] === 'string' && attrs[field.key] !== '' ? (attrs[field.key] as string) : undefined} onValueChange={(v) => setAttr(field.key, v)} error={err(key)} placeholder="Select" />;
                }
                return (
                  <Input
                    key={field.key}
                    required={field.required}
                    label={field.unit ? `${field.label} (${field.unit})` : field.label}
                    type={field.kind === 'number' ? 'number' : 'text'}
                    step="any"
                    min={field.min}
                    max={field.max}
                    placeholder={field.placeholder}
                    value={String(attrs[field.key] ?? '')}
                    onChange={(e) => setAttr(field.key, e.target.value)}
                    error={err(key)}
                  />
                );
              })}
            </div>
          </Card>

          <Card className="flex flex-col gap-4">
            <h2 className="text-h4">3. Description</h2>
            <RichTextEditor label="Describe the product" value={descriptionHtml} onChange={setDescriptionHtml} error={err('descriptionHtml')} hint="Use headings, lists and bold text. Buyers see this on the product page." />
          </Card>

          <Card className="flex flex-col gap-4">
            <h2 className="text-h4">4. Price and minimum order</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Select required label="Currency" options={options.currencies} value={currency} onValueChange={setCurrency} />
              <Select required label="Price per" options={options.units} value={unit} onValueChange={setUnit} />
              <Input required label="Minimum order" type="number" min={0} step="any" value={moq} onChange={(e) => setMoq(e.target.value)} error={err('moq')} />
              <Select required label="Minimum order unit" options={options.units} value={moqUnit} onValueChange={setMoqUnit} />
            </div>
            <div className="flex flex-col gap-3">
              <div>
                <strong>Price tiers</strong>
                <p className="text-sm text-grey-600">Lower the price as the quantity grows. The first tier is the price shown on the catalog.</p>
              </div>
              {tiers.map((tier, index) => (
                <div key={index} className="grid items-end gap-3 sm:grid-cols-[1fr_1fr_1fr_auto]">
                  <Input required label={index === 0 ? 'From quantity' : undefined} aria-label={`Tier ${index + 1} from quantity`} type="number" min={0} step="any" value={tier.minQty} onChange={(e) => updateTier(index, { minQty: e.target.value })} error={err(`priceTiers.${index}.minQty`)} placeholder="From" />
                  <Input label={index === 0 ? 'Up to (optional)' : undefined} aria-label={`Tier ${index + 1} up to quantity`} type="number" min={0} step="any" value={tier.maxQty} onChange={(e) => updateTier(index, { maxQty: e.target.value })} error={err(`priceTiers.${index}.maxQty`)} placeholder="No limit" />
                  <Input required label={index === 0 ? `Price per ${unit}` : undefined} aria-label={`Tier ${index + 1} price`} type="number" min={0} step="any" value={tier.unitPrice} onChange={(e) => updateTier(index, { unitPrice: e.target.value })} error={err(`priceTiers.${index}.unitPrice`)} placeholder="Price" />
                  <Button variant="ghost" aria-label={`Remove tier ${index + 1}`} disabled={tiers.length === 1} onClick={() => setTiers((rows) => rows.filter((_, i) => i !== index))}>Remove</Button>
                </div>
              ))}
              {err('priceTiers') && <span className="sa-error" role="alert">{err('priceTiers')}</span>}
              <div><Button variant="secondary" size="sm" disabled={tiers.length >= 5} onClick={() => setTiers((rows) => [...rows, { minQty: '', maxQty: '', unitPrice: '' }])}>Add a price tier</Button></div>
            </div>
          </Card>

          <Card className="flex flex-col gap-4">
            <h2 className="text-h4">5. Shipping, payment and quality</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              <Select required label="Incoterm" options={options.incoterms} value={incoterm} onValueChange={setIncoterm} />
              <Input label="Named port or place" value={incotermPlace} onChange={(e) => setIncotermPlace(e.target.value)} placeholder="e.g. Karachi" error={err('incotermPlace')} />
              <Input required label="Shortest lead time (days)" type="number" min={0} value={leadMin} onChange={(e) => setLeadMin(e.target.value)} error={err('leadTimeMinDays')} />
              <Input required label="Longest lead time (days)" type="number" min={0} value={leadMax} onChange={(e) => setLeadMax(e.target.value)} error={err('leadTimeMaxDays')} />
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <Input label="Packing" value={packing} onChange={(e) => setPacking(e.target.value)} placeholder="e.g. 25 kg PP bags, 26 MT per container" error={err('packing')} />
              <Input label="Payment terms" value={paymentTerms} onChange={(e) => setPaymentTerms(e.target.value)} placeholder="e.g. LC at sight, 30% advance" error={err('paymentTerms')} />
              <Input label="Certifications" value={certifications} onChange={(e) => setCertifications(e.target.value)} hint="Separate with commas, e.g. ISO 22000, Halal" error={err('certifications')} />
              <div className="flex items-end pb-2"><Switch label="Samples available" checked={sampleAvailable} onChange={(e) => setSampleAvailable(e.target.checked)} /></div>
            </div>
          </Card>

          {needsStore && (
            <Card className="flex flex-col gap-4">
              <div>
                <h2 className="text-h4">6. Your store</h2>
                <p className="text-sm text-grey-600">This is your first listing, so tell buyers who is selling. You can reuse it for every listing after this.</p>
              </div>
              <div className="grid gap-4 md:grid-cols-2">
                <Input required label="Company or store name" value={store.name} onChange={(e) => setStore({ ...store, name: e.target.value })} error={err('seller.name')} />
                <Select required label="Supplier type" options={[...SUPPLIER_KINDS]} value={store.supplierType} onValueChange={(v) => setStore({ ...store, supplierType: v })} />
                <Select required label="Country" options={COUNTRIES.map(([name]) => name)} value={store.country || undefined} onValueChange={(v) => setStore({ ...store, country: v })} error={err('seller.countryCode') ?? err('seller.countryName')} placeholder="Choose a country" />
                <Input required label="City" value={store.city} onChange={(e) => setStore({ ...store, city: e.target.value })} error={err('seller.city')} />
                <Input label="Region or province" value={store.region} onChange={(e) => setStore({ ...store, region: e.target.value })} error={err('seller.region')} />
              </div>
              <Textarea label="About your business" rows={3} value={store.about} onChange={(e) => setStore({ ...store, about: e.target.value })} maxLength={1000} error={err('seller.about')} />
            </Card>
          )}

          <div className="flex flex-wrap gap-3">
            <Button type="submit" loading={busy === 'publish'} disabled={busy !== null}>
              {mode === 'create' ? 'Publish listing' : wasPublished ? 'Save changes' : 'Save and publish'}
            </Button>
            {(mode === 'create' || !wasPublished) && (
              <Button variant="secondary" loading={busy === 'draft'} disabled={busy !== null} onClick={() => submit(null, false)}>
                Save as draft
              </Button>
            )}
          </div>
        </>
      )}
    </form>
  );
}
