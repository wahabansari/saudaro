import express, { Router, type Request, type RequestHandler, type Response } from 'express';
import { HEADERS, MAX_DOCUMENT_BYTES } from '@saudaro/api-contracts';
import type { TokenService } from '@saudaro/authentication';
import { AuthenticationError, DependencyError, asyncHandler } from '@saudaro/error-handling';
import type { GatewayConfig } from '../config/env.ts';

/**
 * REST endpoints for the signed-in seller: store profile, listings and PDF documents. They are thin: the
 * gateway verifies the access token, then forwards to catalog-service (which owns every rule and re-checks
 * ownership). Files travel as raw `application/pdf` bodies, so no multipart parser is needed.
 */
const FORWARDED_RESPONSE_HEADERS = ['content-type', 'content-disposition', 'content-security-policy', 'x-content-type-options', 'etag'];

const requireUser = (tokens: TokenService): RequestHandler =>
  asyncHandler(async (req, _res, next) => {
    const header = req.header('authorization');
    if (!header?.startsWith('Bearer ')) throw new AuthenticationError('Sign in to continue.', { code: 'AUTHENTICATION_REQUIRED' });
    await tokens.verifyAccess(header.slice(7));
    next();
  });

export interface ListingsDeps {
  config: GatewayConfig;
  tokens: TokenService;
  serviceTokens: TokenService | undefined;
}

export function listingsRouter(deps: ListingsDeps): Router {
  const { config, serviceTokens } = deps;
  const router = Router();
  router.use(requireUser(deps.tokens));

  const forward = (buildPath: (req: Request) => string, hasBody = false, target: 'catalog-service' | 'identity-service' = 'catalog-service'): RequestHandler =>
    asyncHandler(async (req: Request, res: Response) => {
      if (!serviceTokens) throw new DependencyError('This service is not available right now.');
      const serviceToken = await serviceTokens.signServiceToken('api-gateway', target);
      const baseUrl = target === 'identity-service' ? config.IDENTITY_SERVICE_URL : config.CATALOG_SERVICE_URL;
      const contentType = req.header('content-type');
      let upstream: globalThis.Response;
      try {
        upstream = await fetch(`${baseUrl}${buildPath(req)}`, {
          method: req.method,
          headers: {
            authorization: `Bearer ${serviceToken}`,
            [HEADERS.userToken]: req.header('authorization')!.slice(7),
            [HEADERS.requestId]: req.id,
            [HEADERS.correlationId]: req.correlationId,
            ...(hasBody && contentType ? { 'content-type': contentType } : {}),
            ...(req.header('x-file-name') ? { 'x-file-name': req.header('x-file-name')! } : {}),
            ...(req.header('x-document-kind') ? { 'x-document-kind': req.header('x-document-kind')! } : {}),
          },
          ...(hasBody ? { body: Buffer.isBuffer(req.body) ? new Uint8Array(req.body) : JSON.stringify(req.body ?? {}) } : {}),
          redirect: 'error',
          signal: AbortSignal.timeout(config.REQUEST_TIMEOUT_MS),
        });
      } catch (cause) {
        const timedOut = cause instanceof Error && cause.name === 'TimeoutError';
        throw new DependencyError(undefined, { httpStatus: timedOut ? 504 : 503, cause });
      }
      res.status(upstream.status);
      for (const name of FORWARDED_RESPONSE_HEADERS) {
        const value = upstream.headers.get(name);
        if (value) res.setHeader(name, value);
      }
      res.setHeader('Cache-Control', 'private, no-store');
      res.send(Buffer.from(await upstream.arrayBuffer()));
    });

  const seg = (value: string | string[] | undefined) => encodeURIComponent(String(value ?? ''));

  // Password change belongs to the identity service; it ends every session of the account on success.
  router.post('/me/password', forward(() => '/v1/auth/change-password', true, 'identity-service'));
  router.get('/me/seller', forward(() => '/v1/me/seller'));
  router.put('/me/seller', forward(() => '/v1/me/seller', true));
  router.get('/me/products', forward(() => '/v1/me/products'));
  router.post('/me/products', forward(() => '/v1/me/products', true));
  router.put('/me/products/:slug', forward((r) => `/v1/me/products/${seg(r.params.slug)}`, true));
  router.post('/me/products/:slug/status', forward((r) => `/v1/me/products/${seg(r.params.slug)}/status`, true));
  router.delete('/me/products/:slug', forward((r) => `/v1/me/products/${seg(r.params.slug)}`));
  router.post(
    '/me/products/:slug/documents',
    express.raw({ type: 'application/pdf', limit: MAX_DOCUMENT_BYTES }),
    forward((r) => `/v1/me/products/${seg(r.params.slug)}/documents`, true),
  );
  router.delete('/me/products/:slug/documents/:id', forward((r) => `/v1/me/products/${seg(r.params.slug)}/documents/${seg(r.params.id)}`));
  // The product page for its owner (drafts included); everyone else uses the public GraphQL query.
  router.get('/products/:slug', forward((r) => `/v1/products/${seg(r.params.slug)}`));
  router.get('/documents/:id/file', forward((r) => `/v1/documents/${seg(r.params.id)}/file`));
  return router;
}
