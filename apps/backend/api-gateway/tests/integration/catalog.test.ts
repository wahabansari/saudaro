import { createServer, type IncomingHttpHeaders, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { Writable } from 'node:stream';
import { parse, validate, buildSchema } from 'graphql';
import request from 'supertest';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { TokenService, generateSigningKey, type SigningKeyPair } from '@saudaro/authentication';
import { OPERATIONS, typeDefs } from '@saudaro/graphql-contracts';
import { createLogger } from '@saudaro/logger';
import { buildGateway } from '../../src/app.ts';
import { loadGatewayConfig } from '../../src/config/env.ts';

interface Seen {
  url: string;
  method: string;
  headers: IncomingHttpHeaders;
}
type Reply = { status: number; body?: unknown };

let userKey: SigningKeyPair;
let gatewayKey: SigningKeyPair;
beforeAll(async () => {
  userKey = await generateSigningKey('user1');
  gatewayKey = await generateSigningKey('gw1');
});

const servers: Server[] = [];
afterEach(async () => {
  await Promise.all(
    servers.splice(0).map(
      (s) =>
        new Promise((done) => {
          s.close(done);
          s.closeAllConnections();
        }),
    ),
  );
});

async function stub(handler: (seen: Seen) => Reply): Promise<{ url: string; seen: Seen[] }> {
  const seen: Seen[] = [];
  const server = createServer((req, res) => {
    const entry = { url: req.url ?? '', method: req.method ?? '', headers: req.headers };
    seen.push(entry);
    const reply = handler(entry);
    res.writeHead(reply.status, { 'content-type': 'application/json' });
    res.end(JSON.stringify(reply.body ?? {}));
  });
  servers.push(server);
  await new Promise<void>((ok) => server.listen(0, '127.0.0.1', ok));
  return { url: `http://127.0.0.1:${(server.address() as AddressInfo).port}`, seen };
}

const userTokens = () =>
  new TokenService({ issuer: 'saudaro-identity', audience: 'saudaro-api', signingKey: userKey, verificationKeys: [userKey.publicJwk] });
const gatewayTokens = () =>
  new TokenService({ issuer: 'saudaro-identity', audience: 'saudaro-api', signingKey: gatewayKey, verificationKeys: [gatewayKey.publicJwk] });

async function gateway(env: Record<string, string>) {
  const config = loadGatewayConfig({ NODE_ENV: 'test', LOG_LEVEL: 'silent', ...env });
  return buildGateway({
    config,
    logger: createLogger({ service: 'gw-test', level: 'silent' }, new Writable({ write: (_c, _e, cb) => cb() })),
    tokens: userTokens(),
    serviceTokens: gatewayTokens(),
  });
}

const send = (app: Parameters<typeof request>[0], query: string, variables?: unknown) =>
  request(app).post('/graphql').send({ query, variables });

const card = {
  slug: 'basmati-rice-1121-steam',
  title: 'Basmati Rice 1121 Steam',
  supplierName: 'Al Noor Foods',
  supplierSlug: 'al-noor-foods',
  location: 'Lahore, Pakistan',
  categorySlug: 'rice-and-grains',
  categoryName: 'Rice & Grains',
  kind: 'rice',
  verifiedLevels: 4,
  price: 1180,
  currency: 'USD',
  unit: 'MT',
  moq: 25,
  moqUnit: 'MT',
  incoterm: 'FOB',
  documentsCount: 8,
  sampleAvailable: true,
};

describe('catalog operations', () => {
  it('every catalog operation is valid against the schema', () => {
    const schema = buildSchema(typeDefs);
    for (const name of ['Navigation', 'CatalogFilters', 'Products', 'Product', 'Exporter', 'Exporters'] as const) {
      expect(validate(schema, parse(OPERATIONS[name])), name).toEqual([]);
    }
  });

  it('navigation is public: it forwards to catalog-service with a gateway service token and no user token', async () => {
    const nav = { menus: [{ key: 'catalog', label: 'Catalog', surfaces: ['public', 'app'], columns: [{ title: 'Catalog', tone: 'default', items: [{ title: 'All products', description: 'Browse', href: '/catalog' }] }] }], categories: [{ slug: 'rice-and-grains', name: 'Rice & Grains', icon: 'package', productCount: 2, subcategories: [{ slug: 'basmati-rice', name: 'Basmati rice' }] }] };
    const catalog = await stub(() => ({ status: 200, body: nav }));
    const gw = await gateway({ CATALOG_SERVICE_URL: catalog.url });
    const res = await send(gw.app, OPERATIONS.Navigation);
    expect(res.body.errors).toBeUndefined();
    expect(res.body.data.navigation).toEqual(nav);
    const call = catalog.seen[0]!;
    expect([call.method, call.url]).toEqual(['GET', '/v1/navigation']);
    expect(call.headers['x-user-token']).toBeUndefined();
    const bearer = String(call.headers.authorization).replace('Bearer ', '');
    const verifier = new TokenService({ issuer: 'saudaro-identity', audience: 'saudaro-api', verificationKeys: [gatewayKey.publicJwk] });
    await expect(verifier.verifyServiceToken(bearer, 'catalog-service')).resolves.toMatchObject({ svc: 'api-gateway' });
  });

  it('products turns the GraphQL filter into the service query string', async () => {
    const catalog = await stub(() => ({ status: 200, body: { items: [card], total: 1 } }));
    const gw = await gateway({ CATALOG_SERVICE_URL: catalog.url });
    const res = await send(gw.app, OPERATIONS.Products, {
      filter: {
        search: 'basmati',
        categories: ['rice-and-grains', 'spices-and-herbs'],
        incoterm: 'FOB',
        verifiedOnly: true,
        sampleOnly: false,
        priceMin: 100,
        supplierTypes: ['Manufacturer'],
        minYears: 3,
        limit: 12,
        offset: 12,
      },
    });
    expect(res.body.errors).toBeUndefined();
    expect(res.body.data.products).toEqual({ total: 1, items: [card] });
    const params = new URL(catalog.seen[0]!.url, 'http://x').searchParams;
    expect(Object.fromEntries(params)).toEqual({
      search: 'basmati',
      category: 'rice-and-grains,spices-and-herbs',
      incoterm: 'FOB',
      verifiedOnly: 'true',
      priceMin: '100',
      supplierType: 'Manufacturer',
      minYears: '3',
      limit: '12',
      offset: '12',
    });
  });

  it('products without a filter asks for the default page', async () => {
    const catalog = await stub(() => ({ status: 200, body: { items: [], total: 0 } }));
    const gw = await gateway({ CATALOG_SERVICE_URL: catalog.url });
    await send(gw.app, OPERATIONS.Products, {});
    expect(catalog.seen[0]!.url).toBe('/v1/products');
  });

  it('exporters forwards the directory filter and returns the page with its regions', async () => {
    const page = {
      items: [{ slug: 'al-noor-foods', name: 'Al Noor Foods', city: 'Lahore', countryName: 'Pakistan', region: 'Punjab', focus: ['Rice & Grains'], certifications: ['ISO 22000'], supplierType: 'Manufacturer', yearsInBusiness: 11, memberSince: 2019, verifiedLevels: 4, rating: 4.8, reviewCount: 3, responseHours: 4, completedDeals: 214, productCount: 5 }],
      total: 1,
      verifiedTotal: 14,
      regions: [{ name: 'Punjab', exporterCount: 11 }],
    };
    const catalog = await stub(() => ({ status: 200, body: page }));
    const gw = await gateway({ CATALOG_SERVICE_URL: catalog.url });
    const res = await send(gw.app, OPERATIONS.Exporters, { filter: { search: 'rice', region: 'Punjab', sort: 'top-rated', limit: 12 } });
    expect(res.body.errors).toBeUndefined();
    expect(res.body.data.exporters).toEqual(page);
    expect(Object.fromEntries(new URL(catalog.seen[0]!.url, 'http://x').searchParams)).toEqual({ search: 'rice', region: 'Punjab', sort: 'top-rated', limit: '12' });
    expect(catalog.seen[0]!.url.startsWith('/v1/exporters?')).toBe(true);
  });

  it('product and exporter are null for an unknown slug, not an error', async () => {
    const catalog = await stub(() => ({
      status: 404,
      body: { error: { code: 'PRODUCT_NOT_FOUND', message: 'Product was not found.', details: [], retryable: false } },
    }));
    const gw = await gateway({ CATALOG_SERVICE_URL: catalog.url });
    const product = await send(gw.app, OPERATIONS.Product, { slug: 'nope' });
    expect(product.body.errors).toBeUndefined();
    expect(product.body.data.product).toBeNull();
    const exporter = await send(gw.app, OPERATIONS.Exporter, { slug: 'nobody' });
    expect(exporter.body.data.exporter).toBeNull();
  });

  it('the slug is URL-encoded before it reaches the service', async () => {
    const catalog = await stub(() => ({ status: 404, body: { error: { code: 'PRODUCT_NOT_FOUND', message: 'x', details: [] } } }));
    const gw = await gateway({ CATALOG_SERVICE_URL: catalog.url });
    await send(gw.app, OPERATIONS.Product, { slug: '../etc/passwd?x=1' });
    expect(catalog.seen[0]!.url).toBe('/v1/products/..%2Fetc%2Fpasswd%3Fx%3D1');
  });

  it('a malformed service response becomes a dependency error, not bad data', async () => {
    const catalog = await stub(() => ({ status: 200, body: { menus: 'nope' } }));
    const gw = await gateway({ CATALOG_SERVICE_URL: catalog.url });
    const res = await send(gw.app, OPERATIONS.Navigation);
    expect(res.body.data).toBeNull();
    expect(res.body.errors[0].extensions.code).toBeTruthy();
  });
});
