import { createServer, type IncomingHttpHeaders, type Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { Writable } from 'node:stream';
import request from 'supertest';
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { TokenService, generateSigningKey, type SigningKeyPair } from '@saudaro/authentication';
import { createLogger } from '@saudaro/logger';
import { buildGateway } from '../../src/app.ts';
import { loadGatewayConfig } from '../../src/config/env.ts';

interface Seen {
  url: string;
  method: string;
  headers: IncomingHttpHeaders;
  body: Buffer;
}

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

/** A fake catalog-service that records what the gateway forwards and replies with a fixed answer. */
async function catalogStub(status = 200, body: string | Buffer = '{}', type = 'application/json') {
  const seen: Seen[] = [];
  const server = createServer((req, res) => {
    const chunks: Buffer[] = [];
    req.on('data', (c: Buffer) => chunks.push(c));
    req.on('end', () => {
      seen.push({ url: req.url ?? '', method: req.method ?? '', headers: req.headers, body: Buffer.concat(chunks) });
      res.writeHead(status, { 'content-type': type, 'content-disposition': 'attachment; filename="document.pdf"', 'x-secret-internal': 'leak' });
      res.end(body);
    });
  });
  servers.push(server);
  await new Promise<void>((ok) => server.listen(0, '127.0.0.1', ok));
  return { url: `http://127.0.0.1:${(server.address() as AddressInfo).port}`, seen };
}

const userTokens = () => new TokenService({ issuer: 'saudaro-identity', audience: 'saudaro-api', signingKey: userKey, verificationKeys: [userKey.publicJwk] });
const gatewayTokens = () => new TokenService({ issuer: 'saudaro-identity', audience: 'saudaro-api', signingKey: gatewayKey, verificationKeys: [gatewayKey.publicJwk] });
const accessToken = () => userTokens().signAccess({ sub: '5b1f0f4e-8e0e-4b8f-9f64-0c3a5c6d7e8f', sid: '2f0a8a54-7c0e-4f3d-bb1c-4d6f7a8b9c0d', ver: 0 });

async function gateway(catalogUrl: string) {
  const config = loadGatewayConfig({ NODE_ENV: 'test', LOG_LEVEL: 'silent', CATALOG_SERVICE_URL: catalogUrl });
  return buildGateway({
    config,
    logger: createLogger({ service: 'gw-test', level: 'silent' }, new Writable({ write: (_c, _e, cb) => cb() })),
    tokens: userTokens(),
    serviceTokens: gatewayTokens(),
  });
}

describe('seller REST API', () => {
  it('refuses callers without a valid access token', async () => {
    const stub = await catalogStub();
    const { app } = await gateway(stub.url);
    expect((await request(app).get('/rest/me/products')).status).toBe(401);
    expect((await request(app).get('/rest/me/products').set('authorization', 'Bearer not-a-token')).status).toBe(401);
    expect((await request(app).get('/rest/documents/x/file')).status).toBe(401);
    expect(stub.seen).toHaveLength(0);
  });

  it('forwards JSON with the service token and the user token', async () => {
    const stub = await catalogStub(201, JSON.stringify({ slug: 'a-1' }));
    const { app } = await gateway(stub.url);
    const token = await accessToken();
    const res = await request(app).post('/rest/me/products').set('authorization', `Bearer ${token}`).send({ title: 'Pink salt' });
    expect(res.status).toBe(201);
    expect(res.body).toEqual({ slug: 'a-1' });
    expect(stub.seen[0]).toMatchObject({ url: '/v1/me/products', method: 'POST' });
    expect(JSON.parse(stub.seen[0]!.body.toString())).toEqual({ title: 'Pink salt' });
    expect(stub.seen[0]!.headers['x-user-token']).toBe(token);
    expect(stub.seen[0]!.headers.authorization).not.toBe(`Bearer ${token}`);
  });

  it('forwards a PDF body untouched, with its name and kind', async () => {
    const stub = await catalogStub(201, '{}');
    const { app } = await gateway(stub.url);
    const pdf = Buffer.from('%PDF-1.4\n%%EOF\n');
    await request(app)
      .post('/rest/me/products/salt-1/documents')
      .set('authorization', `Bearer ${await accessToken()}`)
      .set('content-type', 'application/pdf')
      .set('x-file-name', 'cert.pdf')
      .set('x-document-kind', 'Other')
      .send(pdf);
    expect(stub.seen[0]!.url).toBe('/v1/me/products/salt-1/documents');
    expect(stub.seen[0]!.body.equals(pdf)).toBe(true);
    expect(stub.seen[0]!.headers['x-file-name']).toBe('cert.pdf');
  });

  it('sends a stored document back as a download without leaking internal headers', async () => {
    const stub = await catalogStub(200, Buffer.from('%PDF-1.4\n'), 'application/pdf');
    const { app } = await gateway(stub.url);
    const res = await request(app).get('/rest/documents/abc/file').set('authorization', `Bearer ${await accessToken()}`);
    expect(res.status).toBe(200);
    expect(res.headers['content-type']).toBe('application/pdf');
    expect(res.headers['content-disposition']).toMatch(/^attachment/);
    expect(res.headers['cache-control']).toBe('private, no-store');
    expect(res.headers['x-secret-internal']).toBeUndefined();
  });

  it('does not expose routes that are not on the list', async () => {
    const stub = await catalogStub();
    const { app } = await gateway(stub.url);
    expect((await request(app).get('/rest/admin').set('authorization', `Bearer ${await accessToken()}`)).status).toBe(404);
    expect(stub.seen).toHaveLength(0);
  });
});
