import pg from 'pg';
import { refreshNavigation, seedCatalog } from '../apps/backend/services/catalog-service/src/seed/seed.ts';
import { DB_SERVICES, roleUrl } from './services.ts';

/**
 * Loads the demo marketplace content (navigation, categories, exporters, products with price tiers, documents,
 * reviews) with the catalog MIGRATOR role. Idempotent: it does nothing when the catalog already has data.
 * Use `npm run db:seed -- --force` to wipe and reload the catalog content (development only).
 */
const catalog = DB_SERVICES.find((s) => s.name === 'catalog');
if (!catalog) throw new Error('catalog service is not registered in scripts/services.ts');
const force = process.argv.includes('--force');
if (force && process.env.NODE_ENV === 'production') throw new Error('--force is not allowed in production');

const client = new pg.Client({ connectionString: roleUrl(catalog, 'migrator') });
await client.connect();
try {
  const seeded = await seedCatalog(client, { force });
  await refreshNavigation(client);
  console.log(seeded ? 'catalog seeded' : 'catalog already has data, products kept (use --force to reload); header menus refreshed');
} finally {
  await client.end();
}
