import express, { Router, type Express, type RequestHandler } from 'express';
import type pg from 'pg';
import {
  DOCUMENT_KINDS,
  HEADERS,
  MAX_DOCUMENT_BYTES,
  exporterFilterQuery,
  productFilterQuery,
  productInput,
  sellerInput,
} from '@saudaro/api-contracts';
import type { TokenService } from '@saudaro/authentication';
import { AuthenticationError, ValidationError, asyncHandler } from '@saudaro/error-handling';
import { requireCaller, requireServiceAuth } from '@saudaro/service-kit';
import { parseInput, z } from '@saudaro/validation';
import {
  getCatalogFilters,
  getExporter,
  getNavigation,
  getProduct,
  listExporters,
  listProducts,
} from '../infrastructure/repositories/catalog.ts';
import { inspectPdf, safeFileName } from '../domain/pdf-inspect.ts';
import {
  addDocument,
  createProduct,
  deleteProduct,
  getDocumentFile,
  getSeller,
  listMyProducts,
  removeDocument,
  saveSeller,
  setProductStatus,
  updateProduct,
} from '../infrastructure/repositories/listings.ts';

declare module 'express-serve-static-core' {
  interface Request {
    userId?: string;
  }
}

const uuidParam = z.uuid();
const statusBody = z.object({ status: z.enum(['draft', 'active']) });
const NO_STORE = 'private, no-store';

/** Identifies the signed-in user from the forwarded access token. Anonymous callers are refused. */
const requireUser = (tokens: TokenService): RequestHandler =>
  asyncHandler(async (req, res, next) => {
    const token = req.header(HEADERS.userToken);
    if (!token) throw new AuthenticationError('User authentication is required.', { code: 'USER_AUTH_REQUIRED' });
    req.userId = (await tokens.verifyAccess(token)).sub;
    res.setHeader('Cache-Control', NO_STORE);
    next();
  });

/** Like requireUser but anonymous callers pass through (public pages that also serve their owner). */
const optionalUser = (tokens: TokenService): RequestHandler =>
  asyncHandler(async (req, res, next) => {
    const token = req.header(HEADERS.userToken);
    if (token) {
      req.userId = (await tokens.verifyAccess(token)).sub;
      res.setHeader('Cache-Control', NO_STORE);
    }
    next();
  });

const slugParam = z.string().regex(/^[a-z0-9][a-z0-9-]{0,120}$/);
/** Public content changes rarely; a short shared-cache lifetime keeps the gateway and CDN cheap. */
const CACHE_CONTROL = 'public, max-age=30, stale-while-revalidate=60';

/**
 * Public catalog reads for the API gateway: navigation, filters, products and exporters. Service-authenticated
 * (only the gateway may call it) but not user-scoped: this is public marketplace content.
 */
export function mountRoutes(
  app: Express,
  deps: { pool: pg.Pool; tokens: TokenService; serviceName: string },
): void {
  const { pool } = deps;
  const v1 = Router();
  v1.use(requireServiceAuth(deps.tokens, deps.serviceName), requireCaller('api-gateway'));
  v1.use((_req, res, next) => {
    res.setHeader('Cache-Control', CACHE_CONTROL);
    next();
  });

  v1.get(
    '/navigation',
    asyncHandler(async (_req, res) => {
      res.json(await getNavigation(pool));
    }),
  );
  v1.get(
    '/catalog/filters',
    asyncHandler(async (_req, res) => {
      res.json(await getCatalogFilters(pool));
    }),
  );
  v1.get(
    '/products',
    asyncHandler(async (req, res) => {
      res.json(await listProducts(pool, parseInput(productFilterQuery, req.query)));
    }),
  );
  v1.get(
    '/products/:slug',
    optionalUser(deps.tokens),
    asyncHandler(async (req, res) => {
      res.json(await getProduct(pool, parseInput(slugParam, req.params.slug), req.userId));
    }),
  );
  v1.get(
    '/exporters',
    asyncHandler(async (req, res) => {
      res.json(await listExporters(pool, parseInput(exporterFilterQuery, req.query)));
    }),
  );
  v1.get(
    '/exporters/:slug',
    asyncHandler(async (req, res) => {
      res.json(await getExporter(pool, parseInput(slugParam, req.params.slug)));
    }),
  );
  // ---- the signed-in seller: store profile, listings, documents ----
  const me = Router();
  me.use(requireUser(deps.tokens));
  me.get(
    '/seller',
    asyncHandler(async (req, res) => {
      res.json({ seller: await getSeller(pool, req.userId!) });
    }),
  );
  me.put(
    '/seller',
    asyncHandler(async (req, res) => {
      res.json(await saveSeller(pool, req.userId!, parseInput(sellerInput, req.body)));
    }),
  );
  me.get(
    '/products',
    asyncHandler(async (req, res) => {
      res.json({ items: await listMyProducts(pool, req.userId!) });
    }),
  );
  me.post(
    '/products',
    asyncHandler(async (req, res) => {
      res.status(201).json(await createProduct(pool, req.userId!, parseInput(productInput, req.body)));
    }),
  );
  me.put(
    '/products/:slug',
    asyncHandler(async (req, res) => {
      res.json(await updateProduct(pool, req.userId!, parseInput(slugParam, req.params.slug), parseInput(productInput, req.body)));
    }),
  );
  me.post(
    '/products/:slug/status',
    asyncHandler(async (req, res) => {
      await setProductStatus(pool, req.userId!, parseInput(slugParam, req.params.slug), parseInput(statusBody, req.body).status);
      res.status(204).end();
    }),
  );
  me.delete(
    '/products/:slug',
    asyncHandler(async (req, res) => {
      await deleteProduct(pool, req.userId!, parseInput(slugParam, req.params.slug));
      res.status(204).end();
    }),
  );
  // The upload body is the PDF itself (application/pdf); its name and kind travel in headers.
  me.post(
    '/products/:slug/documents',
    express.raw({ type: 'application/pdf', limit: MAX_DOCUMENT_BYTES }),
    asyncHandler(async (req, res) => {
      if (!Buffer.isBuffer(req.body)) throw new ValidationError('Send the PDF as application/pdf.', { details: [{ field: 'file', message: 'Only PDF files are accepted.' }] });
      const inspection = inspectPdf(req.body);
      if (!inspection.ok) throw new ValidationError(inspection.reason, { code: 'DOCUMENT_REJECTED', details: [{ field: 'file', message: inspection.reason, code: inspection.code }] });
      const kindHeader = req.header('x-document-kind') ?? 'Other';
      const kind = (DOCUMENT_KINDS as readonly string[]).includes(kindHeader) ? kindHeader : 'Other';
      const name = safeFileName(decodeURIComponent(req.header('x-file-name') ?? ''));
      res.status(201).json(await addDocument(pool, req.userId!, parseInput(slugParam, req.params.slug), { name, kind, bytes: req.body, sha256: inspection.sha256 }));
    }),
  );
  me.delete(
    '/products/:slug/documents/:id',
    asyncHandler(async (req, res) => {
      await removeDocument(pool, req.userId!, parseInput(slugParam, req.params.slug), parseInput(uuidParam, req.params.id));
      res.status(204).end();
    }),
  );
  v1.use('/me', me);

  // A stored document. Never rendered by the browser: it is sent as a download, typed and sandboxed.
  v1.get(
    '/documents/:id/file',
    requireUser(deps.tokens),
    asyncHandler(async (req, res) => {
      const file = await getDocumentFile(pool, req.userId!, parseInput(uuidParam, req.params.id));
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', `attachment; filename="document.pdf"; filename*=UTF-8''${encodeURIComponent(file.name)}`);
      res.setHeader('X-Content-Type-Options', 'nosniff');
      res.setHeader('Content-Security-Policy', "default-src 'none'; sandbox");
      res.setHeader('ETag', `"${file.sha256}"`);
      res.send(file.content);
    }),
  );
  app.use('/v1', v1);
}
