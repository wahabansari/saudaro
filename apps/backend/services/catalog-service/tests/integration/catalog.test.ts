import { Writable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it, inject } from 'vitest';
import { generateSigningKey, TokenService } from '@saudaro/authentication';
import {
  catalogFiltersSchema,
  exporterPageSchema,
  exporterProfileSchema,
  HEADERS,
  navigationSchema,
  productDetailSchema,
  productPageSchema,
} from '@saudaro/api-contracts';
import { bootstrapServiceRoles, createPool, runServiceMigrations } from '@saudaro/database-utils';
import { createLogger } from '@saudaro/logger';
import { createTestDatabase, type TestDatabase } from '@saudaro/testing-utils';
import { buildApp } from '../../src/app.ts';
import { loadConfig } from '../../src/config/env.ts';
import { EXPORTERS, PRODUCTS } from '../fixtures/demo-data.ts';
import { seedDemoContent } from '../fixtures/demo-seed.ts';
import { CATEGORIES, NAV_MENUS } from '../../src/seed/navigation.ts';
import { seedCatalog } from '../../src/seed/seed.ts';

const MIGRATIONS = fileURLToPath(new URL('../../migrations', import.meta.url));
const silent = () =>
  createLogger(
    { service: 'catalog-service', level: 'silent' },
    new Writable({ write: (_c, _e, cb) => cb() }),
  );

let db: TestDatabase;
let appPool: pg.Pool;
let app: ReturnType<typeof buildApp>;
let serviceToken: string;
let wrongCallerToken: string;

const get = (path: string) => request(app).get(path).set(HEADERS.authorization, `Bearer ${serviceToken}`);
const products = async (query = '') => productPageSchema.parse((await get(`/v1/products${query}`).expect(200)).body);

beforeAll(async () => {
  const key = await generateSigningKey('test-key');
  const signer = new TokenService({
    issuer: 'saudaro-identity',
    audience: 'saudaro-api',
    signingKey: key,
    verificationKeys: [key.publicJwk],
  });
  serviceToken = await signer.signServiceToken('api-gateway', 'catalog-service');
  wrongCallerToken = await signer.signServiceToken('identity-service', 'catalog-service');

  db = await createTestDatabase(inject('pgAdminUrl'));
  const admin = new pg.Client({ connectionString: db.adminUrl });
  await admin.connect();
  try {
    await bootstrapServiceRoles(admin, db.name, [
      { name: 'catalog', schema: 'catalog', appPassword: 'app-pw', migratorPassword: 'mig-pw' },
    ]);
  } finally {
    await admin.end();
  }
  await runServiceMigrations({
    connectionString: db.urlFor('catalog_migrator', 'mig-pw'),
    schema: 'catalog',
    migrationsFolder: MIGRATIONS,
  });
  const migrator = new pg.Client({ connectionString: db.urlFor('catalog_migrator', 'mig-pw') });
  await migrator.connect();
  try {
    expect(await seedCatalog(migrator)).toBe(true);
    await seedDemoContent(migrator);
    // The seed never overwrites an existing catalog.
    expect(await seedCatalog(migrator)).toBe(false);
  } finally {
    await migrator.end();
  }
  appPool = createPool(db.urlFor('catalog_svc', 'app-pw'), { max: 3 });
  const config = loadConfig({
    NODE_ENV: 'test',
    DATABASE_URL: 'postgres://unused',
    LOG_LEVEL: 'silent',
    AUTH_PUBLIC_JWKS: JSON.stringify({ keys: [key.publicJwk] }),
  });
  app = buildApp({ config, logger: silent(), pool: appPool });
});

afterAll(async () => {
  await appPool?.end();
  await db?.drop();
});

describe('access control', () => {
  it('rejects calls without a service token', async () => {
    await request(app).get('/v1/navigation').expect(401);
  });

  it('rejects calls from services other than the gateway', async () => {
    const res = await request(app).get('/v1/navigation').set(HEADERS.authorization, `Bearer ${wrongCallerToken}`);
    expect([401, 403]).toContain(res.status);
  });

  it('serves the public content with a short shared cache lifetime', async () => {
    const res = await get('/v1/navigation').expect(200);
    expect(res.headers['cache-control']).toContain('max-age=30');
  });

  it('is read-only for the runtime role', async () => {
    await expect(appPool.query("update catalog.categories set name = 'x'")).rejects.toThrow(/permission denied/);
    await expect(appPool.query('delete from catalog.categories')).rejects.toThrow(/permission denied/);
    await expect(appPool.query('create table catalog.hack (id int)')).rejects.toThrow();
  });
});

describe('navigation', () => {
  it('returns every header menu with its columns and items, in order', async () => {
    const nav = navigationSchema.parse((await get('/v1/navigation').expect(200)).body);
    expect(nav.menus.map((m) => m.key)).toEqual(NAV_MENUS.map((m) => m.key));
    const catalogMenu = nav.menus[0]!;
    expect(catalogMenu.columns.map((c) => c.title)).toEqual(NAV_MENUS[0]!.columns.map((c) => c.title));
    expect(catalogMenu.columns.at(-1)?.tone).toBe("grey");
    expect(nav.menus.filter((m) => m.surfaces.includes("app")).map((m) => m.key)).toEqual(["catalog", "exporters", "rfqs", "negotiations", "tracking", "help"]);
    // every link of every menu points at a page of the site
    for (const menu of nav.menus) for (const column of menu.columns) for (const item of column.items) expect(item.href).toMatch(/^\//);
    expect(nav.menus.filter((m) => m.surfaces.includes("public")).map((m) => m.key)).toEqual(["catalog", "exporters", "how-it-works", "trust-verification", "help"]);
    expect(catalogMenu.columns[0]?.items[0]).toEqual(NAV_MENUS[0]!.columns[0]!.items[0]);
  });

  it('returns all categories with sub-categories and live product counts', async () => {
    const nav = navigationSchema.parse((await get('/v1/navigation').expect(200)).body);
    expect(nav.categories.map((c) => c.slug)).toEqual(CATEGORIES.map((c) => c.slug));
    const rice = nav.categories.find((c) => c.slug === 'rice-and-grains')!;
    expect(rice.subcategories.map((s) => s.slug)).toContain('basmati-rice');
    expect(rice.productCount).toBe(PRODUCTS.filter((p) => p.category === 'rice-and-grains').length);
    expect(nav.categories.find((c) => c.slug === 'toys-and-hobbies')?.productCount).toBe(0);
  });
});

describe('catalog filters', () => {
  it('counts products per category, incoterm and supplier type', async () => {
    const filters = catalogFiltersSchema.parse((await get('/v1/catalog/filters').expect(200)).body);
    expect(filters.totalProducts).toBe(PRODUCTS.length);
    expect(filters.categories.reduce((sum, c) => sum + c.productCount, 0)).toBe(PRODUCTS.length);
    expect(filters.incoterms).toHaveLength(11);
    expect(filters.incoterms.find((i) => i.code === 'FOB')?.productCount).toBe(
      PRODUCTS.filter((p) => p.incoterm === 'FOB').length,
    );
    expect(filters.supplierTypes.reduce((sum, t) => sum + t.productCount, 0)).toBe(PRODUCTS.length);
  });
});

describe('product listing', () => {
  it('returns the first page with the total and card fields', async () => {
    const page = await products();
    expect(page.total).toBe(PRODUCTS.length);
    expect(page.items).toHaveLength(24);
    const first = page.items[0]!;
    expect(first.slug).toBe('basmati-rice-1121-steam');
    expect(first.price).toBe(1180); // starting price = smallest-quantity tier
    expect(first.location).toBe('Lahore, Pakistan');
    expect(first.verifiedLevels).toBe(4);
    expect(first.documentsCount).toBe(8);
  });

  it('paginates with limit and offset', async () => {
    const second = await products('?limit=10&offset=10');
    expect(second.items).toHaveLength(10);
    expect(second.total).toBe(PRODUCTS.length);
    const beyond = await products('?offset=1000');
    expect(beyond.items).toEqual([]);
    expect(beyond.total).toBe(PRODUCTS.length);
  });

  it('filters by one or several categories', async () => {
    const rice = await products('?category=rice-and-grains');
    expect(rice.total).toBe(PRODUCTS.filter((p) => p.category === 'rice-and-grains').length);
    expect(rice.items.every((p) => p.categorySlug === 'rice-and-grains')).toBe(true);
    const both = await products('?category=rice-and-grains,spices-and-herbs');
    expect(both.total).toBe(
      PRODUCTS.filter((p) => ['rice-and-grains', 'spices-and-herbs'].includes(p.category)).length,
    );
  });

  it('filters by sub-category', async () => {
    const basmati = await products('?subcategory=basmati-rice');
    expect(basmati.total).toBe(PRODUCTS.filter((p) => p.subcategory === 'Basmati rice').length);
    expect(basmati.total).toBeGreaterThan(0);
    expect((await products('?category=rice-and-grains&subcategory=turmeric')).total).toBe(0);
  });

  it('searches title, exporter name and HS code, matching wildcards literally', async () => {
    expect((await products('?search=basmati')).items.every((p) => /basmati/i.test(p.title))).toBe(true);
    expect((await products('?search=spice%20route')).items.length).toBeGreaterThan(0);
    expect((await products('?search=1006.30')).items.length).toBeGreaterThan(0);
    expect((await products('?search=%25')).total).toBe(PRODUCTS.filter((p) => p.title.includes('%')).length);
    expect((await products('?search=_')).total).toBe(0);
    expect((await products('?search=x%27%3B%20drop%20table%20catalog.products%3B--')).total).toBe(0);
    expect((await products()).total).toBe(PRODUCTS.length);
  });

  it('filters by incoterm, verification, samples and documents', async () => {
    const cif = await products('?incoterm=CIF');
    expect(cif.items.length).toBeGreaterThan(0);
    expect(cif.items.every((p) => p.incoterm === 'CIF')).toBe(true);
    const verified = await products('?verifiedOnly=true');
    expect(verified.items.every((p) => p.verifiedLevels !== null)).toBe(true);
    expect(verified.total).toBeLessThan(PRODUCTS.length);
    const sample = await products('?sampleOnly=true');
    expect(sample.items.every((p) => p.sampleAvailable)).toBe(true);
    const docs = await products('?documentsOnly=true');
    expect(docs.items.every((p) => p.documentsCount > 0)).toBe(true);
  });

  it('filters by starting price and MOQ ranges', async () => {
    const cheap = await products('?priceMax=5');
    expect(cheap.items.length).toBeGreaterThan(0);
    expect(cheap.items.every((p) => p.price <= 5)).toBe(true);
    const band = await products('?priceMin=1000&priceMax=2000');
    expect(band.items.every((p) => p.price >= 1000 && p.price <= 2000)).toBe(true);
    const moq = await products('?moqMin=1000');
    expect(moq.items.every((p) => p.moq >= 1000)).toBe(true);
    expect((await products('?moqMax=5')).items.every((p) => p.moq <= 5)).toBe(true);
  });

  it('filters by supplier type and years in business', async () => {
    const makers = await products('?supplierType=Manufacturer');
    const manufacturers = new Set(EXPORTERS.filter((e) => e.supplierType === 'Manufacturer').map((e) => e.slug));
    expect(makers.items.length).toBeGreaterThan(0);
    expect(makers.items.every((p) => manufacturers.has(p.supplierSlug))).toBe(true);
    const veterans = await products('?minYears=15');
    const old = new Set(EXPORTERS.filter((e) => e.yearsInBusiness >= 15).map((e) => e.slug));
    expect(veterans.items.every((p) => old.has(p.supplierSlug))).toBe(true);
  });

  it('sorts by price and MOQ with a stable tie-break', async () => {
    const asc = (await products('?sort=price-asc')).items.map((p) => p.price);
    expect(asc).toEqual([...asc].sort((a, b) => a - b));
    const desc = (await products('?sort=price-desc')).items.map((p) => p.price);
    expect(desc).toEqual([...desc].sort((a, b) => b - a));
    const moq = (await products('?sort=moq-asc')).items.map((p) => p.moq);
    expect(moq).toEqual([...moq].sort((a, b) => a - b));
    await get('/v1/products?sort=random').expect(400);
  });

  it('combines filters', async () => {
    const result = await products('?category=rice-and-grains&incoterm=FOB&verifiedOnly=true&sampleOnly=true');
    expect(result.items.length).toBeGreaterThan(0);
    expect(result.items.every((p) => p.categorySlug === 'rice-and-grains' && p.incoterm === 'FOB')).toBe(true);
  });

  it('rejects malformed filters', async () => {
    await get('/v1/products?limit=1000').expect(400);
    await get('/v1/products?priceMin=abc').expect(400);
    await get('/v1/products?incoterm=fob').expect(400);
    await get('/v1/products?verifiedOnly=maybe').expect(400);
  });
});

describe('product detail', () => {
  it('returns the quantity price tiers in order, with the last one unbounded', async () => {
    const product = productDetailSchema.parse((await get('/v1/products/basmati-rice-1121-steam').expect(200)).body);
    expect(product.priceTiers).toEqual([
      { minQty: 25, maxQty: 99, unitPrice: 1180 },
      { minQty: 100, maxQty: 299, unitPrice: 1120 },
      { minQty: 300, maxQty: null, unitPrice: 1060 },
    ]);
    expect(product.documents).toHaveLength(8);
    expect(product.exporter.slug).toBe('al-noor-foods');
    expect(product.exporter.productCount).toBeGreaterThan(1);
    expect(product.incotermPlace).toBe('Karachi');
    expect(product.specifications[0]).toEqual({ label: 'Average grain length', value: '8.3 mm' });
    expect(product.specifications).toHaveLength(5);
    expect(product.certifications).toContain('ISO 22000');
    expect(product.paymentTerms).toMatch(/advance/);
    expect(product.subcategoryName).toBe('Basmati rice');
    expect(product.related.length).toBeGreaterThan(0);
    expect(product.related.length).toBeLessThanOrEqual(4);
    expect(product.related.some((r) => r.slug === product.slug)).toBe(false);
    expect(product.reviews.length).toBe(Math.min(6, product.reviewCount));
  });

  it('answers 404 for an unknown slug and 400 for a malformed one', async () => {
    const res = await get('/v1/products/does-not-exist').expect(404);
    expect(res.body.error.code).toBe('PRODUCT_NOT_FOUND');
    await get('/v1/products/Bad_Slug!').expect(400);
  });
});

describe('exporter directory', () => {
  const directory = async (query = '') => exporterPageSchema.parse((await get(`/v1/exporters${query}`).expect(200)).body);

  it('lists every exporter with region, focus tags and certifications, best verified first', async () => {
    const page = await directory();
    expect(page.total).toBe(EXPORTERS.length);
    expect(page.items).toHaveLength(EXPORTERS.length);
    const levels = page.items.map((e) => e.verifiedLevels ?? 0);
    expect(levels).toEqual([...levels].sort((a, b) => b - a));
    const alNoor = page.items.find((e) => e.slug === 'al-noor-foods')!;
    expect(alNoor.region).toBe('Punjab');
    expect(alNoor.focus).toEqual(['Rice & Grains', 'Spices']);
    expect(alNoor.certifications).toEqual(['ISO 22000', 'Halal', 'HACCP', 'Phytosanitary']);
    expect(page.verifiedTotal).toBe(EXPORTERS.filter((e) => e.verifiedLevels > 0).length);
  });

  it('counts exporters per region', async () => {
    const page = await directory();
    expect(page.regions.find((r) => r.name === 'Punjab')?.exporterCount).toBe(EXPORTERS.filter((e) => e.region === 'Punjab').length);
    expect(page.regions.reduce((sum, r) => sum + r.exporterCount, 0)).toBe(EXPORTERS.length);
  });

  it('filters by region and searches name, city, focus and certification', async () => {
    const sindh = await directory('?region=Sindh');
    expect(sindh.items.length).toBeGreaterThan(0);
    expect(sindh.items.every((e) => e.region === 'Sindh')).toBe(true);
    expect((await directory('?search=sialkot')).items.map((e) => e.slug)).toEqual(['sialkot-surgical-works']);
    expect((await directory('?search=ISO%2013485')).items.map((e) => e.slug).sort()).toEqual(['medsupply-co', 'sialkot-surgical-works']);
    expect((await directory('?search=zzzz')).total).toBe(0);
    expect((await directory('?search=%25')).total).toBe(0);
  });

  it('sorts by rating, reply time and membership', async () => {
    const top = (await directory('?sort=top-rated')).items.map((e) => e.rating);
    expect(top).toEqual([...top].sort((a, b) => b - a));
    const fast = (await directory('?sort=fastest')).items.map((e) => e.responseHours);
    expect(fast).toEqual([...fast].sort((a, b) => a - b));
    const newest = (await directory('?sort=newest')).items.map((e) => e.memberSince);
    expect(newest).toEqual([...newest].sort((a, b) => b - a));
    await get('/v1/exporters?sort=random').expect(400);
  });

  it('paginates', async () => {
    const first = await directory('?limit=4');
    expect(first.items).toHaveLength(4);
    expect(first.total).toBe(EXPORTERS.length);
    expect((await directory('?limit=4&offset=1000')).items).toEqual([]);
  });
});

describe('exporter profile', () => {
  it('returns the exporter with its products, company documents and reviews', async () => {
    const exporter = exporterProfileSchema.parse((await get('/v1/exporters/al-noor-foods').expect(200)).body);
    expect(exporter.name).toBe('Al Noor Foods');
    expect(exporter.verifiedLevels).toBe(4);
    expect(exporter.certifications).toEqual(['ISO 22000', 'Halal', 'HACCP', 'Phytosanitary']);
    expect(exporter.products.length).toBe(exporter.productCount);
    expect(exporter.products.every((p) => p.supplierSlug === 'al-noor-foods')).toBe(true);
    expect(exporter.documents.map((d) => d.status)).toEqual(['valid', 'valid', 'expired']);
    expect(exporter.reviews.length).toBe(exporter.reviewCount);
  });

  it('reports an exporter that is not verified yet as pending', async () => {
    const exporter = exporterProfileSchema.parse((await get('/v1/exporters/faisal-textiles').expect(200)).body);
    expect(exporter.verifiedLevels).toBeNull();
    const denim = (await products('?search=denim')).items[0]!;
    expect(denim.verifiedLevels).toBeNull();
  });

  it('answers 404 for an unknown exporter', async () => {
    await get('/v1/exporters/nobody').expect(404);
  });
});
