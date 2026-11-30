import { z } from 'zod';

/**
 * What a seller can list, and which fields each kind of product needs. The listing form renders these definitions
 * and the catalog service validates against the same ones, so a pink-salt listing asks for grade and particle size
 * while a rice listing asks for variety and broken percentage.
 */

export type FieldKind = 'text' | 'number' | 'select' | 'boolean';

export interface FieldDef {
  key: string;
  label: string;
  kind: FieldKind;
  options?: readonly string[];
  /** Shown after a number (e.g. %, mm). */
  unit?: string;
  required?: boolean;
  placeholder?: string;
  min?: number;
  max?: number;
}

export interface ProductTypeDef {
  key: string;
  label: string;
  /** Category slugs that use this type. */
  categories: readonly string[];
  fields: readonly FieldDef[];
}

const yesNo = { kind: 'boolean' } as const;

export const PRODUCT_TYPES: readonly ProductTypeDef[] = [
  {
    key: 'rice-grains',
    label: 'Rice and grains',
    categories: ['rice-and-grains'],
    fields: [
      { key: 'variety', label: 'Variety', kind: 'select', required: true, options: ['Basmati 1121', 'Basmati 386', 'Super Kernel Basmati', 'IRRI-6', 'IRRI-9', 'Sella', 'Brown rice', 'Wheat', 'Maize', 'Other'] },
      { key: 'processing', label: 'Processing', kind: 'select', required: true, options: ['Raw', 'Steam', 'Sella (parboiled)', 'Brown (unpolished)'] },
      { key: 'grainLength', label: 'Average grain length', kind: 'number', unit: 'mm', min: 1, max: 15 },
      { key: 'broken', label: 'Broken grains', kind: 'number', unit: '%', min: 0, max: 100 },
      { key: 'moisture', label: 'Moisture (max)', kind: 'number', unit: '%', min: 0, max: 30 },
      { key: 'cropYear', label: 'Crop year', kind: 'number', min: 2000, max: 2100 },
      { key: 'organic', label: 'Organic certified', ...yesNo },
    ],
  },
  {
    key: 'spices-herbs',
    label: 'Spices and herbs',
    categories: ['spices-and-herbs'],
    fields: [
      { key: 'spice', label: 'Spice', kind: 'select', required: true, options: ['Red chilli', 'Cumin', 'Turmeric', 'Coriander', 'Black pepper', 'Cardamom', 'Cloves', 'Other'] },
      { key: 'form', label: 'Form', kind: 'select', required: true, options: ['Whole', 'Crushed', 'Ground'] },
      { key: 'grade', label: 'Grade', kind: 'text', placeholder: 'e.g. Export quality' },
      { key: 'purity', label: 'Purity', kind: 'number', unit: '%', min: 0, max: 100 },
      { key: 'moisture', label: 'Moisture (max)', kind: 'number', unit: '%', min: 0, max: 30 },
      { key: 'pungency', label: 'Pungency', kind: 'number', unit: 'SHU', min: 0, max: 3000000 },
      { key: 'sterilised', label: 'Steam sterilised', ...yesNo },
    ],
  },
  {
    key: 'salt-minerals',
    label: 'Salt and minerals',
    categories: ['metals-and-minerals'],
    fields: [
      { key: 'mineral', label: 'Product', kind: 'select', required: true, options: ['Pink Himalayan salt', 'Rock salt', 'Black salt', 'Gypsum', 'Marble', 'Granite', 'Other'] },
      { key: 'usage', label: 'Grade', kind: 'select', required: true, options: ['Food grade', 'Bath and spa', 'Industrial', 'Decorative and lamps', 'Animal feed'] },
      { key: 'particleSize', label: 'Particle size', kind: 'select', required: true, options: ['Fine (0.5 to 1 mm)', 'Medium (1 to 2 mm)', 'Coarse (2 to 5 mm)', 'Lumps', 'Blocks'] },
      { key: 'nacl', label: 'NaCl content', kind: 'number', unit: '%', min: 0, max: 100 },
      { key: 'moisture', label: 'Moisture (max)', kind: 'number', unit: '%', min: 0, max: 30 },
      { key: 'colour', label: 'Colour', kind: 'text', placeholder: 'e.g. Natural pink' },
      { key: 'source', label: 'Mine or source', kind: 'text', placeholder: 'e.g. Khewra' },
      { key: 'iodised', label: 'Iodised', ...yesNo },
    ],
  },
  {
    key: 'textiles',
    label: 'Textiles and apparel',
    categories: ['textiles-and-apparel'],
    fields: [
      { key: 'fabric', label: 'Fabric or item', kind: 'text', required: true, placeholder: 'e.g. Denim, poplin, polo shirt' },
      { key: 'composition', label: 'Composition', kind: 'text', required: true, placeholder: 'e.g. 100% cotton' },
      { key: 'weight', label: 'Weight', kind: 'number', unit: 'GSM', min: 10, max: 1500 },
      { key: 'width', label: 'Width', kind: 'number', unit: 'inch', min: 1, max: 200 },
      { key: 'weave', label: 'Weave or knit', kind: 'text' },
      { key: 'finish', label: 'Finish', kind: 'text' },
      { key: 'certified', label: 'OEKO-TEX or GOTS certified', ...yesNo },
    ],
  },
  {
    key: 'leather-footwear',
    label: 'Leather and footwear',
    categories: ['leather-and-footwear'],
    fields: [
      { key: 'material', label: 'Material', kind: 'text', required: true, placeholder: 'e.g. Full-grain cowhide' },
      { key: 'thickness', label: 'Thickness', kind: 'number', unit: 'mm', min: 0.1, max: 20 },
      { key: 'finish', label: 'Finish', kind: 'text' },
      { key: 'tannage', label: 'Tannage', kind: 'select', options: ['Chrome', 'Vegetable', 'Synthetic', 'Other'] },
      { key: 'audited', label: 'LWG audited', ...yesNo },
    ],
  },
  {
    key: 'medical',
    label: 'Pharma and medical supplies',
    categories: ['pharma-and-medical-supplies'],
    fields: [
      { key: 'productClass', label: 'Product', kind: 'text', required: true, placeholder: 'e.g. Nitrile examination gloves' },
      { key: 'standard', label: 'Standard or approval', kind: 'text', placeholder: 'e.g. CE, ISO 13485' },
      { key: 'sterile', label: 'Sterile', ...yesNo },
      { key: 'shelfLife', label: 'Shelf life', kind: 'number', unit: 'months', min: 1, max: 120 },
      { key: 'storage', label: 'Storage', kind: 'text' },
    ],
  },
  {
    key: 'construction',
    label: 'Construction materials',
    categories: ['construction-materials'],
    fields: [
      { key: 'material', label: 'Material', kind: 'text', required: true, placeholder: 'e.g. Porcelain tiles, OPC cement' },
      { key: 'grade', label: 'Grade or class', kind: 'text' },
      { key: 'standard', label: 'Standard', kind: 'text', placeholder: 'e.g. ASTM C150' },
      { key: 'dimensions', label: 'Dimensions', kind: 'text' },
    ],
  },
  {
    key: 'fresh-produce',
    label: 'Agriculture and fresh produce',
    categories: ['agriculture-and-fresh-produce'],
    fields: [
      { key: 'produce', label: 'Produce', kind: 'text', required: true, placeholder: 'e.g. Mangoes, citrus' },
      { key: 'variety', label: 'Variety', kind: 'text' },
      { key: 'grade', label: 'Grade', kind: 'text' },
      { key: 'size', label: 'Size', kind: 'text' },
      { key: 'shelfLife', label: 'Shelf life', kind: 'number', unit: 'days', min: 1, max: 730 },
      { key: 'organic', label: 'Organic certified', ...yesNo },
    ],
  },
  {
    key: 'general',
    label: 'Other products',
    categories: [],
    fields: [
      { key: 'material', label: 'Material or type', kind: 'text', required: true },
      { key: 'brand', label: 'Brand or model', kind: 'text' },
      { key: 'specification', label: 'Key specification', kind: 'text' },
    ],
  },
];

/** The type that applies to a category; anything not listed uses the general type. */
export const productTypeForCategory = (categorySlug: string): ProductTypeDef =>
  PRODUCT_TYPES.find((type) => type.categories.includes(categorySlug)) ?? PRODUCT_TYPES[PRODUCT_TYPES.length - 1]!;

export type AttributeValue = string | number | boolean;
export type Attributes = Record<string, AttributeValue>;

/** Checks the attributes against the type and returns only known, correctly typed values (or the problems). */
export function validateAttributes(type: ProductTypeDef, input: Record<string, unknown>): { attributes: Attributes; errors: Record<string, string> } {
  const attributes: Attributes = {};
  const errors: Record<string, string> = {};
  for (const field of type.fields) {
    const raw = input[field.key];
    const empty = raw === undefined || raw === null || raw === '';
    if (empty) {
      if (field.required) errors[field.key] = `${field.label} is required.`;
      continue;
    }
    if (field.kind === 'number') {
      const value = typeof raw === 'number' ? raw : Number(raw);
      if (!Number.isFinite(value)) errors[field.key] = `${field.label} must be a number.`;
      else if (field.min !== undefined && value < field.min) errors[field.key] = `${field.label} must be at least ${field.min}.`;
      else if (field.max !== undefined && value > field.max) errors[field.key] = `${field.label} must be at most ${field.max}.`;
      else attributes[field.key] = value;
    } else if (field.kind === 'boolean') {
      attributes[field.key] = raw === true || raw === 'true';
    } else {
      const value = String(raw).trim();
      if (value.length > 200) errors[field.key] = `${field.label} must be 200 characters or fewer.`;
      else if (field.kind === 'select' && !field.options?.includes(value)) errors[field.key] = `Choose a valid ${field.label.toLowerCase()}.`;
      else attributes[field.key] = value;
    }
  }
  return { attributes, errors };
}

/** The specification rows shown on the product page, in field order. */
export function specificationRows(type: ProductTypeDef, attributes: Attributes): { label: string; value: string }[] {
  return type.fields.flatMap((field) => {
    const value = attributes[field.key];
    if (value === undefined) return [];
    if (field.kind === 'boolean') return value === true ? [{ label: field.label, value: 'Yes' }] : [];
    return [{ label: field.label, value: field.unit ? `${value} ${field.unit}` : String(value) }];
  });
}

export const LISTING_UNITS = ['MT', 'kg', 'pcs', 'm', 'sqm', 'sqft', 'box', 'set', 'pair', 'carton', 'container'] as const;
export const LISTING_CURRENCIES = ['USD', 'EUR', 'GBP', 'AED', 'SAR', 'PKR'] as const;
export const LISTING_INCOTERMS = ['EXW', 'FCA', 'FAS', 'FOB', 'CFR', 'CIF', 'CPT', 'CIP', 'DAP', 'DPU', 'DDP'] as const;
export const SUPPLIER_KINDS = ['Manufacturer', 'Trading company', 'Group / multi-factory'] as const;

const money = z.number().positive().max(1e9);
const qty = z.number().positive().max(1e9);

export const priceTierInput = z.object({ minQty: qty, maxQty: qty.nullable(), unitPrice: money });

export const sellerInput = z.object({
  name: z.string().trim().min(2).max(120),
  city: z.string().trim().min(2).max(80),
  countryName: z.string().trim().min(2).max(80),
  countryCode: z.string().regex(/^[A-Z]{2}$/),
  region: z.string().trim().max(80).default(''),
  supplierType: z.enum(SUPPLIER_KINDS),
  about: z.string().trim().max(1000).default(''),
});
export type SellerInput = z.infer<typeof sellerInput>;

export const productInput = z
  .object({
    title: z.string().trim().min(3).max(120),
    categorySlug: z.string().regex(/^[a-z0-9-]{1,80}$/),
    subcategorySlug: z.string().regex(/^[a-z0-9-]{1,80}$/).nullable().default(null),
    /** Rich-text description as HTML; the service sanitises it before storing. */
    descriptionHtml: z.string().max(20_000).default(''),
    hsCode: z.string().trim().regex(/^(\d{4}(\.\d{2}){0,2})?$/, 'Use an HS code such as 1006.30').default(''),
    originCountry: z.string().trim().min(2).max(80),
    unit: z.enum(LISTING_UNITS),
    currency: z.enum(LISTING_CURRENCIES),
    moq: qty,
    moqUnit: z.enum(LISTING_UNITS),
    incoterm: z.enum(LISTING_INCOTERMS),
    incotermPlace: z.string().trim().max(120).default(''),
    leadTimeMinDays: z.number().int().min(0).max(365),
    leadTimeMaxDays: z.number().int().min(0).max(365),
    packing: z.string().trim().max(200).default(''),
    paymentTerms: z.string().trim().max(500).default(''),
    sampleAvailable: z.boolean().default(false),
    certifications: z.array(z.string().trim().min(1).max(40)).max(10).default([]),
    priceTiers: z.array(priceTierInput).min(1).max(5),
    attributes: z.record(z.string(), z.unknown()).default({}),
    status: z.enum(['draft', 'active']).default('active'),
    /** Needed only for the first listing, which creates the seller (store) profile. */
    seller: sellerInput.optional(),
  })
  .refine((v) => v.leadTimeMinDays <= v.leadTimeMaxDays, { message: 'The longest lead time must be at least the shortest.', path: ['leadTimeMaxDays'] })
  .refine(
    (v) => v.priceTiers.every((tier, i, all) => (tier.maxQty === null || tier.maxQty >= tier.minQty) && (i === 0 || tier.minQty > all[i - 1]!.minQty)),
    { message: 'Price tiers must start higher than the previous one and end at or above their start.', path: ['priceTiers'] },
  );
export type ProductInput = z.input<typeof productInput>;
export type ParsedProductInput = z.output<typeof productInput>;

export const MAX_DOCUMENT_BYTES = 10 * 1024 * 1024;
export const DOCUMENT_KINDS = ['Certificate', 'Certificate of origin', 'Phytosanitary certificate', 'Lab report', 'Packing list', 'Commercial invoice', 'Specification sheet', 'Other'] as const;
