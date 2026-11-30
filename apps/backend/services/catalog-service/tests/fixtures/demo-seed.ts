import type pg from 'pg';
import { CERTIFICATIONS, DOCUMENT_TEMPLATES, EXPORTER_DOCUMENTS, EXPORTERS, PAYMENT_TERMS, PRODUCTS, REVIEWS, SPECIFICATIONS } from './demo-data.ts';

/** Quantity tiers start at the MOQ and at 4x and 12x of it. */
const TIER_MULTIPLIERS = [1, 4, 12] as const;

/**
 * Loads a small demo marketplace (exporters, products, price tiers, documents, reviews) for the service tests.
 * It is NOT part of the seed that ships: the running site only shows listings that real users create.
 */
export async function seedDemoContent(client: pg.ClientBase): Promise<void> {
  await client.query('BEGIN');
  try {
    const categoryIds = new Map<string, string>(
      (await client.query<{ slug: string; id: string }>('select slug, id from catalog.categories')).rows.map((r) => [r.slug, r.id]),
    );
    const subcategoryIds = new Map<string, string>(
      (
        await client.query<{ category_slug: string; name: string; id: string }>(
          'select c.slug as category_slug, s.name, s.id from catalog.subcategories s join catalog.categories c on c.id = s.category_id',
        )
      ).rows.map((r) => [`${r.category_slug}/${r.name}`, r.id]),
    );
    const exporterIds = new Map<string, string>();
    for (const [index, e] of EXPORTERS.entries()) {
      const row = await client.query<{ id: string }>(
        `insert into catalog.exporters (slug, name, city, country_code, country_name, supplier_type,
                years_in_business, member_since, verified_levels, rating, response_hours, completed_deals, about, certifications, region, focus)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16) returning id`,
        [e.slug, e.name, e.city, e.countryCode, e.countryName, e.supplierType, e.yearsInBusiness, e.memberSince,
          e.verifiedLevels, e.rating, e.responseHours, e.completedDeals, e.about, CERTIFICATIONS[e.slug] ?? [], e.region, e.focus],
      );
      const exporterId = row.rows[0]?.id as string;
      exporterIds.set(e.slug, exporterId);
      for (const [docIndex, doc] of EXPORTER_DOCUMENTS.entries()) {
        await client.query(
          `insert into catalog.documents (exporter_id, product_id, name, kind, size_label, status, note, position)
           values ($1, null, $2, $3, $4, $5, $6, $7)`,
          [exporterId, doc.name, doc.kind, doc.sizeLabel, doc.status, doc.note, docIndex],
        );
      }
      const reviewCount = 3 + (index % 4);
      for (let i = 0; i < reviewCount; i += 1) {
        const review = REVIEWS[(index + i) % REVIEWS.length]!;
        await client.query(
          `insert into catalog.reviews (exporter_id, buyer_type, buyer_country, rating, body, position)
           values ($1, $2, $3, $4, $5, $6)`,
          [exporterId, review.buyerType, review.buyerCountry, review.rating, review.body, i],
        );
      }
    }

    for (const product of PRODUCTS) {
      const categoryId = categoryIds.get(product.category);
      const exporterId = exporterIds.get(product.exporter);
      if (!categoryId || !exporterId) throw new Error(`seed product ${product.slug}: unknown category or exporter`);
      const subcategoryId = product.subcategory
        ? subcategoryIds.get(`${product.category}/${product.subcategory}`)
        : null;
      if (product.subcategory && !subcategoryId) {
        throw new Error(`seed product ${product.slug}: unknown subcategory ${product.subcategory}`);
      }
      const row = await client.query<{ id: string }>(
        `insert into catalog.products (slug, title, description, category_id, subcategory_id, exporter_id, hs_code,
                kind, unit, moq, moq_unit, incoterm, incoterm_place, lead_time_min_days, lead_time_max_days,
                packing, sample_available, position, specifications, payment_terms)
         values ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11,$12,$13,$14,$15,$16,$17,$18,$19,$20) returning id`,
        [product.slug, product.title, product.description, categoryId, subcategoryId ?? null, exporterId,
          product.hsCode, product.kind, product.unit, product.moq, product.moqUnit, product.incoterm,
          product.incotermPlace, product.leadTime[0], product.leadTime[1], product.packing, product.sample,
          product.position, JSON.stringify((SPECIFICATIONS[product.category] ?? []).map(([label, value]) => ({ label, value }))),
          PAYMENT_TERMS],
      );
      const productId = row.rows[0]?.id as string;
      for (const [tier, multiplier] of TIER_MULTIPLIERS.entries()) {
        const min = product.moq * multiplier;
        const next = TIER_MULTIPLIERS[tier + 1];
        await client.query(
          'insert into catalog.price_tiers (product_id, min_qty, max_qty, unit_price) values ($1, $2, $3, $4)',
          [productId, min, next === undefined ? null : product.moq * next - 1, product.prices[tier]],
        );
      }
      for (const [docIndex, doc] of DOCUMENT_TEMPLATES.slice(0, product.documents).entries()) {
        await client.query(
          `insert into catalog.documents (exporter_id, product_id, name, kind, size_label, status, note, position)
           values ($1, $2, $3, $4, $5, $6, $7, $8)`,
          [exporterId, productId, doc.name, doc.kind, doc.sizeLabel, doc.status, doc.note, docIndex],
        );
      }
    }

    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  }
}
