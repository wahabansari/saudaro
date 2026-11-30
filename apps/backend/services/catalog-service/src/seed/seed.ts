import type pg from 'pg';
import { CATEGORIES, INCOTERMS, NAV_MENUS } from './navigation.ts';

export const slugify = (value: string): string =>
  value
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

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
 * Inserts the catalog configuration (header menus, categories with sub-categories, incoterms) in ONE transaction. It only runs against an EMPTY catalog;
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

    await client.query('COMMIT');
    return true;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  }
}
