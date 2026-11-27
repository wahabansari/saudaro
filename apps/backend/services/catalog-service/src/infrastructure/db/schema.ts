import { sql } from 'drizzle-orm';
import {
  boolean,
  char,
  check,
  index,
  integer,
  jsonb,
  numeric,
  pgSchema,
  primaryKey,
  smallint,
  text,
  timestamp,
  unique,
  uuid,
} from 'drizzle-orm/pg-core';

/**
 * The `catalog` schema — owned EXCLUSIVELY by this service. It holds the public marketplace content that the
 * website renders: header navigation, product categories, exporters, products with their quantity price tiers,
 * trade documents and buyer reviews. Everything here is public read data (no tenant rows), so there is no
 * row-level security; the runtime role only ever SELECTs, and the seed and migrations run as the migrator.
 */
export const catalogDb = pgSchema('catalog');

// ---- Navigation (the header menus) ----

export const navMenus = catalogDb.table(
  'nav_menus',
  {
    key: text().primaryKey(),
    label: text().notNull(),
    /** Headers the menu appears in: public (marketing site) and/or app (signed-in workspace). */
    surfaces: text().array().notNull().default(sql`ARRAY['public']::text[]`),
    position: smallint().notNull(),
  },
  (t) => [check('nav_menus_surfaces_check', sql`${t.surfaces} <@ ARRAY['public','app']::text[] and cardinality(${t.surfaces}) > 0`)],
);

export const navColumns = catalogDb.table(
  'nav_columns',
  {
    id: uuid().primaryKey().defaultRandom(),
    menuKey: text()
      .notNull()
      .references(() => navMenus.key, { onDelete: 'cascade' }),
    title: text().notNull(),
    tone: text().notNull().default('default'),
    position: smallint().notNull(),
  },
  (t) => [
    check('nav_columns_tone_check', sql`${t.tone} in ('default','grey')`),
    unique('uq_nav_columns_menu_position').on(t.menuKey, t.position),
  ],
);

export const navItems = catalogDb.table(
  'nav_items',
  {
    id: uuid().primaryKey().defaultRandom(),
    columnId: uuid()
      .notNull()
      .references(() => navColumns.id, { onDelete: 'cascade' }),
    title: text().notNull(),
    description: text().notNull(),
    href: text().notNull(),
    position: smallint().notNull(),
  },
  (t) => [unique('uq_nav_items_column_position').on(t.columnId, t.position)],
);

// ---- Categories ----

export const categories = catalogDb.table('categories', {
  id: uuid().primaryKey().defaultRandom(),
  slug: text().notNull().unique(),
  name: text().notNull(),
  /** Name of an icon in the web app's icon set. */
  icon: text().notNull(),
  position: smallint().notNull(),
});

export const subcategories = catalogDb.table(
  'subcategories',
  {
    id: uuid().primaryKey().defaultRandom(),
    categoryId: uuid()
      .notNull()
      .references(() => categories.id, { onDelete: 'cascade' }),
    slug: text().notNull(),
    name: text().notNull(),
    position: smallint().notNull(),
  },
  (t) => [unique('uq_subcategories_category_slug').on(t.categoryId, t.slug)],
);

// ---- Trade reference data ----

export const incoterms = catalogDb.table('incoterms', {
  code: char({ length: 3 }).primaryKey(),
  name: text().notNull(),
  position: smallint().notNull(),
});

// ---- Exporters, products ----

export const exporters = catalogDb.table(
  'exporters',
  {
    id: uuid().primaryKey().defaultRandom(),
    slug: text().notNull().unique(),
    name: text().notNull(),
    city: text().notNull(),
    countryCode: char({ length: 2 }).notNull(),
    countryName: text().notNull(),
    supplierType: text().notNull(),
    yearsInBusiness: integer().notNull(),
    memberSince: integer().notNull(),
    /** 0 = not yet verified (pending review), 1–4 = completed verification levels. */
    verifiedLevels: smallint().notNull().default(0),
    rating: numeric({ precision: 2, scale: 1 }).notNull(),
    responseHours: integer().notNull(),
    completedDeals: integer().notNull().default(0),
    about: text().notNull().default(''),
    /** Province or territory the exporter is registered in; the directory filters by it. */
    region: text().notNull().default(''),
    /** Product focus tags shown on the directory card, e.g. Rice & Grains, Spices. */
    focus: text().array().notNull().default(sql`ARRAY[]::text[]`),
    /** Certification labels shown on the exporter and its product pages, e.g. ISO 22000, Halal. */
    certifications: text().array().notNull().default(sql`ARRAY[]::text[]`),
  },
  (t) => [
    check('exporters_supplier_type_check', sql`${t.supplierType} in ('Manufacturer','Trading company','Group / multi-factory')`),
    check('exporters_verified_levels_check', sql`${t.verifiedLevels} between 0 and 4`),
    check('exporters_country_code_check', sql`${t.countryCode} ~ '^[A-Z]{2}$'`),
  ],
);

export const products = catalogDb.table(
  'products',
  {
    id: uuid().primaryKey().defaultRandom(),
    slug: text().notNull().unique(),
    title: text().notNull(),
    description: text().notNull().default(''),
    categoryId: uuid()
      .notNull()
      .references(() => categories.id),
    subcategoryId: uuid().references(() => subcategories.id),
    exporterId: uuid()
      .notNull()
      .references(() => exporters.id),
    hsCode: text().notNull(),
    /** Visual treatment of the product card's media area; null = neutral. */
    kind: text(),
    currency: char({ length: 3 }).notNull().default('USD'),
    /** Pricing unit of the price tiers, e.g. MT, m, box, pc. */
    unit: text().notNull(),
    moq: numeric({ precision: 14, scale: 2 }).notNull(),
    moqUnit: text().notNull(),
    incoterm: char({ length: 3 })
      .notNull()
      .references(() => incoterms.code),
    incotermPlace: text().notNull().default(''),
    leadTimeMinDays: integer().notNull(),
    leadTimeMaxDays: integer().notNull(),
    packing: text().notNull().default(''),
    /** Technical specification rows: [{ label, value }] in display order. */
    specifications: jsonb().notNull().default(sql`'[]'::jsonb`),
    paymentTerms: text().notNull().default(''),
    sampleAvailable: boolean().notNull().default(false),
    status: text().notNull().default('active'),
    position: integer().notNull().default(0),
    createdAt: timestamp({ withTimezone: true }).notNull().defaultNow(),
  },
  (t) => [
    check('products_status_check', sql`${t.status} in ('active','draft')`),
    check('products_kind_check', sql`${t.kind} is null or ${t.kind} in ('rice','spice','salt')`),
    check('products_lead_time_check', sql`${t.leadTimeMinDays} <= ${t.leadTimeMaxDays}`),
    index('ix_products_category').on(t.categoryId),
    index('ix_products_exporter').on(t.exporterId),
  ],
);

/** Quantity-based pricing: the unit price that applies from `min_qty` up to `max_qty` (null = no upper bound). */
export const priceTiers = catalogDb.table(
  'price_tiers',
  {
    productId: uuid()
      .notNull()
      .references(() => products.id, { onDelete: 'cascade' }),
    minQty: numeric({ precision: 14, scale: 2 }).notNull(),
    maxQty: numeric({ precision: 14, scale: 2 }),
    unitPrice: numeric({ precision: 14, scale: 2 }).notNull(),
  },
  (t) => [
    primaryKey({ columns: [t.productId, t.minQty] }),
    check('price_tiers_range_check', sql`${t.maxQty} is null or ${t.maxQty} >= ${t.minQty}`),
    check('price_tiers_price_check', sql`${t.unitPrice} >= 0`),
  ],
);

export const documents = catalogDb.table(
  'documents',
  {
    id: uuid().primaryKey().defaultRandom(),
    exporterId: uuid()
      .notNull()
      .references(() => exporters.id, { onDelete: 'cascade' }),
    /** Null = a company-level document (e.g. an ISO certificate); set = attached to one product. */
    productId: uuid().references(() => products.id, { onDelete: 'cascade' }),
    name: text().notNull(),
    kind: text().notNull(),
    sizeLabel: text().notNull(),
    status: text().notNull(),
    note: text(),
    position: smallint().notNull().default(0),
  },
  (t) => [
    check('documents_status_check', sql`${t.status} in ('valid','expired','pending')`),
    index('ix_documents_exporter').on(t.exporterId),
    index('ix_documents_product').on(t.productId),
  ],
);

export const reviews = catalogDb.table(
  'reviews',
  {
    id: uuid().primaryKey().defaultRandom(),
    exporterId: uuid()
      .notNull()
      .references(() => exporters.id, { onDelete: 'cascade' }),
    buyerType: text().notNull(),
    buyerCountry: text().notNull(),
    rating: smallint().notNull(),
    body: text().notNull(),
    position: smallint().notNull().default(0),
  },
  (t) => [
    check('reviews_rating_check', sql`${t.rating} between 1 and 5`),
    index('ix_reviews_exporter').on(t.exporterId),
  ],
);
