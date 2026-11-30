import { randomUUID } from 'node:crypto';
import { deflateSync } from 'node:zlib';
import { Writable } from 'node:stream';
import { fileURLToPath } from 'node:url';
import pg from 'pg';
import request from 'supertest';
import { afterAll, beforeAll, describe, expect, it, inject } from 'vitest';
import { generateSigningKey, TokenService } from '@saudaro/authentication';
import { HEADERS, type ProductInput } from '@saudaro/api-contracts';
import { bootstrapServiceRoles, createPool, runServiceMigrations } from '@saudaro/database-utils';
import { createLogger } from '@saudaro/logger';
import { createTestDatabase, type TestDatabase } from '@saudaro/testing-utils';
import { buildApp } from '../../src/app.ts';
import { loadConfig } from '../../src/config/env.ts';
import { inspectPdf, safeFileName } from '../../src/domain/pdf-inspect.ts';
import { sanitizeDescription } from '../../src/domain/sanitize.ts';
import { seedCatalog } from '../../src/seed/seed.ts';

const MIGRATIONS = fileURLToPath(new URL('../../migrations', import.meta.url));
const silent = () =>
  createLogger({ service: 'catalog-service', level: 'silent' }, new Writable({ write: (_c, _e, cb) => cb() }));

const pdf = (body = ''): Buffer =>
  Buffer.from(`%PDF-1.4\n1 0 obj\n<</Type/Catalog/Pages 2 0 R>>\nendobj\n2 0 obj\n<</Type/Pages/Kids[]/Count 0>>\nendobj\n${body}trailer\n<</Root 1 0 R>>\n%%EOF\n`, 'latin1');

let db: TestDatabase;
let appPool: pg.Pool;
let app: ReturnType<typeof buildApp>;
let signer: TokenService;
let serviceToken: string;
const alice = randomUUID();
const bob = randomUUID();

const tokens = new Map<string, string>();
const as = (userId: string) => ({
  [HEADERS.authorization]: `Bearer ${serviceToken}`,
  [HEADERS.userToken]: tokens.get(userId)!,
});
const api = (method: 'get' | 'post' | 'put' | 'delete', path: string, userId: string | null) =>
  request(app)[method](path).set(userId ? as(userId) : { [HEADERS.authorization]: `Bearer ${serviceToken}` });

const salt: ProductInput = {
  title: 'Himalayan Pink Salt, fine',
  categorySlug: 'metals-and-minerals',
  subcategorySlug: 'rock-and-pink-salt',
  descriptionHtml: '<p>Food-grade <strong>pink salt</strong>.</p>',
  hsCode: '2501.00',
  originCountry: 'Pakistan',
  unit: 'MT',
  currency: 'USD',
  moq: 20,
  moqUnit: 'MT',
  incoterm: 'FOB',
  incotermPlace: 'Karachi',
  leadTimeMinDays: 10,
  leadTimeMaxDays: 15,
  packing: '25 kg PP bags',
  paymentTerms: 'LC at sight',
  sampleAvailable: true,
  certifications: ['ISO 9001'],
  priceTiers: [
    { minQty: 20, maxQty: 79, unitPrice: 310 },
    { minQty: 80, maxQty: null, unitPrice: 290 },
  ],
  attributes: { mineral: 'Pink Himalayan salt', usage: 'Food grade', particleSize: 'Fine (0.5 to 1 mm)', nacl: 98.5, iodised: false },
  status: 'active',
  seller: { name: 'Khyber Minerals', city: 'Peshawar', countryName: 'Pakistan', countryCode: 'PK', region: 'Khyber Pakhtunkhwa', supplierType: 'Manufacturer', about: '' },
};

beforeAll(async () => {
  const key = await generateSigningKey('test-key');
  signer = new TokenService({ issuer: 'saudaro-identity', audience: 'saudaro-api', signingKey: key, verificationKeys: [key.publicJwk] });
  serviceToken = await signer.signServiceToken('api-gateway', 'catalog-service');
  for (const id of [alice, bob]) tokens.set(id, await signer.signAccess({ sub: id, sid: randomUUID(), ver: 0 }));
  db = await createTestDatabase(inject('pgAdminUrl'));
  const admin = new pg.Client({ connectionString: db.adminUrl });
  await admin.connect();
  try {
    await bootstrapServiceRoles(admin, db.name, [{ name: 'catalog', schema: 'catalog', appPassword: 'app-pw', migratorPassword: 'mig-pw' }]);
  } finally {
    await admin.end();
  }
  await runServiceMigrations({ connectionString: db.urlFor('catalog_migrator', 'mig-pw'), schema: 'catalog', migrationsFolder: MIGRATIONS });
  const migrator = new pg.Client({ connectionString: db.urlFor('catalog_migrator', 'mig-pw') });
  await migrator.connect();
  try {
    await seedCatalog(migrator); // configuration only: no demo listings
  } finally {
    await migrator.end();
  }
  appPool = createPool(db.urlFor('catalog_svc', 'app-pw'), { max: 3 });
  const config = loadConfig({ NODE_ENV: 'test', DATABASE_URL: 'postgres://unused', LOG_LEVEL: 'silent', AUTH_PUBLIC_JWKS: JSON.stringify({ keys: [key.publicJwk] }) });
  app = buildApp({ config, logger: silent(), pool: appPool });
});

afterAll(async () => {
  await appPool?.end();
  await db?.drop();
});

describe('the shipped catalog has no demo content', () => {
  it('starts without products or exporters', async () => {
    expect(((await api('get', '/v1/products', null)).body as { total: number }).total).toBe(0);
    expect(((await api('get', '/v1/exporters', null)).body as { total: number }).total).toBe(0);
  });

  it('keeps the configuration read-only for the runtime role', async () => {
    await expect(appPool.query('update catalog.categories set name = name')).rejects.toThrow(/permission denied/);
    await expect(appPool.query('delete from catalog.incoterms')).rejects.toThrow(/permission denied/);
  });
});

describe('listings', () => {
  let slug = '';

  it('refuses anonymous callers', async () => {
    expect((await api('get', '/v1/me/products', null)).status).toBe(401);
    expect((await api('post', '/v1/me/products', null)).status).toBe(401);
  });

  it('creates the seller profile with the first listing and shows it in the catalog', async () => {
    const created = await (api('post', '/v1/me/products', alice)).send(salt);
    expect(created.status).toBe(201);
    slug = created.body.slug;
    expect(slug).toMatch(/^himalayan-pink-salt-fine-[0-9a-f]{6}$/);

    const catalog = (await api('get', '/v1/products', null)).body;
    expect(catalog.total).toBe(1);
    expect(catalog.items[0]).toMatchObject({ slug, title: 'Himalayan Pink Salt, fine', price: 310, supplierName: 'Khyber Minerals', incoterm: 'FOB' });

    const detail = (await api('get', `/v1/products/${slug}`, null)).body;
    expect(detail.priceTiers).toEqual([
      { minQty: 20, maxQty: 79, unitPrice: 310 },
      { minQty: 80, maxQty: null, unitPrice: 290 },
    ]);
    expect(detail.specifications).toEqual(expect.arrayContaining([{ label: 'Particle size', value: 'Fine (0.5 to 1 mm)' }, { label: 'NaCl content', value: '98.5 %' }]));
    expect(detail.descriptionHtml).toBe('<p>Food-grade <strong>pink salt</strong>.</p>');
    expect(detail.isOwner).toBe(false);

    const seller = (await api('get', '/v1/me/seller', alice)).body.seller;
    expect(seller).toMatchObject({ name: 'Khyber Minerals', region: 'Khyber Pakhtunkhwa' });
    expect((await api('get', `/v1/exporters/${seller.slug}`, null)).body.products).toHaveLength(1);
  });

  it('lists a seller their own listings, drafts included', async () => {
    await (api('post', '/v1/me/products', alice)).send({ ...salt, title: 'Bath salt draft', status: 'draft', seller: undefined });
    const mine = (await api('get', '/v1/me/products', alice)).body.items as { title: string; status: string }[];
    expect(mine.map((p) => `${p.title}:${p.status}`).sort()).toEqual(['Bath salt draft:draft', 'Himalayan Pink Salt, fine:active']);
    expect(((await api('get', '/v1/me/products', bob)).body as { items: unknown[] }).items).toEqual([]);
    expect(((await api('get', '/v1/products', null)).body as { total: number }).total).toBe(1);
  });

  it('asks for the fields that belong to the product type', async () => {
    const res = await (api('post', '/v1/me/products', alice)).send({ ...salt, attributes: { mineral: 'Rock salt' } });
    expect(res.status).toBe(400);
    const fields = (res.body.error.details as { field: string }[]).map((d) => d.field);
    expect(fields).toEqual(expect.arrayContaining(['attributes.usage', 'attributes.particleSize']));
  });

  it('validates the commercial fields', async () => {
    for (const bad of [
      { moq: 0 },
      { incoterm: 'XYZ' },
      { leadTimeMinDays: 20, leadTimeMaxDays: 10 },
      { priceTiers: [] },
      { priceTiers: [{ minQty: 10, maxQty: 5, unitPrice: 1 }] },
      { hsCode: 'abc' },
      { title: 'ab' },
    ]) {
      expect((await api('post', '/v1/me/products', alice).send({ ...salt, ...bad })).status, JSON.stringify(bad)).toBe(400);
    }
  });

  it('removes scripts and unsafe markup from the rich-text description', async () => {
    const dirty = '<p onclick="steal()">Hi <script>alert(1)</script><img src=x onerror=alert(1)> <a href="javascript:alert(1)">bad</a> <a href="https://example.com">ok</a></p><iframe src="https://evil.test"></iframe>';
    const html = sanitizeDescription(dirty);
    expect(html).not.toMatch(/script|onclick|onerror|javascript:|iframe|<img/i);
    expect(html).toContain('href="https://example.com"');
    const res = await (api('post', '/v1/me/products', alice)).send({ ...salt, title: 'Sanitised listing', descriptionHtml: dirty, seller: undefined });
    expect(res.status).toBe(201);
    const detail = (await api('get', `/v1/products/${res.body.slug}`, null)).body;
    expect(detail.descriptionHtml).not.toMatch(/script|onclick|onerror|javascript:/i);
  });

  it('lets only the owner edit, publish and delete a listing', async () => {
    expect((await api('put', `/v1/me/products/${slug}`, bob).send(salt)).status).toBe(403);
    expect((await api('post', `/v1/me/products/${slug}/status`, bob).send({ status: 'draft' })).status).toBe(403);
    expect((await api('delete', `/v1/me/products/${slug}`, bob)).status).toBe(403);

    const updated = await (api('put', `/v1/me/products/${slug}`, alice)).send({ ...salt, title: 'Himalayan Pink Salt, fine grade', seller: undefined, moq: 25, priceTiers: [{ minQty: 25, maxQty: null, unitPrice: 300 }] });
    expect(updated.status).toBe(200);
    expect((await api('get', `/v1/products/${slug}`, null)).body).toMatchObject({ title: 'Himalayan Pink Salt, fine grade', moq: 25, price: 300 });

    expect((await api('post', `/v1/me/products/${slug}/status`, alice).send({ status: 'draft' })).status).toBe(204);
    expect((await api('get', `/v1/products/${slug}`, null)).status).toBe(404);
    expect((await api('get', `/v1/products/${slug}`, alice)).body.isOwner).toBe(true);
    expect((await api('get', `/v1/products/${slug}`, bob)).status).toBe(404);
    await (api('post', `/v1/me/products/${slug}/status`, alice)).send({ status: 'active' });
  });

  it('filters the catalog by exact slugs for a wishlist', async () => {
    const wished = (await api('get', `/v1/products?slugs=${slug},unknown`, null)).body;
    expect(wished.items.map((p: { slug: string }) => p.slug)).toEqual([slug]);
  });
});

describe('document uploads', () => {
  let slug = '';
  let documentId = '';
  const upload = async (userId: string, body: Buffer | string, type = 'application/pdf') =>
    request(app).post(`/v1/me/products/${slug}/documents`).set(as(userId))
      .set('content-type', type)
      .set('x-file-name', encodeURIComponent('Phytosanitary 2026.pdf'))
      .set('x-document-kind', 'Phytosanitary certificate')
      .send(body);

  beforeAll(async () => {
    const created = await (api('post', '/v1/me/products', bob)).send({ ...salt, title: 'Rock salt lumps', seller: { ...salt.seller!, name: 'Bob Minerals' } });
    slug = created.body.slug;
  });

  it('stores a clean PDF as pending review and lists it on the product', async () => {
    const res = await upload(bob, pdf());
    expect(res.status).toBe(201);
    documentId = res.body.id;
    expect(res.body).toMatchObject({ name: 'Phytosanitary 2026.pdf', kind: 'Phytosanitary certificate', status: 'pending' });
    const detail = (await api('get', `/v1/products/${slug}`, null)).body;
    expect(detail.documents.map((d: { name: string }) => d.name)).toEqual(['Phytosanitary 2026.pdf']);
    expect(detail.documents[0].id).toBe(documentId);
  });

  it('refuses a second copy of the same file', async () => {
    const res = await upload(bob, pdf());
    expect(res.status).toBeGreaterThanOrEqual(400);
    expect(res.status).toBeLessThan(500);
  });

  it('refuses files that are not PDFs or that carry active content', async () => {
    const cases: [string, Buffer | string][] = [
      ['plain text', 'hello'],
      ['html', '<html><script>alert(1)</script></html>'],
      ['javascript action', pdf('3 0 obj\n<</S/JavaScript/JS(app.alert(1))>>\nendobj\n')],
      ['open action', pdf('3 0 obj\n<</OpenAction 4 0 R>>\nendobj\n')],
      ['launch action', pdf('3 0 obj\n<</S/Launch/F(cmd.exe)>>\nendobj\n')],
      ['external link', pdf('3 0 obj\n<</S/URI/URI(http://phish.example/login)>>\nendobj\n')],
      ['embedded file', pdf('3 0 obj\n<</Type/EmbeddedFile>>\nendobj\n')],
      ['obfuscated name', pdf('3 0 obj\n<</S/J#61vaScript>>\nendobj\n')],
      ['encrypted', pdf('3 0 obj\n<</Filter/Standard/Encrypt 5 0 R>>\nendobj\n')],
      ['truncated', Buffer.from('%PDF-1.4\n1 0 obj\n<<>>\nendobj\n', 'latin1')],
    ];
    for (const [name, body] of cases) {
      expect((await upload(bob, body)).status, name).toBe(400);
    }
  });

  it('looks inside compressed streams too', async () => {
    const hidden = deflateSync(Buffer.from('<</S/JavaScript/JS(app.alert(1))>>', 'latin1'));
    const body = Buffer.concat([Buffer.from('%PDF-1.5\n4 0 obj\n<</Filter/FlateDecode>>\nstream\n', 'latin1'), hidden, Buffer.from('\nendstream\nendobj\ntrailer\n<<>>\n%%EOF\n', 'latin1')]);
    expect((await upload(bob, body)).status).toBe(400);
  });

  it('accepts uploads only as application/pdf and only from the listing owner', async () => {
    expect((await upload(bob, pdf('% extra\n'), 'text/html')).status).toBe(400);
    expect((await upload(alice, pdf('% other\n'))).status).toBe(403);
  });

  it('serves the file as a sandboxed download to signed-in users only', async () => {
    expect((await request(app).get(`/v1/documents/${documentId}/file`).set(HEADERS.authorization, `Bearer ${serviceToken}`)).status).toBe(401);
    const res = await (api('get', `/v1/documents/${documentId}/file`, alice)).buffer(true).parse((r, cb) => {
      const chunks: Buffer[] = [];
      r.on('data', (c: Buffer) => chunks.push(c));
      r.on('end', () => cb(null, Buffer.concat(chunks)));
    });
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toBe('application/pdf');
    expect(res.headers['content-disposition']).toMatch(/^attachment;/);
    expect(res.headers['x-content-type-options']).toBe('nosniff');
    expect(res.headers['content-security-policy']).toContain('sandbox');
    expect((res.body as Buffer).subarray(0, 5).toString()).toBe('%PDF-');
  });

  it('lets the owner remove a document', async () => {
    expect((await api('delete', `/v1/me/products/${slug}/documents/${documentId}`, alice)).status).toBe(403);
    expect((await api('delete', `/v1/me/products/${slug}/documents/${documentId}`, bob)).status).toBe(204);
    expect(((await api('get', `/v1/products/${slug}`, null)).body as { documents: unknown[] }).documents).toEqual([]);
  });
});

describe('the PDF inspector', () => {
  it('accepts a normal PDF and reports its hash', () => {
    const result = inspectPdf(pdf());
    expect(result.ok).toBe(true);
    if (result.ok) expect(result.sha256).toMatch(/^[0-9a-f]{64}$/);
  });

  it('cleans file names', () => {
    expect(safeFileName('../../etc/passwd')).toBe('passwd.pdf');
    expect(safeFileName('')).toBe('document.pdf');
    expect(safeFileName('a'.repeat(300)).length).toBeLessThanOrEqual(124);
  });
});
