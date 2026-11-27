import type pg from 'pg';
import {
  CERTIFICATIONS,
  DOCUMENT_TEMPLATES,
  EXPORTER_DOCUMENTS,
  EXPORTERS,
  INCOTERMS,
  PAYMENT_TERMS,
  PRODUCTS,
  REVIEWS,
  SPECIFICATIONS,
} from './data.ts';
import { CATEGORIES, NAV_MENUS } from './navigation.ts';

export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/** Quantity tiers start at the MOQ and at 4x and 12x of it. */
const TIER_MULTIPLIERS = [1, 4, 12] as const;

/** Inserts the header menus (nav_menus, nav_columns, nav_items). The caller owns the transaction. */
async function insertNavigation(client: pg.ClientBase): Promise<void> {
  for (const [menuIndex, menu] of NAV_MENUS.entries()) {
    await client.query('insert into catalog.nav_menus (key, label, surfaces, position) values ($1, $2, $3, $4)', [
      menu.key,
      menu.label,
      menu.surfaces,
      menuIndex,
    ]);
    for (const [columnIndex, column] of menu.columns.entries()) {
      const col = await client.query<{ id: string }>(
        'insert into catalog.nav_columns (menu_key, title, tone, position) values ($1, $2, $3, $4) returning id',
        [menu.key, column.title, column.tone, columnIndex],
      );
      for (const [itemIndex, item] of column.items.entries()) {
        await client.query(
          'insert into catalog.nav_items (column_id, title, description, href, position) values ($1, $2, $3, $4, $5)',
          [col.rows[0]?.id, item.title, item.description, item.href, itemIndex],
        );
      }
    }
  }
}

/**
 * Replaces the header menus with the ones in navigation.ts. Menus are site configuration that lives in the
 * repository, so unlike the demo products this runs on every seed, keeping an existing database in step.
 */
export async function refreshNavigation(client: pg.ClientBase): Promise<void> {
  await client.query('BEGIN');
  try {
    await client.query('delete from catalog.nav_menus');
    await insertNavigation(client);
    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  }
}

/**
 * Inserts the demo catalog (navigation, categories, incoterms, exporters, products with price tiers, documents
 * and reviews) in ONE transaction. It only runs against an EMPTY catalog, so real data is never overwritten;
 * pass `force` to wipe the catalog content first (development only). Needs the migrator role (the runtime role
 * is read-only by design). Returns whether anything was inserted.
 */
export async function seedCatalog(client: pg.ClientBase, options: { force?: boolean } = {}): Promise<boolean> {
  await client.query('BEGIN');
  try {
    const existing = await client.query<{ n: number }>('select count(*)::int as n from catalog.categories');
    if ((existing.rows[0]?.n ?? 0) > 0) {
      if (!options.force) {
        await client.query('ROLLBACK');
        return false;
      }
      await client.query(
        `truncate catalog.reviews, catalog.documents, catalog.price_tiers, catalog.products, catalog.exporters,
                  catalog.subcategories, catalog.categories, catalog.incoterms, catalog.nav_items,
                  catalog.nav_columns, catalog.nav_menus cascade`,
      );
    }

    for (const [index, term] of INCOTERMS.entries()) {
      await client.query('insert into catalog.incoterms (code, name, position) values ($1, $2, $3)', [
        term.code,
        term.name,
        index,
      ]);
    }

    await insertNavigation(client);

    const categoryIds = new Map<string, string>();
    const subcategoryIds = new Map<string, string>();
    for (const [index, category] of CATEGORIES.entries()) {
      const cat = await client.query<{ id: string }>(
        'insert into catalog.categories (slug, name, icon, position) values ($1, $2, $3, $4) returning id',
        [category.slug, category.name, category.icon, index],
      );
      const categoryId = cat.rows[0]?.id as string;
      categoryIds.set(category.slug, categoryId);
      for (const [subIndex, name] of category.subcategories.entries()) {
        const sub = await client.query<{ id: string }>(
          'insert into catalog.subcategories (category_id, slug, name, position) values ($1, $2, $3, $4) returning id',
          [categoryId, slugify(name), name, subIndex],
        );
        subcategoryIds.set(`${category.slug}/${name}`, sub.rows[0]?.id as string);
      }
    }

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
    return true;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  }
}
