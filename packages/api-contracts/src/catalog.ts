import { z } from 'zod';

/**
 * Catalog contract (gateway ⇄ catalog-service). The service answers with exactly these shapes and the
 * gateway validates them before exposing them through GraphQL. All of it is public marketplace content.
 */

export const SUPPLIER_TYPES = ['Manufacturer', 'Trading company', 'Group / multi-factory'] as const;
export const PRODUCT_SORTS = ['relevance', 'price-asc', 'price-desc', 'moq-asc'] as const;
export const DEFAULT_PAGE_SIZE = 24;
export const MAX_PAGE_SIZE = 48;

// ---- Navigation and categories ----

export const subcategorySchema = z.object({ slug: z.string(), name: z.string() });
export const categorySchema = z.object({
  slug: z.string(),
  name: z.string(),
  icon: z.string(),
  productCount: z.number().int().min(0),
  subcategories: z.array(subcategorySchema),
});
export type Category = z.infer<typeof categorySchema>;

export const navItemSchema = z.object({ title: z.string(), description: z.string(), href: z.string() });
export const navColumnSchema = z.object({
  title: z.string(),
  tone: z.enum(['default', 'grey']),
  items: z.array(navItemSchema),
});
export const navMenuSchema = z.object({
  key: z.string(),
  label: z.string(),
  /** Headers the menu appears in: the public site and/or the signed-in app. */
  surfaces: z.array(z.enum(['public', 'app'])),
  columns: z.array(navColumnSchema),
});
export const navigationSchema = z.object({
  menus: z.array(navMenuSchema),
  categories: z.array(categorySchema),
});
export type Navigation = z.infer<typeof navigationSchema>;

// ---- Filters ----

export const incotermFacetSchema = z.object({
  code: z.string(),
  name: z.string(),
  productCount: z.number().int().min(0),
});
export const supplierTypeFacetSchema = z.object({
  value: z.enum(SUPPLIER_TYPES),
  productCount: z.number().int().min(0),
});
export const catalogFiltersSchema = z.object({
  totalProducts: z.number().int().min(0),
  categories: z.array(categorySchema),
  incoterms: z.array(incotermFacetSchema),
  supplierTypes: z.array(supplierTypeFacetSchema),
});
export type CatalogFilters = z.infer<typeof catalogFiltersSchema>;

/** Query-string form of the product filter (GET /v1/products). Lists are comma-separated. */
const csv = z
  .string()
  .max(500)
  .transform((value) =>
    value
      .split(',')
      .map((part) => part.trim())
      .filter(Boolean)
      .slice(0, 30),
  );
const flag = z
  .enum(['true', 'false'])
  .transform((value) => value === 'true')
  .default(false);
const amount = z.coerce.number().min(0).max(1e9);

export const productFilterQuery = z.object({
  search: z.string().trim().max(100).optional(),
  category: csv.optional(),
  subcategory: csv.optional(),
  incoterm: z.string().regex(/^[A-Z]{3}$/).optional(),
  verifiedOnly: flag,
  sampleOnly: flag,
  documentsOnly: flag,
  priceMin: amount.optional(),
  priceMax: amount.optional(),
  moqMin: amount.optional(),
  moqMax: amount.optional(),
  supplierType: csv.optional(),
  sort: z.enum(PRODUCT_SORTS).default('relevance'),
  minYears: z.coerce.number().int().min(0).max(100).default(0),
  limit: z.coerce.number().int().min(1).max(MAX_PAGE_SIZE).default(DEFAULT_PAGE_SIZE),
  offset: z.coerce.number().int().min(0).max(100_000).default(0),
});
export type ProductFilterQuery = z.infer<typeof productFilterQuery>;

// ---- Products ----

export const productCardSchema = z.object({
  slug: z.string(),
  title: z.string(),
  supplierName: z.string(),
  supplierSlug: z.string(),
  location: z.string(),
  categorySlug: z.string(),
  categoryName: z.string(),
  kind: z.enum(['rice', 'spice', 'salt']).nullable(),
  /** Completed verification levels (1–4); null while the exporter is pending review. */
  verifiedLevels: z.number().int().min(1).max(4).nullable(),
  price: z.number(),
  currency: z.string(),
  unit: z.string(),
  moq: z.number(),
  moqUnit: z.string(),
  incoterm: z.string(),
  documentsCount: z.number().int().min(0),
  sampleAvailable: z.boolean(),
});
export type ProductCard = z.infer<typeof productCardSchema>;

export const productPageSchema = z.object({
  items: z.array(productCardSchema),
  total: z.number().int().min(0),
});
export type ProductPage = z.infer<typeof productPageSchema>;

export const priceTierSchema = z.object({
  minQty: z.number(),
  maxQty: z.number().nullable(),
  unitPrice: z.number(),
});
export const documentSchema = z.object({
  name: z.string(),
  kind: z.string(),
  sizeLabel: z.string(),
  status: z.enum(['valid', 'expired', 'pending']),
  note: z.string().nullable(),
});
export const reviewSchema = z.object({
  buyerType: z.string(),
  buyerCountry: z.string(),
  rating: z.number().int().min(1).max(5),
  body: z.string(),
});

export const exporterSummarySchema = z.object({
  slug: z.string(),
  name: z.string(),
  city: z.string(),
  countryName: z.string(),
  supplierType: z.enum(SUPPLIER_TYPES),
  yearsInBusiness: z.number().int(),
  memberSince: z.number().int(),
  verifiedLevels: z.number().int().min(1).max(4).nullable(),
  rating: z.number(),
  reviewCount: z.number().int().min(0),
  responseHours: z.number().int(),
  completedDeals: z.number().int(),
  productCount: z.number().int().min(0),
});
export type ExporterSummary = z.infer<typeof exporterSummarySchema>;

export const EXPORTER_SORTS = ['best', 'top-rated', 'fastest', 'newest'] as const;

/** Query-string form of the exporter directory filter (GET /v1/exporters). */
export const exporterFilterQuery = z.object({
  search: z.string().trim().max(100).optional(),
  region: z.string().trim().max(60).optional(),
  sort: z.enum(EXPORTER_SORTS).default('best'),
  limit: z.coerce.number().int().min(1).max(MAX_PAGE_SIZE).default(DEFAULT_PAGE_SIZE),
  offset: z.coerce.number().int().min(0).max(100_000).default(0),
});
export type ExporterFilterQuery = z.infer<typeof exporterFilterQuery>;

export const exporterCardSchema = exporterSummarySchema.extend({
  region: z.string(),
  focus: z.array(z.string()),
  certifications: z.array(z.string()),
});
export type ExporterCard = z.infer<typeof exporterCardSchema>;

export const exporterPageSchema = z.object({
  items: z.array(exporterCardSchema),
  total: z.number().int().min(0),
  /** Exporters with at least one completed verification level (all regions). */
  verifiedTotal: z.number().int().min(0),
  regions: z.array(z.object({ name: z.string(), exporterCount: z.number().int().min(0) })),
});
export type ExporterPage = z.infer<typeof exporterPageSchema>;

export const productDetailSchema = productCardSchema.extend({
  description: z.string(),
  hsCode: z.string(),
  incotermPlace: z.string(),
  leadTimeMinDays: z.number().int(),
  leadTimeMaxDays: z.number().int(),
  packing: z.string(),
  paymentTerms: z.string(),
  specifications: z.array(z.object({ label: z.string(), value: z.string() })),
  certifications: z.array(z.string()),
  subcategoryName: z.string().nullable(),
  priceTiers: z.array(priceTierSchema),
  documents: z.array(documentSchema),
  exporter: exporterSummarySchema,
  reviews: z.array(reviewSchema),
  reviewCount: z.number().int().min(0),
  related: z.array(productCardSchema),
});
export type ProductDetail = z.infer<typeof productDetailSchema>;

export const exporterProfileSchema = exporterSummarySchema.extend({
  about: z.string(),
  region: z.string(),
  focus: z.array(z.string()),
  countryCode: z.string(),
  certifications: z.array(z.string()),
  products: z.array(productCardSchema),
  documents: z.array(documentSchema),
  reviews: z.array(reviewSchema),
});
export type ExporterProfile = z.infer<typeof exporterProfileSchema>;
