/**
 * Shapes returned by the gateway's public catalog queries (see packages/graphql-contracts). Kept as plain
 * types here so the browser bundle never imports the backend packages.
 */

export interface Subcategory {
  slug: string;
  name: string;
}

export interface Category {
  slug: string;
  name: string;
  icon: string;
  productCount: number;
  subcategories: Subcategory[];
}

export interface NavItem {
  title: string;
  description: string;
  href: string;
}

export interface NavColumn {
  title: string;
  tone: 'default' | 'grey';
  items: NavItem[];
}

export type NavSurface = 'public' | 'app';

export interface NavMenu {
  key: string;
  label: string;
  surfaces: NavSurface[];
  columns: NavColumn[];
}

export interface Navigation {
  menus: NavMenu[];
  categories: Category[];
}

export interface IncotermFacet {
  code: string;
  name: string;
  productCount: number;
}

export interface SupplierTypeFacet {
  value: string;
  productCount: number;
}

export interface CatalogFilters {
  totalProducts: number;
  categories: Omit<Category, 'subcategories'>[];
  incoterms: IncotermFacet[];
  supplierTypes: SupplierTypeFacet[];
}

export interface ProductCard {
  slug: string;
  title: string;
  supplierName: string;
  supplierSlug: string;
  location: string;
  categorySlug: string;
  categoryName: string;
  kind: 'rice' | 'spice' | 'salt' | null;
  /** 1-4 completed verification levels; null while the exporter is pending review. */
  verifiedLevels: number | null;
  price: number;
  currency: string;
  unit: string;
  moq: number;
  moqUnit: string;
  incoterm: string;
  documentsCount: number;
  sampleAvailable: boolean;
}

export interface ProductPage {
  items: ProductCard[];
  total: number;
}

export type ProductSort = 'relevance' | 'price-asc' | 'price-desc' | 'moq-asc';

export interface ProductFilter {
  /** Exact product slugs, e.g. a wishlist. */
  slugs?: string[];
  sort?: ProductSort;
  search?: string;
  categories?: string[];
  subcategories?: string[];
  incoterm?: string;
  verifiedOnly?: boolean;
  sampleOnly?: boolean;
  documentsOnly?: boolean;
  priceMin?: number;
  priceMax?: number;
  moqMin?: number;
  moqMax?: number;
  supplierTypes?: string[];
  minYears?: number;
  limit?: number;
  offset?: number;
}

export interface PriceTier {
  minQty: number;
  maxQty: number | null;
  unitPrice: number;
}

export interface ProductDocument {
  /** Set when a file is stored; signed-in users can download it. */
  id: string | null;
  name: string;
  kind: string;
  sizeLabel: string;
  status: 'valid' | 'expired' | 'pending';
  note: string | null;
}

export interface Review {
  buyerType: string;
  buyerCountry: string;
  rating: number;
  body: string;
}

export interface ExporterSummary {
  slug: string;
  name: string;
  city: string;
  countryName: string;
  supplierType: string;
  yearsInBusiness: number;
  memberSince: number;
  verifiedLevels: number | null;
  rating: number;
  reviewCount: number;
  responseHours: number;
  completedDeals: number;
  productCount: number;
}

export type ExporterSort = 'best' | 'top-rated' | 'fastest' | 'newest';

export interface ExporterFilter {
  search?: string;
  region?: string;
  sort?: ExporterSort;
  limit?: number;
  offset?: number;
}

export interface ExporterCard extends ExporterSummary {
  region: string;
  focus: string[];
  certifications: string[];
}

export interface ExporterPage {
  items: ExporterCard[];
  total: number;
  /** Exporters with at least one completed verification level (all regions). */
  verifiedTotal: number;
  regions: { name: string; exporterCount: number }[];
}

export interface ProductDetail extends ProductCard {
  subcategoryName: string | null;
  incotermPlace: string;
  description: string;
  /** Sanitised rich-text HTML written by the seller. */
  descriptionHtml: string;
  originCountry: string;
  status?: 'draft' | 'active';
  isOwner?: boolean;
  hsCode: string;
  leadTimeMinDays: number;
  leadTimeMaxDays: number;
  packing: string;
  paymentTerms: string;
  specifications: { label: string; value: string }[];
  certifications: string[];
  priceTiers: PriceTier[];
  documents: ProductDocument[];
  exporter: ExporterSummary;
  reviews: Review[];
  reviewCount: number;
  related: ProductCard[];
}

export interface ExporterProfile extends ExporterSummary {
  region: string;
  focus: string[];
  countryCode: string;
  about: string;
  certifications: string[];
  products: ProductCard[];
  documents: ProductDocument[];
  reviews: Review[];
}
