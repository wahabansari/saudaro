import { Router, type Express } from 'express';
import type pg from 'pg';
import { exporterFilterQuery, productFilterQuery } from '@saudaro/api-contracts';
import type { TokenService } from '@saudaro/authentication';
import { asyncHandler } from '@saudaro/error-handling';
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
    asyncHandler(async (req, res) => {
      res.json(await getProduct(pool, parseInput(slugParam, req.params.slug)));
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
  app.use('/v1', v1);
}
