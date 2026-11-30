import { defineConfig } from 'drizzle-kit';

const catalogMigratorPassword = process.env.CATALOG_MIGRATOR_PASSWORD ?? 'catalog_migrator_dev_pass';

/**
 * Drizzle Kit for the CATALOG schema only. Migrations are applied by `catalog_migrator` (owner of the
 * schema); the runtime role `catalog_svc` can never run DDL. Bookkeeping lives in catalog.__migrations.
 */
export default defineConfig({
  dialect: 'postgresql',
  schema: './src/infrastructure/db/schema.ts',
  out: './migrations',
  schemaFilter: ['catalog'],
  migrations: { schema: 'catalog', table: '__migrations' },
  casing: 'snake_case',
  strict: true,
  dbCredentials: {
    url:
      process.env.CATALOG_MIGRATION_URL ??
      `postgres://catalog_migrator:${encodeURIComponent(catalogMigratorPassword)}@127.0.0.1:5432/saudaro_marketplace`,
  },
});
