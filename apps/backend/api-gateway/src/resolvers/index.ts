import {
  authPayloadSchema,
  catalogFiltersSchema,
  companySchema,
  exporterPageSchema,
  exporterProfileSchema,
  navigationSchema,
  productDetailSchema,
  productPageSchema,
  createCompanyInput,
  loginInput,
  logoutInput,
  refreshInput,
  registerInput,
} from '@saudaro/api-contracts';
import { NotFoundError } from '@saudaro/error-handling';
import { z } from '@saudaro/validation';
import { GATEWAY_VERSION } from '../config/env.ts';
import type { GatewayContext } from '../context/context.ts';
import { requireAuth } from '../context/context.ts';

const SERVICE = 'api-gateway';
const VERSION = GATEWAY_VERSION;

const identity = (ctx: GatewayContext, path: string, body: unknown) =>
  ({ service: 'identity-service', method: 'POST', path: `/v1/auth/${path}`, requestId: ctx.requestId, correlationId: ctx.correlationId, body }) as const;

/** GraphQL ProductFilterInput as received (every field optional). */
interface ProductFilterArgs {
  search?: string | null;
  categories?: string[] | null;
  subcategories?: string[] | null;
  incoterm?: string | null;
  verifiedOnly?: boolean | null;
  sampleOnly?: boolean | null;
  documentsOnly?: boolean | null;
  priceMin?: number | null;
  priceMax?: number | null;
  moqMin?: number | null;
  moqMax?: number | null;
  supplierTypes?: string[] | null;
  minYears?: number | null;
  sort?: string | null;
  limit?: number | null;
  offset?: number | null;
  slugs?: string[] | null;
}

/** Query string of GET /v1/products. The catalog service validates it again (lists are comma-separated). */
function productQuery(filter: ProductFilterArgs | null | undefined): string {
  const params = new URLSearchParams();
  const set = (key: string, value: string | number | boolean | null | undefined) => {
    if (value !== null && value !== undefined && value !== '' && value !== false) params.set(key, String(value));
  };
  const f = filter ?? {};
  set('search', f.search);
  set('category', f.categories?.join(','));
  set('subcategory', f.subcategories?.join(','));
  set('slugs', f.slugs?.join(','));
  set('incoterm', f.incoterm);
  set('verifiedOnly', f.verifiedOnly);
  set('sampleOnly', f.sampleOnly);
  set('documentsOnly', f.documentsOnly);
  set('priceMin', f.priceMin);
  set('priceMax', f.priceMax);
  set('moqMin', f.moqMin);
  set('moqMax', f.moqMax);
  set('supplierType', f.supplierTypes?.join(','));
  set('minYears', f.minYears);
  set('sort', f.sort);
  set('limit', f.limit);
  set('offset', f.offset);
  const query = params.toString();
  return query ? `?${query}` : '';
}

/** Public catalog read: a service call without a user token. */
const catalog = <T>(ctx: GatewayContext, path: string, schema: z.ZodType<T>) =>
  ctx.services.call({
    service: 'catalog-service',
    method: 'GET',
    path,
    requestId: ctx.requestId,
    correlationId: ctx.correlationId,
    schema,
  });

/** An unknown slug is an expected outcome for a public page, so it is null rather than an error. */
const orNull = async <T>(call: Promise<T>): Promise<T | null> => {
  try {
    return await call;
  } catch (error) {
    if (error instanceof NotFoundError) return null;
    throw error;
  }
};

/**
 * Resolvers are THIN: authenticate/authorise, validate, call a typed service client, shape the result.
 * No SQL and no business rules live here (ADR-002).
 */
export const resolvers = {
  Query: {
    health: () => ({ status: 'ok', service: SERVICE, version: VERSION, time: new Date().toISOString() }),
    viewer: (_root: unknown, _args: unknown, ctx: GatewayContext) => {
      const claims = requireAuth(ctx);
      return { userId: claims.sub, companyId: claims.cid ?? null, permissions: claims.perms };
    },
    navigation: (_root: unknown, _args: unknown, ctx: GatewayContext) =>
      catalog(ctx, '/v1/navigation', navigationSchema),
    catalogFilters: (_root: unknown, _args: unknown, ctx: GatewayContext) =>
      catalog(ctx, '/v1/catalog/filters', catalogFiltersSchema),
    products: (_root: unknown, args: { filter?: ProductFilterArgs | null }, ctx: GatewayContext) =>
      catalog(ctx, `/v1/products${productQuery(args.filter)}`, productPageSchema),
    product: (_root: unknown, args: { slug: string }, ctx: GatewayContext) =>
      orNull(catalog(ctx, `/v1/products/${encodeURIComponent(args.slug)}`, productDetailSchema)),
    exporters: (
      _root: unknown,
      args: { filter?: { search?: string | null; region?: string | null; sort?: string | null; limit?: number | null; offset?: number | null } | null },
      ctx: GatewayContext,
    ) => {
      const params = new URLSearchParams();
      for (const [key, value] of Object.entries(args.filter ?? {})) {
        if (value !== null && value !== undefined && value !== '') params.set(key, String(value));
      }
      const query = params.toString();
      return catalog(ctx, `/v1/exporters${query ? `?${query}` : ''}`, exporterPageSchema);
    },
    exporter: (_root: unknown, args: { slug: string }, ctx: GatewayContext) =>
      orNull(catalog(ctx, `/v1/exporters/${encodeURIComponent(args.slug)}`, exporterProfileSchema)),
    myCompanies: (_root: unknown, _args: unknown, ctx: GatewayContext) => {
      requireAuth(ctx);
      return ctx.services.call({
        service: 'company-service',
        method: 'GET',
        path: '/v1/companies/mine',
        requestId: ctx.requestId, correlationId: ctx.correlationId,
        userToken: ctx.accessToken,
        schema: z.array(companySchema),
      });
    },
  },
  Mutation: {
    register: async (_root: unknown, args: { input: unknown }, ctx: GatewayContext) => {
      await ctx.services.call(identity(ctx, 'register', registerInput.parse(args.input)));
      return true;
    },
    login: (_root: unknown, args: { input: unknown }, ctx: GatewayContext) =>
      ctx.services.call({ ...identity(ctx, 'login', loginInput.parse(args.input)), schema: authPayloadSchema }),
    refresh: (_root: unknown, args: { refreshToken: string; companyId?: string | null }, ctx: GatewayContext) =>
      ctx.services.call({
        ...identity(ctx, 'refresh', refreshInput.parse({ refreshToken: args.refreshToken, companyId: args.companyId ?? undefined })),
        schema: authPayloadSchema,
      }),
    logout: async (_root: unknown, args: { refreshToken: string }, ctx: GatewayContext) => {
      await ctx.services.call(identity(ctx, 'logout', logoutInput.parse(args)));
      return true;
    },
    createCompany: (_root: unknown, args: { input: unknown }, ctx: GatewayContext) => {
      requireAuth(ctx);
      return ctx.services.call({
        service: 'company-service',
        method: 'POST',
        path: '/v1/companies',
        requestId: ctx.requestId, correlationId: ctx.correlationId,
        body: createCompanyInput.parse(args.input),
        userToken: ctx.accessToken,
        schema: companySchema,
      });
    },
  },
};
