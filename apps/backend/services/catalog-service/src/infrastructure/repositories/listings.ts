import { randomBytes } from 'node:crypto';
import type pg from 'pg';
import {
  productTypeForCategory,
  specificationRows,
  validateAttributes,
  type MyProductCard,
  type ParsedProductInput,
  type Seller,
  type SellerInput,
} from '@saudaro/api-contracts';
import { AuthorizationError, BusinessRuleError, NotFoundError, ValidationError } from '@saudaro/error-handling';
import { descriptionText, sanitizeDescription } from '../../domain/sanitize.ts';

/** Documents one listing may carry. */
export const MAX_DOCUMENTS_PER_PRODUCT = 20;

type Row = Record<string, unknown>;
const num = (value: unknown): number => Number(value);

const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 80);
const withSuffix = (base: string): string => `${base || 'item'}-${randomBytes(3).toString('hex')}`;

async function transaction<T>(pool: pg.Pool, work: (client: pg.PoolClient) => Promise<T>): Promise<T> {
  const client = await pool.connect();
  try {
    await client.query('BEGIN');
    const result = await work(client);
    await client.query('COMMIT');
    return result;
  } catch (error) {
    await client.query('ROLLBACK').catch(() => undefined);
    throw error;
  } finally {
    client.release();
  }
}

// ---- seller (the user's store) ----

const SELLER_SELECT = `
  e.slug, e.name, e.city, e.country_name, e.country_code, e.region, e.focus, e.certifications, e.about,
  e.supplier_type, e.years_in_business, e.member_since, e.verified_levels, e.rating, e.response_hours,
  e.completed_deals,
  (select count(*)::int from catalog.reviews r where r.exporter_id = e.id) as review_count,
  (select count(*)::int from catalog.products p where p.exporter_id = e.id and p.status = 'active') as product_count`;

const toSeller = (row: Row): Seller => ({
  slug: String(row.slug),
  name: String(row.name),
  city: String(row.city),
  countryName: String(row.country_name),
  countryCode: String(row.country_code),
  region: String(row.region),
  focus: row.focus as string[],
  certifications: row.certifications as string[],
  about: String(row.about),
  supplierType: String(row.supplier_type) as Seller['supplierType'],
  yearsInBusiness: num(row.years_in_business),
  memberSince: num(row.member_since),
  verifiedLevels: num(row.verified_levels) > 0 ? num(row.verified_levels) : null,
  rating: num(row.rating),
  reviewCount: num(row.review_count),
  responseHours: num(row.response_hours),
  completedDeals: num(row.completed_deals),
  productCount: num(row.product_count),
});

export async function getSeller(pool: pg.Pool, userId: string): Promise<Seller | null> {
  const found = await pool.query<Row>(`select ${SELLER_SELECT} from catalog.exporters e where e.owner_user_id = $1`, [userId]);
  return found.rows[0] ? toSeller(found.rows[0]) : null;
}

/** Creates the user's seller profile, or updates it. One profile per user; the public store page is built from it. */
export async function saveSeller(pool: pg.Pool, userId: string, input: SellerInput): Promise<Seller> {
  await transaction(pool, async (client) => {
    const existing = await client.query<Row>('select id from catalog.exporters where owner_user_id = $1', [userId]);
    if (existing.rows[0]) {
      await client.query(
        `update catalog.exporters set name = $2, city = $3, country_code = $4, country_name = $5, region = $6,
                supplier_type = $7, about = $8 where owner_user_id = $1`,
        [userId, input.name, input.city, input.countryCode, input.countryName, input.region, input.supplierType, input.about],
      );
    } else {
      await client.query(
        `insert into catalog.exporters (slug, name, city, country_code, country_name, region, supplier_type,
                years_in_business, member_since, verified_levels, rating, response_hours, completed_deals, about, owner_user_id)
         values ($1,$2,$3,$4,$5,$6,$7,0,$8,0,0,24,0,$9,$10)`,
        [withSuffix(slugify(input.name)), input.name, input.city, input.countryCode, input.countryName, input.region,
          input.supplierType, new Date().getUTCFullYear(), input.about, userId],
      );
    }
  });
  const seller = await getSeller(pool, userId);
  if (!seller) throw new NotFoundError('The seller profile was not found.', { code: 'SELLER_NOT_FOUND' });
  return seller;
}

// ---- listings ----

interface Resolved {
  categoryId: string;
  subcategoryId: string | null;
  productType: string;
  attributes: Record<string, string | number | boolean>;
  specifications: { label: string; value: string }[];
  descriptionHtml: string;
  description: string;
}

/** Checks the listing against the catalog (category, sub-category, type-specific fields) and cleans the description. */
async function resolveInput(pool: pg.Pool | pg.PoolClient, input: ParsedProductInput): Promise<Resolved> {
  const category = await pool.query<Row>('select id from catalog.categories where slug = $1', [input.categorySlug]);
  const categoryId = category.rows[0]?.id as string | undefined;
  if (!categoryId) throw new ValidationError('Choose a category.', { details: [{ field: 'categorySlug', message: 'Choose a category.' }] });
  let subcategoryId: string | null = null;
  if (input.subcategorySlug) {
    const sub = await pool.query<Row>('select id from catalog.subcategories where category_id = $1 and slug = $2', [categoryId, input.subcategorySlug]);
    subcategoryId = (sub.rows[0]?.id as string | undefined) ?? null;
    if (!subcategoryId) throw new ValidationError('Choose a sub-category of the category.', { details: [{ field: 'subcategorySlug', message: 'Not a sub-category of this category.' }] });
  }
  const type = productTypeForCategory(input.categorySlug);
  const { attributes, errors } = validateAttributes(type, input.attributes);
  if (Object.keys(errors).length > 0) {
    throw new ValidationError('Some product details are invalid.', {
      details: Object.entries(errors).map(([key, message]) => ({ field: `attributes.${key}`, message })),
    });
  }
  const descriptionHtml = sanitizeDescription(input.descriptionHtml);
  return {
    categoryId,
    subcategoryId,
    productType: type.key,
    attributes,
    specifications: specificationRows(type, attributes),
    descriptionHtml,
    description: descriptionText(descriptionHtml).slice(0, 500),
  };
}

async function writeTiers(client: pg.PoolClient, productId: string, input: ParsedProductInput): Promise<void> {
  await client.query('delete from catalog.price_tiers where product_id = $1', [productId]);
  for (const tier of input.priceTiers) {
    await client.query('insert into catalog.price_tiers (product_id, min_qty, max_qty, unit_price) values ($1,$2,$3,$4)', [
      productId, tier.minQty, tier.maxQty, tier.unitPrice,
    ]);
  }
}

const PRODUCT_COLUMNS = `title, description, description_html, category_id, subcategory_id, hs_code, kind, currency, unit, moq,
  moq_unit, incoterm, incoterm_place, lead_time_min_days, lead_time_max_days, packing, payment_terms, sample_available,
  specifications, product_type, attributes, origin_country, certifications, status`;

export async function createProduct(pool: pg.Pool, userId: string, input: ParsedProductInput): Promise<{ slug: string }> {
  const resolved = await resolveInput(pool, input);
  return transaction(pool, async (client) => {
    let seller = (await client.query<Row>('select id from catalog.exporters where owner_user_id = $1', [userId])).rows[0];
    if (!seller) {
      if (!input.seller) {
        throw new ValidationError('Tell buyers who you are before your first listing.', { details: [{ field: 'seller', message: 'Seller details are required for your first listing.' }] });
      }
      const created = await client.query<Row>(
        `insert into catalog.exporters (slug, name, city, country_code, country_name, region, supplier_type,
                years_in_business, member_since, verified_levels, rating, response_hours, completed_deals, about, owner_user_id)
         values ($1,$2,$3,$4,$5,$6,$7,0,$8,0,0,24,0,$9,$10) returning id`,
        [withSuffix(slugify(input.seller.name)), input.seller.name, input.seller.city, input.seller.countryCode, input.seller.countryName,
          input.seller.region, input.seller.supplierType, new Date().getUTCFullYear(), input.seller.about, userId],
      );
      seller = created.rows[0];
    }
    const slug = withSuffix(slugify(input.title));
    const inserted = await client.query<Row>(
      `insert into catalog.products (slug, exporter_id, owner_user_id, ${PRODUCT_COLUMNS})
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9,null,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20,$21::jsonb,$22,$23::jsonb,$24,$25,$26) returning id`,
      [slug, seller!.id, userId, input.title, resolved.description, resolved.descriptionHtml, resolved.categoryId, resolved.subcategoryId,
        input.hsCode, input.currency, input.unit, input.moq, input.moqUnit, input.incoterm, input.incotermPlace,
        input.leadTimeMinDays, input.leadTimeMaxDays, input.packing, input.paymentTerms, input.sampleAvailable,
        JSON.stringify(resolved.specifications), resolved.productType, JSON.stringify(resolved.attributes), input.originCountry,
        input.certifications, input.status],
    );
    await writeTiers(client, inserted.rows[0]!.id as string, input);
    return { slug };
  });
}

/** Loads a product for a write and makes sure the caller owns it. */
async function ownedProduct(client: pg.Pool | pg.PoolClient, userId: string, slug: string): Promise<{ id: string }> {
  const found = await client.query<Row>('select id, owner_user_id from catalog.products where slug = $1', [slug]);
  const row = found.rows[0];
  if (!row) throw new NotFoundError('Product was not found.', { code: 'PRODUCT_NOT_FOUND' });
  if (row.owner_user_id !== userId) throw new AuthorizationError('This listing belongs to someone else.', { code: 'NOT_LISTING_OWNER' });
  return { id: row.id as string };
}

export async function updateProduct(pool: pg.Pool, userId: string, slug: string, input: ParsedProductInput): Promise<{ slug: string }> {
  const resolved = await resolveInput(pool, input);
  await transaction(pool, async (client) => {
    const { id } = await ownedProduct(client, userId, slug);
    await client.query(
      `update catalog.products set title = $2, description = $3, description_html = $4, category_id = $5, subcategory_id = $6,
              hs_code = $7, currency = $8, unit = $9, moq = $10, moq_unit = $11, incoterm = $12, incoterm_place = $13,
              lead_time_min_days = $14, lead_time_max_days = $15, packing = $16, payment_terms = $17, sample_available = $18,
              specifications = $19::jsonb, product_type = $20, attributes = $21::jsonb, origin_country = $22,
              certifications = $23, status = $24
        where id = $1`,
      [id, input.title, resolved.description, resolved.descriptionHtml, resolved.categoryId, resolved.subcategoryId, input.hsCode,
        input.currency, input.unit, input.moq, input.moqUnit, input.incoterm, input.incotermPlace, input.leadTimeMinDays,
        input.leadTimeMaxDays, input.packing, input.paymentTerms, input.sampleAvailable, JSON.stringify(resolved.specifications),
        resolved.productType, JSON.stringify(resolved.attributes), input.originCountry, input.certifications, input.status],
    );
    await writeTiers(client, id, input);
  });
  return { slug };
}

export async function setProductStatus(pool: pg.Pool, userId: string, slug: string, status: 'draft' | 'active'): Promise<void> {
  const { id } = await ownedProduct(pool, userId, slug);
  await pool.query('update catalog.products set status = $2 where id = $1', [id, status]);
}

export async function deleteProduct(pool: pg.Pool, userId: string, slug: string): Promise<void> {
  await transaction(pool, async (client) => {
    const { id } = await ownedProduct(client, userId, slug);
    await client.query('delete from catalog.document_files where id in (select file_id from catalog.documents where product_id = $1 and file_id is not null)', [id]);
    await client.query('delete from catalog.documents where product_id = $1', [id]);
    await client.query('delete from catalog.products where id = $1', [id]);
  });
}

/** Everything the user has listed, newest first, including drafts. */
export async function listMyProducts(pool: pg.Pool, userId: string): Promise<MyProductCard[]> {
  const result = await pool.query<Row>(
    `select p.slug, p.title, e.name as supplier_name, e.slug as supplier_slug, e.city || ', ' || e.country_name as location,
            c.slug as category_slug, c.name as category_name, p.kind, e.verified_levels,
            base.unit_price as price, p.currency, p.unit, p.moq, p.moq_unit, p.incoterm,
            (select count(*)::int from catalog.documents d where d.product_id = p.id) as documents_count,
            p.sample_available, p.status, p.created_at
       from catalog.products p
       join catalog.exporters e on e.id = p.exporter_id
       join catalog.categories c on c.id = p.category_id
       join lateral (select t.unit_price from catalog.price_tiers t where t.product_id = p.id order by t.min_qty limit 1) base on true
      where p.owner_user_id = $1
      order by p.created_at desc`,
    [userId],
  );
  return result.rows.map((row) => ({
    slug: String(row.slug),
    title: String(row.title),
    supplierName: String(row.supplier_name),
    supplierSlug: String(row.supplier_slug),
    location: String(row.location),
    categorySlug: String(row.category_slug),
    categoryName: String(row.category_name),
    kind: null,
    verifiedLevels: num(row.verified_levels) > 0 ? num(row.verified_levels) : null,
    price: num(row.price),
    currency: String(row.currency),
    unit: String(row.unit),
    moq: num(row.moq),
    moqUnit: String(row.moq_unit),
    incoterm: String(row.incoterm),
    documentsCount: num(row.documents_count),
    sampleAvailable: Boolean(row.sample_available),
    status: row.status === 'draft' ? ('draft' as const) : ('active' as const),
    createdAt: new Date(row.created_at as string).toISOString(),
  }));
}

// ---- documents ----

export interface StoredDocument {
  id: string;
  name: string;
  kind: string;
  sizeLabel: string;
  status: 'valid' | 'expired' | 'pending';
  note: string | null;
}

const sizeLabel = (bytes: number): string => (bytes < 1024 * 1024 ? `${Math.max(1, Math.round(bytes / 1024))} KB` : `${(bytes / (1024 * 1024)).toFixed(1)} MB`);

/** Stores an inspected PDF for one of the user's listings. New uploads wait for review ("pending"). */
export async function addDocument(
  pool: pg.Pool,
  userId: string,
  slug: string,
  file: { name: string; kind: string; bytes: Buffer; sha256: string },
): Promise<StoredDocument> {
  return transaction(pool, async (client) => {
    const { id: productId } = await ownedProduct(client, userId, slug);
    const count = await client.query<Row>('select count(*)::int as n from catalog.documents where product_id = $1', [productId]);
    if (num(count.rows[0]?.n) >= MAX_DOCUMENTS_PER_PRODUCT) {
      throw new BusinessRuleError(`A listing can carry up to ${MAX_DOCUMENTS_PER_PRODUCT} documents.`, { code: 'DOCUMENT_LIMIT' });
    }
    const duplicate = await client.query<Row>('select 1 from catalog.documents where product_id = $1 and sha256 = $2', [productId, file.sha256]);
    if (duplicate.rows[0]) throw new BusinessRuleError('This exact file is already attached to the listing.', { code: 'DOCUMENT_DUPLICATE' });
    const seller = await client.query<Row>('select id from catalog.exporters where owner_user_id = $1', [userId]);
    const stored = await client.query<Row>('insert into catalog.document_files (content) values ($1) returning id', [file.bytes]);
    const note = 'Awaiting review';
    const doc = await client.query<Row>(
      `insert into catalog.documents (exporter_id, product_id, name, kind, size_label, status, note, file_id, sha256,
              content_type, size_bytes, uploaded_by, position)
       values ($1,$2,$3,$4,$5,'pending',$6,$7,$8,'application/pdf',$9,$10,
               coalesce((select max(position) + 1 from catalog.documents where product_id = $2), 0))
       returning id`,
      [seller.rows[0]!.id, productId, file.name, file.kind, sizeLabel(file.bytes.length), note, stored.rows[0]!.id, file.sha256, file.bytes.length, userId],
    );
    return { id: String(doc.rows[0]!.id), name: file.name, kind: file.kind, sizeLabel: sizeLabel(file.bytes.length), status: 'pending' as const, note };
  });
}

export async function removeDocument(pool: pg.Pool, userId: string, slug: string, documentId: string): Promise<void> {
  await transaction(pool, async (client) => {
    const { id: productId } = await ownedProduct(client, userId, slug);
    const doc = await client.query<Row>('select file_id from catalog.documents where id = $1 and product_id = $2', [documentId, productId]);
    if (!doc.rows[0]) throw new NotFoundError('Document was not found.', { code: 'DOCUMENT_NOT_FOUND' });
    await client.query('delete from catalog.documents where id = $1', [documentId]);
    if (doc.rows[0].file_id) await client.query('delete from catalog.document_files where id = $1', [doc.rows[0].file_id]);
  });
}

export interface DocumentFile {
  name: string;
  contentType: string;
  sha256: string;
  content: Buffer;
}

/** The file of a document. Signed-in callers may read documents of active listings; owners also of their drafts. */
export async function getDocumentFile(pool: pg.Pool, userId: string, documentId: string): Promise<DocumentFile> {
  const found = await pool.query<Row>(
    `select d.name, d.content_type, d.sha256, f.content
       from catalog.documents d
       join catalog.document_files f on f.id = d.file_id
       join catalog.products p on p.id = d.product_id
      where d.id = $1 and (p.status = 'active' or p.owner_user_id = $2)`,
    [documentId, userId],
  );
  const row = found.rows[0];
  if (!row) throw new NotFoundError('Document was not found.', { code: 'DOCUMENT_NOT_FOUND' });
  return { name: String(row.name), contentType: String(row.content_type ?? 'application/pdf'), sha256: String(row.sha256), content: row.content as Buffer };
}
