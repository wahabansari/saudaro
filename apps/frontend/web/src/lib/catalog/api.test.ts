import { afterEach, describe, expect, it, vi } from 'vitest';
import { CatalogApiError, UNREACHABLE_MESSAGE, fetchExporter, fetchNavigation, fetchProduct, fetchProducts } from './api';

const respond = (body: unknown, init: ResponseInit = {}) =>
  vi.fn().mockResolvedValue(new Response(JSON.stringify(body), { status: 200, ...init }));

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('catalog api client', () => {
  it('posts the query and variables to the gateway GraphQL endpoint', async () => {
    const fetchMock = respond({ data: { products: { total: 1, items: [] } } });
    vi.stubGlobal('fetch', fetchMock);
    const filter = { categories: ['rice-and-grains'], verifiedOnly: true, limit: 12 };
    const page = await fetchProducts(filter);
    expect(page).toEqual({ total: 1, items: [] });
    const [url, init] = fetchMock.mock.calls[0] as [string, RequestInit];
    expect(url).toMatch(/\/graphql$/);
    expect(init.method).toBe('POST');
    const body = JSON.parse(String(init.body)) as { query: string; variables: unknown };
    expect(body.query).toContain('products(filter: $filter)');
    expect(body.variables).toEqual({ filter });
  });

  it('returns the navigation payload', async () => {
    vi.stubGlobal('fetch', respond({ data: { navigation: { menus: [], categories: [] } } }));
    await expect(fetchNavigation()).resolves.toEqual({ menus: [], categories: [] });
  });

  it('returns null for an unknown product or exporter', async () => {
    vi.stubGlobal('fetch', respond({ data: { product: null } }));
    await expect(fetchProduct('nope')).resolves.toBeNull();
    vi.stubGlobal('fetch', respond({ data: { exporter: null } }));
    await expect(fetchExporter('nobody')).resolves.toBeNull();
  });

  it('turns a GraphQL error into a CatalogApiError with its code', async () => {
    vi.stubGlobal('fetch', respond({ errors: [{ message: 'Slow down.', extensions: { code: 'RATE_LIMITED' } }] }));
    await expect(fetchNavigation()).rejects.toMatchObject({ name: 'CatalogApiError', message: 'Slow down.', code: 'RATE_LIMITED' });
  });

  it('explains that the backend is unreachable when the request fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new TypeError('fetch failed')));
    const error = await fetchNavigation().catch((cause: unknown) => cause);
    expect(error).toBeInstanceOf(CatalogApiError);
    expect((error as Error).message).toBe(UNREACHABLE_MESSAGE);
  });

  it('passes an abort through instead of reporting the backend as down', async () => {
    const abort = new DOMException('aborted', 'AbortError');
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(abort));
    await expect(fetchNavigation()).rejects.toBe(abort);
  });

  it('rejects a response that is not JSON', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('<html>bad gateway</html>', { status: 502 })));
    await expect(fetchNavigation()).rejects.toThrow(/HTTP 502/);
  });
});
