import type pg from 'pg';
import type {
  CatalogFilters,
  Category,
  ExporterFilterQuery,
  ExporterPage,
  ExporterProfile,
  ExporterSummary,
  Navigation,
  ProductCard,
  ProductDetail,
  ProductFilterQuery,
  ProductPage,
} from '@saudaro/api-contracts';
import { SUPPLIER_TYPES } from '@saudaro/api-contracts';
import { NotFoundError } from '@saudaro/error-handling';

/** Related products shown on a product page. */
export const RELATED_LIMIT = 4;
/** Reviews returned with a product (all of them are on the exporter profile). */
export const PRODUCT_REVIEW_LIMIT = 6;
/** Upper bound of the products on an exporter profile. */
export const EXPORTER_PRODUCT_LIMIT = 48;

type Row = Record<string, unknown>;
const num = (value: unknown): number => Number(value);
const numOrNull = (value: unknown): number | null => (value === null || value === undefined ? null : Number(value));
const levels = (value: unknown): number | null => (Number(value) > 0 ? Number(value) : null);

// ---- Navigation and categories ----

async function listCategories(pool: pg.Pool): Promise<Category[]> {
  const [cats, subs] = await Promise.all([
    pool.query<Row>(
      `select c.slug, c.name, c.icon, count(p.id) filter (where p.status = 'active')::int as product_count
         from catalog.categories c
         left join catalog.products p on p.category_id = c.id
        group by c.id
        order by c.position`,
    ),
    pool.query<Row>(
      `select c.slug as category_slug, s.slug, s.name
         from catalog.subcategories s
         join catalog.categories c on c.id = s.category_id
        order by c.position, s.position`,
    ),
  ]);
  const byCategory = new Map<string, { slug: string; name: string }[]>();
  for (const row of subs.rows) {
    const key = String(row.category_slug);
    const list = byCategory.get(key) ?? [];
    list.push({ slug: String(row.slug), name: String(row.name) });
    byCategory.set(key, list);
  }
  return cats.rows.map((row) => ({
    slug: String(row.slug),
    name: String(row.name),
    icon: String(row.icon),
    productCount: num(row.product_count),
    subcategories: byCategory.get(String(row.slug)) ?? [],
  }));
}

export async function getNavigation(pool: pg.Pool): Promise<Navigation> {
  const [menus, rows, categories] = await Promise.all([
    pool.query<Row>('select key, label, surfaces from catalog.nav_menus order by position'),
    pool.query<Row>(
      `select c.menu_key, c.position as col_pos, c.title as col_title, c.tone,
              i.title, i.description, i.href
         from catalog.nav_columns c
         left join catalog.nav_items i on i.column_id = c.id
        order by c.menu_key, c.position, i.position`,
    ),
    listCategories(pool),
  ]);
  const byMenu = new Map<string, Navigation['menus'][number]['columns']>();
  for (const row of rows.rows) {
    const columns = byMenu.get(String(row.menu_key)) ?? [];
    let column = columns.find((c) => c.title === row.col_title);
    if (!column) {
      column = { title: String(row.col_title), tone: row.tone === 'grey' ? 'grey' : 'default', items: [] };
      columns.push(column);
    }
    if (row.title !== null) {
      column.items.push({ title: String(row.title), description: String(row.description), href: String(row.href) });
    }
    byMenu.set(String(row.menu_key), columns);
  }
  return {
    menus: menus.rows.map((m) => ({
      key: String(m.key),
      label: String(m.label),
      surfaces: m.surfaces as Navigation['menus'][number]['surfaces'],
      columns: byMenu.get(String(m.key)) ?? [],
    })),
    categories,
  };
}

export async function getCatalogFilters(pool: pg.Pool): Promise<CatalogFilters> {
  const [categories, incoterms, supplierTypes, total] = await Promise.all([
    listCategories(pool),
    pool.query<Row>(
      `select i.code, i.name, count(p.id) filter (where p.status = 'active')::int as product_count
         from catalog.incoterms i
         left join catalog.products p on p.incoterm = i.code
        group by i.code
        order by i.position`,
    ),
    pool.query<Row>(
      `select e.supplier_type, count(p.id)::int as product_count
         from catalog.products p
         join catalog.exporters e on e.id = p.exporter_id
        where p.status = 'active'
        group by e.supplier_type`,
    ),
    pool.query<Row>("select count(*)::int as n from catalog.products where status = 'active'"),
  ]);
  const counts = new Map(supplierTypes.rows.map((r) => [String(r.supplier_type), num(r.product_count)]));
  return {
    totalProducts: num(total.rows[0]?.n ?? 0),
    categories,
    incoterms: incoterms.rows.map((r) => ({
      code: String(r.code),
      name: String(r.name),
      productCount: num(r.product_count),
    })),
    supplierTypes: SUPPLIER_TYPES.map((value) => ({ value, productCount: counts.get(value) ?? 0 })),
  };
}

// ---- Products ----

/** Columns of a product card. `base.unit_price` is the price of the smallest-quantity tier (the starting price). */
const CARD_SELECT = `
  p.slug, p.title, e.name as supplier_name, e.slug as supplier_slug,
  e.city || ', ' || e.country_name as location,
  c.slug as category_slug, c.name as category_name, p.kind, e.verified_levels,
  base.unit_price as price, p.currency, p.unit, p.moq, p.moq_unit, p.incoterm,
  (select count(*)::int from catalog.documents d where d.product_id = p.id) as documents_count,
  p.sample_available`;
const CARD_FROM = `
  from catalog.products p
  join catalog.exporters e on e.id = p.exporter_id
  join catalog.categories c on c.id = p.category_id
  left join catalog.subcategories sc on sc.id = p.subcategory_id
  join lateral (
    select t.unit_price from catalog.price_tiers t where t.product_id = p.id order by t.min_qty limit 1
  ) base on true`;

function toCard(row: Row): ProductCard {
  return {
    slug: String(row.slug),
    title: String(row.title),
    supplierName: String(row.supplier_name),
    supplierSlug: String(row.supplier_slug),
    location: String(row.location),
    categorySlug: String(row.category_slug),
    categoryName: String(row.category_name),
    kind: row.kind === null ? null : (String(row.kind) as ProductCard['kind']),
    verifiedLevels: levels(row.verified_levels),
    price: num(row.price),
    currency: String(row.currency),
    unit: String(row.unit),
    moq: num(row.moq),
    moqUnit: String(row.moq_unit),
    incoterm: String(row.incoterm),
    documentsCount: num(row.documents_count),
    sampleAvailable: Boolean(row.sample_available),
  };
}

/** Escapes LIKE wildcards so a search term is matched literally. */
const likePattern = (term: string): string => `%${term.replace(/[\\%_]/g, (ch) => `\\${ch}`)}%`;

function buildWhere(filter: ProductFilterQuery): { sql: string; params: unknown[] } {
  const params: unknown[] = [];
  const conditions = ["p.status = 'active'"];
  const add = (condition: (placeholder: string) => string, value: unknown) => {
    params.push(value);
    conditions.push(condition(`$${params.length}`));
  };
  if (filter.search) {
    add((p) => `(p.title ilike ${p} or e.name ilike ${p} or p.hs_code ilike ${p})`, likePattern(filter.search));
  }
  if (filter.slugs?.length) add((p) => `p.slug = any(${p}::text[])`, filter.slugs);
  if (filter.category?.length) add((p) => `c.slug = any(${p}::text[])`, filter.category);
  if (filter.subcategory?.length) add((p) => `sc.slug = any(${p}::text[])`, filter.subcategory);
  if (filter.incoterm) add((p) => `p.incoterm = ${p}`, filter.incoterm);
  if (filter.verifiedOnly) conditions.push('e.verified_levels > 0');
  if (filter.sampleOnly) conditions.push('p.sample_available');
  if (filter.documentsOnly) {
    conditions.push('exists (select 1 from catalog.documents d where d.product_id = p.id)');
  }
  if (filter.priceMin !== undefined) add((p) => `base.unit_price >= ${p}`, filter.priceMin);
  if (filter.priceMax !== undefined) add((p) => `base.unit_price <= ${p}`, filter.priceMax);
  if (filter.moqMin !== undefined) add((p) => `p.moq >= ${p}`, filter.moqMin);
  if (filter.moqMax !== undefined) add((p) => `p.moq <= ${p}`, filter.moqMax);
  if (filter.supplierType?.length) add((p) => `e.supplier_type = any(${p}::text[])`, filter.supplierType);
  if (filter.minYears > 0) add((p) => `e.years_in_business >= ${p}`, filter.minYears);
  return { sql: conditions.join(' and '), params };
}

/** Result order. Ties always fall back to the curated position, then title, so pages are stable. */
const ORDER_BY: Record<ProductFilterQuery['sort'], string> = {
  relevance: 'p.position, p.created_at desc, p.title',
  'price-asc': 'base.unit_price asc, p.position, p.title',
  'price-desc': 'base.unit_price desc, p.position, p.title',
  'moq-asc': 'p.moq asc, p.position, p.title',
};

export async function listProducts(pool: pg.Pool, filter: ProductFilterQuery): Promise<ProductPage> {
  const where = buildWhere(filter);
  const limitIndex = where.params.length + 1;
  const result = await pool.query<Row>(
    `select ${CARD_SELECT}, count(*) over()::int as total
       ${CARD_FROM}
      where ${where.sql}
      order by ${ORDER_BY[filter.sort]}
      limit $${limitIndex} offset $${limitIndex + 1}`,
    [...where.params, filter.limit, filter.offset],
  );
  const first = result.rows[0];
  if (first) return { items: result.rows.map(toCard), total: num(first.total) };
  // An offset past the last page has no rows to carry the total, so count separately.
  const count = await pool.query<Row>(
    `select count(*)::int as n ${CARD_FROM} where ${where.sql}`,
    where.params,
  );
  return { items: [], total: num(count.rows[0]?.n ?? 0) };
}

// ---- Exporters ----

const SUMMARY_SELECT = `
  e.slug, e.name, e.city, e.country_name, e.supplier_type, e.years_in_business, e.member_since,
  e.verified_levels, e.rating, e.response_hours, e.completed_deals,
  (select count(*)::int from catalog.reviews r where r.exporter_id = e.id) as review_count,
  (select count(*)::int from catalog.products p where p.exporter_id = e.id and p.status = 'active') as product_count`;

function toSummary(row: Row): ExporterSummary {
  return {
    slug: String(row.slug),
    name: String(row.name),
    city: String(row.city),
    countryName: String(row.country_name),
    supplierType: String(row.supplier_type) as ExporterSummary['supplierType'],
    yearsInBusiness: num(row.years_in_business),
    memberSince: num(row.member_since),
    verifiedLevels: levels(row.verified_levels),
    rating: num(row.rating),
    reviewCount: num(row.review_count),
    responseHours: num(row.response_hours),
    completedDeals: num(row.completed_deals),
    productCount: num(row.product_count),
  };
}

const toDocument = (row: Row) => ({
  id: row.file_id ? String(row.id) : null,
  name: String(row.name),
  kind: String(row.kind),
  sizeLabel: String(row.size_label),
  status: String(row.status) as 'valid' | 'expired' | 'pending',
  note: row.note === null ? null : String(row.note),
});

const toReview = (row: Row) => ({
  buyerType: String(row.buyer_type),
  buyerCountry: String(row.buyer_country),
  rating: num(row.rating),
  body: String(row.body),
});

const EXPORTER_ORDER_BY: Record<ExporterFilterQuery['sort'], string> = {
  best: 'e.verified_levels desc, e.rating desc, e.name',
  'top-rated': 'e.rating desc, e.verified_levels desc, e.name',
  fastest: 'e.response_hours asc, e.rating desc, e.name',
  newest: 'e.member_since desc, e.name',
};

/** The exporter directory: filtered by search text and region, ordered by the chosen sort. */
export async function listExporters(pool: pg.Pool, filter: ExporterFilterQuery): Promise<ExporterPage> {
  const params: unknown[] = [];
  const conditions = ['true'];
  if (filter.search) {
    params.push(likePattern(filter.search));
    const p = `$${params.length}`;
    conditions.push(
      `(e.name ilike ${p} or e.city ilike ${p} or array_to_string(e.focus, ' ') ilike ${p} or array_to_string(e.certifications, ' ') ilike ${p})`,
    );
  }
  if (filter.region) {
    params.push(filter.region);
    conditions.push(`e.region = $${params.length}`);
  }
  const limitIndex = params.length + 1;
  const [rows, regions, verified] = await Promise.all([
    pool.query<Row>(
      `select e.region, e.focus, e.certifications, ${SUMMARY_SELECT}, count(*) over()::int as total
         from catalog.exporters e
        where ${conditions.join(' and ')}
        order by ${EXPORTER_ORDER_BY[filter.sort]}
        limit $${limitIndex} offset $${limitIndex + 1}`,
      [...params, filter.limit, filter.offset],
    ),
    pool.query<Row>(
      "select region, count(*)::int as n from catalog.exporters where region <> '' group by region order by n desc, region",
    ),
    pool.query<Row>('select count(*)::int as n from catalog.exporters where verified_levels > 0'),
  ]);
  let total = rows.rows[0] ? num(rows.rows[0].total) : 0;
  if (!rows.rows[0] && filter.offset > 0) {
    const count = await pool.query<Row>(`select count(*)::int as n from catalog.exporters e where ${conditions.join(' and ')}`, params);
    total = num(count.rows[0]?.n ?? 0);
  }
  return {
    items: rows.rows.map((row) => ({
      ...toSummary(row),
      region: String(row.region),
      focus: row.focus as string[],
      certifications: row.certifications as string[],
    })),
    total,
    verifiedTotal: num(verified.rows[0]?.n ?? 0),
    regions: regions.rows.map((r) => ({ name: String(r.region), exporterCount: num(r.n) })),
  };
}

export async function getExporter(pool: pg.Pool, slug: string): Promise<ExporterProfile> {
  const found = await pool.query<Row>(
    `select e.id, e.about, e.country_code, e.certifications, e.region, e.focus, ${SUMMARY_SELECT} from catalog.exporters e where e.slug = $1`,
    [slug],
  );
  const row = found.rows[0];
  if (!row) throw new NotFoundError('Exporter was not found.', { code: 'EXPORTER_NOT_FOUND' });
  const [products, docs, reviews] = await Promise.all([
    pool.query<Row>(
      `select ${CARD_SELECT} ${CARD_FROM}
        where p.exporter_id = $1 and p.status = 'active'
        order by p.position, p.created_at desc
        limit ${EXPORTER_PRODUCT_LIMIT}`,
      [row.id],
    ),
    pool.query<Row>(
      'select id, file_id, name, kind, size_label, status, note from catalog.documents where exporter_id = $1 and product_id is null order by position, name',
      [row.id],
    ),
    pool.query<Row>(
      'select buyer_type, buyer_country, rating, body from catalog.reviews where exporter_id = $1 order by position, id',
      [row.id],
    ),
  ]);
  return {
    ...toSummary(row),
    about: String(row.about),
    countryCode: String(row.country_code),
    certifications: row.certifications as string[],
    region: String(row.region),
    focus: row.focus as string[],
    products: products.rows.map(toCard),
    documents: docs.rows.map(toDocument),
    reviews: reviews.rows.map(toReview),
  };
}

/** A product page. Drafts are visible only to their owner (`viewerUserId`). */
export async function getProduct(pool: pg.Pool, slug: string, viewerUserId?: string): Promise<ProductDetail> {
  const found = await pool.query<Row>(
    `select ${CARD_SELECT}, p.id, p.exporter_id, p.category_id, p.description, p.hs_code, p.incoterm_place,
            p.lead_time_min_days, p.lead_time_max_days, p.packing, p.payment_terms, p.specifications, sc.name as subcategory_name, sc.slug as subcategory_slug,
            ex.certifications as exporter_certifications, p.certifications as product_certifications, p.status,
            p.description_html, p.product_type, p.attributes, p.origin_country, p.owner_user_id
       ${CARD_FROM}
       join catalog.exporters ex on ex.id = p.exporter_id
      where p.slug = $1 and (p.status = 'active' or ($2::uuid is not null and p.owner_user_id = $2::uuid))`,
    [slug, viewerUserId ?? null],
  );
  const row = found.rows[0];
  if (!row) throw new NotFoundError('Product was not found.', { code: 'PRODUCT_NOT_FOUND' });
  const [tiers, docs, exporter, reviews, related] = await Promise.all([
    pool.query<Row>(
      'select min_qty, max_qty, unit_price from catalog.price_tiers where product_id = $1 order by min_qty',
      [row.id],
    ),
    pool.query<Row>(
      'select id, file_id, name, kind, size_label, status, note from catalog.documents where product_id = $1 order by position, name',
      [row.id],
    ),
    pool.query<Row>(`select ${SUMMARY_SELECT} from catalog.exporters e where e.id = $1`, [row.exporter_id]),
    pool.query<Row>(
      `select buyer_type, buyer_country, rating, body from catalog.reviews
        where exporter_id = $1 order by position, id limit ${PRODUCT_REVIEW_LIMIT}`,
      [row.exporter_id],
    ),
    pool.query<Row>(
      `select ${CARD_SELECT} ${CARD_FROM}
        where p.id <> $1 and p.status = 'active' and (p.exporter_id = $2 or p.category_id = $3)
        order by (p.exporter_id = $2) desc, p.position, p.title
        limit ${RELATED_LIMIT}`,
      [row.id, row.exporter_id, row.category_id],
    ),
  ]);
  const exporterRow = exporter.rows[0];
  if (!exporterRow) throw new NotFoundError('Product was not found.', { code: 'PRODUCT_NOT_FOUND' });
  const summary = toSummary(exporterRow);
  return {
    ...toCard(row),
    description: String(row.description),
    hsCode: String(row.hs_code),
    incotermPlace: String(row.incoterm_place),
    leadTimeMinDays: num(row.lead_time_min_days),
    leadTimeMaxDays: num(row.lead_time_max_days),
    packing: String(row.packing),
    paymentTerms: String(row.payment_terms),
    specifications: row.specifications as ProductDetail['specifications'],
    certifications: ((row.product_certifications as string[]).length > 0 ? row.product_certifications : row.exporter_certifications) as string[],
    descriptionHtml: String(row.description_html),
    status: row.status === 'draft' ? ('draft' as const) : ('active' as const),
    isOwner: viewerUserId !== undefined && row.owner_user_id === viewerUserId,
    productType: String(row.product_type),
    subcategorySlug: row.subcategory_slug === null ? null : String(row.subcategory_slug),
    originCountry: String(row.origin_country),
    attributes: row.attributes as ProductDetail['attributes'],
    subcategoryName: row.subcategory_name === null ? null : String(row.subcategory_name),
    priceTiers: tiers.rows.map((t) => ({
      minQty: num(t.min_qty),
      maxQty: numOrNull(t.max_qty),
      unitPrice: num(t.unit_price),
    })),
    documents: docs.rows.map(toDocument),
    exporter: summary,
    reviews: reviews.rows.map(toReview),
    reviewCount: summary.reviewCount,
    related: related.rows.map(toCard),
  };
}
