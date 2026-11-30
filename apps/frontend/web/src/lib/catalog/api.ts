import type {
  CatalogFilters,
  ExporterFilter,
  ExporterPage,
  ExporterProfile,
  Navigation,
  ProductDetail,
  ProductFilter,
  ProductPage,
} from './types';

/**
 * Public catalog reads over the gateway's GraphQL endpoint. These work in the browser and on the server
 * (the root layout prefetches the navigation). Nothing here needs a signed-in user.
 */
const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export const UNREACHABLE_MESSAGE = 'Cannot reach the SAUDARO server. Make sure the backend is running.';
/** Public content changes rarely; the server-side prefetch may be reused for this many seconds. */
const SERVER_REVALIDATE_SECONDS = 30;

export class CatalogApiError extends Error {
  readonly code: string | undefined;
  constructor(message: string, code?: string) {
    super(message);
    this.name = 'CatalogApiError';
    this.code = code;
  }
}

const PRODUCT_CARD = `slug title supplierName supplierSlug location categorySlug categoryName kind verifiedLevels
  price currency unit moq moqUnit incoterm documentsCount sampleAvailable`;
const DOCUMENT = 'id name kind sizeLabel status note';
const REVIEW = 'buyerType buyerCountry rating body';
const EXPORTER_SUMMARY = `slug name city countryName supplierType yearsInBusiness memberSince verifiedLevels rating
  reviewCount responseHours completedDeals productCount`;

const NAVIGATION_QUERY = `query Navigation { navigation {
  menus { key label surfaces columns { title tone items { title description href } } }
  categories { slug name icon productCount subcategories { slug name } }
} }`;
const FILTERS_QUERY = `query CatalogFilters { catalogFilters {
  totalProducts
  categories { slug name icon productCount }
  incoterms { code name productCount }
  supplierTypes { value productCount }
} }`;
const PRODUCTS_QUERY = `query Products($filter: ProductFilterInput) { products(filter: $filter) {
  total items { ${PRODUCT_CARD} }
} }`;
const PRODUCT_QUERY = `query Product($slug: String!) { product(slug: $slug) {
  ${PRODUCT_CARD} subcategoryName incotermPlace description descriptionHtml originCountry hsCode leadTimeMinDays leadTimeMaxDays packing paymentTerms certifications
  specifications { label value }
  priceTiers { minQty maxQty unitPrice }
  documents { ${DOCUMENT} }
  exporter { ${EXPORTER_SUMMARY} }
  reviews { ${REVIEW} }
  reviewCount
  related { ${PRODUCT_CARD} }
} }`;
const EXPORTERS_QUERY = `query Exporters($filter: ExporterFilterInput) { exporters(filter: $filter) {
  total verifiedTotal
  regions { name exporterCount }
  items { ${EXPORTER_SUMMARY} region focus certifications }
} }`;
const EXPORTER_QUERY = `query Exporter($slug: String!) { exporter(slug: $slug) {
  ${EXPORTER_SUMMARY} countryCode about certifications
  products { ${PRODUCT_CARD} }
  documents { ${DOCUMENT} }
  reviews { ${REVIEW} }
} }`;

type GraphQLResponse<T> = { data?: T | null; errors?: { message: string; extensions?: { code?: string } }[] };

async function request<T>(query: string, variables: Record<string, unknown>, signal?: AbortSignal): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${API_URL}/graphql`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query, variables }),
      ...(signal ? { signal } : {}),
      next: { revalidate: SERVER_REVALIDATE_SECONDS },
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === 'AbortError') throw error;
    throw new CatalogApiError(UNREACHABLE_MESSAGE);
  }
  const body = (await res.json().catch(() => null)) as GraphQLResponse<T> | null;
  if (!body) throw new CatalogApiError(`The server sent an unexpected response (HTTP ${res.status}).`);
  const failure = body.errors?.[0];
  if (failure) throw new CatalogApiError(failure.message, failure.extensions?.code);
  if (body.data == null) throw new CatalogApiError('The server returned no data for this request.');
  return body.data;
}

export const fetchNavigation = async (signal?: AbortSignal): Promise<Navigation> =>
  (await request<{ navigation: Navigation }>(NAVIGATION_QUERY, {}, signal)).navigation;

export const fetchCatalogFilters = async (signal?: AbortSignal): Promise<CatalogFilters> =>
  (await request<{ catalogFilters: CatalogFilters }>(FILTERS_QUERY, {}, signal)).catalogFilters;

export const fetchProducts = async (filter: ProductFilter, signal?: AbortSignal): Promise<ProductPage> =>
  (await request<{ products: ProductPage }>(PRODUCTS_QUERY, { filter }, signal)).products;

/** Null when the slug is unknown. */
export const fetchProduct = async (slug: string, signal?: AbortSignal): Promise<ProductDetail | null> =>
  (await request<{ product: ProductDetail | null }>(PRODUCT_QUERY, { slug }, signal)).product;

export const fetchExporters = async (filter: ExporterFilter, signal?: AbortSignal): Promise<ExporterPage> =>
  (await request<{ exporters: ExporterPage }>(EXPORTERS_QUERY, { filter }, signal)).exporters;

/** Null when the slug is unknown. */
export const fetchExporter = async (slug: string, signal?: AbortSignal): Promise<ExporterProfile | null> =>
  (await request<{ exporter: ExporterProfile | null }>(EXPORTER_QUERY, { slug }, signal)).exporter;
